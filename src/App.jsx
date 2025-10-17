import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
// import AuthPage from "./pages/AuthPage";

import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
// import ProtectedRoute from "./components/ProtectedRoute";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const user = useSelector((state) => state.auth.user);

  return (
    <>
      <Navbar />

      <Routes>
        {/* Accessible à tout le monde */}
        <Route path="/" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />

      
      
   

      
      </Routes>
        <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
      <Footer />
    </>
  );
}

export default App;
