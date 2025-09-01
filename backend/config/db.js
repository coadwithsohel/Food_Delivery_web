import mongoose from "mongoose"

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected succses");
        
    } catch (error) {
        console.log("db error");
        
    }
}

export default connectDb;