import express from 'express';
import Property from '../models/Property.js';
import Unit from '../models/Unit.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all properties
router.get('/', auth, async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user.userId })
      .populate('owner', 'firstName lastName email')
      .sort({ createdAt: -1 });
    
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single property
router.get('/:id', auth, async (req, res) => {
  try {
    const property = await Property.findOne({ 
      _id: req.params.id, 
      owner: req.user.userId 
    }).populate('owner', 'firstName lastName email');
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create property
router.post('/', auth, async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      owner: req.user.userId
    };
    
    const property = new Property(propertyData);
    await property.save();
    
    res.status(201).json(property);
  } catch (error) {
    res.status(400).json({ message: 'Validation error', error: error.message });
  }
});

// Update property
router.put('/:id', auth, async (req, res) => {
  try {
    const property = await Property.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.userId },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    res.json(property);
  } catch (error) {
    res.status(400).json({ message: 'Update error', error: error.message });
  }
});

// Delete property
router.delete('/:id', auth, async (req, res) => {
  try {
    const property = await Property.findOneAndDelete({ 
      _id: req.params.id, 
      owner: req.user.userId 
    });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    // Also delete associated units
    await Unit.deleteMany({ propertyId: req.params.id });
    
    res.json({ message: 'Property deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get property units
router.get('/:id/units', auth, async (req, res) => {
  try {
    const property = await Property.findOne({ 
      _id: req.params.id, 
      owner: req.user.userId 
    });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    const units = await Unit.find({ propertyId: req.params.id })
      .populate('currentTenant', 'firstName lastName email phone');
    
    res.json(units);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
