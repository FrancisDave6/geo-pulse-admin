import { Activity, Droplets, FlaskConical, Sprout, Thermometer } from 'lucide-react';
interface CropSummary {
    rate: number | null;
    harvested: number;
    failed: number;
    in_progress: number;
}

interface Props {
    reading: {
        soil_moisture: number | null;
        ph: number | null;
        soil_temperature: number | null;
        recorded_at: string | null;
    } | null;
    crop: CropSummary;
    sensors: { healthy: number; warning: number; critical: number; offline: number; total: number };
}

const readingText = (value: number | null | undefined, unit = '') => value == null ? 'N/A' : `${Number.isInteger(value) ? value : value.toFixed(1)}${unit}`;

export default function DashboardSummaryCards({ reading, crop, sensors }: Props) {
    const reporting = sensors.healthy + sensors.warning + sensors.critical;
    const cards = [
        { label: 'Latest soil moisture', value: readingText(reading?.soil_moisture, '%'), detail: reading ? 'Most recent valid sensor reading' : 'Waiting for a valid sensor reading', icon: Droplets, tone: 'bg-sky-50 text-sky-700' },
        { label: 'Latest soil pH', value: readingText(reading?.ph), detail: reading ? 'Most recent valid sensor reading' : 'Waiting for a valid sensor reading', icon: FlaskConical, tone: 'bg-violet-50 text-violet-700' },
        { label: 'Latest soil temperature', value: readingText(reading?.soil_temperature, '°C'), detail: reading ? 'Most recent valid sensor reading' : 'Waiting for a valid sensor reading', icon: Thermometer, tone: 'bg-amber-50 text-amber-700' },
        { label: 'Crop success rate', value: crop.rate === null ? 'N/A' : `${crop.rate}%`, detail: `${crop.harvested} harvested · ${crop.failed} failed · ${crop.in_progress} growing`, icon: Sprout, tone: 'bg-emerald-50 text-emerald-800' },
        { label: 'Sensor status', value: sensors.total ? `${reporting} / ${sensors.total} reporting` : 'No sensors', detail: `${sensors.healthy} healthy · ${sensors.warning} warning · ${sensors.critical} critical · ${sensors.offline} offline`, icon: Activity, tone: 'bg-slate-100 text-slate-700' },
    ];

    return (
        <section aria-label="Dashboard summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5 xl:gap-4">
            {cards.map(({ label, value, detail, icon: Icon, tone }) => (
                <article key={label} className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
                        <span className="text-right text-[11px] font-semibold uppercase tracking-wide text-slate-500">{label}</span>
                    </div>
                    <p className="mt-4 break-words text-2xl font-bold tracking-tight text-slate-950">{value}</p>
                    <p className="mt-1 min-h-8 text-xs leading-4 text-slate-500">{detail}</p>
                </article>
            ))}
        </section>
    );
}
