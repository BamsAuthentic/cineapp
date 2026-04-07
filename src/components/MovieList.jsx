// ============================================================
// components/MovieList.jsx — Grille de cartes de films
// Affiche les films filtrés ou un message si vide
// ============================================================

import React from "react";
import MovieCard from "./MovieCard";

/**
 * MovieList — Composant liste / grille de films
 * @param {Array}  movies   - Tableau des films à afficher (déjà filtrés)
 * @param {string} searchTitle - Terme de recherche actuel (pour le message vide)
 */
const MovieList = ({ movies, searchTitle }) => {
  // --- Cas : aucun film trouvé après filtrage ---
  if (movies.length === 0) {
    return (
      <div className="movie-list__empty">
        <span className="movie-list__empty-icon">🎭</span>
        <h3>Aucun film trouvé</h3>
        {searchTitle ? (
          <p>Aucun résultat pour "<strong>{searchTitle}</strong>"</p>
        ) : (
          <p>Modifiez vos filtres ou ajoutez un nouveau film.</p>
        )}
      </div>
    );
  }

  // --- Cas normal : afficher la grille de cartes ---
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        // Chaque carte reçoit l'objet film complet
        // La key unique est essentielle pour les performances React
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;