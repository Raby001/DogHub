import {Request, Response} from 'express'
import User from '../models/user.model.js'
import generateToken from '../utils/generateToken.js'

export const registerUser = async (req:Request, res:Response) => {
    try{
        // take user email, and password from the body
        const {email, password} = req.body
        // find the existing user in the database through email
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(409).json({message: 'User already exists with this email'});
        }
        // create a new user
        const newUser = new User({
            email,
            password
        })

        // save new user to the database
        await newUser.save()

        res.status(201).json({message: 'User register successfully!'})

    }catch(error){
        console.log(error);
        res.status(500).json({message: 'Sever error during the registeration!'})
    }
}

export const loginUser = async (req: Request, res: Response) => {
    try{
        const {email, password} = req.body;
        
        const user = await User.findOne({email});
        if(user && (await user.matchPassword(password))){
            res.json({
                _id: user._id,
                email: user.email,
                role: user.role,
                token: generateToken(user._id.toString())
            })
        }else{
            res.status(401).json({message: "Invalid email or password"})
        }
    }catch(error){
        console.log(error);
        res.status(500).json({message: 'Sever error during login'})
    }
}
