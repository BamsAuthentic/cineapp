// ============================================================
// data/movies.js — Données enrichies avec trailerUrl
// Nouveaux champs : trailerUrl (embed YouTube), genre, year
// ============================================================

export const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description:
      "Dom Cobb est un voleur d'exception, capable de s'infiltrer dans les rêves des autres pour leur dérober des secrets. Recherché dans le monde entier, il se voit offrir une chance de rédemption : implanter une idée dans l'esprit d'une cible. Mais cette mission, l'impossible, a un prix.",
    posterUrl: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    rating: 9.0,
    genre: "Science-Fiction / Thriller",
    year: 2010,
    // URL YouTube intégrée (format embed)
    trailerUrl: "https://www.youtube.com/embed/YoHD9XEInc0",
  },
  {
    id: 2,
    title: "Interstellar",
    description:
      "Dans un futur proche, la Terre est ravagée par la sécheresse et la famine. Un groupe d'astronautes, conduit par l'ancien pilote Cooper, franchit un trou de ver découvert près de Saturne pour trouver une nouvelle planète habitable. Un voyage aux confins de l'univers.",
    posterUrl: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    rating: 8.6,
    genre: "Science-Fiction / Aventure",
    year: 2014,
    trailerUrl: "https://www.youtube.com/embed/zSWdZVtXT7E",
  },
  {
    id: 3,
    title: "The Dark Knight",
    description:
      "Batman, avec l'aide du lieutenant Gordon et du procureur Harvey Dent, fait face au Joker, un criminel sadique et chaotique qui sème la terreur dans Gotham City. Un affrontement épique entre l'ordre et le chaos, le bien et le mal absolu.",
    posterUrl: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    rating: 9.0,
    genre: "Action / Super-héros",
    year: 2008,
    trailerUrl: "https://www.youtube.com/embed/EXeTwQWrcwY",
  },
  {
    id: 4,
    title: "Parasite",
    description:
      "Toute la famille Ki-taek est au chômage et s'intéresse de près au train de vie de la richissime famille Park. Quand son fils aîné décroche un emploi de tuteur chez eux, tous vont peu à peu se glisser dans leur vie avec des conséquences imprévisibles.",
    posterUrl: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    rating: 8.5,
    genre: "Thriller / Drame",
    year: 2019,
    trailerUrl: "https://www.youtube.com/embed/5xH0HfJHsaY",
  },
  {
    id: 5,
    title: "Dune",
    description:
      "Paul Atreides, jeune homme brillant né avec une destinée qui le dépasse, doit voyager vers la planète la plus dangereuse de l'univers pour assurer l'avenir de sa famille et de son peuple. Un conflit épique se prépare pour contrôler la ressource la plus précieuse.",
    posterUrl: "https://image.tmdb.org/t/p/w500/d5NXSklpcvzeBO6K3jAAVNqSGGn.jpg",
    rating: 8.0,
    genre: "Science-Fiction / Épopée",
    year: 2021,
    trailerUrl: "https://www.youtube.com/embed/8g18jFHCLXk",
  },
  {
    id: 6,
    title: "Breaking Bad",
    description:
      "Walter White, professeur de chimie atteint d'un cancer du poumon en phase terminale, se tourne vers la production de méthamphétamine pour assurer l'avenir financier de sa famille. Avec son ancien élève Jesse Pinkman, il plonge dans les abysses du crime organisé.",
    posterUrl: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    rating: 9.5,
    genre: "Drame / Série",
    year: 2008,
    trailerUrl: "https://www.youtube.com/embed/HhesaQXLuRY",
  },
];
