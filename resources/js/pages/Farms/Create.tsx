import FarmForm from '@/components/forms/FarmForm';

interface FarmCreatePageProps {
    farmers: { id: string; name: string }[];
}

export default function FarmCreatePage({ farmers }: FarmCreatePageProps) {
    return <FarmForm farmers={farmers} />;
}
