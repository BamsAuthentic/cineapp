// ============================================================
// pages/HomePage.jsx — Page d'accueil (route "/")
// Affiche les filtres, la liste des films et le bouton d'ajout
// Utilise le contexte global pour accéder aux données films
// ============================================================

import React, { useState } from "react";
import MovieFilter from "../components/MovieFilter";
import MovieList from "../components/MovieList";
import AddMovieForm from "../components/AddMovieForm";
import { useMoviesContext } from "../context/MoviesContext";

/**
 * HomePage — Page principale listant tous les films
 * Route : "/"
 */
const HomePage = () => {
  // Récupérer les données et fonctions depuis le contexte global
  const {
    filteredMovies,
    searchTitle,
    setSearchTitle,
    minRating,
    setMinRating,
    addMovie,
    totalMovies,
    filteredCount,
  } = useMoviesContext();

  // État local : afficher ou masquer le modal d'ajout
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="page-home">
      {/* --- Bouton Ajouter un film (en haut à droite) --- */}
      <div className="page-home__actions">
        <button
          className="app__add-btn"
          onClick={() => setShowModal(true)}
        >
          <span>+</span> Ajouter un film
        </button>
      </div>

      {/* --- Composant de filtrage --- */}
      <MovieFilter
        searchTitle={searchTitle}
        setSearchTitle={setSearchTitle}
        minRating={minRating}
        setMinRating={setMinRating}
        filteredCount={filteredCount}
        totalMovies={totalMovies}
      />

      {/* --- Grille des films filtrés --- */}
      <MovieList movies={filteredMovies} searchTitle={searchTitle} />

      {/* --- Modal d'ajout --- */}
      {showModal && (
        <div
          className="modal-overlay"
          onClick={(e) => {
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
    </div>
  );
};

export default HomePage;