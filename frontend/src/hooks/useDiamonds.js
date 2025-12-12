"use client"

import { useState, useEffect } from "react"
import { diamondAPI } from "../services/api"
import toast from "react-hot-toast"

export const useDiamonds = (filters = {}) => {
  const [diamonds, setDiamonds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchDiamonds = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await diamondAPI.getAllDiamonds(filters)
      setDiamonds(response.data)
    } catch (err) {
      setError(err.message)
      toast.error("Failed to load diamonds")
    } finally {
      setLoading(false)
    }
  }

  const addDiamond = async (diamondData) => {
    try {
      const response = await diamondAPI.addDiamond(diamondData)
      setDiamonds((prev) => [response.data.diamond, ...prev])
      toast.success("Diamond added successfully!")
      return { success: true, diamond: response.data.diamond }
    } catch (err) {
      toast.error("Failed to add diamond")
      return { success: false, error: err.message }
    }
  }

  const updateDiamond = async (id, diamondData) => {
    try {
      const response = await diamondAPI.updateDiamond(id, diamondData)
      setDiamonds((prev) => prev.map((diamond) => (diamond._id === id ? response.data.diamond : diamond)))
      toast.success("Diamond updated successfully!")
      return { success: true, diamond: response.data.diamond }
    } catch (err) {
      toast.error("Failed to update diamond")
      return { success: false, error: err.message }
    }
  }

  const deleteDiamond = async (id) => {
    try {
      await diamondAPI.deleteDiamond(id)
      setDiamonds((prev) => prev.filter((diamond) => diamond._id !== id))
      toast.success("Diamond deleted successfully!")
      return { success: true }
    } catch (err) {
      toast.error("Failed to delete diamond")
      return { success: false, error: err.message }
    }
  }

  const approveDiamond = async (id) => {
    try {
      await diamondAPI.approveDiamond(id)
      await fetchDiamonds() // Refresh the list
      toast.success("Diamond approved for polishing!")
      return { success: true }
    } catch (err) {
      toast.error("Failed to approve diamond")
      return { success: false, error: err.message }
    }
  }

  const moveToMarketplace = async (id, price) => {
    try {
      await diamondAPI.moveToMarketplace(id, price)
      await fetchDiamonds() // Refresh the list
      toast.success("Diamond moved to marketplace!")
      return { success: true }
    } catch (err) {
      toast.error("Failed to move diamond to marketplace")
      return { success: false, error: err.message }
    }
  }

  useEffect(() => {
    fetchDiamonds()
  }, [JSON.stringify(filters)])

  return {
    diamonds,
    loading,
    error,
    refetch: fetchDiamonds,
    addDiamond,
    updateDiamond,
    deleteDiamond,
    approveDiamond,
    moveToMarketplace,
  }
}
