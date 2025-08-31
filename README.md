# Real Estate Management System

A comprehensive real estate management application built with React, TypeScript, Node.js, Express, and MongoDB.

## Features

- **Property Management**: Add, edit, and manage properties with detailed information
- **Tenant Management**: Track tenant information, leases, and contact details
- **Payment Tracking**: Monitor rent payments, late fees, and financial transactions
- **Maintenance Requests**: Handle property maintenance with priority tracking
- **Dashboard Analytics**: View key metrics, revenue charts, and occupancy rates
- **Document Management**: Store and organize leases, contracts, and important documents
- **User Authentication**: Secure login system with JWT tokens
- **Responsive Design**: Modern UI that works on desktop and mobile devices

## Prerequisites

Before running this application, make sure you have:

- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas connection)
- npm or yarn package manager

## Installation

1. **Clone or download the project**

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up MongoDB**:
   - Install MongoDB locally or create a MongoDB Atlas account
   - Create a database named `realestate_db`
   - Update the `MONGODB_URI` in the `.env` file

4. **Configure environment variables**:
   - Copy `.env.example` to `.env` (if exists) or use the existing `.env` file
   - Update the MongoDB connection string and JWT secret:
   ```
   MONGODB_URI=mongodb://localhost:27017/realestate_db
   JWT_SECRET=your_secure_jwt_secret_here
   ```

5. **Seed the database** (optional):
   ```bash
   node server/seeders/seedData.js
   ```

## Running the Application

### Development Mode

To run both the frontend and backend simultaneously:

```bash
npm run dev:full
```

This will start:
- Frontend (React + Vite) on `http://localhost:5173`
- Backend (Express + MongoDB) on `http://localhost:3001`

### Individual Services

**Frontend only**:
```bash
npm run dev
```

**Backend only**:
```bash
npm run server
```

## Default Login Credentials

After seeding the database, you can log in with:
- **Email**: admin@realestate.com
- **Password**: password123

## Project Structure

```
├── server/                 # Backend Express application
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Authentication middleware
│   └── seeders/           # Database seeding scripts
├── src/                   # Frontend React application
│   ├── components/        # React components
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API service layer
│   ├── types/             # TypeScript type definitions
│   └── data/              # Mock data (for development)
└── uploads/               # File upload directory
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Properties
- `GET /api/properties` - Get all properties
- `POST /api/properties` - Create new property
- `PUT /api/properties/:id` - Update property
- `DELETE /api/properties/:id` - Delete property
- `GET /api/properties/:id/units` - Get property units

### Tenants
- `GET /api/tenants` - Get all tenants
- `POST /api/tenants` - Create new tenant
- `PUT /api/tenants/:id` - Update tenant
- `DELETE /api/tenants/:id` - Delete tenant

### Payments
- `GET /api/payments` - Get all payments
- `POST /api/payments` - Create new payment
- `PATCH /api/payments/:id/mark-paid` - Mark payment as paid
- `POST /api/payments/generate-monthly` - Generate monthly rent payments

### Maintenance
- `GET /api/maintenance` - Get maintenance requests
- `POST /api/maintenance` - Create maintenance request
- `PUT /api/maintenance/:id` - Update maintenance request
- `POST /api/maintenance/:id/notes` - Add note to request

### Documents
- `GET /api/documents` - Get all documents
- `POST /api/documents/upload` - Upload document
- `DELETE /api/documents/:id` - Delete document

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/recent-activity` - Get recent activity
- `GET /api/dashboard/revenue-chart` - Get revenue chart data

## Database Models

The application uses the following MongoDB collections:

- **Users**: System users with authentication
- **Properties**: Real estate properties
- **Units**: Individual units within properties
- **Tenants**: Tenant information and lease details
- **Payments**: Rent payments and financial transactions
- **MaintenanceRequests**: Property maintenance tracking
- **Documents**: File storage and management

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes
- Input validation and sanitization
- File upload restrictions

## Production Deployment

1. **Build the frontend**:
   ```bash
   npm run build
   ```

2. **Set production environment variables**:
   - Update `MONGODB_URI` for production database
   - Set a secure `JWT_SECRET`
   - Configure `NODE_ENV=production`

3. **Deploy to your preferred hosting service** (Heroku, DigitalOcean, AWS, etc.)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.