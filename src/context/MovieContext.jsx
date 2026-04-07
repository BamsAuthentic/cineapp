// ============================================================
// context/MoviesContext.jsx — Contexte global React
// Partage la liste des films entre toutes les pages via Router
// Sans Context, chaque page devrait re-importer les données
// ============================================================

import React, { createContext, useContext } from "react";
import useMovies from "../hooks/useMovies";

// 1. Créer le contexte (valeur par défaut = null)
const MoviesContext = createContext(null);

/**
 * MoviesProvider — Fournisseur du contexte
 * Enveloppe toute l'application pour partager les données films
 * @param {ReactNode} children - Composants enfants
 */
export const MoviesProvider = ({ children }) => {
  // Le hook contient toute la logique métier
  const moviesData = useMovies();

  return (
    <MoviesContext.Provider value={moviesData}>
      {children}
    </MoviesContext.Provider>
  );
};

/**
 * useMoviesContext — Hook personnalisé pour consommer le contexte
 * Remplace l'usage direct de useContext(MoviesContext) dans les composants
 * @returns {Object} - Toutes les données et fonctions de useMovies
 */
export const useMoviesContext = () => {
  const context = useContext(MoviesContext);
  if (!context) {
    throw new Error("useMoviesContext doit être utilisé dans MoviesProvider");
  }
  return context;
};

export default MoviesContext;