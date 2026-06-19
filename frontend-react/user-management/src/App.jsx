import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"

import './styles/home.css'
import Login from "./pages/login"
import Register from "./pages/register"
import Dashboard from "./pages/Dashboard"
import Layout from "./components/Layout"
import Users from "./pages/Users"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/:type" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        


        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
        </Route>

      </Routes>

    </>

  )
}

export default App