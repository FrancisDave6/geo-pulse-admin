<?php

return [

    'geocoding' => [
        'url' => env('GEOCODING_URL', 'https://photon.komoot.io/api/'),
        'fallback_url' => env('GEOCODING_FALLBACK_URL', 'https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates'),
    ],

    'geopulse' => [
        'sensor_ingestion_key' => env('GEOPULSE_SENSOR_INGESTION_KEY'),
        'sensor_offline_minutes' => (int) env('GEOPULSE_SENSOR_OFFLINE_MINUTES', 5),
        'calibration_due_soon_days' => (int) env('GEOPULSE_CALIBRATION_DUE_SOON_DAYS', 30),
        'component_near_expiration_days' => (int) env('GEOPULSE_COMPONENT_NEAR_EXPIRATION_DAYS', 90),
        'device_lifecycle_alert_days' => (int) env('GEOPULSE_DEVICE_LIFECYCLE_ALERT_DAYS', 30),
    ],

    'supabase' => [
        'url' => env('SUPABASE_URL'),
        'publishable_key' => env('SUPABASE_PUBLISHABLE_KEY'),
    ],

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Resend, Postmark, AWS, and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

];
