const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  flightNumber: {
    type: String,
    required: [true, 'Flight number is required'],
    unique: true,
    uppercase: true
  },
  airline: {
    type: String,
    required: [true, 'Airline name is required']
  },
  airlineLogo: {
    type: String,
    default: ''
  },
  source: {
    type: String,
    required: [true, 'Source city is required']
  },
  sourceCode: {
    type: String,
    required: true,
    uppercase: true
  },
  destination: {
    type: String,
    required: [true, 'Destination city is required']
  },
  destinationCode: {
    type: String,
    required: true,
    uppercase: true
  },
  departureTime: {
    type: String,
    required: true
  },
  arrivalTime: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  totalSeats: {
    type: Number,
    required: true,
    default: 180
  },
  availableSeats: {
    type: Number,
    required: true,
    default: 180
  },
  class: {
    type: String,
    enum: ['Economy', 'Business', 'First Class'],
    default: 'Economy'
  },
  amenities: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Flight', flightSchema);
