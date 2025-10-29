import mongoose from "mongoose";

const DBconnect = async()=>{
    try {
        mongoose.connect(process.env.MONGO_URI as string, {
            dbName:"spotify"
        });
        console.log("DB connected")
    } catch (error: any) {
        console.log(error)
    }
}

export default DBconnect;