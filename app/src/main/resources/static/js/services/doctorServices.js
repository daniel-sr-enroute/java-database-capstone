import { API_BASE_URL } from "../config/config.js";

const DOCTOR_API = API_BASE_URL + "/doctor";

// Fetch all doctors from the backend
export async function getDoctors() {
  try {
    const response = await fetch(DOCTOR_API);
    if (!response.ok) {
      throw new Error(`Failed to fetch doctors: ${response.status}`);
    }
    const data = await response.json();
    return data.doctors || data || [];
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return [];
  }
}

// Delete a doctor by ID using the admin authentication token
export async function deleteDoctor(id, token) {
  try {
    const response = await fetch(`${DOCTOR_API}/${id}/${token}`, {
      method: "DELETE"
    });
    const data = await response.json();
    return {
      success: response.ok,
      message: data.message || (response.ok ? "Doctor deleted successfully" : "Failed to delete doctor")
    };
  } catch (error) {
    console.error("Error deleting doctor:", error);
    return {
      success: false,
      message: "An error occurred while deleting the doctor."
    };
  }
}

// Save (add) a new doctor using the admin authentication token
export async function saveDoctor(doctor, token) {
  try {
    const response = await fetch(`${DOCTOR_API}/${token}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(doctor)
    });
    const data = await response.json();
    return {
      success: response.ok,
      message: data.message || (response.ok ? "Doctor saved successfully" : "Failed to save doctor")
    };
  } catch (error) {
    console.error("Error saving doctor:", error);
    return {
      success: false,
      message: "An error occurred while saving the doctor."
    };
  }
}

// Filter doctors by name, availability time, and specialty
export async function filterDoctors(name, time, specialty) {
  try {
    const filterName = name && name.trim() !== "" ? encodeURIComponent(name.trim()) : "null";
    const filterTime = time && time.trim() !== "" ? encodeURIComponent(time.trim()) : "null";
    const filterSpecialty = specialty && specialty.trim() !== "" ? encodeURIComponent(specialty.trim()) : "null";

    const response = await fetch(`${DOCTOR_API}/filter/${filterName}/${filterTime}/${filterSpecialty}`);
    if (!response.ok) {
      throw new Error(`Filter request failed: ${response.status}`);
    }
    const data = await response.json();
    return data.doctors || data || [];
  } catch (error) {
    console.error("Error filtering doctors:", error);
    alert("Unable to filter doctors at this time.");
    return [];
  }
}
