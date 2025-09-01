import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../utils/genToken.js";
 
export const signUp = async (req, res) => {
    try {
        const { fullName, email, password, mobile, role } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User Already exist." });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 charactors" });
        }
        if (mobile.length < 10) {
            return res.status(400).json({ message: "Mobile no must be at least 10 digits" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            fullName,
            email,
            role,
            mobile,
            password: hashedPassword
        });

        const token = genToken(user._id);
        res.cookie("token", token, {
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
        });
        res.status(201).json({ message: "User created successfully", user });
    } catch (error) {
        return res.status(500).json({ message: `sign up error ${error}` });
    }
};

export const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User does not exist." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "incorrect password" });
        }

        const token = genToken(user._id);
        res.cookie("token", token, {
            secure: false,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
        });
        res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({ message: `sign in error ${error}` });
    }
};

export const signOut = async (req, res) => {
    try {
        res.clearCookie("token");
        return res.status(200).json({ message: "log out successfully" });
    } catch (error) {
        return res.status(500).json({ message: `sign out error ${error}` });
    }
};