import express from 'express';
import Tenant from '../models/Tenant.js';
import Unit from '../models/Unit.js';
import Property from '../models/Property.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all tenants
router.get('/', auth, async (req, res) => {
  try {
    const tenants = await Tenant.find()
      .populate('propertyId', 'name address')
      .populate('unitId', 'unitNumber')
      .sort({ createdAt: -1 });
    
    res.json(tenants);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single tenant
router.get('/:id', auth, async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id)
      .populate('propertyId', 'name address')
      .populate('unitId', 'unitNumber bedrooms bathrooms squareFeet');
    
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found' });
    }
    
    res.json(tenant);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create tenant
router.post('/', auth, async (req, res) => {
  try {
    const { unitId, propertyId, ...tenantData } = req.body;
    
    // Verify property belongs to user
    const property = await Property.findOne({ 
      _id: propertyId, 
      owner: req.user.userId 
    });
    
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    
    // Verify unit exists and is available
    const unit = await Unit.findOne({ _id: unitId, propertyId });
    if (!unit) {
      return res.status(404).json({ message: 'Unit not found' });
    }
    
    if (unit.isOccupied) {
      return res.status(400).json({ message: 'Unit is already occupied' });
    }
    
    // Create tenant
    const tenant = new Tenant({
      ...tenantData,
      unitId,
      propertyId
    });
    
    await tenant.save();
    
    // Update unit as occupied
    unit.isOccupied = true;
    unit.currentTenant = tenant._id;
    unit.leaseStart = tenant.leaseStart;
    unit.leaseEnd = tenant.leaseEnd;
    await unit.save();
    
    // Update property occupied units count
    property.occupiedUnits += 1;
    await property.save();
    
    res.status(201).json(tenant);
  } catch (error) {
    res.status(400).json({ message: 'Validation error', error: error.message });
  }
});

// Update tenant
router.put('/:id', auth, async (req, res) => {
  try {
    const tenant = await Tenant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found' });
    }
    
    res.json(tenant);
  } catch (error) {
    res.status(400).json({ message: 'Update error', error: error.message });
  }
});

// Delete tenant
router.delete('/:id', auth, async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id);
    
    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found' });
    }
    
    // Update unit as vacant
    await Unit.findByIdAndUpdate(tenant.unitId, {
      isOccupied: false,
      currentTenant: null,
      leaseStart: null,
      leaseEnd: null
    });
    
    // Update property occupied units count
    await Property.findByIdAndUpdate(tenant.propertyId, {
      $inc: { occupiedUnits: -1 }
    });
    
    await Tenant.findByIdAndDelete(req.params.id);
    
    res.json({ message: 'Tenant removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
