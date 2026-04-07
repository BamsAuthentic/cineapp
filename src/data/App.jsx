// ============================================================
// App.jsx — Composant racine avec React Router
//
// Architecture du routage :
//   BrowserRouter         → active le routage HTML5 (URL propres)
//     MoviesProvider      → contexte global partagé entre toutes les routes
//       Routes            → conteneur de toutes les routes
//         Route "/"       → HomePage (liste des films)
//         Route "/movie/:id" → MovieDetailPage (détail + trailer)
//         Route "*"       → Page 404
// ============================================================

import React from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";

import { MoviesProvider } from "./context/MoviesContext";
import HomePage from "./pages/HomePage";
import MovieDetailPage from "./pages/MovieDetailPage";
import "./index.css";

/**
 * AppHeader — En-tête persistant sur toutes les pages
 */
const AppHeader = () => (
  <header className="app__header">
    <div className="app__header-content">
      {/* Logo cliquable → retour à l'accueil via Link (sans rechargement) */}
      <Link to="/" className="app__logo" style={{ textDecoration: "none" }}>
        <span className="app__logo-icon">🎬</span>
        <span className="app__logo-text">CiNéAPP</span>
      </Link>
      <p className="app__tagline">Vos films & séries préférés</p>
    </div>
  </header>
);

/**
 * AppFooter — Pied de page persistant
 */
const AppFooter = () => (
  <footer className="app__footer">
    <p>CiNéAPP — Créé avec React ⚛️ & React Router 🔀</p>
  </footer>
);

/**
 * NotFoundPage — Page 404 : capturée par Route path="*"
 */
const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="detail__not-found">
      <span style={{ fontSize: "4rem" }}>🚫</span>
      <h2>Page introuvable (404)</h2>
      <p>Cette URL n'existe pas dans CiNéAPP.</p>
      <button className="detail__back-btn" onClick={() => navigate("/")}>
        ← Retour à l'accueil
      </button>
    </div>
  );
};

/**
 * App — Composant racine
 * Configure BrowserRouter, MoviesProvider et les Routes
 */
function App() {
  return (
    /*
     * BrowserRouter : active le routage basé sur l'historique HTML5
     * Toute la logique de navigation doit être à l'intérieur
     */
    <BrowserRouter>
      {/*
       * MoviesProvider : fournit le contexte films à TOUTES les routes
       * Ainsi HomePage et MovieDetailPage partagent la même liste
       */}
      <MoviesProvider>
        <div className="app">
          {/* En-tête affiché sur toutes les pages */}
          <AppHeader />

          <main className="app__main">
            {/*
             * Routes : rend UNIQUEMENT la route dont le path correspond à l'URL
             *
             * "/"           → HomePage
             * "/movie/:id"  → MovieDetailPage (:id = paramètre dynamique)
             * "*"           → NotFoundPage (catch-all 404)
             */}
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/movie/:id" element={<MovieDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Pied de page affiché sur toutes les pages */}
          <AppFooter />
        </div>
      </MoviesProvider>
    </BrowserRouter>
  );
}

export default App;