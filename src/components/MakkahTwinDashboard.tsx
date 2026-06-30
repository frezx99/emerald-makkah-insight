import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  Brain,
  Bus,
  ChevronLeft,
  CircleDot,
  Compass,
  Gauge,
  Layers,
  MapPin,
  Megaphone,
  Radar,
  Radio,
  Settings as SettingsIcon,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  Volume2,
  Waves,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar as RadarShape,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  ACTIVE_UNITS,
  AVG_FLOW,
  HIGH_RISK_COUNT,
  INITIAL_ALERTS,
  NEIGHBORHOODS,
  RISK_META,
  TOTAL_POPULATION,
  formatNumber,
  type AIAlert,
  type Neighborhood,
} from "@/lib/makkah-data";
import { cn } from "@/lib/utils";

type TabKey = "overview" | "matrix" | "predictor" | "settings";

const NAV: { key: TabKey; label: string; sublabel: string; icon: typeof Activity }[] = [
  { key: "overview", label: "Overview", sublabel: "نظرة عامة", icon: Gauge },
  { key: "matrix", label: "Neighborhoods Matrix", sublabel: "مصفوفة الأحياء", icon: Layers },
  { key: "predictor", label: "Live AI Predictor", sublabel: "المتنبئ الذكي المباشر", icon: Brain },
  { key: "settings", label: "Settings", sublabel: "الإعدادات", icon: SettingsIcon },
];

