import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Brain,
  ChevronLeft,
  CircleDot,
  Compass,
  Gauge,
  Layers,
  MapPin,
  Radar,
  Radio,
  Settings as SettingsIcon,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
  Waves,
  X,
  Zap,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar as RadarChart,
  RadarChart as RadarChartWrapper,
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
  { key: "predictor", label: "Live AI Predictor", sublabel: "المتنبئ الحي", icon: Brain },
  { key: "settings", label: "Settings", sublabel: "الإعدادات", icon: SettingsIcon },
];

export default function MakkahTwinDashboard() {
  const [tab, setTab] = useState<TabKey>("overview");
  const [selected, setSelected] = useState<Neighborhood | null>(null);
  const [now, setNow] = useState(() => new Date("2026-06-30T14:32:11"));
  const [alerts, setAlerts] = useState<AIAlert[]>(INITIAL_ALERTS);

  useEffect(() => {
    const t = setInterval(() => setNow((d) => new Date(d.getTime() + 1000)), 1000);
    return () => clearInterval(t);
  }, []);

  // simulated incoming alert ticker
  useEffect(() => {
    const t = setInterval(() => {
      setAlerts((prev) => {
        const pool = [
          { severity: "warning" as const, zone: "الكعكية", message: "Density rising near intersection K-12.", action: "Adjusting signal phase to 38s green." },
          { severity: "info" as const, zone: "الرصيفة", message: "Flow stable. Predictive model confidence 94%.", action: "Maintaining current dispatch posture." },
          { severity: "critical" as const, zone: "أجياد", message: "Surge detected from Gate 79 approach.", action: "Opening overflow corridor C-3." },
        ];
        const next = pool[Math.floor(Math.random() * pool.length)];
        const newAlert: AIAlert = { id: `g${Date.now()}`, minutesAgo: 0, ...next };
        return [newAlert, ...prev.map((a) => ({ ...a, minutesAgo: a.minutesAgo + 1 }))].slice(0, 12);
      });
    }, 9000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="flex min-h-screen w-full text-foreground" dir="ltr">
      <Sidebar tab={tab} setTab={setTab} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar now={now} />
        <main className="grid-bg flex-1 overflow-x-hidden">
          <div className="mx-auto w-full max-w-[1600px] px-4 py-6 md:px-8 md:py-8">
            {tab === "overview" && (
              <OverviewTab alerts={alerts} onSelect={setSelected} />
            )}
            {tab === "matrix" && (
              <MatrixTab onSelect={setSelected} />
            )}
            {tab === "predictor" && <PredictorTab alerts={alerts} />}
            {tab === "settings" && <SettingsTab />}
          </div>
        </main>
      </div>
      <DetailDrawer neighborhood={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

/* ---------------- Sidebar ---------------- */

function Sidebar({ tab, setTab }: { tab: TabKey; setTab: (t: TabKey) => void }) {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border/60 bg-surface-1/60 backdrop-blur-xl md:flex">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-deep to-primary glow-emerald">
          <Compass className="h-5 w-5 text-primary-foreground" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold pulse-dot" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold tracking-tight">Makkah Twin</div>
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
              <Icon className={cn("h-4.5 w-4.5 shrink-0", active ? "text-emerald-glow" : "text-muted-foreground")} />
              <div className="min-w-0 flex-1">
                <div className={cn("text-sm font-semibold", active ? "text-foreground" : "text-muted-foreground")}>
                  {item.label}
                </div>
                <div className="text-[10px] text-muted-foreground/80" dir="rtl">{item.sublabel}</div>
              </div>
              {active && <CircleDot className="h-3.5 w-3.5 text-emerald-glow" />}
            </button>
          );
        })}
      </nav>

      <div className="m-3 rounded-xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent p-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-gold">
          <Sparkles className="h-3.5 w-3.5" /> Model MT-Forecast v4.2
        </div>
        <div className="mt-1.5 text-[11px] text-muted-foreground">
          Online · 94.7% confidence · 12ms latency
        </div>
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-gold to-gold-glow shimmer-line" />
        </div>
      </div>
    </aside>
  );
}

