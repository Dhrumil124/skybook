const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');
const { protect, adminOnly } = require('../middleware/auth');

// GET /api/flights - Get all flights (with optional search)
router.get('/', async (req, res) => {
  try {
    const { source, destination, date } = req.query;
    let query = { isActive: true };
    if (source) query.source = { $regex: source, $options: 'i' };
    if (destination) query.destination = { $regex: destination, $options: 'i' };
    const flights = await Flight.find(query).sort({ departureTime: 1 });
    res.json({ success: true, count: flights.length, flights });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/flights/all - Admin get all flights
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const flights = await Flight.find().sort({ createdAt: -1 });
    res.json({ success: true, count: flights.length, flights });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/flights/:id
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    if (!flight) return res.status(404).json({ success: false, message: 'Flight not found' });
    res.json({ success: true, flight });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/flights - Admin add flight
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const flight = await Flight.create(req.body);
    res.status(201).json({ success: true, flight });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// PUT /api/flights/:id - Admin update flight
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!flight) return res.status(404).json({ success: false, message: 'Flight not found' });
    res.json({ success: true, flight });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE /api/flights/:id - Admin delete flight
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const flight = await Flight.findByIdAndDelete(req.params.id);
    if (!flight) return res.status(404).json({ success: false, message: 'Flight not found' });
    res.json({ success: true, message: 'Flight deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
