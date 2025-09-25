// const express = require('express')
// const mongoose=require('mongoose')
// const cors = require('cors')
// const jwt = require("jsonwebtoken");
// const devUser= require('./devModels')
// const reviewModel = require('./reviewModel')
// const app = express()
// app.use(express.json())
// const middleware =require('./middleware')
// mongoose.connect("mongodb+srv://deployment:deployment123@cluster0.se6w0wb.mongodb.net/deploy?retryWrites=true&w=majority&appName=Cluster0").then(()=>console.log("MONGODB connected")).catch(err=>console.log(err))
// app.get('/',(req,res)=>{
//     res.send("hello world")
// })
// app.post('/register',async(req,res)=>{
//     try{
//       const{fullname,email,mobile,skill,password,confirmPassword}= req.body;
//       const exist = await devUser.findOne({email});
//       if(exist){
//         return res.status(403).json({message:"Email already exist"})
//       }
//       if(password!=confirmPassword){
//         return res.status(403).json({message:"check the password"})
//       }
//       let newUSer =new devUser({
//         fullname,email,mobile,skill,password,confirmPassword
//       })
//       await newUSer.save();
//       return res.status(200).json("user Registration successfull")
//     }
//     catch(err){
//         console.log(err);
//         return res.status(500).json("server Error");
//     }
// })
 
// app.post('/login', async(req,res)=>{
//     try{
//         const{email,password}=req.body;
//         const exist = await devUser.findOne({email})
//         if(!exist){
//         return res.status(403).json({message:"user not exist"})
//         }
//         if(password!=exist.password){
//             return res.status(400).json({message:"Invalid password"})
//         }
//         let payload ={
//             user:{
//                 id:exist.id
//             }
//         }
//         jwt.sign(payload,"SecretKey",{expiresIn:"1h"},(err,token)=>{
//             if(err) throw err
//             return res.json({token})
//         })

//     }
//     catch(err){
//         console.log(err);
//         return res.status(500).json("server Error");
//     }

// })

// app.get('/allProfiles',middleware,async(req,res) =>{
//     try{
//         const allprofiles = await devUser.find();
//         return res.json(allprofiles)
//     }
//     catch(err){
//         console.log(err);
//         return res.status(500).json("server Error");
//     }
// })

// app.get('/myprofile',middleware,async(req,res) =>{
//     try{
//         const myProfiles = await devUser.findById(req.user.id);
//         return res.json(myProfiles)
//     }
//     catch(err){
//         console.log(err);
//         return res.status(500).json("server Error");
//     }
// })

// app.post('/addreview', middleware, async (req, res) => {
//     try {
//         const { taskworker, rating } = req.body;
//         const exist = await devUser.findById(req.user.id);
//         if (!exist) {
//             return res.status(404).json({ message: "User not found" });
//         }
//         const newReview = new reviewModel({
//             taskprovider: exist.fullname,
//             taskworker,
//             rating
//         });
//         await newReview.save(); // await is safer here
//         return res.status(200).json({ message: "Review added successfully" });
//     } catch (err) {
//         console.log(err);
//         return res.status(500).json("server Error");
//     }
// });
// app.get('/myreview', middleware, async (req, res) => {
//     try {
//         let allreview = await reviewModel.find();
//         let myreviews = await allreview.filter(r=>r.taskworker.toString()===req.user.id)
//         res.status(200).json(myreviews)
//     } catch (err) {
//         console.log(err);
//         return res.status(500).json("server Error");
//     }
// });


// app.listen(5000,()=>{
//     console.log("port running on the server 5000")
// })
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const devUser = require('./devModels');
const reviewModel = require('./reviewModel');
const middleware = require('./middleware');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

// MongoDB connection
mongoose.connect(
  "mongodb+srv://deployment:deployment123@cluster0.se6w0wb.mongodb.net/deploy?retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => console.log("MONGODB connected"))
.catch(err => console.log(err));

// Test route
app.get('/', (req, res) => {
    res.send("Hello World");
});

// REGISTER
app.post('/register', async (req, res) => {
    try {
        const { fullname, email, mobile, skill, password, confirmPassword } = req.body;

        const exist = await devUser.findOne({ email });
        if (exist) return res.status(409).json({ message: "Email already exists" });

        if (password !== confirmPassword) return res.status(400).json({ message: "Passwords do not match" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new devUser({
            fullname,
            email,
            mobile,
            skill,
            password: hashedPassword,
            confirmPassword: hashedPassword
        });

        await newUser.save();
        return res.status(201).json({ message: "User registration successful" });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Server Error" });
    }
});

// LOGIN
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const exist = await devUser.findOne({ email });
        if (!exist) return res.status(404).json({ message: "User does not exist" });

        const isMatch = await bcrypt.compare(password, exist.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid password" });

        const payload = { user: { id: exist.id } };

        jwt.sign(payload, "SecretKey", { expiresIn: "1h" }, (err, token) => {
            if (err) throw err;
            return res.json({ token });
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Server Error" });
    }
});

// GET ALL PROFILES
app.get('/allProfiles', middleware, async (req, res) => {
    try {
        const allProfiles = await devUser.find();
        return res.json(allProfiles);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Server Error" });
    }
});

// GET MY PROFILE
app.get('/myprofile', middleware, async (req, res) => {
    try {
        const myProfile = await devUser.findById(req.user.id);
        return res.json(myProfile);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Server Error" });
    }
});

/// ... other imports remain the same

// ADD REVIEW
app.post('/addreview', middleware, async (req, res) => {
    try {
        const { taskworker, rating } = req.body;

        const provider = await devUser.findById(req.user.id);
        if (!provider) return res.status(404).json({ message: "User not found" });

        const newReview = new reviewModel({
            taskprovider: provider._id,
            taskworker,
            rating
        });

        await newReview.save();
        return res.status(200).json({ message: "Review added successfully" });

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Server Error" });
    }
});

// GET MY REVIEWS (reviews given by me)
app.get('/myreview', middleware, async (req, res) => {
    try {
        const myReviews = await reviewModel.find({ taskprovider: req.user.id })
            .populate("taskworker", "fullname email skill mobile");
        return res.status(200).json(myReviews);
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Server Error" });
    }
});


// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
