<?php

use App\Http\Middleware\AuthenticateSupabaseFarmer;
use App\Http\Middleware\EnsureSchoolAdmin;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;

if (($_ENV['VERCEL'] ?? $_SERVER['VERCEL'] ?? getenv('VERCEL')) === '1') {
    foreach ([
        'APP_PACKAGES_CACHE' => 'packages.php',
        'APP_SERVICES_CACHE' => 'services.php',
    ] as $key => $filename) {
        $cachePath = $_ENV[$key] ?? $_SERVER[$key] ?? getenv($key);

        if ($cachePath === false || $cachePath === null || $cachePath === '') {
            $cachePath = sys_get_temp_dir().DIRECTORY_SEPARATOR.'geo-pulse-'.$filename;
        }

        $_ENV[$key] = $cachePath;
        $_SERVER[$key] = $cachePath;
        putenv($key.'='.$cachePath);
    }
}

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'school-admin' => EnsureSchoolAdmin::class,
            'supabase-farmer' => AuthenticateSupabaseFarmer::class,
        ]);
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
        $middleware->redirectGuestsTo(fn (Request $request): string => route('login'));
        $middleware->redirectUsersTo(fn (Request $request): string => route('dashboard'));
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => true,
        );

        $exceptions->render(function (\Throwable $exception, Request $request) {
            error_log(sprintf(
                '[Laravel] %s: %s at %s:%d',
                $exception::class,
                $exception->getMessage(),
                $exception->getFile(),
                $exception->getLine(),
            ));

            return new JsonResponse(['error' => 'Internal server error'], 500);
        });
    })->create();
