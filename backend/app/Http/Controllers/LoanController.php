<?php

namespace App\Http\Controllers;

use App\Models\Loan;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LoanController extends Controller
{
    // Menampilkan semua data peminjaman
    public function index()
    {
        $loans = Loan::with(['member', 'book'])->get();

        return response()->json($loans, 200);
    }

    // Menambahkan peminjaman
    public function store(Request $request)
    {
        $validated = $request->validate([
            'member_id' => 'required|exists:members,id',
            'book_id' => 'required|exists:books,id',
            'loan_date' => 'required|date',
            'return_date' => 'nullable|date|after_or_equal:loan_date',
        ]);

        $loan = DB::transaction(function () use ($validated) {
            $book = Book::where('id', $validated['book_id'])
                ->lockForUpdate()
                ->firstOrFail();

            if (empty($validated['return_date'])) {
                if ($book->stok < 1) {
                    abort(422, 'Stok buku tidak tersedia');
                }

                $book->decrement('stok');
            }

            return Loan::create($validated);
        });

        return response()->json([
            'message' => 'Data peminjaman berhasil ditambahkan',
            'data' => $loan->load(['member', 'book'])
        ], 201);
    }

    // Menampilkan detail peminjaman
    public function show(string $id)
    {
        $loan = Loan::with(['member', 'book'])->findOrFail($id);

        return response()->json($loan, 200);
    }

    // Mengubah data peminjaman
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'member_id' => 'required|exists:members,id',
            'book_id' => 'required|exists:books,id',
            'loan_date' => 'required|date',
            'return_date' => 'nullable|date|after_or_equal:loan_date',
        ]);

        $loan = DB::transaction(function () use ($validated, $id) {
            $loan = Loan::where('id', $id)
                ->lockForUpdate()
                ->firstOrFail();

            $oldBookId = $loan->book_id;
            $newBookId = $validated['book_id'];

            $oldActive = is_null($loan->return_date);
            $newActive = empty($validated['return_date']);

            if ($oldActive && (!$newActive || $oldBookId != $newBookId)) {
                Book::where('id', $oldBookId)->increment('stok');
            }

            if ($newActive && (!$oldActive || $oldBookId != $newBookId)) {
                $newBook = Book::where('id', $newBookId)
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($newBook->stok < 1) {
                    abort(422, 'Stok buku tidak tersedia');
                }

                $newBook->decrement('stok');
            }

            $loan->update($validated);

            return $loan;
        });

        return response()->json([
            'message' => 'Data peminjaman berhasil diperbarui',
            'data' => $loan->load(['member', 'book'])
        ], 200);
    }

    // Menghapus data peminjaman
    public function destroy(string $id)
    {
        DB::transaction(function () use ($id) {
            $loan = Loan::where('id', $id)
                ->lockForUpdate()
                ->firstOrFail();

            if (is_null($loan->return_date)) {
                Book::where('id', $loan->book_id)->increment('stok');
            }

            $loan->delete();
        });

        return response()->json([
            'message' => 'Data peminjaman berhasil dihapus'
        ], 200);
    }
}
