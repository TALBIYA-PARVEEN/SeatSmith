import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageMovies from "./pages/admin/ManageMovies";
import ManageTheatres from "./pages/admin/ManageTheatres";
import ManageScreens from "./pages/admin/ManageScreens";
import ManageSeats from "./pages/admin/ManageSeats";
import ManageShows from "./pages/admin/ManageShows";
import ManageBookings from "./pages/admin/ManageBookings";
import DummyPayment from "./pages/DummyPayment";

function App() {
    return (
        <div>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />

                <Route path="/admin" element={<AdminDashboard />} />

                <Route path="/admin/movies" element={<ManageMovies />} />

                <Route path="/admin/theatres" element={<ManageTheatres />} />

                <Route path="/admin/screens" element={<ManageScreens />} />

                <Route path="/admin/seats" element={<ManageSeats />} />

                <Route path="/admin/shows" element={<ManageShows />} />

                <Route path="/admin/bookings" element={<ManageBookings />} />
                <Route path="/payment" element={<DummyPayment />} />
            </Routes>
        </div>
    );
}

export default App;