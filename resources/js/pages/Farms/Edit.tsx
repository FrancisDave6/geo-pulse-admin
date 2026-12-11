import FarmForm from '@/components/forms/FarmForm';
import type { Farm } from '@/types';

interface FarmEditPageProps {
    farm: Farm;
    readOnly: boolean;
    farmers: { id: string; name: string }[];
}

export default function FarmEditPage({
    farm,
    readOnly,
    farmers,
}: FarmEditPageProps) {
    return <FarmForm farm={farm} readOnly={readOnly} farmers={farmers} />;
}
