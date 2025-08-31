const mongoose = require('mongoose');
const User = require('../models/User');
const Property = require('../models/Property');
const Unit = require('../models/Unit');
const Tenant = require('../models/Tenant');
const Payment = require('../models/Payment');
const MaintenanceRequest = require('../models/MaintenanceRequest');

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Property.deleteMany({});
    await Unit.deleteMany({});
    await Tenant.deleteMany({});
    await Payment.deleteMany({});
    await MaintenanceRequest.deleteMany({});

    // Create admin user
    const adminUser = new User({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@realestate.com',
      password: 'password123',
      role: 'admin'
    });
    await adminUser.save();

    // Create properties
    const property1 = new Property({
      name: 'Sunset Apartments',
      address: '123 Main St, Downtown',
      type: 'apartment',
      totalUnits: 24,
      occupiedUnits: 22,
      monthlyRevenue: 48000,
      imageUrl: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
      owner: adminUser._id
    });

    const property2 = new Property({
      name: 'Oak Hill Residences',
      address: '456 Oak Ave, Westside',
      type: 'condo',
      totalUnits: 18,
      occupiedUnits: 16,
      monthlyRevenue: 52000,
      imageUrl: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
      owner: adminUser._id
    });

    await property1.save();
    await property2.save();

    // Create units
    const unit1 = new Unit({
      propertyId: property1._id,
      unitNumber: '101',
      bedrooms: 2,
      bathrooms: 1,
      squareFeet: 850,
      rentAmount: 2200,
      isOccupied: true
    });

    const unit2 = new Unit({
      propertyId: property1._id,
      unitNumber: '102',
      bedrooms: 1,
      bathrooms: 1,
      squareFeet: 650,
      rentAmount: 1800,
      isOccupied: true
    });

    await unit1.save();
    await unit2.save();

    // Create tenants
    const tenant1 = new Tenant({
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      unitId: unit1._id,
      propertyId: property1._id,
      leaseStart: new Date('2024-01-01'),
      leaseEnd: new Date('2024-12-31'),
      rentAmount: 2200,
      depositAmount: 2200,
      status: 'active',
      emergencyContact: {
        name: 'Jane Smith',
        phone: '(555) 987-6543',
        relationship: 'Spouse'
      }
    });

    const tenant2 = new Tenant({
      firstName: 'Emily',
      lastName: 'Johnson',
      email: 'emily.johnson@email.com',
      phone: '(555) 234-5678',
      unitId: unit2._id,
      propertyId: property1._id,
      leaseStart: new Date('2024-02-01'),
      leaseEnd: new Date('2025-01-31'),
      rentAmount: 1800,
      depositAmount: 1800,
      status: 'active',
      emergencyContact: {
        name: 'Robert Johnson',
        phone: '(555) 876-5432',
        relationship: 'Father'
      }
    });

    await tenant1.save();
    await tenant2.save();

    // Update units with tenant references
    unit1.currentTenant = tenant1._id;
    unit2.currentTenant = tenant2._id;
    await unit1.save();
    await unit2.save();

    // Create sample payments
    const payment1 = new Payment({
      tenantId: tenant1._id,
      propertyId: property1._id,
      amount: 2200,
      dueDate: new Date('2025-01-01'),
      paidDate: new Date('2024-12-30'),
      status: 'paid',
      type: 'rent',
      description: 'January 2025 Rent'
    });

    const payment2 = new Payment({
      tenantId: tenant2._id,
      propertyId: property1._id,
      amount: 1800,
      dueDate: new Date('2025-01-01'),
      status: 'pending',
      type: 'rent',
      description: 'January 2025 Rent'
    });

    await payment1.save();
    await payment2.save();

    // Create maintenance requests
    const maintenance1 = new MaintenanceRequest({
      tenantId: tenant1._id,
      propertyId: property1._id,
      unitId: unit1._id,
      title: 'Leaky Kitchen Faucet',
      description: 'The kitchen faucet has been dripping constantly for the past week.',
      priority: 'medium',
      status: 'open',
      estimatedCost: 150
    });

    await maintenance1.save();

    console.log('Database seeded successfully!');
    console.log('Admin credentials: admin@realestate.com / password123');
  } catch (error) {
    console.error('Seeding error:', error);
  }
};

module.exports = seedData;