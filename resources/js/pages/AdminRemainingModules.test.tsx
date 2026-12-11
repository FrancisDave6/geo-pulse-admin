import { fireEvent, render, screen } from '@testing-library/react';
import { router, useForm, usePage } from '@inertiajs/react';
import LoginPage from './Auth/Login';
import Dashboard from './Dashboard';
import FarmerIndex from './Farmers/Index';
import GisIndex from './Gis/Index';
import LiveMonitoring from './LiveMonitoring';
import Recommendations from './Recommendations/Index';
import Settings from './Settings';
import CreateZone from './Zones/Create';

jest.mock('@/components/dashboard/DashboardHeader', () => ({
    __esModule: true,
    default: () => <div>Dashboard header module</div>,
}));
jest.mock('@/components/dashboard/DashboardSummaryCards', () => ({
    __esModule: true,
    default: () => <div>Summary cards module</div>,
}));
jest.mock('@/components/dashboard/CropSuccessChart', () => ({
    __esModule: true,
    default: () => <div>Crop success module</div>,
}));
jest.mock('@/components/dashboard/SoilHealthAnalytics', () => ({
    __esModule: true,
    default: () => <div>Soil health module</div>,
}));
jest.mock('@/components/dashboard/SoilConditionTrends', () => ({
    __esModule: true,
    default: () => <div>Soil trends module</div>,
}));
jest.mock('@/components/dashboard/CropRecommendationAnalytics', () => ({
    __esModule: true,
    default: () => <div>Crop recommendations module</div>,
}));
jest.mock('@/components/dashboard/LatestSensorReadings', () => ({
    __esModule: true,
    default: () => <div>Latest readings module</div>,
}));
jest.mock('@/components/dashboard/AnnouncementsFeed', () => ({
    __esModule: true,
    default: () => <div>Announcements feed module</div>,
}));
jest.mock('@/components/map/FarmMap', () => ({
    __esModule: true,
    default: () => <div>GIS map canvas</div>,
}));
jest.mock('@/components/map/MapLegend', () => ({
    __esModule: true,
    default: () => <div>Map legend</div>,
}));
jest.mock('@/components/map/ZoneDetailsPanel', () => ({
    __esModule: true,
    default: () => <aside>Zone details panel</aside>,
}));
jest.mock('@/components/map/LocationPicker', () => ({
    __esModule: true,
    default: () => <div>Zone boundary editor</div>,
}));
jest.mock('@/components/forms/ResourceFormShell', () => ({
    __esModule: true,
    inputClassName: 'mock-form-input',
    default: ({ title, children, onSubmit, submitLabel }: any) => (
        <form onSubmit={onSubmit}>
            <h1>{title}</h1>
            {children}
            <button type="submit">{submitLabel}</button>
        </form>
    ),
}));
jest.mock('@/routes/zones', () => ({
    __esModule: true,
    default: { store: { url: () => '/zones' } },
}));

const paginated = (data: unknown[] = []) => ({
    data,
    links: [],
    meta: {
        current_page: 1,
        from: null,
        last_page: 1,
        links: [],
        path: '/',
        per_page: 12,
        to: null,
        total: data.length,
    },
});

