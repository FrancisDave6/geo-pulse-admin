import SensorDeviceForm from '@/components/forms/SensorDeviceForm';
import type { Farm } from '@/types';

type FarmOption = Pick<Farm, 'id' | 'farm_name' | 'municipality' | 'province'>;

interface Props {
    formOptions: {
        farms: FarmOption[];
        zones: { id: number; farm_id: number; name: string }[];
        sensorCode: string;
    };
}

export default function SensorCreatePage({ formOptions }: Props) {
    return (
        <SensorDeviceForm
            farms={formOptions.farms}
            zones={formOptions.zones}
            sensorCode={formOptions.sensorCode}
        />
    );
}
