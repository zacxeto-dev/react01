import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./components/Footer"
import Header from "./components/Header"
import Tienda from "./pages/Tienda"
import Movil from "./pages/Movil"
import Inicio from "./pages/Inicio"
import Contacto from "./pages/Contacto"
import Laptop from "./pages/Laptop"



const App = () => {
  return (
    <BrowserRouter>
     <div className="app">
      <Header/>
      <Routes>
        <Route path="/" element={<Inicio/>} />
        <Route path="/inicio" element={<Inicio/>}/>
        <Route path="/movil" element={<Movil/>}/>
        <Route path="/laptop" element={<Laptop/>}/>
        <Route path="/contacto" element={<Contacto/>}/>
        <Route path="/tienda" element={<Tienda/>}/>
        

    
      </Routes>
      <Footer/>
    </div>  
    </BrowserRouter>
    
  )
}

export default App