export default function MakkahTwinDashboard() {
  const [tab, setTab] = useState<TabKey>("overview");
  const [selected, setSelected] = useState<Neighborhood>(
    NEIGHBORHOODS.find((n) => n.id === "jabalumar") ?? NEIGHBORHOODS[0],
  );
  const [now, setNow] = useState(() => new Date("2026-05-27T19:42:36"));
  const [alerts, setAlerts] = useState<AIAlert[]>(INITIAL_ALERTS);

  useEffect(() => {
    const t = setInterval(() => setNow((d) => new Date(d.getTime() + 1000)), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setAlerts((prev) => {
        const pool = [
          { severity: "warning" as const, zone: "الكعكية", message: "ارتفاع كثافة قرب التقاطع K-12.", action: "تعديل دورة الإشارة إلى 38 ثانية أخضر." },
          { severity: "info" as const, zone: "الرصيفة", message: "التدفق مستقر، ثقة النموذج 94%.", action: "الحفاظ على وضع الإرسال الحالي." },
          { severity: "critical" as const, zone: "أجياد", message: "اندفاع مفاجئ من بوابة 79.", action: "فتح ممر الفائض C-3." },
        ];
        const next = pool[Math.floor(Math.random() * pool.length)];
        const newAlert: AIAlert = { id: `g${Date.now()}`, minutesAgo: 0, ...next };
        return [newAlert, ...prev.map((a) => ({ ...a, minutesAgo: a.minutesAgo + 1 }))].slice(0, 10);
      });
    }, 11000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex min-h-screen w-full text-foreground" dir="ltr">
      <Sidebar tab={tab} setTab={setTab} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar now={now} />
        <main className="grid-bg flex-1 overflow-x-hidden">
          <div className="mx-auto w-full max-w-[1680px] px-4 py-5 md:px-6 md:py-6">
            {tab === "overview" && (
              <CommandCenter selected={selected} setSelected={setSelected} alerts={alerts} />
            )}
            {tab === "matrix" && (
              <CommandCenter selected={selected} setSelected={setSelected} alerts={alerts} matrixOnly />
            )}
            {tab === "predictor" && <PredictorTab alerts={alerts} />}
            {tab === "settings" && <SettingsTab />}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- Sidebar ---------------- */

function Sidebar({ tab, setTab }: { tab: TabKey; setTab: (t: TabKey) => void }) {
  return (
    <aside className="relative sticky top-0 hidden h-screen w-60 shrink-0 flex-col overflow-hidden border-r border-border/60 bg-surface-1/70 backdrop-blur-xl md:flex">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-deep to-primary glow-emerald">
          <KaabaIcon className="h-5 w-5 text-gold-glow" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold pulse-dot" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-extrabold tracking-tight">Makkah Twin</div>
          <div className="text-[11px] text-muted-foreground" dir="rtl">العقل الرقمي لمكة</div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={cn(
                "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all",
                active
                  ? "bg-gradient-to-r from-primary/25 to-emerald-deep/10 ring-1 ring-primary/40 glow-emerald"
                  : "hover:bg-surface-2/60",
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", active ? "text-emerald-glow" : "text-muted-foreground")} />
              <div className="min-w-0 flex-1">
                <div className={cn("text-[13px] font-semibold leading-tight", active ? "text-foreground" : "text-muted-foreground")}>
                  {item.label}
                </div>
                <div className="text-[10px] text-muted-foreground/80 leading-tight" dir="rtl">{item.sublabel}</div>
              </div>
              {active && <CircleDot className="h-3 w-3 text-emerald-glow" />}
            </button>
          );
        })}
      </nav>

      {/* Decorative Mecca silhouette */}
      <div className="pointer-events-none relative h-44 w-full">
        <MeccaSilhouette className="absolute inset-x-0 bottom-0 w-full text-emerald-deep/40" />
        <div className="absolute inset-x-0 bottom-2 px-3 text-center text-[10px] text-muted-foreground/70">
          Makkah Twin v1.0.0
        </div>
      </div>
    </aside>
  );
}

/* ---------------- TopBar ---------------- */

function TopBar({ now }: { now: Date }) {
  const time = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  const arabicDate = now.toLocaleDateString("ar-SA-u-ca-gregory", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center gap-3 px-4 py-3 md:px-6">
        <div className="min-w-0 flex-1">
          <h1 className="flex items-center gap-2 truncate text-lg font-extrabold tracking-tight md:text-xl">
            <KaabaIcon className="h-5 w-5 text-gold" />
            <span className="text-foreground">Makkah Twin</span>
          </h1>
          <div className="text-[11px] text-muted-foreground" dir="rtl">العقل الرقمي لمكة</div>
        </div>

        <div className="flex items-center gap-3">
          <LiveBadge />
          <div className="hidden rounded-xl border border-border/60 bg-surface-1/70 px-4 py-1.5 sm:block" dir="rtl">
            <div className="text-[10px] text-muted-foreground">{arabicDate}</div>
            <div className="font-mono text-base font-bold tabular-nums text-foreground" dir="ltr">{time}</div>
          </div>
          <div className="hidden h-11 w-11 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold sm:grid">
            <Compass className="h-5 w-5" />
          </div>
        </div>
      </div>
    </header>
  );
}

function LiveBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-1.5 glow-emerald">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-glow opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-glow" />
      </span>
      <div className="leading-tight">
        <div className="text-[11px] font-bold tracking-wide text-emerald-glow">Live System Connected</div>
        <div className="text-[10px] text-muted-foreground" dir="rtl">النظام متصل مباشرة</div>
      </div>
    </div>
  );
}

/* ---------------- Command center layout ---------------- */

function CommandCenter({
  selected,
  setSelected,
  alerts,
  matrixOnly = false,
}: {
  selected: Neighborhood;
  setSelected: (n: Neighborhood) => void;
  alerts: AIAlert[];
  matrixOnly?: boolean;
}) {
  return (
    <div className="space-y-5 float-in">
      {!matrixOnly && <KPIGrid />}
      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <NeighborhoodsMatrix selected={selected} onSelect={setSelected} />
          <AlertsFeedTable alerts={alerts} />
        </div>
        <SmartAnalysisRail neighborhood={selected} />
      </div>
    </div>
  );
}

/* ---------------- KPI grid (with sparklines / donut) ---------------- */

function KPIGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KPICard
        label="Total Tracked Population"
        sub="إجمالي السكان المتتبعين"
        value={formatNumber(TOTAL_POPULATION)}
        unitAr="نسمة"
        delta="+ Live"
        accent="emerald"
        icon={Users}
        viz={<Sparkline color="var(--emerald-glow)" />}
      />
      <KPICard
        label="High-Risk Zones"
        sub="المناطق عالية الخطورة"
        value={String(HIGH_RISK_COUNT)}
        unitAr="منطقة"
        delta="+1 last 15m"
        accent="critical"
        icon={AlertTriangle}
        viz={<Sparkline color="var(--risk-critical)" seed={2} />}
      />
      <KPICard
        label="Active Dispatch Units"
        sub="الوحدات الميدانية النشطة"
        value="128"
        unitAr="وحدة"
        delta="94 deployed"
        accent="emerald"
        icon={Bus}
        viz={<Sparkline color="var(--emerald-glow)" seed={3} />}
      />
      <KPICard
        label="Average City Flow Rate"
        sub="متوسط تدفق الحركة في المدينة"
        value={`${AVG_FLOW}%`}
        unitAr=""
        delta="+ 6% last hour"
        accent="emerald"
        icon={Waves}
        viz={<FlowDonut value={88} />}
      />
    </div>
  );
}

function KPICard({
  label,
  sub,
  value,
  unitAr,
  delta,
  accent,
  icon: Icon,
  viz,
}: {
  label: string;
  sub: string;
  value: string;
  unitAr: string;
  delta: string;
  accent: "emerald" | "critical" | "gold";
  icon: typeof Activity;
  viz: React.ReactNode;
}) {
  const accentRing =
    accent === "emerald" ? "ring-primary/30 glow-emerald" :
    accent === "gold" ? "ring-gold/40 glow-gold" :
    "ring-risk-critical/40";
  const iconBg =
    accent === "emerald" ? "from-emerald-deep to-primary" :
    accent === "gold" ? "from-gold/70 to-gold" :
    "from-risk-critical/60 to-risk-critical";
  const deltaCls = accent === "critical" ? "text-risk-critical" : "text-emerald-glow";

  return (
    <div className={cn("panel relative overflow-hidden p-4 ring-1", accentRing)}>
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br from-primary/15 to-transparent blur-2xl" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground leading-tight">
            {label}
          </div>
          <div className="mt-0.5 text-[11px] text-muted-foreground/80 leading-tight" dir="rtl">
            {sub}
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <div className="font-display text-[28px] font-extrabold leading-none tracking-tight tabular-nums">
              {value}
            </div>
            {unitAr && <div className="text-[11px] text-muted-foreground" dir="rtl">{unitAr}</div>}
          </div>
          <div className={cn("mt-2 inline-flex items-center gap-1 text-[11px] font-semibold", deltaCls)}>
            <ArrowUpRight className="h-3 w-3" /> {delta}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br", iconBg)}>
            <Icon className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="h-10 w-20">{viz}</div>
        </div>
      </div>
    </div>
  );
}

function Sparkline({ color, seed = 1 }: { color: string; seed?: number }) {
  const data = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        i,
        v: 40 + Math.sin(i / 1.6 + seed) * 18 + Math.cos(i / 2.4 + seed) * 8 + (i * seed) % 7,
      })),
    [seed],
  );
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 2, right: 0, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id={`spark-${seed}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.6} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.8} fill={`url(#spark-${seed})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function FlowDonut({ value }: { value: number }) {
  const data = [{ name: "flow", value, fill: "var(--emerald-glow)" }];
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadialBarChart cx="50%" cy="50%" innerRadius="68%" outerRadius="100%" data={data} startAngle={90} endAngle={90 - (value / 100) * 360}>
        <RadialBar background={{ fill: "var(--surface-2)" }} dataKey="value" cornerRadius={10} />
      </RadialBarChart>
    </ResponsiveContainer>
  );
}

/* ---------------- Neighborhoods Matrix ---------------- */

