import SensorDeviceForm from '@/components/forms/SensorDeviceForm';
import type { Farm, SensorDevice } from '@/types';

type FarmOption = Pick<Farm, 'id' | 'farm_name' | 'municipality' | 'province'>;

interface Props {
    sensor: SensorDevice;
    formOptions: {
        farms: FarmOption[];
        zones: { id: number; farm_id: number; name: string }[];
    };
    readOnly?: boolean;
}

export default function SensorEditPage({
    sensor,
    formOptions,
    readOnly = false,
}: Props) {
    return (
        <SensorDeviceForm
            sensor={sensor}
            farms={formOptions.farms}
            zones={formOptions.zones}
            readOnly={readOnly}
        />
    );
}
