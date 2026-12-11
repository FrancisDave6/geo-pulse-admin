# Admin UI test cases with Jest

## Setup

The Jest test dependencies are declared in `package.json`. Install them and update the lockfile:

```bash
npm install
```

Run all Jest tests:

```bash
npm run test:jest
```

Run tests in watch mode while editing:

```bash
npm run test:jest -- --watch
```

Run one test file:

```bash
npm run test:jest -- resources/js/components/map/MapFilters.test.tsx
```

## Implemented Jest coverage

The automated suites exercise all 17 top-level admin areas and use the recommended 130-scenario list as the master test plan. They cover visible data, empty states, filters, key links, and selected form interactions. Jest mocks Inertia requests, so these tests verify the React UI's request intent; they do not verify Laravel validation, authorization, database writes, or real authentication.

| Test file                                           | Coverage                                                                                  |
| --------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `resources/js/components/map/MapFilters.test.tsx`   | Farm/crop options, filter callbacks, search, status toggles, reset, and show-all actions. |
| `resources/js/pages/Farms/Index.test.tsx`           | Farm/zone rendering, accordion expand/collapse, and search navigation.                    |
| `resources/js/pages/Alerts/Index.test.tsx`          | Alert details and severity/status filter submission.                                      |
| `resources/js/pages/Sensors/Index.test.tsx`         | Status summary, empty state, and search/status/farm filter submission.                    |
| `resources/js/pages/CropPredictions/Index.test.tsx` | Empty state and search/status/farm filter submission.                                     |

| `resources/js/pages/AdminListModules.test.tsx` | Announcements, Reports, Fertilizer Predictions, Sensor Readings, and Threshold Settings: empty states and filter submissions. |
| `resources/js/pages/AdminRemainingModules.test.tsx` | Authentication, Dashboard, GIS map, Live Monitoring, Recommendations, Farmers, Zone Registration, and Settings smoke/interaction checks. |

The Jest suites currently contain **134 tests** across 7 suites. The 130-item plan describes scenario categories; parameterized values (for example, status choices and severity/status combinations) create multiple Jest tests for some plan items. Tests cover filters, reset behavior, navigation, populated rows, zone registration request intent, and sign-in request intent.

## Mapping to the recommended 130-case plan

The IDs below identify scenarios with existing Jest UI coverage. A listed ID means the UI portion is tested; it does not imply a backend write or real authentication was tested. Scenarios not listed remain planned until a test is added.

| Module                   | Jest cases currently covered                                                                | Still needs feature/browser coverage                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Authentication           | AUTH-001, AUTH-005; sign-in request intent                                                  | AUTH-002, AUTH-003, AUTH-006 require real session/auth behavior; AUTH-004 server validation             |
| Dashboard                | DASH-001 (dashboard sections render with empty record props)                                | DASH-002–008 require assertions on real child data, explicit empty states, and backend failure handling |
| GIS / Map                | GIS-001, GIS-003–005, GIS-008 filter controls and reset callbacks                           | GIS-002, GIS-006 need real map interaction; GIS-007 page-level no-match behavior                        |
| Farm Management          | FARM-001, FARM-004, FARM-006–008                                                            | FARM-002–003 require persistence and server validation; FARM-005 no-result response                     |
| Zone Management          | ZONE-001, ZONE-004–006; ZONE-002 route request intent                                       | ZONE-002 persistence, ZONE-003/007/009 validation and boundary persistence, ZONE-008 edit update        |
| Sensor Monitoring        | SENSOR-002–005 (summary, filter request, empty state)                                       | SENSOR-001/006 populated association contract and SENSOR-007 full filter result/reset behavior          |
| Sensor Readings          | READ-001–008 UI filter requests, date ranges, reset, export link, and displayed readings    | Server-filtered results and persisted reading data                                                      |
| Crop Predictions         | CROP-002–003 filter request, CROP-005 empty state, CROP-007 reset request                   | CROP-001/004 populated recommendation detail; CROP-006 server result behavior                           |
| Fertilizer Predictions   | FERT-002–003, FERT-005–006 filters, populated row, reset                                    | FERT-001/004 complete guidance and server-filtered result assertions                                    |
| Live Monitoring          | LIVE-003, LIVE-005 zone filter and empty state                                              | LIVE-002/004 populated telemetry, LIVE-006 polling, LIVE-007 connection interruption                    |
| Alerts                   | ALERT-001, ALERT-003–004, ALERT-006–007 including combined filters and reset                | ALERT-002 full detail route and ALERT-005 association integrity                                         |
| Threshold Settings       | THRESH-001, THRESH-005–006 list, active filter, empty state                                 | THRESH-002–004/007 create-update validation and persistence                                             |
| Reports                  | REP-001–004, REP-006 list, search/type filter, populated row, empty state                   | REP-005 opening report and REP-007 result reset                                                         |
| Announcements            | ANN-001, ANN-005–006, ANN-008 list, publishing/priority filters, populated row, empty state | ANN-002–004 creation and validation; ANN-007 publishing update                                          |
| Recommendations          | REC-001–006 interface, tabs, empty state, populated crop/fertilizer rows, navigation        | Server-generated recommendation correctness                                                             |
| Farmer Management        | FARMER-001–002, FARMER-004, FARMER-006 list, search request, populated profile, empty state | FARMER-003 identifier search and FARMER-005 full profile route                                          |
| Settings                 | SET-001–004 render, account display/fallback, threshold navigation                          | SET-005 persisted account reload behavior                                                               |
| Cross-module integration | None in Jest                                                                                | INT-001–010 require Laravel feature tests and/or browser testing across real requests                   |

