"use client"

import { useState, useEffect } from "react"
import { formatCurrency } from "../utils/formatCurrency"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, Diamond, Star, Shield, Award } from "lucide-react"
import { marketplaceAPI } from "../services/api"
import LoadingSpinner from "../components/LoadingSpinner"
import toast from "react-hot-toast"

const DiamondDetailsPage = () => {
  const { id } = useParams()
  const [diamond, setDiamond] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      fetchDiamondDetails()
    }
  }, [id])

  const fetchDiamondDetails = async () => {
    try {
      const response = await marketplaceAPI.getDiamondDetails(id)
      setDiamond(response.data)
    } catch (error) {
      console.error("Error fetching diamond details:", error)
      toast.error("Failed to load diamond details")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (!diamond) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Diamond className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Diamond Not Found</h2>
          <p className="text-gray-600 mb-4">The diamond you're looking for doesn't exist or is no longer available.</p>
          <Link to="/marketplace" className="btn-primary">
            Back to Marketplace
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link
          to="/marketplace"
          className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Marketplace</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Diamond Image/QR Code */}
          <div className="space-y-6">
            <div className="card">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                {diamond.qrCode ? (
                  <img
                    src={diamond.qrCode || "/placeholder.svg"}
                    alt="Diamond QR Code"
                    className="max-w-full max-h-full"
                  />
                ) : (
                  <Diamond className="h-32 w-32 text-gray-400" />
                )}
              </div>
            </div>

            {/* Certification */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Certification & Quality</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-green-600" />
                  <span className="text-gray-700">Certified Authentic</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">Professional Polish</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="h-5 w-5 text-yellow-600" />
                  <span className="text-gray-700">Premium Quality</span>
                </div>
              </div>
            </div>
          </div>

          {/* Diamond Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{diamond.name}</h1>
              <p className="text-xl text-gray-600">ID: {diamond.diamondId}</p>
            </div>

            {/* Price */}
            <div className="card bg-primary-50 border-primary-200">
              <div className="text-center">
                <p className="text-sm text-primary-600 font-medium mb-1">Price</p>
                <p className="text-4xl font-bold text-primary-900">{formatCurrency(diamond.price)}</p>
              </div>
            </div>

            {/* Specifications */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500 font-medium">Carat Weight</p>
                  <p className="text-2xl font-bold text-gray-900">{diamond.carat}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Color Grade</p>
                  <p className="text-2xl font-bold text-gray-900">{diamond.color}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Clarity Grade</p>
                  <p className="text-2xl font-bold text-gray-900">{diamond.clarity}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Status</p>
                  <span className="status-badge status-marketplace">Available</span>
                </div>
              </div>
            </div>

            {/* Description */}
            {diamond.description && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                <p className="text-gray-700 leading-relaxed">{diamond.description}</p>
              </div>
            )}

            {/* Added By */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Seller Information</h3>
              <div className="flex items-center space-x-3">
                <div className="bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center">
                  <Diamond className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {diamond.addedBy?.firstName} {diamond.addedBy?.lastName}
                  </p>
                  <p className="text-sm text-gray-500">Diamond Professional</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button className="w-full btn-primary text-lg py-3">Contact Seller</button>
              <button className="w-full btn-secondary text-lg py-3">Add to Wishlist</button>
            </div>

            {/* Additional Info */}
            <div className="card bg-gray-50">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• All diamonds come with authenticity certificate</p>
                <p>• Professional polishing completed by certified experts</p>
                <p>• 30-day return policy for verified buyers</p>
                <p>• Secure payment and insured shipping available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiamondDetailsPage
