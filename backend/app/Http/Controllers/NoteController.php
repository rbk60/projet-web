<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Note;

class NoteController extends Controller
{
    public function index(Request $request)
    {
        return $request->user()->notes()->orderBy('created_at', 'desc')->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:100',
            'content' => 'nullable|string',
            'priority' => 'required|in:Basse,Moyenne,Haute',
        ]);

        $note = $request->user()->notes()->create($validated);

        return response()->json($note, 201);
    }

    public function show(string $id)
    {
        // Not specifically requested but good practice
        $note = auth()->user()->notes()->findOrFail($id);
        return response()->json($note);
    }

    public function update(Request $request, string $id)
    {
        $note = $request->user()->notes()->findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:100',
            'content' => 'nullable|string',
            'priority' => 'required|in:Basse,Moyenne,Haute',
        ]);

        $note->update($validated);

        return response()->json($note);
    }

    public function destroy(Request $request, string $id)
    {
        $note = $request->user()->notes()->findOrFail($id);
        $note->delete();

        return response()->json(['message' => 'Note supprimée avec succès']);
    }
}
