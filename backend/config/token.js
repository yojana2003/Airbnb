import jwt from "jsonwebtoken"


// jwt generator function
//Token create karne ke liye (sign)
// Token verify karne ke liye (verify)

const genToken = async (userId)=>{
    try {
        let token= await jwt.sign({userId},process.env.SECRET_KEY,{expiresIn:"7d"})
        return token
    } catch (error) {
        console.log("token error")
    }
}

export default genToken;
