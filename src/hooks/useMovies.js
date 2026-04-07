// ============================================================
// hooks/useMovies.js — Hook personnalisé de gestion des films
// Centralise toute la logique : ajout, filtrage, état global
// ============================================================

import { useState, useMemo } from "react";
import { initialMovies } from "../data/usemovies";

/**
 * useMovies — Hook personnalisé
 * Retourne : movies filtrés, fonctions d'ajout et de filtrage
 */
const useMovies = () => {
  // --- État : liste complète des films ---
  const [movies, setMovies] = useState(initialMovies);

  // --- État : texte de recherche par titre ---
  const [searchTitle, setSearchTitle] = useState("");

  // --- État : note minimale pour le filtrage ---
  const [minRating, setMinRating] = useState(0);

  /**
   * Ajouter un nouveau film à la liste
   * @param {Object} newMovie - { title, description, posterUrl, rating }
   */
  const addMovie = (newMovie) => {
    const movieWithId = {
      ...newMovie,
      id: Date.now(), // Identifiant unique basé sur le timestamp
      rating: parseFloat(newMovie.rating), // S'assurer que la note est un nombre
    };
    setMovies((prev) => [movieWithId, ...prev]); // Ajouter en tête de liste
  };

  /**
   * Liste filtrée calculée avec useMemo pour optimiser les performances.
   * Se recalcule uniquement quand movies, searchTitle ou minRating changent.
   */
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      // Vérification du titre (insensible à la casse)
      const matchTitle = movie.title
        .toLowerCase()
        .includes(searchTitle.toLowerCase());

      // Vérification de la note minimale
      const matchRating = movie.rating >= minRating;

      return matchTitle && matchRating;
    });
  }, [movies, searchTitle, minRating]);

  // Retourner les données et les fonctions nécessaires aux composants
  return {
    filteredMovies,   // Films après filtrage
    searchTitle,      // Valeur actuelle de la recherche
    setSearchTitle,   // Modifier la recherche par titre
    minRating,        // Note minimale actuelle
    setMinRating,     // Modifier la note minimale
    addMovie,         // Ajouter un film
    totalMovies: movies.length,           // Nombre total de films
    filteredCount: filteredMovies.length, // Nombre de films filtrés
  };
};

export default useMovies;