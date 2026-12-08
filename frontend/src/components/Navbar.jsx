import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2>SeatSmith</h2>

            <Link to="/">Home</Link>
            <br />

            <Link to="/register">Register</Link>
            <br />

            <Link to="/login">Login</Link>
        </nav>
    );
}

export default Navbar;