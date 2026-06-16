import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import AdminLogin from "./components/AdminLogin/AdminLogin";
import Events from "./components/Events/Events";
import Footer from "./components/Footer/Footer";
import UserLogin from "./components/UserLogin/UserLogin";
import UserDashboard from "./components/UserDashboard/UserDashboard";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";

function HomePage() {
  return (
    <>
      <Hero />
      
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

  

        <Route
        
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />
          <Route
          path="/events"
          element={<Events />}
        />
        <Route
  path="/admin-login"
  element={<AdminLogin />}
/>
<Route
  path="/user-login"
  element={<UserLogin />}
/>


<Route
  path="/user-dashboard"
  element={<UserDashboard />}
/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;