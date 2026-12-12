import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import {
  ActivityIndicator, Alert, KeyboardAvoidingView, Linking, Modal, Platform,
  Pressable, ScrollView, Share, StyleSheet, Text, TextInput, View, type ScrollViewInstance
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, radius, spacing } from "@/theme";
import { tankRepository } from "@/data/tankRepository";
import { waterTestRepository } from "@/data/waterTestRepository";
import { maintenanceRepository } from "@/data/maintenanceRepository";
import { inventoryRepository } from "@/data/inventoryRepository";
import { exportTankmateBackup, restoreTankmateBackup } from "@/data/backupRepository";
import { parseTankmateBackup } from "@/domain/backupValidation";
import { deleteTankmateLocalData } from "@/domain/localDataDeletion";
import { validateTankDraft } from "@/domain/tankValidation";
import { validateWaterTestForTank } from "@/domain/measurements";
import { buildTankOverviewMetrics, buildWaterTrendPoints } from "@/domain/tankInsights";
import { convertTemperature, convertVolume, centimetresToInches, preferredTemperatureUnit, preferredVolumeUnit, type UnitSystem } from "@/domain/unitConversion";
import { plantReferences } from "@/domain/plantSources";
import { areCareNotificationsEnabled, disableCareNotifications, enableCareNotifications, syncCareNotifications } from "@/services/careNotifications";
import type { MaintenanceTask, Tank, TankLifeEntry, WaterTest, TankType } from "@/domain/types";
import { filterPlantCatalog, freshwaterPlantCatalog, isPlantFieldSourceLinked, type PlantGroup, type PlantPlacement } from "@/domain/plantCatalog";
import { freshwaterPlantCareGuidance } from "@/domain/plantCareGuidance";
import { filterFishForCurrentTankType, getFishById, searchFishCatalog, fishSources, petFishCatalog, FISH_CATALOG_TARGET, fishCatalogStats, type FishSpecies } from "@/domain/fishCatalog";

type Tab = "Overview" | "Journal" | "Care" | "My tanks" | "Settings";
type MetricKey = "ph" | "ammoniaMgL" | "nitriteMgL" | "nitrateMgL" | "temperatureC" | "ghDgh" | "khDkh" | "chlorineMgL" | "salinityPpt" | "specificGravity";
type ModalKind = "tank" | "test" | "task" | "life" | "backup" | null;
import { addLocalDays, dateInputValue, formatLocalDate, localDateKey, parseLocalDateOnly } from "@/domain/dateUtils";
import { isValidDateOnly } from "@/domain/dateValidation";

const today = () => new Date().toISOString();
const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
const formatDate = (value: string) => formatLocalDate(value);
const displayValue = (value?: number, unit = "") => value === undefined ? "—" : `${value}${unit ? ` ${unit}` : ""}`;
const isTaskOverdue = (task: MaintenanceTask, todayKey = localDateKey()) => !task.completedAt && dateInputValue(task.dueAt) < todayKey;
const inventoryDetails = (entry: TankLifeEntry) => (entry.kind === "livestock"
  ? [entry.species, entry.food ? `Food: ${entry.food}` : undefined, entry.habitat ? `Habitat: ${entry.habitat}` : undefined, entry.feedingFrequency ? `Feeding: ${entry.feedingFrequency}` : undefined, entry.adultSize ? `Adult size: ${entry.adultSize}` : undefined, entry.temperament ? `Temperament: ${entry.temperament}` : undefined, entry.tankZone ? `Tank zone: ${entry.tankZone}` : undefined, entry.waterTemperature ? `Temperature: ${entry.waterTemperature}` : undefined, entry.phRange ? `pH: ${entry.phRange}` : undefined, entry.minimumTankVolume ? `Minimum tank: ${entry.minimumTankVolume}` : undefined]
  : [entry.plantGroup, entry.placement, entry.lightLevel ? `Light: ${entry.lightLevel}` : undefined]
).filter(Boolean).join(" · ");

