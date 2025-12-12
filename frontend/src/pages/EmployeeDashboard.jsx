"use client"

import { useState, useEffect } from "react"
import { formatCurrency } from "../utils/formatCurrency"
import { Diamond, CheckCircle, Calendar } from "lucide-react"
import { diamondAPI, polishingAPI } from "../services/api"
import { useAuth } from "../contexts/AuthContext"
import DiamondCard from "../components/DiamondCard"
import LoadingSpinner from "../components/LoadingSpinner"
import toast from "react-hot-toast"

const EmployeeDashboard = () => {
  const { user } = useAuth()
  const [assignedDiamonds, setAssignedDiamonds] = useState([])
  const [polishingHistory, setPolishingHistory] = useState([])
  const [earnings, setEarnings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [activeTab, setActiveTab] = useState("assigned")

  useEffect(() => {
    fetchDashboardData()
  }, [selectedMonth, selectedYear])

  const fetchDashboardData = async () => {
    try {
      const [diamondsRes, recordsRes, earningsRes] = await Promise.all([
        diamondAPI.getAllDiamonds({ status: "assigned" }),
        polishingAPI.getPolishingRecords({ month: selectedMonth, year: selectedYear }),
        polishingAPI.getEarnings({ month: selectedMonth, year: selectedYear }),
      ])

      setAssignedDiamonds(diamondsRes.data)
      setPolishingHistory(recordsRes.data)
      setEarnings(earningsRes.data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  const currentYear = new Date().getFullYear()
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i)
  const months = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Employee Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user.firstName}! Track your work and earnings.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Diamond className="h-6 w-6 text-blue-600" />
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
                <p className="text-2xl font-bold text-gray-900">{earnings?.completedJobs || 0}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <span className="text-yellow-600 font-semibold text-lg">₹</span>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Fixed Salary</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(earnings?.fixedSalary)}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <span className="text-purple-600 font-semibold text-lg">₹</span>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Per-Polish Earnings</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(earnings?.perPolishEarnings)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Total Earnings Card */}
        <div className="card mb-8 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Total Earnings</h2>
              <p className="text-primary-100">
                {months.find((m) => m.value === selectedMonth)?.label} {selectedYear}
              </p>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold">{formatCurrency(earnings?.totalEarnings)}</p>
              <p className="text-primary-100">Fixed + Per-Polish</p>
            </div>
          </div>
        </div>

        {/* Date Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Month</label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(Number.parseInt(e.target.value))}
              className="select-field"
            >
              {months.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number.parseInt(e.target.value))}
              className="select-field"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab("assigned")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "assigned" ? "bg-white text-primary-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Current Work
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              activeTab === "history" ? "bg-white text-primary-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Work History
          </button>
        </div>

        {/* Content based on active tab */}
        {activeTab === "assigned" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Currently Assigned Diamonds</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {assignedDiamonds.map((diamond) => (
                <DiamondCard key={diamond._id} diamond={diamond} onView={() => console.log("View diamond:", diamond)} />
              ))}
            </div>
            {assignedDiamonds.length === 0 && (
              <div className="text-center py-12">
                <Diamond className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No diamonds currently assigned to you.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === "history" && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Work History - {months.find((m) => m.value === selectedMonth)?.label} {selectedYear}
            </h2>
            <div className="space-y-4">
              {polishingHistory.map((record) => (
                <div key={record._id} className="card">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {record.diamondId?.name || "Unknown Diamond"}
                        </h3>
                        <span
                          className={`status-badge ${
                            record.status === "completed" ? "status-done" : "status-assigned"
                          }`}
                        >
                          {record.status === "completed" ? "Completed" : "In Progress"}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                        <div>
                          <p className="font-medium">Diamond ID</p>
                          <p>{record.diamondId?.diamondId}</p>
                        </div>
                        <div>
                          <p className="font-medium">Carat</p>
                          <p>{record.diamondId?.carat}</p>
                        </div>
                        <div>
                          <p className="font-medium">Start Date</p>
                          <p>{new Date(record.startDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="font-medium">Earnings</p>
                          <p className="font-semibold text-green-600">{formatCurrency(record.perPolishPrice)}</p>
                        </div>
                      </div>
                      {record.endDate && (
                        <div className="mt-2 text-sm text-gray-600">
                          <p>
                            <span className="font-medium">Completed:</span>{" "}
                            {new Date(record.endDate).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {polishingHistory.length === 0 && (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No work history for the selected period.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default EmployeeDashboard
