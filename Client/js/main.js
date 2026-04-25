const BASE_URL = "/api";

function apiFetch(endpoint, options = {}) {
    return fetch(BASE_URL + endpoint, options)
        .then(res => {
            if (!res.ok) {
                return res.json().then(data => {
                    throw new Error(data.message || "Something went wrong");
                });
            }
            return res.json();
        })
        .catch(err => {
            console.error("API Error:", err.message);
            throw err;
        });
}