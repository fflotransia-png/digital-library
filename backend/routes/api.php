<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\AuthorController;
use App\Http\Controllers\PublisherController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\BookController;
use App\Http\Controllers\LoanController;

// Login admin
Route::post('/login', [AuthController::class, 'login']);

// GET data buku dan anggota tanpa login (kebutuhan Modul 10)
Route::get('/books', [BookController::class, 'index']);
Route::get('/members', [MemberController::class, 'index']);

// Endpoint yang membutuhkan token Sanctum
Route::middleware('auth:sanctum')->group(function () {

    // Informasi admin
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Logout
    Route::post('/logout', [AuthController::class, 'logout']);

    // CRUD perpustakaan selain GET daftar buku dan anggota
    Route::apiResource('members', MemberController::class)->except(['index']);
    Route::apiResource('authors', AuthorController::class);
    Route::apiResource('publishers', PublisherController::class);
    Route::apiResource('books', BookController::class)->except(['index']);
    Route::apiResource('loans', LoanController::class);

});