function NeighborhoodsMatrix({
  selected,
  onSelect,
}: {
  selected: Neighborhood;
  onSelect: (n: Neighborhood) => void;
}) {
  return (
    <div className="panel p-4 md:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary/15 text-emerald-glow">
            <Layers className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold leading-tight" dir="rtl">مصفوفة الأحياء</div>
            <div className="text-[11px] text-muted-foreground leading-tight">Neighborhoods Matrix</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <ToolbarPill icon={Radar} ar="عرض الكثافة" en="Density View" />
          <ToolbarPill icon={MapPin} ar="عرض الخريطة" en="Map View" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {NEIGHBORHOODS.map((n, idx) => (
          <NeighborhoodTile
            key={n.id}
            n={n}
            index={idx + 1}
            selected={selected.id === n.id}
            onClick={() => onSelect(n)}
          />
        ))}
      </div>
    </div>
  );
}

function ToolbarPill({ icon: Icon, ar, en }: { icon: typeof Activity; ar: string; en: string }) {
  return (
    <button className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-surface-1/40 px-2.5 py-1 hover:bg-surface-2/60">
      <Icon className="h-3 w-3 text-emerald-glow" />
      <span dir="rtl">{ar}</span>
      <span className="text-muted-foreground/60">·</span>
      <span>{en}</span>
    </button>
  );
}

function NeighborhoodTile({
  n,
  index,
  selected,
  onClick,
}: {
  n: Neighborhood;
  index: number;
  selected: boolean;
  onClick: () => void;
}) {
  const meta = RISK_META[n.level];
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-surface-1/40 p-2.5 text-left transition-all hover:-translate-y-0.5",
        selected
          ? "border-emerald-glow/60 bg-primary/10 glow-emerald"
          : n.level === "critical"
            ? "border-risk-critical/40 hover:border-risk-critical/70"
            : n.level === "high"
              ? "border-risk-high/30 hover:border-risk-high/60"
              : "border-border/60 hover:border-primary/40",
      )}
    >
      {n.level === "critical" && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px shimmer-line" />
      )}
      <div className="flex items-start justify-between gap-1.5">
        <span className={cn(
          "inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold tabular-nums",
          n.level === "critical" ? "bg-risk-critical/20 text-risk-critical" :
          n.level === "high" ? "bg-risk-high/20 text-risk-high" :
          "bg-risk-medium/20 text-risk-medium",
        )}>
          {index}
        </span>
        <div className="text-right">
          <div className="font-display text-base font-bold leading-tight" dir="rtl">{n.name}</div>
        </div>
      </div>
      <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <Users className="h-3 w-3" />
          <span className="tabular-nums">{formatNumber(n.population)}</span>
        </span>
      </div>
      <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px]" dir="rtl">
        <span className={cn("h-1.5 w-1.5 rounded-full", meta.dotClass, n.level === "critical" && "pulse-dot")} />
        <span className={cn("font-semibold", meta.textClass)}>{n.rawLabel}</span>
      </div>
    </button>
  );
}

/* ---------------- AI Alerts Feed (table style) ---------------- */

function AlertsFeedTable({ alerts }: { alerts: AIAlert[] }) {
  return (
    <div className="panel p-4 md:p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-risk-critical/15 text-risk-critical">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold leading-tight" dir="rtl">التنبيهات الذكية المباشرة</div>
            <div className="text-[11px] text-muted-foreground leading-tight">AI Alerts Feed</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 font-semibold text-gold">
            <Radio className="h-3 w-3" /> LIVE
          </span>
          <button className="text-muted-foreground hover:text-foreground" dir="rtl">عرض جميع التنبيهات</button>
        </div>
      </div>

      <div className="divide-y divide-border/40">
        {alerts.slice(0, 5).map((a) => (
          <AlertRow key={a.id} alert={a} />
        ))}
      </div>
    </div>
  );
}

