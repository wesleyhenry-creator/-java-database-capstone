/**
 * util.js
 *
 * Shared utilities for managing user roles and authentication.
 */

/**
 * Save the selected user role.
 * @param {string} role
 */
export function setRole(role) {
    localStorage.setItem("userRole", role);
}

/**
 * Retrieve the current user role.
 * @returns {string|null}
 */
export function getRole() {
    return localStorage.getItem("userRole");
}

/**
 * Clear the stored user role.
 */
export function clearRole() {
    localStorage.removeItem("userRole");
}

/**
 * Clear authentication information.
 */
export function clearAuthentication() {
    localStorage.removeItem("userRole");
    localStorage.removeItem("token");
}

// Expose functions for scripts that use window.
window.setRole = setRole;
window.getRole = getRole;
window.clearRole = clearRole;
window.clearAuthentication = clearAuthentication;
