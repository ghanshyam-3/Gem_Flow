"use client"

import { useState } from "react"
import DiamondCard from "./DiamondCard"
import DiamondDetailsModal from "./DiamondDetailsModal"
import { Diamond } from "lucide-react"

const DiamondGrid = ({
  diamonds,
  onView,
  onEdit,
  onDelete,
  showActions = false,
  emptyMessage = "No diamonds found.",
  emptyIcon: EmptyIcon = Diamond,
}) => {
  const [selectedDiamond, setSelectedDiamond] = useState(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)

  const handleViewDiamond = (diamond) => {
    if (onView) {
      onView(diamond)
    } else {
      setSelectedDiamond(diamond)
      setShowDetailsModal(true)
    }
  }

  if (diamonds.length === 0) {
    return (
      <div className="text-center py-12">
        <EmptyIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500 text-lg">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {diamonds.map((diamond) => (
          <DiamondCard
            key={diamond._id}
            diamond={diamond}
            onView={handleViewDiamond}
            onEdit={onEdit}
            onDelete={onDelete}
            showActions={showActions}
          />
        ))}
      </div>

      {/* Diamond Details Modal */}
      <DiamondDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        diamond={selectedDiamond}
      />
    </>
  )
}

export default DiamondGrid