export default function HomeScreen() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [modal, setModal] = useState<ModalKind>(null);
  const [editingTankId, setEditingTankId] = useState<string | null>(null);
  const [editingTestId, setEditingTestId] = useState<string | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editingLifeId, setEditingLifeId] = useState<string | null>(null);
  const [tanks, setTanks] = useState<Tank[]>([]);
  const [archivedTanks, setArchivedTanks] = useState<Tank[]>([]);
  const [tests, setTests] = useState<WaterTest[]>([]);
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);
  const [inventory, setInventory] = useState<TankLifeEntry[]>([]);
  const [activeTankId, setActiveTankId] = useState<string | null>(null);
  const activeTankIdRef = useRef<string | null>(null);
  const contentScrollRef = useRef<ScrollViewInstance>(null);
  const loadRequestRef = useRef(0);
  activeTankIdRef.current = activeTankId;
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [tankName, setTankName] = useState("");
  const [volume, setVolume] = useState("60");
  const [volumeUnit, setVolumeUnit] = useState<"L" | "US_GAL">("L");
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("metric");
  const [careNotificationsEnabled, setCareNotificationsEnabled] = useState(false);
  const temperatureUnit = preferredTemperatureUnit(unitSystem);
  const preferredTankVolumeUnit = preferredVolumeUnit(unitSystem);
  const formatTemperature = (value?: number) => value === undefined ? "—" : (Number(convertTemperature(value, "C", temperatureUnit).toFixed(1)) + " °" + temperatureUnit);
  const formatTankVolume = (tank: Tank) => {
    const value = convertVolume(tank.volumeValue, tank.volumeUnit, preferredTankVolumeUnit);
    return Number(value.toFixed(1)) + (preferredTankVolumeUnit === "L" ? " L" : " US gal");
  };
  const toggleCareNotifications = async () => {
    try {
      if (careNotificationsEnabled) {
        await disableCareNotifications();
        setCareNotificationsEnabled(false);
        Alert.alert("Care reminders paused", "Tankmate will no longer send scheduled care notifications.");
        return;
      }
      const allowed = await enableCareNotifications();
      if (!allowed) {
        setCareNotificationsEnabled(false);
        Alert.alert("Notifications not enabled", "Allow notifications in your device settings if you want Tankmate to remind you about upcoming care tasks.");
        return;
      }
      setCareNotificationsEnabled(true);
      const allTasks = await Promise.all(tanks.map((tank) => maintenanceRepository.listForTank(tank.id)));
      const scheduled = await syncCareNotifications(allTasks.flat(), tanks);
      Alert.alert("Care reminders enabled", scheduled
        ? scheduled + " upcoming care reminder(s) scheduled on this device."
        : "Notifications are enabled. New future-dated care tasks will be scheduled automatically.");
    } catch (e) {
      Alert.alert("Could not update reminders", e instanceof Error ? e.message : "Please try again.");
    }
  };

  const saveUnitSystem = async (next: UnitSystem) => {
    setUnitSystem(next);
    try { await AsyncStorage.setItem("tankmate:unit-system", next); }
    catch { Alert.alert("Preference not saved", "Your unit choice will apply for this session, but could not be saved on this device."); }
  };
  const [tankType, setTankType] = useState<TankType>("planted");
  const [setupDate, setSetupDate] = useState(localDateKey());
  const [testDate, setTestDate] = useState(localDateKey());
  const [taskDueDate, setTaskDueDate] = useState(localDateKey(addLocalDays(new Date(), 1)));
  const [ph, setPh] = useState("");
  const [ammonia, setAmmonia] = useState("");
  const [nitrite, setNitrite] = useState("");
  const [nitrate, setNitrate] = useState("");
  const [temperature, setTemperature] = useState("");
  const [gh, setGh] = useState("");
  const [kh, setKh] = useState("");
  const [chlorine, setChlorine] = useState("");
  const [salinity, setSalinity] = useState("");
  const [specificGravity, setSpecificGravity] = useState("");
  const [testNotes, setTestNotes] = useState("");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskCategory, setTaskCategory] = useState<MaintenanceTask["category"]>("other");
  const [taskNotes, setTaskNotes] = useState("");
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>("ph");
  const [chartRange, setChartRange] = useState<"7d" | "30d" | "all">("30d");
  const [careFilter, setCareFilter] = useState<"all" | "open" | "overdue" | "completed">("all");
  const [inventoryFilter, setInventoryFilter] = useState<"all" | "livestock" | "plant">("all");
  const [lifeKind, setLifeKind] = useState<"livestock" | "plant">("livestock");
  const [lifeName, setLifeName] = useState("");
  const [lifeQuantity, setLifeQuantity] = useState("1");
  const [lifeNotes, setLifeNotes] = useState("");
  const [fishSpecies, setFishSpecies] = useState("");
  const [fishSearchQuery, setFishSearchQuery] = useState("");
  const [selectedFishId, setSelectedFishId] = useState<string | null>(null);
  const [fishDetailId, setFishDetailId] = useState<string | null>(null);
  const [fishFood, setFishFood] = useState("");
  const [fishHabitat, setFishHabitat] = useState("");
  const [fishFeedingFrequency, setFishFeedingFrequency] = useState("");
  const [fishAdultSize, setFishAdultSize] = useState("");
  const [fishTemperament, setFishTemperament] = useState("");
  const [fishTankZone, setFishTankZone] = useState("");
  const [fishWaterTemperature, setFishWaterTemperature] = useState("");
  const [fishPhRange, setFishPhRange] = useState("");
  const [fishMinimumTankVolume, setFishMinimumTankVolume] = useState("");
  const [plantGroup, setPlantGroup] = useState("");
  const [plantPlacement, setPlantPlacement] = useState("");
  const [plantLightLevel, setPlantLightLevel] = useState("");
  const [plantGroupFilter, setPlantGroupFilter] = useState<"all" | PlantGroup>("all");
  const [beginnerPlantsOnly, setBeginnerPlantsOnly] = useState(false);
  const [plantPlacementFilter, setPlantPlacementFilter] = useState<"all" | PlantPlacement>("all");
  const [backupJson, setBackupJson] = useState("");

  const activeTank = useMemo(
    () => tanks.find((tank) => tank.id === activeTankId) ?? tanks[0] ?? null,
    [tanks, activeTankId]
  );
  const selectedFish = useMemo(() => selectedFishId ? getFishById(selectedFishId) : undefined, [selectedFishId]);
  const fishDetailFish = useMemo(() => fishDetailId ? getFishById(fishDetailId) : undefined, [fishDetailId]);
  const fishSearchResults = useMemo(() => filterFishForCurrentTankType(searchFishCatalog(fishSearchQuery), activeTank?.type ?? tankType).slice(0, 8), [fishSearchQuery, activeTank?.type, tankType]);

  const refresh = useCallback(async (preferredTankId?: string) => {
    const requestId = ++loadRequestRef.current;
    try {
      setError("");
      const [savedTanks, savedArchivedTanks] = await Promise.all([
        tankRepository.list(),
        tankRepository.listArchived()
      ]);
      if (requestId !== loadRequestRef.current) return;
      const chosen = savedTanks.find((tank) => tank.id === (preferredTankId ?? activeTankIdRef.current)) ?? savedTanks[0] ?? null;
      setTanks(savedTanks);
      setArchivedTanks(savedArchivedTanks);
      setActiveTankId(chosen?.id ?? null);
      if (chosen) {
        const [savedTests, savedTasks, savedInventory] = await Promise.all([
          waterTestRepository.listForTank(chosen.id),
          maintenanceRepository.listForTank(chosen.id),
          inventoryRepository.listForTank(chosen.id)
        ]);
        if (requestId !== loadRequestRef.current) return;
        setTests(savedTests);
        setTasks(savedTasks);
        setInventory(savedInventory);
      } else {
        setTests([]);
        setTasks([]);
        setInventory([]);
      }
    } catch (e) {
      if (requestId === loadRequestRef.current) setError(e instanceof Error ? e.message : "Something went wrong while loading your aquarium.");
    } finally {
      if (requestId === loadRequestRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);
  useEffect(() => {
    contentScrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [tab]);
  useEffect(() => {
    const openCareFromReminder = (response: Notifications.NotificationResponse | null) => {
      if (response?.notification.request.content.data?.source === "tankmate-care-task") {
        setTab("Care");
      }
    };
    const subscription = Notifications.addNotificationResponseReceivedListener(openCareFromReminder);
    void Notifications.getLastNotificationResponseAsync().then(openCareFromReminder).catch(() => undefined);
    return () => subscription.remove();
  }, []);
  useEffect(() => {
    void areCareNotificationsEnabled().then(setCareNotificationsEnabled).catch(() => setCareNotificationsEnabled(false));
  }, []);
  useEffect(() => {
    if (!careNotificationsEnabled) return;
    let active = true;
    void Promise.all(tanks.map((tank) => maintenanceRepository.listForTank(tank.id)))
      .then((collections) => active ? syncCareNotifications(collections.flat(), tanks) : 0)
      .catch(() => undefined);
    return () => { active = false; };
  }, [careNotificationsEnabled, tanks, tasks]);
  useEffect(() => {
    void AsyncStorage.getItem("tankmate:unit-system").then((value) => {
      if (value === "metric" || value === "imperial") setUnitSystem(value);
    }).catch(() => undefined);
  }, []);

  const selectTank = async (tank: Tank) => {
    const requestId = ++loadRequestRef.current;
    setActiveTankId(tank.id);
    try {
      const [savedTests, savedTasks, savedInventory] = await Promise.all([
        waterTestRepository.listForTank(tank.id),
        maintenanceRepository.listForTank(tank.id),
        inventoryRepository.listForTank(tank.id)
      ]);
      if (requestId !== loadRequestRef.current) return;
      setTests(savedTests);
      setTasks(savedTasks);
      setInventory(savedInventory);
      setTab("Overview");
    } catch (e) {
      if (requestId === loadRequestRef.current) Alert.alert("Couldn't open this tank", e instanceof Error ? e.message : "Please try again.");
    }
  };

  const openTestEditor = (test: WaterTest) => {
    setEditingTestId(test.id);
    setTestDate(dateInputValue(test.testedAt));
    setPh(test.ph === undefined ? "" : String(test.ph));
    setAmmonia(test.ammoniaMgL === undefined ? "" : String(test.ammoniaMgL));
    setNitrite(test.nitriteMgL === undefined ? "" : String(test.nitriteMgL));
    setNitrate(test.nitrateMgL === undefined ? "" : String(test.nitrateMgL));
    setTemperature(test.temperatureC === undefined ? "" : String(convertTemperature(test.temperatureC, "C", temperatureUnit)));
    setGh(test.ghDgh === undefined ? "" : String(test.ghDgh));
    setKh(test.khDkh === undefined ? "" : String(test.khDkh));
    setChlorine(test.chlorineMgL === undefined ? "" : String(test.chlorineMgL));
    setSalinity(test.salinityPpt === undefined ? "" : String(test.salinityPpt));
    setSpecificGravity(test.specificGravity === undefined ? "" : String(test.specificGravity));
    setTestNotes(test.notes ?? "");
    setModal("test");
  };

  const openLifeEditor = (entry: TankLifeEntry) => {
    setEditingLifeId(entry.id);
    setLifeKind(entry.kind);
    setLifeName(entry.name);
    setLifeQuantity(String(entry.quantity));
    setLifeNotes(entry.notes ?? "");
    setFishSpecies(entry.species ?? "");
    setFishSearchQuery(entry.species ?? entry.name);
    setSelectedFishId(entry.speciesId ?? null);
    setFishFood(entry.food ?? "");
    setFishHabitat(entry.habitat ?? "");
    setFishFeedingFrequency(entry.feedingFrequency ?? "");
    setFishAdultSize(entry.adultSize ?? "");
    setFishTemperament(entry.temperament ?? "");
    setFishTankZone(entry.tankZone ?? "");
    setFishWaterTemperature(entry.waterTemperature ?? "");
    setFishPhRange(entry.phRange ?? "");
    setFishMinimumTankVolume(entry.minimumTankVolume ?? "");
    setPlantGroup(entry.plantGroup ?? "");
    setPlantPlacement(entry.placement ?? "");
    setPlantLightLevel(entry.lightLevel ?? "");
    setModal("life");
  };

  const openTaskEditor = (task: MaintenanceTask) => {
    setEditingTaskId(task.id);
    setTaskTitle(task.title);
    setTaskDueDate(dateInputValue(task.dueAt));
    setTaskCategory(task.category);
    setTaskNotes(task.notes ?? "");
    setModal("task");
  };

  const openModal = (kind: ModalKind) => {
    setError("");
    if (kind === "test") {
      setEditingTestId(null);
      setTestDate(localDateKey());
      setPh(""); setAmmonia(""); setNitrite(""); setNitrate(""); setTemperature(""); setGh(""); setKh(""); setChlorine(""); setSalinity(""); setSpecificGravity(""); setTestNotes("");
    }
    if (kind === "life") { setEditingLifeId(null); setLifeKind("livestock"); setLifeName(""); setLifeQuantity("1"); setLifeNotes(""); setFishSpecies(""); setFishSearchQuery(""); setSelectedFishId(null); setFishFood(""); setFishHabitat(""); setFishFeedingFrequency(""); setFishAdultSize(""); setFishTemperament(""); setFishTankZone(""); setFishWaterTemperature(""); setFishPhRange(""); setFishMinimumTankVolume(""); setPlantGroup(""); setPlantPlacement(""); setPlantLightLevel(""); setPlantGroupFilter("all"); setBeginnerPlantsOnly(false); setPlantPlacementFilter("all"); }
    if (kind === "task") {
      setEditingTaskId(null); setTaskTitle(""); setTaskNotes(""); setTaskCategory("other");
      setTaskDueDate(localDateKey(addLocalDays(new Date(), 1)));
    }
    if (kind === "tank") {
      setEditingTankId(null);
      setTankName("");
      setVolume(unitSystem === "metric" ? "60" : "15.9");
      setVolumeUnit(preferredTankVolumeUnit);
      setTankType("planted");
      setSetupDate(localDateKey());
    }
    setModal(kind);
  };

  const openTankEditor = (tank: Tank) => {
    setEditingTankId(tank.id);
    setTankName(tank.name);
    setVolume(String(convertVolume(tank.volumeValue, tank.volumeUnit, preferredTankVolumeUnit)));
    setVolumeUnit(preferredTankVolumeUnit);
    setTankType(tank.type);
    setSetupDate(tank.setupDate);
    setModal("tank");
  };

  const archiveTank = () => {
    if (!editingTankId) return;
    Alert.alert("Archive this aquarium?", "Its records will remain saved on this device, but it will no longer appear in your active tank list.", [
      { text: "Cancel", style: "cancel" },
      { text: "Archive tank", style: "destructive", onPress: async () => {
        try {
          await tankRepository.archive(editingTankId, today());
          setEditingTankId(null);
          setModal(null);
          await refresh();
        } catch (e) {
          Alert.alert("Couldn't archive tank", e instanceof Error ? e.message : "Please try again.");
        }
      }}
    ]);
  };

  const saveTank = async () => {
    const draft = {
      name: tankName,
      volumeValue: Number(volume),
      volumeUnit,
      type: tankType,
      setupDate
    };
    const issues = validateTankDraft(draft);
    if (issues.length) {
      Alert.alert("Check your tank details", issues[0].message);
      return;
    }
    setSaving(true);
    try {
      const stamp = today();
      const existing = editingTankId ? tanks.find((item) => item.id === editingTankId) : undefined;
      if (editingTankId && !existing) {
        throw new Error("This aquarium is no longer active. Refresh the tank list before editing it.");
      }
      const tank: Tank = existing
        ? { ...existing, ...draft, name: draft.name.trim(), updatedAt: stamp }
        : { id: makeId(), ...draft, name: draft.name.trim(), createdAt: stamp, updatedAt: stamp };
      if (existing) await tankRepository.update(tank);
      else await tankRepository.create(tank);
      setEditingTankId(null);
      setModal(null);
      setActiveTankId(tank.id);
      await refresh(tank.id);
      setTab("Overview");
    } catch (e) {
      Alert.alert("Couldn't save tank", e instanceof Error ? e.message : "Please try again.");
    } finally { setSaving(false); }
  };

  const saveTest = async () => {
    if (!activeTank) return;
    const optionalNumber = (value: string) => value.trim() === "" ? undefined : Number(value);
    const parsedTestDate = parseLocalDateOnly(testDate);
    if (!isValidDateOnly(testDate) || !parsedTestDate) {
      Alert.alert("Check the test date", "Enter a real date in YYYY-MM-DD format.");
      return;
    }
    const draft = {
      testedAt: parsedTestDate.toISOString(),
      ph: optionalNumber(ph),
      ammoniaMgL: optionalNumber(ammonia),
      nitriteMgL: optionalNumber(nitrite),
      nitrateMgL: optionalNumber(nitrate),
      temperatureC: optionalNumber(temperature) === undefined ? undefined : convertTemperature(optionalNumber(temperature)!, temperatureUnit, "C"),
      ghDgh: optionalNumber(gh),
      khDkh: optionalNumber(kh),
      chlorineMgL: optionalNumber(chlorine),
      salinityPpt: optionalNumber(salinity),
      specificGravity: optionalNumber(specificGravity),
      notes: testNotes.trim() || undefined
    };
    if ([ph, ammonia, nitrite, nitrate, temperature, gh, kh, chlorine, salinity, specificGravity].some((v) => v.trim() !== "" && !Number.isFinite(Number(v)))) {
      Alert.alert("Check your readings", "Each measurement must be a valid number. Leave fields blank if you did not test them.");
      return;
    }
    const issues = validateWaterTestForTank(draft, activeTank.type);
    if (issues.length) {
      Alert.alert("Check your readings", issues[0].message);
      return;
    }
    if ([ph, ammonia, nitrite, nitrate, temperature, gh, kh, chlorine, salinity, specificGravity].every((v) => v.trim() === "")) {
      Alert.alert("No readings entered", "Add at least one measurement to save this test.");
      return;
    }
    setSaving(true);
    try {
      const existing = editingTestId ? tests.find((item) => item.id === editingTestId) : undefined;
      const test: WaterTest = existing
        ? { ...existing, ...draft }
        : { id: makeId(), tankId: activeTank.id, ...draft, createdAt: today() };
      if (existing) await waterTestRepository.update(test);
      else await waterTestRepository.create(test);
      setEditingTestId(null);
      setTestDate(localDateKey());
      setPh(""); setAmmonia(""); setNitrite(""); setNitrate(""); setTemperature(""); setGh(""); setKh(""); setChlorine(""); setSalinity(""); setSpecificGravity(""); setTestNotes("");
      setModal(null);
      await refresh();
      setTab("Journal");
    } catch (e) {
      Alert.alert("Couldn't save test", e instanceof Error ? e.message : "Please try again.");
    } finally { setSaving(false); }
  };

  const saveLifeEntry = async () => {
    if (!activeTank) return;
    const quantity = Number(lifeQuantity);
    if (!lifeName.trim() || !Number.isInteger(quantity) || quantity < 1) {
      Alert.alert("Check this entry", "Add a name and a whole-number quantity of at least 1.");
      return;
    }
    setSaving(true);
    try {
      const existing = editingLifeId ? inventory.find((item) => item.id === editingLifeId) : undefined;
      const entry: TankLifeEntry = existing
        ? { ...existing, kind: lifeKind, name: lifeName.trim(), quantity, notes: lifeNotes.trim() || undefined, speciesId: lifeKind === "livestock" ? selectedFish?.id : undefined, species: lifeKind === "livestock" ? (selectedFish?.scientificName ?? fishSpecies.trim()) || undefined : undefined, food: lifeKind === "livestock" ? fishFood.trim() || undefined : undefined, habitat: lifeKind === "livestock" ? fishHabitat.trim() || undefined : undefined, feedingFrequency: lifeKind === "livestock" ? fishFeedingFrequency.trim() || undefined : undefined, adultSize: lifeKind === "livestock" ? fishAdultSize.trim() || undefined : undefined, temperament: lifeKind === "livestock" ? fishTemperament.trim() || undefined : undefined, tankZone: lifeKind === "livestock" ? fishTankZone.trim() || undefined : undefined, waterTemperature: lifeKind === "livestock" ? fishWaterTemperature.trim() || undefined : undefined, phRange: lifeKind === "livestock" ? fishPhRange.trim() || undefined : undefined, minimumTankVolume: lifeKind === "livestock" ? fishMinimumTankVolume.trim() || undefined : undefined, plantGroup: lifeKind === "plant" ? plantGroup || undefined : undefined, placement: lifeKind === "plant" ? plantPlacement || undefined : undefined, lightLevel: lifeKind === "plant" ? plantLightLevel || undefined : undefined }
        : { id: makeId(), tankId: activeTank.id, kind: lifeKind, name: lifeName.trim(), quantity, notes: lifeNotes.trim() || undefined, speciesId: lifeKind === "livestock" ? selectedFish?.id : undefined, species: lifeKind === "livestock" ? (selectedFish?.scientificName ?? fishSpecies.trim()) || undefined : undefined, food: lifeKind === "livestock" ? fishFood.trim() || undefined : undefined, habitat: lifeKind === "livestock" ? fishHabitat.trim() || undefined : undefined, feedingFrequency: lifeKind === "livestock" ? fishFeedingFrequency.trim() || undefined : undefined, adultSize: lifeKind === "livestock" ? fishAdultSize.trim() || undefined : undefined, temperament: lifeKind === "livestock" ? fishTemperament.trim() || undefined : undefined, tankZone: lifeKind === "livestock" ? fishTankZone.trim() || undefined : undefined, waterTemperature: lifeKind === "livestock" ? fishWaterTemperature.trim() || undefined : undefined, phRange: lifeKind === "livestock" ? fishPhRange.trim() || undefined : undefined, minimumTankVolume: lifeKind === "livestock" ? fishMinimumTankVolume.trim() || undefined : undefined, plantGroup: lifeKind === "plant" ? plantGroup || undefined : undefined, placement: lifeKind === "plant" ? plantPlacement || undefined : undefined, lightLevel: lifeKind === "plant" ? plantLightLevel || undefined : undefined, createdAt: today() };
      if (existing) await inventoryRepository.update(entry);
      else await inventoryRepository.create(entry);
      setEditingLifeId(null);
      setLifeName(""); setLifeQuantity("1"); setLifeNotes("");
      setModal(null);
      await refresh(activeTank.id);
      setTab("Overview");
    } catch (e) {
      Alert.alert("Couldn't save entry", e instanceof Error ? e.message : "Please try again.");
    } finally { setSaving(false); }
  };

  const saveTask = async () => {
    if (!activeTank) return;
    if (!taskTitle.trim()) {
      Alert.alert("Add a task name", "For example, clean the filter or test the water.");
      return;
    }
    setSaving(true);
    try {
      const parsedDue = parseLocalDateOnly(taskDueDate);
      if (!isValidDateOnly(taskDueDate) || !parsedDue) {
        Alert.alert("Check the due date", "Enter a real date in YYYY-MM-DD format.");
        return;
      }
      const existing = editingTaskId ? tasks.find((item) => item.id === editingTaskId) : undefined;
      const task: MaintenanceTask = {
        ...(existing ?? { id: makeId(), tankId: activeTank.id }),
        category: taskCategory,
        title: taskTitle.trim(), dueAt: parsedDue.toISOString(), notes: taskNotes.trim() || undefined
      };
      if (existing) await maintenanceRepository.update(task);
      else await maintenanceRepository.create(task);
      setEditingTaskId(null);
      setTaskTitle("");
      setModal(null);
      await refresh();
      setTab("Care");
    } catch (e) {
      Alert.alert("Couldn't save task", e instanceof Error ? e.message : "Please try again.");
    } finally { setSaving(false); }
  };

  const exportLocalBackup = async () => {
    try {
      const payload = await exportTankmateBackup();
      await Share.share({
        title: "Tankmate local backup",
        message: payload
      });
    } catch (e) {
      Alert.alert("Couldn't prepare backup", e instanceof Error ? e.message : "Please try again.");
    }
  };


  const deleteAllLocalData = () => {
    Alert.alert(
      "Delete all Tankmate data?",
      "This permanently removes every tank profile, water test, care task, and livestock/plant entry stored by Tankmate on this device. Export a backup first if you may want these records later. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete all data", style: "destructive", onPress: async () => {
          // Invalidate any in-flight refresh so stale reads cannot repopulate deleted state.
          ++loadRequestRef.current;
          setSaving(true);
          try {
            await deleteTankmateLocalData(AsyncStorage);
            activeTankIdRef.current = null;
            setActiveTankId(null);
            setLoading(false);
            setTanks([]);
            setArchivedTanks([]);
            setTests([]);
            setTasks([]);
            setInventory([]);
            setTab("My tanks");
            Alert.alert("Local data deleted", "All Tankmate collections were removed from this device.");
          } catch (e) {
            Alert.alert("Deletion could not be verified", e instanceof Error ? e.message : "Some local records may remain. Please retry.");
            await refresh();
          } finally {
            setSaving(false);
          }
        }}
      ]
    );
  };

  const importLocalBackup = () => {
    try {
      const backup = parseTankmateBackup(backupJson);
      const counts = backup.appData;
      Alert.alert(
        "Replace local Tankmate data?",
        "This replaces the records currently stored on this device with " +
          counts.tanks.length + " tanks, " + counts.waterTests.length + " water tests, " +
          counts.careTasks.length + " care tasks, and " + counts.inventory.length +
          " inventory entries. Export your current data first if you may need it. Restore replaces all four local collections; if storage is interrupted, recovery is best-effort and cannot be guaranteed.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Replace local data", style: "destructive", onPress: async () => {
            setSaving(true);
            try {
              const summary = await restoreTankmateBackup(backupJson);
              setBackupJson("");
              setModal(null);
              await refresh();
              setTab("My tanks");
              Alert.alert("Backup restored", summary.tanks + " tanks and " +
                (summary.waterTests + summary.careTasks + summary.inventory) +
                " related records were restored on this device.");
            } catch (e) {
              Alert.alert("Restore failed", e instanceof Error ? e.message : "Your local data could not be restored.");
            } finally {
              setSaving(false);
            }
          }}
        ]
      );
    } catch (e) {
      Alert.alert("Backup not recognised", e instanceof Error ? e.message : "Check the backup text and try again.");
    }
  };

  const restoreTank = async (tank: Tank) => {
    try {
      await tankRepository.restore(tank.id, today());
      setActiveTankId(tank.id);
      await refresh(tank.id);
      setTab("Overview");
    } catch (e) {
      Alert.alert("Couldn't restore tank", e instanceof Error ? e.message : "Please try again.");
    }
  };

  const removeWaterTest = (test: WaterTest) => {
    Alert.alert("Delete this water test?", "This journal entry will be removed from this device.", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: async () => {
        try {
          await waterTestRepository.remove(test.id);
          await refresh(activeTank?.id);
        } catch (e) {
          Alert.alert("Couldn't delete entry", e instanceof Error ? e.message : "Please try again.");
        }
      }}
    ]);
  };

  const removeTask = (task: MaintenanceTask) => {
    Alert.alert("Remove this care task?", "This task will be removed from your care list.", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: async () => {
        try {
          await maintenanceRepository.remove(task.id);
          await refresh(activeTank?.id);
        } catch (e) {
          Alert.alert("Couldn't remove task", e instanceof Error ? e.message : "Please try again.");
        }
      }}
    ]);
  };

  const removeLifeEntry = (entry: TankLifeEntry) => {
    Alert.alert("Remove this inventory entry?", "This will remove the saved fish or plant entry.", [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: async () => {
        try {
          await inventoryRepository.remove(entry.id);
          await refresh(activeTank?.id);
        } catch (e) {
          Alert.alert("Couldn't remove entry", e instanceof Error ? e.message : "Please try again.");
        }
      }}
    ]);
  };

  const toggleTask = async (task: MaintenanceTask) => {
    try {
      await maintenanceRepository.update({
        ...task,
        completedAt: task.completedAt ? undefined : today()
      });
      await refresh();
    } catch (e) {
      Alert.alert("Couldn't update task", e instanceof Error ? e.message : "Please try again.");
    }
  };

  const latest = tests[0];
  const overviewMetrics = useMemo(
    () => activeTank ? buildTankOverviewMetrics(activeTank.id, tests, tasks, inventory) : null,
    [activeTank?.id, tests, tasks, inventory]
  );
  const isSaltwaterSystem = activeTank?.type === "brackish" || activeTank?.type === "marine";
  const recordedMeasurementCount = latest ? [latest.ph, latest.ammoniaMgL, latest.nitriteMgL, latest.nitrateMgL, latest.temperatureC, latest.ghDgh, latest.khDkh, latest.chlorineMgL, ...(isSaltwaterSystem ? [latest.salinityPpt, latest.specificGravity] : [])].filter((value) => value !== undefined).length : 0;
  const applicableMeasurementCount = isSaltwaterSystem ? 10 : 8;
  const waterCheck = useMemo(() => {
    if (!latest) return { status: "missing" as const, title: "No water test recorded", detail: "Log your test-kit results to start a water-quality record." };
    const detected = [
      latest.ammoniaMgL !== undefined && latest.ammoniaMgL > 0 ? "ammonia" : "",
      latest.nitriteMgL !== undefined && latest.nitriteMgL > 0 ? "nitrite" : "",
      latest.chlorineMgL !== undefined && latest.chlorineMgL > 0 ? "chlorine" : ""
    ].filter(Boolean);
    const missing = [
      latest.ammoniaMgL === undefined ? "ammonia" : "",
      latest.nitriteMgL === undefined ? "nitrite" : ""
    ].filter(Boolean);
    if (detected.length) return { status: "review" as const, title: "Readings need review", detail: "Your latest log contains a value above zero for " + detected.join(", ") + ". Recheck the test and seek species-specific guidance." };
    if (missing.length) return { status: "incomplete" as const, title: "Water check incomplete", detail: "No value above zero was recorded, but " + missing.join(", ") + " still need to be tested." };
    return { status: "logged" as const, title: "Ammonia and nitrite logged as zero", detail: "Neither was recorded above zero in the latest test. This is a record, not a guarantee that the tank is safe; log chlorine separately when tested." };
  }, [latest]);
  const pendingTasks = useMemo(() => tasks.filter((task) => !task.completedAt), [tasks]);
  const visibleInventory = useMemo(() => inventory.filter((entry) => inventoryFilter === "all" || entry.kind === inventoryFilter), [inventory, inventoryFilter]);
  const activePlantWaterType = activeTank?.type === "brackish" ? "brackish" : activeTank?.type === "marine" ? "marine" : "freshwater";
  const visiblePlantSuggestions = useMemo(() => filterPlantCatalog(freshwaterPlantCatalog, { group: plantGroupFilter, placement: plantPlacementFilter, beginnerFriendlyOnly: beginnerPlantsOnly, waterType: activePlantWaterType }), [plantGroupFilter, plantPlacementFilter, beginnerPlantsOnly, activePlantWaterType]);
  const selectedPlant = freshwaterPlantCatalog.find((plant) => plant.name === lifeName);
  const selectedPlantSourceIds = selectedPlant?.sourceIds ?? [];
  const visiblePlantReference = plantReferences.find((source) => selectedPlantSourceIds.includes(source.id));
   const generalPlantCareSource = plantReferences.find((source) => source.id === "aqueon-aquatic-plant-basics");
  const metricOptions: { key: MetricKey; label: string; unit: string }[] = [
    { key: "ph", label: "pH", unit: "" },
    { key: "ammoniaMgL", label: "Ammonia", unit: "mg/L" },
    { key: "nitriteMgL", label: "Nitrite", unit: "mg/L" },
    { key: "nitrateMgL", label: "Nitrate", unit: "mg/L" },
    { key: "temperatureC", label: "Temp.", unit: "°" + temperatureUnit },
    { key: "ghDgh", label: "GH", unit: "dGH" },
    { key: "khDkh", label: "KH", unit: "dKH" },
    { key: "chlorineMgL", label: "Chlorine", unit: "mg/L" },
    { key: "salinityPpt", label: "Salinity", unit: "ppt" },
    { key: "specificGravity", label: "Specific gravity", unit: "SG" }
  ];
  const visibleMetricOptions = metricOptions.filter((item) =>
    (item.key !== "salinityPpt" && item.key !== "specificGravity") ||
    activeTank?.type === "brackish" || activeTank?.type === "marine"
  );
  const activeMetric = visibleMetricOptions.find((item) => item.key === selectedMetric) ?? visibleMetricOptions[0];
  useEffect(() => {
    if ((selectedMetric === "salinityPpt" || selectedMetric === "specificGravity") &&
        activeTank && activeTank.type !== "brackish" && activeTank.type !== "marine") {
      setSelectedMetric("ph");
    }
  }, [activeTank?.type, selectedMetric]);
  const overdueTaskCount = useMemo(() => tasks.filter((task) => isTaskOverdue(task)).length, [tasks]);
  const completedTaskCount = useMemo(() => tasks.filter((task) => !!task.completedAt).length, [tasks]);
  const visibleCareTasks = useMemo(() => tasks
    .filter((task) => careFilter === "all" || (careFilter === "open" && !task.completedAt) || (careFilter === "overdue" && isTaskOverdue(task)) || (careFilter === "completed" && !!task.completedAt))
    .sort((a, b) => Number(!!a.completedAt) - Number(!!b.completedAt) || a.dueAt.localeCompare(b.dueAt)), [tasks, careFilter]);
  const chartPoints = useMemo(() => buildWaterTrendPoints(
    tests,
    selectedMetric,
    chartRange === "all" ? null : chartRange === "7d" ? 7 : 30,
    Date.now(),
    10,
    (value) => selectedMetric === "temperatureC" ? convertTemperature(value, "C", temperatureUnit) : value
  ), [tests, chartRange, selectedMetric, temperatureUnit]);
  const chartMax = useMemo(() => Math.max(1, ...chartPoints.map((point) => point.value ?? 0)), [chartPoints]);
  const tabs: { label: Tab; title: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { label: "Overview", title: "Home", icon: "grid-outline" },
    { label: "Journal", title: "Journal", icon: "book-outline" },
    { label: "Care", title: "Care", icon: "calendar-outline" },
    { label: "My tanks", title: "Tanks", icon: "fish-outline" },
    { label: "Settings", title: "Settings", icon: "settings-outline" }
  ];

  if (loading) {
    return <SafeAreaView style={styles.safe}><View style={styles.loading} accessibilityRole="progressbar" accessibilityLabel="Loading your tanks"><ActivityIndicator size="large" color={colors.forest} /><Text style={styles.muted}>Getting your tanks ready…</Text></View></SafeAreaView>;
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.appHeader}>
        <View>
          <Text style={styles.eyebrow}>A CALMER WAY TO CARE</Text>
          <Text style={styles.brand}>tankmate<Text style={styles.period}>.</Text></Text>
        </View>
        <View style={styles.headerMark}><Ionicons name="water" size={20} color={colors.forest} /></View>
      </View>

      <View style={styles.pageIntro} accessibilityLiveRegion="polite">
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text accessibilityRole="header" style={styles.heading}>{tab === "Overview" ? "Your little ecosystem." : tab === "Journal" ? "The water journal." : tab === "Care" ? "Care, made mindful." : tab === "My tanks" ? "Your aquariums." : "Your Tankmate settings."}</Text>
          <Text style={styles.subheading}>{tab === "Overview" ? "Small observations. Better care." : tab === "Journal" ? "A clear history of what you've measured." : tab === "Care" ? "Keep the little routines on track." : tab === "My tanks" ? "Every tank has its own story." : "Preferences, backups and local data."}</Text>
        </View>
        {activeTank && <View style={styles.activeBadge}><View style={styles.activeDot}/><Text style={styles.activeBadgeText}>LOCAL</Text></View>}
      </View>

      {tanks.length > 1 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.tankSwitcherContent} style={styles.tankSwitcher}>
          {tanks.map((tank) => (
            <Pressable key={tank.id} onPress={() => { if (tank.id !== activeTank?.id) void selectTank(tank); }} accessibilityRole="button" accessibilityState={{ selected: activeTank?.id === tank.id }} accessibilityLabel={`Switch to ${tank.name}`} style={[styles.tankSwitcherChip, activeTank?.id === tank.id && styles.tankSwitcherChipActive]}>
              <Ionicons name={tank.type === "marine" ? "water-outline" : tank.type === "brackish" ? "fish-outline" : "leaf-outline"} size={13} color={activeTank?.id === tank.id ? colors.forest : colors.muted}/>
              <Text numberOfLines={1} style={[styles.tankSwitcherText, activeTank?.id === tank.id && styles.tankSwitcherTextActive]}>{tank.name}</Text>
              {activeTank?.id === tank.id && <View style={styles.tankSwitcherDot}/>}
            </Pressable>
          ))}
        </ScrollView>
      )}

      {!!error && <Pressable onPress={() => void refresh()} style={styles.errorBox} accessibilityRole="button" accessibilityLabel={"Retry after error: " + error} accessibilityHint="Refresh Tankmate data"><Ionicons name="alert-circle-outline" size={18} color={colors.danger}/><Text style={styles.errorText} accessibilityRole="alert">{error}  Tap to retry.</Text></Pressable>}

      <ScrollView ref={contentScrollRef} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" nestedScrollEnabled removeClippedSubviews={Platform.OS === "android"} overScrollMode="never">
        {tab === "Overview" && (
          <>
            {activeTank ? (
              <>
                <View style={styles.heroCard}>
                  <View style={styles.heroVisual}>
                    <View style={styles.heroGlow}/><Ionicons name="leaf" size={27} color={colors.heroIcon}/><Text style={styles.heroCaption}>{activeTank.type === "planted" ? "PLANTED FRESHWATER" : activeTank.type === "brackish" ? "BRACKISH AQUARIUM" : activeTank.type === "marine" ? "MARINE AQUARIUM" : "FRESHWATER AQUARIUM"}</Text>
                  </View>
                  <View style={styles.heroDetails}>
                    <View style={styles.rowBetween}>
                      <View style={{ flex: 1 }}><Text style={styles.tankName}>{activeTank.name}</Text><Text style={styles.tankMeta}>{formatTankVolume(activeTank)} · Since {formatDate(activeTank.setupDate)}</Text></View>
                      <Pressable onPress={() => openTankEditor(activeTank)} style={styles.roundAction} accessibilityRole="button" accessibilityLabel={`Edit ${activeTank.name}`}><Ionicons name="pencil-outline" size={17} color={colors.ink}/></Pressable>
                    </View>
                    <View style={styles.heroDivider}/>
                    <View style={styles.rowBetween}>
                      <Text style={styles.subtleLabel}>{latest ? `Last water log · ${formatDate(latest.testedAt)}` : "No water tests logged yet"}</Text>
                      <Pressable onPress={() => openModal("test")} style={styles.inlineAction} accessibilityRole="button" accessibilityLabel="Log a water test"><Ionicons name="add" size={15} color={colors.forest}/><Text style={styles.inlineActionText}>Log test</Text></Pressable>
                    </View>
                  </View>
                </View>

                {overviewMetrics && <View style={styles.readingGrid}>
                  {[
                    { label: "Water logs", value: String(overviewMetrics.waterTestCount), note: overviewMetrics.latestTestAgeDays === null ? "No test history" : overviewMetrics.latestTestAgeDays === 0 ? "Latest log today" : `Latest log ${overviewMetrics.latestTestAgeDays}d ago` },
                    { label: "Livestock", value: String(overviewMetrics.livestockUnits), note: "Recorded animals" },
                    { label: "Plants", value: String(overviewMetrics.plantUnits), note: "Recorded plants" },
                    { label: "Open care", value: String(overviewMetrics.openTaskCount), note: `${overviewMetrics.overdueTaskCount} overdue · ${overviewMetrics.completedTaskCount} done` }
                  ].map((item) => <View key={item.label} style={styles.metricCard}><Text style={styles.metricLabel}>{item.label}</Text><Text style={styles.metricValue}>{item.value}</Text><Text style={styles.metricNote}>{item.note}</Text></View>)}
                </View>}

                <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Water snapshot</Text><Text style={styles.sectionHint}>{latest ? "Your latest recorded readings" : "Your readings will appear here"}</Text></View><Pressable onPress={() => setTab("Journal")} accessibilityRole="button" accessibilityLabel="Open water journal"><Text style={styles.textLink}>Journal <Ionicons name="arrow-forward" size={11}/></Text></Pressable></View>
                <View style={styles.readingGrid}>
                  {[
                    { label: "pH", value: displayValue(latest?.ph), icon: "water-outline" as const },
                    { label: "Ammonia", value: displayValue(latest?.ammoniaMgL, "mg/L"), icon: "flask-outline" as const },
                    { label: "Nitrite", value: displayValue(latest?.nitriteMgL, "mg/L"), icon: "analytics-outline" as const },
                    { label: "Nitrate", value: displayValue(latest?.nitrateMgL, "mg/L"), icon: "leaf-outline" as const },
                    { label: "Temperature", value: formatTemperature(latest?.temperatureC), icon: "thermometer-outline" as const },
                    { label: "GH", value: displayValue(latest?.ghDgh, "dGH"), icon: "water-outline" as const },
                    { label: "KH", value: displayValue(latest?.khDkh, "dKH"), icon: "analytics-outline" as const },
                    { label: "Chlorine", value: displayValue(latest?.chlorineMgL, "mg/L"), icon: "flask-outline" as const },
                    ...(isSaltwaterSystem ? [
                      { label: "Salinity", value: displayValue(latest?.salinityPpt, "ppt"), icon: "water-outline" as const },
                      { label: "Specific gravity", value: displayValue(latest?.specificGravity, "SG"), icon: "analytics-outline" as const }
                    ] : [])
                  ].map((item) => <View key={item.label} style={styles.metricCard}><View style={styles.metricTop}><View style={styles.metricIcon}><Ionicons name={item.icon} size={16} color={colors.forest}/></View><Text style={styles.metricLabel}>{item.label}</Text></View><Text style={styles.metricValue}>{item.value}</Text><Text style={styles.metricNote}>{latest ? "Latest saved value" : "Not recorded"}</Text></View>)}
                </View>

                <View style={styles.healthCard}>
                  <View style={[styles.healthIcon, waterCheck.status === "review" && styles.healthIconWarning]}><Ionicons name={waterCheck.status === "review" ? "alert-circle-outline" : waterCheck.status === "missing" || waterCheck.status === "incomplete" ? "time-outline" : "shield-checkmark-outline"} size={19} color={waterCheck.status === "review" ? colors.warning : colors.forest}/></View>
                  <View style={{flex:1}}><Text style={styles.healthTitle}>{waterCheck.title}</Text><Text style={styles.healthDetail}>{waterCheck.detail}</Text><Text style={styles.healthMeta}>{latest ? `${recordedMeasurementCount}/${applicableMeasurementCount} applicable measurements recorded · ${formatDate(latest.testedAt)}` : "No measurements saved yet"}</Text></View>
                  <Pressable onPress={() => openModal("test")} accessibilityRole="button" accessibilityLabel="Record water test"><Ionicons name="add-circle-outline" size={22} color={colors.forest}/></Pressable>
                </View>
                <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>On your care list</Text><Text style={styles.sectionHint}>A gentle nudge, not a rigid rule</Text></View><Pressable onPress={() => setTab("Care")} accessibilityRole="button" accessibilityLabel="Open care tasks"><Text style={styles.textLink}>See all <Ionicons name="arrow-forward" size={11}/></Text></Pressable></View>
                {pendingTasks.slice(0,2).map((task) => <TaskRow key={task.id} task={task} onToggle={() => void toggleTask(task)} onEdit={() => openTaskEditor(task)} onDelete={() => removeTask(task)}/>)}
                {pendingTasks.length === 0 && <View style={styles.emptyInline}><Ionicons name="checkmark-circle-outline" size={20} color={colors.forest}/><Text style={styles.emptyInlineText}>No pending tasks. Add a routine when you're ready.</Text></View>}
                <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Life in this tank</Text><Text style={styles.sectionHint}>Keep track of your fish and plants</Text></View><Pressable onPress={() => openModal("life")} accessibilityRole="button" accessibilityLabel="Add fish or plant inventory entry"><Text style={styles.textLink}>+ Add entry</Text></Pressable></View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}>
                  <View style={styles.metricPicker}>{([{key:"all",label:"All"},{key:"livestock",label:"Fish & livestock"},{key:"plant",label:"Plants"}] as const).map((item) => <Pressable key={item.key} onPress={() => setInventoryFilter(item.key)} accessibilityRole="button" accessibilityLabel={`Filter inventory: ${item.label}`} accessibilityState={{selected:inventoryFilter === item.key}} style={[styles.metricChip,inventoryFilter === item.key && styles.metricChipActive]}><Text style={[styles.metricChipText,inventoryFilter === item.key && styles.metricChipTextActive]}>{item.label}</Text></Pressable>)}</View>
                </ScrollView>
                {visibleInventory.length === 0 ? <View style={styles.emptyInline}><Ionicons name={inventoryFilter === "plant" ? "leaf-outline" : "fish-outline"} size={19} color={colors.forest}/><Text style={styles.emptyInlineText}>{inventory.length === 0 ? "Add fish or plants to keep a simple inventory." : "No entries in this category yet."}</Text></View> : visibleInventory.map((entry) => <View key={entry.id} style={styles.lifeRow}><View style={styles.lifeIcon}><Ionicons name={entry.kind === "plant" ? "leaf-outline" : "fish-outline"} size={17} color={colors.forest}/></View><View style={{flex:1}}><Text style={styles.taskName}>{entry.name}</Text><Text style={styles.taskDue}>{entry.kind === "plant" ? "Plant" : "Livestock"} · Quantity {entry.quantity}{inventoryDetails(entry) ? " · " + inventoryDetails(entry) : ""}{entry.notes ? " · " + entry.notes : ""}</Text></View><Pressable onPress={() => openLifeEditor(entry)} style={styles.editTankButton} accessibilityRole="button" accessibilityLabel="Edit inventory entry"><Ionicons name="pencil-outline" size={15} color={colors.forest}/></Pressable><Pressable onPress={() => removeLifeEntry(entry)} style={styles.rowDelete} accessibilityRole="button" accessibilityLabel={`Remove ${entry.name}`}><Ionicons name="trash-outline" size={15} color={colors.danger}/></Pressable></View>)}
                <View style={styles.trustNote}><Ionicons name="shield-checkmark-outline" size={18} color={colors.gold}/><Text style={styles.trustText}>Tankmate keeps your records organised. A reading alone cannot confirm that every fish is safe or healthy.</Text></View>
              </>
            ) : (
              <EmptyState icon="water-outline" title="A home for your aquarium" body="Create your first tank to start a thoughtful water journal and care routine." action="Add your first tank" onPress={() => openModal("tank")}/>
            )}
          </>
        )}

        {tab === "Journal" && (
          <>
            <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>{activeTank?.name ?? "Choose a tank"}</Text><Text style={styles.sectionHint}>Water test history</Text></View>{activeTank && <Pressable onPress={() => openModal("test")} style={styles.primarySmall} accessibilityRole="button" accessibilityLabel="Create a new water test"><Ionicons name="add" size={15} color={colors.onPrimary}/><Text style={styles.primarySmallText}>New test</Text></Pressable>}</View>
            {tests.length >= 2 && <View style={styles.chartCard}>
              <View style={styles.rowBetween}><View><Text style={styles.sectionTitle}>Reading trend</Text><Text style={styles.sectionHint}>{chartRange === "all" ? "Up to 10 recent records" : `Last ${chartRange === "7d" ? "7 days" : "30 days"}`} · {activeMetric.unit || "unitless"}</Text></View><Ionicons name="stats-chart-outline" size={18} color={colors.forest}/></View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}><View style={styles.metricPicker}>{(["7d","30d","all"] as const).map((range) => <Pressable key={range} onPress={() => setChartRange(range)} accessibilityRole="button" accessibilityLabel={range === "all" ? "Show all recent readings" : `Show readings from the last ${range === "7d" ? "7 days" : "30 days"}`} accessibilityState={{selected:chartRange === range}} style={[styles.metricChip,chartRange === range && styles.metricChipActive]}><Text style={[styles.metricChipText,chartRange === range && styles.metricChipTextActive]}>{range === "all" ? "All" : range.toUpperCase()}</Text></Pressable>)}</View></ScrollView>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}><View style={styles.metricPicker}>{visibleMetricOptions.map((metric) => <Pressable key={metric.key} onPress={() => setSelectedMetric(metric.key)} accessibilityRole="button" accessibilityLabel={`Show ${metric.label} trend`} accessibilityState={{selected:selectedMetric === metric.key}} style={[styles.metricChip,selectedMetric === metric.key && styles.metricChipActive]}><Text style={[styles.metricChipText,selectedMetric === metric.key && styles.metricChipTextActive]}>{metric.label}</Text></Pressable>)}</View></ScrollView>
              {chartPoints.length >= 2 ? <View style={styles.chartBars}>{chartPoints.map((point) => <View key={point.id} style={styles.chartColumn} accessibilityLabel={`${activeMetric.label}: ${point.value}${activeMetric.unit ? ` ${activeMetric.unit}` : ""}, ${formatDate(point.date)}`}><Text style={styles.chartValue}>{point.value}</Text><View style={styles.chartTrack}><View style={[styles.chartBar,{height: Math.max(5,((point.value ?? 0)/chartMax)*72)}]}/></View><Text style={styles.chartDate}>{new Date(point.date).toLocaleDateString(undefined,{day:"numeric",month:"short"})}</Text></View>)}</View> : <Text style={styles.chartEmpty}>{chartPoints.length === 0 ? `No ${activeMetric.label} readings in this date range.` : `Only one ${activeMetric.label} reading in this date range. Add another to see a trend.`}</Text>}
            </View>}
            {!activeTank ? <EmptyState icon="book-outline" title="No tank selected" body="Create a tank before recording water tests." action="Create tank" onPress={() => openModal("tank")}/> : tests.length === 0 ? <EmptyState icon="flask-outline" title="Your journal starts here" body="Record the measurements from your test kit. Leave untested fields blank." action="Record a water test" onPress={() => openModal("test")}/> : tests.map((test) => <View key={test.id} style={styles.historyCard}><View style={styles.rowBetween}><View><Text style={styles.historyDate}>{formatDate(test.testedAt)}</Text><Text style={styles.historyMeta}>Water test · {new Date(test.testedAt).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}</Text></View><Pressable onPress={() => openTestEditor(test)} style={styles.editTankButton} accessibilityRole="button" accessibilityLabel="Edit water test"><Ionicons name="pencil-outline" size={15} color={colors.forest}/></Pressable><Pressable onPress={() => removeWaterTest(test)} style={styles.rowDelete} accessibilityRole="button" accessibilityLabel="Delete water test"><Ionicons name="trash-outline" size={15} color={colors.danger}/></Pressable></View><View style={styles.historyMetrics}>{[["pH",displayValue(test.ph)],["Ammonia",displayValue(test.ammoniaMgL,"mg/L")],["Nitrite",displayValue(test.nitriteMgL,"mg/L")],["Nitrate",displayValue(test.nitrateMgL,"mg/L")],["Temp.",formatTemperature(test.temperatureC)],["GH",displayValue(test.ghDgh,"dGH")],["KH",displayValue(test.khDkh,"dKH")],["Chlorine",displayValue(test.chlorineMgL,"mg/L")],["Salinity",displayValue(test.salinityPpt,"ppt")],["Specific gravity",displayValue(test.specificGravity,"SG")]].map(([label,value]) => <View key={label} style={styles.historyMetric}><Text style={styles.historyMetricLabel}>{label}</Text><Text style={styles.historyMetricValue}>{value}</Text></View>)}</View>{!!test.notes && <Text style={styles.historyNotes}>{test.notes}</Text>}</View>)}
            <Text style={styles.disclaimer}>Measurements are shown as recorded, not graded against one universal aquarium range.</Text>
          </>
        )}

        {tab === "Care" && (
          <>
            <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Care routine</Text><Text style={styles.sectionHint}>You decide what belongs on this list</Text></View>{activeTank && <Pressable onPress={() => openModal("task")} style={styles.primarySmall} accessibilityRole="button" accessibilityLabel="Add a care task"><Ionicons name="add" size={15} color={colors.onPrimary}/><Text style={styles.primarySmallText}>Add task</Text></Pressable>}</View>
            {!activeTank ? <EmptyState icon="calendar-outline" title="Start with a tank" body="Your care routines are organised tank by tank." action="Create tank" onPress={() => openModal("tank")}/> : tasks.length === 0 ? <EmptyState icon="leaf-outline" title="Make care feel manageable" body="Add your own reminders for water changes, filter checks, plant care or anything you want to remember." action="Add a care task" onPress={() => openModal("task")}/> : <>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}><View style={styles.metricPicker}>
                {([{key:"all",label:"All " + tasks.length},{key:"open",label:"Open " + (tasks.length-completedTaskCount)},{key:"overdue",label:"Overdue " + overdueTaskCount},{key:"completed",label:"Done " + completedTaskCount}] as const).map((filter) => <Pressable key={filter.key} onPress={() => setCareFilter(filter.key)} accessibilityRole="button" accessibilityState={{selected:careFilter === filter.key}} accessibilityLabel={"Show " + filter.key + " care tasks"} style={[styles.metricChip,careFilter === filter.key && styles.metricChipActive]}><Text style={[styles.metricChipText,careFilter === filter.key && styles.metricChipTextActive]}>{filter.label}</Text></Pressable>)}
              </View></ScrollView>
              {visibleCareTasks.length ? visibleCareTasks.map((task) => <TaskRow key={task.id} task={task} onToggle={() => void toggleTask(task)} onEdit={() => openTaskEditor(task)} onDelete={() => removeTask(task)}/>) : <View style={styles.emptyInline}><Ionicons name="checkmark-circle-outline" size={20} color={colors.forest}/><Text style={styles.emptyInlineText}>{careFilter === "overdue" ? "No overdue tasks. Your list is up to date." : careFilter === "completed" ? "Completed tasks will appear here." : "No open tasks. Add a routine when you're ready."}</Text></View>}
            </>}
            <Text style={styles.disclaimer}>Overdue is based only on the due date you chose; it is a reminder status, not an aquarium-health assessment. Tankmate does not prescribe a universal water-change or dosing schedule.</Text>
          </>
        )}

        {tab === "My tanks" && (
          <>
            <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Your collection</Text><Text style={styles.sectionHint}>{tanks.length} {tanks.length === 1 ? "aquarium" : "aquariums"} saved on this device</Text></View><Pressable onPress={() => openModal("tank")} style={styles.primarySmall} accessibilityRole="button" accessibilityLabel="Add a new aquarium"><Ionicons name="add" size={15} color={colors.onPrimary}/><Text style={styles.primarySmallText}>Add tank</Text></Pressable></View>
            {tanks.length === 0 ? <EmptyState icon="fish-outline" title="Your aquariums belong here" body="Keep each tank's records separate and easy to find." action="Create a tank" onPress={() => openModal("tank")}/> : tanks.map((tank) => <View key={tank.id} style={[styles.tankListCard, activeTank?.id === tank.id && styles.tankListCardActive]}><Pressable onPress={() => void selectTank(tank)} accessibilityRole="button" accessibilityLabel={`Select tank ${tank.name}`} style={{flex:1,flexDirection:"row",alignItems:"center",gap:11}}><View style={styles.tankListIcon}><Ionicons name="water" size={20} color={colors.forest}/></View><View style={{flex:1}}><Text style={styles.tankListName}>{tank.name}</Text><Text style={styles.tankListMeta}>{formatTankVolume(tank)} · {tank.type === "planted" ? "Planted freshwater" : tank.type === "brackish" ? "Brackish" : tank.type === "marine" ? "Marine" : "Freshwater"}</Text></View>{activeTank?.id === tank.id ? <Ionicons name="checkmark-circle" size={20} color={colors.forest}/> : <Ionicons name="chevron-forward" size={18} color={colors.muted}/>}</Pressable><Pressable onPress={() => openTankEditor(tank)} style={styles.editTankButton} accessibilityRole="button" accessibilityLabel={`Edit ${tank.name}`}><Ionicons name="pencil-outline" size={16} color={colors.forest}/></Pressable></View>)}
            {archivedTanks.length > 0 && <View style={{marginTop:22}}><View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Archived aquariums</Text><Text style={styles.sectionHint}>Their records are kept until you restore them.</Text></View></View>{archivedTanks.map((tank) => <View key={tank.id} style={styles.tankListCard}><View style={styles.tankListIcon}><Ionicons name="archive-outline" size={19} color={colors.muted}/></View><View style={{flex:1}}><Text style={styles.tankListName}>{tank.name}</Text><Text style={styles.tankListMeta}>Archived · {formatTankVolume(tank)}</Text></View><Pressable onPress={() => void restoreTank(tank)} accessibilityRole="button" accessibilityLabel={`Restore ${tank.name}`} style={styles.restoreButton}><Text style={styles.restoreButtonText}>Restore</Text></Pressable></View>)}</View>}
          </>
        )}
        {tab === "Settings" && (
          <>
            <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Care notifications</Text><Text style={styles.sectionHint}>Optional on-device reminders for upcoming care tasks.</Text></View></View>
            <View style={styles.formInfo}><Ionicons name="notifications-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>Reminders are scheduled locally on this device for 9:00 AM on the task due date. Tankmate does not send your aquarium data to a notification server.</Text></View>
            <Pressable onPress={() => void toggleCareNotifications()} style={[styles.secondarySmall,{justifyContent:"center",marginTop:10,marginBottom:20}]} accessibilityRole="button" accessibilityLabel={careNotificationsEnabled ? "Disable care notifications" : "Enable care notifications"} accessibilityState={{selected:careNotificationsEnabled}}><Ionicons name={careNotificationsEnabled ? "notifications-off-outline" : "notifications-outline"} size={16} color={colors.forest}/><Text style={styles.secondarySmallText}>{careNotificationsEnabled ? "Disable care reminders" : "Enable care reminders"}</Text></Pressable>
            <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Display units</Text><Text style={styles.sectionHint}>Change how measurements are shown. Saved water readings stay unchanged.</Text></View></View>
            <View style={styles.formInfo}><Ionicons name="globe-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>Metric uses litres and Celsius. Imperial uses US gallons and Fahrenheit.</Text></View>
            <View style={[styles.choiceRow,{marginBottom:18,marginTop:10}]}><Choice label="Metric · L / °C" active={unitSystem === "metric"} onPress={() => void saveUnitSystem("metric")}/><Choice label="Imperial · US gal / °F" active={unitSystem === "imperial"} onPress={() => void saveUnitSystem("imperial")}/></View>
            <View style={styles.sectionHead}><View><Text style={styles.sectionTitle}>Backup & recovery</Text><Text style={styles.sectionHint}>Keep a copy of your local aquarium records.</Text></View></View>
            <View style={styles.choiceRow}>
              <Pressable onPress={() => void exportLocalBackup()} style={[styles.secondarySmall,{flex:1,justifyContent:"center"}]} accessibilityRole="button" accessibilityLabel="Export local backup"><Ionicons name="download-outline" size={15} color={colors.forest}/><Text style={styles.secondarySmallText}>Export backup</Text></Pressable>
              <Pressable onPress={() => { setBackupJson(""); setModal("backup"); }} style={[styles.secondarySmall,{flex:1,justifyContent:"center"}]} accessibilityRole="button" accessibilityLabel="Import local backup"><Ionicons name="refresh-outline" size={15} color={colors.forest}/><Text style={styles.secondarySmallText}>Restore backup</Text></Pressable>
            </View>
            <View style={styles.trustNote}><Ionicons name="lock-closed-outline" size={17} color={colors.gold}/><Text style={styles.trustText}>Your tank records are stored locally on this device in this MVP. They are not synced to an account or cloud.</Text></View>
            <View style={styles.chartCard}>
              <Text style={styles.sectionTitle}>Your data & privacy</Text>
              <Text style={styles.helperText}>Tank profiles, water tests, care tasks and inventory are kept in local app storage. Tankmate does not currently use an account, cloud sync, app analytics or an automatic Tankmate backup service.</Text>
              <Text style={styles.helperText}>Local app storage is not encrypted by Tankmate. Android OS application backup is disabled in this build configuration. Use Export backup to create a JSON copy that you control; anyone who receives that file may be able to read its contents.</Text>
              <Text style={styles.helperText}>Restore replaces the four Tankmate data collections after validation. Deleting local data removes Tankmate's current local collections, but is not a forensic erase of device snapshots or copies you exported elsewhere.</Text>
            </View>
            <Pressable onPress={deleteAllLocalData} disabled={saving} style={styles.archiveButton} accessibilityRole="button" accessibilityLabel="Permanently delete all Tankmate data">
              <Text style={styles.archiveButtonText}>Permanently delete all local data</Text>
            </Pressable>
            <Text style={styles.disclaimer}>This removes Tankmate's saved records from this device. Export a backup before deleting if you may need them again.</Text>
          </>
        )}
      </ScrollView>

      <View style={styles.bottomNav} accessibilityRole="tablist" accessibilityLabel="Main navigation">
        {tabs.map((item) => <Pressable key={item.label} onPress={() => { if (tab === item.label) contentScrollRef.current?.scrollTo({ y: 0, animated: true }); else setTab(item.label); }} style={styles.navItem} accessibilityRole="tab" accessibilityLabel={`${item.title} tab`} accessibilityHint={tab === item.label ? `${item.title} screen, currently selected. Double tap to return to the top.` : `Show the ${item.title.toLowerCase()} screen`} accessibilityState={{selected: tab === item.label}} hitSlop={6}><View style={[styles.navIconWrap, tab === item.label && styles.navIconActive]}><Ionicons name={item.icon} size={19} color={tab === item.label ? colors.forest : colors.muted}/></View><Text style={[styles.navLabel, tab === item.label && styles.navLabelActive]}>{item.title}</Text></Pressable>)}
      </View>

      <Modal visible={modal !== null} transparent animationType="slide" onRequestClose={() => { if (!saving) setModal(null); }}>
        <KeyboardAvoidingView style={styles.modalBackdrop} behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={0}>
          <Pressable style={styles.modalScrim} onPress={() => { if (!saving) setModal(null); }} disabled={saving} accessibilityRole="button" accessibilityLabel="Cancel and close form" accessibilityState={{disabled:saving}}/>
          <View style={styles.modalSheet} accessibilityViewIsModal accessibilityLabel={modal === "tank" ? "Aquarium form" : modal === "test" ? "Water test form" : modal === "task" ? "Care task form" : modal === "life" ? "Inventory form" : "Backup restore form"}>
            <View style={styles.sheetHandle}/>
            <View style={styles.rowBetween}><View><Text style={styles.modalTitle}>{modal === "tank" ? editingTankId ? "Edit aquarium" : "Add an aquarium" : modal === "test" ? (editingTestId ? "Edit water test" : "Record water test") : modal === "life" ? (editingLifeId ? "Edit tank inventory" : "Add life to your tank") : modal === "backup" ? "Restore a backup" : "Add a care task"}</Text><Text style={styles.modalSubtitle}>{modal === "tank" ? "A few details to keep your records accurate." : modal === "test" ? "Enter only the values you actually tested." : modal === "life" ? "Keep a simple record of fish or plants." : modal === "backup" ? "Paste the JSON text from a Tankmate backup export." : (editingTaskId ? "Update the reminder and its due date." : "Choose a reminder that matters to your tank.")}</Text></View><Pressable onPress={() => setModal(null)} disabled={saving} style={styles.closeButton} accessibilityRole="button" accessibilityLabel="Close form" accessibilityState={{disabled:saving}}><Ionicons name="close" size={19} color={colors.ink}/></Pressable></View>
            <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"} automaticallyAdjustKeyboardInsets={Platform.OS === "ios"} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:28}} nestedScrollEnabled overScrollMode="never">
              {modal === "tank" && <>
                <Field label="Tank name" value={tankName} onChangeText={setTankName} placeholder="e.g. Living room aquascape"/>
                <Field label="Tank volume" value={volume} onChangeText={setVolume} placeholder="60" keyboardType="decimal-pad"/>
                <Text style={styles.fieldLabel}>Volume unit</Text><View style={styles.choiceRow}><Choice label="Litres (L)" active={volumeUnit === "L"} onPress={() => setVolumeUnit("L")}/><Choice label="US gallons" active={volumeUnit === "US_GAL"} onPress={() => setVolumeUnit("US_GAL")}/></View>
                <Text style={styles.fieldLabel}>Aquarium type</Text><ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}><View style={styles.metricPicker}><Choice label="Planted freshwater" active={tankType === "planted"} onPress={() => setTankType("planted")}/><Choice label="Freshwater" active={tankType === "freshwater"} onPress={() => setTankType("freshwater")}/><Choice label="Brackish" active={tankType === "brackish"} onPress={() => setTankType("brackish")}/><Choice label="Marine" active={tankType === "marine"} onPress={() => setTankType("marine")}/></View></ScrollView>
                <Field label="Setup date (YYYY-MM-DD)" value={setupDate} onChangeText={setSetupDate} placeholder="2026-01-15"/>
                <Text style={styles.helperText}>Choose the water environment that matches the system. Brackish and marine tanks need salinity records; planted freshwater remains a freshwater category. Tank details stay on this device for now.</Text>
                <PrimaryButton title={editingTankId ? "Save changes" : "Save aquarium"} loading={saving} onPress={() => void saveTank()}/>
                {editingTankId && <Pressable onPress={archiveTank} style={styles.archiveButton} accessibilityRole="button" accessibilityLabel="Archive this aquarium"><Text style={styles.archiveButtonText}>Archive this aquarium</Text></Pressable>}
              </>}
              {modal === "test" && <>
                <View style={styles.formInfo}><Ionicons name="information-circle-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>Use the result and unit from your test kit. Leave anything you did not test blank.</Text></View>
                <Field label="Test date (YYYY-MM-DD)" value={testDate} onChangeText={setTestDate} placeholder="2026-12-11"/>
                <Field label="pH" value={ph} onChangeText={setPh} placeholder="e.g. 7.0" keyboardType="decimal-pad"/>
                <Field label="Ammonia (mg/L)" value={ammonia} onChangeText={setAmmonia} placeholder="Leave blank if not tested" keyboardType="decimal-pad"/>
                <Field label="Nitrite (mg/L)" value={nitrite} onChangeText={setNitrite} placeholder="Leave blank if not tested" keyboardType="decimal-pad"/>
                <Field label="Nitrate (mg/L)" value={nitrate} onChangeText={setNitrate} placeholder="Leave blank if not tested" keyboardType="decimal-pad"/>
                <Field label={"Temperature (°" + temperatureUnit + ")"} value={temperature} onChangeText={setTemperature} placeholder="Optional" keyboardType="decimal-pad"/>
                <Field label="General hardness (GH - dGH)" value={gh} onChangeText={setGh} placeholder="Optional" keyboardType="decimal-pad"/>
                <Field label="Carbonate hardness (KH - dKH)" value={kh} onChangeText={setKh} placeholder="Optional" keyboardType="decimal-pad"/>
                <Field label="Chlorine (mg/L)" value={chlorine} onChangeText={setChlorine} placeholder="Optional" keyboardType="decimal-pad"/>
                {(activeTank?.type === "brackish" || activeTank?.type === "marine") && <>
                  <Field label="Salinity (ppt)" value={salinity} onChangeText={setSalinity} placeholder="Use your calibrated test instrument" keyboardType="decimal-pad"/>
                  <Field label="Specific gravity (SG)" value={specificGravity} onChangeText={setSpecificGravity} placeholder="Optional; enter measured value" keyboardType="decimal-pad"/>
                  <Text style={styles.helperText}>Record the reading and instrument used. Tankmate does not automatically judge salinity as safe for every species.</Text>
                </>}
                <Field label="Notes (optional)" value={testNotes} onChangeText={setTestNotes} placeholder="Test kit, observations…" multiline/>
                <PrimaryButton title={editingTestId ? "Save water-test changes" : "Save water test"} loading={saving} onPress={() => void saveTest()}/>
              </>}
              {modal === "life" && <>
                <Text style={styles.fieldLabel}>What are you adding?</Text><View style={styles.choiceRow}><Choice label="Fish / livestock" active={lifeKind === "livestock"} onPress={() => setLifeKind("livestock")}/><Choice label="Plant" active={lifeKind === "plant"} onPress={() => setLifeKind("plant")}/></View>
                {lifeKind === "plant" && <>
                  <Text style={styles.fieldLabel}>Browse plants by growth type</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}>
                    <View style={styles.metricPicker}>{(["all","Rhizome","Rosette","Stem","Moss","Carpet"] as const).map((group) => <Pressable key={group} onPress={() => setPlantGroupFilter(group)} accessibilityRole="button" accessibilityLabel={`Filter plant growth type: ${group === "all" ? "all types" : group}`} accessibilityState={{selected:plantGroupFilter === group}} style={[styles.metricChip,plantGroupFilter === group && styles.metricChipActive]}><Text style={[styles.metricChipText,plantGroupFilter === group && styles.metricChipTextActive]}>{group === "all" ? "All types" : group}</Text></Pressable>)}</View>
                  </ScrollView>
                  <Text style={styles.fieldLabel}>Plant placement</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}>
                    <View style={styles.metricPicker}>{(["all","Foreground","Midground","Background","Floating","Attach to hardscape"] as const).map((placement) => <Pressable key={placement} onPress={() => setPlantPlacementFilter(placement)} accessibilityRole="button" accessibilityLabel={`Filter plant placement: ${placement === "all" ? "all placements" : placement}`} accessibilityState={{selected:plantPlacementFilter === placement}} style={[styles.metricChip,plantPlacementFilter === placement && styles.metricChipActive]}><Text style={[styles.metricChipText,plantPlacementFilter === placement && styles.metricChipTextActive]}>{placement === "all" ? "All placements" : placement}</Text></Pressable>)}</View>
                  </ScrollView>
                  <View style={styles.rowBetween}><Text style={styles.fieldLabel}>Plant suggestions</Text><Pressable onPress={() => setBeginnerPlantsOnly((value) => !value)} accessibilityRole="button" accessibilityLabel="Filter beginner-friendly plants" accessibilityState={{selected:beginnerPlantsOnly}}><Text style={styles.textLink}>{beginnerPlantsOnly ? "Show all" : "Beginner-friendly"}</Text></Pressable></View>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}>
                    <View style={styles.metricPicker}>{visiblePlantSuggestions.map((plant) => <Choice key={plant.name} label={plant.name + (isPlantFieldSourceLinked(plant, "lighting") ? " · Lighting sourced" : " · Lighting not sourced") + (plant.sourceIds.length ? " · Identity linked" : " · Needs review")} active={lifeName === plant.name} onPress={() => { setLifeName(plant.name); setPlantGroup(isPlantFieldSourceLinked(plant, "growth form") ? plant.group : ""); setPlantPlacement(isPlantFieldSourceLinked(plant, "placement") ? plant.placement : ""); setPlantLightLevel(isPlantFieldSourceLinked(plant, "lighting") ? plant.lightLevel : ""); }}/>)}</View>
                  </ScrollView>
                  {visiblePlantReference && <Pressable onPress={() => { void Linking.openURL(visiblePlantReference.url).catch(() => Alert.alert("Could not open plant reference", "Check your connection and try again.")); }} accessibilityRole="link" accessibilityLabel={`Open plant reference: ${visiblePlantReference.publisher} — ${visiblePlantReference.title}`} style={{marginTop:8}}><Text style={styles.textLink}>Open plant reference: {visiblePlantReference.publisher} — {visiblePlantReference.title}</Text></Pressable>}
                  {lifeName.trim().length > 0 && lifeKind === "plant" && <View style={{marginTop:10,padding:12,borderRadius:14,backgroundColor:colors.surface}}>
                    <Text style={styles.fieldLabel}>Species-specific plant care</Text>
                    {selectedPlant?.careProfile ? <>
                      {selectedPlant.careProfile.facts.map((fact) => <View key={fact.label} style={{marginTop:7}}>
                        <Text style={styles.helperText}><Text style={{fontWeight:"700",color:colors.ink}}>{fact.label}: </Text>{fact.value}</Text>
                        {!!fact.note && <Text style={styles.fishSourceText}>{fact.note}</Text>}
                      </View>)}
                      {!!selectedPlant.careProfile.unknownFields.length && <Text style={[styles.helperText,{marginTop:9}]}>Not yet established: {selectedPlant.careProfile.unknownFields.join(", ")}.</Text>}
                      {visiblePlantReference && <Pressable onPress={() => { void Linking.openURL(visiblePlantReference.url).catch(() => Alert.alert("Could not open plant reference", "Check your connection and try again.")); }} accessibilityRole="link" accessibilityLabel={"Open species care source: " + visiblePlantReference.publisher + " — " + visiblePlantReference.title} style={{marginTop:8}}><Text style={styles.textLink}>Species source: {visiblePlantReference.publisher} — {visiblePlantReference.title}</Text></Pressable>}
                    </> : <Text style={styles.helperText}>A species-specific care profile has not been source-reviewed yet. Tankmate will not guess its lighting, CO₂, growth or planting requirements.</Text>}
                  </View>}
                  {beginnerPlantsOnly && visiblePlantSuggestions.length === 0 && <Text style={styles.helperText}>No beginner-friendly suggestions in this growth group yet. Choose another group or show all plants.</Text>}
                  <Text style={styles.helperText}>{activePlantWaterType !== "freshwater" ? "No sourced plant suggestions are available for this water type yet. Do not use freshwater plant guidance in brackish or marine systems." : "Plant source links may support identity or growth form only. Lighting, placement and beginner suitability are shown as sourced only when their individual field has explicit evidence; otherwise verify them before relying on the suggestion."}</Text>

                  {activePlantWaterType === "freshwater" && <View style={{marginTop:10,padding:12,borderRadius:14,backgroundColor:colors.surface}}>
                    <Text style={styles.fieldLabel}>General planted-tank care reference</Text>
                    <Text style={styles.helperText}>Not species-specific: temperature {freshwaterPlantCareGuidance.water.temperatureC.value.min}–{freshwaterPlantCareGuidance.water.temperatureC.value.max} °C, pH {freshwaterPlantCareGuidance.water.ph.value.min}–{freshwaterPlantCareGuidance.water.ph.value.max}, GH {freshwaterPlantCareGuidance.water.ghPpm.value.min}–{freshwaterPlantCareGuidance.water.ghPpm.value.max} ppm, and KH {freshwaterPlantCareGuidance.water.khDkh.value.min}–{freshwaterPlantCareGuidance.water.khDkh.value.max} dKH are broad plant-oriented reference ranges, not universal targets.</Text>
                    <Text style={styles.helperText}>Lighting: {freshwaterPlantCareGuidance.lighting.photoperiodHours.value.min}–{freshwaterPlantCareGuidance.lighting.photoperiodHours.value.max} hours/day is a general example. Keep a consistent cycle; longer lighting does not fix weak intensity.</Text>
                    <Text style={styles.helperText}>CO₂: {freshwaterPlantCareGuidance.carbon.supplementalCo2.value} Excess CO₂ can harm fish and other livestock.</Text>
                    <Text style={styles.helperText}>Nutrition: plants may absorb nutrients through leaves, roots, or both. Use aquarium-specific fertiliser; requirements vary by plant.</Text>
                    <Text style={styles.helperText}>Substrate: the reference describes fine-to-medium gravel or coarse sand and a general 2–3 inch depth for rooted planting. Epiphytes, floating plants and specialist species differ; adapt to the actual root system and product.</Text>
                    <Text style={styles.helperText}>Water changes: the source gives 10% weekly or 25% every two weeks as examples, not a fixed schedule. Base changes on livestock, test results, source water and tank stability.</Text>
                    {generalPlantCareSource && <Pressable onPress={() => { void Linking.openURL(generalPlantCareSource.url).catch(() => Alert.alert("Could not open plant care reference", "Check your connection and try again.")); }} accessibilityRole="link" accessibilityLabel="Open general aquatic plant care reference" style={{marginTop:6}}><Text style={styles.textLink}>Source: {generalPlantCareSource.publisher} — {generalPlantCareSource.title}</Text></Pressable>}
                  </View>}
                </>}
                <Field label={lifeKind === "plant" ? "Plant name" : "Common fish / livestock name"} value={lifeName} onChangeText={(value) => { setLifeName(value); if (lifeKind === "livestock" && selectedFish) setSelectedFishId(null); }} placeholder={lifeKind === "plant" ? "e.g. Java fern" : "e.g. Neon tetra"}/>
                <Field label="Quantity" value={lifeQuantity} onChangeText={setLifeQuantity} placeholder="1" keyboardType="decimal-pad"/>
                {lifeKind === "plant" && <>
                  <Field label="Plant group (optional)" value={plantGroup} onChangeText={setPlantGroup} placeholder="e.g. Rhizome, stem, moss, floating"/>
                  <Field label="Placement (optional)" value={plantPlacement} onChangeText={setPlantPlacement} placeholder="Foreground, midground, background…"/>
                  <Field label="Typical light category (optional)" value={plantLightLevel} onChangeText={setPlantLightLevel} placeholder="Use verified species guidance"/>
                </>}
                {lifeKind === "livestock" && <>
                  <Text style={styles.fieldLabel}>Find a fish species</Text>
                   <Text style={styles.helperText}>{petFishCatalog.length} / {FISH_CATALOG_TARGET.toLocaleString()} species indexed · {fishCatalogStats.withFoodGuidance} food guides sourced. Identity and feeding coverage are tracked separately.</Text>
                  <Field label="Search common or scientific name" value={fishSearchQuery} onChangeText={(value) => { setFishSearchQuery(value); setSelectedFishId(null); }} placeholder="e.g. Betta, guppy, Paracheirodon innesi"/>
                  {!selectedFish && fishSearchQuery.trim().length > 0 && <View style={styles.fishResults}>{fishSearchResults.map((fish) => <Pressable key={fish.id} onPress={() => setFishDetailId(fish.id)} style={styles.fishResult} accessibilityRole="button" accessibilityLabel={"View details for " + fish.commonName}><View style={{flex:1}}><Text style={styles.fishResultName}>{fish.commonName}</Text><Text style={styles.fishResultMeta}>{fish.scientificName} · {fish.group} · {fish.waterType} · {fish.profile?.foodOptions ? "Food guide available" : fish.profile ? "Partial care profile" : "Needs review"}</Text></View><Ionicons name="chevron-forward" size={16} color={colors.muted}/></Pressable>)}
                    {fishSearchResults.length === 0 && <Text style={styles.helperText}>No catalog match yet. You can still save a manual livestock entry below.</Text>}
                  </View>}
                  {selectedFish && <View style={styles.fishProfileCard}>
                    <View style={styles.rowBetween}><View style={{flex:1}}><Text style={styles.fishResultName}>{selectedFish.commonName}</Text><Text style={styles.fishResultMeta}>{selectedFish.scientificName} · {selectedFish.group} · {selectedFish.waterType}</Text></View><Pressable onPress={() => { setSelectedFishId(null); setFishSearchQuery(""); setFishSpecies(""); }} accessibilityRole="button" accessibilityLabel="Change selected fish"><Text style={styles.textLink}>Change</Text></Pressable></View>
                    <View style={styles.formInfo}><Ionicons name="information-circle-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>{selectedFish.profileStatus === "verified" ? "Reviewed species profile." : selectedFish.profileStatus === "partial" ? "Partial sourced profile. Missing fields are intentionally not guessed." : "Species identity is in the catalog; care details are awaiting source review."}</Text></View>
                    <Text style={styles.fishSourceText}>{fishProfileCoverageLabel(selectedFish)}</Text>
                    {fishProfileSummary(selectedFish, unitSystem).map((line) => <Text key={line} style={styles.fishProfileText}>{line}</Text>)}
                    {fishProfileSources(selectedFish).map((source) => <View key={source.id} style={{marginTop:7}}><Pressable onPress={() => { void Linking.openURL(source.url).catch(() => Alert.alert("Could not open source", "Check your connection and try again.")); }} accessibilityRole="link" accessibilityLabel={"Open source: " + source.publisher + " — " + source.title} style={{flexDirection:"row",alignItems:"center",gap:5}}><Ionicons name="open-outline" size={13} color={colors.forest}/><Text style={[styles.fishSourceText,{color:colors.forest,fontWeight:"700",flex:1}]}>Source: {source.publisher} — {source.title}</Text></Pressable><Text style={styles.fishSourceText}>{source.scope} · Accessed {source.accessedOn}</Text></View>)}
                    {!!selectedFish.profile?.unknownFields.length && <Text style={styles.fishSourceText}>Not yet verified: {selectedFish.profile.unknownFields.join(", ")}.</Text>}
                    <Pressable onPress={() => setFishDetailId(selectedFish.id)} style={[styles.secondarySmall,{alignSelf:"flex-start",marginTop:4}]} accessibilityRole="button" accessibilityLabel={"View full details for " + selectedFish.commonName}><Text style={styles.secondarySmallText}>View full fish details</Text><Ionicons name="chevron-forward" size={14} color={colors.forest}/></Pressable>
                  </View>}
                  <View style={styles.formInfo}><Ionicons name="information-circle-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>The shared species profile is read-only. Your own observations below stay separate and never overwrite catalog facts. If a fish is not listed, add it manually.</Text></View>
                  <Field label="Manual species name (optional)" value={fishSpecies} onChangeText={(value) => { setFishSpecies(value); setSelectedFishId(null); }} placeholder="Scientific or exact species name"/>
                  <Field label="Food and diet (optional)" value={fishFood} onChangeText={setFishFood} placeholder="Species-appropriate foods" multiline/>
                  <Field label="Natural habitat (optional)" value={fishHabitat} onChangeText={setFishHabitat} placeholder="Natural habitat and water flow" multiline/>
                  <Field label="Feeding frequency (optional)" value={fishFeedingFrequency} onChangeText={setFishFeedingFrequency} placeholder="Enter verified care guidance"/>
                  <Field label={"Adult size (" + (unitSystem === "metric" ? "cm" : "in") + ", optional)"} value={fishAdultSize} onChangeText={setFishAdultSize} placeholder={unitSystem === "metric" ? "e.g. 4–5 cm" : "e.g. 1.6–2 in"}/>
                  <Field label="Temperament / compatibility notes" value={fishTemperament} onChangeText={setFishTemperament} placeholder="Enter verified compatibility notes" multiline/>
                  <Field label="Tank zone (optional)" value={fishTankZone} onChangeText={setFishTankZone} placeholder="Top, middle, bottom, etc."/>
                  <Field label={"Temperature range (°" + temperatureUnit + ", optional)"} value={fishWaterTemperature} onChangeText={setFishWaterTemperature} placeholder={temperatureUnit === "C" ? "e.g. 24–28 °C" : "e.g. 75–82 °F"}/>
                  <Field label="pH range (optional)" value={fishPhRange} onChangeText={setFishPhRange} placeholder="Enter verified species range"/>
                  <Field label="Minimum tank volume (optional)" value={fishMinimumTankVolume} onChangeText={setFishMinimumTankVolume} placeholder="Include unit and source"/>
                </>}
                <Field label="Notes (optional)" value={lifeNotes} onChangeText={setLifeNotes} placeholder="Variety, added date, observations…" multiline/>
                <PrimaryButton title={editingLifeId ? "Save entry changes" : "Save to tank"} loading={saving} onPress={() => void saveLifeEntry()}/>
              </>}
              {modal === "backup" && <>
                <View style={styles.formInfo}><Ionicons name="shield-checkmark-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>The backup is checked before anything is written. Restore replaces all four local collections. Export your current records first if you want to keep a separate copy.</Text></View>
                <Text style={styles.fieldLabel}>Backup JSON</Text>
                <TextInput value={backupJson} onChangeText={setBackupJson} placeholder="Paste the complete Tankmate backup JSON here…" placeholderTextColor={colors.placeholder} multiline autoCapitalize="none" autoCorrect={false} accessibilityLabel="Backup JSON text" style={styles.backupInput}/>
                <PrimaryButton title="Validate and review restore" loading={saving} onPress={importLocalBackup}/>
              </>}
              {modal === "task" && <>
                <Field label="What would you like to remember?" value={taskTitle} onChangeText={setTaskTitle} placeholder="e.g. Check filter flow"/>
                <Field label="Due date (YYYY-MM-DD)" value={taskDueDate} onChangeText={setTaskDueDate} placeholder="2026-12-12"/>
                <Text style={styles.fieldLabel}>Task type</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} nestedScrollEnabled contentContainerStyle={styles.metricPickerHorizontal}><View style={styles.metricPicker}>{([{key:"water_change",label:"Water change"},{key:"filter",label:"Filter"},{key:"fertilizer",label:"Fertilizer"},{key:"testing",label:"Water test"},{key:"feeding",label:"Feeding"},{key:"lighting",label:"Lighting"},{key:"plant_trim",label:"Plant trim"},{key:"livestock_check",label:"Fish check"},{key:"glass_clean",label:"Glass clean"},{key:"substrate_clean",label:"Substrate"},{key:"equipment_check",label:"Equipment"},{key:"other",label:"Other"}] as const).map((item) => <Choice key={item.key} label={item.label} active={taskCategory === item.key} onPress={() => setTaskCategory(item.key)}/>)}</View></ScrollView>
                <Field label="Notes (optional)" value={taskNotes} onChangeText={setTaskNotes} placeholder="Details for this reminder…" multiline/>
                <View style={styles.formInfo}><Ionicons name="calendar-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>Choose a date that suits your aquarium. If enabled in Settings, Tankmate can send a local reminder at 9:00 AM on the due date.</Text></View>
                <PrimaryButton title={editingTaskId ? "Save task changes" : "Add to care list"} loading={saving} onPress={() => void saveTask()}/>
              </>}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      <Modal visible={!!fishDetailFish} transparent animationType="slide" onRequestClose={() => setFishDetailId(null)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={styles.modalScrim} onPress={() => setFishDetailId(null)} accessibilityRole="button" accessibilityLabel="Close fish details"/>
          {fishDetailFish && <View style={styles.modalSheet} accessibilityViewIsModal accessibilityLabel={fishDetailFish.commonName + " fish details"}>
            <View style={styles.sheetHandle}/>
            <View style={styles.rowBetween}>
              <View style={{flex:1,paddingRight:10}}>
                <Text style={styles.modalTitle}>{fishDetailFish.commonName}</Text>
                <Text style={styles.modalSubtitle}>{fishDetailFish.scientificName} · {fishDetailFish.group} · {fishDetailFish.waterType}</Text>
              </View>
              <Pressable onPress={() => setFishDetailId(null)} style={styles.closeButton} accessibilityRole="button" accessibilityLabel="Close fish details"><Ionicons name="close" size={19} color={colors.ink}/></Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:24}} nestedScrollEnabled keyboardShouldPersistTaps="handled" overScrollMode="never">
              <View style={styles.fishProfileCard}>
                <Text style={styles.sectionTitle}>Care profile status</Text>
                <View style={styles.formInfo}><Ionicons name="information-circle-outline" size={17} color={colors.forest}/><Text style={styles.formInfoText}>{fishDetailFish.profileStatus === "verified" ? "Reviewed species profile." : fishDetailFish.profileStatus === "partial" ? "Partial sourced profile. Missing fields are intentionally not guessed." : "Species identity is indexed; care details are awaiting source review."}</Text></View>
                <Text style={styles.fishSourceText}>{fishProfileCoverageLabel(fishDetailFish)}</Text>
              </View>
              <View style={styles.chartCard}>
                <Text style={styles.sectionTitle}>Species care information</Text>
                {fishProfileSummary(fishDetailFish, unitSystem).length > 0 ? fishProfileSummary(fishDetailFish, unitSystem).map((line, index) => <Text key={index} style={styles.fishProfileText}>{line}</Text>) : <Text style={styles.helperText}>No source-linked care facts are available yet. Tankmate will not fill missing details with guesses.</Text>}
                {!!fishDetailFish.profile?.unknownFields.length && <View style={styles.trustNote}><Ionicons name="alert-circle-outline" size={17} color={colors.gold}/><Text style={styles.trustText}>Not yet verified: {fishDetailFish.profile.unknownFields.join(", ")}.</Text></View>}
              </View>
              <View style={styles.chartCard}>
                <Text style={styles.sectionTitle}>Sources & references</Text>
                {fishProfileSources(fishDetailFish).length > 0 ? fishProfileSources(fishDetailFish).map((source) => <View key={source.id} style={{marginTop:9}}>
                  <Pressable onPress={() => { void Linking.openURL(source.url).catch(() => Alert.alert("Could not open source", "Check your connection and try again.")); }} accessibilityRole="link" accessibilityLabel={"Open source: " + source.publisher + " — " + source.title} style={{flexDirection:"row",alignItems:"center",gap:6}}><Ionicons name="open-outline" size={14} color={colors.forest}/><Text style={[styles.fishSourceText,{color:colors.forest,fontWeight:"700",flex:1}]}>{source.publisher} — {source.title}</Text></Pressable>
                  <Text style={styles.fishSourceText}>{source.scope} · Accessed {source.accessedOn}</Text>
                </View>) : <Text style={styles.helperText}>No source references are attached to this species yet.</Text>}
              </View>
              <Text style={styles.disclaimer}>Care needs can vary with age, locality, breeding form and tank conditions. Check the cited source and assess suitability for your specific aquarium before adding livestock.</Text>
              <PrimaryButton title="Use this fish in my tank" loading={false} onPress={() => { setSelectedFishId(fishDetailFish.id); setFishSearchQuery(fishDetailFish.commonName); setFishSpecies(fishDetailFish.scientificName); setLifeName(fishDetailFish.commonName); setFishDetailId(null); }}/>
            </ScrollView>
          </View>}
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function fishProfileCoverageLabel(fish: FishSpecies): string {
  if (!fish.profile) return "No source-linked care fields yet · care profile pending review.";
  const sourced = Object.entries(fish.profile).filter(([key, value]) =>
    key !== "unknownFields" && !!value && typeof value === "object" &&
    "sourceIds" in value && Array.isArray(value.sourceIds) && value.sourceIds.length > 0
  ).length;
  const unknown = fish.profile.unknownFields.length;
  return sourced + " source-linked care areas · " + unknown + " fields not yet verified.";
}

