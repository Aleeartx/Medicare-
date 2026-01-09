// pages/UserDashboard.jsx
import { useState } from 'react'
import { Calendar, Clock, User, Settings, LogOut, Plus } from 'lucide-react'

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('appointments')
  
  // Mock appointments data
  const appointments = [
    {
      id: 1,
      doctorName: 'Dr. Rajesh Kumar',
      specialization: 'Cardiologist',
      date: '2024-12-20',
      time: '10:00 AM',
      status: 'Confirmed',
      fee: 1500
    },
    // Add more appointments...
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
        <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition duration-300 font-medium flex items-center">
          <Plus className="h-5 w-5 mr-2" />
          New Appointment
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-red-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg">John Doe</h3>
                <p className="text-gray-600 text-sm">john@example.com</p>
              </div>
            </div>
            
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('appointments')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'appointments' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <Calendar className="h-5 w-5 mr-3" />
                My Appointments
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'profile' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <User className="h-5 w-5 mr-3" />
                Profile Settings
              </button>
              <button
                onClick={() => setActiveTab('medical')}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition ${activeTab === 'medical' ? 'bg-red-50 text-red-600' : 'hover:bg-gray-50'}`}
              >
                <Settings className="h-5 w-5 mr-3" />
                Medical Records
              </button>
              <button className="w-full flex items-center px-4 py-3 rounded-lg hover:bg-gray-50 transition text-red-600">
                <LogOut className="h-5 w-5 mr-3" />
                Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {activeTab === 'appointments' && (
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="px-6 py-4 border-b">
                <h2 className="text-xl font-bold">My Appointments</h2>
              </div>
              
              <div className="divide-y">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{appointment.doctorName}</h3>
                        <p className="text-red-600">{appointment.specialization}</p>
                        <div className="flex items-center space-x-6 mt-2">
                          <div className="flex items-center text-gray-600">
                            <Calendar className="h-4 w-4 mr-2" />
                            {appointment.date}
                          </div>
                          <div className="flex items-center text-gray-600">
                            <Clock className="h-4 w-4 mr-2" />
                            {appointment.time}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          appointment.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                          appointment.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {appointment.status}
                        </span>
                        <p className="text-2xl font-bold mt-2">₹{appointment.fee}</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-end space-x-3 mt-4">
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                        Reschedule
                      </button>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                        Cancel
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

export default UserDashboard