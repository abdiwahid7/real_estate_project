import mongoose from 'mongoose';

const unitSchema = new mongoose.Schema({
  propertyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: true
  },
  unitNumber: {
    type: String,
    required: true,
    trim: true
  },
  bedrooms: {
    type: Number,
    required: true,
    min: 0
  },
  bathrooms: {
    type: Number,
    required: true,
    min: 0
  },
  squareFeet: {
    type: Number,
    required: true,
    min: 1
  },
  rentAmount: {
    type: Number,
    required: true,
    min: 0
  },
  isOccupied: {
    type: Boolean,
    default: false
  },
  leaseStart: {
    type: Date
  },
  leaseEnd: {
    type: Date
  },
  currentTenant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tenant'
  },
  amenities: [{
    type: String,
    trim: true
  }],
  description: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Compound index for property and unit number uniqueness
unitSchema.index({ propertyId: 1, unitNumber: 1 }, { unique: true });

const Unit = mongoose.model('Unit', unitSchema);
export default Unit;
