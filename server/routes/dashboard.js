import express from 'express';
import Property from '../models/Property.js';
import Tenant from '../models/Tenant.js';
import Payment from '../models/Payment.js';
import MaintenanceRequest from '../models/MaintenanceRequest.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get dashboard statistics
router.get('/stats', auth, async (req, res) => {
  try {
    // Get properties owned by user
    const userProperties = await Property.find({ owner: req.user.userId });
    const propertyIds = userProperties.map(p => p._id);
    
    // Calculate stats
    const totalProperties = userProperties.length;
    const totalUnits = userProperties.reduce((sum, prop) => sum + prop.totalUnits, 0);
    const occupiedUnits = userProperties.reduce((sum, prop) => sum + prop.occupiedUnits, 0);
    const monthlyRevenue = userProperties.reduce((sum, prop) => sum + prop.monthlyRevenue, 0);
    
    // Get pending maintenance requests
    const pendingMaintenance = await MaintenanceRequest.countDocuments({
      propertyId: { $in: propertyIds },
      status: { $in: ['open', 'in-progress'] }
    });
    
    // Get overdue payments
    const overduePayments = await Payment.countDocuments({
      propertyId: { $in: propertyIds },
      status: 'overdue'
    });
    
    const occupancyRate = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : 0;
    
    res.json({
      totalProperties,
      totalUnits,
      occupancyRate: Math.round(occupancyRate * 10) / 10,
      monthlyRevenue,
      pendingMaintenance,
      overduePayments
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get recent activity
router.get('/recent-activity', auth, async (req, res) => {
  try {
    const userProperties = await Property.find({ owner: req.user.userId });
    const propertyIds = userProperties.map(p => p._id);
    
    // Get recent maintenance requests
    const recentMaintenance = await MaintenanceRequest.find({
      propertyId: { $in: propertyIds }
    })
    .populate('tenantId', 'firstName lastName')
    .populate('propertyId', 'name')
    .populate('unitId', 'unitNumber')
    .sort({ createdAt: -1 })
    .limit(5);
    
    // Get recent payments
    const recentPayments = await Payment.find({
      propertyId: { $in: propertyIds }
    })
    .populate('tenantId', 'firstName lastName')
    .populate('propertyId', 'name')
    .sort({ createdAt: -1 })
    .limit(5);
    
    res.json({
      recentMaintenance,
      recentPayments
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get revenue data for chart
router.get('/revenue-chart', auth, async (req, res) => {
  try {
    const userProperties = await Property.find({ owner: req.user.userId });
    const propertyIds = userProperties.map(p => p._id);
    
    // Get last 6 months of payment data
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const payments = await Payment.find({
      propertyId: { $in: propertyIds },
      status: 'paid',
      paidDate: { $gte: sixMonthsAgo }
    });
    
    // Group by month
    const monthlyRevenue = {};
    payments.forEach(payment => {
      const month = payment.paidDate.toISOString().slice(0, 7); // YYYY-MM
      monthlyRevenue[month] = (monthlyRevenue[month] || 0) + payment.amount;
    });
    
    // Format for chart
    const chartData = Object.entries(monthlyRevenue)
      .map(([month, revenue]) => ({
        month: new Date(month).toLocaleDateString('en-US', { month: 'short' }),
        revenue
      }))
      .sort((a, b) => new Date(a.month) - new Date(b.month));
    
    res.json(chartData);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
