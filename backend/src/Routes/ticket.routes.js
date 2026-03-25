const express = require("express");
const {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  addNoteToTicket,
  deleteTicket,
} = require("../Controllers/Ticket.Controller.js");
const { authMiddleware } = require("../Middleware/auth.Middleware.js");

const router = express.Router();

router.get("/", authMiddleware, getAllTickets);
router.get("/:id", authMiddleware, getTicketById);
router.post("/", authMiddleware, createTicket);
router.put("/:id", authMiddleware, updateTicket);
router.post("/:id/notes", authMiddleware, addNoteToTicket);
router.delete("/:id", authMiddleware, deleteTicket);

module.exports = router;
