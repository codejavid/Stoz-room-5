import jwt from "jsonwebtoken";
import User from "../models/User.js";



// Protect route - verify token

export const protect = async (req, res, next) => {

    const check = true;

    if(check){
        next();
    }else{
        console.log("User must login");
    }


}

// Admin middleware

// export const admin = (req,res, next) => {


// }
