// ============================================================
// components/MovieCard.jsx — Carte individuelle d'un film
// Cliquable : redirige vers /movie/:id via React Router
// Affiche : affiche, titre, description, note étoilée
// ============================================================

import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import du composant Link

/**
 * Génère les étoiles en fonction de la note (sur 10)
 * @param {number} rating - Note entre 0 et 10
 */
const StarRating = ({ rating }) => {
  // Convertir la note /10 en étoiles /5
  const stars = Math.round(rating / 2);

  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`star ${star <= stars ? "star--filled" : "star--empty"}`}
        >
          ★
        </span>
      ))}
      <span className="rating-number">{rating.toFixed(1)}/10</span>
    </div>
  );
};

/**
 * MovieCard — Composant carte d'un film
 * @param {Object} movie - Objet film { id, title, description, posterUrl, rating }
 */
const MovieCard = ({ movie }) => {
  // État local : image chargée ou erreur
  const [imgError, setImgError] = useState(false);

  // --- Image de remplacement si l'URL est invalide ---
  const handleImgError = () => setImgError(true);

  return (
    // Link remplace <a href> : navigation sans rechargement de page
    // to="/movie/1" → route dynamique définie dans App.jsx
    <Link to={`/movie/${movie.id}`} className="movie-card" style={{ textDecoration: "none" }}>
      {/* --- Affiche du film --- */}
      <div className="movie-card__poster-wrapper">
        {imgError ? (
          // Placeholder si l'image ne charge pas
          <div className="movie-card__poster-placeholder">
            <span></span>
            <p>Affiche indisponible</p>
          </div>
        ) : (
          <img
            src={movie.posterUrl}
            alt={`Affiche de ${movie.title}`}
            className="movie-card__poster"
            onError={handleImgError}
            loading="lazy" // Chargement différé pour les performances
          />
        )}

        {/* Badge de note superposé sur l'affiche */}
        <div className="movie-card__badge">
          {movie.rating.toFixed(1)}
        </div>
      </div>

      {/* --- Informations du film --- */}
      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>

        {/* Étoiles visuelles */}
        <StarRating rating={movie.rating} />

        {/* Description tronquée */}
        <p className="movie-card__description">{movie.description}</p>
      </div>
    </Link>
  );
};

export default MovieCard;