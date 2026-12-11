import { fireEvent, render, screen } from '@testing-library/react';
import { router } from '@inertiajs/react';
import FarmIndexPage from './Index';

jest.mock(
    '@inertiajs/react',
    () => {
        const React = require('react');
        return {
            Link: ({ href, children, ...props }: any) =>
                React.createElement('a', { href, ...props }, children),
            router: { get: jest.fn() },
        };
    },
    { virtual: true },
);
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
    default: ({ title, description }: any) => (
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    ),
}));

const farmProps = {
    farms: {
        data: [
            {
                id: 7,
                farm_name: 'North Farm',
                municipality: 'Calamba',
                province: 'Laguna',
                zones_count: 1,
                zones: [
                    {
                        id: 12,
                        name: 'Zone A',
                        current_crop: 'Corn',
                        soil_type: 'Loam',
                        area: 2,
                        area_unit: 'ha',
                        sensor_devices_count: 1,
                    },
                ],
            },
        ],
        links: [],
        meta: {
            current_page: 1,
            from: 1,
            last_page: 1,
            links: [],
            path: '/farms',
            per_page: 12,
            to: 1,
            total: 1,
        },
    },
    filters: { search: null },
};

describe('Farm management page', () => {
    beforeEach(() => jest.clearAllMocks());

    it('shows farms with their registered zone and crop', () => {
        render(<FarmIndexPage {...(farmProps as any)} />);

        expect(
            screen.getByRole('heading', { name: 'Farm management' }),
        ).toBeInTheDocument();
        expect(screen.getByText('North Farm')).toBeInTheDocument();
        expect(screen.getByText('Zone A')).toBeInTheDocument();
        expect(screen.getByText('Corn')).toBeInTheDocument();
    });

    it('collapses and expands the farm zone list', () => {
        render(<FarmIndexPage {...(farmProps as any)} />);
        const farmToggle = screen.getByRole('button', { name: /North Farm/ });

        fireEvent.click(farmToggle);
        expect(farmToggle).toHaveAttribute('aria-expanded', 'false');
        expect(screen.queryByText('Zone A')).not.toBeInTheDocument();

        fireEvent.click(farmToggle);
        expect(farmToggle).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByText('Zone A')).toBeInTheDocument();
    });

    it('submits farm search through Inertia', () => {
        render(<FarmIndexPage {...(farmProps as any)} />);

        fireEvent.change(
            screen.getByPlaceholderText(
                'Search farms, zones, locations, or crops',
            ),
            {
                target: { value: 'corn' },
            },
        );
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

        expect(router.get).toHaveBeenCalledWith(
            '/farms',
            { search: 'corn' },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it.each(['North Farm', 'Calamba', 'Corn', 'Zone A', 'missing farm'])(
        'FARM-004/005: sends farm search term "%s"',
        (term) => {
            render(<FarmIndexPage {...(farmProps as any)} />);
            fireEvent.change(
                screen.getByPlaceholderText(
                    'Search farms, zones, locations, or crops',
                ),
                { target: { value: term } },
            );
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
            expect(router.get).toHaveBeenCalledWith(
                '/farms',
                { search: term },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        },
    );
});
