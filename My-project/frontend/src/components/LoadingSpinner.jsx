import { Diamond } from "lucide-react"

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin mb-4">
          <Diamond className="h-12 w-12 text-primary-600 mx-auto" />
        </div>
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  )
}

export default LoadingSpinner
