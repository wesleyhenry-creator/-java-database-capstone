/**
 * index.js
 *
 * Handles role-based login for Admin and Doctor.
 */

// Import required modules.
import { openModal } from "../components/modals.js";
import { API_BASE_URL } from "../config.js";

// API endpoints.
const ADMIN_API = `${API_BASE_URL}/admin`;
const DOCTOR_API = `${API_BASE_URL}/doctor/login`;

/**
 * Store the selected user role.
 *
 * This uses the same localStorage key expected by header.js.
 *
 * @param {string} role
 */
function selectRole(role) {
    localStorage.setItem("userRole", role);
}

/**
 * Retrieve the token from the server response.
 *
 * @param {Object} data
 * @returns {string|null}
 */
function getToken(data) {
    return data?.token || data?.accessToken || null;
}

/**
 * Handle Admin login.
 *
 * Reads the username and password, sends them to the backend,
 * and stores the returned authentication token.
 */
async function adminLoginHandler() {
    const username = document.getElementById("username")?.value.trim();
    const password = document.getElementById("password")?.value;
    localStorage.setItem("token", token);
    window.selectRole("admin");

    if (!username || !password) {
        alert("Please enter your username and password.");
        return;
    }

    const admin = {
        username,
        password
    };

    try {
        const response = await fetch(ADMIN_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(admin)
        });

        if (!response.ok) {
            alert("Invalid credentials!");
            return;
        }

        const data = await response.json();
        const token = getToken(data);

        if (!token) {
            throw new Error("The server did not return an authentication token.");
        }

        localStorage.setItem("token", token);
        selectRole("admin");

        window.location.href = "/adminDashboard";

    } catch (error) {
        console.error("Admin login error:", error);
        alert("Unable to log in. Please try again.");
    }
}

/**
 * Handle Doctor login.
 *
 * Reads the doctor's email and password, sends them to the backend,
 * and stores the returned authentication token.
 */
async function doctorLoginHandler() {
    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value;
    localStorage.setItem("token", token);
    window.selectRole("doctor");

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    const doctor = {
        email,
        password
    };

    try {
        const response = await fetch(DOCTOR_API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(doctor)
        });

        if (!response.ok) {
            alert("Invalid credentials!");
            return;
        }

        const data = await response.json();
        const token = getToken(data);

        if (!token) {
            throw new Error("The server did not return an authentication token.");
        }

        localStorage.setItem("token", token);
        selectRole("doctor");

        window.location.href = "/doctorDashboard";

    } catch (error) {
        console.error("Doctor login error:", error);
        alert("Unable to log in. Please try again.");
    }
}

/**
 * Attach login button event listeners after the page loads.
 */
window.addEventListener("load", () => {

    // Admin login modal.
    const adminBtn = document.getElementById("adminLogin");

    if (adminBtn) {
        adminBtn.addEventListener("click", () => {
            openModal("adminLogin");
        });
    }

    // Doctor login modal.
    const doctorBtn = document.getElementById("doctorLogin");

    if (doctorBtn) {
        doctorBtn.addEventListener("click", () => {
            openModal("doctorLogin");
        });
    }
});

// Make login handlers accessible to HTML modal buttons.
window.adminLoginHandler = adminLoginHandler;
window.doctorLoginHandler = doctorLoginHandler;
