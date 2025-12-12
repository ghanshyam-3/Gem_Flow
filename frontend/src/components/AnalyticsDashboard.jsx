"use client"

import { useState, useEffect } from "react"
import { TrendingUp, Users, Diamond, Calendar } from "lucide-react"
import { analyticsAPI } from "../services/api"
import { formatCurrency } from "../utils/formatCurrency"
import AnalyticsChart from "./AnalyticsChart"
import LoadingSpinner from "./LoadingSpinner"
import toast from "react-hot-toast"

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const response = await analyticsAPI.getDashboard()
      setAnalytics(response.data)
    } catch (error) {
      console.error("Error fetching analytics:", error)
      toast.error("Failed to load analytics data")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (!analytics) {
    return (
      <div className="text-center py-12">
        <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">No analytics data available</p>
      </div>
    )
  }

  // Prepare chart data
  const diamondStatusData = analytics.diamondStats.map((stat) => ({
    name: stat._id.replace("_", " ").replace(/\b\w/g, (l) => l.toUpperCase()),
    value: stat.count,
  }))

  const employeePerformanceData = analytics.employeePerformance.map((emp) => ({
    name: emp.employeeName,
    value: emp.completedJobs,
  }))

  const monthlyData = analytics.monthlyData.map((data) => ({
    name: `Month ${data._id.month}`,
    value: data.totalJobs,
    completed: data.completedJobs,
  }))

  const completionRate =
    analytics.totalPolishingJobs > 0 ? ((analytics.completedJobs / analytics.totalPolishingJobs) * 100).toFixed(1) : 0

  return (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Diamond className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Total Polishing Jobs</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.totalPolishingJobs}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Completion Rate</p>
              <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Active Employees</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.employeePerformance.length}</p>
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
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(analytics.marketplaceRevenue.totalRevenue)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <AnalyticsChart type="pie" data={diamondStatusData} title="Diamond Status Distribution" height={350} />

        <AnalyticsChart
          type="bar"
          data={employeePerformanceData}
          title="Employee Performance (Completed Jobs)"
          height={350}
        />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 gap-8">
        <AnalyticsChart type="line" data={monthlyData} title="Monthly Polishing Jobs Trend" height={400} />
      </div>

      {/* Employee Performance Table */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Employee Performance Details</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Completed Jobs
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Earnings
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {analytics.employeePerformance.map((employee, index) => (
                <tr key={employee._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="bg-primary-100 w-8 h-8 rounded-full flex items-center justify-center">
                        <Users className="h-4 w-4 text-primary-600" />
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{employee.employeeName}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{employee.completedJobs}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(employee.totalEarnings)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full"
                          style={{
                            width: `${Math.min((employee.completedJobs / Math.max(...analytics.employeePerformance.map((e) => e.completedJobs))) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-500">
                        {index === 0 ? "Top" : index === 1 ? "2nd" : index === 2 ? "3rd" : `${index + 1}th`}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Summary */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {analytics.monthlyData.slice(-3).map((month) => (
            <div key={`${month._id.year}-${month._id.month}`} className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">
                  {new Date(month._id.year, month._id.month - 1).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </h4>
                <Calendar className="h-5 w-5 text-gray-400" />
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Jobs:</span>
                  <span className="font-medium">{month.totalJobs}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed:</span>
                  <span className="font-medium text-green-600">{month.completedJobs}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Success Rate:</span>
                  <span className="font-medium">
                    {month.totalJobs > 0 ? ((month.completedJobs / month.totalJobs) * 100).toFixed(1) : 0}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AnalyticsDashboard
