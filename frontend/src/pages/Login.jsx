
import { useState } from "react";
import { loginUser } from "../services/authService";

function Login() {

    const [message, setMessage] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.target;

        const userData = {
            email: form.email.value,
            password: form.password.value
        };

        try {
            const response = await loginUser(userData);
            setMessage(response);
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
