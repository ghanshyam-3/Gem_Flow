"use client"

import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import AnalyticsDashboard from "../components/AnalyticsDashboard"
import MarketplaceStats from "../components/MarketplaceStats"
import { BarChart3, ShoppingBag } from "lucide-react"

const AnalyticsPage = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("business")

  // Only owners can access full analytics
  if (user?.role !== "owner") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <BarChart3 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Restricted</h2>
          <p className="text-gray-600">Only owners can access analytics dashboard.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Comprehensive insights into your diamond business performance and marketplace trends.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab("business")}
            className={`px-6 py-3 rounded-md font-medium transition-colors flex items-center space-x-2 ${
              activeTab === "business" ? "bg-white text-primary-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <BarChart3 className="h-5 w-5" />
            <span>Business Analytics</span>
          </button>
          <button
            onClick={() => setActiveTab("marketplace")}
            className={`px-6 py-3 rounded-md font-medium transition-colors flex items-center space-x-2 ${
              activeTab === "marketplace" ? "bg-white text-primary-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <ShoppingBag className="h-5 w-5" />
            <span>Marketplace Stats</span>
          </button>
        </div>

        {/* Content */}
        {activeTab === "business" && <AnalyticsDashboard />}
        {activeTab === "marketplace" && <MarketplaceStats />}
      </div>
    </div>
  )
}

export default AnalyticsPage
