<?php

namespace App\Http\Controllers;

use App\Models\Member;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class MemberController extends Controller
{
    // GET: Menampilkan semua data anggota
    public function index()
    {
        return response()->json(Member::all(), 200);
    }

    // POST: Menambahkan anggota baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:members,email',
            'phone' => 'required|string|max:20',
            'address' => 'nullable|string',
        ]);

        $member = Member::create($validated);

        return response()->json($member, 201);
    }

    // GET: Menampilkan detail anggota
    public function show($id)
    {
        $member = Member::findOrFail($id);

        return response()->json($member, 200);
    }

    // PUT: Memperbarui data anggota
    public function update(Request $request, $id)
    {
        $member = Member::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => [
                'required',
                'email',
                Rule::unique('members', 'email')->ignore($member->id),
            ],
            'phone' => 'required|string|max:20',
            'address' => 'nullable|string',
        ]);

        $member->update($validated);

        return response()->json($member, 200);
    }

    // DELETE: Menghapus anggota
    public function destroy($id)
    {
        $member = Member::findOrFail($id);
        $member->delete();

        return response()->json([
            'message' => 'Data anggota berhasil dihapus'
        ], 200);
    }
}
