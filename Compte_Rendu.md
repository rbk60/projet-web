# Compte Rendu – Application Web de Gestion de Notes Personnelles

<div class="header-info">
  <p><strong>Nom de l'étudiant :</strong> Ranim (À compléter)</p>
  <p><strong>Classe :</strong> CPI2</p>
  <p><strong>Année :</strong> 2025/2026</p>
</div>

---

## 1. Introduction
Ce projet consiste en la réalisation d'une application web full-stack permettant à un utilisateur de gérer ses notes personnelles. L'objectif principal était de mettre en pratique les concepts de développement backend avec **Laravel** (création d'une API REST) et de développement frontend avec **React** (interface dynamique), tout en gérant l'authentification sécurisée des utilisateurs via **Laravel Sanctum**. L'application propose des fonctionnalités complètes de type CRUD (Création, Lecture, Mise à jour, Suppression) pour les notes, avec un design responsive conçu à l'aide de **Tailwind CSS**.

## 2. Architecture Technique
L'application repose sur une architecture client-serveur séparée :
- **Backend (Laravel) :** Fonctionne comme une API REST. Il interagit avec la base de données (SQLite/MySQL) via l'ORM Eloquent. Il expose des endpoints sécurisés pour l'authentification et la gestion des notes.
- **Frontend (React) :** Interface utilisateur Single Page Application (SPA). Il consomme l'API via Axios pour envoyer et récupérer les données, sans rechargement de page.
- **Communication :** Les deux parties communiquent exclusivement au format JSON. L'authentification est gérée par des tokens (Bearer Token) transmis dans les headers HTTP de chaque requête nécessitant une autorisation.

*Justification des choix :*
- La séparation frontend/backend permet une meilleure évolutivité.
- React et ses hooks (`useState`, `useEffect`, `useContext`) offrent une excellente réactivité de l'interface.
- Laravel permet un développement rapide et robuste de l'API avec des outils intégrés comme Sanctum et Eloquent.

<div class="image-placeholder">Capture de la page de connexion / inscription</div>
<br>
<div class="image-placeholder">Capture de la liste des notes avec filtres</div>
<br>
<div class="image-placeholder">Capture du formulaire d'ajout / modification</div>
<br>
<div class="image-placeholder">Capture de la boîte de confirmation de suppression</div>

## 4. Extraits de Code Pertinents

### Laravel : `NoteController@store`
```php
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
```

### React : Utilisation d'Axios pour l'ajout
```javascript
const handleAddNote = async (data) => {
  try {
    await api.post('/notes', data);
    toast.success('Note créée avec succès');
    setIsFormOpen(false);
    fetchNotes(); // Rechargement de la liste
  } catch (error) {
    toast.error('Erreur lors de la création');
  }
};
```

### React : Configuration Axios avec Token
```javascript
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 5. Difficultés Rencontrées et Solutions
- **Gestion du Token et Sécurité :** Maintenir l'état de l'utilisateur à travers les rechargements de page a été géré en stockant le token dans le `localStorage` et en créant un contexte global (`AuthContext`).
- **Problèmes de CORS :** La communication entre le port de React (5173) et celui de Laravel (8000) entraînait des blocages. La configuration des règles CORS dans Laravel (via `config/cors.php` ou `bootstrap/app.php`) a permis d'autoriser les requêtes.
- **Mise à jour de l'interface :** Après une opération de suppression ou d'ajout, l'interface devait se mettre à jour sans rafraîchissement. La solution a été de rappeler la fonction `fetchNotes()` pour synchroniser l'état local avec la base de données.

## 6. Tests Manuels
| Action | Données / Contexte | Résultat Attendu | Résultat Obtenu |
|--------|---------------------|------------------|-----------------|
| Connexion | Email + MDP corrects | Redirection vers /notes, Token stocké | ✅ Succès |
| Connexion | MDP erroné | Affichage d'un message d'erreur | ✅ Succès |
| Ajout de Note | Titre vide | Le formulaire bloque la soumission | ✅ Succès |
| Ajout de Note | Titre + Priorité | Note ajoutée, apparition dans la liste | ✅ Succès |
| Suppression | Clic sur "Supprimer" | La note disparait de la liste | ✅ Succès |
| Filtrage | Sélection "Haute" | Seules les notes "Haute" s'affichent | ✅ Succès |

## 7. Bilan et Évolutions
Ce projet a été très formateur. Il m'a permis de comprendre concrètement le cycle de vie d'une requête HTTP, la gestion des états globaux en React et la sécurisation d'une API avec Laravel Sanctum.
L'application remplit tous les critères du cahier des charges, y compris le bonus (filtrage par priorité et recherche).

**Pistes d'amélioration futures :**
1. Ajouter un système d'étiquettes (tags) multiples par note pour une meilleure organisation.
2. Permettre le partage d'une note en mode "lecture seule" via un lien public.
3. Implémenter le drag-and-drop pour réorganiser manuellement les notes.
