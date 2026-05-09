<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@test.com',
            'password' => bcrypt('password'),
        ]);

        \App\Models\Note::create([
            'user_id' => $user->id,
            'title' => 'Ma première note',
            'content' => 'Voici le contenu de ma première note de test.',
            'priority' => 'Basse',
        ]);

        \App\Models\Note::create([
            'user_id' => $user->id,
            'title' => 'Faire les courses',
            'content' => 'Acheter du pain, du lait et des œufs.',
            'priority' => 'Haute',
        ]);

        \App\Models\Note::create([
            'user_id' => $user->id,
            'title' => 'Projet Web',
            'content' => 'Finir le backend Laravel et le frontend React.',
            'priority' => 'Moyenne',
        ]);
    }
}
