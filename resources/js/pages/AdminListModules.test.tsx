import { fireEvent, render, screen } from '@testing-library/react';
import { router } from '@inertiajs/react';
import AnnouncementIndexPage from './Announcements/Index';
import FertilizerPredictionIndexPage from './FertilizerPredictions/Index';
import ReportIndexPage from './Reports/Index';
import SensorReadingIndexPage from './SensorReadings/Index';
import ThresholdSettingIndexPage from './ThresholdSettings/Index';

jest.mock('@/routes/announcements', () => ({
    __esModule: true,
    default: {
        index: { url: () => '/announcements' },
        create: { url: () => '/announcements/create' },
        show: { url: (item: any) => `/announcements/${item.id}` },
        edit: { url: (item: any) => `/announcements/${item.id}/edit` },
        destroy: { url: (item: any) => `/announcements/${item.id}` },
    },
}));
jest.mock('@/routes/reports', () => ({
    __esModule: true,
    default: {
        index: { url: () => '/reports' },
        create: { url: () => '/reports/create' },
        show: { url: (item: any) => `/reports/${item.id}` },
        edit: { url: (item: any) => `/reports/${item.id}/edit` },
        destroy: { url: (item: any) => `/reports/${item.id}` },
    },
}));
jest.mock('@/routes/threshold-settings', () => ({
    __esModule: true,
    default: {
        index: { url: () => '/threshold-settings' },
        create: { url: () => '/threshold-settings/create' },
        show: { url: (setting: any) => `/threshold-settings/${setting.id}` },
        edit: {
            url: (setting: any) => `/threshold-settings/${setting.id}/edit`,
        },
        destroy: { url: (setting: any) => `/threshold-settings/${setting.id}` },
    },
}));
jest.mock('@/routes/sensor-readings', () => ({
    __esModule: true,
    default: {
        index: { url: () => '/sensor-readings' },
        create: { url: () => '/sensor-readings/create' },
        show: { url: (reading: any) => `/sensor-readings/${reading.id}` },
        destroy: { url: (reading: any) => `/sensor-readings/${reading.id}` },
        export: {
            url: (reading: any) => `/sensor-readings/${reading.id}/export`,
        },
    },
}));

