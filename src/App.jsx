import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Component/Navbar'
import Cover from './Component/Cover'
import Provide from './Component/Provide'
import Believe from './Component/Believe'
import Simple from './Component/Simple'
import Testi from './Component/Testi'
import Footer from './Component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar></Navbar>
     <Cover></Cover>
     <Provide></Provide>
     <Believe></Believe>
     <Simple></Simple>
     <Testi></Testi>
     <Footer></Footer>
    </>
  )
}

export default App
