"use client"

import { Eye, Edit, Trash2 } from "lucide-react"
import { formatCurrency } from "../utils/formatCurrency"

const DiamondCard = ({ diamond, onView, onEdit, onDelete, showActions = false }) => {
  const getStatusBadge = (status) => {
    const statusClasses = {
      in_stock: "status-in-stock",
      approve_for_polish: "status-approve-for-polish",
      assigned: "status-assigned",
      done: "status-done",
      marketplace: "status-marketplace",
    }

    const statusLabels = {
      in_stock: "In Stock",
      approve_for_polish: "Approved for Polish",
      assigned: "Assigned",
      done: "Done",
      marketplace: "Marketplace",
    }

    return <span className={`status-badge ${statusClasses[status]}`}>{statusLabels[status]}</span>
  }

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{diamond.name}</h3>
          {/* <p className="text-sm text-gray-500">ID: {diamond.diamondId}</p> */}
        </div>
        {getStatusBadge(diamond.status)}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-gray-500">Carat</p>
          <p className="font-medium">{diamond.carat}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Color</p>
          <p className="font-medium">{diamond.color}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Clarity</p>
          <p className="font-medium">{diamond.clarity}</p>
        </div>
        {diamond.price > 0 && (
          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p className="font-medium">{formatCurrency(diamond.price)}</p>
          </div>
        )}
      </div>

      {diamond.currentWorkerId && (
        <div className="mb-4">
          <p className="text-sm text-gray-500">Assigned to</p>
          <p className="font-medium">
            {diamond.currentWorkerId.firstName} {diamond.currentWorkerId.lastName}
          </p>
        </div>
      )}

      <div className="flex justify-between items-center">
        <button
          onClick={() => onView(diamond)}
          className="flex items-center space-x-1 text-primary-600 hover:text-primary-700 transition-colors"
        >
          <Eye className="h-4 w-4" />
          <span>View</span>
        </button>

        {showActions && (
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(diamond)}
              className="flex items-center space-x-1 text-gray-600 hover:text-gray-700 transition-colors"
            >
              <Edit className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => onDelete(diamond)}
              className="flex items-center space-x-1 text-red-600 hover:text-red-700 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default DiamondCard
