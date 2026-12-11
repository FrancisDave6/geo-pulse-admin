import { fireEvent, render, screen } from '@testing-library/react';
import { router } from '@inertiajs/react';
import CropPredictionIndexPage from './Index';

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
        <section>
            <h2>{title}</h2>
            <p>{description}</p>
        </section>
    ),
}));

const predictionProps = {
    cropPredictions: {
        data: [],
        links: [],
        meta: {
            current_page: 1,
            from: null,
            last_page: 1,
            links: [],
            path: '/crop-predictions',
            per_page: 12,
            to: null,
            total: 0,
        },
    },
    filters: { search: null, status: null, farm_id: null },
    farms: [{ id: 1, farm_name: 'North Farm' }],
    cropAnalytics: [],
};

describe('Crop predictions page', () => {
    beforeEach(() => jest.clearAllMocks());

    it('shows the empty state when no predictions match', () => {
        render(<CropPredictionIndexPage {...(predictionProps as any)} />);

        expect(
            screen.getByRole('heading', { name: 'Crop predictions' }),
        ).toBeInTheDocument();
        expect(
            screen.getByText('No crop predictions found'),
        ).toBeInTheDocument();
    });

    it('submits crop status and farm filters', () => {
        render(<CropPredictionIndexPage {...(predictionProps as any)} />);

        fireEvent.change(
            screen.getByPlaceholderText('Search crop, model, farm, or sensor'),
            { target: { value: 'corn' } },
        );
        fireEvent.change(
            screen.getByLabelText('Filter by crop lifecycle status'),
            { target: { value: 'growing' } },
        );
        fireEvent.change(screen.getByLabelText('Filter by farm'), {
            target: { value: '1' },
        });
        fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

        expect(router.get).toHaveBeenCalledWith(
            '/crop-predictions',
            { search: 'corn', status: 'growing', farm_id: '1' },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    });

    it.each(['growing', 'ready_for_harvest', 'harvested', 'failed'])(
        'CROP-003: submits lifecycle status %s',
        (status) => {
            render(<CropPredictionIndexPage {...(predictionProps as any)} />);
            fireEvent.change(
                screen.getByLabelText('Filter by crop lifecycle status'),
                { target: { value: status } },
            );
            fireEvent.click(screen.getByRole('button', { name: 'Apply' }));

            expect(router.get).toHaveBeenCalledWith(
                '/crop-predictions',
                { search: undefined, status, farm_id: undefined },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        },
    );

    it('clears crop prediction filters', () => {
        render(
            <CropPredictionIndexPage
                {...(predictionProps as any)}
                filters={{ search: 'corn', status: 'growing', farm_id: 1 }}
            />,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

        expect(router.get).toHaveBeenCalledWith(
            '/crop-predictions',
            {},
            { preserveScroll: true, replace: true },
        );
    });
});
