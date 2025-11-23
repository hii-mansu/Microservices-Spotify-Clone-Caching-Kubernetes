import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import { useUserData } from "./context/UserContext";
import Signup from "./pages/Signup";
import Album from "./pages/Album";
import PlayList from "./pages/PlayList";
import Admin from "./pages/Admin";

const App = () => {
  const {loading, user} = useUserData();
  return ( loading? <div>Loading...</div> :
    <>{
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/admin" element={<Admin/>} />
      <Route path="/playlist" element={user ? <PlayList/> : <Navigate to="/login"/>} />
      <Route path="/album/:id" element={<Album/>} />
    </Routes>
    </BrowserRouter>
}
    </>
  )
}

export default App