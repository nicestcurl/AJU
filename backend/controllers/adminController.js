import validator from 'validator'
import bycrypt from 'bcrypt'
import lecturerModel from '../models/lecturerModel.js'
import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'






//API for adding lecturer

const addLecturer = async (req,res)=>{
    try {
        const { name ,email ,password ,speciality ,degree ,experience ,about ,fees ,address } = req.body
        const imageFile = req.file

        //checking for all data to add lecturer

        if(!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address){
            return res.json({success:false ,message:"Missing Details"})
        }

        //Validating email format
        if(! validator.isEmail(email)){
            return res.json({success:false ,message:"Please enter a valid email"})
        }

        //Validating a strong password
        if(password.length < 8){
            return res.json({success:false ,message:"Please enter a strong password"})
        }
        const salt = await  bycrypt.genSalt(10)
        const hashedPassword = await bycrypt.hash(password, salt)

        const imagePath = imageFile ? imageFile.path : null
  

        const lecturerData = {
            name,
            email,
            image : imagePath,
            password:hashedPassword,
            speciality,
            degree,
            experience,
            about,
            address:JSON.parse(address),
            date:Date.now()
        }

        const newLecturer = new lecturerModel(lecturerData)
        await newLecturer.save()

        res.json({success:true,message:"Lecturer Added"})

    } catch (error) {
        console.log(error)
        res.json({success:false , message:error.message})
    }
   
}
//API for admin login
const loginAdmin = async (req,res)=>{
    try {
        
        const {email ,password} = req.body
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email+password,process.env.JWT_SECRET)
            res.json({success:true,token})
        } 
        else {
            res.json({success:false ,message:"Invalid credentials"})
        }

    } catch (error) {
        console.log(error)
        res.json({success:false , message:error.message})
    }
}

//API to get all lecturers list for admin panel
const allLecturers  = async (req,res) => {
    try {
        
        const lecturers = await lecturerModel.find({}).select('-password')
        res.json({success:true ,lecturers})

    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}


//API to get dashboard data for adminpanel

const adminDashboard = async (req,res) => {
    try {

        const lecturers = await lecturerModel.find({})
        const users = await userModel.find({})
        
        const dashData = {
            lecturers:lecturers.length,
            users:users.length,
            
            

        }
        res.json({success:true ,dashData})

        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

export {addLecturer ,loginAdmin ,allLecturers,adminDashboard}