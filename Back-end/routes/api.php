<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes — IntarNet Stock
|--------------------------------------------------------------------------
*/

// Public routes
Route::post('/check-identifiant', [AuthController::class, 'checkIdentifiant']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Protected routes (Sanctum)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Future routes — stock, commandes, fournisseurs, finances...
    // Route::apiResource('produits', ProduitController::class);
    // Route::apiResource('commandes', CommandeController::class);
    // Route::apiResource('fournisseurs', FournisseurController::class);
});
