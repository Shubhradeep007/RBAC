const express = require('express');
const router = express.Router();

const viewController = require('../controller/view.controller');
const { setUserFromCookie, requireAuth } = require('../middleware/middleware');

// Apply setUserFromCookie globally for all view routes
router.use(setUserFromCookie);

// Public pages
router.get('/', viewController.showLogin);
router.get('/register', viewController.showRegister);

// Auth form handlers
router.post('/auth/login', viewController.handleLogin);
router.post('/auth/register', viewController.handleRegister);
router.post('/logout', viewController.handleLogout);

// Protected pages
router.get('/dashboard', requireAuth, viewController.showDashboard);
router.get('/records-view', requireAuth, viewController.showRecords);
router.post('/records-view/create', requireAuth, viewController.handleCreateRecord);
router.post('/records-view/delete/:id', requireAuth, viewController.handleDeleteRecord);
router.post('/records-view/update/:id', requireAuth, viewController.handleUpdateRecord);

module.exports = router;
