const express = require('express');
const router = express.Router();

const employeeController = require('../controller/emp.controller');
const { authMiddleware, authorizePermission } = require('../middleware/middleware');

router.post("/register", employeeController.createEmployee);
router.post("/login", employeeController.loginEmployee);

router.get("/all", authMiddleware, authorizePermission('delete_record'), employeeController.getAllEmployees);

router.put("/update/:id", authMiddleware, authorizePermission('update_record'), employeeController.updateEmployee);
router.delete("/delete/:id", authMiddleware, authorizePermission('delete_record'), employeeController.deleteEmployee);

module.exports = router;