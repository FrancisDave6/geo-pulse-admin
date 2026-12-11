<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>Geo-Pulse | Sensor reading #{{ $readingId }}</title>
    <style>
        @page { margin: 32pt 38pt 48pt; }
        body { font-family: DejaVu Sans, sans-serif; font-size: 8.5pt; color: #263d34; line-height: 1.25; }
        table { width: 100%; border-collapse: collapse; table-layout: fixed; }
        td { vertical-align: top; overflow-wrap: break-word; }
        p { margin: 0; }
        .masthead { border-top: 4pt solid #245438; border-bottom: 1pt solid #cbd7cf; padding: 6pt 0; }
        .masthead td { vertical-align: middle; }
        .logo-cell { width: 16%; }
        .balance-cell { width: 16%; }
        .masthead img { width: 68pt; height: auto; }
        .project { width: 68%; text-align: center; }
        .project-name { font-family: DejaVu Serif, serif; font-size: 20pt; font-weight: bold; color: #245438; margin-bottom: 5pt; }
        .project-title { font-family: DejaVu Serif, serif; font-size: 8.5pt; font-weight: bold; line-height: 1.5; letter-spacing: .2pt; }
        .eyebrow { font-size: 7pt; letter-spacing: 1.5pt; color: #65806d; font-weight: bold; margin-top: 9pt; }
        h1 { font-size: 20pt; color: #173f2a; margin: 3pt 0 5pt; line-height: 1.2; }
        .reference { font-size: 8pt; color: #708077; margin-bottom: 7pt; }
        .section { font-size: 8pt; color: #245438; font-weight: bold; letter-spacing: 1pt; margin: 8pt 0 4pt; }
        .details { background: #f3f6f2; border: 1pt solid #dce5dc; }
        .details td { padding: 3pt 11pt; width: 50%; }
        .label { font-size: 7pt; color: #718075; margin-bottom: 3pt; }
        .value { font-size: 9pt; font-weight: bold; color: #283e30; }
        .measurements th { text-align: left; background: #245438; color: #fff; font-size: 8pt; padding: 5pt 11pt; }
        .measurements td { padding: 3pt 11pt; border-bottom: 1pt solid #e2e9e1; }
        .measurements .number { font-size: 11pt; font-weight: bold; }
        .unit { color: #718075; font-size: 8pt; }
        .ranges td { padding: 2pt 7pt; font-size: 7pt; border-bottom: 1pt solid #e2e9e1; }
        .quality { margin-top: 9pt; border-left: 3pt solid #b5a065; padding: 5pt 10pt; font-size: 8pt; }
        .note { font-size: 7pt; color: #718075; margin-top: 6pt; }
        .footer { position: fixed; bottom: -28pt; left: 0; right: 0; border-top: 1pt solid #dce5dc; padding-top: 7pt; font-size: 6.5pt; color: #718075; }
        tr { page-break-inside: avoid; }
    </style>
</head>
<body>
    <div class="masthead">
        <table><tr>
            <td class="logo-cell"><img src="{{ $geoPulseLogo }}" alt="Geo-Pulse logo"></td>
            <td class="project">
                <p class="project-name">Geo-Pulse</p>
                <p class="project-title">AN IOT-BASED INTELLIGENT PLATFORM<br>FOR COMPARATIVE ANALYSIS OF DIVERSE<br>SOIL GEOLOGIES AND NUTRIENT DENSITIES</p>
            </td>
            <td class="balance-cell"></td>
        </tr></table>
    </div>
    <p class="eyebrow">FIELD TELEMETRY / INDIVIDUAL READING</p>
    <h1>Soil parameter report</h1>
    <p class="reference">Record GP-{{ str_pad((string) $readingId, 6, '0', STR_PAD_LEFT) }} &nbsp; / &nbsp; Generated {{ $generatedAt }}</p>
    @foreach ($readings as $reading)
        <table class="details">
            <tr><td><p class="label">FARM / FIELD</p><p class="value">{{ $reading->zone?->farm?->farm_name ?? 'Not assigned' }}</p></td><td><p class="label">ZONE</p><p class="value">{{ $reading->zone?->name ?? 'Not assigned' }}</p></td></tr>
            <tr><td><p class="label">SENSOR</p><p class="value">{{ $reading->sensorDevice?->sensor_code ?? 'Not available' }}</p></td><td><p class="label">DATA SOURCE</p><p class="value">{{ $reading->data_source ?? 'Not available' }}</p></td></tr>
            <tr><td><p class="label">RECORDED AT (UTC)</p><p class="value">{{ $reading->recorded_at?->copy()->utc()->format('M d, Y | H:i:s') ?? 'Not available' }}</p></td><td><p class="label">RECEIVED AT (UTC)</p><p class="value">{{ $reading->created_at?->copy()->utc()->format('M d, Y | H:i:s') ?? 'Not available' }}</p></td></tr>
        </table>
        <p class="section">01 / SOIL &amp; ENVIRONMENT</p>
        <table class="measurements">
            <thead><tr><th style="width: 35%;">Parameter</th><th style="width: 20%;">Reading</th><th style="width: 15%;">Unit</th><th>Remark</th></tr></thead>
            <tbody>
            @foreach ([['Soil acidity', $reading->ph, 'pH'], ['Soil moisture', $reading->soil_moisture, '%'], ['Soil temperature', $reading->soil_temperature, '°C'], ['Air temperature', $reading->air_temperature, '°C'], ['Relative humidity', $reading->humidity, '%']] as [$label, $value, $unit])
                <tr><td>{{ $label }}</td><td class="number">{{ $value === null ? '—' : number_format($value, 1) }}</td><td class="unit">{{ $unit }}</td><td>{{ $unit === 'pH' ? \App\Support\SoilParameterRemarks::classify('ph', $value) : '—' }}</td></tr>
            @endforeach
            </tbody>
        </table>
        <p class="section">02 / NUTRIENT PROFILE</p>
        <table class="measurements">
            <thead><tr><th style="width: 35%;">Nutrient</th><th style="width: 20%;">Reading</th><th style="width: 15%;">Unit</th><th>Remark</th></tr></thead>
            <tbody>
            @foreach ([['Nitrogen (N)', 'nitrogen'], ['Phosphorus (P)', 'phosphorus'], ['Potassium (K)', 'potassium']] as [$label, $parameter])
                <tr><td>{{ $label }}</td><td class="number">{{ $reading->{$parameter} ?? '—' }}</td><td class="unit">ppm</td><td>{{ \App\Support\SoilParameterRemarks::classify($parameter, $reading->{$parameter}) }}</td></tr>
            @endforeach
            </tbody>
        </table>
        <p class="section">03 / CLASSIFICATION REFERENCE</p>
        <table class="ranges">
            <tr><td style="width: 22%;"><strong>Soil pH</strong></td><td>Acidic: &lt; 6.6 &nbsp; / &nbsp; Neutral: 6.6&ndash;7.0 &nbsp; / &nbsp; Alkaline: &gt; 7.0</td></tr>
            <tr><td><strong>Nitrogen (N)</strong></td><td>Low: 0&ndash;30 &nbsp; / &nbsp; Medium: &gt; 30&ndash;60 &nbsp; / &nbsp; High: &gt; 60 ppm</td></tr>
            <tr><td><strong>Phosphorus (P)</strong></td><td>Low: 0&ndash;13 &nbsp; / &nbsp; Medium: &gt; 13&ndash;40 &nbsp; / &nbsp; High: &gt; 40 ppm</td></tr>
            <tr><td><strong>Potassium (K)</strong></td><td>Low: 0&ndash;80 / Medium: &gt; 80&ndash;120 / High: &gt; 120&ndash;160 / Very High: &gt; 160 ppm</td></tr>
        </table>
        <p class="note">Remarks use the project reference ranges above. Unavailable or invalid values are not classified. A dash indicates an unavailable measurement or a parameter without a reference range. These are sensor readings, not laboratory test results.</p>
        <div class="quality"><strong>Data quality:</strong> {{ $reading->is_valid ? 'Valid' : 'Flagged / not validated' }} &nbsp; | &nbsp; <strong>Reading status:</strong> {{ $reading->reading_status ?? 'Not available' }}</div>
    @endforeach
    <div class="footer">GEO-PULSE &nbsp; / &nbsp; SOIL MONITORING<br>System-generated sensor record. Values represent a single measurement at the recorded time.</div>
</body>
</html>
