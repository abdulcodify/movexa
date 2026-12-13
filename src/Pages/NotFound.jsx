import {Link} from "react-router-dom"
import { Home } from "lucide-react"
const NotFound = () => {
  return (
    <div className="text-center">
      <h1 className="text-8xl md:text-9xl font-extrabold text-purple-500">
        404
      </h1>
      <h2 className="text-3xl md:text-4xl font-bold mt-6">
        Page Not Found
      </h2>
      <p className="text-gray-400 text-lg mt-4 max-w-lg mx-auto">
        Oops! The page you're looking for doesn't exist or may have been moved.
      </p>
      <Link to="/" className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700
       text-white font-semibold px-7 py-3 rounded-lg mt-8 transition">
        <Home size={25}/>
        Back to Home
       </Link>

    </div>
  )
}

export default NotFound
