import mongoose,{schema} from "mongoose";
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

    this.password = bcrypt.hash(this.password, 10)
    next()
}) // password to encrypt krna

userSchema.methods.isPasswordCorrect = async function (password){
    return await bcrypt.compare(password, this.password)
} // password shi hai ya mhi


export const User = mongoose.model("User", userSchema)