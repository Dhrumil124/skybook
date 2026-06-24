const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const { protect, adminOnly } = require('../middleware/auth');

// POST /api/bookings - Create booking
router.post('/', protect, async (req, res) => {
  try {
    const { flightId, passengers, travelDate, paymentMethod, contactEmail, contactPhone } = req.body;
    const flight = await Flight.findById(flightId);
    if (!flight) return res.status(404).json({ success: false, message: 'Flight not found' });
    if (flight.availableSeats < passengers.length) {
      return res.status(400).json({ success: false, message: 'Not enough seats available' });
    }
    const totalAmount = flight.price * passengers.length;

    // Assign seat numbers
    const startSeat = flight.totalSeats - flight.availableSeats + 1;
    const passengersWithSeats = passengers.map((p, i) => ({
      ...p,
      seatNumber: `${String.fromCharCode(65 + Math.floor((startSeat + i - 1) / 6))}${((startSeat + i - 1) % 6) + 1}`
    }));

    const booking = await Booking.create({
      user: req.user._id,
      flight: flightId,
      passengers: passengersWithSeats,
      travelDate,
      totalAmount,
      paymentMethod,
      contactEmail,
      contactPhone
    });

    // Update available seats
    flight.availableSeats -= passengers.length;
    await flight.save();

    const populatedBooking = await Booking.findById(booking._id).populate('flight').populate('user', 'name email');
    res.status(201).json({ success: true, booking: populatedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/bookings/my - User's bookings
router.get('/my', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('flight')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/bookings/all - Admin: all bookings
router.get('/all', protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('flight')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/bookings/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('flight').populate('user', 'name email');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    res.json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT /api/bookings/:id/cancel - Cancel booking
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).populate('flight');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    if (booking.bookingStatus === 'Cancelled') {
      return res.status(400).json({ success: false, message: 'Booking already cancelled' });
    }
    booking.bookingStatus = 'Cancelled';
    await booking.save();

    // Restore seats
    await Flight.findByIdAndUpdate(booking.flight._id, {
      $inc: { availableSeats: booking.passengers.length }
    });

    res.json({ success: true, message: 'Booking cancelled successfully', booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
