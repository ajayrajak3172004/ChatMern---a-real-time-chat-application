import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from 'bcryptjs';
import { sendOTP } from "../utils/sendMail.js";


//function for creating new user account
export const SignUp = async (req, res) => {
    try {
        const { fullName, email, password, confirmPassword } = req.body;

        if (!fullName || !email || !password || !confirmPassword) {
            return res.json({ success: false, message: 'All fields are required' });
        }

        if (password !== confirmPassword) {
            return res.json({ success: false, message: 'Passwords mismatch' });
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.json({ success: false, message: 'Account already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
            otp,
            isVerified: false
        });

        await sendOTP(email, otp);

        return res.json({
            success: true,
            message: "OTP sent to your email",
            email
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}

export const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    //  console.log(email,otp)
    const user = await User.findOne({ email });
    if (!user) return res.json({ success: false, message: "User not found" });
    // console.log(user)

    if (user?.otp !== otp)
        return res.json({ success: false, message: "Invalid OTP" });

    user.isVerified = true;
    user.otp = null;
    await user.save();

    const token = generateToken(user._id);

    res.json({
        success: true,
        message: "Email verified!",
        token,
        user
    });
};



//function for login user account
export const LogIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({ success: false, message: 'All fields are required' });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: 'Invalid Credentials' });
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.json({ success: false, message: 'Invalid Credentials' });
        }

        if (!user.isVerified) {
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            user.otp = otp;
            await user.save();
            sendOTP(email, otp);

            return res.json({
                success: true,
                message: "Verify OTP to login",
                email
            });
        }

        const token = generateToken(user._id);

        return res.json({
            success: true,
            token,
            user,
            message: "Login successful."
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};


//controller to check  if user is authenticated 
export const CheckAuth = (req, res) => {
    res.json({ success: true, user: req.user })
}

//update User proile 
export const UpdateUserProile = async (req, res) => {
    try {
        const { fullName, bio,theme } = req.body; 
        const userId = req.user._id;

        let updatedUser;

        // check if profilePic exists before uploading
        if (req.body.profilePic) {
            const upload = await cloudinary.uploader.upload(req.body.profilePic);
            updatedUser = await User.findByIdAndUpdate(userId, { profilePic: upload.secure_url, fullName, bio,theme }, { new: true });
        } else {
            updatedUser = await User.findByIdAndUpdate(userId, { fullName, bio,theme }, { new: true });
        }

        res.json({ success: true, user: updatedUser, message: "Profile updated successfully." });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
}
