import {Link} from "react-router-dom"
import {Film} from "lucide-react"


const Footer = () => {
  return (
    <footer className="bg-[#0f0f18] border-t border-gray-800 px-8 py-10">
        <div className="max-w-7xl mx-auto flex justify-between">
            <div>
                <div className="flex items-center gap-2">
                    <Film size={25} className="text-purple-500"/>
                    <h2 className="text-xl font-bold text-white">Movexa</h2>
                </div>
                <p className="text-gray-400 mt-3 text-sm">
                    Discover movies and explore your favourites...
                </p>
            </div>
            <div>
                <h3 className="text-white font-semibold mb-3">
                    Quick Links
                </h3>

                <div className="flex flex-col gap-2 text-gray-400 text-sm">
                    <Link to="/" className="hover:text-purple-500">Home</Link>
                    <Link to="/movies" className="hover:text-purple-500">Movies</Link>
                    <Link to="/about" className="hover:text-purple-500">About</Link>
                </div>

            </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-8 pt-5 text-center">
            <p className="text-gray-500 text-sm">
                © 2026 Movexa. All right reserved.

            </p>

        </div>
    </footer>
  )
}

export default Footer