// ============================================================
// components/MovieFilter.jsx — Barre de filtres
// Permet de filtrer les films par titre et par note minimale
// ============================================================

import React from "react";

/**
 * MovieFilter — Composant de filtrage
 * @param {string}   searchTitle    - Valeur actuelle de la recherche titre
 * @param {Function} setSearchTitle - Modifier la recherche titre
 * @param {number}   minRating      - Note minimale actuelle
 * @param {Function} setMinRating   - Modifier la note minimale
 * @param {number}   filteredCount  - Nombre de films correspondant aux filtres
 * @param {number}   totalMovies    - Nombre total de films
 */
const MovieFilter = ({
  searchTitle,
  setSearchTitle,
  minRating,
  setMinRating,
  filteredCount,
  totalMovies,
}) => {

  /**
   * Réinitialiser tous les filtres
   */
  const resetFilters = () => {
    setSearchTitle("");
    setMinRating(0);
  };

  // Détermine si des filtres sont actifs (pour afficher le bouton reset)
  const hasActiveFilters = searchTitle !== "" || minRating > 0;

  return (
    <div className="movie-filter">
      <div className="movie-filter__header">
        <h2 className="movie-filter__title">🔍 Rechercher un film</h2>

        {/* Compteur de résultats */}
        <span className="movie-filter__count">
          {filteredCount} / {totalMovies} film{totalMovies > 1 ? "s" : ""}
        </span>
      </div>

      <div className="movie-filter__controls">
        {/* --- Filtre par titre --- */}
        <div className="movie-filter__group">
          <label htmlFor="search-title" className="movie-filter__label">
            🎬 Titre
          </label>
          <input
            id="search-title"
            type="text"
            className="movie-filter__input"
            placeholder="Rechercher un titre..."
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)} // Mise à jour en temps réel
          />
        </div>

        {/* --- Filtre par note minimale --- */}
        <div className="movie-filter__group">
          <label htmlFor="min-rating" className="movie-filter__label">
            ⭐ Note minimale : <strong>{minRating.toFixed(1)}</strong>
          </label>
          <input
            id="min-rating"
            type="range"
            className="movie-filter__range"
            min="0"
            max="10"
            step="0.5"         // Pas de 0.5 pour plus de précision
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
          />
          {/* Repères visuels du slider */}
          <div className="movie-filter__range-labels">
            <span>0</span>
            <span>5</span>
            <span>10</span>
          </div>
        </div>

        {/* --- Bouton de réinitialisation (visible uniquement si filtres actifs) --- */}
        {hasActiveFilters && (
          <button className="movie-filter__reset" onClick={resetFilters}>
            ✕ Réinitialiser les filtres
          </button>
        )}
      </div>
    </div>
  );
};

export default MovieFilter;