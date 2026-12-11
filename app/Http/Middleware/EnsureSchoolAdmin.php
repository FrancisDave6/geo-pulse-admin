<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureSchoolAdmin
{
    /**
     * Limit the administration workspace to the roles supported by the
     * existing public.user.role column.  Staff roles are deliberately narrow;
     * farmers continue to use the decision-support application.
     */
    public function handle(Request $request, Closure $next): Response
    {
        $role = strtolower((string) $request->user()?->getAttribute('role'));

        abort_unless(in_array($role, ['admin', 'administrator', 'teacher', 'staff'], true), 403);

        return $next($request);
    }
}
