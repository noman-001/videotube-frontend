import {BrowserRouter, Routes, Route} from "react-router-dom";
import {AuthProvider} from "./context/AuthContext";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Register from "./pages/register";
import UploadVideo from "./pages/UploadVideo";
import WatchVideo from "./pages/WatchVideo";
import ChannelProfile from "./pages/ChannelProfile";
import ProtectedRoute from "./components/ProtectedRoute";


export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
          <Route path="/upload" element={
              <ProtectedRoute>
              <UploadVideo />
              </ProtectedRoute>
            } />
          <Route path="/watch/:videoId" element={<WatchVideo />} />
          <Route path="/channel/:username" element={<ChannelProfile />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}