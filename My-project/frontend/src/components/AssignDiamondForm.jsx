"use client"

import { useState } from "react"
import FormInput from "./FormInput"

const AssignDiamondForm = ({ diamond, employees, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    employeeId: "",
    perPolishPrice: "",
    notes: "",
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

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

  const validateForm = () => {
    const newErrors = {}

    if (!formData.employeeId) {
      newErrors.employeeId = "Please select an employee"
    }

    if (!formData.perPolishPrice || isNaN(formData.perPolishPrice) || Number.parseFloat(formData.perPolishPrice) <= 0) {
      newErrors.perPolishPrice = "Valid per-polish price is required"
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

    const assignmentData = {
      ...formData,
      perPolishPrice: Number.parseFloat(formData.perPolishPrice),
    }

    await onSubmit(assignmentData)
    setLoading(false)
  }

  if (!diamond) return null

  return (
    <div>
      {/* Diamond Info */}
      <div className="bg-gray-50 p-4 rounded-lg mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Diamond Details</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">ID</p>
            <p className="font-medium">{diamond.diamondId}</p>
          </div>
          <div>
            <p className="text-gray-500">Name</p>
            <p className="font-medium">{diamond.name}</p>
          </div>
          <div>
            <p className="text-gray-500">Carat</p>
            <p className="font-medium">{diamond.carat}</p>
          </div>
          <div>
            <p className="text-gray-500">Color/Clarity</p>
            <p className="font-medium">
              {diamond.color}/{diamond.clarity}
            </p>
          </div>
        </div>
      </div>

      {/* Assignment Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Assign to Employee <span className="text-red-500">*</span>
          </label>
          <select
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className={`select-field ${errors.employeeId ? "border-red-500" : ""}`}
            required
          >
            <option value="">Select an employee</option>
            {employees.map((employee) => (
              <option key={employee._id} value={employee._id}>
                {employee.firstName} {employee.lastName} ({employee.username})
              </option>
            ))}
          </select>
          {errors.employeeId && <p className="mt-1 text-sm text-red-600">{errors.employeeId}</p>}
        </div>

        <FormInput
          label="Per-Polish Price"
          name="perPolishPrice"
          type="number"
          step="0.01"
          value={formData.perPolishPrice}
          onChange={handleChange}
          placeholder="Enter earnings for this job"
          required
          error={errors.perPolishPrice}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any special instructions or notes"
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
            {loading ? "Assigning..." : "Assign Diamond"}
          </button>
        </div>
      </form>
    </div>
  )
}

export default AssignDiamondForm
