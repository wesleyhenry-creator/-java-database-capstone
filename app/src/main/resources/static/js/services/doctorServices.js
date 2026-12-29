// doctorServices.js

import { API_BASE_URL } from "../config.js";

// Base endpoint for doctor-related API requests.
const DOCTOR_API = `${API_BASE_URL}/api/doctor`;

/**
 * Function: getDoctors
 * Purpose: Fetch all doctors from the backend.
 *
 * @returns {Promise<Array>} List of doctors, or an empty array.
 */
export async function getDoctors() {
    try {
        const response = await fetch(DOCTOR_API, {
            method: "GET"
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch doctors: ${response.status}`);
        }

        const data = await response.json();

        return data.doctors || [];

    } catch (error) {
        console.error("Error fetching doctors:", error);
        return [];
    }
}

/**
 * Function: deleteDoctor
 * Purpose: Delete a doctor using their ID and admin token.
 *
 * @param {number|string} doctorId
 * @param {string} token
 * @returns {Promise<Object>}
 */
export async function deleteDoctor(doctorId, token) {
    try {
        const response = await fetch(
            `${DOCTOR_API}/${encodeURIComponent(doctorId)}/${encodeURIComponent(token)}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        return {
            success: response.ok,
            message: data.message || (
                response.ok
                    ? "Doctor deleted successfully."
                    : "Failed to delete doctor."
            )
        };

    } catch (error) {
        console.error("Error deleting doctor:", error);

        return {
            success: false,
            message: "An error occurred while deleting the doctor."
        };
    }
}

/**
 * Function: saveDoctor
 * Purpose: Register a new doctor using an admin token.
 *
 * @param {Object} doctor
 * @param {string} token
 * @returns {Promise<Object>}
 */
export async function saveDoctor(doctor, token) {
    try {
        const response = await fetch(
            `${DOCTOR_API}/${encodeURIComponent(token)}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(doctor)
            }
        );

        const data = await response.json();

        return {
            success: response.ok,
            message: data.message || (
                response.ok
                    ? "Doctor saved successfully."
                    : "Failed to save doctor."
            )
        };

    } catch (error) {
        console.error("Error saving doctor:", error);

        return {
            success: false,
            message: "An error occurred while saving the doctor."
        };
    }
}

/**
 * Function: filterDoctors
 * Purpose: Filter doctors by name, time and specialty.
 *
 * @param {string} name
 * @param {string} time
 * @param {string} speciality
 * @returns {Promise<Object>}
 */
export async function filterDoctors(name, time, speciality) {
    try {
        const url =
            `${DOCTOR_API}/filter/` +
            `${encodeURIComponent(name)}/` +
            `${encodeURIComponent(time)}/` +
            `${encodeURIComponent(speciality)}`;

        const response = await fetch(url, {
            method: "GET"
        });

        if (!response.ok) {
            console.error(
                "Error filtering doctors:",
                response.status,
                response.statusText
            );

            return {
                doctors: []
            };
        }

        const data = await response.json();

        return {
            ...data,
            doctors: data.doctors || []
        };

    } catch (error) {
        console.error("Error filtering doctors:", error);

        alert("Unable to filter doctors. Please try again.");

        return {
            doctors: []
        };
    }
}