const page = (data: unknown[] = []) => ({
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

describe('Announcements module', () => {
    beforeEach(() => jest.clearAllMocks());

    it('renders its empty state and submits publishing filters', () => {
        render(
            <AnnouncementIndexPage
                announcements={page() as any}
                filters={{ search: null, status: null, priority: null }}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Announcements' }),
        ).toBeInTheDocument();
        expect(screen.getByText(/No announcements found/i)).toBeInTheDocument();
        fireEvent.change(
            screen.getByPlaceholderText('Search titles and messages'),
            { target: { value: 'irrigation' } },
        );
        fireEvent.change(screen.getByLabelText('Filter by publishing status'), {
            target: { value: 'published' },
        });
        fireEvent.change(screen.getByLabelText('Filter by priority'), {
            target: { value: 'high' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

        expect(router.get).toHaveBeenCalledWith(
            '/announcements',
            {
                search: 'irrigation',
                status: 'published',
                priority: 'high',
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it('clears announcement filters', () => {
        render(
            <AnnouncementIndexPage
                announcements={page() as any}
                filters={{
                    search: 'irrigation',
                    status: 'published',
                    priority: 'high',
                }}
            />,
        );
        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

        expect(router.get).toHaveBeenCalledWith(
            '/announcements',
            {},
            { preserveScroll: true, replace: true },
        );
    });

    it('renders a published announcement row and links to create', () => {
        render(
            <AnnouncementIndexPage
                announcements={
                    page([
                        {
                            id: 5,
                            title: 'Irrigation update',
                            message: 'Check water levels',
                            status: 'published',
                            priority: 'high',
                            audience: 'all_farmers',
                            published_at: '2026-11-10T10:00:00Z',
                            expires_at: null,
                            created_at: '2026-11-10T10:00:00Z',
                        },
                    ]) as any
                }
                filters={{ search: null, status: null, priority: null }}
            />,
        );
        expect(screen.getByText('Irrigation update')).toBeInTheDocument();
        expect(screen.getByText('published')).toBeInTheDocument();
        expect(
            screen.getByRole('link', { name: /New announcement/i }),
        ).toHaveAttribute('href', '/announcements/create');
    });

    it.each(['draft', 'scheduled', 'published', 'archived'])(
        'ANN-005: submits publishing state %s',
        (status) => {
            render(
                <AnnouncementIndexPage
                    announcements={page() as any}
                    filters={{ search: null, status: null, priority: null }}
                />,
            );
            fireEvent.change(
                screen.getByLabelText('Filter by publishing status'),
                { target: { value: status } },
            );
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/announcements',
                { search: undefined, status, priority: undefined },
                expect.any(Object),
            );
        },
    );

    it.each(['low', 'normal', 'high', 'critical'])(
        'ANN-006: submits announcement priority %s',
        (priority) => {
            render(
                <AnnouncementIndexPage
                    announcements={page() as any}
                    filters={{ search: null, status: null, priority: null }}
                />,
            );
            fireEvent.change(screen.getByLabelText('Filter by priority'), {
                target: { value: priority },
            });
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/announcements',
                { search: undefined, status: undefined, priority },
                expect.any(Object),
            );
        },
    );
});

describe('Reports module', () => {
    beforeEach(() => jest.clearAllMocks());

    it('renders its empty state and submits report filters', () => {
        render(
            <ReportIndexPage
                reports={page() as any}
                filters={{ search: null, report_type: null }}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Reports' }),
        ).toBeInTheDocument();
        expect(screen.getByText('No reports found')).toBeInTheDocument();
        fireEvent.change(
            screen.getByPlaceholderText(
                'Search titles, descriptions, or file names',
            ),
            { target: { value: 'monthly' } },
        );
        fireEvent.change(screen.getByLabelText('Filter by report type'), {
            target: { value: 'farm_summary' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

        expect(router.get).toHaveBeenCalledWith(
            '/reports',
            {
                search: 'monthly',
                report_type: 'farm_summary',
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it('renders an archived report and its create link', () => {
        render(
            <ReportIndexPage
                reports={
                    page([
                        {
                            id: 9,
                            title: 'Monthly farm summary',
                            report_type: 'farm_summary',
                            description: 'November activity',
                            file_name: 'november.pdf',
                            file_path: '/reports/november.pdf',
                            file_size: 1200,
                            generated_at: '2026-11-10T10:00:00Z',
                            created_at: '2026-11-10T10:00:00Z',
                        },
                    ]) as any
                }
                filters={{ search: null, report_type: null }}
            />,
        );
        expect(screen.getByText('Monthly farm summary')).toBeInTheDocument();
        expect(
            screen.getByRole('link', { name: 'Add report' }),
        ).toHaveAttribute('href', '/reports/create');
    });

    it.each([
        'farm_summary',
        'sensor_summary',
        'crop_prediction',
        'soil_health',
    ])('REP-003: filters reports by %s type', (reportType) => {
        render(
            <ReportIndexPage
                reports={page() as any}
                filters={{ search: null, report_type: null }}
            />,
        );
        fireEvent.change(screen.getByLabelText('Filter by report type'), {
            target: { value: reportType },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
        expect(router.get).toHaveBeenCalledWith(
            '/reports',
            { search: undefined, report_type: reportType },
            expect.any(Object),
        );
    });
});

describe('Fertilizer predictions module', () => {
    beforeEach(() => jest.clearAllMocks());

    it('renders the empty state and submits farm/status filters', () => {
        render(
            <FertilizerPredictionIndexPage
                fertilizerPredictions={page() as any}
                filters={{ search: null, status: null, farm_id: null }}
                farms={[{ id: 3, farm_name: 'North Farm' }]}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Fertilizer predictions' }),
        ).toBeInTheDocument();
        expect(
            screen.getByText('No fertilizer predictions found'),
        ).toBeInTheDocument();
        fireEvent.change(
            screen.getByPlaceholderText(
                'Search fertilizer, crop, farm, or sensor',
            ),
            { target: { value: 'nitrogen' } },
        );
        fireEvent.change(screen.getByLabelText('Filter by status'), {
            target: { value: 'review' },
        });
        fireEvent.change(screen.getByLabelText('Filter by farm'), {
            target: { value: '3' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

        expect(router.get).toHaveBeenCalledWith(
            '/fertilizer-predictions',
            {
                search: 'nitrogen',
                status: 'review',
                farm_id: '3',
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it('clears fertilizer prediction filters', () => {
        render(
            <FertilizerPredictionIndexPage
                fertilizerPredictions={page() as any}
                filters={{ search: 'nitrogen', status: 'review', farm_id: 3 }}
                farms={[{ id: 3, farm_name: 'North Farm' }]}
            />,
        );
        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

        expect(router.get).toHaveBeenCalledWith(
            '/fertilizer-predictions',
            {},
            { preserveScroll: true, replace: true },
        );
    });

    it('renders prediction content and actions when results exist', () => {
        render(
            <FertilizerPredictionIndexPage
                fertilizerPredictions={
                    page([
                        {
                            id: 4,
                            best_fertilizer: 'NPK 14-14-14',
                            best_crop: 'Corn',
                            prediction_status: 'ready',
                            application_rate: 25,
                            application_unit: 'kg/ha',
                            created_at: '2026-11-10T10:00:00Z',
                            farm: { farm_name: 'North Farm' },
                        },
                    ]) as any
                }
                filters={{ search: null, status: null, farm_id: null }}
                farms={[{ id: 3, farm_name: 'North Farm' }]}
            />,
        );
        expect(screen.getByText('NPK 14-14-14')).toBeInTheDocument();
        expect(screen.getAllByText('North Farm').length).toBeGreaterThan(0);
        expect(
            screen.getByRole('link', { name: /View NPK 14-14-14 prediction/i }),
        ).toHaveAttribute('href', '/fertilizer-predictions/4');
    });

    it.each(['draft', 'generated', 'review', 'approved', 'rejected'])(
        'FERT-003: filters recommendations by %s status',
        (status) => {
            render(
                <FertilizerPredictionIndexPage
                    fertilizerPredictions={page() as any}
                    filters={{ search: null, status: null, farm_id: null }}
                    farms={[]}
                />,
            );
            fireEvent.change(screen.getByLabelText('Filter by status'), {
                target: { value: status },
            });
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/fertilizer-predictions',
                { search: undefined, status, farm_id: undefined },
                expect.any(Object),
            );
        },
    );
});

describe('Sensor readings module', () => {
    beforeEach(() => jest.clearAllMocks());

    it('renders the empty state and submits reading filters', () => {
        render(
            <SensorReadingIndexPage
                readings={page() as any}
                filters={{
                    search: null,
                    status: null,
                    sensor_id: null,
                    farm_id: null,
                    zone_id: null,
                    from: null,
                    to: null,
                }}
                sensors={[]}
                zone={null}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Sensor reading history' }),
        ).toBeInTheDocument();
        expect(screen.getByText('No readings found')).toBeInTheDocument();
        fireEvent.change(
            screen.getByRole('textbox', { name: 'Search sensor readings' }),
            { target: { value: 'SNS-04' } },
        );
        fireEvent.change(screen.getByLabelText('Filter by reading status'), {
            target: { value: 'warning' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply filters' }));

        expect(router.get).toHaveBeenCalledWith(
            '/sensor-readings',
            expect.objectContaining({ search: 'SNS-04', status: 'warning' }),
            expect.any(Object),
        );
    });

    it('offers reading export actions for a matching row', () => {
        render(
            <SensorReadingIndexPage
                readings={
                    page([
                        {
                            id: 22,
                            zone_id: null,
                            sensor_id: null,
                            soil_moisture: 31,
                            soil_temperature: 22,
                            air_temperature: 25,
                            humidity: 60,
                            ph: 6.5,
                            nitrogen: 10,
                            phosphorus: 8,
                            potassium: 9,
                            reading_status: 'normal',
                            is_valid: true,
                            data_source: 'sensor',
                            recorded_at: '2026-11-10T10:00:00Z',
                            sensor_device: {
                                sensor_code: 'SNS-04',
                                farm: { farm_name: 'North Farm' },
                            },
                        },
                    ]) as any
                }
                filters={{
                    search: null,
                    status: null,
                    sensor_id: null,
                    farm_id: null,
                    zone_id: null,
                    from: null,
                    to: null,
                }}
                sensors={[]}
                zone={null}
            />,
        );
        expect(screen.getByText('Soil moisture')).toBeInTheDocument();
        expect(
            screen.getByRole('link', { name: 'Export reading 22 as CSV' }),
        ).toHaveAttribute('href', '/sensor-readings/22/export?format=csv');
    });

    it.each(['normal', 'warning', 'critical', 'review'])(
        'READ-002: submits reading status %s',
        (status) => {
            render(
                <SensorReadingIndexPage
                    readings={page() as any}
                    filters={{
                        search: null,
                        status: null,
                        sensor_id: null,
                        farm_id: null,
                        zone_id: null,
                        from: null,
                        to: null,
                    }}
                    sensors={[]}
                    zone={null}
                />,
            );
            fireEvent.change(
                screen.getByLabelText('Filter by reading status'),
                { target: { value: status } },
            );
            fireEvent.click(
                screen.getByRole('button', { name: 'Apply filters' }),
            );
            expect(router.get).toHaveBeenCalledWith(
                '/sensor-readings',
                expect.objectContaining({ status }),
                expect.any(Object),
            );
        },
    );

    it.each([
        ['2026-11-01', '2026-11-01'],
        ['2026-11-01', '2026-11-07'],
        ['2026-11-08', '2026-11-12'],
        ['2026-10-01', '2026-10-31'],
    ])('READ-005: submits recorded range %s through %s', (from, to) => {
        render(
            <SensorReadingIndexPage
                readings={page() as any}
                filters={{
                    search: null,
                    status: null,
                    sensor_id: null,
                    farm_id: null,
                    zone_id: null,
                    from: null,
                    to: null,
                }}
                sensors={[]}
                zone={null}
            />,
        );
        fireEvent.change(screen.getByLabelText('Start date (UTC)'), {
            target: { value: from },
        });
        fireEvent.change(screen.getByLabelText('End date (UTC)'), {
            target: { value: to },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply filters' }));
        expect(router.get).toHaveBeenCalledWith(
            '/sensor-readings',
            expect.objectContaining({ from, to }),
            expect.any(Object),
        );
    });

    it('READ-003/004: applies selected sensor and farm filters together', () => {
        render(
            <SensorReadingIndexPage
                readings={page() as any}
                filters={{
                    search: null,
                    status: null,
                    sensor_id: null,
                    farm_id: null,
                    zone_id: null,
                    from: null,
                    to: null,
                }}
                sensors={
                    [
                        {
                            id: 4,
                            sensor_code: 'SNS-04',
                            device_name: 'Field probe',
                            status: 'online',
                            farm: {
                                id: 8,
                                farm_name: 'North Farm',
                                municipality: 'Calamba',
                                province: 'Laguna',
                            },
                        },
                    ] as any
                }
                zone={null}
            />,
        );
        fireEvent.change(screen.getByLabelText('Filter by sensor'), {
            target: { value: '4' },
        });
        fireEvent.change(screen.getByLabelText('Filter by farm'), {
            target: { value: '8' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply filters' }));
        expect(router.get).toHaveBeenCalledWith(
            '/sensor-readings',
            expect.objectContaining({ sensor_id: '4', farm_id: '8' }),
            expect.any(Object),
        );
    });

    it('READ-007: resets reading filters and requests the unfiltered index', () => {
        render(
            <SensorReadingIndexPage
                readings={page() as any}
                filters={{
                    search: 'SNS-04',
                    status: 'warning',
                    sensor_id: 4,
                    farm_id: 8,
                    zone_id: null,
                    from: '2026-11-01',
                    to: '2026-11-07',
                }}
                sensors={[]}
                zone={null}
            />,
        );
        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
        expect(router.get).toHaveBeenCalledWith(
            '/sensor-readings',
            {},
            { preserveScroll: true, replace: true },
        );
    });
});

describe('Threshold settings module', () => {
    beforeEach(() => jest.clearAllMocks());

    it('renders the empty state and filters active thresholds', () => {
        render(
            <ThresholdSettingIndexPage
                thresholdSettings={page() as any}
                filters={{
                    search: null,
                    farm_id: null,
                    sensor_id: null,
                    is_active: null,
                }}
            />,
        );

        expect(
            screen.getByRole('heading', { name: 'Threshold settings' }),
        ).toBeInTheDocument();
        expect(screen.getByText('No thresholds found')).toBeInTheDocument();
        fireEvent.change(screen.getByPlaceholderText(/search by parameter/i), {
            target: { value: 'soil moisture' },
        });
        fireEvent.change(screen.getByLabelText(/filter by active state/i), {
            target: { value: 'true' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

        expect(router.get).toHaveBeenCalledWith(
            '/threshold-settings',
            {
                search: 'soil moisture',
                is_active: true,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it('renders an active threshold and links to create settings', () => {
        render(
            <ThresholdSettingIndexPage
                thresholdSettings={
                    page([
                        {
                            id: 6,
                            parameter_name: 'Soil moisture',
                            min_value: 20,
                            max_value: 80,
                            unit: '%',
                            is_active: true,
                            farm: { farm_name: 'North Farm' },
                            sensor_device: null,
                        },
                    ]) as any
                }
                filters={{
                    search: null,
                    farm_id: null,
                    sensor_id: null,
                    is_active: null,
                }}
            />,
        );
        expect(screen.getByText('Soil moisture')).toBeInTheDocument();
        expect(
            screen.getByRole('link', { name: 'Add threshold' }),
        ).toHaveAttribute('href', '/threshold-settings/create');
    });

    it.each(['true', 'false'])(
        'THRESH-005: filters the %s active state',
        (active) => {
            render(
                <ThresholdSettingIndexPage
                    thresholdSettings={page() as any}
                    filters={{
                        search: null,
                        farm_id: null,
                        sensor_id: null,
                        is_active: null,
                    }}
                />,
            );
            fireEvent.change(screen.getByLabelText('Filter by active state'), {
                target: { value: active },
            });
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/threshold-settings',
                { search: undefined, is_active: active === 'true' },
                expect.any(Object),
            );
        },
    );
});
