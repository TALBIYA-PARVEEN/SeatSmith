const API_URL = "http://localhost:8080/api/auth";

export async function registerUser(userData) {

    const response = await fetch(`${API_URL}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.text();

    if (!response.ok) {
        throw new Error(data || "Registration failed");
    }

    return data;
}


export async function loginUser(userData) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const data = await response.text();

    if (!response.ok) {
        throw new Error(data || "Login failed");
    }

    return data;
}
