# GeoPulse farmer API

The mobile client authenticates with Supabase Auth, then sends the session access token to Laravel:

`GET /api/v1/farmer/context`

```http
Authorization: Bearer <supabase-access-token>
```

Laravel validates the token with Supabase Auth, finds the active `farmer_profiles.auth_user_id` match, and returns only that farmer's profile, farms, zones, assigned sensors, and latest readings.

Configuration required on the Laravel server:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

The publishable key is not a secret; never use a Supabase service-role or secret key in the farmer mobile app. Create a Supabase Auth account first, then link its Auth UUID to the intended farmer profile's `auth_user_id`. Accounts with no active linked profile receive no farm data.
