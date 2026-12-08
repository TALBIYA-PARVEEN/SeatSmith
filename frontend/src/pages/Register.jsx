import { useState } from "react";
import { registerUser } from "../services/authService";

function Register() {

    const [message, setMessage] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.target;

        const userData = {
            name: form.name.value,
            email: form.email.value,
            password: form.password.value
        };

        const response = await registerUser(userData);

        setMessage(response);
    }

    return (
        <div>
            <h1>SeatSmith</h1>
            <h2>Register</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" required />
                <br /><br />

                <input type="email" name="email" placeholder="Email" required />
                <br /><br />

                <input type="password" name="password" placeholder="Password" required />
                <br /><br />

                <button type="submit">Register</button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default Register;
