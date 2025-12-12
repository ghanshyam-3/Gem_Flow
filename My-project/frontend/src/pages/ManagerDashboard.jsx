"use client"

import { useState, useEffect } from "react"
import { Users, Diamond, Clock, CheckCircle } from "lucide-react"
import { formatCurrency } from "../utils/formatCurrency"
import { diamondAPI, polishingAPI, userAPI } from "../services/api"
import { useAuth } from "../contexts/AuthContext"
import DiamondCard from "../components/DiamondCard"
import Modal from "../components/Modal"
import AssignDiamondForm from "../components/AssignDiamondForm"
import LoadingSpinner from "../components/LoadingSpinner"
import toast from "react-hot-toast"

const ManagerDashboard = () => {
  const { user } = useAuth()
  const [diamonds, setDiamonds] = useState([])
  const [polishingRecords, setPolishingRecords] = useState([])
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [selectedDiamond, setSelectedDiamond] = useState(null)
  const [activeTab, setActiveTab] = useState("approved")

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [diamondsRes, recordsRes, employeesRes] = await Promise.all([
        diamondAPI.getAllDiamonds(),
        polishingAPI.getPolishingRecords(),
        userAPI.getEmployees(),
      ])

      setDiamonds(diamondsRes.data)
      setPolishingRecords(recordsRes.data)
      setEmployees(employeesRes.data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }

  const handleAssignDiamond = (diamond) => {
    setSelectedDiamond(diamond)
    setShowAssignModal(true)
  }

  const handleSubmitAssignment = async (assignmentData) => {
    try {
      await polishingAPI.assignDiamond({
        diamondId: selectedDiamond._id,
        ...assignmentData,
      })
      toast.success("Diamond assigned successfully!")
      setShowAssignModal(false)
      setSelectedDiamond(null)
      fetchDashboardData()
    } catch (error) {
      toast.error("Failed to assign diamond")
    }
  }

  const handleCompletePolishing = async (record) => {
    try {
      await polishingAPI.completePolishing(record.recordId)
      toast.success("Polishing marked as complete!")
      fetchDashboardData()
    } catch (error) {
      toast.error("Failed to complete polishing")
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  const approvedDiamonds = diamonds.filter((d) => d.status === "approve_for_polish")
  const assignedDiamonds = diamonds.filter((d) => d.status === "assigned")
  const activeRecords = polishingRecords.filter((r) => r.status !== "completed")
  const completedRecords = polishingRecords.filter((r) => r.status === "completed")

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Manager Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {user.firstName}! Manage diamond assignments and polishing.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Diamond className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Approved for Polish</p>
                <p className="text-2xl font-bold text-gray-900">{approvedDiamonds.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Currently Assigned</p>
                <p className="text-2xl font-bold text-gray-900">{assignedDiamonds.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Completed Jobs</p>
                <p className="text-2xl font-bold text-gray-900">{completedRecords.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Available Employees</p>
                <p className="text-2xl font-bold text-gray-900">{employees.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab("approved")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "approved" ? "bg-white text-primary-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Approved Diamonds
          </button>
          <button
            onClick={() => setActiveTab("assigned")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "assigned" ? "bg-white text-primary-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Assigned Work
          </button>
          <button
            onClick={() => setActiveTab("completed")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "completed" ? "bg-white text-primary-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Completed Jobs
          </button>
        </div>

        {/* Content based on active tab */}
        {activeTab === "approved" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Diamonds Ready for Assignment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {approvedDiamonds.map((diamond) => (
                <div key={diamond._id} className="relative">
                  <DiamondCard diamond={diamond} onView={() => console.log("View diamond:", diamond)} />
                  <div className="mt-4">
                    <button onClick={() => handleAssignDiamond(diamond)} className="btn-primary w-full text-sm">
                      Assign to Employee
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {approvedDiamonds.length === 0 && (
              <div className="text-center py-12">
                <Diamond className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No diamonds approved for polishing.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "assigned" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Polishing Jobs</h2>
            <div className="space-y-4">
              {activeRecords.map((record) => (
                <div key={record._id} className="card">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {record.diamondId?.name || "Unknown Diamond"}
                        </h3>
                        <span className="status-badge status-assigned">Assigned</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>
                          <p className="font-medium">Diamond ID</p>
                          <p>{record.diamondId?.diamondId}</p>
                        </div>
                        <div>
                          <p className="font-medium">Employee</p>
                          <p>
                            {record.employeeId?.firstName} {record.employeeId?.lastName}
                          </p>
                        </div>
                        <div>
                          <p className="font-medium">Per-Polish Price</p>
                          <p>{formatCurrency(record.perPolishPrice)}</p>
                        </div>
                        <div>
                          <p className="font-medium">Start Date</p>
                          <p>{new Date(record.startDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      {record.notes && (
                        <div className="mt-2">
                          <p className="text-sm text-gray-600">
                            <span className="font-medium">Notes:</span> {record.notes}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="mt-4 md:mt-0 md:ml-4">
                      <button
                        onClick={() => handleCompletePolishing(record)}
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                      >
                        Mark Complete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {activeRecords.length === 0 && (
              <div className="text-center py-12">
                <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No active polishing jobs.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "completed" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Completed Polishing Jobs</h2>
            <div className="space-y-4">
              {completedRecords.map((record) => (
                <div key={record._id} className="card">
                  <div className="flex items-center space-x-4 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {record.diamondId?.name || "Unknown Diamond"}
                    </h3>
                    <span className="status-badge status-done">Completed</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-gray-600">
                    <div>
                      <p className="font-medium">Diamond ID</p>
                      <p>{record.diamondId?.diamondId}</p>
                    </div>
                    <div>
                      <p className="font-medium">Employee</p>
                      <p>
                        {record.employeeId?.firstName} {record.employeeId?.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="font-medium">Per-Polish Price</p>
                      <p>{formatCurrency(record.perPolishPrice)}</p>
                    </div>
                    <div>
                      <p className="font-medium">End Date</p>
                      <p>{new Date(record.endDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {completedRecords.length === 0 && (
              <div className="text-center py-12">
                <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No completed jobs yet.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Assign Diamond Modal */}
      <Modal
        isOpen={showAssignModal}
        onClose={() => setShowAssignModal(false)}
        title="Assign Diamond to Employee"
        size="lg"
      >
        <AssignDiamondForm
          diamond={selectedDiamond}
          employees={employees}
          onSubmit={handleSubmitAssignment}
          onCancel={() => setShowAssignModal(false)}
        />
      </Modal>
    </div>
  )
}

export default ManagerDashboard
