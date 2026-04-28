const express = require('express');
const {
  collections,
  discovery,
  movies,
  museum,
  personality,
  relationshipGraph,
} = require('../data/mockData');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'cine-pulse-backend',
    timestamp: new Date().toISOString(),
  });
});

router.get('/discovery', (req, res) => {
  res.json(discovery);
});

router.get('/movies', (req, res) => {
  res.json({ items: movies });
});

router.get('/movies/trending', (req, res) => {
  res.json({ items: discovery.trendingMovies });
});

router.get('/movies/:id', (req, res) => {
  const movie = movies.find((item) => item.id === req.params.id);

  if (!movie) {
    return res.status(404).json({
      error: 'Movie not found',
      message: `No movie exists with id "${req.params.id}".`,
    });
  }

  return res.json(movie);
});

router.get('/collections', (req, res) => {
  res.json({ items: collections });
});

router.get('/relationships', (req, res) => {
  res.json(relationshipGraph);
});

router.get('/museum', (req, res) => {
  res.json(museum);
});

router.get('/personality', (req, res) => {
  res.json(personality);
});

router.get('/search', (req, res) => {
  const query = String(req.query.q || '').trim().toLowerCase();

  if (!query) {
    return res.json({ query, items: [] });
  }

  const items = movies.filter((movie) => {
    const searchableText = [
      movie.title,
      movie.originalTitle,
      movie.category,
      movie.synopsis,
      ...(movie.tags || []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchableText.includes(query);
  });

  return res.json({ query, items });
});

module.exports = router;
