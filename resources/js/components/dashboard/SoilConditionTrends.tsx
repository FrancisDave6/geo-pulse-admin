import ReactECharts from 'echarts-for-react';
import { CalendarDays, ChartNoAxesCombined, Droplets, FlaskConical } from 'lucide-react';
import { useMemo, useState } from 'react';
import SectionHeading from './SectionHeading';

type Parameter = 'moisture' | 'ph' | 'soil_temperature' | 'nitrogen' | 'phosphorus' | 'potassium';
type Period = '24h' | '7d' | '30d' | '12m' | 'custom';

interface TrendPoint {
    date: string;
    moisture: number | null;
    ph: number | null;
    soil_temperature: number | null;
    nitrogen: number | null;
    phosphorus: number | null;
    potassium: number | null;
}

interface ReadingPoint extends Omit<TrendPoint, 'date'> {
    timestamp: string | null;
}

interface Props {
    daily: TrendPoint[];
    last24Hours: ReadingPoint[];
}

const parameters: Array<{ key: Parameter; label: string; unit: string }> = [
    { key: 'moisture', label: 'Soil moisture', unit: '%' },
    { key: 'ph', label: 'Soil pH', unit: '' },
    { key: 'soil_temperature', label: 'Soil temperature', unit: '°C' },
    { key: 'nitrogen', label: 'Nitrogen (N)', unit: 'ppm' },
    { key: 'phosphorus', label: 'Phosphorus (P)', unit: 'ppm' },
    { key: 'potassium', label: 'Potassium (K)', unit: 'ppm' },
];

const today = () => new Date().toLocaleDateString('en-CA');
const shiftDate = (date: string, days: number) => {
    const value = new Date(`${date}T12:00:00`);
    value.setDate(value.getDate() + days);
    return value.toLocaleDateString('en-CA');
};
const fmt = (value: number | null, unit: string) => value === null ? '—' : `${Number.isInteger(value) ? value : value.toFixed(1)}${unit ? ` ${unit}` : ''}`;

