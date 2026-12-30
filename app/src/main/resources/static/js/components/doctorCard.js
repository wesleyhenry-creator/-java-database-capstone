/**
 * doctorCard.js
 *
 * Reusable doctor card component.
 *
 * Used by:
 * - Admin dashboard
 * - Patient dashboard
 */

import { deleteDoctor } from "../services/doctorServices.js";
import { getPatientData } from "../services/patientServices.js";

/**
 * Safely create a text element.
 */
function createInfoElement(tag, className, value) {
    const element = document.createElement(tag);

    element.classList.add(className);
    element.textContent = value ?? "Not available";

    return element;
}

/**
 * Create and return a doctor card.
 *
 * @param {Object} doctor
 * @returns {HTMLElement}
 */
export function createDoctorCard(doctor) {

    if (!doctor || typeof doctor !== "object") {
        throw new Error("Invalid doctor information supplied.");
    }

    const role = localStorage.getItem("userRole");

    // Main card.
    const card = document.createElement("article");
    card.classList.add("doctor-card");

    if (doctor.id !== undefined && doctor.id !== null) {
        card.dataset.doctorId = String(doctor.id);
    }

    // Doctor information container.
    const infoDiv = document.createElement("div");
    infoDiv.classList.add("doctor-info");

    const name = createInfoElement(
        "h3",
        "doctor-name",
        doctor.name
    );

    const specialization = createInfoElement(
        "p",
        "doctor-specialization",
        doctor.specialization
    );

    const email = createInfoElement(
        "p",
        "doctor-email",
        doctor.email
    );

    const availability = createInfoElement(
        "p",
        "doctor-availability",
        Array.isArray(doctor.availability)
            ? doctor.availability.join(", ")
            : doctor.availability
    );

    infoDiv.append(
        name,
        specialization,
        email,
        availability
    );

    // Action buttons container.
    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("card-actions");

    // --------------------------------------------------
    // ADMIN: Delete doctor.
    // --------------------------------------------------

    if (role === "admin") {

        const removeBtn = document.createElement("button");

        removeBtn.type = "button";
        removeBtn.classList.add("delete-btn");
        removeBtn.textContent = "Delete";

        removeBtn.addEventListener("click", async () => {

            const doctorId = doctor.id;
            const token = localStorage.getItem("token");

            if (doctorId === undefined || doctorId === null) {
                alert("Cannot delete doctor: missing doctor ID.");
                return;
            }

            if (!token) {
                alert("Your admin session has expired. Please log in again.");
                logoutIfAvailable();
                return;
            }

            const confirmed = window.confirm(
                `Are you sure you want to delete ${doctor.name}?`
            );

            if (!confirmed) {
                return;
            }

            try {

                removeBtn.disabled = true;
                removeBtn.textContent = "Deleting...";

                // Send the deletion request to the backend.
                const result = await deleteDoctor(doctorId, token);

                // Only remove the card when the backend confirms success.
                if (result && result.success) {

                    card.remove();

                    alert(
                        result.message || "Doctor deleted successfully."
                    );

                } else {

                    alert(
                        result?.message || "Unable to delete doctor."
                    );

                    removeBtn.disabled = false;
                    removeBtn.textContent = "Delete";
                }

            } catch (error) {

                console.error("Doctor deletion failed:", error);

                alert(
                    error.message || "Unable to delete doctor."
                );

                removeBtn.disabled = false;
                removeBtn.textContent = "Delete";
            }
        });

        actionsDiv.appendChild(removeBtn);
    }

    // --------------------------------------------------
    // PATIENT: Not logged in.
    // --------------------------------------------------

    else if (role === "patient") {

        const bookNow = document.createElement("button");

        bookNow.type = "button";
        bookNow.classList.add("book-btn");
        bookNow.textContent = "Book Now";

        bookNow.addEventListener("click", () => {

            alert("Please log in before booking an appointment.");

            document.dispatchEvent(
                new CustomEvent("open-login-modal", {
                    detail: {
                        role: "patient"
                    }
                })
            );
        });

        actionsDiv.appendChild(bookNow);
    }

    // --------------------------------------------------
    // LOGGED-IN PATIENT: Can book appointments.
    // --------------------------------------------------

    else if (role === "loggedPatient") {

        const bookNow = document.createElement("button");

        bookNow.type = "button";
        bookNow.classList.add("book-btn");
        bookNow.textContent = "Book Now";

        bookNow.addEventListener("click", async () => {

            const token = localStorage.getItem("token");

            if (!token) {

                alert(
                    "Your session has expired. Please log in again."
                );

                logoutIfAvailable();
                return;
            }

            try {

                bookNow.disabled = true;
                bookNow.textContent = "Loading...";

                // Retrieve authenticated patient information.
                const patientData = await getPatientData(token);

                if (!patientData) {
                    throw new Error(
                        "Unable to retrieve patient information."
                    );
                }

                // Notify the booking component to open the booking overlay.
                document.dispatchEvent(
                    new CustomEvent("open-doctor-booking", {
                        detail: {
                            doctor: doctor,
                            patientData: patientData,
                            token: token
                        }
                    })
                );

            } catch (error) {

                console.error("Unable to start booking:", error);

                alert(
                    error.message ||
                    "Unable to start appointment booking."
                );

            } finally {

                bookNow.disabled = false;
                bookNow.textContent = "Book Now";
            }
        });

        actionsDiv.appendChild(bookNow);
    }

    // Final card assembly.
    card.append(
        infoDiv,
        actionsDiv
    );

    return card;
}

/**
 * Handle expired sessions.
 */
function logoutIfAvailable() {

    localStorage.removeItem("token");
    localStorage.removeItem("userRole");

    window.location.href = "/";
}