function fishFactSourceLabel(fact: { sourceIds: string[] }): string {
  const labels = fact.sourceIds.map((id) => fishSources.find((source) => source.id === id))
    .filter((source): source is (typeof fishSources)[number] => !!source)
    .map((source) => source.publisher + " — " + source.title);
  return labels.length ? "Source: " + [...new Set(labels)].join("; ") : "Source review required";
}

function fishProfileSummary(fish: FishSpecies, unitSystem: UnitSystem): string[] {
  const profile = fish.profile;
  if (!profile) return [];
  const rows: string[] = [];
  const add = (label: string, fact: { value: unknown; sourceIds: string[] }) => {
    rows.push(label + ": " + String(fact.value) + " · " + fishFactSourceLabel(fact));
  };
  if (profile.naturalHabitat) add("Natural habitat", profile.naturalHabitat);
  if (profile.diet) add("Diet", profile.diet);
  if (profile.foodOptions) {
    const foods = profile.foodOptions.value;
    const source = fishFactSourceLabel(profile.foodOptions);
    if (foods.prepared.length) rows.push("Market foods — prepared: " + foods.prepared.join(", ") + " · " + source);
    if (foods.frozen.length) rows.push("Market foods — frozen: " + foods.frozen.join(", ") + " · " + source);
    if (foods.live.length) rows.push("Market foods — live: " + foods.live.join(", ") + " · " + source);
    if (foods.plantFoods?.length) rows.push("Market foods — plant-based: " + foods.plantFoods.join(", ") + " · " + source);
    foods.notes.forEach((note) => rows.push("Feeding note: " + note + " · " + source));
    if (profile.foodOptions.note) rows.push("Food guidance scope: " + profile.foodOptions.note);
  }
  if (profile.adultSizeCm) {
    const size = profile.adultSizeCm.value;
    const unit = unitSystem === "metric" ? "cm" : "in";
    const min = size.min === undefined ? undefined : unitSystem === "metric" ? size.min : centimetresToInches(size.min);
    const max = size.max === undefined ? undefined : unitSystem === "metric" ? size.max : centimetresToInches(size.max);
    const sizeText = min !== undefined && max !== undefined ? Number(min.toFixed(1)) + "–" + Number(max.toFixed(1)) : min !== undefined ? Number(min.toFixed(1)) : max !== undefined ? Number(max.toFixed(1)) : "Not specified";
    rows.push("Adult size: " + sizeText + " " + unit + (size.note ? " (" + size.note + ")" : "") + " · " + fishFactSourceLabel(profile.adultSizeCm));
  }
  if (profile.temperament) add("Temperament", profile.temperament);
  if (profile.tankZone) add("Tank zone", profile.tankZone);
  if (profile.temperatureC) {
    const unit = preferredTemperatureUnit(unitSystem);
    const min = convertTemperature(profile.temperatureC.value.min, "C", unit);
    const max = convertTemperature(profile.temperatureC.value.max, "C", unit);
    rows.push("Temperature: " + Number(min.toFixed(1)) + "–" + Number(max.toFixed(1)) + " °" + unit + " · " + fishFactSourceLabel(profile.temperatureC));
  }
  if (profile.ph) rows.push("pH: " + profile.ph.value.min + "–" + profile.ph.value.max + " · " + fishFactSourceLabel(profile.ph));
  if (profile.ghDgh) rows.push("GH: " + profile.ghDgh.value.min + "–" + profile.ghDgh.value.max + " dGH · " + fishFactSourceLabel(profile.ghDgh));
  if (profile.khDkh) rows.push("KH: " + profile.khDkh.value.min + "–" + profile.khDkh.value.max + " dKH · " + fishFactSourceLabel(profile.khDkh));
  if (profile.minimumTankLitres) {
    const unit = preferredVolumeUnit(unitSystem);
    const volume = convertVolume(profile.minimumTankLitres.value.value, "L", unit);
    rows.push("Minimum tank guidance: " + Number(volume.toFixed(1)) + (unit === "L" ? " L" : " US gal") + " (source context in original units: " + profile.minimumTankLitres.value.context + ") · " + fishFactSourceLabel(profile.minimumTankLitres));
  }
  if (profile.socialNeeds) add("Social needs", profile.socialNeeds);
  if (profile.aquariumSetup) add("Aquarium setup", profile.aquariumSetup);
  if (profile.cautions) add("Cautions", profile.cautions);
  return rows;
}
function fishProfileSources(fish: FishSpecies): (typeof fishSources)[number][] {
  if (!fish.profile) return [];
  const ids = new Set<string>();
  for (const value of Object.values(fish.profile)) {
    if (value && typeof value === "object" && "sourceIds" in value && Array.isArray(value.sourceIds)) {
      for (const id of value.sourceIds) if (typeof id === "string") ids.add(id);
    }
  }
  return [...ids].map((id) => fishSources.find((source) => source.id === id))
    .filter((source): source is (typeof fishSources)[number] => !!source);
}

