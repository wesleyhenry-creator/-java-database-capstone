import { setRole, getRole } from "./util.js";
<script type="module" th:src="@{/js/render.js}"></script>
/**
 * render.js
 *
 * Handles role selection and dashboard navigation.
 */

function selectRole(role) {
    setRole(role);

    const token = localStorage.getItem("token");

    if (role === "admin") {
        if (token) {
            window.location.href = `/adminDashboard/${encodeURIComponent(token)}`;
        } else {
            alert("Admin authentication token is missing.");
        }

    } else if (role === "doctor") {
        if (token) {
            window.location.href = `/doctorDashboard/${encodeURIComponent(token)}`;
        } else {
            alert("Doctor authentication token is missing.");
        }

    } else if (role === "patient") {
        window.location.href = "/pages/patientDashboard.html";

    } else if (role === "loggedPatient") {
        if (token) {
            window.location.href = "/loggedPatientDashboard.html";
        } else {
            alert("Patient authentication token is missing.");
        }
    }
}

/**
 * Check whether a user role has been selected.
 */
function renderContent() {
    const role = getRole();

    if (!role) {
        window.location.href = "/";
    }
}

// Make functions accessible to other scripts.
window.selectRole = selectRole;
window.renderContent = renderContent;
