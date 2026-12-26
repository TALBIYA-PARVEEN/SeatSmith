            import { Link } from "react-router-dom";

function AdminNavbar() {
    return (
        <nav>
            <Link to="/admin/movies">Manage Movies</Link>
            <br /><br />

            <Link to="/admin/theatres">Manage Theatres</Link>
            <br /><br />

            <Link to="/admin/screens">Manage Screens</Link>
            <br /><br />

            <Link to="/admin/seats">Manage Seats</Link>
            <br /><br />

            <Link to="/admin/shows">Manage Shows</Link>
            <br /><br />

            <Link to="/admin/bookings">Manage Bookings</Link>
        </nav>
    );
}

export default AdminNavbar;