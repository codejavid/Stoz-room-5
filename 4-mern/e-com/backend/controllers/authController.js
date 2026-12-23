
import User from "../models/User.js";
import jwt from "jsonwebtoken";


// JWT Token

const generateToken = (id) => {

    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn:"30d"
    })

}

// @desc Register user
// @route POST /api/auth/register

export const registerUser = async(req, res) => {

    try{

        const { name, email, password } = req.body;

        const userExist = await User.findOne({email});

        if(userExist){
            return res.status(400).json({message:"User already exist"});
        }

        const user = await User.create(
            {
                name, 
                email,
                password
            }
        )

        if(user){
            res.status(201).json({
                _id:user._id,
                name:user.name,
                email:user.email,
                token:generateToken(user._id)
            })
        }else{
            return res.status(400).json({message:"Invaild user data"});
        }
        
    }catch(error){
        console.log(error.message);
    }

}


// @desc Login user
// @route POST /api/auth/login

export const loginUser = async(req, res) => {

    try{

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if(user && await user.matchPassword(password)){
        
            res.status(200).json({
                _id:user._id,
                name:user.name,
                email:user.email,
                isAdmin:user.isAdmin,
                token:generateToken(user._id)
            })

        }else{
            return res.status(401).json({message:"Invaild email or password"});
        }
        
    }catch(error){
        console.log("error");
    }

}


// @desc Get user profile
// @route GET /api/auth/profile

export const getUserProfile = async(req, res) => {

    console.log(req);

     try{

       const user = await User.findById(req.user._id).select("-password");
       res.json(user);
        
    }catch(error){
        console.log(error);
    }

}