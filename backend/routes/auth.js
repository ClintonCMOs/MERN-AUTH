import express from "express";
import User from "../models/User.js";
import {protect} from "../middleware/auth.js";


const router = express.Router();

router.post("/register", async (req, res) => {
    const {username, email, password} = req.body;

    try {
        if(!username || !email || !password){
            return res.status(400).json({message: "Please fill all fields"});
    }
    const userExists = await User.findOne({$or: [{email}, {username}]});
    if(userExists) {
        return res.status(409).json({success: false, message: "Email or username already exists"});
    }
const user = await User.create({
    username,
    email,
    password
})
const token = generateToken(user._id);

return res.status(201).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        token
    })          
} catch(err){
    console.error('Signup error:', err);
    res.status(500).json({message: "Server error"});
}
})



router.post("/login", async (req, res) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const user = await User.findOne({ email });

        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = generateToken(user._id);

        return res.status(200).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            token
        });

    } catch (err) {
         console.error("Login error:", err);
        return res.status(500).json({
            message: "Server error"
        });
    }
});


router.get("/me", protect, async (req, res) => {
res.status(200).json(req.user);
})
          
//Generate JWT Token
import jwt from "jsonwebtoken"; 
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "30d"
    });
};
export default router;      