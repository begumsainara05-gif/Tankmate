export type OpenDataLicense = "CC0-1.0" | "CC-BY-4.0" | "CC-BY-NC-4.0" | "item-level" | "unknown";

export type OpenDataSource = {
  id: string;
  publisher: string;
  title: string;
  url: string;
  license: OpenDataLicense;
  commercialReuseAllowed: boolean | null;
  permittedScope: string;
  restrictions: string;
  attribution: string;
};

/** A source registry, not a claim that its records have already been imported. */
export const openDataSources: readonly OpenDataSource[] = [
  {
    id: "gbif-backbone-taxonomy",
    publisher: "GBIF Secretariat",
    title: "GBIF Backbone Taxonomy",
    url: "https://www.gbif.org/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c",
    license: "CC-BY-4.0",
    commercialReuseAllowed: true,
    permittedScope: "Taxonomic names, identifiers and classification for identity matching and duplicate detection, subject to attribution.",
    restrictions: "Legacy checklist last updated in 2023; reconcile names against a current checklist before release. Does not establish aquarium suitability, captive care, compatibility, adult aquarium size or water parameters.",
    attribution: "GBIF Secretariat. GBIF Backbone Taxonomy."
  },
  {
    id: "fishbase-reference",
    publisher: "FishBase",
    title: "FishBase",
    url: "https://www.fishbase.org/",
    license: "CC-BY-NC-4.0",
    commercialReuseAllowed: false,
    permittedScope: "Research and internal evaluation only unless separate commercial permission is obtained.",
    restrictions: "Non-commercial licence is incompatible with Tankmate commercial/affiliate operation. Do not ship its data without separate commercial permission.",
    attribution: "Froese, R. and D. Pauly. Editors. FishBase."
  },
  {
    id: "inaturalist-observations",
    publisher: "iNaturalist",
    title: "iNaturalist observations and media",
    url: "https://www.inaturalist.org/",
    license: "item-level",
    commercialReuseAllowed: null,
    permittedScope: "Only individual observations or media whose specific licence explicitly permits the intended use.",
    restrictions: "Check each record/media licence and attribution; exclude non-commercial and all-rights-reserved items from commercial reuse.",
    attribution: "Attribute each observation and media item to its individual creator and source record."
  }
] as const;

export function isCommerciallyUsableOpenDataSource(source: OpenDataSource): boolean {
  return source.commercialReuseAllowed === true && (source.license === "CC0-1.0" || source.license === "CC-BY-4.0");
}