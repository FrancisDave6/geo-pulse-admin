import { router, useForm } from '@inertiajs/react';
import { Plus, Search, Trash2, UsersRound } from 'lucide-react';
import type { FormEventHandler } from 'react';
import { useState } from 'react';
import EmptyState from '@/components/EmptyState';
import FlashMessages from '@/components/FlashMessages';
import Pagination from '@/components/Pagination';
import AdminLayout from '@/layouts/AdminLayout';
import type { Paginated } from '@/types';

type Farmer = {
    id: string;
    full_name: string;
    email: string | null;
    phone: string | null;
    municipality: string | null;
    province: string | null;
    primary_crop: string | null;
    status: string;
    farms_count: number;
};
interface Props {
    farmers: Paginated<Farmer>;
    filters: { search: string };
}

export default function FarmerIndex({ farmers, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    const [showForm, setShowForm] = useState(false);
    const form = useForm({
        full_name: '',
        email: '',
        phone: '',
        municipality: '',
        province: '',
        primary_crop: '',
        status: 'active',
        farm: {
            farm_name: '',
            description: '',
            address: '',
            barangay: '',
            municipality: '',
            province: '',
            latitude: '',
            longitude: '',
            farm_size: '',
            farm_size_unit: 'hectare',
            soil_type: '',
            current_crop: '',
            irrigation_type: '',
        },
    });
    const submit: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        form.post('/farmers', {
            onSuccess: () => {
                form.reset();
                setShowForm(false);
            },
        });
    };
    const runSearch: FormEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        router.get(
            '/farmers',
            { search: search || undefined },
            { preserveState: true, replace: true },
        );
    };

    return (
        <AdminLayout>
            <div className="mx-auto max-w-[1540px] space-y-6 px-5 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9">
                <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-xs font-bold tracking-[0.18em] text-emerald-700 uppercase">
                            Grower network
                        </p>
                        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                            Farmer management
                        </h1>
                        <p className="mt-3 text-sm text-slate-600">
                            Register and manage farmer profiles. Farms are
                            registered separately in Farm Management.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowForm((open) => !open)}
                        className="inline-flex w-fit items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                    >
                        <Plus className="h-4 w-4" />
                        Register farmer
                    </button>
                </header>
                <FlashMessages />
                {showForm && (
                    <form
                        onSubmit={submit}
                        className="grid gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {Object.keys(form.errors).length > 0 && (
                            <p className="col-span-full rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800">
                                Please complete the required information and
                                correct the highlighted values.
                            </p>
                        )}
                        <input
                            required
                            value={form.data.full_name}
                            onChange={(e) =>
                                form.setData('full_name', e.target.value)
                            }
                            placeholder="Full name *"
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                        />
                        <input
                            value={form.data.email}
                            onChange={(e) =>
                                form.setData('email', e.target.value)
                            }
                            placeholder="Email"
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                        />
                        <input
                            value={form.data.phone}
                            onChange={(e) =>
                                form.setData('phone', e.target.value)
                            }
                            placeholder="Phone"
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                        />
                        <input
                            value={form.data.municipality}
                            onChange={(e) =>
                                form.setData('municipality', e.target.value)
                            }
                            placeholder="Municipality"
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                        />
                        <input
                            value={form.data.province}
                            onChange={(e) =>
                                form.setData('province', e.target.value)
                            }
                            placeholder="Province"
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                        />
                        <input
                            value={form.data.primary_crop}
                            onChange={(e) =>
                                form.setData('primary_crop', e.target.value)
                            }
                            placeholder="Primary crop"
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                        />
                        <select
                            value={form.data.status}
                            onChange={(e) =>
                                form.setData('status', e.target.value)
                            }
                            className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                        >
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="inactive">Inactive</option>
                        </select>
                        {false && (
                            <>
                                <p className="col-span-full mt-3 border-t border-emerald-100 pt-5 text-sm font-bold text-emerald-800">
                                    Farm land details
                                </p>
                                <input
                                    value={form.data.farm.farm_name}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            farm_name: e.target.value,
                                        })
                                    }
                                    required
                                    placeholder="Farm name *"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <input
                                    type="number"
                                    step="any"
                                    value={form.data.farm.latitude}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            latitude: e.target.value,
                                        })
                                    }
                                    required
                                    placeholder="Latitude *"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <select
                                    value={form.data.farm.farm_size_unit}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            farm_size_unit: e.target.value,
                                        })
                                    }
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                >
                                    <option value="hectare">Hectare</option>
                                    <option value="acre">Acre</option>
                                    <option value="square_meter">
                                        Square meter
                                    </option>
                                </select>
                                <textarea
                                    value={form.data.farm.description}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            description: e.target.value,
                                        })
                                    }
                                    placeholder="Farm description"
                                    rows={3}
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm sm:col-span-2"
                                />
                                <input
                                    value={form.data.farm.current_crop}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            current_crop: e.target.value,
                                        })
                                    }
                                    placeholder="Current crop"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <select
                                    value={form.data.farm.soil_type}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            soil_type: e.target.value,
                                        })
                                    }
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                >
                                    <option value="">Soil type</option>
                                    <option value="Sandy">Sandy</option>
                                    <option value="Sandy Loam">Sandy Loam</option>
                                    <option value="Loam">Loam</option>
                                    <option value="Clay Loam">Clay Loam</option>
                                    <option value="Clay">Clay</option>
                                    <option value="Silty Loam">Silty Loam</option>
                                    <option value="Silt">Silt</option>
                                    <option value="Peaty">Peaty</option>
                                    <option value="Unknown">Unknown</option>
                                </select>
                                <input
                                    value={form.data.farm.irrigation_type}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            irrigation_type: e.target.value,
                                        })
                                    }
                                    placeholder="Irrigation type"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <input
                                    value={form.data.farm.address}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            address: e.target.value,
                                        })
                                    }
                                    placeholder="Farm address"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <input
                                    value={form.data.farm.barangay}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            barangay: e.target.value,
                                        })
                                    }
                                    placeholder="Barangay"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <input
                                    value={form.data.farm.municipality}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            municipality: e.target.value,
                                        })
                                    }
                                    placeholder="Farm municipality"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <input
                                    value={form.data.farm.province}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            province: e.target.value,
                                        })
                                    }
                                    placeholder="Farm province"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <input
                                    type="number"
                                    step="any"
                                    value={form.data.farm.longitude}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            longitude: e.target.value,
                                        })
                                    }
                                    required
                                    placeholder="Longitude *"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                                <input
                                    type="number"
                                    step="0.01"
                                    value={form.data.farm.farm_size}
                                    onChange={(e) =>
                                        form.setData('farm', {
                                            ...form.data.farm,
                                            farm_size: e.target.value,
                                        })
                                    }
                                    placeholder="Field size (optional)"
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm"
                                />
                            </>
                        )}
                        <button
                            disabled={form.processing}
                            className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
                        >
                            Register farmer
                        </button>
                    </form>
                )}
                <section className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">
                    <form
                        onSubmit={runSearch}
                        className="flex gap-3 border-b border-slate-100 p-4"
                    >
                        <label className="relative min-w-0 flex-1">
                            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search farmers or locations"
                                className="w-full rounded-xl border border-slate-200 py-2.5 pr-3 pl-10 text-sm"
                            />
                        </label>
                        <button className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 text-sm font-semibold text-emerald-800">
                            Search
                        </button>
                    </form>
                    {farmers.data.length === 0 ? (
                        <EmptyState
                            icon={UsersRound}
                            title="No farmers yet"
                            description="Add the first farmer profile to begin assigning farm ownership."
                        />
                    ) : (
                        <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3">
                            {farmers.data.map((farmer) => (
                                <article
                                    key={farmer.id}
                                    className="rounded-2xl border border-slate-200 p-4"
                                >
                                    <div className="flex items-start justify-between">
                                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                                            <UsersRound className="h-5 w-5" />
                                        </span>
                                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                                            {farmer.status}
                                        </span>
                                    </div>
                                    <h2 className="mt-4 font-bold text-slate-900">
                                        {farmer.full_name}
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        {[farmer.municipality, farmer.province]
                                            .filter(Boolean)
                                            .join(', ') ||
                                            'Location not recorded'}
                                    </p>
                                    <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-sm">
                                        <div>
                                            <dt className="text-slate-500">
                                                Primary crop
                                            </dt>
                                            <dd className="font-semibold">
                                                {farmer.primary_crop ?? '—'}
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-slate-500">
                                                Farms
                                            </dt>
                                            <dd className="font-semibold">
                                                {farmer.farms_count}
                                            </dd>
                                        </div>
                                    </dl>
                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-sm font-semibold text-emerald-700">
                                            {farmer.farms_count} assigned farm
                                            {farmer.farms_count === 1
                                                ? ''
                                                : 's'}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                window.confirm(
                                                    `Remove ${farmer.full_name}?`,
                                                ) &&
                                                router.delete(
                                                    `/farmers/${farmer.id}`,
                                                )
                                            }
                                            className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-700"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                    <Pagination paginator={farmers} />
                </section>
            </div>
        </AdminLayout>
    );
}
