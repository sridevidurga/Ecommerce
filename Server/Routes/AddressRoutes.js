import express from 'express';
import Address from '../Models/Address.js';

const router = express.Router();

// GET all addresses


router.get('/', async (req, res) => {
  console.log('GET /api/addresses called');  
  try {
    const addresses = await Address.find();
    res.status(200).json(addresses);
  } catch (err) {
    console.error('Error fetching addresses', err);
    res.status(500).json({ message: 'Failed to fetch addresses', error: err });
  }
});

// Add new address
router.post('/add', async (req, res) => {
  try {
    const newAddress = new Address(req.body);
    await newAddress.save();
    res.status(201).json({ message: 'Address saved successfully' });
  } catch (error) {
    console.error('Error saving address:', error);
    res.status(500).json({ message: 'Failed to save address', error });
  }
});

// Delete address
router.delete('/:id', async (req, res) => {
  try {
    await Address.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete address', error: err });
  }
});

// Set primary address
router.patch('/setPrimary/:id', async (req, res) => {
  try {
    // Unset all primary flags
    await Address.updateMany({}, { isPrimary: false });

    // Set this one as primary
    const primary = await Address.findByIdAndUpdate(
      req.params.id,
      { isPrimary: true },
      { new: true }
    );

    console.log('Primary address updated:', primary);
    res.json({ success: true });
  } catch (err) {
    console.error('Error setting primary:', err);
    res.status(500).json({ message: 'Failed to set primary', error: err });
  }
});


export default router;
