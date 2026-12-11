<?php

namespace App\Http\Controllers;

use App\Http\Requests\FarmerProfileRequest;
use App\Models\FarmerProfile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class FarmerProfileController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));

        return Inertia::render('Farmers/Index', [
            'farmers' => FarmerProfile::query()
                ->withCount('farms')
                ->when($search !== '', fn ($query) => $query->where(function ($query) use ($search): void {
                    $query->whereLike('full_name', "%{$search}%")->orWhereLike('municipality', "%{$search}%")->orWhereLike('province', "%{$search}%");
                }))
                ->latest()
                ->paginate(12)
                ->withQueryString(),
            'filters' => ['search' => $search],
        ]);
    }

    public function store(FarmerProfileRequest $request): RedirectResponse
    {
        FarmerProfile::query()->create($request->validated());

        return to_route('farmers.index')->with('success', 'Farmer profile added successfully.');
    }

    public function update(FarmerProfileRequest $request, FarmerProfile $farmer): RedirectResponse
    {
        $farmer->update($request->validated());

        return to_route('farmers.index')->with('success', 'Farmer profile updated successfully.');
    }

    public function destroy(FarmerProfile $farmer): RedirectResponse
    {
        if ($farmer->farms()->exists()) {
            return to_route('farmers.index')->with('error', 'This farmer still has farms assigned and cannot be removed.');
        }

        $farmer->delete();

        return to_route('farmers.index')->with('success', 'Farmer profile removed successfully.');
    }
}
