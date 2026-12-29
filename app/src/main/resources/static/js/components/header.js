/**
 * header.js
 *
 * Reusable role-based header component.
 *
 * Supported roles:
 * admin
 * doctor
 * patient
 * loggedPatient
 */

function renderHeader() {

    const headerDiv = document.getElementById("header");

    if (!headerDiv) {
        return;
    }

    const currentPath = window.location.pathname;

    // Do not display the role-based header on the homepage.
    // Only clear the session when the user is actually on "/".
    if (currentPath === "/") {
        localStorage.removeItem("userRole");
        localStorage.removeItem("token");

        headerDiv.innerHTML = "";
        return;
    }

    const role = localStorage.getItem("userRole");
    const token = localStorage.getItem("token");

    // Validate authenticated roles.
    const authenticatedRoles = ["admin", "doctor", "loggedPatient"];

    if (authenticatedRoles.includes(role) && !token) {

        localStorage.removeItem("userRole");

        alert("Session expired or invalid login. Please log in again.");

        window.location.href = "/";
        return;
    }

    // No header for an unknown role.
    const supportedRoles = [
        "admin",
        "doctor",
        "patient",
        "loggedPatient"
    ];

    if (!supportedRoles.includes(role)) {
        headerDiv.innerHTML = "";
        return;
    }

    let headerContent = `
        <div class="header">

            <div class="logo">
                <a href="/" aria-label="Clinic home">
                    Clinic Management System
                </a>
            </div>

            <nav class="nav-links" aria-label="Main navigation">
    `;

    // ADMIN HEADER
    if (role === "admin") {

        headerContent += `
            <button
                type="button"
                id="addDocBtn"
                class="adminBtn">
                Add Doctor
            </button>

            <button
                type="button"
                id="logoutBtn"
                class="nav-btn">
                Logout
            </button>
        `;
    }

    // DOCTOR HEADER
    else if (role === "doctor") {

        headerContent += `
            <a href="/doctorDashboard">
                Home
            </a>

            <button
                type="button"
                id="logoutBtn"
                class="nav-btn">
                Logout
            </button>
        `;
    }

    // PATIENT HEADER (NOT LOGGED IN)
    else if (role === "patient") {

        headerContent += `
            <a href="/?action=login"
               id="loginBtn">
                Login
            </a>

            <a href="/?action=register"
               id="signupBtn">
                Sign Up
            </a>
        `;
    }

    // LOGGED-IN PATIENT HEADER
    else if (role === "loggedPatient") {

        headerContent += `
            <a href="/patientDashboard">
                Home
            </a>

            <a href="/patientDashboard#appointments">
                Appointments
            </a>

            <button
                type="button"
                id="logoutBtn"
                class="nav-btn">
                Logout
            </button>
        `;
    }

    headerContent += `
            </nav>

        </div>
    `;

    // Inject the generated header.
    headerDiv.innerHTML = headerContent;

    // Attach listeners after inserting the HTML.
    attachHeaderButtonListeners();
}


/**
 * Attach event listeners to dynamically generated buttons.
 */
function attachHeaderButtonListeners() {

    const addDoctorBtn = document.getElementById("addDocBtn");

    if (addDoctorBtn) {

        addDoctorBtn.addEventListener("click", () => {

            // Notify the admin dashboard to open its Add Doctor modal.
            document.dispatchEvent(
                new CustomEvent("open-add-doctor-modal")
            );

        });
    }

    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", logout);
    }

    const loginBtn = document.getElementById("loginBtn");

    if (loginBtn) {

        loginBtn.addEventListener("click", (event) => {

            event.preventDefault();

            document.dispatchEvent(
                new CustomEvent("open-login-modal", {
                    detail: { role: "patient" }
                })
            );

        });
    }

    const signupBtn = document.getElementById("signupBtn");

    if (signupBtn) {

        signupBtn.addEventListener("click", (event) => {

            event.preventDefault();

            document.dispatchEvent(
                new CustomEvent("open-registration-modal", {
                    detail: { role: "patient" }
                })
            );

        });
    }
}


/**
 * Logout admin, doctor or logged-in patient.
 */
function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("userRole");

    window.location.href = "/";
}


/**
 * Logout patient and return to the unauthenticated patient state.
 */
function logoutPatient() {

    localStorage.removeItem("token");

    localStorage.setItem("userRole", "patient");

    window.location.href = "/patientDashboard";
}


// Make functions available to legacy scripts if needed.
window.renderHeader = renderHeader;
window.logout = logout;
window.logoutPatient = logoutPatient;


// Render header after the DOM is ready.
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", renderHeader);

} else {

    renderHeader();
}
