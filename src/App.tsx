import { BrowserRouter, Routes, Route } from "react-router-dom";

// pages
import Home from './pages/Home'
import AddUser from './pages/AddUser'
import Edit from './pages/Edit'

function App() {
  return (
    <>
       <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/add-users" element={<AddUser/>}></Route>
          <Route path="/edit/:id" element={<Edit/>}></Route>
        </Routes>
       </BrowserRouter>
    </>
  )
}

export default App
