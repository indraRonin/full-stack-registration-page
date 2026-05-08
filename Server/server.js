const dotenv = require('dotenv')
dotenv.config();
const express = require('express')
const app = express();
const router = require("./routes/auth-router")
const cors = require('cors')
const connectDb = require("./utils/db")
const PORT = 3000;

var corsOptions = {
  origin: 'http://localhost:5173',
  methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/auth",router)

app.get("/",(req,res)=>{
    res.send("Welcome this is the response that you requested!!")
})

app.get("/register", (req,res)=>{
    res.send("Welcome to the Registration Page");
});

connectDb().then(()=>{
app.listen(PORT, ()=>{
    console.log(`Server is running on PORT: ${PORT}`);
    
})
})