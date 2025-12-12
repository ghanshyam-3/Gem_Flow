"use client"

const DiamondStatusBadge = ({ status }) => {
  const statusConfig = {
    in_stock: {
      label: "In Stock",
      className: "status-in-stock",
    },
    approve_for_polish: {
      label: "Approved for Polish",
      className: "status-approve-for-polish",
    },
    assigned: {
      label: "Assigned",
      className: "status-assigned",
    },
    done: {
      label: "Completed",
      className: "status-done",
    },
    marketplace: {
      label: "Available",
      className: "status-marketplace",
    },
  }

  const config = statusConfig[status] || {
    label: status,
    className: "status-badge bg-gray-100 text-gray-800",
  }

  return <span className={`status-badge ${config.className}`}>{config.label}</span>
}

export default DiamondStatusBadge
