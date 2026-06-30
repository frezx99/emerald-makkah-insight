export type RiskLevel = "critical" | "high" | "medium";

export interface Neighborhood {
  id: string;
  name: string;
  population: number;
  level: RiskLevel;
  rawLabel: string;
  note?: string;
  flow: number; // 0-100 current flow efficiency
  visitors: number; // daytime visitor surge multiplier x100
  units: number; // dispatched units
  trend: number; // -10..+10
}

export const NEIGHBORHOODS: Neighborhood[] = [
  { id: "azizia", name: "العزيزية", population: 220000, level: "critical", rawLabel: "مرتفعة جداً", flow: 62, visitors: 115, units: 18, trend: 4 },
  { id: "sharai", name: "الشرائع", population: 210000, level: "medium", rawLabel: "متوسطة", flow: 86, visitors: 102, units: 9, trend: -1 },
  { id: "awali", name: "العوالي", population: 180000, level: "high", rawLabel: "مرتفعة", flow: 74, visitors: 108, units: 12, trend: 2 },
  { id: "kakia", name: "الكعكية", population: 170000, level: "high", rawLabel: "مرتفعة", flow: 76, visitors: 106, units: 11, trend: 1 },
  { id: "shawqia", name: "الشوقية", population: 160000, level: "high", rawLabel: "مرتفعة", flow: 78, visitors: 105, units: 10, trend: 0 },
  { id: "rusayfa", name: "الرصيفة", population: 150000, level: "high", rawLabel: "مرتفعة", flow: 75, visitors: 104, units: 10, trend: 2 },
  { id: "bathaq", name: "بطحاء قريش", population: 145000, level: "high", rawLabel: "مرتفعة", flow: 77, visitors: 104, units: 9, trend: 1 },
  { id: "muabada", name: "المعابدة", population: 140000, level: "critical", rawLabel: "مرتفعة جداً", flow: 58, visitors: 122, units: 16, trend: 5 },
  { id: "naseem", name: "النسيم", population: 135000, level: "medium", rawLabel: "متوسطة", flow: 88, visitors: 101, units: 7, trend: -1 },
  { id: "waliahd", name: "ولي العهد", population: 130000, level: "medium", rawLabel: "متوسطة", flow: 89, visitors: 100, units: 6, trend: 0 },
  { id: "zaher", name: "الزاهر", population: 120000, level: "high", rawLabel: "مرتفعة", flow: 79, visitors: 107, units: 9, trend: 1 },
  { id: "nawaria", name: "النوارية", population: 115000, level: "medium", rawLabel: "متوسطة", flow: 87, visitors: 101, units: 6, trend: 0 },
  { id: "umra", name: "العمرة", population: 110000, level: "medium", rawLabel: "متوسطة", flow: 85, visitors: 103, units: 7, trend: 1 },
  { id: "jarwal", name: "جرول", population: 90000, level: "critical", rawLabel: "مرتفعة جداً", flow: 55, visitors: 145, units: 17, trend: 6 },
  { id: "masfala", name: "المسفلة", population: 85000, level: "critical", rawLabel: "مرتفعة جداً", flow: 52, visitors: 168, units: 19, trend: 7 },
  { id: "ajyad", name: "أجياد", population: 55000, level: "critical", rawLabel: "عالية جداً", note: "يزداد نهاراً بسبب الزوار", flow: 44, visitors: 285, units: 24, trend: 8 },
  { id: "shubayka", name: "الشبيكة", population: 45000, level: "critical", rawLabel: "عالية جداً", note: "يزداد نهاراً بسبب الزوار", flow: 41, visitors: 310, units: 26, trend: 9 },
  { id: "jabalumar", name: "جبل عمر", population: 25000, level: "critical", rawLabel: "كثافة زوار هائلة", note: "سكن قليل، كثافة زوار هائلة", flow: 38, visitors: 520, units: 32, trend: 10 },
];

export const TOTAL_POPULATION = NEIGHBORHOODS.reduce((s, n) => s + n.population, 0);
export const HIGH_RISK_COUNT = NEIGHBORHOODS.filter((n) => n.level === "critical").length;
export const ACTIVE_UNITS = NEIGHBORHOODS.reduce((s, n) => s + n.units, 0);
export const AVG_FLOW = Math.round(
  NEIGHBORHOODS.reduce((s, n) => s + n.flow, 0) / NEIGHBORHOODS.length,
);

export const RISK_META: Record<RiskLevel, { label: string; dotClass: string; textClass: string; bgClass: string; ring: string }> = {
  critical: {
    label: "حرجة",
    dotClass: "bg-risk-critical",
    textClass: "text-risk-critical",
    bgClass: "bg-risk-critical/15",
    ring: "ring-risk-critical/40",
  },
  high: {
    label: "مرتفعة",
    dotClass: "bg-risk-high",
    textClass: "text-risk-high",
    bgClass: "bg-risk-high/15",
    ring: "ring-risk-high/40",
  },
  medium: {
    label: "متوسطة",
    dotClass: "bg-risk-medium",
    textClass: "text-risk-medium",
    bgClass: "bg-risk-medium/12",
    ring: "ring-risk-medium/30",
  },
};

export interface AIAlert {
  id: string;
  severity: "critical" | "warning" | "info";
  zone: string;
  message: string;
  action: string;
  minutesAgo: number;
}

export const INITIAL_ALERTS: AIAlert[] = [
  {
    id: "a1",
    severity: "critical",
    zone: "جبل عمر · أجياد",
    message: "Prediction: Critical bottleneck expected during next prayer hour.",
    action: "Initiating proactive rerouting via طريق الملك عبدالعزيز.",
    minutesAgo: 1,
  },
  {
    id: "a2",
    severity: "warning",
    zone: "المسفلة",
    message: "Pedestrian density crossing 92% threshold near الحرم gates 79-83.",
    action: "Dispatching 4 additional crowd units. ETA 6 min.",
    minutesAgo: 3,
  },
  {
    id: "a3",
    severity: "info",
    zone: "العزيزية",
    message: "Traffic flow stabilized after signal re-optimization on شارع المنصور.",
    action: "Throughput improved +14% in last 12 min.",
    minutesAgo: 7,
  },
  {
    id: "a4",
    severity: "warning",
    zone: "المعابدة",
    message: "Bus aggregation forming near طريق المدينة المنورة.",
    action: "Recommending shuttle redirection to ring road R3.",
    minutesAgo: 11,
  },
  {
    id: "a5",
    severity: "info",
    zone: "الشبيكة",
    message: "Visitor inflow forecast +28% within next 45 min (model: MT-Forecast v4.2).",
    action: "Pre-positioning 6 medical units.",
    minutesAgo: 16,
  },
];

export function formatNumber(n: number) {
  return n.toLocaleString("en-US");
}