describe('Authentication module', () => {
    it('renders the sign-in form and toggles password visibility', () => {
        render(<LoginPage />);

        expect(
            screen.getByRole('heading', { name: 'Welcome back' }),
        ).toBeInTheDocument();
        expect(screen.getByLabelText('Password')).toHaveAttribute(
            'type',
            'password',
        );
        fireEvent.click(screen.getByRole('button', { name: 'Show password' }));
        expect(screen.getByLabelText('Password')).toHaveAttribute(
            'type',
            'text',
        );
        fireEvent.submit(
            screen
                .getByRole('button', { name: /sign in to admin panel/i })
                .closest('form')!,
        );

        expect(
            screen.getByRole('button', { name: /sign in to admin panel/i }),
        ).toBeEnabled();
    });

    it('keeps the sign-in action available when credentials are entered', () => {
        render(<LoginPage />);
        fireEvent.change(
            screen.getByPlaceholderText('you@example.com or admin'),
            {
                target: { value: 'admin@example.com' },
            },
        );
        fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
            target: { value: 'secret' },
        });

        expect(
            screen.getByRole('button', { name: /sign in to admin panel/i }),
        ).toBeEnabled();
        expect(
            screen.getByRole('button', { name: /sign in to admin panel/i }),
        ).toBeEnabled();
    });

    it('posts entered credentials to the sign-in endpoint', () => {
        render(<LoginPage />);
        const formState = (useForm as jest.Mock).mock.results.at(-1)?.value;

        fireEvent.submit(
            screen
                .getByRole('button', { name: /sign in to admin panel/i })
                .closest('form')!,
        );

        expect(formState.post).toHaveBeenCalledWith(
            '/login',
            expect.objectContaining({ onFinish: expect.any(Function) }),
        );
    });
});

describe('Dashboard module', () => {
    it('renders each dashboard section', () => {
        const props = {
            summary: {
                sensors: {
                    healthy: 1,
                    warning: 0,
                    critical: 0,
                    offline: 0,
                    total: 1,
                },
                crop_success: {
                    harvested: 1,
                    failed: 0,
                    in_progress: 1,
                    rate: 100,
                },
            },
            latestReadings: [],
            latestValidReading: null,
            latestAlerts: [],
            announcements: [],
            charts: {
                soilTrend: [],
                lastDaySoilReadings: [],
                averages: {},
                cropSuccess: [],
                cropRecommendations: [],
            },
        };
        render(<Dashboard {...(props as any)} />);

        for (const section of [
            'Dashboard header module',
            'Summary cards module',
            'Crop success module',
            'Soil health module',
            'Soil trends module',
            'Crop recommendations module',
            'Latest readings module',
            'Announcements feed module',
        ]) {
            expect(screen.getByText(section)).toBeInTheDocument();
        }
        expect(screen.getByText('Dashboard header module')).toBeVisible();
    });
});

describe('GIS map module', () => {
    it('shows the empty map state and crop filter', () => {
        render(
            <GisIndex
                zones={[]}
                farms={[]}
                farmOptions={[]}
                cropOptions={[]}
                invalidZones={[]}
                summary={{ totalZones: 0, renderableZones: 0, invalidZones: 0 }}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Field map and zone health' }),
        ).toBeInTheDocument();
        expect(screen.getByText(/No mapped fields yet/i)).toBeInTheDocument();
        expect(screen.getByLabelText('Crop')).toBeInTheDocument();
        expect(screen.getByText('GIS map canvas')).toBeInTheDocument();
    });

    it('passes populated zones and farm options into the map and filter UI', () => {
        const square = {
            type: 'Polygon' as const,
            coordinates: [
                [
                    [121.1, 14.2],
                    [121.11, 14.2],
                    [121.11, 14.21],
                    [121.1, 14.21],
                    [121.1, 14.2],
                ],
            ],
        };
        render(
            <GisIndex
                zones={
                    [
                        {
                            id: 8,
                            name: 'Zone A',
                            description: null,
                            soilType: 'Loam',
                            currentCrop: 'Corn',
                            cropStatus: 'growing',
                            area: 2,
                            areaUnit: 'ha',
                            status: 'Healthy',
                            geometry: square,
                            center: { latitude: 14.205, longitude: 121.105 },
                            sensorCount: 1,
                            deployedSensorCount: 1,
                            lastUpdatedAt: null,
                            farm: {
                                id: 2,
                                name: 'North Farm',
                                farmerName: null,
                                location: 'Calamba',
                                address: null,
                            },
                            sensors: [],
                        },
                    ] as any
                }
                farms={[{ id: 2, name: 'North Farm', geometry: square }] as any}
                farmOptions={[{ id: 2, name: 'North Farm' } as any]}
                cropOptions={['Corn']}
                invalidZones={[]}
                summary={{ totalZones: 1, renderableZones: 1, invalidZones: 0 }}
            />,
        );
        expect(screen.getByText('GIS map canvas')).toBeInTheDocument();
        expect(screen.getByLabelText('Crop')).toBeInTheDocument();
    });
});

