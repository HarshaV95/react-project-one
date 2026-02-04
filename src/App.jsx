import { BrowserRouter, Route, Routes } from "react-router-dom"
import Nav from "./components/Nav"
import About from "./components/About"
import Home from "./components/Home"
import Menu from "./components/Menu"
import Pizza from "./components/Pizza"
import Pasta from "./components/Pasta"
import Risotto from "./components/Risotto"
import Contact from "./components/Contact"
import ErrorPage from "./components/ErrorPage"
import Footer from "./components/Footer"
import User from "./components/User"
import KnowMore from "./components/KnowMore"



function App() {


  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/menu" element={<Menu />}></Route>
          <Route path="/menu/pizza" element={<Pizza />}></Route>
          <Route path="/menu/pasta" element={<Pasta />}></Route>
          <Route path="/menu/risotto" element={<Risotto />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/users" element={<User />}></Route>
          <Route path="/users/:id" element={<KnowMore />}></Route>

          <Route path="/*" element={<ErrorPage />}></Route>
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  )
}

export default App
