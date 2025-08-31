import express from 'express';
import multer from 'multer';
import path from 'path';
import Document from '../models/Document.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/documents/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

// Get all documents
router.get('/', auth, async (req, res) => {
  try {
    const { type, tenantId, propertyId } = req.query;
    
    let query = { uploadedBy: req.user.userId };
    
    if (type) query.type = type;
    if (tenantId) query.tenantId = tenantId;
    if (propertyId) query.propertyId = propertyId;
    
    const documents = await Document.find(query)
      .populate('tenantId', 'firstName lastName')
      .populate('propertyId', 'name')
      .sort({ createdAt: -1 });
    
    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Upload document
router.post('/upload', auth, upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    
    const document = new Document({
      name: req.body.name || req.file.originalname,
      type: req.body.type,
      filePath: req.file.path,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      tenantId: req.body.tenantId || null,
      propertyId: req.body.propertyId || null,
      uploadedBy: req.user.userId,
      tags: req.body.tags ? req.body.tags.split(',').map(tag => tag.trim()) : []
    });
    
    await document.save();
    
    const populatedDocument = await Document.findById(document._id)
      .populate('tenantId', 'firstName lastName')
      .populate('propertyId', 'name');
    
    res.status(201).json(populatedDocument);
  } catch (error) {
    res.status(400).json({ message: 'Upload error', error: error.message });
  }
});

// Delete document
router.delete('/:id', auth, async (req, res) => {
  try {
    const document = await Document.findOneAndDelete({
      _id: req.params.id,
      uploadedBy: req.user.userId
    });
    
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }
    
    // TODO: Delete physical file from filesystem
    
    res.json({ message: 'Document deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;
