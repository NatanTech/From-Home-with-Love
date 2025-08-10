import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, unique: true, required: true, lowercase: true, index: true },
    passwordHash: { type: String },
    provider: { type: String, default: 'local' },
    providerId: { type: String },
    verified: { type: Boolean, default: false },
    emailVerifyToken: { type: String },
    resetToken: { type: String },
    resetTokenExp: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);


