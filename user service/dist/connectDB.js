import mongoose from "mongoose";
const DBconnect = async () => {
    try {
        mongoose.connect(process.env.MONGO_URI, {
            dbName: "spotify"
        });
        console.log("DB connected");
    }
    catch (error) {
        console.log(error);
    }
};
export default DBconnect;
//# sourceMappingURL=connectDB.js.map