function AlertRow({ alert }: { alert: AIAlert }) {
  const meta = {
    critical: { badge: "bg-risk-critical/20 text-risk-critical", label: "عالية جداً", icon: "text-risk-critical" },
    warning: { badge: "bg-risk-high/20 text-risk-high", label: "عالية", icon: "text-risk-high" },
    info: { badge: "bg-risk-medium/20 text-risk-medium", label: "متوسطة", icon: "text-risk-medium" },
  }[alert.severity];
  const time = new Date(Date.now() - alert.minutesAgo * 60000).toLocaleTimeString("en-US", {
    hour: "2-digit", minute: "2-digit", hour12: false,
  });
  return (
    <div className="grid grid-cols-[auto_auto_1fr_auto] items-center gap-4 py-3 float-in">
      <div className="w-20">
        <div className="font-mono text-xs font-semibold tabular-nums">{time}</div>
        <div className="text-[10px] text-muted-foreground" dir="rtl">
          {alert.minutesAgo === 0 ? "الآن" : `منذ ${alert.minutesAgo} دقائق`}
        </div>
      </div>
      <span className={cn("rounded-md px-2 py-0.5 text-[10px] font-bold", meta.badge)} dir="rtl">
        {meta.label}
      </span>
      <div className="min-w-0 text-right" dir="rtl">
        <div className="truncate text-sm font-semibold leading-tight">{alert.message}</div>
        <div className="truncate text-[11px] text-muted-foreground leading-tight">{alert.action}</div>
      </div>
      <div className="flex items-center gap-2">
        <button className="rounded-md p-1 text-muted-foreground hover:text-foreground" aria-label="dismiss">
          <ChevronLeft className="h-3.5 w-3.5 rotate-180" />
        </button>
        <AlertTriangle className={cn("h-4 w-4", meta.icon)} />
      </div>
    </div>
  );
}

/* ---------------- AI Smart Analysis (right rail) ---------------- */

