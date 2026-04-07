// ============================================================
// components/AddMovieForm.jsx — Formulaire d'ajout de film
// Gère la validation locale avant d'appeler addMovie()
// ============================================================

import React, { useState } from "react";

// Valeurs par défaut du formulaire (état vide)
const emptyForm = {
  title: "",
  description: "",
  posterUrl: "",
  rating: "",
};

/**
 * AddMovieForm — Formulaire pour ajouter un nouveau film
 * @param {Function} addMovie   - Fonction du hook pour ajouter un film
 * @param {Function} onClose    - Fermer le formulaire (modal)
 */
const AddMovieForm = ({ addMovie, onClose }) => {
  // --- État local du formulaire ---
  const [formData, setFormData] = useState(emptyForm);

  // --- État des erreurs de validation ---
  const [errors, setErrors] = useState({});

  // --- État : formulaire soumis avec succès ---
  const [submitted, setSubmitted] = useState(false);

  /**
   * Mettre à jour un champ du formulaire
   * Utilise une seule fonction générique pour tous les champs
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  /**
   * Valider les champs du formulaire
   * @returns {boolean} - true si valide, false sinon
   */
  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Le titre est obligatoire.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "La description est obligatoire.";
    } else if (formData.description.trim().length < 20) {
      newErrors.description = "La description doit faire au moins 20 caractères.";
    }

    if (!formData.posterUrl.trim()) {
      newErrors.posterUrl = "L'URL de l'affiche est obligatoire.";
    } else if (!/^https?:\/\/.+/.test(formData.posterUrl)) {
      newErrors.posterUrl = "L'URL doit commencer par http:// ou https://";
    }

    const ratingNum = parseFloat(formData.rating);
    if (!formData.rating) {
      newErrors.rating = "La note est obligatoire.";
    } else if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 10) {
      newErrors.rating = "La note doit être entre 0 et 10.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Valide si aucune erreur
  };

  /**
   * Soumettre le formulaire
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêcher le rechargement de la page

    if (!validate()) return; // Arrêter si invalide

    // Appeler la fonction du hook pour ajouter le film
    addMovie(formData);

    // Afficher le message de succès
    setSubmitted(true);

    // Réinitialiser et fermer après 1.5 secondes
    setTimeout(() => {
      setFormData(emptyForm);
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="add-form">
      <div className="add-form__header">
        <h2 className="add-form__title"> Ajouter un film</h2>
        {/* Bouton de fermeture */}
        <button className="add-form__close" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
      </div>

      {/* --- Message de succès après soumission --- */}
      {submitted ? (
        <div className="add-form__success">
          Film ajouté avec succès !
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="add-form__form">

          {/* Champ Titre */}
          <div className="add-form__group">
            <label htmlFor="title" className="add-form__label">Titre *</label>
            <input
              id="title"
              name="title"
              type="text"
              className={`add-form__input ${errors.title ? "add-form__input--error" : ""}`}
              placeholder="Ex : Inception"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="add-form__error">{errors.title}</span>}
          </div>

          {/* Champ Description */}
          <div className="add-form__group">
            <label htmlFor="description" className="add-form__label">Description *</label>
            <textarea
              id="description"
              name="description"
              className={`add-form__textarea ${errors.description ? "add-form__input--error" : ""}`}
              placeholder="Résumé du film..."
              rows={3}
              value={formData.description}
              onChange={handleChange}
            />
            {errors.description && <span className="add-form__error">{errors.description}</span>}
          </div>

          {/* Champ URL Affiche */}
          <div className="add-form__group">
            <label htmlFor="posterUrl" className="add-form__label">URL de l'affiche *</label>
            <input
              id="posterUrl"
              name="posterUrl"
              type="url"
              className={`add-form__input ${errors.posterUrl ? "add-form__input--error" : ""}`}
              placeholder="https://..."
              value={formData.posterUrl}
              onChange={handleChange}
            />
            {errors.posterUrl && <span className="add-form__error">{errors.posterUrl}</span>}
          </div>

          {/* Champ Note */}
          <div className="add-form__group">
            <label htmlFor="rating" className="add-form__label">Note (0 - 10) *</label>
            <input
              id="rating"
              name="rating"
              type="number"
              className={`add-form__input ${errors.rating ? "add-form__input--error" : ""}`}
              placeholder="Ex : 8.5"
              min="0"
              max="10"
              step="0.1"
              value={formData.rating}
              onChange={handleChange}
            />
            {errors.rating && <span className="add-form__error">{errors.rating}</span>}
          </div>

          {/* Boutons d'action */}
          <div className="add-form__actions">
            <button type="button" className="add-form__btn add-form__btn--cancel" onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className="add-form__btn add-form__btn--submit">
               Ajouter le film
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AddMovieForm;