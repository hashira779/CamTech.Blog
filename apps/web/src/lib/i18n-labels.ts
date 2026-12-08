/**
 * Pure bilingual category and desk label helpers safe for both React Server
 * Components and client components (no `"use client"` boundary).
 */
export type Language = "en" | "km";

const CATEGORY_KM_MAP: Record<string, string> = {
  cambodia: "កម្ពុជា",
  "thailand-cambodia": "ព័ត៌មានថៃអំពីកម្ពុជា",
  "thai-cambodia": "ព័ត៌មានថៃអំពីកម្ពុជា",
  asean: "អាស៊ាន",
  world: "អន្តរជាតិ",
  "world news": "ព័ត៌មានអន្តរជាតិ",
  technology: "បច្ចេកវិទ្យា",
  "technology & ai": "បច្ចេកវិទ្យា និង AI",
  business: "ធុរកិច្ច",
  "economy & business": "សេដ្ឋកិច្ច និងធុរកិច្ច",
  science: "វិទ្យាសាស្ត្រ",
  travel: "ទេសចរណ៍",
  blockchain: "ប្លុកឆេន",
  news: "ព័ត៌មាន",
  semiconductors: "បន្ទះឈីបអេឡិចត្រូនិក",
  networking: "បណ្តាញកុំព្យូទ័រ",
  "artificial intelligence": "បញ្ញាសិប្បនិម្មិត",
  computing: "កុំព្យូទ័រ",
  physics: "រូបវិទ្យា",
  space: "អវកាស",
  energy: "ថាមពល",
  biotech: "ជីវបច្ចេកវិទ្យា",
  cybersecurity: "សន្តិសុខសាយប័រ",
  environment: "បរិស្ថាន",
};

export function localizeCategory(
  name: string | null | undefined,
  lang: Language,
  nameKm?: string | null
): string {
  if (lang === "km") {
    if (nameKm && /[\u1780-\u17FF]/.test(nameKm)) return nameKm;
    const key = String(name || "").trim().toLowerCase();
    if (CATEGORY_KM_MAP[key]) return CATEGORY_KM_MAP[key];
  }
  return String(name || "").trim();
}

export function localizeDesk(
  country: string | undefined | null,
  lang: Language
): { code: "KH" | "TH" | "ASEAN" | "WORLD"; label: string; href: string } {
  const code = (country || "").toUpperCase();
  if (code === "TH") {
    return {
      code: "TH",
      label: lang === "km" ? "ព័ត៌មានថៃអំពីកម្ពុជា" : "Thai → Cambodia",
      href: "/news?desk=TH",
    };
  }
  if (code === "ASEAN") {
    return {
      code: "ASEAN",
      label: lang === "km" ? "អាស៊ាន" : "ASEAN",
      href: "/news?desk=ASEAN",
    };
  }
  if (code === "KH") {
    return {
      code: "KH",
      label: lang === "km" ? "កម្ពុជា" : "Cambodia",
      href: "/cambodia",
    };
  }
  return {
    code: "WORLD",
    label: lang === "km" ? "អន្តរជាតិ" : "World",
    href: "/world",
  };
}