/* ---------------- TopBar ---------------- */

function TopBar({ now }: { now: Date }) {
  const time = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const date = now.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-3 px-4 py-3 md:px-8">
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-base font-bold tracking-tight md:text-lg">
            <span className="text-gradient-emerald">Makkah Twin</span>
            <span className="mx-2 text-muted-foreground/60">—</span>
            <span dir="rtl" className="font-display">العقل الرقمي لمكة</span>
          </h1>
          <div className="mt-0.5 flex items-center gap-3 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Radar className="h-3 w-3 text-emerald-glow" /> 18 zones · 412 sensors · 1,284 dispatch units
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <LiveBadge />
          <div className="hidden rounded-lg border border-border/60 bg-surface-1/70 px-3 py-1.5 sm:block">
            <div className="font-mono text-sm font-semibold tabular-nums text-foreground">{time}</div>
            <div className="text-[10px] text-muted-foreground">{date}</div>
          </div>
        </div>
      </div>
    </header>
  );
}

function LiveBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1.5">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-glow opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-glow" />
      </span>
      <span className="text-[11px] font-semibold tracking-wide text-emerald-glow">LIVE SYSTEM CONNECTED</span>
    </div>
  );
}

/* ---------------- Overview ---------------- */

function OverviewTab({ alerts, onSelect }: { alerts: AIAlert[]; onSelect: (n: Neighborhood) => void }) {
  const top = [...NEIGHBORHOODS].sort((a, b) => a.flow - b.flow).slice(0, 6);
  return (
    <div className="space-y-6 float-in">
      <KPIGrid />
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <FlowChartPanel />
          <CriticalZonesPanel zones={top} onSelect={onSelect} />
        </div>
        <AlertsFeed alerts={alerts} />
      </div>
      <DistributionPanel onSelect={onSelect} />
    </div>
  );
}

function KPIGrid() {
  const items = [
    {
      label: "Total Tracked Population",
      sub: "إجمالي السكان المتتبع",
      value: formatNumber(TOTAL_POPULATION),
      suffix: "",
      delta: "+2.4% vs last hour",
      trend: "up" as const,
      icon: Users,
      accent: "emerald" as const,
    },
    {
      label: "High-Risk Zones",
      sub: "مناطق الخطر المرتفع",
      value: String(HIGH_RISK_COUNT),
      suffix: "/ 18",
      delta: "+1 in last 15 min",
      trend: "up" as const,
      icon: AlertTriangle,
      accent: "critical" as const,
    },
    {
      label: "Active Dispatch Units",
      sub: "وحدات الاستجابة النشطة",
      value: formatNumber(ACTIVE_UNITS),
      suffix: "",
      delta: "94 deployed now",
      trend: "up" as const,
      icon: Shield,
      accent: "gold" as const,
    },
    {
      label: "Average City Flow",
      sub: "متوسط تدفق المدينة",
      value: `${AVG_FLOW}%`,
      suffix: "",
      delta: "-3% vs baseline",
      trend: "down" as const,
      icon: Waves,
      accent: "emerald" as const,
    },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((k) => (
        <KPICard key={k.label} {...k} />
      ))}
    </div>
  );
}

