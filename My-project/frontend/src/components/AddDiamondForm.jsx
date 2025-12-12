"use client"

import { useState, useEffect } from "react"
import FormInput from "./FormInput"

const AddDiamondForm = ({ onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    diamondId: "",
    name: "",
    carat: "",
    color: "D",
    clarity: "FL",
    price: "",
    status: "in_stock",
    description: "",
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      })
    }
  }

  useEffect(() => {
    // Generate a unique diamond ID when the form mounts if not provided
    if (!formData.diamondId) {
      const gen = `DIA-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`
      setFormData((f) => ({ ...f, diamondId: gen }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const validateForm = () => {
    const newErrors = {}

    if (!formData.diamondId.trim()) {
      newErrors.diamondId = "Diamond ID is required"
    }

    if (!formData.name.trim()) {
      newErrors.name = "Diamond name is required"
    }

    if (!formData.carat || isNaN(formData.carat) || Number.parseFloat(formData.carat) <= 0) {
      newErrors.carat = "Valid carat weight is required"
    }

    if (formData.price && (isNaN(formData.price) || Number.parseFloat(formData.price) < 0)) {
      newErrors.price = "Price must be a valid number"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    const diamondData = {
      ...formData,
      carat: Number.parseFloat(formData.carat),
      price: formData.price ? Number.parseFloat(formData.price) : 0,
    }

    await onSubmit(diamondData)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Diamond ID"
          name="diamondId"
          value={formData.diamondId}
          readOnly
          onChange={handleChange}
          placeholder="Enter unique diamond ID"
          required
          error={errors.diamondId}
        />

        <FormInput
          label="Diamond Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter diamond name"
          required
          error={errors.name}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormInput
          label="Carat Weight"
          name="carat"
          type="number"
          step="0.01"
          value={formData.carat}
          onChange={handleChange}
          placeholder="0.00"
          required
          error={errors.carat}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Color <span className="text-red-500">*</span>
          </label>
          <select name="color" value={formData.color} onChange={handleChange} className="select-field" required>
            {colorOptions.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Clarity <span className="text-red-500">*</span>
          </label>
          <select name="clarity" value={formData.clarity} onChange={handleChange} className="select-field" required>
            {clarityOptions.map((clarity) => (
              <option key={clarity} value={clarity}>
                {clarity}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status <span className="text-red-500">*</span>
          </label>
          <select name="status" value={formData.status} onChange={handleChange} className="select-field" required>
            <option value="in_stock">In Stock</option>
            <option value="approve_for_polish">Approved for Polish</option>
            <option value="assigned">Assigned</option>
            <option value="done">Done</option>
            <option value="marketplace">Marketplace</option>
          </select>
        </div>
      </div>

      <FormInput
        label="Price (Optional)"
        name="price"
        type="number"
        step="0.01"
        value={formData.price}
        onChange={handleChange}
        placeholder="0.00"
        error={errors.price}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter diamond description"
          rows={3}
          className="input-field resize-none"
        />
      </div>

      <div className="flex justify-end space-x-4 pt-4">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Adding..." : "Add Diamond"}
        </button>
      </div>
    </form>
  )
}

export default AddDiamondForm
