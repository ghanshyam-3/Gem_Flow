"use client"

import { useState, useEffect } from "react"
import { Search, Filter, Diamond, Eye } from "lucide-react"
import { marketplaceAPI } from "../services/api"
import DiamondCard from "../components/DiamondCard"
import DiamondDetailsModal from "../components/DiamondDetailsModal"
import LoadingSpinner from "../components/LoadingSpinner"
import toast from "react-hot-toast"

const MarketplacePage = () => {
  const [diamonds, setDiamonds] = useState([])
  const [filteredDiamonds, setFilteredDiamonds] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedDiamond, setSelectedDiamond] = useState(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [filters, setFilters] = useState({
    color: "",
    clarity: "",
    minCarat: "",
    maxCarat: "",
    minPrice: "",
    maxPrice: "",
  })

  useEffect(() => {
    fetchMarketplaceDiamonds()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [diamonds, searchTerm, filters])

  const fetchMarketplaceDiamonds = async () => {
    try {
      const response = await marketplaceAPI.getMarketplaceDiamonds()
      setDiamonds(response.data)
    } catch (error) {
      console.error("Error fetching marketplace diamonds:", error)
      toast.error("Failed to load marketplace diamonds")
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let filtered = diamonds

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (diamond) =>
          diamond.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          diamond.diamondId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          diamond.color.toLowerCase().includes(searchTerm.toLowerCase()) ||
          diamond.clarity.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Property filters
    if (filters.color) {
      filtered = filtered.filter((diamond) => diamond.color === filters.color)
    }

    if (filters.clarity) {
      filtered = filtered.filter((diamond) => diamond.clarity === filters.clarity)
    }

    if (filters.minCarat) {
      filtered = filtered.filter((diamond) => diamond.carat >= Number.parseFloat(filters.minCarat))
    }

    if (filters.maxCarat) {
      filtered = filtered.filter((diamond) => diamond.carat <= Number.parseFloat(filters.maxCarat))
    }

    if (filters.minPrice) {
      filtered = filtered.filter((diamond) => diamond.price >= Number.parseFloat(filters.minPrice))
    }

    if (filters.maxPrice) {
      filtered = filtered.filter((diamond) => diamond.price <= Number.parseFloat(filters.maxPrice))
    }

    setFilteredDiamonds(filtered)
  }

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    })
  }

  const clearFilters = () => {
    setFilters({
      color: "",
      clarity: "",
      minCarat: "",
      maxCarat: "",
      minPrice: "",
      maxPrice: "",
    })
    setSearchTerm("")
  }

  const handleViewDiamond = async (diamond) => {
    try {
      const response = await marketplaceAPI.getDiamondDetails(diamond._id)
      setSelectedDiamond(response.data)
      setShowDetailsModal(true)
    } catch (error) {
      toast.error("Failed to load diamond details")
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  const colorOptions = [
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
  ]
  const clarityOptions = ["FL", "IF", "VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2", "I1", "I2", "I3"]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Diamond Marketplace</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our collection of expertly polished diamonds, each certified for quality and authenticity.
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search diamonds by name, ID, color, or clarity..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            {/* Filter Toggle */}
            <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>

            {/* Clear Filters */}
            <button onClick={clearFilters} className="btn-secondary">
              Clear All
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
                  <select name="color" value={filters.color} onChange={handleFilterChange} className="select-field">
                    <option value="">Any Color</option>
                    {colorOptions.map((color) => (
                      <option key={color} value={color}>
                        {color}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Clarity</label>
                  <select name="clarity" value={filters.clarity} onChange={handleFilterChange} className="select-field">
                    <option value="">Any Clarity</option>
                    {clarityOptions.map((clarity) => (
                      <option key={clarity} value={clarity}>
                        {clarity}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Carat Range</label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      name="minCarat"
                      placeholder="Min"
                      step="0.01"
                      value={filters.minCarat}
                      onChange={handleFilterChange}
                      className="input-field"
                    />
                    <input
                      type="number"
                      name="maxCarat"
                      placeholder="Max"
                      step="0.01"
                      value={filters.maxCarat}
                      onChange={handleFilterChange}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="md:col-span-2 lg:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      name="minPrice"
                      placeholder="Min ₹"
                      value={filters.minPrice}
                      onChange={handleFilterChange}
                      className="input-field"
                    />
                    <input
                      type="number"
                      name="maxPrice"
                      placeholder="Max ₹"
                      value={filters.maxPrice}
                      onChange={handleFilterChange}
                      className="input-field"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {filteredDiamonds.length} of {diamonds.length} diamonds
          </p>
        </div>

        {/* Diamonds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDiamonds.map((diamond) => (
            <div key={diamond._id} className="relative">
              <DiamondCard diamond={diamond} onView={handleViewDiamond} />
              <div className="mt-4">
                <button
                  onClick={() => handleViewDiamond(diamond)}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredDiamonds.length === 0 && (
          <div className="text-center py-12">
            <Diamond className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No diamonds found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters.</p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Diamond Details Modal */}
      <DiamondDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        diamond={selectedDiamond}
      />
    </div>
  )
}

export default MarketplacePage
