<?php

namespace App\Http\Controllers;

use App\Models\Publisher;
use Illuminate\Http\Request;

class PublisherController extends Controller
{
    // Menampilkan semua data publisher
    public function index()
    {
        return response()->json(Publisher::all(), 200);
    }

    // Menambahkan publisher
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'nullable|string',
        ]);

        $publisher = Publisher::create($validated);

        return response()->json($publisher, 201);
    }

    // Menampilkan detail publisher
    public function show(string $id)
    {
        $publisher = Publisher::findOrFail($id);

        return response()->json($publisher, 200);
    }

    // Memperbarui publisher
    public function update(Request $request, string $id)
    {
        $publisher = Publisher::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'nullable|string',
        ]);

        $publisher->update($validated);

        return response()->json($publisher, 200);
    }

    // Menghapus publisher
    public function destroy(string $id)
    {
        $publisher = Publisher::findOrFail($id);
        $publisher->delete();

        return response()->json([
            'message' => 'Data penerbit berhasil dihapus'
        ], 200);
    }
}
