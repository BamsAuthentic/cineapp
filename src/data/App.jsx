// ============================================================
// App.jsx — Composant racine de l'application CiNéAPP
// Orchestre tous les composants et le hook useMovies
// ============================================================

import React, { useState } from "react";
import useMovies from "./hooks/useMovies";
import MovieFilter from "./components/MovieFilter";
import MovieList from "./components/MovieList";
import AddMovieForm from "./components/AddMovieForm";
import "./index.css";

/**
 * App — Composant principal
 * Gère l'affichage du modal d'ajout et passe les props aux enfants
 */
function App() {
  // --- Hook personnalisé : toute la logique métier des films ---
  const {
    filteredMovies,
    searchTitle,
    setSearchTitle,
    minRating,
    setMinRating,
    addMovie,
    totalMovies,
    filteredCount,
  } = useMovies();

  // --- État local : modal d'ajout visible ou non ---
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app">
      {/* ===== EN-TÊTE ===== */}
      <header className="app__header">
        <div className="app__header-content">
          <div className="app__logo">
            <span className="app__logo-icon">🎬</span>
            <span className="app__logo-text">CiNéAPP</span>
          </div>
          <p className="app__tagline">Vos films & séries préférés</p>
        </div>

        {/* Bouton pour ouvrir le formulaire d'ajout */}
        <button
          className="app__add-btn"
          onClick={() => setShowModal(true)}
          aria-label="Ajouter un film"
        >
          <span>+</span> Ajouter un film
        </button>
      </header>

      {/* ===== CORPS PRINCIPAL ===== */}
      <main className="app__main">
        {/* Composant filtre (titre + note) */}
        <MovieFilter
          searchTitle={searchTitle}
          setSearchTitle={setSearchTitle}
          minRating={minRating}
          setMinRating={setMinRating}
          filteredCount={filteredCount}
          totalMovies={totalMovies}
        />

        {/* Composant liste/grille des films */}
        <MovieList movies={filteredMovies} searchTitle={searchTitle} />
      </main>

      {/* ===== MODAL D'AJOUT DE FILM ===== */}
      {showModal && (
        // Overlay sombre cliquable pour fermer le modal
        <div
          className="modal-overlay"
          onClick={(e) => {
            // Fermer uniquement si l'on clique sur l'overlay, pas sur le formulaire
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="modal-content">
            <AddMovieForm
              addMovie={addMovie}
              onClose={() => setShowModal(false)}
            />
          </div>
        </div>
      )}

      {/* ===== PIED DE PAGE ===== */}
      <footer className="app__footer">
        <p>CiNéAPP — Créé avec React ⚛️</p>
      </footer>
    </div>
  );
}

export default App;