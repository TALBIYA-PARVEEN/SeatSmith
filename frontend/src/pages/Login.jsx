
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.target;

        const userData = {
            email: form.email.value,
            password: form.password.value
        };

        try {
            const role = await loginUser(userData);

            if (role === "ADMIN") {
                navigate("/admin");
            }
            else if (role === "USER") {
                navigate("/");
            }
            else {
                setMessage("Invalid user role");
            }
        }
        catch (error) {
            console.error("Login error:", error);
            setMessage(error.message);
        }
    }

    return (
        <div>
            <h1>SeatSmith</h1>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    required
                />

                <br /><br />

                <button type="submit">Login</button>

            </form>

            <p>{message}</p>
        </div>
    );
}

export default Login;

