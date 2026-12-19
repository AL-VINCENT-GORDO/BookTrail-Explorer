<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookTrailController;
use App\Http\Controllers\BookSearchController;
use App\Http\Controllers\ShelfBookController;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

Route::get('/', [BookTrailController::class, 'index'])
    ->name('home');

Route::get('/search', [BookSearchController::class, 'index'])
    ->name('books.search');

Route::middleware('auth')->group(function () {
    Route::get('/shelf', [ShelfBookController::class, 'index'])
        ->name('shelf.index');

    Route::post('/shelf', [ShelfBookController::class, 'store'])
        ->name('shelf.store');

    Route::patch('/shelf/{shelfBook}', [ShelfBookController::class, 'update'])
        ->name('shelf.update');

    Route::delete('/shelf/{shelfBook}', [ShelfBookController::class, 'destroy'])
        ->name('shelf.destroy');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';

