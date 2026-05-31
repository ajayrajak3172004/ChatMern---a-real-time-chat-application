import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minlength: 6 },
    profilePic: { type: String, default: '' },
    bio: { type: String },
    theme: { type: String },
    otp: String,
    isVerified: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

// TTL index only for unverified users
UserSchema.index({ createdAt: 1 }, { expireAfterSeconds: 20, partialFilterExpression: { isVerified: false } });

const User = mongoose.model('User', UserSchema);
export default User;