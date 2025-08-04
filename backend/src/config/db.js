import mongooose from "mongoose";

export const connectDB = async() => {
    try {
        await mongooose.connect(process.env.MONGO_URI);
        console.log("MONGODB CONNECTED SUCCESSFULLY");
    } catch(error) {
        console.log("error while connecting the database", error);
        process.exit(1);
    }
}