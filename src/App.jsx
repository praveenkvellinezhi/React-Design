import { BrowserRouter, Route, Routes } from "react-router-dom"
import TopBar from "./Components/TopBar"
import { ROUTES } from "./lib/constants"
import About from "./pages/About"
import Home from "./pages/Home"

function App() {


  return (
    <>
<TopBar/>
<Routes>
  <Route path={ROUTES.about} element={<About/>}/>
  <Route path='/' element={<Home/>}/>


</Routes>
       
    </>
  )
}

export default App
