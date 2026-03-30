const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController'); // Memanggil fungsi dari controller

// Mendaftarkan kelima endpoint sesuai tugas
router.post('/menus', menuController.createMenu);
router.get('/menus', menuController.getAllMenus);
router.get('/menus/:id', menuController.getMenuById);
router.put('/menus/:id', menuController.updateMenu);
router.delete('/menus/:id', menuController.deleteMenu);

module.exports = router;