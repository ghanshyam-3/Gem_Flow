import { Diamond } from "lucide-react"

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Diamond className="h-6 w-6 text-primary-400" />
            <span className="text-lg font-semibold">DiamondMS</span>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm">© 2024 Diamond Management System. All rights reserved.</p>
            <p className="text-gray-400 text-sm mt-1">Professional Diamond Inventory & Polishing Management</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
