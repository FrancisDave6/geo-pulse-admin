import { Link, router } from '@inertiajs/react';
import { Activity, ChevronDown, ChevronRight, MapPinned, Pencil, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import type { FormEventHandler } from 'react';
import EmptyState from '@/components/EmptyState';
import FlashMessages from '@/components/FlashMessages';
import PageHeader from '@/components/PageHeader';
import Pagination from '@/components/Pagination';
import AdminLayout from '@/layouts/AdminLayout';
import { formatNumber } from '@/lib/formatters';
import type { Paginated } from '@/types';

interface ZoneListItem {
    id: number;
    name: string;
    current_crop: string | null;
    soil_type: string | null;
    area: number | null;
    area_unit: string | null;
    sensor_devices_count: number;
}

interface FarmListItem {
    id: number;
    farm_name: string;
    municipality: string | null;
    province: string | null;
    zones_count: number;
    zones: ZoneListItem[];
}

interface FarmIndexPageProps {
    farms: Paginated<FarmListItem>;
    filters: { search: string | null };
}

export default function FarmIndexPage({ farms, filters }: FarmIndexPageProps) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [expandedFarms, setExpandedFarms] = useState<Set<number>>(
        () => new Set(farms.data[0] ? [farms.data[0].id] : []),
    );

    const toggleFarm = (farmId: number) => {
        setExpandedFarms((current) => {
            const next = new Set(current);
            if (next.has(farmId)) next.delete(farmId);
            else next.add(farmId);
            return next;
        });
    };

    const submitSearch: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        router.get(
            '/farms',
            { search: search || undefined },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    return (
        <AdminLayout>
            <div className="mx-auto max-w-[1540px] space-y-6 px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9">
                <PageHeader
                    eyebrow="Farm portfolio"
                    title="Farm management"
                    description="Browse farms first, then manage the field zones registered under each one."
                    action={(
                        <div className="flex flex-wrap gap-2">
                            <Link href="/farms/create" className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50">
                                <Plus className="h-4 w-4" />Register farm
                            </Link>
                            <Link href="/zones/create" className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800">
                                <Plus className="h-4 w-4" />Register zone
                            </Link>
                        </div>
                    )}
                />

                <FlashMessages />

                <section className="overflow-hidden rounded-[26px] border border-slate-200/80 bg-white shadow-sm">
                    <form onSubmit={submitSearch} className="flex gap-3 border-b border-slate-100 p-4 sm:p-5">
                        <label className="relative min-w-0 flex-1">
                            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                className="w-full rounded-xl border border-slate-200 py-2.5 pr-3.5 pl-10 text-sm transition outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                                placeholder="Search farms, zones, locations, or crops"
                            />
                        </label>
                        <button type="submit" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100">Apply</button>
                    </form>

                    {farms.data.length === 0 ? (
                        <EmptyState icon={MapPinned} title="No farms found" description="Register a farm or adjust your search to see its zones." />
                    ) : (
                        <div className="space-y-3 p-4 sm:p-5">
                            {farms.data.map((farm) => {
                                const expanded = expandedFarms.has(farm.id);
                                const zonesId = `farm-zones-${farm.id}`;

                                return (
                                    <section key={farm.id} aria-label={`${farm.farm_name} farm`} className={`overflow-hidden rounded-2xl border bg-white transition ${expanded ? 'border-emerald-200 shadow-sm' : 'border-slate-200'}`}>
                                        <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
                                            <button type="button" aria-expanded={expanded} aria-controls={zonesId} onClick={() => toggleFarm(farm.id)} className="flex min-w-0 flex-1 items-center gap-3 rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-emerald-500">
                                                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${expanded ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                                                    <MapPinned className="h-5 w-5" />
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <span className="block truncate text-base font-bold text-slate-950 sm:text-lg">{farm.farm_name}</span>
                                                    <span className="mt-0.5 block text-sm text-slate-600">
                                                        {[farm.municipality, farm.province].filter(Boolean).join(', ') || 'Farm location not recorded'}
                                                    </span>
                                                </span>
                                                <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 sm:inline-flex">
                                                    {farm.zones_count} {farm.zones_count === 1 ? 'zone' : 'zones'}
                                                </span>
                                                {expanded ? <ChevronDown className="h-5 w-5 shrink-0 text-slate-500" /> : <ChevronRight className="h-5 w-5 shrink-0 text-slate-500" />}
                                            </button>
                                            <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 sm:hidden">{farm.zones_count} {farm.zones_count === 1 ? 'zone' : 'zones'}</span>
                                                <Link href={`/farms/${farm.id}/edit`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800">
                                                    <Pencil className="h-3.5 w-3.5" />Edit farm
                                                </Link>
                                                <Link href={`/zones/create?farm_id=${farm.id}`} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-800">
                                                    <Plus className="h-3.5 w-3.5" />Add zone
                                                </Link>
                                            </div>
                                        </header>

                                        {expanded && (
                                            <div id={zonesId} className="border-t border-slate-100 bg-slate-50/60">
                                                <div className="flex items-center justify-between px-4 pt-4 sm:px-5">
                                                    <div>
                                                        <p className="text-xs font-bold tracking-[0.14em] text-slate-500 uppercase">Zones in this farm</p>
                                                        <p className="mt-1 text-xs text-slate-500">Crop, land details, and connected sensors</p>
                                                    </div>
                                                    <span className="text-xs font-medium text-slate-500">{farm.zones.length} listed</span>
                                                </div>
                                                {farm.zones.length === 0 ? (
                                                    <p className="px-5 py-6 text-sm text-slate-500">No zones have been registered for this farm yet.</p>
                                                ) : (
                                                    <div className="space-y-3 p-4 sm:p-5">
                                                        {farm.zones.map((zone) => (
                                                            <article key={zone.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-md">
                                                                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5 sm:px-5">
                                                                    <div className="flex min-w-0 items-center gap-3">
                                                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-800"><MapPinned className="h-4 w-4" /></span>
                                                                        <div className="min-w-0">
                                                                            <h3 className="break-words text-sm font-bold text-slate-900 sm:text-base">{zone.name}</h3>
                                                                            <p className="mt-0.5 text-xs text-slate-500">Zone ID {zone.id}</p>
                                                                        </div>
                                                                    </div>
                                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                                                                        <Activity className="h-3.5 w-3.5 text-emerald-700" />
                                                                        {zone.sensor_devices_count} {zone.sensor_devices_count === 1 ? 'sensor' : 'sensors'}
                                                                    </span>
                                                                </div>
                                                                <dl className="grid grid-cols-2 divide-x divide-y divide-slate-100 sm:grid-cols-4 sm:divide-y-0">
                                                                    <div className="min-w-0 px-4 py-3.5 sm:px-5">
                                                                        <dt className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Current crop</dt>
                                                                        <dd className="mt-1.5 break-words text-sm font-semibold text-slate-900">{zone.current_crop ?? 'Not set'}</dd>
                                                                    </div>
                                                                    <div className="min-w-0 px-4 py-3.5 sm:px-5">
                                                                        <dt className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Soil type</dt>
                                                                        <dd className="mt-1.5 break-words text-sm font-semibold text-slate-900">{zone.soil_type ?? 'Not set'}</dd>
                                                                    </div>
                                                                    <div className="min-w-0 px-4 py-3.5 sm:px-5">
                                                                        <dt className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Area</dt>
                                                                        <dd className="mt-1.5 break-words text-sm font-semibold text-slate-900">{zone.area === null ? 'Not set' : `${formatNumber(zone.area, 2)} ${zone.area_unit ?? ''}`}</dd>
                                                                    </div>
                                                                    <div className="min-w-0 px-4 py-3.5 sm:px-5">
                                                                        <dt className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Sensors</dt>
                                                                        <dd className="mt-1.5 text-sm font-semibold text-slate-900">{zone.sensor_devices_count} connected</dd>
                                                                    </div>
                                                                </dl>
                                                                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-5">
                                                                    <Link href={`/gis-map-view?zone_id=${zone.id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"><MapPinned className="h-3.5 w-3.5" />View map</Link>
                                                                    <Link href={`/sensor-readings?zone_id=${zone.id}`} className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50"><Activity className="h-3.5 w-3.5" />Readings</Link>
                                                                    <Link href={`/zones/${zone.id}/edit`} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-800 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-900"><Pencil className="h-3.5 w-3.5" />Edit zone</Link>
                                                                </div>
                                                            </article>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </section>
                                );
                            })}
                        </div>
                    )}

                    <div className="border-t border-slate-100 p-4 sm:p-5">
                        <Pagination paginator={farms} />
                    </div>
                </section>
            </div>
        </AdminLayout>
    );
}
