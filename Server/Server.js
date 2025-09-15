import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import AddressRoutes from './Routes/AddressRoutes.js';
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/Ecommerce', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.get('/list', (req, res) => {
  res.send('Server is running');
});

app.use('/api/addresses', AddressRoutes)
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
