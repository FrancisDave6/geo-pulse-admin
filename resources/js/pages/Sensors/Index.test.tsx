import { fireEvent, render, screen } from '@testing-library/react';
import { router } from '@inertiajs/react';
import SensorIndexPage from './Index';

jest.mock(
    '@inertiajs/react',
    () => {
        const React = require('react');
        return {
            Link: ({ href, children, ...props }: any) =>
                React.createElement('a', { href, ...props }, children),
            router: { get: jest.fn(), patch: jest.fn() },
        };
    },
    { virtual: true },
);
jest.mock('@/layouts/AdminLayout', () => ({
    __esModule: true,
    default: ({ children }: any) => <main>{children}</main>,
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
    default: ({ title, description }: any) => (
        <section>
            <h2>{title}</h2>
            <p>{description}</p>
        </section>
    ),
}));

const sensorProps = {
    sensors: {
        data: [],
        links: [],
        meta: {
            current_page: 1,
            from: null,
            last_page: 1,
            links: [],
            path: '/sensors',
            per_page: 12,
            to: null,
            total: 0,
        },
    },
    summary: {
        total: 0,
        healthy: 0,
        warning: 0,
        critical: 0,
        offline: 0,
        maintenance: 0,
    },
    filters: { search: null, status: null, farm_id: null },
    farms: [
        {
            id: 1,
            farm_name: 'North Farm',
            municipality: 'Calamba',
            province: 'Laguna',
        },
    ],
};

describe('Sensor monitoring page', () => {
    beforeEach(() => jest.clearAllMocks());

    it('shows status summary and an empty state when no sensors are registered', () => {
        render(<SensorIndexPage {...(sensorProps as any)} />);

        expect(
            screen.getByRole('heading', { name: 'Sensor Monitoring' }),
        ).toBeInTheDocument();
        expect(screen.getByText('Registered sensors')).toBeInTheDocument();
        expect(screen.getByText('No registered sensors')).toBeInTheDocument();
    });

    it('submits search, status, and farm filters to the sensor index', () => {
        render(<SensorIndexPage {...(sensorProps as any)} />);

        fireEvent.change(
            screen.getByRole('textbox', { name: 'Search sensors' }),
            { target: { value: 'SNS-04 ' } },
        );
        fireEvent.change(screen.getByLabelText('Filter by sensor status'), {
            target: { value: 'offline' },
        });
        fireEvent.change(screen.getByLabelText('Filter by farm'), {
            target: { value: '1' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply filters' }));

        expect(router.get).toHaveBeenCalledWith(
            '/sensors',
            { search: 'SNS-04', status: 'offline', farm_id: '1' },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it.each(['healthy', 'warning', 'critical', 'offline', 'maintenance'])(
        'SENSOR-003: submits the %s operational status',
        (status) => {
            render(<SensorIndexPage {...(sensorProps as any)} />);
            fireEvent.change(screen.getByLabelText('Filter by sensor status'), {
                target: { value: status },
            });
            fireEvent.click(
                screen.getByRole('button', { name: 'Apply filters' }),
            );
            expect(router.get).toHaveBeenCalledWith(
                '/sensors',
                { search: undefined, status, farm_id: undefined },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        },
    );
});
