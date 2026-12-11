# GeoPulse sensor ingestion

The ESP32 gateway sends a reading to:

`POST /api/v1/sensors/{sensor_code}/readings`

Set `GEOPULSE_SENSOR_INGESTION_KEY` in the server environment and send the same value only in the `X-GeoPulse-Device-Key` request header. Do not put that key in the farmer application, JavaScript bundle, or source control.

Example payload:

```json
{
  "zone_id": 1,
  "soil_moisture": 42.1,
  "soil_temperature": 26.4,
  "air_temperature": 30.2,
  "humidity": 74.0,
  "ph": 6.3,
  "nitrogen": 48,
  "phosphorus": 21,
  "potassium": 76,
  "recorded_at": "2026-08-21T10:30:00+08:00"
}
```

Manual sensor registration is disabled. The first authenticated reading from a new sensor code must include an existing `zone_id` from Farmlands & Zones. The server discovers the device, links it to that zone and its farm, and stores the reading in one transaction. Existing devices with no zone also require `zone_id` on their next report. Later reports may omit it; a different zone is rejected to keep historical readings separated. Inactive devices cannot submit readings.

Live Monitoring groups devices and readings by their zone. Online means the latest database row was received (`created_at`) less than 10 minutes ago; otherwise it is offline. This uses server receipt time, so a device clock error or delayed sample cannot keep a device online. Historical readings remain visible and can be exported per zone or per sensor. The scheduled connectivity refresh keeps the stored `healthy`/`offline` status consistent with this rule. Direct database integrations must populate `sensor_readings.created_at` with the server receipt time and link `sensor_id` to a `sensor_devices` row with the correct `zone_id`. Unassigned rows cannot safely be attributed to a zone and are not guessed from farm names.

Before deployment, use HTTPS, rotate the ingestion key, configure the ESP32 to retry transient failures with exponential backoff, and synchronize its clock with NTP. For production fleets, add per-device credentials and a gateway signature table through an approved schema migration.

# Farmer/mobile integration prerequisite

The current `farmer_profiles` table is not linked to authenticated `user` records. Do not expose farm data to a mobile API until a non-destructive migration adds that ownership relationship and the farmer authentication provider is chosen (Supabase Auth or Laravel-managed accounts).


## Reading ownership by zone

Every new telemetry row stores `sensor_readings.zone_id` as well as `sensor_id`. Zone history, monitoring, and CSV exports use the reading's saved zone, so changing a device assignment does not move earlier samples. One shared readings table stores all samples, indexed by `(zone_id, recorded_at)` for per-zone queries.

Apply `2026_10_10_000000_add_zone_id_to_sensor_readings_table.php` before running this version. The migration backfills existing samples using their sensor's current zone. Samples without an assigned sensor zone remain null; historical assignments cannot be reconstructed if a device was moved before this migration.

External database writers must supply the correct `zone_id` and server receipt `created_at` on every insert. Laravel ingestion fills both automatically. Example query for a zone's history:

```sql
SELECT * FROM sensor_readings WHERE zone_id = 1 ORDER BY recorded_at DESC, id DESC;
```
