// pages/BookAppointment.jsx - Update the doctor data fetch
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Calendar, Clock, User, Mail, Phone, AlertCircle, Check } from 'lucide-react'
import { getDoctorById } from '../data/doctors'

const BookAppointment = () => {
  const { doctorId } = useParams()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  
  // Get doctor data
  const doctor = getDoctorById(doctorId)

  if (!doctor) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="text-6xl mb-6">😞</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Doctor Not Found</h1>
        <p className="text-gray-600 mb-8">Unable to book appointment for this doctor.</p>
        <Link
          to="/doctors"
          className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition duration-300 font-medium"
        >
          Find Another Doctor
        </Link>
      </div>
    )
  }

  const [formData, setFormData] = useState({
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    date: '',
    timeSlot: '',
    symptoms: '',
    notes: ''
  })

}

export default BookAppointment