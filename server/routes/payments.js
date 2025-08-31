import express from 'express';
import Payment from '../models/Payment.js';
import Tenant from '../models/Tenant.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all payments
router.get('/', auth, async (req, res) => {
  try {
    const { status, tenantId, startDate, endDate } = req.query;
    
    let query = {};
    
    if (status && status !== 'all') {
      query.status = status;
    }
    
    if (tenantId) {
      query.tenantId = tenantId;
    }
    
    if (startDate || endDate) {
      query.dueDate = {};
      if (startDate) query.dueDate.$gte = new Date(startDate);
      if (endDate) query.dueDate.$lte = new Date(endDate);
    }
    
    const payments = await Payment.find(query)
      .populate('tenantId', 'firstName lastName email')
      .populate('propertyId', 'name address')
      .sort({ dueDate: -1 });
    
    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create payment
router.post('/', auth, async (req, res) => {
  try {
    const payment = new Payment(req.body);
    await payment.save();
    
    const populatedPayment = await Payment.findById(payment._id)
      .populate('tenantId', 'firstName lastName email')
      .populate('propertyId', 'name address');
    
    res.status(201).json(populatedPayment);
  } catch (error) {
    res.status(400).json({ message: 'Validation error', error: error.message });
  }
});

// Update payment
router.put('/:id', auth, async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('tenantId', 'firstName lastName email')
     .populate('propertyId', 'name address');
    
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    
    res.json(payment);
  } catch (error) {
    res.status(400).json({ message: 'Update error', error: error.message });
  }
});

// Mark payment as paid
router.patch('/:id/mark-paid', auth, async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { 
        status: 'paid',
        paidDate: new Date(),
        paymentMethod: req.body.paymentMethod || 'online',
        transactionId: req.body.transactionId
      },
      { new: true }
    ).populate('tenantId', 'firstName lastName email')
     .populate('propertyId', 'name address');
    
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }
    
    res.json(payment);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Generate monthly rent payments for all active tenants
router.post('/generate-monthly', auth, async (req, res) => {
  try {
    const { month, year } = req.body;
    const dueDate = new Date(year, month - 1, 1); // First day of the month
    
    const activeTenants = await Tenant.find({ status: 'active' });
    const payments = [];
    
    for (const tenant of activeTenants) {
      // Check if payment already exists for this month
      const existingPayment = await Payment.findOne({
        tenantId: tenant._id,
        type: 'rent',
        dueDate: {
          $gte: new Date(year, month - 1, 1),
          $lt: new Date(year, month, 1)
        }
      });
      
      if (!existingPayment) {
        const payment = new Payment({
          tenantId: tenant._id,
          propertyId: tenant.propertyId,
          amount: tenant.rentAmount,
          dueDate,
          type: 'rent',
          description: `${new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' })} Rent`,
          status: 'pending'
        });
        
        await payment.save();
        payments.push(payment);
      }
    }
    
    res.json({ 
      message: `Generated ${payments.length} rent payments`,
      payments 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
