import { fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import MapFilters from './MapFilters';
import type { MapFarmOption, ZoneStatus } from '@/types/gis';

const farms: MapFarmOption[] = [
    { id: 1, name: 'North Farm' },
    { id: 2, name: 'South Farm' },
];
const crops = ['Corn', 'Rice'];
const statuses: ZoneStatus[] = [];
const statusesForCoverage: ZoneStatus[] = [
    'Healthy',
    'Warning',
    'Critical',
    'Inactive',
    'Unavailable',
];
function renderFilters(
    overrides: Partial<ComponentProps<typeof MapFilters>> = {},
) {
    const props: ComponentProps<typeof MapFilters> = {
        searchTerm: '',
        selectedFarmId: null,
        selectedCrop: '',
        selectedStatuses: statuses,
        showAllFields: true,
        farmOptions: farms,
        cropOptions: crops,
        onSearchTermChange: jest.fn(),
        onFarmChange: jest.fn(),
        onCropChange: jest.fn(),
        onStatusToggle: jest.fn(),
        onShowAllFieldsChange: jest.fn(),
        onReset: jest.fn(),
        ...overrides,
    };

    render(<MapFilters {...props} />);
    return props;
}

describe('GIS map filters', () => {
    it('shows all farm and crop filter choices', () => {
        renderFilters();

        expect(
            screen.getByRole('option', { name: 'All farms' }),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('option', { name: 'North Farm' }),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('option', { name: 'All crops' }),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('option', { name: 'Corn' }),
        ).toBeInTheDocument();
    });

    it('sends the selected farm ID and clears the farm filter', () => {
        const props = renderFilters();
        const farmSelect = screen.getByLabelText('Farm');

        fireEvent.change(farmSelect, { target: { value: '2' } });
        fireEvent.change(farmSelect, { target: { value: '' } });

        expect(props.onFarmChange).toHaveBeenNthCalledWith(1, 2);
        expect(props.onFarmChange).toHaveBeenNthCalledWith(2, null);
    });

    it('sends the selected crop and supports All crops', () => {
        const props = renderFilters();
        const cropSelect = screen.getByLabelText('Crop');

        fireEvent.change(cropSelect, { target: { value: 'Rice' } });
        fireEvent.change(cropSelect, { target: { value: '' } });

        expect(props.onCropChange).toHaveBeenNthCalledWith(1, 'Rice');
        expect(props.onCropChange).toHaveBeenNthCalledWith(2, '');
    });

    it.each([
        ['farm 1', '1', 1],
        ['farm 2', '2', 2],
    ])('GIS-003: filters by %s', (_label, value, id) => {
        const props = renderFilters();
        fireEvent.change(screen.getByLabelText('Farm'), { target: { value } });
        expect(props.onFarmChange).toHaveBeenCalledWith(id);
    });

    it.each(['Corn', 'Rice'])('GIS-004: filters zones by crop %s', (crop) => {
        const props = renderFilters();
        fireEvent.change(screen.getByLabelText('Crop'), {
            target: { value: crop },
        });
        expect(props.onCropChange).toHaveBeenCalledWith(crop);
    });

    it('updates search text and toggles zone status filters', () => {
        const props = renderFilters();

        fireEvent.change(
            screen.getByRole('searchbox', { name: 'Search fields' }),
            {
                target: { value: 'north corn' },
            },
        );
        fireEvent.click(screen.getByRole('button', { name: 'Warning' }));

        expect(props.onSearchTermChange).toHaveBeenCalledWith('north corn');
        expect(props.onStatusToggle).toHaveBeenCalledWith('Warning');
    });

    it.each(statusesForCoverage)(
        'GIS-005: sends the %s zone status filter',
        (status) => {
            const props = renderFilters();
            fireEvent.click(screen.getByRole('button', { name: status }));
            expect(props.onStatusToggle).toHaveBeenCalledWith(status);
        },
    );

    it('supports show all fields and reset', () => {
        const props = renderFilters();

        fireEvent.click(
            screen.getByRole('checkbox', { name: 'Show all fields' }),
        );
        fireEvent.click(screen.getByRole('button', { name: 'Reset view' }));

        expect(props.onShowAllFieldsChange).toHaveBeenCalledWith(false);
        expect(props.onReset).toHaveBeenCalledTimes(1);
    });
});
