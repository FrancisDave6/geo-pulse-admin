<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class LoginTest extends TestCase
{
    public function test_admin_can_sign_in_using_the_admin_username(): void
    {
        Schema::create('user', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->string('role');
        });

        $user = User::create([
            'name' => 'Admin',
            'email' => 'admin',
            'password' => 'admin',
            'role' => 'admin',
        ]);

        $this->post('/login', ['email' => 'admin', 'password' => 'admin'])
            ->assertSessionHasNoErrors()
            ->assertRedirect(route('dashboard'));

        $this->assertAuthenticatedAs($user);
    }

    public function test_guests_can_view_the_admin_login_page(): void
    {
        $this->get('/login')->assertOk();
    }

    public function test_guests_are_redirected_to_login_before_accessing_the_admin_panel(): void
    {
        $this->get('/')->assertRedirect(route('login'));
    }
}
