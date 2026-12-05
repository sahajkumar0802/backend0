// require('dotenv').config({path: './.env'}) ye kaam krega lekin dekhne mai aacha nhi lag rha hai
import dotenv from "dotenv";

import connectDB from "./db/index.js";
import { app } from "./app.js"; // <-- Add this line (use `import app from "./app.js"` if you used `export default app`)

 dotenv.config({
     path: "./.env"
})



connectDB()

.then(()=>{
    app.listen(process.env.PORT || 8000,()=>{
        console.log(`Server is running at port : ${process.env.PORT || 8000}`);
    })

     app.on("error", (error) => {
        console.log("SERVER ERROR: ", error);
    });
})


.catch((err)=>{
    console.log("MONGO db connection failed !!!!! ", err);
    
})
//console.log("Mongo URI loaded:", !!process.env.MONGODB_URI);







/*
import expreess from "express";
const app = express();
( async () =>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        app.on("error", (error) => {
            console.log("ERRR: ", error);
            throw error

        })

        app.listen(process.env.PORT, () =>{
            console.log(`App is running on port ${process.env.PORT}`);

        })
    }
    catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
})()

*/

// function connectToDatabase() {}

// connectToDatabase();