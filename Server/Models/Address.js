import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  address: String,
  address1: String,
  address2: String,
  pincode: String,
  type: String,
  isPrimary: {
    type: Boolean,
    default: false
  }
  }, {
  timestamps: true 
});

export default mongoose.model('Address', addressSchema);
