const express = require('express');
const router = express.Router();

const { getProducts, addProduct } = require('../controllers/productController');
const { login, adminLogin } = require('../controllers/authController');
const { getOrders, createOrder, updateOrderStatus } = require('../controllers/orderController');
const { getSubscriptions } = require('../controllers/userController');
const { suggestRecipe } = require('../controllers/recipeController');

// Product Routes
router.get('/products', getProducts);
router.post('/products', addProduct);

// Auth Routes
router.post('/auth/login', login);
router.post('/auth/admin-login', adminLogin);

// Order Routes
router.get('/orders', getOrders);
router.post('/orders', createOrder);
router.patch('/orders/:id/status', updateOrderStatus);

// Subscription Routes
router.get('/subscriptions', getSubscriptions);

// Recipe Routes
router.post('/recipes/suggest', suggestRecipe);

module.exports = router;