function KPICard({
  label,
  sub,
  value,
  suffix,
  delta,
  trend,
  icon: Icon,
  accent,
}: {
  label: string;
  sub: string;
  value: string;
  suffix?: string;
  delta: string;
  trend: "up" | "down";
  icon: typeof Activity;
  accent: "emerald" | "gold" | "critical";
}) {
  const accentRing =
    accent === "emerald" ? "ring-primary/30 glow-emerald" :
    accent === "gold" ? "ring-gold/40 glow-gold" :
    "ring-risk-critical/40";
  const iconBg =
    accent === "emerald" ? "from-emerald-deep to-primary" :
    accent === "gold" ? "from-gold/70 to-gold" :
    "from-risk-critical/70 to-risk-critical";
  const trendCls = trend === "up" ? "text-emerald-glow" : "text-risk-high";
  const TrendIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <div className={cn("panel relative overflow-hidden p-5 ring-1", accentRing)}>
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-primary/15 to-transparent blur-2xl" />
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-0.5 text-[10px] text-muted-foreground/80" dir="rtl">{sub}</div>
        </div>
        <div className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br", iconBg)}>
          <Icon className="h-4.5 w-4.5 text-primary-foreground" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-1">
        <div className="font-display text-3xl font-extrabold tracking-tight tabular-nums">{value}</div>
        {suffix && <div className="text-sm text-muted-foreground">{suffix}</div>}
      </div>
      <div className={cn("mt-2 inline-flex items-center gap-1 text-[11px] font-semibold", trendCls)}>
        <TrendIcon className="h-3 w-3" /> {delta}
      </div>
    </div>
  );
}

/* ---------------- Flow chart ---------------- */

function FlowChartPanel() {
  const data = Array.from({ length: 24 }, (_, i) => {
    const hour = i;
    const prayer = [4, 12, 15, 18, 20].includes(hour);
    return {
      hour: `${String(hour).padStart(2, "0")}:00`,
      flow: 60 + Math.sin(i / 2) * 12 + (prayer ? -18 : 0) + Math.random() * 4,
      density: 50 + Math.cos(i / 3) * 18 + (prayer ? 22 : 0) + Math.random() * 5,
      predicted: 65 + Math.sin((i + 1) / 2) * 10 + (prayer ? -14 : 0),
    };
  });
  return (
    <div className="panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-sm font-bold">
            <Activity className="h-4 w-4 text-emerald-glow" /> City Flow & Density · 24h
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">Real-time vs AI-predicted throughput</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <LegendDot color="bg-emerald-glow" label="Flow %" />
          <LegendDot color="bg-gold" label="Predicted" />
          <LegendDot color="bg-risk-critical" label="Density" />
        </div>
      </div>
      <div className="mt-4 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="flow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--emerald-glow)" stopOpacity={0.5} />
                <stop offset="100%" stopColor="var(--emerald-glow)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="density" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--risk-critical)" stopOpacity={0.35} />
                <stop offset="100%" stopColor="var(--risk-critical)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
            <XAxis dataKey="hour" stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} interval={2} />
            <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip content={<ChartTip />} />
            <Area type="monotone" dataKey="density" stroke="var(--risk-critical)" fill="url(#density)" strokeWidth={2} />
            <Area type="monotone" dataKey="flow" stroke="var(--emerald-glow)" fill="url(#flow)" strokeWidth={2.5} />
            <Line type="monotone" dataKey="predicted" stroke="var(--gold)" strokeWidth={2} strokeDasharray="4 4" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function ChartTip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-surface-1/95 px-3 py-2 text-xs shadow-xl backdrop-blur">
      <div className="font-semibold">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-muted-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize">{p.dataKey}</span>
          <span className="ml-auto font-mono font-semibold text-foreground">{Math.round(p.value)}</span>
        </div>
      ))}
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={cn("h-2 w-2 rounded-full", color)} /> {label}
    </span>
  );
}

/* ---------------- Critical zones ---------------- */

