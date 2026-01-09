// pages/DoctorDashboard.jsx
import { useState } from 'react'
import { Calendar, Users, Clock, DollarSign, Star, Settings, Bell, LogOut, CheckCircle, XCircle, Filter } from 'lucide-react'

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments')
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      patientName: 'Amit Sharma',
      patientAge: 45,
      patientGender: 'Male',
      date: '2024-12-20',
      time: '10:00 AM',
      type: 'New',
      symptoms: 'Chest pain, shortness of breath',
      status: 'pending'
    },
    {
      id: 2,
      patientName: 'Priya Patel',
      patientAge: 32,
      patientGender: 'Female',
      date: '2024-12-20',
      time: '11:30 AM',
      type: 'Follow-up',
      symptoms: 'Hypertension check',
      status: 'confirmed'
    },
    {
      id: 3,
      patientName: 'Rahul Verma',
      patientAge: 58,
      patientGender: 'Male',
      date: '2024-12-21',
      time: '02:00 PM',
      type: 'New',
      symptoms: 'Irregular heartbeat',
      status: 'pending'
    }
  ])

  const stats = {
    totalAppointments: 156,
    todayAppointments: 8,
    pendingApprovals: 3,
    totalEarnings: 125000
  }

  const handleApprove = (id) => {
    setAppointments(appointments.map(app => 
      app.id === id ? {...app, status: 'confirmed'} : app
    ))
  }

  const handleReject = (id) => {
    setAppointments(appointments.map(app => 
      app.id === id ? {...app, status: 'rejected'} : app
    ))
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600">Welcome back, Dr. Rajesh Kumar</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg">
            <Bell className="h-5 w-5" />
          </button>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalAppointments}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <Calendar className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-2xl font-bold text-gray-900">{stats.todayAppointments}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Approvals</p>
              <p className="text-2xl font-bold text-gray-900">{stats.pendingApprovals}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Earnings</p>
              <p className="text-2xl font-bold text-gray-900">₹{stats.totalEarnings.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">👨‍⚕️</span>
              </div>
              <div>
                <h3 className="font-bold">Dr. Rajesh Kumar</h3>
                <p className="text-red-600 text-sm">Cardiologist</p>
                <div className="flex items-center mt-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-medium ml-1">4.8</span>
                </div>
              </div>
            </div>
            
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('appointments')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'appointments' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <Calendar className="h-5 w-5 mr-3" />
                Appointments
              </button>
              <button
                onClick={() => setActiveTab('patients')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'patients' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <Users className="h-5 w-5 mr-3" />
                My Patients
              </button>
              <button
                onClick={() => setActiveTab('schedule')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'schedule' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <Clock className="h-5 w-5 mr-3" />
                Schedule
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'reviews' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <Star className="h-5 w-5 mr-3" />
                Reviews
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'profile' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <Settings className="h-5 w-5 mr-3" />
                Profile Settings
              </button>
            </nav>
            
            <button className="w-full flex items-center justify-center px-4 py-3 mt-6 text-red-600 hover:bg-red-50 rounded-lg transition">
              <LogOut className="h-5 w-5 mr-2" />
              Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeTab === 'appointments' && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b flex justify-between items-center">
                <h2 className="text-xl font-bold">Today's Appointments</h2>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </button>
                  <select className="border border-gray-300 rounded-lg px-3 py-1">
                    <option>All Status</option>
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>
              
              <div className="divide-y">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{appointment.patientName}</h3>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-gray-600">{appointment.patientAge} years, {appointment.patientGender}</span>
                          <span className={`px-2 py-1 rounded-full text-xs ${appointment.type === 'New' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                            {appointment.type}
                          </span>
                        </div>
                        <p className="text-gray-700 mt-2">{appointment.symptoms}</p>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-lg font-bold">{appointment.time}</div>
                        <div className="text-gray-600">{appointment.date}</div>
                        <div className="mt-2">
                          {appointment.status === 'pending' ? (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleApprove(appointment.id)}
                                className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm flex items-center"
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Approve
                              </button>
                              <button
                                onClick={() => handleReject(appointment.id)}
                                className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm flex items-center"
                              >
                                <XCircle className="h-4 w-4 mr-1" />
                                Reject
                              </button>
                            </div>
                          ) : (
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              appointment.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                              appointment.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex justify-end space-x-3 mt-4">
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        View Details
                      </button>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                        Start Consultation
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard