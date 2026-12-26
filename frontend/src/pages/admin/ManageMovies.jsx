
import { useState, useEffect } from "react";

function ManageMovies() {

    const [movies, setMovies] = useState([]);
    const [message, setMessage] = useState("");
    const [editId, setEditId] = useState(null);

    // Fetch all movies when page loads
    async function fetchMovies() {
        const response = await fetch("http://localhost:8080/api/movies");
        const data = await response.json();
        setMovies(data);
    }

    useEffect(() => {
        fetchMovies();
    }, []);

    // Add or update movie
    async function handleSubmit(e) {
        e.preventDefault();

        const form = e.target;

        const movieData = {
            title: form.title.value,
            description: form.description.value,
            genre: form.genre.value,
            language: form.language.value,
            duration: Number(form.duration.value),
            releaseDate: form.releaseDate.value,
            posterUrl: form.posterUrl.value
        };

        let response;

        if (editId === null) {
            response = await fetch("http://localhost:8080/api/movies", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(movieData)
            });
        } else {
            response = await fetch(`http://localhost:8080/api/movies/${editId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(movieData)
            });
        }

        const data = await response.text();

        setMessage(data);
        form.reset();
        setEditId(null);
        fetchMovies();
    }

    // Load selected movie into form
    function handleEdit(movie) {
        setEditId(movie.movieId);

        document.getElementById("title").value = movie.title;
        document.getElementById("description").value = movie.description;
        document.getElementById("genre").value = movie.genre;
        document.getElementById("language").value = movie.language;
        document.getElementById("duration").value = movie.duration;
        document.getElementById("releaseDate").value = movie.releaseDate;
        document.getElementById("posterUrl").value = movie.posterUrl;
    }

    // Delete movie
    async function handleDelete(id) {
        const response = await fetch(`http://localhost:8080/api/movies/${id}`, {
            method: "DELETE"
        });

        const data = await response.text();

        setMessage(data);
        fetchMovies();
    }

    return (
        <div>
            <h1>Manage Movies</h1>

            <h2>{editId === null ? "Add New Movie" : "Update Movie"}</h2>

            <form onSubmit={handleSubmit}>

                <input id="title" type="text" name="title"
                    placeholder="Movie Title" required />
                <br /><br />

                <textarea id="description" name="description"
                    placeholder="Movie Description" required />
                <br /><br />

                <input id="genre" type="text" name="genre"
                    placeholder="Genre" required />
                <br /><br />

                <input id="language" type="text" name="language"
                    placeholder="Language" required />
                <br /><br />

                <input id="duration" type="number" name="duration"
                    placeholder="Duration in minutes" required />
                <br /><br />

                <label>Release Date:</label>
                <input id="releaseDate" type="date" name="releaseDate" required />
                <br /><br />

                <input id="posterUrl" type="text" name="posterUrl"
                    placeholder="Poster Image URL" />
                <br /><br />

                <button type="submit">
                    {editId === null ? "Add Movie" : "Update Movie"}
                </button>

            </form>

            <p>{message}</p>

            <hr />

            <h2>All Movies</h2>

            {movies.map((movie) => (
                <div key={movie.movieId}>
                    <h3>{movie.title}</h3>

                    <p>{movie.description}</p>
                    <p>Genre: {movie.genre}</p>
                    <p>Language: {movie.language}</p>
                    <p>Duration: {movie.duration} minutes</p>
                    <p>Release Date: {movie.releaseDate}</p>

                    <button onClick={() => handleEdit(movie)}>
                        Edit
                    </button>

                    <button onClick={() => handleDelete(movie.movieId)}>
                        Delete
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default ManageMovies;