function CriticalZonesPanel({ zones, onSelect }: { zones: Neighborhood[]; onSelect: (n: Neighborhood) => void }) {
  return (
    <div className="panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <AlertTriangle className="h-4 w-4 text-risk-critical" /> Top Critical Zones
        </h2>
        <span className="text-[11px] text-muted-foreground">Sorted by lowest flow efficiency</span>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {zones.map((z) => (
          <button
            key={z.id}
            onClick={() => onSelect(z)}
            className="group flex items-center gap-3 rounded-xl border border-border/60 bg-surface-1/40 p-3 text-left transition-all hover:border-primary/50 hover:bg-surface-1/80"
          >
            <RiskOrb level={z.level} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <div className="truncate font-display text-sm font-bold" dir="rtl">{z.name}</div>
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", RISK_META[z.level].bgClass, RISK_META[z.level].textClass)}>
                  {z.flow}% flow
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                <Users className="h-3 w-3" /> {formatNumber(z.population)}
                <span>·</span>
                <Shield className="h-3 w-3" /> {z.units} units
                <span>·</span>
                <TrendingUp className="h-3 w-3" /> +{z.trend}
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
                <div
                  className={cn(
                    "h-full rounded-full",
                    z.flow < 50 ? "bg-risk-critical" : z.flow < 70 ? "bg-risk-high" : "bg-emerald-glow",
                  )}
                  style={{ width: `${z.flow}%` }}
                />
              </div>
            </div>
            <ChevronLeft className="h-4 w-4 shrink-0 rotate-180 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-glow" />
          </button>
        ))}
      </div>
    </div>
  );
}

function RiskOrb({ level }: { level: Neighborhood["level"] }) {
  const meta = RISK_META[level];
  return (
    <div className={cn("relative grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1", meta.bgClass, meta.ring)}>
      <span className={cn("h-2.5 w-2.5 rounded-full", meta.dotClass)} />
      <span className={cn("absolute inset-0 rounded-xl opacity-60", level === "critical" && "pulse-dot")} />
    </div>
  );
}

/* ---------------- Alerts feed ---------------- */

function AlertsFeed({ alerts }: { alerts: AIAlert[] }) {
  return (
    <div className="panel flex flex-col p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <Bell className="h-4 w-4 text-gold" /> AI Alerts Feed
        </h2>
        <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-semibold text-gold">
          <Radio className="h-3 w-3" /> LIVE
        </span>
      </div>
      <div className="flex-1 space-y-2.5 overflow-y-auto pr-1" style={{ maxHeight: 580 }}>
        {alerts.map((a) => (
          <AlertCard key={a.id} alert={a} />
        ))}
      </div>
    </div>
  );
}

function AlertCard({ alert }: { alert: AIAlert }) {
  const meta = {
    critical: { c: "border-risk-critical/50 bg-risk-critical/8", t: "text-risk-critical", label: "CRITICAL" },
    warning: { c: "border-risk-high/50 bg-risk-high/8", t: "text-risk-high", label: "WARNING" },
    info: { c: "border-primary/40 bg-primary/8", t: "text-emerald-glow", label: "INFO" },
  }[alert.severity];
  return (
    <div className={cn("float-in rounded-xl border p-3", meta.c)}>
      <div className="flex items-center justify-between gap-2">
        <span className={cn("text-[10px] font-bold tracking-wider", meta.t)}>● {meta.label}</span>
        <span className="text-[10px] text-muted-foreground">
          {alert.minutesAgo === 0 ? "just now" : `${alert.minutesAgo}m ago`}
        </span>
      </div>
      <div className="mt-1 font-display text-sm font-bold" dir="rtl">{alert.zone}</div>
      <p className="mt-1 text-xs leading-relaxed text-foreground/90">{alert.message}</p>
      <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-muted-foreground">
        <Zap className="mt-0.5 h-3 w-3 shrink-0 text-gold" /> {alert.action}
      </p>
    </div>
  );
}

/* ---------------- Distribution ---------------- */

