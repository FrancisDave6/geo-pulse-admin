import { ArrowUpRight, BrainCircuit, Sprout } from 'lucide-react';
import { Link } from '@inertiajs/react';
import SectionHeading from './SectionHeading';

interface RecommendationCount {
    crop: string;
    recommendations: number;
}

export default function CropRecommendationAnalytics({ data }: { data: RecommendationCount[] }) {
    const max = Math.max(1, ...data.map((item) => item.recommendations));
    const total = data.reduce((sum, item) => sum + item.recommendations, 0);

    return (
        <section className="rounded-[26px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6 lg:p-7">
            <SectionHeading
                eyebrow="Model output"
                title="Crop recommendation analytics"
                description="Frequency of crops returned by saved Geo-Pulse model predictions. These are recommendations, not harvest outcomes."
                action={total > 0 ? <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">{total} saved recommendations</span> : undefined}
            />

            {data.length ? (
                <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(220px,0.7fr)]">
                    <div className="space-y-3">
                        {data.map((item) => (
                            <div key={item.crop} className="grid grid-cols-[minmax(90px,0.45fr)_minmax(0,1fr)_2.5rem] items-center gap-3">
                                <span className="truncate text-sm font-semibold text-slate-700">{item.crop}</span>
                                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                    <div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${(item.recommendations / max) * 100}%` }} />
                                </div>
                                <span className="text-right text-sm font-bold tabular-nums text-slate-900">{item.recommendations}</span>
                            </div>
                        ))}
                    </div>
                    <div className="rounded-2xl bg-emerald-50/70 p-4 sm:p-5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-800"><BrainCircuit className="h-5 w-5" /></span>
                        <p className="mt-4 text-xs font-bold uppercase tracking-wide text-emerald-800">Most recommended</p>
                        <p className="mt-1 flex items-center gap-2 text-xl font-bold text-slate-950"><Sprout className="h-5 w-5 text-emerald-700" />{data[0].crop}</p>
                        <p className="mt-1 text-sm text-slate-600">Returned in {data[0].recommendations} saved model {data[0].recommendations === 1 ? 'result' : 'results'}.</p>
                        <Link href="/crop-predictions" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-emerald-700">Review recommendation details<ArrowUpRight className="h-4 w-4" /></Link>
                    </div>
                </div>
            ) : (
                <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-9 text-center">
                    <BrainCircuit className="mx-auto h-6 w-6 text-slate-400" />
                    <p className="mt-3 text-sm font-semibold text-slate-900">No saved crop recommendations yet</p>
                    <p className="mt-1 text-sm text-slate-600">Recommendation analytics will appear after model results are recorded.</p>
                </div>
            )}
        </section>
    );
}
