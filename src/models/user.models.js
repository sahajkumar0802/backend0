import mongoose, {Schema} from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
        username: {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
            index : true //searching field kissi bhi field mai enable krta hai
        },

        email: {
            type : String,
            required : true,
            unique : true,
            lowercase : true,
            trim : true,
        },

        fullname: {
            type : String,
            required : true,
            lowercase : true,
            trim : true,
            index : true //searching field kissi bhi field mai enable krta hai
        },

        avatar: {
            type : String,
            required : true,
           
        },
        coverImage: {
            type : String,
           
        },
        watchHistory: [
            {
                type: Schema.Types.ObjectId,
                ref: "Video"
            }
        ],

        password:{
            type : String,
            required : [true, "Password is required"],
            minlength : 6
        },

        refreshToken: {
            type: String,
        },
    },{
        timestamps: true,
    }

)

userSchema.pre("save", async function (next){
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10)
    next()
}) // password to encrypt krna

userSchema.methods.isPasswordCorrect = async function (password){
    return await bcrypt.compare(password, this.password)
} // password shi hai ya mhi

userSchema.methods.generateAccessToken = function (){
    jwt.sign({
        _id: this.id,
        username: this.username,
        email: this.email,
        fullname: this.fullname,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRES_IN
    }


)
}
userSchema.methods.generateRefreshToken = function(){
     jwt.sign({
        _id: this.id,
        
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN
    }


)
}


export const User = mongoose.model("User", userSchema)