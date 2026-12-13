import {Film, Search, Info} from 'lucide-react'

const About = () => {
  return (
    <div className="px-6 md:px-20 py-24 text-center">
      <p className="text-purple-400 font-semibold -tracking-widest uppercase text-2xl">
        About Movexa
      </p>
      
      <h1 className="text-4xl md:text-6xl font-bold mt-5">
        Discover the world of 
        <span className="text-purple-500"> Movies</span>
      </h1>

      <p className="text-gray-400 text-lg leading-8 max-w-3xl mx-auto mt-6">
        Movexa is your destination to explore movies, discover new stories,
        check movie details, and save your favourites films in one place.

      </p>

      <div className="px-6 md:px-20 py-16">
        <p className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">What We Do</h2>

          <div className="w-20 h-1 bg-purple-600 mx-auto mt-4 rounded-full"></div>
          <p className="text-gray-400 text-lg leading-8 mt-8">
            At Movexa, we make movie discovery simple and enjoyable.
            You can explore popular movies, search for your favourites films,
            and view detailed information about the movies.
            Discover your next favourites movie with Movexa.
          </p>

        </p>

      </div>
      <div className="px-6 md:px-20 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center">
          What You Can Do
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-[#151525] border border-white/10 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-white">
            <Film size={40} className='text-purple-500 mx-auto mb-5'/>
            Explore Movies
          </h3>
          <p className="text-gray-400 mt-4 leading-7">
            Discover popular movies and explore different films.</p>
          </div>

          <div className="bg-[#151525] border border-white/10 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-white">
            <Search size={40} className='text-purple-500 mx-auto mb-5'/>
            Search Movies
          </h3>
          <p className="text-gray-400 mt-4 leading-7">
            Quickly find your favourites movies using the search feature.
          </p>
          </div>

          <div className="bg-[#151525] border border-white/10 rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold text-white">
            <Info size={40} className='text-purple-500 mx-auto mb-5'/>
            Movie Details
          </h3>
          <p className="text-gray-400 mt-4 leading-7">
            Get information about movie ratings, genres, release date and more.
          </p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default About
