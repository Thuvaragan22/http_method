import express from "express";
import * as employeeController from "../controllers/employeeController.js";

const router = express.Router();

router.get("/", employeeController.getAllEmployees);
router.get("/:id", employeeController.getEmployeeById);
router.post("/", employeeController.createEmployee);
router.put("/:id", employeeController.updateEmployee);
router.patch("/:id", employeeController.patchEmployee);
router.delete("/:id", employeeController.deleteEmployee);

export default router;