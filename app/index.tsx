import { useState } from "react";
import {
  SafeAreaView, ScrollView, View, Text, Pressable, StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "@/theme";

const readings = [
  { label: "pH", value: "7.2", note: "Last tested today", icon: "water-outline" as const },
  { label: "Ammonia", value: "0", note: "mg/L · Last tested today", icon: "flask-outline" as const },
  { label: "Nitrite", value: "0", note: "mg/L · Last tested today", icon: "analytics-outline" as const },
  { label: "Nitrate", value: "15", note: "mg/L · Last tested today", icon: "leaf-outline" as const }
];

export default function HomeScreen() {
  const [selectedTab, setSelectedTab] = useState("Overview");
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topbar}>
          <View>
            <Text style={styles.eyebrow}>YOUR AQUARIUM COMPANION</Text>
            <Text style={styles.brand}>tankmate<Text style={styles.period}>.</Text></Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Notifications" style={styles.iconButton}>
            <Ionicons name="notifications-outline" size={21} color={colors.ink} />
          </Pressable>
        </View>

        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.heading}>Good morning</Text>
            <Text style={styles.subheading}>A little care goes a long way.</Text>
          </View>
          <View style={styles.avatar}><Ionicons name="person-outline" size={20} color={colors.forest} /></View>
        </View>

        <View style={styles.tankCard}>
          <View style={styles.tankImage}>
            <Ionicons name="water" size={42} color="#B7D7C7" />
            <View style={styles.imagePill}><Text style={styles.imagePillText}>FRESHWATER</Text></View>
          </View>
          <View style={styles.tankInfo}>
            <View style={styles.tankTitleRow}>
              <View><Text style={styles.tankName}>My planted tank</Text><Text style={styles.tankMeta}>60 L  ·  Established tank</Text></View>
              <Ionicons name="ellipsis-horizontal" size={21} color={colors.muted} />
            </View>
            <View style={styles.tankFooter}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Your latest log is up to date</Text>
              <Text style={styles.tankAge}>Demo</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View><Text style={styles.sectionTitle}>Water snapshot</Text><Text style={styles.sectionHint}>Latest readings · Sample data</Text></View>
          <Pressable><Text style={styles.link}>View history</Text></Pressable>
        </View>
        <View style={styles.readingGrid}>
          {readings.map((item) => (
            <View key={item.label} style={styles.readingCard}>
              <View style={styles.readingTop}>
                <View style={styles.readingIcon}><Ionicons name={item.icon} size={17} color={colors.forest} /></View>
                <Text style={styles.readingLabel}>{item.label}</Text>
              </View>
              <Text style={styles.readingValue}>{item.value}<Text style={styles.readingUnit}>{item.label === "pH" ? "" : item.label === "Temperature" ? "°C" : " "}</Text></Text>
              <Text style={styles.readingNote}>{item.note}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <View><Text style={styles.sectionTitle}>Coming up</Text><Text style={styles.sectionHint}>Your care routine</Text></View>
          <Pressable><Text style={styles.link}>All tasks</Text></Pressable>
        </View>
        <View style={styles.taskCard}>
          <View style={styles.taskIcon}><Ionicons name="water-outline" size={19} color={colors.forest} /></View>
          <View style={styles.taskCopy}><Text style={styles.taskTitle}>Water change</Text><Text style={styles.taskMeta}>Scheduled reminder · Example</Text></View>
          <View style={styles.duePill}><Text style={styles.dueText}>Tomorrow</Text></View>
        </View>
        <View style={styles.taskCard}>
          <View style={styles.taskIcon}><Ionicons name="flask-outline" size={19} color={colors.forest} /></View>
          <View style={styles.taskCopy}><Text style={styles.taskTitle}>Test water parameters</Text><Text style={styles.taskMeta}>Suggested routine · Example</Text></View>
          <View style={styles.duePill}><Text style={styles.dueText}>In 3 days</Text></View>
        </View>

        <View style={styles.noteCard}>
          <Ionicons name="information-circle-outline" size={19} color={colors.gold} />
          <Text style={styles.noteText}>Sample dashboard only. Add your own test results before using Tankmate to track your aquarium.</Text>
        </View>
        <View style={styles.bottomNav}>
          {["Overview", "Journal", "Care", "My tank"].map((tab) => (
            <Pressable key={tab} onPress={() => setSelectedTab(tab)} style={styles.navItem}>
              <Ionicons name={tab === "Overview" ? "grid-outline" : tab === "Journal" ? "book-outline" : tab === "Care" ? "calendar-outline" : "fish-outline"} size={20} color={selectedTab === tab ? colors.forest : colors.muted} />
              <Text style={[styles.navLabel, selectedTab === tab && styles.navLabelActive]}>{tab}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingHorizontal: spacing.lg, paddingTop: 18, paddingBottom: 34 },
  topbar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 27 },
  eyebrow: { color: colors.muted, fontSize: 9, letterSpacing: 2, fontWeight: "700" },
  brand: { color: colors.ink, fontSize: 29, fontWeight: "800", letterSpacing: -1.4 },
  period: { color: colors.gold },
  iconButton: { width: 42, height: 42, borderRadius: 15, backgroundColor: colors.surface, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: colors.border },
  greetingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 19 },
  heading: { fontSize: 24, fontWeight: "750", color: colors.ink, letterSpacing: -0.8 },
  subheading: { fontSize: 13, color: colors.muted, marginTop: 4 },
  avatar: { width: 42, height: 42, borderRadius: 15, backgroundColor: colors.sage, alignItems: "center", justifyContent: "center" },
  tankCard: { backgroundColor: colors.surface, borderRadius: radius.xl, overflow: "hidden", borderWidth: 1, borderColor: colors.border, marginBottom: 27 },
  tankImage: { height: 118, backgroundColor: "#25483E", alignItems: "center", justifyContent: "center" },
  imagePill: { position: "absolute", top: 13, left: 14, backgroundColor: "rgba(255,255,255,0.16)", paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  imagePillText: { color: "#EAF4EF", fontSize: 9, letterSpacing: 1.3, fontWeight: "700" },
  tankInfo: { padding: 15 },
  tankTitleRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  tankName: { color: colors.ink, fontSize: 17, fontWeight: "700" },
  tankMeta: { color: colors.muted, fontSize: 12, marginTop: 4 },
  tankFooter: { flexDirection: "row", alignItems: "center", borderTopWidth: 1, borderTopColor: colors.border, marginTop: 13, paddingTop: 12 },
  statusDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.forest, marginRight: 7 },
  statusText: { color: colors.forest, fontSize: 11, fontWeight: "600", flex: 1 },
  tankAge: { color: colors.muted, fontSize: 10 },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 13 },
  sectionTitle: { color: colors.ink, fontSize: 17, fontWeight: "750", letterSpacing: -0.3 },
  sectionHint: { color: colors.muted, fontSize: 11, marginTop: 3 },
  link: { color: colors.forest, fontSize: 11, fontWeight: "700", paddingBottom: 2 },
  readingGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 27 },
  readingCard: { width: "48%", flexGrow: 1, backgroundColor: colors.surface, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: 13 },
  readingTop: { flexDirection: "row", alignItems: "center", gap: 7 },
  readingIcon: { width: 27, height: 27, borderRadius: 9, backgroundColor: colors.sage, alignItems: "center", justifyContent: "center" },
  readingLabel: { color: colors.muted, fontSize: 11, fontWeight: "600" },
  readingValue: { color: colors.ink, fontSize: 26, fontWeight: "750", marginTop: 12, letterSpacing: -0.7 },
  readingUnit: { color: colors.muted, fontSize: 11, fontWeight: "500" },
  readingNote: { color: colors.muted, fontSize: 9, marginTop: 3 },
  taskCard: { flexDirection: "row", alignItems: "center", backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 12, marginBottom: 8 },
  taskIcon: { width: 37, height: 37, borderRadius: 12, backgroundColor: colors.sage, alignItems: "center", justifyContent: "center", marginRight: 10 },
  taskCopy: { flex: 1 },
  taskTitle: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  taskMeta: { color: colors.muted, fontSize: 10, marginTop: 4 },
  duePill: { backgroundColor: colors.sand, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 6 },
  dueText: { color: colors.ink, fontSize: 9, fontWeight: "700" },
  noteCard: { flexDirection: "row", gap: 9, backgroundColor: "#F2EBDD", borderRadius: radius.md, padding: 12, marginTop: 13, alignItems: "flex-start" },
  noteText: { flex: 1, color: colors.muted, fontSize: 10, lineHeight: 15 },
  bottomNav: { flexDirection: "row", justifyContent: "space-around", marginTop: 25, paddingTop: 15, borderTopWidth: 1, borderTopColor: colors.border },
  navItem: { alignItems: "center", gap: 5, minWidth: 55 },
  navLabel: { color: colors.muted, fontSize: 9, fontWeight: "600" },
  navLabelActive: { color: colors.forest }
});