Cases involving login sessions, persistence, validation responses, API failures, telemetry polling, and cross-module writes should be implemented as Laravel feature tests where possible. Use browser end-to-end tests for map gestures and navigation that depend on a real browser environment. MSW is optional for client-side fetch APIs; the current admin pages use Inertia, so the existing Jest route mocks fit their UI tests.

Run the full suite to see per-file `PASS` lines and totals:

```bash
npm run test:jest -- --runInBand
```

Run Laravel feature tests separately to verify actual requests and persistence:

```bash
php artisan test --compact
```

## Test case checklist by admin module

| Module                 | Test cases to automate                                                                                                               |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Authentication         | **Covered:** sign-in form, password visibility, and mocked sign-in request. Add real auth and logout flows in Laravel/browser tests. |
| Dashboard              | **Covered:** dashboard sections render with empty records. Add value/error assertions using real child components.                   |
| GIS map                | **Covered:** filter controls, empty-map rendering, populated map props. Add marker selection and browser map coverage.               |
| Farms                  | **Covered:** farm/zone rendering, accordion, and search navigation. Add empty state and link targets.                                |
| Zones                  | **Covered:** registration form, farm selection, boundary editor, mocked save request. Add server validation/persistence tests.       |
| Sensors                | **Covered:** summary, empty state, and search/status/farm filters. Add populated rows and lifecycle actions.                         |
| Sensor readings        | **Covered:** empty state and reading filter submission. Add date/export and invalid-reading behavior.                                |
| Crop predictions       | **Covered:** empty state and search/status/farm filters. Add populated results and create validation.                                |
| Fertilizer predictions | **Covered:** empty state and search/status/farm filters. Add populated results and form behavior.                                    |
| Live monitoring        | **Covered:** empty state and zone filter submission. Add polling and populated telemetry.                                            |
| Alerts                 | **Covered:** alert details and severity/status filters. Add reset and remove confirmation.                                           |
| Threshold settings     | **Covered:** empty state and active-state filtering. Add create/edit and farm/global cases.                                          |
| Reports                | **Covered:** empty state and report type/search filters. Add populated reports and deletion confirmation.                            |
| Announcements          | **Covered:** empty state and publishing/priority filters. Add create/edit/publish flows.                                             |
| Recommendations        | **Covered:** empty crop recommendations and tab link. Add populated crop and fertilizer results.                                     |
| Farmers                | **Covered:** empty state and search navigation. Add profile rows and creation validation.                                            |
| Settings               | **Covered:** account details and threshold link. Add account variants and other navigation links.                                    |

Use React Testing Library to assert what an admin sees and does. For true end-to-end module testing, add Laravel feature tests for validation, permissions, persistence, and database behavior; Jest tests the React interface and the Inertia requests it intends to make.
