<?php

namespace App\Http\Middleware;

use App\Models\FarmerProfile;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Symfony\Component\HttpFoundation\Response;

class AuthenticateSupabaseFarmer
{
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();
        $supabaseUrl = rtrim((string) config('services.supabase.url'), '/');
        $publishableKey = (string) config('services.supabase.publishable_key');

        abort_if($token === null || $supabaseUrl === '' || $publishableKey === '', 401, 'Farmer authentication is not configured.');

        $response = Http::acceptJson()
            ->withHeaders(['apikey' => $publishableKey])
            ->withToken($token)
            ->timeout(5)
            ->get($supabaseUrl.'/auth/v1/user');

        abort_unless($response->successful() && is_string($response->json('id')), 401, 'Invalid or expired farmer session.');

        $farmer = FarmerProfile::query()
            ->where('auth_user_id', $response->json('id'))
            ->where('status', 'active')
            ->first();

        abort_unless($farmer instanceof FarmerProfile, 403, 'No active farmer profile is linked to this account.');

        $request->attributes->set('farmer', $farmer);

        return $next($request);
    }
}
