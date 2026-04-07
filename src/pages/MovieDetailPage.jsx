// ============================================================
// pages/MovieDetailPage.jsx — Page de détail d'un film
// Route : "/movie/:id"
// Affiche : affiche grand format, infos, description, trailer
// Bouton retour via useNavigate de React Router
// ============================================================

import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
// useParams  → lit l'id dans l'URL ("/movie/3" → { id: "3" })
// useNavigate → permet de naviguer programmatiquement

import { useMoviesContext } from "../context/MoviesContext";

/**
 * StarRating — Affiche les étoiles de notation
 */
const StarRating = ({ rating }) => {
  const stars = Math.round(rating / 2);
  return (
    <div className="detail__stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= stars ? "star star--filled" : "star star--empty"}>
          ★
        </span>
      ))}
      <span className="detail__rating-num">{rating.toFixed(1)} / 10</span>
    </div>
  );
};

/**
 * MovieDetailPage — Page détail avec bande-annonce
 * Route : "/movie/:id"
 */
const MovieDetailPage = () => {
  // --- Récupérer l'id depuis l'URL (ex: /movie/2 → id = "2") ---
  const { id } = useParams();

  // --- Hook de navigation (pour le bouton retour) ---
  const navigate = useNavigate();

  // --- Récupérer la liste complète depuis le contexte ---
  const { filteredMovies: movies } = useMoviesContext();

  // --- État : trailer affiché ou non ---
  const [trailerVisible, setTrailerVisible] = useState(false);

  // --- État : erreur image ---
  const [imgError, setImgError] = useState(false);

  // Trouver le film correspondant à l'id dans l'URL
  // parseInt car useParams retourne une string, les ids sont des nombres
  const movie = movies.find((m) => m.id === parseInt(id));

  // --- Cas : film introuvable ---
  if (!movie) {
    return (
      <div className="detail__not-found">
        <span></span>
        <h2>Film introuvable</h2>
        <p>Ce film n'existe pas ou a été supprimé.</p>
        {/* Bouton retour vers l'accueil */}
        <button className="detail__back-btn" onClick={() => navigate("/")}>
          ← Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="detail">
      {/* ===== BOUTON RETOUR ===== */}
      {/* navigate(-1) = revenir à la page précédente dans l'historique */}
      <button
        className="detail__back-btn"
        onClick={() => navigate(-1)}
        aria-label="Retour à la liste des films"
      >
        ← Retour
      </button>

      {/* ===== SECTION HERO : Affiche + Infos ===== */}
      <div className="detail__hero">
        {/* --- Affiche grand format --- */}
        <div className="detail__poster-wrap">
          {imgError ? (
            <div className="detail__poster-placeholder">
              <span></span>
              <p>Affiche indisponible</p>
            </div>
          ) : (
            <img
              src={movie.posterUrl}
              alt={`Affiche de ${movie.title}`}
              className="detail__poster"
              onError={() => setImgError(true)}
            />
          )}
        </div>

        {/* --- Informations du film --- */}
        <div className="detail__info">
          {/* Titre principal */}
          <h1 className="detail__title">{movie.title}</h1>

          {/* Métadonnées : année et genre */}
          <div className="detail__meta">
            {movie.year && (
              <span className="detail__tag detail__tag--year">
                 {movie.year}
              </span>
            )}
            {movie.genre && (
              <span className="detail__tag detail__tag--genre">
                 {movie.genre}
              </span>
            )}
          </div>

          {/* Note étoilée */}
          <StarRating rating={movie.rating} />

          {/* Ligne séparatrice */}
          <hr className="detail__divider" />

          {/* Description complète */}
          <h2 className="detail__section-title">Synopsis</h2>
          <p className="detail__description">{movie.description}</p>

          {/* Bouton pour afficher/masquer le trailer */}
          {movie.trailerUrl && (
            <button
              className="detail__trailer-btn"
              onClick={() => setTrailerVisible((prev) => !prev)}
            >
              {trailerVisible ? "▼ Masquer la bande-annonce" : "▶ Voir la bande-annonce"}
            </button>
          )}
        </div>
      </div>

      {/* ===== SECTION TRAILER ===== */}
      {/* Affichée uniquement si trailerVisible est true ET trailerUrl existe */}
      {trailerVisible && movie.trailerUrl && (
        <div className="detail__trailer-section">
          <h2 className="detail__section-title">🎬 Bande-annonce</h2>
          <div className="detail__trailer-wrapper">
            {/*
              iframe YouTube avec URL embed :
              - allow : autorise plein écran, lecture automatique
              - allowFullScreen : bouton plein écran YouTube
              - title : accessibilité
            */}
            <iframe
              src={movie.trailerUrl}
              title={`Bande-annonce de ${movie.title}`}
              className="detail__trailer-iframe"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetailPage;