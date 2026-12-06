import { API_BASE_URL } from "../config/config.js";

const PATIENT_API = API_BASE_URL + "/patient";

// Register a new patient account
export async function patientSignup(data) {
  try {
    // Send POST request with patient details
    const response = await fetch(`${PATIENT_API}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    return {
      success: response.ok,
      message: result.message || (response.ok ? "Signup successful" : "Signup failed")
    };
  } catch (error) {
    console.error("Error during patient signup:", error);
    return {
      success: false,
      message: "Network or server error during registration."
    };
  }
}

// Authenticate a patient and return the full fetch response
export async function patientLogin(data) {
  try {
    // Send POST request with login credentials
    const response = await fetch(`${PATIENT_API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
    return response;
  } catch (error) {
    console.error("Error during patient login:", error);
    throw error;
  }
}

// Fetch logged-in patient profile details using JWT token
export async function getPatientData(token) {
  try {
    // Retrieve patient record associated with the token
    const response = await fetch(`${PATIENT_API}/${token}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch patient data: ${response.status}`);
    }
    const data = await response.json();
    return data.patient || data;
  } catch (error) {
    console.error("Error fetching patient data:", error);
    return null;
  }
}

// Fetch appointments for either the patient or doctor dashboard
export async function getPatientAppointments(id, token, user) {
  try {
    // Build dynamic endpoint supporting both patient and doctor roles
    const response = await fetch(`${PATIENT_API}/${id}/${user}/${token}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch appointments: ${response.status}`);
    }
    const data = await response.json();
    return data.appointments || data || [];
  } catch (error) {
    console.error("Error fetching patient appointments:", error);
    return null;
  }
}

// Filter appointments by condition (e.g., pending, consulted) and patient/doctor name
export async function filterAppointments(condition, name, token) {
  try {
    const filterCondition = condition && condition.trim() !== "" ? encodeURIComponent(condition.trim()) : "null";
    const filterName = name && name.trim() !== "" ? encodeURIComponent(name.trim()) : "null";

    // Send GET request to filtered appointments endpoint
    const response = await fetch(`${PATIENT_API}/filter/${filterCondition}/${filterName}/${token}`);
    if (!response.ok) {
      throw new Error(`Failed to filter appointments: ${response.status}`);
    }
    const data = await response.json();
    return data.appointments || data || [];
  } catch (error) {
    console.error("Error filtering appointments:", error);
    alert("An unexpected error occurred while filtering appointments.");
    return [];
  }
}
