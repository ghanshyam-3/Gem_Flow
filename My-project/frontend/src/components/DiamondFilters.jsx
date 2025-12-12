"use client"

import { useState } from "react"
import { Filter, X } from "lucide-react"

const DiamondFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const [isOpen, setIsOpen] = useState(false)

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

  const statusOptions = [
    { value: "in_stock", label: "In Stock" },
    { value: "approve_for_polish", label: "Approved for Polish" },
    { value: "assigned", label: "Assigned" },
    { value: "done", label: "Completed" },
    { value: "marketplace", label: "Marketplace" },
  ]

  return (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} className="btn-secondary flex items-center space-x-2">
        <Filter className="h-4 w-4" />
        <span>Filters</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-6 z-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-600">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select name="status" value={filters.status || ""} onChange={onFilterChange} className="select-field">
                <option value="">All Statuses</option>
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Color Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
              <select name="color" value={filters.color || ""} onChange={onFilterChange} className="select-field">
                <option value="">Any Color</option>
                {colorOptions.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>

            {/* Clarity Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Clarity</label>
              <select name="clarity" value={filters.clarity || ""} onChange={onFilterChange} className="select-field">
                <option value="">Any Clarity</option>
                {clarityOptions.map((clarity) => (
                  <option key={clarity} value={clarity}>
                    {clarity}
                  </option>
                ))}
              </select>
            </div>

            {/* Carat Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Carat Range</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="minCarat"
                  placeholder="Min"
                  step="0.01"
                  value={filters.minCarat || ""}
                  onChange={onFilterChange}
                  className="input-field"
                />
                <input
                  type="number"
                  name="maxCarat"
                  placeholder="Max"
                  step="0.01"
                  value={filters.maxCarat || ""}
                  onChange={onFilterChange}
                  className="input-field"
                />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  name="minPrice"
                  placeholder="Min ₹"
                  value={filters.minPrice || ""}
                  onChange={onFilterChange}
                  className="input-field"
                />
                <input
                  type="number"
                  name="maxPrice"
                  placeholder="Max ₹"
                  value={filters.maxPrice || ""}
                  onChange={onFilterChange}
                  className="input-field"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2 pt-4">
              <button onClick={onClearFilters} className="flex-1 btn-secondary text-sm">
                Clear All
              </button>
              <button onClick={() => setIsOpen(false)} className="flex-1 btn-primary text-sm">
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DiamondFilters
