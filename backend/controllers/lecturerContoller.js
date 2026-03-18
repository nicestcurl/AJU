import lecturerModel from "../models/lecturerModel.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import appointmentModel from "../models/appointmentModel.js"


const changeAvailability = async (req,res) => {
    try {
        
        const {lecId} = req.body
        const lecData = await lecturerModel.findById(lecId)
        await lecturerModel.findByIdAndUpdate(lecId,{available: !lecData.available})
        res.json({success:true, message: 'Availability Changed'})

    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

const lecturerList = async (req,res) =>{
    try {
        const lecturers = await lecturerModel.find({}).select(['-password' ,'-email'])
        res.json({success:true ,lecturers})
        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

//API for lecturer login

const loginLecturer = async (req,res) => {
    try {

        const {email,password} = req.body
        const lecturer = await lecturerModel.findOne({email})

        if (!lecturer) {
            return res.json({success:false ,message:'Invalid credentials'})
        }
        const isMatch = await bcrypt.compare(password, lecturer.password)

        if (isMatch) {
            

            const token = jwt.sign({id:lecturer._id},process.env.JWT_SECRET)
            res.json({success:true, token})
        } else {
            res.json({success:false ,message:'Invalid credentials'})
        }
        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}
//API to get lecturer appointments for lecturer panel

const appointmentsLecturer = async(req,res)=>{
    try {

        const {lecId} = req.body
        const appointments = await appointmentModel.find({docId})

        res.json({success:true,appointments})
        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}
//API to mark appointment completed for lecturer panel

const appointmentComplete = async(req,res)=>{
    try {

        const {lecId,appointmentId} = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.docId === lecId) {
            await appointmentModel.findByIdAndUpdate(appointmentId,{isCompleted:true}) 
            return res.json({success:true,message:'Appointment Completed'})
        } else {
            return res.json({success:false,message:'Mark Failed'})
        }

        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

//API to cancel appointment for lecturer panel

const appointmentCancel = async(req,res)=>{
    try {

        const {lecId,appointmentId} = req.body

        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true}) 
            return res.json({success:true,message:'Appointment Cancelled'})
        } else {
            return res.json({success:false,message:'Cancellation Failed'})
        }

        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

//API to get dashboard data for lecturer panel

const lecturerDashboard = async(req,res)=>{
    try {

        const {docId} = req.body

        const appointments = await appointmentModel.find({docId})
        let earnings = 0

        appointments.map((item)=>{
            if (item.isCompleted) {
                earnings += item.amount
            }
        })

        let patients = []

        appointments.map((item)=>{
            if (!patients.includes(item.userId)) {
                patients.push(item.userId)

            }
        })

        const dashData = {
            earnings,
            appointments:appointments.length,
            patients:patients.length,
            latestAppointments:appointments.reverse().slice(0,5)
        }
        
        res.json({success:true, dashData})

    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

//API to get lecturer profile for lecturer panel

const lecturerProfile = async (req,res)=>{
    try {

        const {lecId} = req.body
        const profileData = await lecturerModel.findById(lecId).select('-password')

        res.json({success:true,profileData})
        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

//API to update lecturer profile data from lecturer panel

const updateLecturerProfile = async (req,res) => {
    try {

        const {lecId,fees,address,available} = req.body
        await lecturerModel.findByIdAndUpdate(lecId,{fees,address,available})
        res.json({success:true,message:'Profile Updated'})
        
    } catch (error) {
        console.log(error)
        res.json({success:false ,message:error.message})
    }
}

export {changeAvailability ,lecturerList ,loginLecturer, appointmentsLecturer ,appointmentCancel, appointmentComplete,lecturerDashboard,lecturerProfile,updateLecturerProfile}