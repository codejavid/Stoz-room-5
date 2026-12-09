
import User from "../models/User.js";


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
            })
        }else{
            return res.status(400).json({message:"Invaild user data"});
        }
        
    }catch(error){
        console.log("error");
    }

}