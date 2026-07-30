import bcrypt from "bcryptjs"
import User from "../models/user.model.js"
import genToken from "../config/token.js"

// ======= Signup =======


export const signUp = async (req,res) => {
  try {
     
    let { name, email, password } = req.body

    //check is user is already exist

    let existing = await User.findOne({ email })

    // if user is exist return error message
    if (existing) {
      return res.status(400).json({ message: "user is already exist" })
    }

    //hash password throught bcrypt 

    let hashPassword = await bcrypt.hash(password, 10)


    // user create

    let user = await User.create({
      name,
      email,
      password: hashPassword
    })

    // create token with the help of userID that we create ^

    let token = await genToken(user._id)

    //parse the token in cookies

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENVIRONMENT = "Production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    })
    return res.status(201).json(user)
  } catch (error) {  
    return res.status(500).json({ message: `signup error ${error}` })
  }

}

// ========= Login ========

export const login = async (req,res)=>{

  try {
    //input detail

    let {email,password}=req.body

    // check user is exist or not 
    let user = await User.findOne({email})
    
    if(!user){
      return res.status(400).json({message: "user is not exit"})
    }
    
    //compare password using bcrpt

    let isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch){
      return res.status(400).json({message: "incorrect password"})
    }

 // generate token
  let token = await genToken(user._id)

  //parse token in cookies

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENVIRONMENT = "Production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    })
    return res.status(200).json(user)

  } catch (error) {
        return res.status(500).json({ message: `Login error ${error}` })

  }
}


// ======= LogOut ========


export const logOut = async(req,res)=>{
  try {
    
    // clear cookies

    res.clearCookie("token")
    return res.status(200).json({message: "Logout successfully"})
  } catch (error) {
    return res.status(500).json({message:`logout error ${error}`})
  }
}
