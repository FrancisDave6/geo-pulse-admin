import ReactECharts from 'echarts-for-react';
import {
    CheckCircle2,
    CircleAlert,
    Droplets,
    FlaskConical,
    Info,
    Leaf,
    Thermometer,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import type { DashboardAverages } from './types';

interface SoilHealthAnalyticsProps {
    averages: DashboardAverages;
}

type SoilParameter = {
    key: string;
    label: string;
    value: number | null;
    unit: string;
    target: string | null;
    range?: [number, number];
    icon: typeof Droplets;
    guidance: string;
};

const fmt = (value: number, decimals = 1) =>
    Number.isInteger(value) ? String(value) : value.toFixed(decimals);

export default function SoilHealthAnalytics({
    averages,
}: SoilHealthAnalyticsProps) {
    const parameters: SoilParameter[] = [
        {
            key: 'ph',
            label: 'Soil pH',
            value: averages.ph,
            unit: '',
            target: '6.0-7.0',
            range: [6, 7],
            icon: FlaskConical,
            guidance:
                'A general guide only. Crop needs vary; confirm adjustments with a soil test.',
        },
        {
            key: 'moisture',
            label: 'Soil moisture',
            value: averages.moisture,
            unit: '%',
            target: '45-65%',
            range: [45, 65],
            icon: Droplets,
            guidance:
                'Use with crop stage and soil type when planning irrigation.',
        },
        {
            key: 'soil_temperature',
            label: 'Soil temperature',
            value: averages.soil_temperature,
            unit: '\u00b0C',
            target: '20-32\u00b0C',
            range: [20, 32],
            icon: Thermometer,
            guidance:
                'Germination and root needs vary by crop and growth stage.',
        },
        {
            key: 'nitrogen',
            label: 'Nitrogen (N)',
            value: averages.nitrogen,
            unit: 'ppm',
            target: null,
            icon: Leaf,
            guidance:
                'Supports leafy growth. Interpret using crop-specific soil-test guidance.',
        },
        {
            key: 'phosphorus',
            label: 'Phosphorus (P)',
            value: averages.phosphorus,
            unit: 'ppm',
            target: null,
            icon: Leaf,
            guidance:
                'Supports root development and flowering. Interpretation depends on soil-test method.',
        },
        {
            key: 'potassium',
            label: 'Potassium (K)',
            value: averages.potassium,
            unit: 'ppm',
            target: null,
            icon: Leaf,
            guidance:
                'Supports plant function and resilience. Check crop-specific guidance before fertilizing.',
        },
    ];

    const nutrients = parameters.filter((parameter) =>
        ['nitrogen', 'phosphorus', 'potassium'].includes(parameter.key),
    );
    const recordedNutrients = nutrients.filter(
        (parameter) => parameter.value !== null,
    );
    const guideParameters = parameters.filter((parameter) => parameter.range);
    const checkedGuides = guideParameters.filter(
        (parameter) => parameter.value !== null,
    );
    const outsideGuides = guideParameters.filter(
        (parameter) =>
            parameter.value !== null &&
            (parameter.value < parameter.range![0] ||
                parameter.value > parameter.range![1]),
    );
    const missingCount = parameters.filter(
        (parameter) => parameter.value === null,
    ).length;
    const maxRecordedNutrient = Math.max(
        0,
        ...recordedNutrients.map((parameter) => parameter.value ?? 0),
    );
    const radarParameters = parameters.filter(
        (parameter) => parameter.value !== null,
    );
    const radarLabels: Record<string, string> = {
        ph: 'pH',
        moisture: 'Moisture',
        soil_temperature: 'Soil temp.',
        nitrogen: 'N',
        phosphorus: 'P',
        potassium: 'K',
    };
    const radarValue = (parameter: SoilParameter) => {
        const value = parameter.value ?? 0;
        if (parameter.key === 'ph')
            return Math.max(0, Math.min(100, (value / 14) * 100));
        if (parameter.key === 'moisture')
            return Math.max(0, Math.min(100, value));
        if (parameter.key === 'soil_temperature')
            return Math.max(0, Math.min(100, (value / 50) * 100));
        return maxRecordedNutrient > 0
            ? (value / maxRecordedNutrient) * 100
            : 0;
    };
    const radarOption = {
        animationDuration: 450,
        tooltip: {
            trigger: 'item',
            backgroundColor: '#ffffff',
            borderColor: '#dbe4dc',
            borderWidth: 1,
            textStyle: { color: '#1e293b' },
            formatter: () =>
                [
                    '<strong>Latest recorded values</strong>',
                    ...radarParameters.map(
                        (parameter) =>
                            `${parameter.label}: <strong>${fmt(parameter.value!, parameter.key === 'ph' ? 2 : 1)}${parameter.unit ? ` ${parameter.unit}` : ''}</strong>`,
                    ),
                ].join('<br/>'),
        },
        radar: {
            center: ['50%', '53%'],
            radius: '66%',
            indicator: radarParameters.map((parameter) => ({
                name: radarLabels[parameter.key],
                max: 100,
            })),
            axisName: { color: '#475569', fontSize: 11, fontWeight: 600 },
            splitNumber: 4,
            splitArea: { areaStyle: { color: ['#ffffff', '#f7faf7'] } },
            splitLine: { lineStyle: { color: '#dbe7dc' } },
            axisLine: { lineStyle: { color: '#dbe7dc' } },
        },
        series: [
            {
                type: 'radar',
                name: 'Reading profile',
                data: [
                    {
                        value: radarParameters.map(radarValue),
                        name: 'Latest readings',
                        symbol: 'circle',
                        symbolSize: 5,
                        lineStyle: { color: '#21804a', width: 2.5 },
                        itemStyle: { color: '#17663a' },
                        areaStyle: { color: 'rgba(33, 128, 74, 0.18)' },
                    },
                ],
            },
        ],
    };
    const nutrientMax = Math.max(
        1,
        ...recordedNutrients.map((parameter) => parameter.value ?? 0),
    );
    const nutrientOption = {
        animationDuration: 350,
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: '#ffffff',
            borderColor: '#dbe4dc',
            borderWidth: 1,
            textStyle: { color: '#1e293b' },
            valueFormatter: (value: number | null) =>
                value === null ? 'No reading' : `${fmt(value)} ppm`,
        },
        grid: { top: 10, right: 58, bottom: 12, left: 12, containLabel: true },
        xAxis: {
            type: 'value',
            min: 0,
            max: nutrientMax * 1.18,
            name: 'ppm',
            nameLocation: 'end',
            nameTextStyle: { color: '#64748b', fontSize: 11 },
            axisLabel: { color: '#64748b', fontSize: 11 },
            splitLine: { lineStyle: { color: '#e7eee7', type: 'dashed' } },
        },
        yAxis: {
            type: 'category',
            data: nutrients.map((parameter) => parameter.label),
            axisTick: { show: false },
            axisLine: { show: false },
            axisLabel: { color: '#334155', fontWeight: 600 },
        },
        series: [
            {
                type: 'bar',
                name: 'Latest recorded level',
                data: nutrients.map((parameter, index) => ({
                    value: parameter.value,
                    itemStyle: {
                        color: ['#237b45', '#d39a2c', '#16827c'][index],
                        borderRadius: [0, 7, 7, 0],
                    },
                })),
                barMaxWidth: 22,
                showBackground: true,
                backgroundStyle: {
                    color: '#f1f5f2',
                    borderRadius: [0, 7, 7, 0],
                },
                label: {
                    show: true,
                    position: 'right',
                    color: '#334155',
                    fontSize: 11,
                    formatter: (item: { value: number | null }) =>
                        item.value === null
                            ? 'No reading'
                            : `${fmt(item.value)} ppm`,
                },
            },
        ],
    };

    return (
        <section className="rounded-[26px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:p-7">
            <SectionHeading
                eyebrow="Current soil readings"
                title="Soil health overview"
                description="Latest valid readings for the monitored site. Review the general indicators and compare recorded NPK concentrations below."
            />

            <div className="mt-5 flex flex-wrap gap-2">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${outsideGuides.length ? 'bg-amber-50 text-amber-800' : checkedGuides.length ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}
                >
                    {outsideGuides.length ? (
                        <CircleAlert className="h-3.5 w-3.5" />
                    ) : checkedGuides.length ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                        <Info className="h-3.5 w-3.5" />
                    )}
                    {outsideGuides.length
                        ? `${outsideGuides.length} general indicator${outsideGuides.length === 1 ? '' : 's'} outside guide`
                        : checkedGuides.length
                          ? 'Available indicators within guide'
                          : 'No general indicators available'}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    <Info className="h-3.5 w-3.5" />
                    {missingCount
                        ? `${missingCount} of 6 readings unavailable`
                        : 'All 6 readings available'}
                </span>
            </div>

            {outsideGuides.length > 0 && (
                <p className="mt-3 rounded-xl border border-amber-100 bg-amber-50/70 px-4 py-3 text-sm leading-5 text-amber-950">
                    Check{' '}
                    {outsideGuides
                        .map((parameter) => parameter.label)
                        .join(', ')}
                    . These are general reference guides, not crop-specific
                    recommendations.
                </p>
            )}

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {parameters.map((parameter) => {
                    const Icon = parameter.icon;
                    const hasReading = parameter.value !== null;
                    const withinRange =
                        hasReading && parameter.range
                            ? parameter.value! >= parameter.range[0] &&
                              parameter.value! <= parameter.range[1]
                            : null;
                    const badge = !hasReading
                        ? {
                              label: 'No reading',
                              style: 'bg-slate-100 text-slate-600',
                              Icon: Info,
                          }
                        : withinRange === null
                          ? {
                                label: 'No crop target',
                                style: 'bg-slate-100 text-slate-700',
                                Icon: Info,
                            }
                          : withinRange
                            ? {
                                  label: 'Within guide',
                                  style: 'bg-emerald-50 text-emerald-800',
                                  Icon: CheckCircle2,
                              }
                            : {
                                  label: 'Review reading',
                                  style: 'bg-amber-50 text-amber-800',
                                  Icon: CircleAlert,
                              };
                    const BadgeIcon = badge.Icon;

                    return (
                        <article
                            key={parameter.key}
                            className="flex min-h-44 flex-col rounded-2xl border border-slate-200 p-4 sm:p-5"
                        >
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800">
                                        <Icon className="h-[18px] w-[18px]" />
                                    </span>
                                    <div>
                                        <h3 className="text-sm font-bold text-slate-900">
                                            {parameter.label}
                                        </h3>
                                        <p className="mt-0.5 text-xs text-slate-500">
                                            {parameter.target
                                                ? `General guide: ${parameter.target}`
                                                : 'No crop-specific target configured'}
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold ${badge.style}`}
                                >
                                    <BadgeIcon className="h-3 w-3" />
                                    {badge.label}
                                </span>
                            </div>
                            <p className="mt-4 text-3xl font-bold tracking-tight text-slate-950">
                                {parameter.value === null
                                    ? '\u2014'
                                    : fmt(
                                          parameter.value,
                                          parameter.key === 'ph' ? 2 : 1,
                                      )}
                                {parameter.value !== null && parameter.unit ? (
                                    <span className="ml-1 text-base font-semibold text-slate-500">
                                        {parameter.unit}
                                    </span>
                                ) : null}
                            </p>
                            <p className="mt-auto pt-3 text-xs leading-5 text-slate-600">
                                {parameter.guidance}
                            </p>
                        </article>
                    );
                })}
            </div>

            <div className="mt-5 grid items-stretch gap-4 lg:grid-cols-2">
                <div className="min-w-0 rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div>
                        <h3 className="text-sm font-bold text-slate-900">
                            Soil condition radar
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                            A visual profile of the latest available soil
                            readings.
                        </p>
                    </div>
                    {radarParameters.length >= 3 ? (
                        <ReactECharts
                            option={radarOption}
                            style={{ height: 300, width: '100%' }}
                            opts={{ renderer: 'svg' }}
                            notMerge
                            lazyUpdate
                        />
                    ) : (
                        <div className="mt-4 flex min-h-56 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 text-center text-sm text-slate-600">
                            The radar profile needs at least three valid
                            readings. More soil data will fill it in.
                        </div>
                    )}
                </div>

                <div className="min-w-0 rounded-2xl border border-slate-200 p-4 sm:p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">
                                Nutrient profile
                            </h3>
                            <p className="mt-1 text-xs leading-5 text-slate-500">
                                Compare the latest recorded concentrations. All
                                values use ppm (mg/kg).
                            </p>
                        </div>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                            {recordedNutrients.length} of 3 available
                        </span>
                    </div>
                    {recordedNutrients.length ? (
                        <ReactECharts
                            option={nutrientOption}
                            style={{ height: 190, width: '100%' }}
                            opts={{ renderer: 'svg' }}
                            notMerge
                            lazyUpdate
                        />
                    ) : (
                        <div className="mt-4 flex min-h-32 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 text-center text-sm text-slate-600">
                            NPK analytics will appear when valid readings
                            include nutrient values.
                        </div>
                    )}
                </div>
            </div>

            <p className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 px-3.5 py-3 text-xs leading-5 text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                The radar is a scaled reading profile, not a health score: pH,
                moisture, and temperature use their measurement scales, while
                NPK axes are relative to the highest recorded nutrient value.
                Use the cards for actual units and crop-specific guidance or a
                soil test for fertilizer decisions. General pH, moisture, and
                temperature guides are not crop-specific.
            </p>
        </section>
    );
}
