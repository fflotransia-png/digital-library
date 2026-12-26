<?php

namespace App\Http\Controllers;

use App\Models\Author;
use Illuminate\Http\Request;

class AuthorController extends Controller
{
    // GET: Menampilkan semua author
    public function index()
    {
        return response()->json(Author::all(), 200);
    }

    // POST: Menambahkan author
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'birth_date' => 'nullable|date',
            'bio' => 'nullable|string',
        ]);

        $author = Author::create($validated);

        return response()->json($author, 201);
    }

    // GET: Menampilkan detail author
    public function show(string $id)
    {
        $author = Author::findOrFail($id);

        return response()->json($author, 200);
    }

    // PUT: Memperbarui author
    public function update(Request $request, string $id)
    {
        $author = Author::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'birth_date' => 'nullable|date',
            'bio' => 'nullable|string',
        ]);

        $author->update($validated);

        return response()->json($author, 200);
    }

    // DELETE: Menghapus author
    public function destroy(string $id)
    {
        $author = Author::findOrFail($id);
        $author->delete();

        return response()->json([
            'message' => 'Data penulis berhasil dihapus'
        ], 200);
    }
}