describe('Live monitoring module', () => {
    beforeEach(() => jest.clearAllMocks());

    it('shows empty monitoring state and submits zone conditions', () => {
        render(
            <LiveMonitoring
                monitoredZones={{ ...paginated(), total: 0 } as any}
                filters={{ search: '', status: '', zone_id: null }}
                zones={[{ id: 4, name: 'Zone A' }]}
                refreshedAt="2026-11-11T10:00:00Z"
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Live sensor readings' }),
        ).toBeInTheDocument();
        expect(
            screen.getByText(/No zones match this view/i),
        ).toBeInTheDocument();
        fireEvent.change(screen.getByLabelText('Filter by zone'), {
            target: { value: '4' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
        expect(router.get).toHaveBeenCalledWith(
            '/live-monitoring',
            expect.objectContaining({ zone_id: '4' }),
            expect.any(Object),
        );
    });

    it.each(['online', 'offline'])(
        'LIVE-004: submits sensor condition %s',
        (status) => {
            render(
                <LiveMonitoring
                    monitoredZones={{ ...paginated(), total: 0 } as any}
                    filters={{ search: '', status: '', zone_id: null }}
                    zones={[]}
                    refreshedAt="2026-11-11T10:00:00Z"
                />,
            );
            fireEvent.change(
                screen.getByLabelText('Filter by sensor condition'),
                { target: { value: status } },
            );
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/live-monitoring',
                expect.objectContaining({ status }),
                expect.any(Object),
            );
        },
    );
});

describe('Recommendations module', () => {
    it('shows the empty state for the selected crop tab', () => {
        render(
            <Recommendations
                tab="crop"
                cropPredictions={paginated() as any}
                fertilizerPredictions={paginated() as any}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Recommendations' }),
        ).toBeInTheDocument();
        expect(
            screen.getByText('No generated recommendations'),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('link', { name: 'Fertilizer recommendations' }),
        ).toHaveAttribute('href', '/recommendations?tab=fertilizer');
    });

    it('switches to fertilizer recommendations through the tab link', () => {
        render(
            <Recommendations
                tab="crop"
                cropPredictions={paginated() as any}
                fertilizerPredictions={paginated() as any}
            />,
        );
        expect(
            screen.getByRole('link', { name: 'Fertilizer recommendations' }),
        ).toHaveAttribute('href', '/recommendations?tab=fertilizer');
        expect(
            screen.getByRole('link', { name: 'Crop recommendations' }),
        ).toHaveAttribute('href', '/recommendations?tab=crop');
    });

    it('REC-002: displays a generated crop recommendation', () => {
        render(
            <Recommendations
                tab="crop"
                cropPredictions={
                    paginated([
                        {
                            id: 31,
                            best_crop: 'Rice',
                            confidence_score: 0.91,
                            model_name: 'CropModel',
                            model_version: '2',
                            created_at: '2026-11-10T10:00:00Z',
                            farm: { farm_name: 'North Farm' },
                        },
                    ]) as any
                }
                fertilizerPredictions={paginated() as any}
            />,
        );
        expect(screen.getByText('Rice')).toBeInTheDocument();
        expect(screen.getByText('North Farm')).toBeInTheDocument();
    });

    it('REC-006: displays generated fertilizer guidance', () => {
        render(
            <Recommendations
                tab="fertilizer"
                cropPredictions={paginated() as any}
                fertilizerPredictions={
                    paginated([
                        {
                            id: 32,
                            best_fertilizer: 'Compost',
                            best_crop: 'Corn',
                            confidence_score: 0.84,
                            model_name: 'FertilizerModel',
                            model_version: '1',
                            created_at: '2026-11-10T10:00:00Z',
                            farm: { farm_name: 'South Farm' },
                        },
                    ]) as any
                }
            />,
        );
        expect(screen.getByText('Compost')).toBeInTheDocument();
        expect(screen.getByText('South Farm')).toBeInTheDocument();
    });
});

describe('Farmer management module', () => {
    beforeEach(() => jest.clearAllMocks());

    it('shows an empty farmer state and filters by search', () => {
        render(
            <FarmerIndex
                farmers={paginated() as any}
                filters={{ search: '' }}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Farmer management' }),
        ).toBeInTheDocument();
        expect(screen.getByText('No farmers yet')).toBeInTheDocument();
        fireEvent.change(
            screen.getByPlaceholderText('Search farmers or locations'),
            { target: { value: 'Santos' } },
        );
        fireEvent.click(screen.getByRole('button', { name: 'Search' }));
        expect(router.get).toHaveBeenCalledWith(
            '/farmers',
            { search: 'Santos' },
            expect.any(Object),
        );
    });

    it('renders a farmer record and its farm details', () => {
        render(
            <FarmerIndex
                farmers={
                    paginated([
                        {
                            id: 11,
                            full_name: 'Maria Santos',
                            email: 'maria@example.com',
                            phone: '09170000000',
                            municipality: 'Calamba',
                            province: 'Laguna',
                            farms_count: 1,
                            farms: [
                                {
                                    id: 7,
                                    farm_name: 'North Farm',
                                    municipality: 'Calamba',
                                    province: 'Laguna',
                                    latitude: 14.2,
                                    longitude: 121.1,
                                    zones_count: 1,
                                },
                            ],
                            status: 'active',
                            primary_crop: 'Corn',
                        },
                    ]) as any
                }
                filters={{ search: '' }}
            />,
        );
        expect(screen.getByText('Maria Santos')).toBeInTheDocument();
        expect(screen.getByText('Primary crop')).toBeInTheDocument();
        expect(screen.getByText('Corn')).toBeInTheDocument();
    });
});

describe('Zone registration module', () => {
    it('shows farm choices and the boundary editor', () => {
        render(
            <CreateZone
                farms={[
                    {
                        id: 1,
                        farm_name: 'North Farm',
                        latitude: 14.2,
                        longitude: 121.1,
                        current_crop: 'Corn',
                        soil_type: 'Loam',
                    },
                ]}
                selectedFarmId={1}
                existingZones={[]}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Register a field zone' }),
        ).toBeInTheDocument();
        expect(screen.getByRole('combobox', { name: /Farm/ })).toHaveValue('1');
        expect(screen.getByText('Zone boundary editor')).toBeInTheDocument();
    });

    it('submits the registration form through the Inertia form helper', () => {
        render(
            <CreateZone
                farms={[
                    {
                        id: 1,
                        farm_name: 'North Farm',
                        latitude: 14.2,
                        longitude: 121.1,
                        current_crop: 'Corn',
                        soil_type: 'Loam',
                    },
                ]}
                selectedFarmId={1}
                existingZones={[]}
            />,
        );
        const formState = (useForm as jest.Mock).mock.results.at(-1)?.value;
        fireEvent.submit(
            screen
                .getByRole('button', { name: /register zone/i })
                .closest('form')!,
        );
        expect(formState.post).toHaveBeenCalledWith('/zones');
    });
});

describe('Settings module', () => {
    it('shows account information and the threshold settings link', () => {
        render(<Settings />);

        expect(
            screen.getByRole('heading', { name: 'Settings' }),
        ).toBeInTheDocument();
        expect(screen.getByText('Admin User')).toBeInTheDocument();
        expect(
            screen.getByRole('link', { name: 'Open threshold settings' }),
        ).toHaveAttribute('href', '/threshold-settings');
        expect(
            screen.getByRole('link', { name: 'Open threshold settings' }),
        ).toBeVisible();
    });

    it('SET-004: displays safe fallbacks when account fields are unavailable', () => {
        (usePage as jest.Mock).mockReturnValue({
            props: { auth: { user: null } },
        });
        render(<Settings />);
        expect(screen.getAllByText('Not recorded')).toHaveLength(2);
        expect(screen.getByText('Administrator')).toBeInTheDocument();
    });
});
