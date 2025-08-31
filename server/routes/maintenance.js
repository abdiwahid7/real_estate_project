import express from 'express';
import MaintenanceRequest from '../models/MaintenanceRequest.js';
import Property from '../models/Property.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all maintenance requests
router.get('/', auth, async (req, res) => {
  try {
    const { status, priority, propertyId } = req.query;
    
    let query = {};
    
    if (status && status !== 'all') {
      query.status = status;
    }
    
    if (priority) {
      query.priority = priority;
    }
    
    if (propertyId) {
      query.propertyId = propertyId;
    }
    
    const requests = await MaintenanceRequest.find(query)
      .populate('tenantId', 'firstName lastName email phone')
      .populate('propertyId', 'name address')
      .populate('unitId', 'unitNumber')
      .sort({ createdAt: -1 });
    
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create maintenance request
router.post('/', auth, async (req, res) => {
  try {
    const request = new MaintenanceRequest(req.body);
    await request.save();
    
    const populatedRequest = await MaintenanceRequest.findById(request._id)
      .populate('tenantId', 'firstName lastName email phone')
      .populate('propertyId', 'name address')
      .populate('unitId', 'unitNumber');
    
    res.status(201).json(populatedRequest);
  } catch (error) {
    res.status(400).json({ message: 'Validation error', error: error.message });
  }
});

// Update maintenance request
router.put('/:id', auth, async (req, res) => {
  try {
    const updateData = { ...req.body };
    
    // If status is being changed to completed, set completed date
    if (updateData.status === 'completed' && !updateData.completedDate) {
      updateData.completedDate = new Date();
    }
    
    const request = await MaintenanceRequest.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('tenantId', 'firstName lastName email phone')
     .populate('propertyId', 'name address')
     .populate('unitId', 'unitNumber');
    
    if (!request) {
      return res.status(404).json({ message: 'Maintenance request not found' });
    }
    
    res.json(request);
  } catch (error) {
    res.status(400).json({ message: 'Update error', error: error.message });
  }
});

// Add note to maintenance request
router.post('/:id/notes', auth, async (req, res) => {
  try {
    const { content, createdBy } = req.body;
    
    const request = await MaintenanceRequest.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          notes: {
            content,
            createdBy: createdBy || 'Admin',
            createdAt: new Date()
          }
        }
      },
      { new: true }
    );
    
    if (!request) {
      return res.status(404).json({ message: 'Maintenance request not found' });
    }
    
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete maintenance request
router.delete('/:id', auth, async (req, res) => {
  try {
    const request = await MaintenanceRequest.findByIdAndDelete(req.params.id);
    
    if (!request) {
      return res.status(404).json({ message: 'Maintenance request not found' });
    }
    
    res.json({ message: 'Maintenance request deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
