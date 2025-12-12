"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Diamond, Sparkles, Users, BarChart3, ArrowRight } from "lucide-react"
import { diamondAPI } from "../services/api"
import DiamondCard from "../components/DiamondCard"
import LoadingSpinner from "../components/LoadingSpinner"

const HomePage = () => {
  const [diamonds, setDiamonds] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPublicDiamonds()
  }, [])

  const fetchPublicDiamonds = async () => {
    try {
      const response = await diamondAPI.getPublicDiamonds()
      setDiamonds(response.data.slice(0, 6)) // Show only first 6 diamonds
    } catch (error) {
      console.error("Error fetching diamonds:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleViewDiamond = (diamond) => {
    // Navigate to diamond details page
    window.location.href = `/diamond/${diamond._id}`
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Diamond className="h-16 w-16 text-primary-200" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Diamond Management System</h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Professional diamond inventory, polishing management, and marketplace solution for modern diamond
              businesses
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/marketplace"
                className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Browse Marketplace
              </Link>
              <Link
                to="/login"
                className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
              >
                Access Dashboard
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Complete Diamond Business Solution</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From inventory management to polishing tracking and marketplace sales, we provide everything you need to
              run your diamond business efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Diamond className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Inventory Management</h3>
              <p className="text-gray-600">
                Track every diamond from arrival to sale with detailed attributes, QR codes, and real-time status
                updates.
              </p>
            </div>

            <div className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Polishing Workflow</h3>
              <p className="text-gray-600">
                Streamline polishing operations with employee assignments, progress tracking, and automated earnings
                calculations.
              </p>
            </div>

            <div className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow duration-200">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Analytics & Reports</h3>
              <p className="text-gray-600">
                Get insights into your business performance with detailed analytics, employee rankings, and profit
                tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Role-based Access Section */}
      

      {/* Featured Diamonds Section */}
      {diamonds.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Diamonds</h2>
                <p className="text-xl text-gray-600">Discover our finest polished diamonds available for purchase</p>
              </div>
              <Link
                to="/marketplace"
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <span>View All</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {diamonds.map((diamond) => (
                <DiamondCard key={diamond._id} diamond={diamond} onView={handleViewDiamond} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Diamond Business?</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of diamond businesses already using our platform to streamline operations and increase
            profitability.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Get Started Today
            </Link>
            <Link
              to="/marketplace"
              className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-8 rounded-lg transition-colors duration-200"
            >
              Explore Marketplace
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
