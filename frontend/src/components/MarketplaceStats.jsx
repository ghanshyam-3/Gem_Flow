"use client"

import { useState, useEffect } from "react"
import { ShoppingBag, TrendingUp, Eye, Heart } from "lucide-react"
import { formatCurrency } from "../utils/formatCurrency"
import { marketplaceAPI } from "../services/api"
import LoadingSpinner from "./LoadingSpinner"

const MarketplaceStats = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMarketplaceStats()
  }, [])

  const fetchMarketplaceStats = async () => {
    try {
      const response = await marketplaceAPI.getMarketplaceDiamonds()
      const diamonds = response.data

      // Calculate stats
      const totalDiamonds = diamonds.length
      const totalValue = diamonds.reduce((sum, diamond) => sum + diamond.price, 0)
      const averagePrice = totalDiamonds > 0 ? totalValue / totalDiamonds : 0

      // Price ranges
      const priceRanges = {
        under10k: diamonds.filter((d) => d.price < 10000).length,
        "10k-50k": diamonds.filter((d) => d.price >= 10000 && d.price < 50000).length,
        "50k-100k": diamonds.filter((d) => d.price >= 50000 && d.price < 100000).length,
        over100k: diamonds.filter((d) => d.price >= 100000).length,
      }

      // Color distribution
      const colorDistribution = diamonds.reduce((acc, diamond) => {
        acc[diamond.color] = (acc[diamond.color] || 0) + 1
        return acc
      }, {})

      setStats({
        totalDiamonds,
        totalValue,
        averagePrice,
        priceRanges,
        colorDistribution,
        topColors: Object.entries(colorDistribution)
          .sort(([, a], [, b]) => b - a)
          .slice(0, 5),
      })
    } catch (error) {
      console.error("Error fetching marketplace stats:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (!stats) {
    return (
      <div className="text-center py-8">
        <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">No marketplace data available</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <ShoppingBag className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Available Diamonds</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalDiamonds}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalValue)}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Eye className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Average Price</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(Math.round(stats.averagePrice))}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <Heart className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-500">Premium Diamonds</p>
              <p className="text-2xl font-bold text-gray-900">{stats.priceRanges.over100k}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Price Distribution */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Distribution</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{stats.priceRanges.under10k}</p>
            <p className="text-sm text-gray-500">Under ₹10K</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{stats.priceRanges["10k-50k"]}</p>
            <p className="text-sm text-gray-500">₹10K - ₹50K</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{stats.priceRanges["50k-100k"]}</p>
            <p className="text-sm text-gray-500">₹50K - ₹100K</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-2xl font-bold text-gray-900">{stats.priceRanges.over100k}</p>
            <p className="text-sm text-gray-500">Over ₹100K</p>
          </div>
        </div>
      </div>

      {/* Top Colors */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Most Popular Colors</h3>
        <div className="space-y-3">
          {stats.topColors.map(([color, count], index) => (
            <div key={color} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-primary-100 w-8 h-8 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-600">{color}</span>
                </div>
                <span className="font-medium text-gray-900">Color {color}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{
                      width: `${(count / stats.totalDiamonds) * 100}%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-500 w-8">{count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MarketplaceStats
