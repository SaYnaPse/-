const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');

// Подключаем все маршруты
router.use('/api', userRoutes);

module.exports = router;