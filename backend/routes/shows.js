const express = require('express');
const router = express.Router();
const { getAllShows, getShow, seed } = require('../controllers/showsController');

router.get('/', getAllShows);
router.get('/:id', getShow);
router.post('/seed', seed);

module.exports = router;
