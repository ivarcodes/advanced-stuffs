
import { Link, Route, Routes } from 'react-router-dom'
import './App.css'
import States from './components/States'
import Tan from './components/Tan'
import Home, { Test } from './components/Home'

export const PageNotfound = ()=>{
  return(
    <>
    <h1>
      Page not found
      <Link to="/" className='bg-green-400 p-1 rounded-sm py-[0.5px] text-black font-semibold'>back to home</Link>
    </h1>
    </>
  )
}

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Home/>}>
      <Route path="/test" element = {<Test/>}/>
      </Route>
      <Route path='/tanstack' element={<Tan/>}/>
      <Route path='/states' element={<States/>}/>
      <Route path='/*' element={<PageNotfound/>}/>
    </Routes>
    </>
  )
}

export default App
