const Employee = require("../model/employee.model");
const jwt = require('jsonwebtoken');
const { ROLE_PERMISSIONS } = require('../middleware/middleware');

class EmployeeController {
    async createEmployee(req, res) {
        try {
            const role = req.body.empRole || 'employee';
            const data = {
                empName: req.body.empName,
                empEmail: req.body.empEmail,
                empPassword: req.body.empPassword,
                empDepartment: req.body.empDepartment,
                empRole: role
            };

            const createdEmployee = await Employee.create(data);
            if (createdEmployee) {
                return res.status(201).json({
                    success: true,
                    message: "Employee created successfully",
                    employee: createdEmployee
                });
            } else {
                return res.status(400).json({
                    success: false,
                    message: "Error creating employee"
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Error creating employee",
                error: error.message
            });
        }
    }

    async loginEmployee(req, res) {
        try {
            const { empEmail, empPassword } = req.body;

            if (!empEmail || !empPassword) {
                return res.status(400).json({
                    success: false,
                    message: "Email and password are required"
                });
            }

            const employee = await Employee.findOne({ empEmail: empEmail });
            if (!employee) {
                return res.status(404).json({
                    success: false,
                    message: "Employee not found"
                });
            }

            if (employee.empPassword !== empPassword) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid password"
                });
            }

            const permissions = ROLE_PERMISSIONS[employee.empRole] || [];

            const token = jwt.sign({
                id: employee._id,
                empName: employee.empName,
                empEmail: employee.empEmail,
                department: employee.empDepartment,
                role: employee.empRole,
                permissions: permissions
            }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });

            return res.status(200).json({
                success: true,
                message: "Employee logged in successfully",
                data: {
                    id: employee._id,
                    empName: employee.empName,
                    empEmail: employee.empEmail,
                    department: employee.empDepartment,
                    role: employee.empRole,
                    permissions: permissions
                },
                token: token
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Logging failed",
                error: error.message
            });
        }
    }

    async getAllEmployees(req, res) {
        try {
            const employees = await Employee.find({}, '-empPassword');
            return res.status(200).json({
                success: true,
                message: "Employees fetched successfully",
                employees: employees
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Error fetching employees",
                error: error.message
            });
        }
    }

    async updateEmployee(req, res) {
        try {
            const empId = req.params.id;
            const updatedEmployee = await Employee.findByIdAndUpdate(empId, req.body, { new: true });
            if (updatedEmployee) {
                return res.status(200).json({
                    success: true,
                    message: "Employee updated successfully",
                    employee: updatedEmployee
                });
            } else {
                return res.status(404).json({
                    success: false,
                    message: "Employee not found"
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Error updating employee",
                error: error.message
            });
        }
    }

    async deleteEmployee(req, res) {
        try {
            const empId = req.params.id;
            const deletedEmployee = await Employee.findByIdAndDelete(empId);
            if (deletedEmployee) {
                return res.status(200).json({
                    success: true,
                    message: "Employee deleted successfully"
                });
            } else {
                return res.status(404).json({
                    success: false,
                    message: "Employee not found"
                });
            }
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "Error deleting employee",
                error: error.message
            });
        }
    }
}

module.exports = new EmployeeController();