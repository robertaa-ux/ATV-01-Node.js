const express = require('express');
const router = express.Router();
const controller = require('../controllers/controller');

router.get('/', controller.index);
router.get('/perfil', controller.perfil);
router.get('/personagens', controller.personagens);
router.get('/temporadas', controller.temporadas);

module.exports = router;