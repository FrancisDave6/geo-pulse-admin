import { fireEvent, render, screen } from '@testing-library/react';
import { router } from '@inertiajs/react';
import AlertIndexPage from './Index';

jest.mock(
    '@inertiajs/react',
    () => {
        const React = require('react');
        return {
            Link: ({ href, children, ...props }: any) =>
                React.createElement('a', { href, ...props }, children),
            router: { get: jest.fn(), delete: jest.fn() },
        };
    },
    { virtual: true },
);
jest.mock('@/routes/alerts', () => ({
    __esModule: true,
    default: {
        index: { url: () => '/alerts' },
        create: { url: () => '/alerts/create' },
        show: { url: () => '/alerts/1' },
        edit: { url: () => '/alerts/1/edit' },
        destroy: { url: () => '/alerts/1' },
    },
}));
jest.mock('@/layouts/AdminLayout', () => ({
    __esModule: true,
    default: ({ children }: any) => <main>{children}</main>,
}));
jest.mock('@/components/PageHeader', () => ({
    __esModule: true,
    default: ({ title, action }: any) => (
        <header>
            <h1>{title}</h1>
            {action}
        </header>
    ),
}));
jest.mock('@/components/FlashMessages', () => ({
    __esModule: true,
    default: () => null,
}));
jest.mock('@/components/Pagination', () => ({
    __esModule: true,
    default: () => null,
}));
jest.mock('@/components/EmptyState', () => ({
    __esModule: true,
    default: ({ title }: any) => <h2>{title}</h2>,
}));

const alertProps = {
    alerts: {
        data: [
            {
                id: 1,
                farm_id: 2,
                sensor_id: 3,
                reading_id: null,
                alert_type: 'soil_moisture_low',
                severity: 'high',
                title: 'Low soil moisture',
                message: 'Moisture is below the field threshold.',
                parameter_name: 'soil moisture',
                parameter_value: 12,
                threshold_value: 20,
                status: 'open',
                acknowledged_at: null,
                resolved_at: null,
                created_at: '2026-11-10T10:00:00Z',
                updated_at: '2026-11-10T10:00:00Z',
                farm: { farm_name: 'North Farm' },
                sensor_device: { sensor_code: 'SNS-01' },
            },
        ],
        links: [],
        meta: {
            current_page: 1,
            from: 1,
            last_page: 1,
            links: [],
            path: '/alerts',
            per_page: 12,
            to: 1,
            total: 1,
        },
    },
    filters: {
        search: null,
        status: null,
        severity: null,
        farm_id: null,
        sensor_id: null,
    },
};
const alertFilterPairs = ['critical', 'high', 'warning', 'low', 'info'].flatMap(
    (severity) =>
        ['open', 'acknowledged', 'resolved', 'dismissed', 'unresolved'].map(
            (status) => [severity, status] as const,
        ),
);

describe('Alerts page', () => {
    beforeEach(() => jest.clearAllMocks());

    it('renders alert severity, status, and linked farm', () => {
        render(<AlertIndexPage {...(alertProps as any)} />);

        expect(
            screen.getByRole('heading', { name: 'Alerts' }),
        ).toBeInTheDocument();
        expect(screen.getByText('Low soil moisture')).toBeInTheDocument();
        expect(screen.getByText('high')).toBeInTheDocument();
        expect(screen.getByText('open')).toBeInTheDocument();
        expect(screen.getByText('North Farm')).toBeInTheDocument();
    });

    it('submits severity and response status filters', () => {
        render(<AlertIndexPage {...(alertProps as any)} />);

        fireEvent.change(screen.getByLabelText('Filter by severity'), {
            target: { value: 'high' },
        });
        fireEvent.change(screen.getByLabelText('Filter by response status'), {
            target: { value: 'open' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

        expect(router.get).toHaveBeenCalledWith(
            '/alerts',
            { search: undefined, status: 'open', severity: 'high' },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it.each(['critical', 'high', 'warning', 'low', 'info'])(
        'ALERT-003: filters alerts by %s severity',
        (severity) => {
            render(<AlertIndexPage {...(alertProps as any)} />);
            fireEvent.change(screen.getByLabelText('Filter by severity'), {
                target: { value: severity },
            });
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/alerts',
                { search: undefined, status: undefined, severity },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        },
    );

    it.each(['open', 'unresolved', 'acknowledged', 'resolved', 'dismissed'])(
        'ALERT-004: filters alerts by %s response status',
        (status) => {
            render(<AlertIndexPage {...(alertProps as any)} />);
            fireEvent.change(
                screen.getByLabelText('Filter by response status'),
                {
                    target: { value: status },
                },
            );
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/alerts',
                { search: undefined, status, severity: undefined },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        },
    );

    it.each(alertFilterPairs)(
        'ALERT-007: applies severity %s with response status %s',
        (severity, status) => {
            render(<AlertIndexPage {...(alertProps as any)} />);
            fireEvent.change(screen.getByLabelText('Filter by severity'), {
                target: { value: severity },
            });
            fireEvent.change(
                screen.getByLabelText('Filter by response status'),
                { target: { value: status } },
            );
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/alerts',
                { search: undefined, status, severity },
                expect.any(Object),
            );
        },
    );

    it('submits severity and status together, and can clear both filters', () => {
        render(<AlertIndexPage {...(alertProps as any)} />);
        fireEvent.change(screen.getByLabelText('Filter by severity'), {
            target: { value: 'critical' },
        });
        fireEvent.change(screen.getByLabelText('Filter by response status'), {
            target: { value: 'resolved' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
        expect(router.get).toHaveBeenCalledWith(
            '/alerts',
            { search: undefined, status: 'resolved', severity: 'critical' },
            { preserveState: true, preserveScroll: true, replace: true },
        );

        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
        expect(router.get).toHaveBeenLastCalledWith(
            '/alerts',
            {},
            { preserveScroll: true, replace: true },
        );
    });
});
