import React from 'react'
import Header from './components/Header.jsx'
import Footer from './components/FOOTER.JSX'
import Hero from './components/Hero.jsx'
import Nosotros from './components/Nosotros.jsx'
import Servicios from './components/Servicios.jsx'
import Contactos from './components/Contactos.jsx'
import Infraestructura from './components/Infraestructura.jsx'
import Reparaciones from './components/Reparaciones.jsx'

const App = () => {
  return (
    <>
    <Header/>
    <Hero/>
    <Nosotros/>
    <Servicios/>
    <Reparaciones/>
    <Infraestructura/>
    <Contactos/>
    <Footer/>


    
    </>
    
  )
}

export default App