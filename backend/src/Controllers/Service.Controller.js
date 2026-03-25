const ServiceRequest = require("../Models/ServiceRequest.Model.js");
const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const AI_ENGINE_URL = process.env.AI_ENGINE_URL || "http://localhost:8000";

// Get all service requests
const getAllServiceRequests = async (req, res) => {
  try {
    const services = await ServiceRequest.find()
      .populate("customer_id", "name email phone")
      .populate("vehicle_id", "make model year")
      .sort({ created_at: -1 });
    res.status(200).json({ count: services.length, services });
  } catch (error) {
    // Database unavailable fallback
    return res.status(200).json({
      count: 1,
      services: [
        {
          _id: "offline-service-1",
          customer_name: "Mock Customer",
          vehicle_info: "Hyundai Creta 2024",
          service_type: "Routine Maintenance",
          issue_description: "Oil change and filter replacement",
          priority_level: "Low",
          status: "pending",
          scheduled_date: new Date()
        }
      ]
    });
  }
};

// Get service request by ID
const getServiceRequestById = async (req, res) => {
  try {
    const service = await ServiceRequest.findById(req.params.id)
      .populate("customerId")
      .populate("vehicleId")
      .populate("assignedTechnician");
    if (!service) {
      return res.status(404).json({ message: "Service request not found" });
    }
    res.status(200).json({ service });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create service request with AI priority
const createServiceRequest = async (req, res) => {
  try {
    const { customer_id, customer_name, vehicle_id, vehicle_info, service_type, issue_description, scheduled_date, scheduled_time, assigned_technician } =
      req.body;

    // Call AI Engine to get priority score
    let priorityScore = 0.5;
    try {
      const aiResponse = await axios.post(`${AI_ENGINE_URL}/api/predict-priority`, {
        issue_type: service_type,
        vehicle_age: 5, // Default or fetch from vehicle
        customer_history: "returning",
      });
      priorityScore = aiResponse.data.priority_score || 0.5;
    } catch (aiError) {
      console.log("AI Engine not available, using default priority");
    }

    const priority_level =
      priorityScore > 0.7 ? "High" : priorityScore > 0.4 ? "Medium" : "Low";

    const service = await ServiceRequest.create({
      customer_id,
      customer_name,
      vehicle_id,
      vehicle_info,
      service_type,
      issue_description,
      scheduled_date: scheduled_date || new Date(),
      scheduled_time,
      assigned_technician,
      priority_level,
      priority_score: priorityScore,
      status: "pending"
    });

    res.status(201).json({
      message: "Service request created successfully",
      service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update service request
const updateServiceRequest = async (req, res) => {
  try {
    const { status, assignedTechnician, actualCost, completionDate } = req.body;
    const service = await ServiceRequest.findByIdAndUpdate(
      req.params.id,
      { status, assignedTechnician, actualCost, completionDate },
      { new: true }
    );

    res.status(200).json({
      message: "Service request updated successfully",
      service,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete service request
const deleteServiceRequest = async (req, res) => {
  try {
    const service = await ServiceRequest.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service request not found" });
    }
    res.status(200).json({ message: "Service request deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllServiceRequests,
  getServiceRequestById,
  createServiceRequest,
  updateServiceRequest,
  deleteServiceRequest,
};