function DistributionPanel({ onSelect }: { onSelect: (n: Neighborhood) => void }) {
  const data = NEIGHBORHOODS.map((n) => ({
    name: n.name,
    population: n.population,
    flow: n.flow,
    fill:
      n.level === "critical" ? "var(--risk-critical)" :
      n.level === "high" ? "var(--risk-high)" :
      "var(--risk-medium)",
    n,
  }));
  return (
    <div className="panel p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <MapPin className="h-4 w-4 text-emerald-glow" /> Population Distribution by Neighborhood
        </h2>
        <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
          <LegendDot color="bg-risk-critical" label="Critical" />
          <LegendDot color="bg-risk-high" label="High" />
          <LegendDot color="bg-risk-medium" label="Medium" />
        </div>
      </div>
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 40 }}>
            <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={10} angle={-35} textAnchor="end" interval={0} tickLine={false} />
            <YAxis stroke="var(--muted-foreground)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip content={<ChartTip />} cursor={{ fill: "var(--surface-2)", opacity: 0.4 }} />
            <Bar dataKey="population" radius={[6, 6, 0, 0]} onClick={(d: any) => onSelect(d.n)} cursor="pointer">
              {data.map((d) => <Cell key={d.name} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ---------------- Matrix tab ---------------- */

function MatrixTab({ onSelect }: { onSelect: (n: Neighborhood) => void }) {
  const [filter, setFilter] = useState<"all" | "critical" | "high" | "medium">("all");
  const filtered = NEIGHBORHOODS.filter((n) => filter === "all" || n.level === filter);
  return (
    <div className="space-y-6 float-in">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Neighborhoods Matrix · مصفوفة الأحياء</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {filtered.length} of {NEIGHBORHOODS.length} neighborhoods · Click any card for AI smart analysis
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["all", "critical", "high", "medium"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-semibold capitalize transition",
                filter === f
                  ? "border-primary/50 bg-primary/15 text-emerald-glow"
                  : "border-border/60 bg-surface-1/40 text-muted-foreground hover:bg-surface-2/60",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((n) => (
          <NeighborhoodCard key={n.id} n={n} onClick={() => onSelect(n)} />
        ))}
      </div>
    </div>
  );
}

function NeighborhoodCard({ n, onClick }: { n: Neighborhood; onClick: () => void }) {
  const meta = RISK_META[n.level];
  return (
    <button
      onClick={onClick}
      className={cn(
        "group panel relative overflow-hidden p-4 text-left transition-all hover:-translate-y-0.5 hover:ring-1",
        n.level === "critical" ? "hover:ring-risk-critical/40" : "hover:ring-primary/40",
      )}
    >
      {n.level === "critical" && (
        <div className="absolute inset-x-0 top-0 h-px shimmer-line" />
      )}
      <div className="flex items-start justify-between gap-2">
        <RiskOrb level={n.level} />
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider", meta.bgClass, meta.textClass)}>
          {meta.label}
        </span>
      </div>
      <div className="mt-3 font-display text-xl font-extrabold leading-tight" dir="rtl">{n.name}</div>
      <div className="mt-0.5 text-[11px] text-muted-foreground" dir="rtl">{n.rawLabel}</div>

      <div className="mt-4 flex items-baseline gap-1.5">
        <div className="text-2xl font-bold tabular-nums">{formatNumber(n.population)}</div>
        <div className="text-[10px] text-muted-foreground">residents</div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
        <Stat label="Flow" value={`${n.flow}%`} />
        <Stat label="Visitor" value={`${n.visitors}%`} />
        <Stat label="Units" value={n.units.toString()} />
        <Stat label="Trend" value={`+${n.trend}`} accent={n.trend >= 5 ? "critical" : "default"} />
      </div>

      {n.note && (
        <div className="mt-3 rounded-md bg-gold/10 px-2 py-1.5 text-[10px] text-gold" dir="rtl">
          ⚡ {n.note}
        </div>
      )}
    </button>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: "default" | "critical" }) {
  return (
    <div className="rounded-md bg-surface-2/60 px-2 py-1.5">
      <div className="text-[9px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className={cn("font-mono text-xs font-bold tabular-nums", accent === "critical" ? "text-risk-critical" : "text-foreground")}>
        {value}
      </div>
    </div>
  );
}

/* ---------------- Predictor tab ---------------- */

function PredictorTab({ alerts }: { alerts: AIAlert[] }) {
  const [zone, setZone] = useState<Neighborhood>(NEIGHBORHOODS[15]); // Ajyad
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
    <div className="space-y-6 float-in">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="panel p-5 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold">
                <Brain className="h-4 w-4 text-gold" /> Live AI Predictor · المتنبئ
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">60-minute forecast horizon · MT-Forecast v4.2</p>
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
          <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-muted-foreground">
            <LegendDot color="bg-emerald-glow" label="Observed flow %" />
            <LegendDot color="bg-gold" label="AI prediction" />
          </div>
        </div>

        <div className="panel p-5">
          <h2 className="text-sm font-bold">Risk Profile</h2>
          <p className="mt-0.5 text-xs text-muted-foreground" dir="rtl">{zone.name} · {zone.rawLabel}</p>
          <div className="mt-2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChartWrapper data={radarData} outerRadius="78%">
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} />
                <RadarChart dataKey="v" stroke="var(--gold)" fill="var(--gold)" fillOpacity={0.35} />
              </RadarChartWrapper>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <RecommendationsPanel zone={zone} />
        <AlertsFeed alerts={alerts} />
      </div>
    </div>
  );
}

