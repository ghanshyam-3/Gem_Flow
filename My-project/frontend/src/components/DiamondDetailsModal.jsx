"use client"

import { Diamond, X, Star, Shield, Award } from "lucide-react"
import { formatCurrency } from "../utils/formatCurrency"

const DiamondDetailsModal = ({ isOpen, onClose, diamond }) => {
  if (!isOpen || !diamond) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={onClose} />

        {/* Modal panel */}
        <div className="inline-block w-full max-w-4xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-lg">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">{diamond.name}</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Image/QR Code */}
            <div className="space-y-6">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                {diamond.qrCode ? (
                  <img
                    src={diamond.qrCode || "/placeholder.svg"}
                    alt="Diamond QR Code"
                    className="max-w-full max-h-full"
                  />
                ) : (
                  <Diamond className="h-24 w-24 text-gray-400" />
                )}
              </div>

              {/* Quality Indicators */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Quality Assurance</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-gray-700">Certified Authentic</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-gray-700">Professional Polish</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm text-gray-700">Premium Quality</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="space-y-6">
              {/* Basic Info */}
              <div>
                <p className="text-sm text-gray-500 mb-1">Diamond ID</p>
                <p className="text-lg font-medium text-gray-900">{diamond.diamondId}</p>
              </div>

              {/* Price */}
              <div className="bg-primary-50 p-4 rounded-lg border border-primary-200">
                <p className="text-sm text-primary-600 font-medium mb-1">Price</p>
                <p className="text-3xl font-bold text-primary-900">{formatCurrency(diamond.price)}</p>
              </div>

              {/* Specifications Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-500 font-medium">Carat</p>
                  <p className="text-xl font-bold text-gray-900">{diamond.carat}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-500 font-medium">Color</p>
                  <p className="text-xl font-bold text-gray-900">{diamond.color}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-500 font-medium">Clarity</p>
                  <p className="text-xl font-bold text-gray-900">{diamond.clarity}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-gray-500 font-medium">Status</p>
                  <span className="status-badge status-marketplace">Available</span>
                </div>
              </div>

              {/* Description */}
              {diamond.description && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">{diamond.description}</p>
                </div>
              )}

              {/* Seller Info */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Seller</h4>
                <div className="flex items-center space-x-3">
                  <div className="bg-primary-100 w-8 h-8 rounded-full flex items-center justify-center">
                    <Diamond className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {diamond.addedBy?.firstName} {diamond.addedBy?.lastName}
                    </p>
                    <p className="text-xs text-gray-500">Diamond Professional</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <button className="flex-1 btn-primary">Contact Seller</button>
                <button className="flex-1 btn-secondary">Add to Wishlist</button>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="font-semibold text-gray-900 mb-3">Purchase Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div className="space-y-1">
                <p>• Authenticity certificate included</p>
                <p>• Professional polishing completed</p>
              </div>
              <div className="space-y-1">
                <p>• 30-day return policy</p>
                <p>• Secure payment & insured shipping</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DiamondDetailsModal
