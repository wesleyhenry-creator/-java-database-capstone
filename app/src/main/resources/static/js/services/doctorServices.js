import { API_BASE_URL } from "../config.js";

// Base endpoint for doctor-related requests.
const DOCTOR_API = `${API_BASE_URL}/doctor`;

/**
 * Fetch all doctors.
 * @returns {Promise<Array>}
 */
export async function getDoctors() {
    try {
        const response = await fetch(DOCTOR_API);

        if (!response.ok) {
            throw new Error(`Unable to retrieve doctors: ${response.status}`);
        }

        const data = await response.json();
        return data.doctors || [];

    } catch (error) {
        console.error("getDoctors error:", error);
        return [];
    }
}

/**
 * Delete a doctor using their ID and admin token.
 * @param {number|string} id
 * @param {string} token
 * @returns {Promise<{success: boolean, message: string}>}
 */
export async function deleteDoctor(id, token) {
    try {
        const response = await fetch(
            `${DOCTOR_API}/${encodeURIComponent(id)}/${encodeURIComponent(token)}`,
            { method: "DELETE" }
        );

        const data = await response.json();

        return {
            success: response.ok,
            message: data.message || (
                response.ok
                    ? "Doctor deleted successfully."
                    : "Unable to delete doctor."
            )
        };

    } catch (error) {
        console.error("deleteDoctor error:", error);

        return {
            success: false,
            message: "A network error occurred while deleting the doctor."
        };
    }
}

/**
 * Register a new doctor.
 * @param {Object} doctor
 * @param {string} token
 * @returns {Promise<{success: boolean, message: string}>}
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
                    : "Unable to save doctor."
            )
        };

    } catch (error) {
        console.error("saveDoctor error:", error);

        return {
            success: false,
            message: "A network error occurred while saving the doctor."
        };
    }
}

/**
 * Filter doctors by name, time and specialty.
 * The backend must interpret "all" as an unfiltered value.
 *
 * @param {string} name
 * @param {string} time
 * @param {string} specialty
 * @returns {Promise<Object>}
 */
export async function filterDoctors(name = "", time = "", specialty = "") {
    try {
        const filters = [
            name || "all",
            time || "all",
            specialty || "all"
        ].map(value => encodeURIComponent(value));

        const response = await fetch(
            `${DOCTOR_API}/filter/${filters.join("/")}`
        );

        if (!response.ok) {
            throw new Error(`Doctor filtering failed: ${response.status}`);
        }

        const data = await response.json();

        return {
            ...data,
            doctors: data.doctors || []
        };

    } catch (error) {
        console.error("filterDoctors error:", error);

        return {
            doctors: []
        };
    }
}