function SmartAnalysisRail({ neighborhood: n }: { neighborhood: Neighborhood }) {
  const meta = RISK_META[n.level];
  const crowdData = useMemo(
    () =>
      Array.from({ length: 13 }, (_, i) => {
        const hr = i * 2;
        const peak = hr >= 14 && hr <= 18;
        return {
          t: `${String(hr).padStart(2, "0")}:00`,
          v: Math.max(15, 30 + Math.sin(i / 1.6) * 22 + (peak ? 55 : 0) + Math.random() * 4),
          peak,
        };
      }),
    [n.id],
  );
  const recs = [
    { ar: "فتح الممر البديل رقم 3 باتجاه الشبيكة", icon: ArrowUpRight, accent: "text-emerald-glow" },
    { ar: "توجيه الحافلات إلى مواقف كدي مؤقتة", icon: Bus, accent: "text-gold" },
    { ar: "زيادة الوحدات الميدانية في المنطقة", icon: Shield, accent: "text-gold" },
    { ar: "تشغيل أنظمة الصوت الذكي للتوجيه", icon: Volume2, accent: "text-gold" },
  ];
  return (
    <aside className="panel sticky top-24 flex h-fit flex-col gap-4 p-4 md:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gold/15 text-gold">
            <Brain className="h-4 w-4" />
          </div>
          <div>
            <div className="text-sm font-bold leading-tight" dir="rtl">تحليل ذكي</div>
            <div className="text-[11px] text-muted-foreground leading-tight">AI Smart Analysis</div>
          </div>
        </div>
        <button className="rounded-md p-1 text-muted-foreground hover:text-foreground"><Megaphone className="h-3.5 w-3.5" /></button>
      </div>

      {/* Selected neighborhood card */}
      <div className="relative overflow-hidden rounded-xl border border-border/60 bg-surface-1/60">
        <div className="grid grid-cols-[1fr_auto] items-stretch">
          <div className="p-3" dir="rtl">
            <div className="text-[11px] text-muted-foreground">الحي المحدد</div>
            <div className="mt-0.5 font-display text-2xl font-extrabold leading-tight">{n.name}</div>
            <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <Users className="h-3 w-3" />
              <span className="tabular-nums">{formatNumber(n.population)} نسمة</span>
            </div>
            {n.note && (
              <div className="mt-1 text-[10px] text-muted-foreground">{n.note}</div>
            )}
          </div>
          <div className="relative h-full min-h-[100px] w-32 overflow-hidden bg-gradient-to-br from-emerald-deep/60 to-surface-2">
            <MeccaSilhouette className="absolute inset-x-0 bottom-0 w-full text-gold/70" />
            <div className="absolute left-1.5 top-1.5 rounded-full bg-emerald-glow/20 px-1.5 py-0.5 text-[9px] font-semibold text-emerald-glow">
              ● Live
            </div>
          </div>
        </div>
      </div>

      {/* Risk level row */}
      <div className="flex items-center justify-between rounded-lg border border-border/60 bg-surface-1/40 px-3 py-2" dir="rtl">
        <div className="text-[11px] text-muted-foreground">مستوى الكثافة الحالي</div>
        <div className="flex items-center gap-1.5">
          <span className={cn("rounded-md px-2 py-0.5 text-[10px] font-bold", meta.bgClass, meta.textClass)}>{n.rawLabel}</span>
          <span className={cn("h-2 w-2 rounded-full", meta.dotClass, n.level === "critical" && "pulse-dot")} />
        </div>
      </div>

      {/* Flow chart */}
      <div>
        <div className="mb-1.5 flex items-center justify-between text-[11px]" dir="rtl">
          <span className="font-semibold">تحليل تدفق الحشود</span>
          <span className="text-muted-foreground">ذروة متوقعة</span>
        </div>
        <div className="h-36 rounded-lg border border-border/60 bg-surface-1/40 p-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={crowdData} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
              <defs>
                <linearGradient id="crowdG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--emerald-glow)" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="var(--emerald-glow)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={9} tickLine={false} axisLine={false} interval={2} />
              <YAxis stroke="var(--muted-foreground)" fontSize={9} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}K`} />
              <Tooltip content={<ChartTip />} />
              <Area type="monotone" dataKey="v" stroke="var(--emerald-glow)" strokeWidth={2} fill="url(#crowdG)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recommendations */}
      <div>
        <div className="mb-2 text-[11px] font-bold" dir="rtl">توصيات ذكية استباقية</div>
        <ul className="space-y-1.5">
          {recs.map((r) => {
            const Icon = r.icon;
            return (
              <li key={r.ar} className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-surface-1/40 px-2.5 py-2 text-[12px]" dir="rtl">
                <span className="min-w-0 flex-1 truncate font-medium">{r.ar}</span>
                <Icon className={cn("h-4 w-4 shrink-0", r.accent)} />
              </li>
            );
          })}
        </ul>
      </div>

      <button className="w-full rounded-xl bg-gradient-to-r from-primary to-emerald-deep px-4 py-2.5 text-sm font-bold text-primary-foreground glow-emerald transition hover:brightness-110">
        <span className="inline-flex items-center justify-center gap-2" dir="rtl">
          <Shield className="h-4 w-4" /> إنشاء خطة استجابة فورية
        </span>
      </button>
    </aside>
  );
}

function ChartTip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-surface-1/95 px-2.5 py-1.5 text-[11px] shadow-xl backdrop-blur">
      <div className="font-semibold">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-muted-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="ml-auto font-mono font-semibold text-foreground">{Math.round(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Predictor tab ---------------- */

function PredictorTab({ alerts }: { alerts: AIAlert[] }) {
  const [zone, setZone] = useState<Neighborhood>(NEIGHBORHOODS.find((n) => n.id === "jabalumar") ?? NEIGHBORHOODS[0]);
  const radarData = [
    { metric: "Density", v: 100 - zone.flow },
    { metric: "Inflow", v: Math.min(100, zone.visitors / 5) },
    { metric: "Risk", v: zone.level === "critical" ? 92 : zone.level === "high" ? 70 : 45 },
    { metric: "Response", v: Math.min(100, zone.units * 4) },
    { metric: "Heat", v: 60 + zone.trend * 3 },
    { metric: "Volatility", v: 40 + zone.trend * 4 },
  ];
  const forecast = Array.from({ length: 12 }, (_, i) => ({
    t: `+${i * 5}m`,
    pred: Math.max(20, zone.flow + Math.sin(i / 2) * 6 - i * 1.4 + Math.random() * 4),
    actual: i < 4 ? Math.max(20, zone.flow + Math.sin(i / 2) * 6 - i * 1.2) : undefined,
  }));
  return (
    <div className="space-y-5 float-in">
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="panel p-5 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold">
                <Brain className="h-4 w-4 text-gold" /> Live AI Predictor · المتنبئ الذكي
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">60-minute horizon · MT-Forecast v4.2</p>
            </div>
            <select
              value={zone.id}
              onChange={(e) => setZone(NEIGHBORHOODS.find((n) => n.id === e.target.value)!)}
              className="rounded-lg border border-border bg-surface-1 px-3 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/40"
              dir="rtl"
            >
              {NEIGHBORHOODS.map((n) => (
                <option key={n.id} value={n.id}>{n.name}</option>
              ))}
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecast} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip content={<ChartTip />} />
                <Line type="monotone" dataKey="actual" stroke="var(--emerald-glow)" strokeWidth={3} dot={{ r: 3, fill: "var(--emerald-glow)" }} />
                <Line type="monotone" dataKey="pred" stroke="var(--gold)" strokeWidth={2.5} strokeDasharray="6 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel p-5">
          <h2 className="text-sm font-bold">Risk Profile · {zone.name}</h2>
          <p className="mt-0.5 text-xs text-muted-foreground" dir="rtl">{zone.rawLabel}</p>
          <div className="mt-2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="78%">
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                <RadarShape dataKey="v" stroke="var(--gold)" fill="var(--gold)" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <AlertsFeedTable alerts={alerts} />
    </div>
  );
}

/* ---------------- Settings ---------------- */

function SettingsTab() {
  return (
    <div className="space-y-6 float-in">
      <h2 className="text-xl font-bold tracking-tight">Settings · الإعدادات</h2>
      <div className="grid gap-5 lg:grid-cols-3">
        {[
          { title: "AI Model", value: "MT-Forecast v4.2", desc: "Trained on 3 years of Hajj telemetry · 412M parameters" },
          { title: "Data Sources", value: "412 sensors · 38 cameras", desc: "Streaming at 12ms median latency" },
          { title: "Alert Threshold", value: "Density > 88%", desc: "Critical bottleneck early-warning" },
          { title: "Dispatch Integration", value: "Hilal Command · Active", desc: "Bi-directional unit assignment API" },
          { title: "Language", value: "العربية + English", desc: "All zones rendered with native Arabic toponyms" },
          { title: "Privacy Posture", value: "Anonymized · GDPR-aligned", desc: "Zero PII storage · aggregated counts only" },
        ].map((s) => (
          <div key={s.title} className="panel p-5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</div>
            <div className="mt-2 font-display text-lg font-bold text-emerald-glow">{s.value}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- SVG decorations ---------------- */

function KaabaIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M4 9l8-5 8 5v10l-8 4-8-4V9z" stroke="currentColor" strokeWidth="1.4" />
      <rect x="7" y="11" width="10" height="7" fill="currentColor" opacity="0.85" />
      <path d="M7 13h10" stroke="#0a0a0a" strokeWidth="0.8" />
    </svg>
  );
}

function MeccaSilhouette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 120" preserveAspectRatio="none" className={className} aria-hidden>
      <path
        d="M0 120 L0 90 L18 88 L24 70 L30 78 L36 60 L42 76 L52 80 L60 50 L66 64 L72 30 L76 12 L80 30 L86 60 L96 70 L106 64 L116 78 L128 60 L138 72 L150 50 L158 66 L168 70 L182 60 L196 76 L210 70 L224 80 L240 78 L240 120 Z"
        fill="currentColor"
      />
      <circle cx="76" cy="14" r="3" fill="var(--gold)" opacity="0.8" />
      <rect x="74" y="6" width="4" height="10" fill="var(--gold)" opacity="0.5" />
    </svg>
  );
}
