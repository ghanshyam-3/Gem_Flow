"use client"

import { useState, useEffect } from "react"
import { Plus, Diamond, Users, TrendingUp } from "lucide-react"
import { formatCurrency } from "../utils/formatCurrency"
import { diamondAPI, analyticsAPI, userAPI, polishingAPI } from "../services/api"
import { useAuth } from "../contexts/AuthContext"
import DiamondCard from "../components/DiamondCard"
import Modal from "../components/Modal"
import AddDiamondForm from "../components/AddDiamondForm"
import LoadingSpinner from "../components/LoadingSpinner"
import toast from "react-hot-toast"

const OwnerDashboard = () => {
  const { user } = useAuth()
  const [diamonds, setDiamonds] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [polishingRecords, setPolishingRecords] = useState([])
  const [polishLoading, setPolishLoading] = useState(false)
  const [polishSearch, setPolishSearch] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")

  useEffect(() => {
    fetchDashboardData()
  }, [])

  useEffect(() => {
    // When the owner selects the polishing records filter, fetch records
    const fetchPolishing = async () => {
      if (selectedStatus !== "polishing_records") return
      setPolishLoading(true)
      try {
        const res = await polishingAPI.getPolishingRecords()
        setPolishingRecords(res.data)
      } catch (error) {
        console.error("Failed to load polishing records", error)
        toast.error("Failed to load polishing records")
      } finally {
        setPolishLoading(false)
      }
    }

    fetchPolishing()
  }, [selectedStatus])

  const fetchDashboardData = async () => {
    try {
      const [diamondsRes, analyticsRes, usersRes] = await Promise.all([
        diamondAPI.getAllDiamonds(),
        analyticsAPI.getDashboard(),
        userAPI.getAllUsers(),
      ])

      setDiamonds(diamondsRes.data)
      setAnalytics(analyticsRes.data)
      setUsers(usersRes.data)
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast.error("Failed to load dashboard data")
    } finally {
      setLoading(false)
    }
  }

  const handleAddDiamond = async (diamondData) => {
    try {
      const res = await diamondAPI.addDiamond(diamondData)
      toast.success("Diamond added successfully!")
      setShowAddModal(false)
      // refresh data and switch to the new diamond's status so owner can see it immediately
      fetchDashboardData()
      const newStatus = res?.data?.diamond?.status || diamondData.status || "all"
      setSelectedStatus(newStatus)
    } catch (error) {
      toast.error("Failed to add diamond")
    }
  }

  const handleApproveDiamond = async (diamond) => {
    try {
      await diamondAPI.approveDiamond(diamond._id)
      toast.success("Diamond approved for polishing!")
      fetchDashboardData()
    } catch (error) {
      toast.error("Failed to approve diamond")
    }
  }

  const handleMoveToMarketplace = async (diamond) => {
    const price = prompt("Enter price for marketplace:", diamond.price || "")
    if (price !== null && price.trim() !== "" && !isNaN(price)) {
      try {
        await diamondAPI.moveToMarketplace(diamond._id, Number.parseFloat(price))
        toast.success("Diamond moved to marketplace!")
        await fetchDashboardData()
        setSelectedStatus("marketplace")
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to move diamond to marketplace")
      }
    }
  }

  

  const filteredDiamonds = diamonds.filter((diamond) => {
    if (selectedStatus === "all") return true
    return diamond.status === selectedStatus
  })

  if (loading) {
    return <LoadingSpinner />
  }

  const statusCounts = diamonds.reduce((acc, diamond) => {
    acc[diamond.status] = (acc[diamond.status] || 0) + 1
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Owner Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user.firstName}! Manage your diamond business.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Diamond className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Total Diamonds</p>
                <p className="text-2xl font-bold text-gray-900">{diamonds.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Total Users</p>
                <p className="text-2xl font-bold text-gray-900">{users.length}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Completed Jobs</p>
                <p className="text-2xl font-bold text-gray-900">{analytics?.completedJobs || 0}</p>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <span className="text-yellow-600 font-semibold text-lg">₹</span>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-500">Marketplace Revenue</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(analytics?.marketplaceRevenue?.totalRevenue)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Status Overview */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Diamond Status Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className="text-center p-4 bg-gray-50 rounded-lg">
                <p className="text-2xl font-bold text-gray-900">{count}</p>
                <p className="text-sm text-gray-500 capitalize">{status.replace("_", " ")}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedStatus("all")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedStatus === "all" ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              All Diamonds
            </button>
            <button
              onClick={() => setSelectedStatus("in_stock")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedStatus === "in_stock"
                  ? "bg-primary-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              In Stock
            </button>
            <button
              onClick={() => setSelectedStatus("approve_for_polish")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedStatus === "approve_for_polish"
                  ? "bg-primary-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setSelectedStatus("done")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedStatus === "done" ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setSelectedStatus("polishing_records")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedStatus === "polishing_records" ? "bg-primary-600 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Polishing Records
            </button>
          </div>

          <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Add Diamond</span>
          </button>
        </div>

        {/* Diamonds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDiamonds.map((diamond) => (
            <div key={diamond._id} className="relative">
              <DiamondCard
                diamond={diamond}
                onView={() => console.log("View diamond:", diamond)}
                showActions={true}
                onEdit={() => console.log("Edit diamond:", diamond)}
                onDelete={() => console.log("Delete diamond:", diamond)}
              />

              {/* Action Buttons */}
              <div className="mt-4 flex flex-wrap gap-2">
                {diamond.status === "in_stock" && (
                  <button onClick={() => handleApproveDiamond(diamond)} className="btn-primary text-sm py-1 px-3">
                    Approve for Polish
                  </button>
                )}
                {diamond.status === "done" && (
                  <button
                    onClick={() => handleMoveToMarketplace(diamond)}
                    className="bg-green-600 hover:bg-green-700 text-white text-sm py-1 px-3 rounded-lg transition-colors"
                  >
                    Move to Marketplace
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {selectedStatus !== "polishing_records" && filteredDiamonds.length === 0 && (
          <div className="text-center py-12">
            <Diamond className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No diamonds found for the selected status.</p>
          </div>
        )}
      </div>

      {/* Add Diamond Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Diamond" size="lg">
        <AddDiamondForm onSubmit={handleAddDiamond} onCancel={() => setShowAddModal(false)} />
      </Modal>

      {/* Polishing Records Inline Section */}
      {selectedStatus === "polishing_records" && (
        <div className="card mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Polishing Records</h2>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search by employee or diamond..."
              value={polishSearch}
              onChange={(e) => setPolishSearch(e.target.value)}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>

          {polishLoading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="space-y-3">
              {polishingRecords
                .filter((r) => {
                  if (!polishSearch) return true
                  const q = polishSearch.toLowerCase()
                  const emp = `${r.employeeId?.firstName || ""} ${r.employeeId?.lastName || ""}`.toLowerCase()
                  const diamondName = (r.diamondId?.name || "").toLowerCase()
                  const diamondId = (r.diamondId?.diamondId || "").toLowerCase()
                  return emp.includes(q) || diamondName.includes(q) || diamondId.includes(q)
                })
                .map((record) => (
                  <div key={record._id} className="card">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold">{record.diamondId?.name || "Unknown Diamond"}</h3>
                        <p className="text-sm text-gray-600">Diamond ID: {record.diamondId?.diamondId}</p>
                        <p className="text-sm text-gray-600">Employee: {record.employeeId?.firstName} {record.employeeId?.lastName}</p>
                        <p className="text-sm text-gray-600">Manager: {record.managerId?.firstName} {record.managerId?.lastName}</p>
                      </div>
                      <div className="text-right text-sm text-gray-600">
                        <p>Status: <span className="font-medium">{record.status}</span></p>
                        <p>Per-Polish: {formatCurrency(record.perPolishPrice)}</p>
                        <p>Start: {record.startDate ? new Date(record.startDate).toLocaleDateString() : "-"}</p>
                        <p>End: {record.endDate ? new Date(record.endDate).toLocaleDateString() : "-"}</p>
                      </div>
                    </div>
                    {record.notes && <p className="mt-2 text-sm text-gray-600">Notes: {record.notes}</p>}
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default OwnerDashboard
