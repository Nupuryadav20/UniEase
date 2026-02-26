import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ComplaintPage from "./pages/ComplaintPage";
import FoodPage from "./pages/FoodPage";
import MessPage from "./pages/MessPage";
import LaundryPage from "./pages/LaundryPage";

function App() {
  return (
    <BrowserRouter>
      {/* Background Blur Image */}
      <div className="background"></div>

      {/* Overlay Content */}
      <div className="overlay">

        {/* Navbar */}
        <nav className="navbar">
          <NavLink to="/" className="nav-link">Complaint</NavLink>
          <NavLink to="/food" className="nav-link">Food</NavLink>
          <NavLink to="/mess" className="nav-link">Mess</NavLink>
          <NavLink to="/laundry" className="nav-link">Laundry</NavLink>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<ComplaintPage />} />
          <Route path="/food" element={<FoodPage />} />
          <Route path="/mess" element={<MessPage />} />
          <Route path="/laundry" element={<LaundryPage />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;