function RecommendationsPanel({ zone }: { zone: Neighborhood }) {
  const recs = [
    { t: "Reroute pedestrian flow via overflow corridor C-3", impact: "+18% throughput", icon: Waves },
    { t: `Pre-position ${Math.max(4, Math.ceil(zone.units / 4))} dispatch units near key gates`, impact: "−42% response time", icon: Shield },
    { t: "Adjust traffic signal cycle to 38s green on main artery", impact: "+11% vehicle flow", icon: Activity },
    { t: "Trigger multilingual wayfinding signage broadcast", impact: "−27% wrong-direction incidents", icon: Sparkles },
  ];
  return (
    <div className="panel p-5 lg:col-span-2">
      <h2 className="flex items-center gap-2 text-sm font-bold">
        <Sparkles className="h-4 w-4 text-gold" /> Proactive Recommendations · توصيات استباقية
      </h2>
      <p className="mt-0.5 text-xs text-muted-foreground" dir="rtl">{zone.name} · توصيات ذكية مولدة بواسطة الذكاء الاصطناعي</p>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {recs.map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.t} className="flex items-start gap-3 rounded-xl border border-border/60 bg-surface-1/40 p-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-deep to-primary glow-emerald">
                <Icon className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold leading-snug">{r.t}</div>
                <div className="mt-1 text-[11px] font-semibold text-gold">{r.impact}</div>
              </div>
              <button className="rounded-md border border-gold/40 bg-gold/10 px-2.5 py-1 text-[10px] font-bold text-gold transition hover:bg-gold/20">
                APPLY
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Settings ---------------- */

function SettingsTab() {
  return (
    <div className="space-y-6 float-in">
      <h2 className="text-xl font-bold tracking-tight">Settings · الإعدادات</h2>
      <div className="grid gap-6 lg:grid-cols-3">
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

/* ---------------- Detail drawer ---------------- */

function DetailDrawer({ neighborhood, onClose }: { neighborhood: Neighborhood | null; onClose: () => void }) {
  if (!neighborhood) return null;
  const n = neighborhood;
  const meta = RISK_META[n.level];
  const hourData = Array.from({ length: 12 }, (_, i) => ({
    t: `${(i * 2).toString().padStart(2, "0")}:00`,
    flow: Math.max(25, n.flow + Math.sin(i / 1.5) * 12 + Math.random() * 4 - 2),
  }));
  return (
    <>
      <div className="fixed inset-0 z-40 bg-background/70 backdrop-blur-sm" onClick={onClose} />
      <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-border bg-surface-1/95 shadow-2xl backdrop-blur-xl float-in">
        <div className="flex items-start justify-between gap-3 border-b border-border/60 p-5">
          <div className="flex items-center gap-3">
            <RiskOrb level={n.level} />
            <div>
              <div className="font-display text-xl font-extrabold" dir="rtl">{n.name}</div>
              <div className="mt-0.5 flex items-center gap-2 text-[11px]">
                <span className={cn("rounded-full px-2 py-0.5 font-semibold", meta.bgClass, meta.textClass)}>{meta.label} risk</span>
                <span className="text-muted-foreground" dir="rtl">{n.rawLabel}</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-muted-foreground hover:bg-surface-2 hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <DetailStat label="Population" value={formatNumber(n.population)} icon={Users} />
            <DetailStat label="Flow Efficiency" value={`${n.flow}%`} icon={Waves} />
            <DetailStat label="Visitor Surge" value={`${n.visitors}%`} icon={TrendingUp} />
            <DetailStat label="Dispatch Units" value={n.units.toString()} icon={Shield} />
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-emerald-glow">
              <Brain className="h-3.5 w-3.5" /> AI SMART ANALYSIS · تحليل ذكي
            </div>
            <div className="rounded-xl border border-primary/30 bg-primary/8 p-3 text-xs leading-relaxed">
              Predictive engine flags <span className="font-bold text-foreground">{n.name}</span> at {meta.label.toLowerCase()} risk
              for the upcoming prayer window. Inflow is trending <span className="text-gold font-bold">+{n.trend}</span> with
              visitor index at {n.visitors}%. Recommend redistributing flow across adjacent corridors and pre-staging units.
            </div>
          </div>

          <div className="panel p-3">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-semibold">Hourly flow trend</span>
              <span className="text-muted-foreground">24h window</span>
            </div>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourData} margin={{ top: 4, right: 4, left: -24, bottom: -8 }}>
                  <defs>
                    <linearGradient id="dflow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--emerald-glow)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="var(--emerald-glow)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="t" hide />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip content={<ChartTip />} />
                  <Area type="monotone" dataKey="flow" stroke="var(--emerald-glow)" fill="url(#dflow)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-gold">
              <Sparkles className="h-3.5 w-3.5" /> PROACTIVE RECOMMENDATIONS · توصيات
            </div>
            <ul className="space-y-2 text-xs">
              {[
                { t: "Open overflow corridor C-3", i: "+18% throughput" },
                { t: `Dispatch ${Math.ceil(n.units / 3)} additional units to gate cluster`, i: "−42% response time" },
                { t: "Activate multilingual wayfinding broadcast", i: "−27% wrong-way incidents" },
                { t: "Adjust traffic signal cycle to 38s green", i: "+11% vehicle flow" },
              ].map((r) => (
                <li key={r.t} className="flex items-start gap-2 rounded-lg border border-border/60 bg-surface-2/30 p-2.5">
                  <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold leading-snug">{r.t}</div>
                    <div className="text-[10px] text-emerald-glow">{r.i}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {n.note && (
            <div className="rounded-xl border border-gold/40 bg-gold/10 p-3 text-xs text-gold" dir="rtl">
              <strong>ملاحظة:</strong> {n.note}
            </div>
          )}
        </div>

        <div className="border-t border-border/60 p-4">
          <button className="w-full rounded-xl bg-gradient-to-r from-primary to-emerald-deep px-4 py-2.5 text-sm font-bold text-primary-foreground glow-emerald transition hover:brightness-110">
            Deploy AI Recommendations →
          </button>
        </div>
      </aside>
    </>
  );
}

function DetailStat({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Activity }) {
  return (
    <div className="panel p-3">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
        <Icon className="h-3 w-3" /> {label}
      </div>
      <div className="mt-1 font-display text-lg font-bold tabular-nums">{value}</div>
    </div>
  );
}
