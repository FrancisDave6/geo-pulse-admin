import ReactECharts from 'echarts-for-react';
import { Info, Sprout, TriangleAlert } from 'lucide-react';
import { useMemo } from 'react';
import SectionHeading from './SectionHeading';

export interface CropSuccessPoint {
    crop: string;
    harvested: number;
    failed: number;
    rate: number | null;
}

interface CropSuccessAnalyticsProps {
    data: CropSuccessPoint[];
    inProgress?: number;
}

/** Crops with fewer completed cycles than this are shown as "early results". */
const MIN_CYCLES = 5;

const bandColor = (rate: number): string => {
    if (rate >= 80) return '#2f8737';
    if (rate >= 60) return '#d99a1c';
    return '#d9484f';
};

const cycles = (point: CropSuccessPoint): number => point.harvested + point.failed;

export default function CropSuccessAnalytics({ data, inProgress = 0 }: CropSuccessAnalyticsProps) {
    const sorted = useMemo(
        () => [...data].sort((a, b) => (b.rate ?? -1) - (a.rate ?? -1)),
        [data],
    );

    const totals = useMemo(() => {
        const harvested = data.reduce((sum, item) => sum + item.harvested, 0);
        const failed = data.reduce((sum, item) => sum + item.failed, 0);
        const total = harvested + failed;

        return { harvested, failed, total, rate: total ? Math.round((harvested / total) * 100) : null };
    }, [data]);

    const earlyCount = sorted.filter((item) => item.rate !== null && cycles(item) < MIN_CYCLES).length;

    const option = useMemo(
        () => ({
            animationDuration: 500,
            tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(47, 135, 55, 0.06)' } },
                backgroundColor: '#ffffff',
                borderColor: '#dbe4dc',
                borderWidth: 1,
                textStyle: { color: '#1e293b' },
                formatter: (items: Array<{ axisValue: string }>) => {
                    const point = sorted.find((item) => item.crop === items[0]?.axisValue);

                    if (!point) return '';

                    const rate =
                        point.rate === null
                            ? 'No completed crop cycles yet'
                            : `<b>${point.rate}%</b> of cycles ended in a harvest`;
                    const caution =
                        point.rate !== null && cycles(point) < MIN_CYCLES
                            ? `<br/><span style="color:#b45309">Early result: only ${cycles(point)} completed cycle${cycles(point) === 1 ? '' : 's'}</span>`
                            : '';

                    return `<b>${point.crop}</b><br/>${rate}<br/>Harvested: ${point.harvested}<br/>Failed: ${point.failed}${caution}`;
                },
            },
            grid: { top: 12, right: 44, bottom: 12, left: 8, containLabel: true },
            xAxis: {
                type: 'value',
                min: 0,
                max: 100,
                interval: 20,
                axisLabel: { color: '#64748b', fontSize: 11, margin: 12, formatter: '{value}%' },
                splitLine: { lineStyle: { color: '#dce9df', type: 'dashed' } },
            },
            yAxis: {
                type: 'category',
                inverse: true,
                data: sorted.map((item) => item.crop),
                axisTick: { show: false },
                axisLine: { lineStyle: { color: '#dbe4dc' } },
                axisLabel: { color: '#334155', fontSize: 12, margin: 16, width: 130, overflow: 'truncate' },
            },
            series: [
                {
                    name: 'Success rate',
                    type: 'bar',
                    barMaxWidth: 22,
                    data: sorted.map((item) => {
                        if (item.rate === null) {
                            return { value: null };
                        }

                        const early = cycles(item) < MIN_CYCLES;

                        return {
                            value: item.rate,
                            itemStyle: {
                                color: bandColor(item.rate),
                                opacity: early ? 0.45 : 1,
                                borderRadius: [0, 6, 6, 0],
                                borderColor: early ? bandColor(item.rate) : 'transparent',
                                borderType: 'dashed',
                                borderWidth: early ? 1.5 : 0,
                            },
                        };
                    }),
                    label: {
                        show: true,
                        position: 'right',
                        color: '#334155',
                        fontSize: 12,
                        fontWeight: 600,
                        formatter: '{c}%',
                    },
                    backgroundStyle: { color: '#f1f5f2', borderRadius: [0, 6, 6, 0] },
                    showBackground: true,
                },
            ],
        }),
        [sorted],
    );

    const chartHeight = Math.max(220, sorted.length * 48 + 52);

    return (
        <section aria-label="Crop success analytics" className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:p-7">
            <SectionHeading
                eyebrow="Analytics overview"
                title="Crop success rate"
                description="Harvested ÷ (harvested + failed). Growing crops are not included."
            />

            {data.length === 0 || totals.total === 0 ? (
                <>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs font-semibold text-slate-600">Overall success rate</p><p className="mt-2 text-3xl font-bold text-slate-950">N/A</p><p className="mt-1 text-xs text-slate-500">No completed outcomes</p></div>
                        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4"><p className="text-xs font-semibold text-emerald-800">Successful</p><p className="mt-2 text-3xl font-bold text-emerald-950">0</p><p className="mt-1 text-xs text-emerald-800">harvested cycles</p></div>
                        <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-4"><p className="text-xs font-semibold text-rose-800">Failed</p><p className="mt-2 text-3xl font-bold text-rose-950">0</p><p className="mt-1 text-xs text-rose-800">completed cycles</p></div>
                        <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4"><p className="text-xs font-semibold text-amber-800">Growing</p><p className="mt-2 text-3xl font-bold text-amber-950">{inProgress}</p><p className="mt-1 text-xs text-amber-800">not counted yet</p></div>
                    </div>
                    <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm"><Sprout className="h-5 w-5" /></span>
                        <p className="mt-3 text-sm font-semibold text-slate-900">No completed crop outcomes yet</p>
                        <p className="mx-auto mt-1 max-w-md text-sm leading-5 text-slate-600">Growing crops are excluded. Success rates will appear after farmers record a harvest or a failed crop.</p>
                    </div>
                </>
            ) : (
                <>
                    {/* ---------- Summary ---------- */}
                    <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1.5fr]">
                        <div className="flex flex-col justify-between rounded-2xl bg-[#144014] p-5 text-white sm:min-h-36">
                            <p className="text-sm font-semibold text-emerald-200">Overall success rate</p>
                            <p className="mt-2 text-4xl font-bold tracking-tight">
                                {totals.rate}
                                <span className="ml-1 text-xl text-emerald-200">%</span>
                            </p>
                            <p className="mt-1 text-sm leading-5 text-emerald-100">Share of {totals.total} completed crop cycles that were harvested.</p>
                        </div>

                        <div className="grid grid-cols-3 gap-2 sm:gap-3">
                            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                                <span className="text-xs font-semibold text-emerald-800">Harvested</span>
                                <p className="mt-2 text-3xl font-bold tracking-tight text-emerald-950">{totals.harvested}</p>
                                <p className="mt-1 text-xs text-emerald-800">successful cycles</p>
                            </div>
                            <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-4">
                                <span className="text-xs font-semibold text-rose-800">Failed</span>
                                <p className="mt-2 text-3xl font-bold tracking-tight text-rose-950">{totals.failed}</p>
                                <p className="mt-1 text-xs text-rose-800">unsuccessful cycles</p>
                            </div>
                            <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4">
                                <span className="text-xs font-semibold text-amber-800">Growing</span>
                                <p className="mt-2 text-3xl font-bold tracking-tight text-amber-950">{inProgress}</p>
                                <p className="mt-1 text-xs text-amber-800">not counted yet</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
                        <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
                            <h3 className="text-sm font-bold text-slate-900">Crop performance details</h3>
                            <p className="mt-0.5 text-xs text-slate-500">Actual recorded outcomes; growing cycles are excluded from success rate.</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[620px] text-left text-sm">
                                <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500"><tr><th className="px-4 py-3">Crop</th><th className="px-4 py-3 text-right">Successful</th><th className="px-4 py-3 text-right">Failed</th><th className="px-4 py-3 text-right">Completed</th><th className="px-4 py-3 text-right">Success rate</th></tr></thead>
                                <tbody className="divide-y divide-slate-100">
                                    {sorted.map((item) => <tr key={item.crop}><th scope="row" className="px-4 py-3 font-semibold text-slate-800">{item.crop}</th><td className="px-4 py-3 text-right tabular-nums text-emerald-800">{item.harvested}</td><td className="px-4 py-3 text-right tabular-nums text-rose-800">{item.failed}</td><td className="px-4 py-3 text-right tabular-nums text-slate-700">{cycles(item)}</td><td className="px-4 py-3 text-right font-bold tabular-nums text-slate-900">{item.rate === null ? 'N/A' : `${item.rate}%`}</td></tr>)}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* ---------- Chart ---------- */}
                    <div className="mt-6 rounded-2xl border border-slate-100 p-4 sm:p-5">
                        <div className="flex flex-wrap items-end justify-between gap-2">
                            <div>
                                <h3 className="text-base font-semibold text-slate-900">Success rate by crop</h3>
                                <p className="mt-0.5 text-sm text-slate-500">Highest first · Select a bar for harvest and failure counts.</p>
                            </div>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{sorted.length} {sorted.length === 1 ? 'crop' : 'crops'}</span>
                        </div>

                        <ReactECharts
                            option={option}
                            style={{ height: chartHeight, width: '100%' }}
                            opts={{ renderer: 'svg' }}
                            notMerge
                            lazyUpdate
                        />

                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                            <span className="flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-sm bg-[#2f8737]" /> 80% or higher: strong
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-sm bg-[#d99a1c]" /> 60–79%: mixed
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-sm bg-[#d9484f]" /> Below 60%: weak
                            </span>
                            <span className="flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-sm border border-dashed border-slate-500 bg-slate-300/60" />{' '}
                                Faded with dashed edge: fewer than {MIN_CYCLES} cycles
                            </span>
                        </div>

                        {earlyCount > 0 ? (
                            <p className="mt-3 flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600">
                                <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                                {earlyCount} {earlyCount === 1 ? 'crop has' : 'crops have'} fewer than {MIN_CYCLES}{' '}
                                completed cycles, so {earlyCount === 1 ? 'its rate' : 'their rates'} can change a lot
                                with one more result. Treat {earlyCount === 1 ? 'it' : 'them'} as early signals.
                            </p>
                        ) : null}
                    </div>

                    {/* ---------- How to read ---------- */}
                    <details className="group mt-5 rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-600 sm:px-5">
                        <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-slate-800 focus-visible:outline-2 focus-visible:outline-emerald-700">
                            <Info className="h-4 w-4 text-slate-500" />
                            How should I read this?
                        </summary>
                        <div className="mt-3 space-y-2 leading-5">
                            <p>
                                Success rate = harvested cycles divided by all completed cycles (harvested plus
                                failed). Crops still growing are not counted.
                            </p>
                            <p>
                                This chart shows real-world outcomes only. It does not show whether a crop was
                                recommended by the Random Forest model, so a high rate here is not proof that the
                                recommendation was right.
                            </p>
                            <p className="text-slate-500">
                                Weather, pests, fertilizer, irrigation and farming practices all affect results. Use
                                this to spot crops worth investigating, not to judge a single farm.
                            </p>
                        </div>
                    </details>
                </>
            )}
        </section>
    );
}
