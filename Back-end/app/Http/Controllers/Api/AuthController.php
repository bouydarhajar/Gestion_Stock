<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Vérifie si un identifiant existe (pour rediriger vers inscription si besoin)
     */
    public function checkIdentifiant(Request $request)
    {
        $request->validate(['identifiant' => 'required|string']);
        $exists = User::where('identifiant', $request->identifiant)->exists();
        return response()->json(['exists' => $exists]);
    }

    /**
     * Inscription — le frontend envoie 'mot_de_passe' et 'mot_de_passe_confirmation'
     * On valide ici avec les vrais noms des champs envoyés
     */
    public function register(Request $request)
    {
        // Validation avec les noms exacts envoyés par le frontend
        $request->validate([
            'nom'                          => 'required|string|max:100',
            'prenom'                       => 'required|string|max:100',
            'identifiant'                  => 'required|string|max:50|unique:users,identifiant',
            'email'                        => 'required|email|unique:users,email',
            'mot_de_passe'                 => 'required|string|min:6',
            'mot_de_passe_confirmation'    => 'required|string|same:mot_de_passe',
            'role'                         => 'required|in:Intendant,Comptable,Directeur,Admin',
        ], [
            'nom.required'                       => 'Le nom est obligatoire.',
            'prenom.required'                    => 'Le prénom est obligatoire.',
            'identifiant.required'               => "L'identifiant est obligatoire.",
            'identifiant.unique'                 => 'Cet identifiant est déjà utilisé.',
            'email.required'                     => "L'email est obligatoire.",
            'email.unique'                       => 'Cet email est déjà utilisé.',
            'mot_de_passe.required'              => 'Le mot de passe est obligatoire.',
            'mot_de_passe.min'                   => 'Le mot de passe doit contenir au moins 6 caractères.',
            'mot_de_passe_confirmation.same'     => 'La confirmation ne correspond pas.',
            'role.required'                      => 'Le rôle est obligatoire.',
        ]);

        // Création — on mappe 'mot_de_passe' -> 'password' pour Laravel
        $user = User::create([
            'nom'         => $request->nom,
            'prenom'      => $request->prenom,
            'identifiant' => $request->identifiant,
            'email'       => $request->email,
            'password'    => Hash::make($request->mot_de_passe),
            'role'        => $request->role,
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user'  => $this->formatUser($user),
            'token' => $token,
        ], 201);
    }

    /**
     * Connexion
     */
    public function login(Request $request)
    {
        $request->validate([
            'identifiant'  => 'required|string',
            'mot_de_passe' => 'required|string',
            'role'         => 'sometimes|string',
        ]);

        $user = User::where('identifiant', $request->identifiant)->first();

        if (!$user || !Hash::check($request->mot_de_passe, $user->password)) {
            throw ValidationException::withMessages([
                'identifiant' => ['Identifiant ou mot de passe incorrect.'],
            ]);
        }

        if ($request->filled('role') && $user->role !== $request->role) {
            throw ValidationException::withMessages([
                'role' => ['Le rôle sélectionné ne correspond pas à votre compte.'],
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user'  => $this->formatUser($user),
            'token' => $token,
        ]);
    }

    /**
     * Déconnexion
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Déconnecté avec succès.']);
    }

    /**
     * Utilisateur connecté
     */
    public function me(Request $request)
    {
        return response()->json($this->formatUser($request->user()));
    }

    private function formatUser(User $user): array
    {
        return [
            'id'          => $user->id,
            'nom'         => $user->nom,
            'prenom'      => $user->prenom,
            'identifiant' => $user->identifiant,
            'email'       => $user->email,
            'role'        => $user->role,
        ];
    }
}
