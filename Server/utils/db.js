const mongoose = require('mongoose');

const URI = process.env.MONGODB_URI;
console.log(process.env.MONGODB_URI);

const connectDb = async () =>{
    try {
        await mongoose.connect(URI)
        console.log("Connection succeful to DB");
        
    } catch (error) {
        console.error("DB connection failed", error);
        process.exit(1);
        
    }
}

module.exports = connectDb;