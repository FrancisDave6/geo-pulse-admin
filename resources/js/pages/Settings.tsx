import { Head, Link, usePage } from '@inertiajs/react';
import { BellRing, Gauge, Globe2, ShieldCheck, UserRound } from 'lucide-react';
import AdminLayout from '@/layouts/AdminLayout';
import type { Auth } from '@/types';

interface SettingsPageProps {
    auth: Auth;
}

export default function Settings() {
    const { props } = usePage<SettingsPageProps>();
    const user = props.auth.user;
    const cards = [
        {
            title: 'Notifications',
            text: 'Alerts are available in the Alert Center. Email, SMS, push delivery, and escalation rules are not configured in the current service layer.',
            icon: BellRing,
            tone: 'bg-sky-50 text-sky-700',
        },
        {
            title: 'System defaults',
            text: 'Language, theme, retention, weather-provider, and organization-wide display preferences need persisted configuration before they can be safely managed here.',
            icon: Globe2,
            tone: 'bg-slate-100 text-slate-700',
        },
    ];

    return (
        <AdminLayout>
            <Head title="Settings" />
            <div className="mx-auto max-w-5xl space-y-6 px-5 py-6 sm:px-7 lg:px-10 lg:py-9">
                <section>
                    <p className="text-xs font-bold tracking-[.16em] text-emerald-700 uppercase">
                        Administration workspace
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                        Settings
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                        Account context and supported system configuration. Soil
                        thresholds remain separate because they require an
                        approved basis.
                    </p>
                </section>
                <section className="grid gap-5 md:grid-cols-2">
                    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                            <UserRound className="h-5 w-5" />
                        </span>
                        <h2 className="mt-4 text-lg font-bold text-slate-950">
                            Admin account
                        </h2>
                        <dl className="mt-4 space-y-3 text-sm">
                            <div>
                                <dt className="text-slate-500">Name</dt>
                                <dd className="font-semibold text-slate-800">
                                    {user?.name ?? 'Not recorded'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-slate-500">Email</dt>
                                <dd className="font-semibold text-slate-800">
                                    {user?.email ?? 'Not recorded'}
                                </dd>
                            </div>
                            <div>
                                <dt className="text-slate-500">Role</dt>
                                <dd className="font-semibold text-slate-800 capitalize">
                                    {user?.role ?? 'Administrator'}
                                </dd>
                            </div>
                        </dl>
                        <p className="mt-5 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600">
                            Profile and password changes remain managed through
                            the authenticated account provider until a secure
                            profile-update flow is added.
                        </p>
                    </article>
                    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                            <Gauge className="h-5 w-5" />
                        </span>
                        <h2 className="mt-4 text-lg font-bold text-slate-950">
                            Validated thresholds
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                            Maintain existing, approved monitoring limits. Do
                            not invent crop or irrigation values in general
                            settings.
                        </p>
                        <Link
                            href="/threshold-settings"
                            className="mt-5 inline-flex rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
                        >
                            Open threshold settings
                        </Link>
                    </article>
                    {cards.map(({ title, text, icon: Icon, tone }) => (
                        <article
                            key={title}
                            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <span
                                className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tone}`}
                            >
                                <Icon className="h-5 w-5" />
                            </span>
                            <h2 className="mt-4 text-lg font-bold text-slate-950">
                                {title}
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-slate-600">
                                {text}
                            </p>
                        </article>
                    ))}
                </section>
                <p className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-700" /> This
                    page does not show simulated saved settings or fabricate
                    operational configurations.
                </p>
            </div>
        </AdminLayout>
    );
}
