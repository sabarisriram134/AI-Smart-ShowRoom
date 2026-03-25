const express = require("express");
const {
  getAllServiceRequests,
  getServiceRequestById,
  createServiceRequest,
  updateServiceRequest,
  deleteServiceRequest,
} = require("../Controllers/Service.Controller.js");
const { authMiddleware } = require("../Middleware/auth.Middleware.js");

const router = express.Router();

router.get("/", authMiddleware, getAllServiceRequests);
router.get("/:id", authMiddleware, getServiceRequestById);
router.post("/", authMiddleware, createServiceRequest);
router.put("/:id", authMiddleware, updateServiceRequest);
router.delete("/:id", authMiddleware, deleteServiceRequest);

module.exports = router;
