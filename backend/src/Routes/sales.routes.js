const express = require("express");
const { getAllSales, getSaleById, createSale, updateSale, deleteSale } = require("../Controllers/Sales.Controller.js");
const { authMiddleware } = require("../Middleware/auth.Middleware.js");

const router = express.Router();

router.get("/", authMiddleware, getAllSales);
router.get("/:id", authMiddleware, getSaleById);
router.post("/", authMiddleware, createSale);
router.put("/:id", authMiddleware, updateSale);
router.delete("/:id", authMiddleware, deleteSale);

module.exports = router;
