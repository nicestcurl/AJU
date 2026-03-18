import express from 'express'
import { lecturerList ,loginLecturer,appointmentsLecturer,appointmentCancel,appointmentComplete,lecturerDashboard,updateLecturerProfile,lecturerProfile} from '../controllers/lecturerController.js'
import authDoctor from '../middlewares/authLecturer.js'


const lecturerRouter = express.Router()
lecturerRouter.get('/list',lecturerList)
lecturerRouter.post('/login',loginLecturer)
lecturerRouter.get('/appointments',authDoctor,appointmentsLecturer)
lecturerRouter.post('/complete-appointment',authDoctor,appointmentComplete)
lecturerRouter.post('/cancel-appointment',authDoctor,appointmentCancel)
lecturerRouter.get('/dashboard',authDoctor,lecturerDashboard)
lecturerRouter.get('/profile',authDoctor,lecturerProfile)
lecturerRouter.post('/update-profile',authDoctor,updateLecturerProfile)

export default lecturerRouter