function Field({label,value,onChangeText,placeholder,keyboardType,multiline}:{label:string;value:string;onChangeText:(value:string)=>void;placeholder:string;keyboardType?:"default"|"decimal-pad";multiline?:boolean}) {
  return <View style={styles.fieldWrap}><Text style={styles.fieldLabel}>{label}</Text><TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={colors.placeholder} keyboardType={keyboardType ?? "default"} multiline={multiline} accessibilityLabel={label} style={[styles.input,multiline && {height:88,textAlignVertical:"top"}]}/></View>;
}
function Choice({label,active,onPress}:{label:string;active:boolean;onPress:()=>void}) {
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{selected:active}} hitSlop={4} style={[styles.choice,active && styles.choiceActive]}><Text style={[styles.choiceText,active && styles.choiceTextActive]}>{label}</Text></Pressable>;
}
function PrimaryButton({title,loading,onPress}:{title:string;loading:boolean;onPress:()=>void}) {
  return <Pressable onPress={onPress} disabled={loading} accessibilityRole="button" accessibilityLabel={title} accessibilityHint={loading ? "Please wait for this action to finish." : undefined} accessibilityState={{disabled:loading,busy:loading}} style={[styles.primaryButton,loading && {opacity:0.65}]}>{loading ? <ActivityIndicator color={colors.onPrimary}/> : <Text style={styles.primaryButtonText}>{title}</Text>}</Pressable>;
}
function EmptyState({icon,title,body,action,onPress}:{icon:keyof typeof Ionicons.glyphMap;title:string;body:string;action:string;onPress:()=>void}) {
  return <View style={styles.emptyState}><View style={styles.emptyIcon} accessibilityElementsHidden><Ionicons name={icon} size={26} color={colors.forest}/></View><Text style={styles.emptyTitle}>{title}</Text><Text style={styles.emptyBody}>{body}</Text><Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={action} style={styles.primaryButton}><Text style={styles.primaryButtonText}>{action}</Text></Pressable></View>;
}
function TaskRow({task,onToggle,onEdit,onDelete}:{task:MaintenanceTask;onToggle:()=>void;onEdit:()=>void;onDelete:()=>void}) {
  const categoryLabel = ({water_change:"Water change",filter:"Filter",fertilizer:"Fertilizer",testing:"Water test",feeding:"Feeding",lighting:"Lighting",plant_trim:"Plant trim",livestock_check:"Livestock check",glass_clean:"Glass cleaning",substrate_clean:"Substrate cleaning",equipment_check:"Equipment check",other:"Other"} as const)[task.category];
  return <View style={styles.taskRow}><Pressable onPress={onToggle} accessibilityRole="checkbox" accessibilityState={{checked: !!task.completedAt}} accessibilityLabel={`Mark ${task.title} ${task.completedAt ? "incomplete" : "complete"}`} style={[styles.taskCheck,!!task.completedAt && styles.taskCheckDone]}><Ionicons name={task.completedAt ? "checkmark" : "ellipse-outline"} size={18} color={task.completedAt ? colors.onPrimary : colors.forest}/></Pressable><View style={{flex:1}}><Text style={[styles.taskName,!!task.completedAt && styles.taskNameDone]}>{task.title}</Text><Text style={[styles.taskDue,isTaskOverdue(task) && styles.taskOverdue]}>{categoryLabel} · {task.completedAt ? `Completed ${formatDate(task.completedAt)}` : isTaskOverdue(task) ? `Overdue · Due ${formatDate(task.dueAt)}` : `Due ${formatDate(task.dueAt)}`}</Text></View><Pressable onPress={onEdit} style={styles.editTankButton} accessibilityRole="button" accessibilityLabel="Edit care task"><Ionicons name="pencil-outline" size={15} color={colors.forest}/></Pressable><Pressable onPress={onDelete} style={styles.rowDelete} accessibilityRole="button" accessibilityLabel="Delete care task"><Ionicons name="trash-outline" size={15} color={colors.danger}/></Pressable></View>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:colors.canvas},
  loading:{flex:1,alignItems:"center",justifyContent:"center",gap:12},
  appHeader:{paddingHorizontal:spacing.md,paddingTop:9,paddingBottom:13,flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
  eyebrow:{fontSize:10,letterSpacing:2.1,fontWeight:"700",color:colors.muted},
  brand:{fontSize:26,fontWeight:"800",letterSpacing:-1.2,color:colors.ink},
  period:{color:colors.gold},
  headerMark:{width:42,height:42,borderRadius:15,backgroundColor:colors.sage,alignItems:"center",justifyContent:"center"},
  pageIntro:{paddingHorizontal:spacing.md,paddingBottom:14,flexDirection:"row",alignItems:"center",gap:8},
  heading:{fontSize:21,fontWeight:"700",letterSpacing:-0.6,color:colors.ink},
  subheading:{fontSize:13,color:colors.muted,marginTop:4},
  tankSwitcher:{maxHeight:43,marginBottom:8},
  tankSwitcherContent:{paddingHorizontal:spacing.md,gap:7,alignItems:"center"},
  tankSwitcherChip:{maxWidth:170,minHeight:36,flexDirection:"row",alignItems:"center",gap:6,paddingHorizontal:11,borderRadius:18,borderWidth:1,borderColor:colors.border,backgroundColor:colors.surface},
  tankSwitcherChipActive:{backgroundColor:colors.sage,borderColor:colors.forest},
  tankSwitcherText:{fontSize:10,fontWeight:"600",color:colors.muted,maxWidth:112},
  tankSwitcherTextActive:{color:colors.forest,fontWeight:"800"},
  tankSwitcherDot:{width:5,height:5,borderRadius:3,backgroundColor:colors.forest},
  activeBadge:{flexDirection:"row",alignItems:"center",gap:5,backgroundColor:colors.sage,paddingHorizontal:9,paddingVertical:6,borderRadius:20},
  activeDot:{width:6,height:6,borderRadius:4,backgroundColor:colors.forest},
  activeBadgeText:{fontSize:9,letterSpacing:1,fontWeight:"800",color:colors.forest},
  content:{paddingHorizontal:spacing.md,paddingBottom:28},
  heroCard:{backgroundColor:colors.surface,borderRadius:radius.xl,overflow:"hidden",borderWidth:1,borderColor:colors.border,marginBottom:25,elevation:2},
  heroVisual:{height:124,backgroundColor:colors.hero,alignItems:"center",justifyContent:"center",overflow:"hidden"},
  heroGlow:{position:"absolute",width:190,height:190,borderRadius:100,backgroundColor:colors.heroGlow,opacity:0.55,top:-95,right:-35},
  heroCaption:{fontSize:9,letterSpacing:1.8,fontWeight:"700",color:colors.heroText,marginTop:8},
  heroDetails:{padding:18},
  rowBetween:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:10},
  tankName:{fontSize:17,fontWeight:"700",color:colors.ink},
  tankMeta:{fontSize:11,color:colors.muted,marginTop:4},
  roundAction:{width:40,height:40,borderRadius:13,backgroundColor:colors.canvas,alignItems:"center",justifyContent:"center"},
  heroDivider:{height:1,backgroundColor:colors.border,marginVertical:13},
  subtleLabel:{fontSize:10,color:colors.muted,flex:1},
  inlineAction:{flexDirection:"row",alignItems:"center",gap:3,padding:7,minHeight:40},
  inlineActionText:{fontSize:11,fontWeight:"700",color:colors.forest},
  sectionHead:{flexDirection:"row",alignItems:"flex-end",justifyContent:"space-between",marginBottom:12,marginTop:3},
  sectionTitle:{fontSize:16,fontWeight:"700",letterSpacing:-0.3,color:colors.ink},
  sectionHint:{fontSize:11,color:colors.muted,marginTop:4},
  textLink:{fontSize:11,fontWeight:"700",color:colors.forest},
  readingGrid:{flexDirection:"row",flexWrap:"wrap",gap:9,marginBottom:24},
  healthCard:{flexDirection:"row",alignItems:"center",gap:10,padding:12,borderRadius:radius.lg,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,marginBottom:22},
  healthIcon:{width:34,height:34,borderRadius:11,backgroundColor:colors.sage,alignItems:"center",justifyContent:"center"},
  healthIconWarning:{backgroundColor:colors.dangerSurface},
  healthTitle:{fontSize:12,fontWeight:"700",color:colors.ink},
  healthDetail:{fontSize:10,lineHeight:15,color:colors.muted,marginTop:3},
  healthMeta:{fontSize:9,lineHeight:13,color:colors.forest,marginTop:5,fontWeight:"600"},
  metricCard:{width:"47%",flexGrow:1,minWidth:0,minHeight:104,backgroundColor:colors.surface,borderRadius:radius.lg,borderWidth:1,borderColor:colors.border,padding:13},
  metricTop:{flexDirection:"row",alignItems:"center",gap:7},
  metricIcon:{width:27,height:27,borderRadius:9,backgroundColor:colors.sage,alignItems:"center",justifyContent:"center"},
  metricLabel:{fontSize:11,fontWeight:"600",color:colors.muted},
  metricValue:{fontSize:20,fontWeight:"700",color:colors.ink,marginTop:9,fontVariant:["tabular-nums"]},
  metricNote:{fontSize:10,color:colors.muted,marginTop:3},
  emptyInline:{flexDirection:"row",alignItems:"center",gap:9,padding:14,borderRadius:radius.lg,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border},
  emptyInlineText:{fontSize:11,color:colors.muted,flex:1},
  trustNote:{flexDirection:"row",alignItems:"flex-start",gap:9,backgroundColor:colors.sand,borderRadius:radius.md,padding:12,marginTop:16},
  trustText:{fontSize:11,lineHeight:17,color:colors.muted,flex:1},
  bottomNav:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",backgroundColor:colors.surface,borderTopWidth:1,borderTopColor:colors.border,paddingTop:7,paddingBottom:7,paddingHorizontal:5,minHeight:62},
  navItem:{flex:1,minWidth:0,alignItems:"center",justifyContent:"center",gap:3,minHeight:48,paddingHorizontal:1},
  navIconWrap:{width:42,height:30,borderRadius:11,alignItems:"center",justifyContent:"center"},
  navIconActive:{backgroundColor:colors.sage},
  navLabel:{fontSize:9,color:colors.muted,fontWeight:"600",textAlign:"center"},
  navLabelActive:{color:colors.forest,fontWeight:"800"},
  emptyState:{alignItems:"center",backgroundColor:colors.surface,borderRadius:radius.xl,padding:23,borderWidth:1,borderColor:colors.border,marginTop:8},
  emptyIcon:{width:56,height:56,borderRadius:19,backgroundColor:colors.sage,alignItems:"center",justifyContent:"center",marginBottom:13},
  emptyTitle:{fontSize:17,fontWeight:"700",color:colors.ink,textAlign:"center"},
  emptyBody:{fontSize:12,lineHeight:18,color:colors.muted,textAlign:"center",marginTop:7,marginBottom:17},
  primaryButton:{backgroundColor:colors.forest,borderRadius:14,paddingVertical:13,paddingHorizontal:18,alignItems:"center",justifyContent:"center",minHeight:48},
  primaryButtonText:{fontSize:13,fontWeight:"700",color:colors.onPrimary},
  primarySmall:{flexDirection:"row",alignItems:"center",gap:4,backgroundColor:colors.forest,borderRadius:11,paddingVertical:10,paddingHorizontal:12,minHeight:40},
  primarySmallText:{fontSize:11,fontWeight:"700",color:colors.onPrimary},
  secondarySmall:{flexDirection:"row",alignItems:"center",gap:5,backgroundColor:colors.sage,borderRadius:11,paddingVertical:10,paddingHorizontal:11,minHeight:40,borderWidth:1,borderColor:colors.border},
  secondarySmallText:{fontSize:11,fontWeight:"700",color:colors.forest},
  chartCard:{backgroundColor:colors.surface,borderRadius:radius.lg,borderWidth:1,borderColor:colors.border,padding:16,marginBottom:13},
  metricPicker:{flexDirection:"row",flexWrap:"nowrap",gap:6,marginTop:13},
  metricPickerHorizontal:{alignSelf:"flex-start",paddingRight:14},
  collectionActions:{flexDirection:"row",alignItems:"center",gap:6,paddingRight:3},
  metricChip:{paddingHorizontal:11,paddingVertical:9,borderRadius:10,backgroundColor:colors.canvas,minHeight:36,justifyContent:"center"},
  metricChipActive:{backgroundColor:colors.sage},
  metricChipText:{fontSize:9,color:colors.muted,fontWeight:"600"},
  metricChipTextActive:{color:colors.forest,fontWeight:"800"},
  chartBars:{height:116,flexDirection:"row",alignItems:"flex-end",justifyContent:"space-around",gap:7,marginTop:13},
  chartColumn:{flex:1,alignItems:"center",justifyContent:"flex-end",height:"100%"},
  chartValue:{fontSize:9,color:colors.ink,fontWeight:"700",marginBottom:5},
  chartTrack:{height:74,width:"70%",justifyContent:"flex-end",backgroundColor:colors.canvas,borderRadius:7,overflow:"hidden"},
  chartBar:{width:"100%",backgroundColor:colors.forest,borderTopLeftRadius:6,borderTopRightRadius:6},
  chartDate:{fontSize:9,color:colors.muted,marginTop:5},
  chartEmpty:{fontSize:11,color:colors.muted,marginTop:14},
  historyCard:{backgroundColor:colors.surface,borderRadius:radius.lg,borderWidth:1,borderColor:colors.border,padding:16,marginBottom:10},
  historyDate:{fontSize:13,fontWeight:"700",color:colors.ink},
  historyMeta:{fontSize:11,color:colors.muted,marginTop:3},
  historyMetrics:{flexDirection:"row",flexWrap:"wrap",gap:7,marginTop:13},
  historyMetric:{backgroundColor:colors.canvas,borderRadius:10,padding:8,minWidth:"29%",flexGrow:1},
  historyMetricLabel:{fontSize:10,color:colors.muted},
  historyMetricValue:{fontSize:12,fontWeight:"700",color:colors.ink,marginTop:4},
  historyNotes:{fontSize:10,color:colors.muted,marginTop:10,lineHeight:15},
  disclaimer:{fontSize:11,lineHeight:17,color:colors.muted,marginTop:14,paddingHorizontal:3},
  taskRow:{flexDirection:"row",alignItems:"center",gap:11,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:radius.lg,padding:13,marginBottom:9},
  lifeRow:{flexDirection:"row",alignItems:"center",gap:10,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:radius.lg,padding:11,marginBottom:8},
  lifeIcon:{width:34,height:34,borderRadius:11,backgroundColor:colors.sage,alignItems:"center",justifyContent:"center"},
  rowDelete:{width:40,height:40,borderRadius:12,backgroundColor:colors.dangerSurface,alignItems:"center",justifyContent:"center"},
  taskCheck:{width:40,height:40,borderRadius:12,borderWidth:1.4,borderColor:colors.border,alignItems:"center",justifyContent:"center"},
  taskCheckDone:{backgroundColor:colors.forest,borderColor:colors.forest},
  taskName:{fontSize:13,fontWeight:"700",color:colors.ink},
  taskNameDone:{textDecorationLine:"line-through",color:colors.muted},
  taskDue:{fontSize:11,color:colors.muted,marginTop:4},
  taskOverdue:{color:colors.danger,fontWeight:"700"},
  tankListCard:{flexDirection:"row",alignItems:"center",gap:11,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:radius.lg,padding:13,marginBottom:9},
  tankListCardActive:{borderColor:colors.forest,backgroundColor:colors.sage},
  tankListIcon:{width:40,height:40,borderRadius:13,backgroundColor:colors.sage,alignItems:"center",justifyContent:"center"},
  tankListName:{fontSize:13,fontWeight:"700",color:colors.ink},
  tankListMeta:{fontSize:11,color:colors.muted,marginTop:4},
  fishResults:{marginTop:8,borderWidth:1,borderColor:colors.border,borderRadius:12,overflow:"hidden",backgroundColor:colors.surface},
  fishResult:{minHeight:54,paddingHorizontal:12,paddingVertical:9,borderBottomWidth:1,borderBottomColor:colors.border,flexDirection:"row",alignItems:"center",gap:8},
  fishResultName:{fontSize:12,fontWeight:"800",color:colors.ink},
  fishResultMeta:{fontSize:10,color:colors.muted,marginTop:3},
  fishProfileCard:{marginTop:12,padding:12,borderWidth:1,borderColor:colors.border,borderRadius:14,backgroundColor:colors.surface,gap:7},
  fishProfileText:{fontSize:11,lineHeight:17,color:colors.ink},
  fishSourceText:{fontSize:10,lineHeight:15,color:colors.muted},
  restoreButton:{backgroundColor:colors.sage,paddingHorizontal:12,paddingVertical:10,borderRadius:11,minHeight:40,justifyContent:"center"},
  restoreButtonText:{fontSize:11,fontWeight:"700",color:colors.forest},
  editTankButton:{width:40,height:40,borderRadius:12,backgroundColor:colors.sage,alignItems:"center",justifyContent:"center",marginLeft:8},
  archiveButton:{alignItems:"center",paddingVertical:13,marginTop:5},
  archiveButtonText:{fontSize:11,fontWeight:"700",color:colors.danger},
  errorBox:{marginHorizontal:spacing.md,marginBottom:9,backgroundColor:colors.dangerSurface,borderRadius:12,padding:10,flexDirection:"row",alignItems:"center",gap:8},
  errorText:{fontSize:10,color:colors.danger,flex:1},
  muted:{color:colors.muted,fontSize:12},
  modalBackdrop:{flex:1,justifyContent:"flex-end"},
  modalScrim:{...StyleSheet.absoluteFill,backgroundColor:colors.scrim},
  modalSheet:{backgroundColor:colors.canvas,borderTopLeftRadius:24,borderTopRightRadius:24,paddingTop:10,paddingHorizontal:16,paddingBottom:Platform.OS === "android" ? 12 : 8,maxHeight:"90%"},
  sheetHandle:{width:38,height:4,borderRadius:5,backgroundColor:colors.handle,alignSelf:"center",marginBottom:17},
  modalTitle:{fontSize:20,fontWeight:"800",letterSpacing:-0.5,color:colors.ink},
  modalSubtitle:{fontSize:11,color:colors.muted,marginTop:4},
  closeButton:{width:42,height:42,borderRadius:14,backgroundColor:colors.surface,alignItems:"center",justifyContent:"center"},
  fieldWrap:{marginTop:16},
  fieldLabel:{fontSize:12,fontWeight:"700",color:colors.ink,marginBottom:7},
  input:{minHeight:48,backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:12,paddingHorizontal:13,fontSize:14,color:colors.ink},
  backupInput:{minHeight:190,maxHeight:320,textAlignVertical:"top",backgroundColor:colors.surface,borderWidth:1,borderColor:colors.border,borderRadius:12,padding:13,fontSize:12,lineHeight:18,color:colors.ink,marginTop:8,marginBottom:18},
  choiceRow:{flexDirection:"row",gap:9},
  choice:{flexGrow:0,minWidth:108,paddingVertical:11,paddingHorizontal:10,borderRadius:12,borderWidth:1,borderColor:colors.border,backgroundColor:colors.surface,alignItems:"center"},
  choiceActive:{borderColor:colors.forest,backgroundColor:colors.sage},
  choiceText:{fontSize:12,color:colors.muted,fontWeight:"600"},
  choiceTextActive:{color:colors.forest,fontWeight:"800"},
  helperText:{fontSize:11,lineHeight:17,color:colors.muted,marginTop:13,marginBottom:16},
  formInfo:{flexDirection:"row",gap:8,backgroundColor:colors.sage,borderRadius:12,padding:11,marginTop:15,alignItems:"flex-start"},
  formInfoText:{fontSize:11,lineHeight:17,color:colors.forest,flex:1},
  errorTextModal:{color:colors.danger},
});
