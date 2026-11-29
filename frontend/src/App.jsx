
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CustomerDashboard from "./pages/CustomerDashboard";
import Checkout from "./pages/Checkout";
import StaffLogin from "./pages/StaffLogin";
import StaffSignup from "./pages/StaffSignup";
import StaffDashboard from "./pages/StaffDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
  path="/customer-dashboard"
  element={<CustomerDashboard />}
/>
         <Route
  path="/customer-dashboard"
  element={<CustomerDashboard />}
/>
<Route path="/checkout" element={<Checkout />} />
<Route path="/staff-login" element={<StaffLogin />} />
<Route path="/staff-signup" element={<StaffSignup />} />
<Route path="/staff-dashboard" element={<StaffDashboard />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