export default function SoilConditionTrends({ daily, last24Hours }: Props) {
    const [parameter, setParameter] = useState<Parameter>('moisture');
    const [period, setPeriod] = useState<Period>('7d');
    const [customFrom, setCustomFrom] = useState(() => shiftDate(today(), -30));
    const [customTo, setCustomTo] = useState(today());
    const selected = parameters.find((item) => item.key === parameter)!;

    const points = useMemo(() => {
        if (period === '24h') {
            return last24Hours.filter((point) => point[parameter] !== null).map((point) => ({
                label: point.timestamp ? new Intl.DateTimeFormat('en-PH', { hour: 'numeric', minute: '2-digit' }).format(new Date(point.timestamp)) : 'Unknown time',
                fullDate: point.timestamp ? new Date(point.timestamp).toLocaleString() : 'Unknown time',
                value: point[parameter]!,
            }));
        }

        const to = period === 'custom' ? customTo : today();
        const from = period === 'custom'
            ? customFrom
            : period === '7d' ? shiftDate(to, -6) : period === '30d' ? shiftDate(to, -29) : shiftDate(to, -364);

        return daily.filter((point) => point.date >= from && point.date <= to && point[parameter] !== null).map((point) => ({
            label: new Intl.DateTimeFormat('en-PH', { month: 'short', day: 'numeric' }).format(new Date(`${point.date}T12:00:00`)),
            fullDate: point.date,
            value: point[parameter]!,
        }));
    }, [customFrom, customTo, daily, last24Hours, parameter, period]);

    const values = points.map((point) => point.value);
    const average = values.length ? values.reduce((total, value) => total + value, 0) / values.length : null;
    const minimum = values.length ? Math.min(...values) : null;
    const maximum = values.length ? Math.max(...values) : null;
    const option = useMemo(() => ({
        animationDuration: 350,
        tooltip: {
            trigger: 'axis',
            backgroundColor: '#fff',
            borderColor: '#dbe4dc',
            borderWidth: 1,
            textStyle: { color: '#1e293b' },
            formatter: (items: Array<{ dataIndex: number; value: number }>) => {
                const item = items[0];
                const point = points[item?.dataIndex ?? -1];
                return point ? `<strong>${point.fullDate}</strong><br/>${selected.label}: <strong>${fmt(item.value, selected.unit)}</strong>${period === '24h' ? '<br/><span>Recorded sensor reading</span>' : '<br/><span>Daily average from recorded readings</span>'}` : '';
            },
        },
        grid: { top: 20, right: 20, bottom: 12, left: 12, containLabel: true },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: points.map((point) => point.label),
            axisTick: { show: false },
            axisLine: { lineStyle: { color: '#dbe4dc' } },
            axisLabel: { color: '#64748b', fontSize: 11, hideOverlap: true },
        },
        yAxis: {
            type: 'value',
            scale: true,
            name: selected.unit,
            nameTextStyle: { color: '#64748b', padding: [0, 0, 0, 8] },
            axisLabel: { color: '#64748b', fontSize: 11 },
            splitLine: { lineStyle: { color: '#e7eee7', type: 'dashed' } },
        },
        series: [{
            name: selected.label,
            type: 'line',
            smooth: true,
            connectNulls: false,
            data: values,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: '#21804a', width: 2.5 },
            itemStyle: { color: '#17663a', borderColor: '#fff', borderWidth: 2 },
            areaStyle: { color: 'rgba(33, 128, 74, 0.10)' },
        }],
    }), [period, points, selected]);

    return (
        <section className="rounded-[26px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:p-7">
            <SectionHeading
                eyebrow="Historical readings"
                title="Soil condition trends"
                description="Explore recorded sensor readings over time. Daily views use averages of valid readings."
                action={<span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"><ChartNoAxesCombined className="h-3.5 w-3.5" />Recorded data</span>}
            />

            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <label className="block w-full lg:max-w-xs">
                    <span className="text-xs font-semibold text-slate-600">Soil parameter</span>
                    <span className="relative mt-1.5 block">
                        <select value={parameter} onChange={(event) => setParameter(event.target.value as Parameter)} className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100">
                            {parameters.map((item) => <option key={item.key} value={item.key}>{item.label}{item.unit ? ` (${item.unit})` : ''}</option>)}
                        </select>
                        <FlaskConical className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    </span>
                </label>
                <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1" aria-label="Trend date range">
                    {(['24h', '7d', '30d', '12m', 'custom'] as Period[]).map((value) => (
                        <button key={value} type="button" aria-pressed={period === value} onClick={() => setPeriod(value)} className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${period === value ? 'bg-white text-emerald-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}>
                            {value === '24h' ? '24 hours' : value === '12m' ? '12 months' : value === 'custom' ? 'Custom' : value === '7d' ? '7 days' : '30 days'}
                        </button>
                    ))}
                </div>
            </div>

            {period === 'custom' && (
                <div className="mt-3 flex flex-wrap items-end gap-3 rounded-xl bg-slate-50 p-3">
                    <label className="text-xs font-semibold text-slate-600">From<input type="date" max={customTo} value={customFrom} onChange={(event) => setCustomFrom(event.target.value)} className="mt-1 block rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800" /></label>
                    <label className="text-xs font-semibold text-slate-600">To<input type="date" min={customFrom} max={today()} value={customTo} onChange={(event) => setCustomTo(event.target.value)} className="mt-1 block rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800" /></label>
                    <span className="flex items-center gap-1.5 pb-2 text-xs text-slate-500"><CalendarDays className="h-3.5 w-3.5" />Dates without readings are omitted.</span>
                </div>
            )}

            {points.length ? (
                <>
                    <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                        {[['Average', average], ['Minimum', minimum], ['Maximum', maximum]].map(([label, value]) => (
                            <div key={String(label)} className="rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-3 sm:px-4">
                                <p className="text-[11px] font-semibold text-slate-500">{label}</p>
                                <p className="mt-1 text-base font-bold text-slate-900 sm:text-lg">{fmt(value as number | null, selected.unit)}</p>
                            </div>
                        ))}
                    </div>
                    <ReactECharts option={option} style={{ height: 290, width: '100%' }} opts={{ renderer: 'svg' }} notMerge lazyUpdate />
                    <p className="text-center text-xs text-slate-500">{period === '24h' ? 'Each point is a stored sensor reading with its recorded time.' : 'Each point is the daily average of valid stored readings.'}</p>
                </>
            ) : (
                <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
                    <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-500 shadow-sm"><Droplets className="h-5 w-5" /></span>
                    <p className="mt-3 text-sm font-semibold text-slate-900">No readings for this selection</p>
                    <p className="mt-1 text-sm text-slate-600">Choose another period or check that the sensor has recorded this parameter.</p>
                </div>
            )}
        </section>
    );
}
