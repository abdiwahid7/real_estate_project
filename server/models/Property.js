import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['apartment', 'house', 'commercial', 'condo']
  },
  totalUnits: {
    type: Number,
    required: true,
    min: 1
  },
  occupiedUnits: {
    type: Number,
    default: 0,
    min: 0
  },
  monthlyRevenue: {
    type: Number,
    default: 0,
    min: 0
  },
  imageUrl: {
    type: String,
    default: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg'
  },
  description: {
    type: String,
    trim: true
  },
  amenities: [{
    type: String,
    trim: true
  }],
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Calculate occupancy rate
propertySchema.virtual('occupancyRate').get(function() {
  return this.totalUnits > 0 ? (this.occupiedUnits / this.totalUnits) * 100 : 0;
});

// Ensure virtual fields are serialized
propertySchema.set('toJSON', { virtuals: true });

const Property = mongoose.model('Property', propertySchema);
export default Property;
