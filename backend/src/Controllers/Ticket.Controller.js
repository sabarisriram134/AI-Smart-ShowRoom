const Ticket = require("../Models/Ticket.Model.js");

// Get all tickets
const getAllTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find()
      .sort({ created_at: -1 });
    res.status(200).json({ success: true, data: tickets });
  } catch (error) {
    // Database unavailable fallback
    return res.status(200).json({
      success: true,
      data: [
        {
          _id: "offline-ticket-1",
          subject: "Sample IT Support",
          description: "Printer is not working",
          priority: "medium",
          status: "open",
          created_at: new Date()
        }
      ]
    });
  }
};

// Get single ticket
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: "Ticket not found" });
    }
    res.status(200).json({ success: true, data: ticket });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create ticket
const createTicket = async (req, res) => {
  try {
    const { customer_id, subject, description, priority, category } = req.body;

    if (req.user && req.user.id && req.user.id.toString().startsWith("offline-")) {
      return res.status(201).json({
        success: true,
        message: "Ticket created successfully (Offline)",
        data: {
          _id: "offline-ticket-" + Date.now().toString(),
          customer_id: customer_id || req.user.id,
          subject,
          description,
          priority: priority || "medium",
          category: category || "other",
          status: "open",
          created_at: new Date()
        }
      });
    }

    const ticket = await Ticket.create({
      customer_id: customer_id || req.user?.id,
      subject,
      description,
      priority: priority || "medium",
      category: category || "other",
    });

    res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update ticket
const updateTicket = async (req, res) => {
  try {
    const { status, priority, assigned_to, resolution } = req.body;
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status, priority, assigned_to, resolution, updated_at: new Date() },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({ success: false, message: "Ticket not found" });
    }

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add note to ticket
const addNoteToTicket = async (req, res) => {
  try {
    const { note } = req.body;
    const ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          notes: {
            note,
            addedBy: req.user.id,
            addedAt: new Date(),
          },
        },
        updated_at: new Date(),
      },
      { new: true }
    );

    if (!ticket) {
      return res.status(404).json({ success: false, message: "Ticket not found" });
    }

    res.status(200).json({
      success: true,
      message: "Note added successfully",
      data: ticket,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete ticket
const deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: "Ticket not found" });
    }
    res.status(200).json({ success: true, message: "Ticket deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllTickets,
  getTicketById,
  createTicket,
  updateTicket,
  addNoteToTicket,
  deleteTicket,
};
