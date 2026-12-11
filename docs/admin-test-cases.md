# Admin test cases

These cases cover the admin workflows exposed by the current application. Run them with a school-admin account and representative farms, zones, sensors, readings, and predictions. “Expected result” describes the observable behavior; persistence and authorization cases should be verified against the database or with Laravel feature tests.

| ID | Area | Test case | Expected result |
| --- | --- | --- | --- |
| ADM-001 | Authentication | Open the login page while signed out. | Login form is displayed. |
| ADM-002 | Authentication | Submit valid school-admin credentials. | User is authenticated and redirected to the dashboard. |
| ADM-003 | Authentication | Submit an incorrect password. | Login is rejected and a safe validation message is shown. |
| ADM-004 | Authentication | Submit the login form with required fields empty. | Required-field validation is shown; no session is created. |
| ADM-005 | Authentication | Submit repeated failed logins beyond the configured limit. | Further attempts are throttled. |
| ADM-006 | Authentication | Sign out, then revisit an admin route. | Session ends and the user is redirected to login. |
| ADM-007 | Authorization | Visit an admin route as a signed-out user. | Request is redirected to login. |
| ADM-008 | Authorization | Visit an admin route as an authenticated non-admin user. | Access is denied or redirected according to the school-admin policy. |
| ADM-009 | Dashboard | Open the dashboard with populated system data. | Summary values and analytics reflect available records. |
| ADM-010 | Dashboard | Open the dashboard when no records exist. | Empty states render without errors or misleading totals. |
| ADM-011 | Dashboard | Follow dashboard links to farms, sensors, and predictions. | Each link opens the correct admin section. |
| ADM-012 | GIS map | Open the GIS map with farms containing boundaries. | Farm boundaries and associated zones appear in their correct locations. |
| ADM-013 | GIS map | Toggle farm, crop, and status filters. | Map contents update to match selected filters. |
| ADM-014 | GIS map | Search for a known location. | Matching location results appear and can be selected. |
| ADM-015 | GIS map | Clear all map filters. | Default map data is restored. |
| ADM-016 | GIS map | Open a zone detail panel from the map. | The selected zone’s details and associated farm are shown. |
| ADM-017 | Farms | Open the farms list with existing farms and zones. | Farm records and zone associations display correctly. |
| ADM-018 | Farms | Search for a farm by name. | Matching farms display; unrelated farms are excluded. |
| ADM-019 | Farms | Create a farm with valid details and a boundary. | Farm is saved and appears in the list and map. |
| ADM-020 | Farms | Submit a farm with missing or invalid required fields. | Validation errors display and no farm is saved. |
| ADM-021 | Farms | Edit a farm’s details and boundary. | Updated values persist and are reflected in map views. |
| ADM-022 | Farms | Delete a farm that has associated records. | Deletion follows the configured relationship rules and reports the outcome clearly. |
| ADM-023 | Zones | Open zone registration and select a farm. | Eligible farms are available for association. |
| ADM-024 | Zones | Create a zone with a valid name, farm, and boundary. | Zone is saved under the selected farm and appears on the map. |
| ADM-025 | Zones | Submit a zone with a boundary overlapping an existing zone. | Overlap validation is shown and invalid geometry is not saved. |
| ADM-026 | Zones | Edit a zone’s name, crop, or boundary. | Changes persist and the updated zone is displayed. |
| ADM-027 | Zones | Change a zone’s crop lifecycle status. | New status persists and is reflected in zone views. |
| ADM-028 | Sensors | Open the sensors list with registered devices. | Device status, farm/zone association, and key details display correctly. |
| ADM-029 | Sensors | Filter sensors by status and farm. | Only sensors matching the selected filters are shown. |
| ADM-030 | Sensors | Register a sensor with valid device and deployment details. | Sensor is saved and appears with the selected deployment. |
| ADM-031 | Sensors | Register a sensor with a duplicate identifier or missing required details. | Validation prevents invalid registration and explains the problem. |
| ADM-032 | Sensors | Change a sensor’s lifecycle status. | Status and status history reflect the change. |
| ADM-033 | Sensors | Add or replace a hardware component. | Component history records the change and current hardware is updated. |
| ADM-034 | Sensors | Record a calibration and accuracy verification. | Both records are saved against the correct sensor with entered dates and results. |
| ADM-035 | Sensors | Add a maintenance record. | Maintenance details appear in the selected sensor’s history. |
| ADM-036 | Sensor readings | Open readings and filter by sensor, zone, and date range. | Only readings matching all selected criteria are displayed. |
| ADM-037 | Sensor readings | Request an export for a sensor or zone. | A downloadable export contains the matching readings and correct identifiers. |
| ADM-038 | Sensor readings | Open a single reading’s export. | Export contains the selected reading and its associated sensor/zone details. |
| ADM-039 | Sensor readings | Submit or ingest a reading with invalid values or an unknown sensor. | Request is rejected with validation errors and no invalid reading is stored. |
| ADM-040 | Crop predictions | Create a crop prediction with valid zone and input data. | Prediction is saved and associated with the intended zone. |
| ADM-041 | Crop predictions | Filter predictions by farm, status, and search text. | Results match all active filters. |
| ADM-042 | Crop predictions | Submit incomplete or out-of-range prediction inputs. | Validation errors display and no prediction is created. |
| ADM-043 | Fertilizer predictions | Open fertilizer predictions for a zone with data. | Recommendation and supporting details are shown for the correct zone. |
| ADM-044 | Live monitoring | Open live monitoring with recent sensor readings. | Latest readings and connection/status indicators display for the selected zone. |
| ADM-045 | Live monitoring | Change the selected zone. | Monitoring data updates to the newly selected zone. |
| ADM-046 | Alerts | Filter alerts by severity and status. | Alert list reflects the selected severity and status. |
| ADM-047 | Alerts | Open an alert and inspect its related sensor or zone. | Alert details and related record links identify the correct entities. |
| ADM-048 | Threshold settings | Create or update a threshold with valid limits. | Threshold is saved and shown with its active state and scope. |
| ADM-049 | Recommendations | Open recommendations with crop and fertilizer data available. | Correct recommendations display and navigation between recommendation views works. |
| ADM-050 | Settings and announcements | Update an announcement’s content or publishing state, then revisit settings. | Announcement change persists; settings display the signed-in account and valid navigation links. |

## Suggested execution

Record each case as Pass, Fail, or Blocked with the test account, sample record identifiers, and any error text. Run persistence, validation, login, authorization, and export cases through Laravel feature tests where possible; use browser tests for map gestures and visual interactions. The existing [Jest admin test plan](admin-jest-test-cases.md) documents automated UI coverage and its limits.
