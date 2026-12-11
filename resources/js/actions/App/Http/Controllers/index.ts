import Api from './Api'
import Auth from './Auth'
import DashboardController from './DashboardController'
import GISController from './GISController'
import LocationSearchController from './LocationSearchController'
import ZoneCropStatusController from './ZoneCropStatusController'
import ZoneController from './ZoneController'
import LiveMonitoringController from './LiveMonitoringController'
import RecommendationController from './RecommendationController'
import FarmerProfileController from './FarmerProfileController'
import FarmController from './FarmController'
import SensorDeviceController from './SensorDeviceController'
import SensorManagementController from './SensorManagementController'
import SensorReadingController from './SensorReadingController'
import CropPredictionController from './CropPredictionController'
import FertilizerPredictionController from './FertilizerPredictionController'
import AlertController from './AlertController'
import ThresholdSettingController from './ThresholdSettingController'
import AnnouncementController from './AnnouncementController'
import ReportController from './ReportController'
const Controllers = {
    Api: Object.assign(Api, Api),
Auth: Object.assign(Auth, Auth),
DashboardController: Object.assign(DashboardController, DashboardController),
GISController: Object.assign(GISController, GISController),
LocationSearchController: Object.assign(LocationSearchController, LocationSearchController),
ZoneCropStatusController: Object.assign(ZoneCropStatusController, ZoneCropStatusController),
ZoneController: Object.assign(ZoneController, ZoneController),
LiveMonitoringController: Object.assign(LiveMonitoringController, LiveMonitoringController),
RecommendationController: Object.assign(RecommendationController, RecommendationController),
FarmerProfileController: Object.assign(FarmerProfileController, FarmerProfileController),
FarmController: Object.assign(FarmController, FarmController),
SensorDeviceController: Object.assign(SensorDeviceController, SensorDeviceController),
SensorManagementController: Object.assign(SensorManagementController, SensorManagementController),
SensorReadingController: Object.assign(SensorReadingController, SensorReadingController),
CropPredictionController: Object.assign(CropPredictionController, CropPredictionController),
FertilizerPredictionController: Object.assign(FertilizerPredictionController, FertilizerPredictionController),
AlertController: Object.assign(AlertController, AlertController),
ThresholdSettingController: Object.assign(ThresholdSettingController, ThresholdSettingController),
AnnouncementController: Object.assign(AnnouncementController, AnnouncementController),
ReportController: Object.assign(ReportController, ReportController),
}

export default Controllers