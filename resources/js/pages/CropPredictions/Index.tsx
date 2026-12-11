import { Link, router } from '@inertiajs/react';
import { Eye, Pencil, Plus, Search, Sprout, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { FormEventHandler } from 'react';
import EmptyState from '@/components/EmptyState';
import FlashMessages from '@/components/FlashMessages';
import PageHeader from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import AdminLayout from '@/layouts/AdminLayout';
import { formatDateTime, formatNumber } from '@/lib/formatters';
import type { CropPrediction, Farm, Paginated } from '@/types';

interface CropPredictionIndexPageProps {
    cropPredictions: Paginated<CropPrediction>;
    filters: {
        search: string | null;
        status: string | null;
        farm_id: number | null;
    };
    farms: Pick<Farm, 'id' | 'farm_name'>[];
    cropAnalytics: Array<{
        crop: string;
        harvested: number;
        failed: number;
        completed: number;
        in_progress: number;
        success_rate: number | null;
    }>;
}

const statusClassName = (status: CropPrediction['crop_status']) => {
    if (status === 'harvested') {
        return 'bg-emerald-50 text-emerald-700 ring-emerald-100';
    }

    if (status === 'failed') {
        return 'bg-rose-50 text-rose-700 ring-rose-100';
    }

    if (status === 'ready_for_harvest') {
        return 'bg-amber-50 text-amber-700 ring-amber-100';
    }

    return 'bg-slate-100 text-slate-700 ring-slate-200';
};

const cropStatusLabel = (status: CropPrediction['crop_status']) => status === 'ready_for_harvest'
    ? 'Ready for Harvest'
    : status.charAt(0).toUpperCase() + status.slice(1);

const recommendationCount = (recommendations: CropPrediction['recommendations']): number => (
    Array.isArray(recommendations) ? recommendations.length : Object.keys(recommendations).length
);

export default function CropPredictionIndexPage({ cropPredictions, filters, farms, cropAnalytics }: CropPredictionIndexPageProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const [farmId, setFarmId] = useState(filters.farm_id?.toString() ?? '');

    const submitFilters: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        router.get('/crop-predictions', {
            search: search || undefined,
            status: status || undefined,
            farm_id: farmId || undefined,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const resetFilters = () => {
        setSearch('');
        setStatus('');
        setFarmId('');
        router.get('/crop-predictions', {}, { preserveScroll: true, replace: true });
    };

    const removePrediction = (prediction: CropPrediction) => {
        if (window.confirm(`Remove the ${prediction.best_crop} crop prediction? Linked fertilizer predictions will prevent deletion.`)) {
            router.delete(`/crop-predictions/${prediction.id}`, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout>
            <div className="mx-auto max-w-[1540px] space-y-6 px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9">
                <PageHeader
                    eyebrow="Crop intelligence"
                    title="Crop predictions"
                    description="Review AI-assisted crop recommendations alongside their source conditions and field context."
                    action={(
                        <Link href="/crop-predictions/create" className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800">
                            <Plus className="h-4 w-4" />
                            Create prediction
                        </Link>
                    )}
                />

                <FlashMessages />

                <section className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-sm">
                    <form onSubmit={submitFilters} className="grid gap-3 border-b border-slate-100 p-4 lg:grid-cols-[minmax(0,1fr)_12rem_14rem_auto_auto] lg:items-center sm:p-5">
                        <label className="relative min-w-0">
                            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={(event) => setSearch(event.target.value)} className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" placeholder="Search crop, model, farm, or sensor" />
                        </label>
                        <select value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" aria-label="Filter by crop lifecycle status">
                            <option value="">All crop statuses</option>
                            <option value="growing">Growing</option>
                            <option value="ready_for_harvest">Ready for Harvest</option>
                            <option value="harvested">Harvested</option>
                            <option value="failed">Failed</option>
                        </select>
                        <select value={farmId} onChange={(event) => setFarmId(event.target.value)} className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100" aria-label="Filter by farm">
                            <option value="">All farms</option>
                            {farms.map((farm) => <option key={farm.id} value={farm.id}>{farm.farm_name}</option>)}
                        </select>
                        <button type="submit" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100">Apply</button>
                        <button type="button" onClick={resetFilters} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Reset</button>
                    </form>

                    {cropPredictions.data.length === 0 ? (
                        <EmptyState icon={Sprout} title="No crop predictions found" description="Adjust the filters or create a crop recommendation from a field reading." />
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-[900px] w-full text-left">
                                <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                                    <tr>
                                        <th className="px-5 py-3.5">Recommendation</th>
                                        <th className="px-5 py-3.5">Field source</th>
                                        <th className="px-5 py-3.5">Confidence</th>
                                        <th className="px-5 py-3.5">Crop status</th>
                                        <th className="px-5 py-3.5">Created</th>
                                        <th className="px-5 py-3.5 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {cropPredictions.data.map((prediction) => (
                                        <tr key={prediction.id} className="transition hover:bg-slate-50/70">
                                            <td className="px-5 py-4">
                                                <div className="flex items-start gap-3">
                                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"><Sprout className="h-4 w-4" /></span>
                                                    <div className="min-w-0">
                                                        <p className="font-semibold text-slate-900">{prediction.best_crop}</p>
                                                        <p className="mt-0.5 text-sm text-slate-500">{recommendationCount(prediction.recommendations)} guidance item{recommendationCount(prediction.recommendations) === 1 ? '' : 's'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4">
                                                <p className="font-medium text-slate-800">{prediction.farm?.farm_name ?? 'No farm linked'}</p>
                                                <p className="mt-0.5 text-sm text-slate-500">{prediction.sensor_device?.sensor_code ?? (prediction.sensor_reading ? `Reading #${prediction.reading_id}` : 'No source linked')}</p>
                                            </td>
                                            <td className="px-5 py-4 text-sm font-semibold text-slate-800">{prediction.confidence_score === null ? '—' : formatNumber(prediction.confidence_score, 2)}</td>
                                            <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-bold ring-1 ring-inset ${statusClassName(prediction.crop_status)}`}>{cropStatusLabel(prediction.crop_status)}</span></td>
                                            <td className="px-5 py-4 text-sm text-slate-500">{formatDateTime(prediction.created_at)}</td>
                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-1.5">
                                                    <Link href={`/crop-predictions/${prediction.id}`} aria-label={`View ${prediction.best_crop} prediction`} className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-100"><Eye className="h-4 w-4" /></Link>
                                                    <Link href={`/crop-predictions/${prediction.id}/edit`} aria-label={`Edit ${prediction.best_crop} prediction`} className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"><Pencil className="h-4 w-4" /></Link>
                                                    <button type="button" onClick={() => removePrediction(prediction)} aria-label={`Remove ${prediction.best_crop} prediction`} className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"><Trash2 className="h-4 w-4" /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    <Pagination paginator={cropPredictions} />
                </section>

                <section className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-sm">
                    <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                        <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Outcome analytics</p>
                        <h2 className="mt-1 text-xl font-bold text-slate-950">Success rate by crop</h2>
                        <p className="mt-1 text-sm text-slate-500">Success rate includes only completed outcomes: harvested ÷ (harvested + failed).</p>
                    </div>
                    {cropAnalytics.length === 0 ? (
                        <p className="px-5 py-8 text-sm text-slate-500 sm:px-6">No crop outcomes have been recorded yet.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-[720px] w-full text-left">
                                <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                                    <tr><th className="px-5 py-3.5">Crop</th><th className="px-5 py-3.5">Success rate</th><th className="px-5 py-3.5">Harvested</th><th className="px-5 py-3.5">Failed</th><th className="px-5 py-3.5">In progress</th></tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {cropAnalytics.map((analytics) => (
                                        <tr key={analytics.crop}>
                                            <td className="px-5 py-4 font-semibold text-slate-900">{analytics.crop}</td>
                                            <td className="px-5 py-4 font-semibold text-emerald-800">{analytics.success_rate === null ? 'No completed crops' : `${analytics.success_rate}%`}</td>
                                            <td className="px-5 py-4 text-slate-700">{analytics.harvested}</td>
                                            <td className="px-5 py-4 text-slate-700">{analytics.failed}</td>
                                            <td className="px-5 py-4 text-slate-700">{analytics.in_progress}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </AdminLayout>
    );
}
