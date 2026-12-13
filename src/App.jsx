import './App.css'
import { Routes,Route } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import Movies from './Pages/Movies/Movies'
import About from './Pages/About'
import NotFound from './Pages/NotFound'
import  Homes  from './Pages/Homes'
import MoviesDetails from './Pages/Movies/MoviesDetails'



function App() {
  

  return (
    <>
    <Routes>
      <Route path="/" element={<AppLayout/>}>
      <Route index element={<Homes/>}/>
      <Route path="/movies" element={<Movies/>}/>
      <Route path="/movies/:id" element={<MoviesDetails/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="*" element={<NotFound/>}/>
      </Route>
    </Routes>
    
      
    </>
  )
}

export default App
