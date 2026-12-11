import AnnouncementsFeed from '@/components/dashboard/AnnouncementsFeed';
import CropRecommendationAnalytics from '@/components/dashboard/CropRecommendationAnalytics';
import CropSuccessChart from '@/components/dashboard/CropSuccessChart';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import DashboardSummaryCards from '@/components/dashboard/DashboardSummaryCards';
import LatestSensorReadings from '@/components/dashboard/LatestSensorReadings';
import SoilConditionTrends from '@/components/dashboard/SoilConditionTrends';
import SoilHealthAnalytics from '@/components/dashboard/SoilHealthAnalytics';
import type { DashboardAverages } from '@/components/dashboard/types';
import AdminLayout from '@/layouts/AdminLayout';
import type { Alert, Announcement, SensorReading } from '@/types';

interface DashboardProps {
    summary: {
        sensors: { healthy: number; warning: number; critical: number; offline: number; total: number };
        crop_success: { harvested: number; failed: number; in_progress: number; rate: number | null };
    };
    latestReadings: SensorReading[];
    latestValidReading: {
        soil_moisture: number | null;
        ph: number | null;
        soil_temperature: number | null;
        recorded_at: string | null;
    } | null;
    latestAlerts: Alert[];
    announcements: Announcement[];
    charts: {
        soilTrend: Array<{
            date: string;
            moisture: number | null;
            ph: number | null;
            soil_temperature: number | null;
            nitrogen: number | null;
            phosphorus: number | null;
            potassium: number | null;
        }>;
        lastDaySoilReadings: Array<{
            timestamp: string | null;
            moisture: number | null;
            ph: number | null;
            soil_temperature: number | null;
            nitrogen: number | null;
            phosphorus: number | null;
            potassium: number | null;
        }>;
        averages: DashboardAverages;
        cropSuccess: Array<{ crop: string; harvested: number; failed: number; rate: number | null }>;
        cropRecommendations: Array<{ crop: string; recommendations: number }>;
    };
}

export default function Dashboard({ summary, latestReadings, latestValidReading, announcements, charts }: DashboardProps) {
    return (
        <AdminLayout>
            <div className="mx-auto max-w-[1540px] space-y-7 px-5 py-6 sm:px-7 sm:py-8 lg:space-y-8 lg:px-10 lg:py-9">
                <DashboardHeader />

                <DashboardSummaryCards reading={latestValidReading} crop={summary.crop_success} sensors={summary.sensors} />

                <CropSuccessChart data={charts.cropSuccess} inProgress={summary.crop_success.in_progress} />

                <SoilHealthAnalytics averages={charts.averages} />

                <SoilConditionTrends daily={charts.soilTrend} last24Hours={charts.lastDaySoilReadings} />

                <CropRecommendationAnalytics data={charts.cropRecommendations} />

                <LatestSensorReadings readings={latestReadings} />

                <AnnouncementsFeed announcements={announcements} />
            </div>
        </AdminLayout>
    );
}
