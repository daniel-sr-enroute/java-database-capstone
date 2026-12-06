import { getAllAppointments } from "./services/appointmentRecordService.js";
import { createPatientRow } from "./components/patientRows.js";

const tableBody = document.getElementById("patientTableBody");
let selectedDate = new Date().toISOString().split("T")[0];
const token = localStorage.getItem("token");
let patientName = null;

document.addEventListener("DOMContentLoaded", () => {
  if (typeof renderContent === "function") {
    renderContent();
  }

  const searchBar = document.getElementById("searchBar");
  if (searchBar) {
    searchBar.addEventListener("input", (e) => {
      const query = e.target.value.trim();
      patientName = query !== "" ? query : "null";
      loadAppointments();
    });
  }

  const todayButton = document.getElementById("todayButton") || document.getElementById("todayBtn");
  const datePicker = document.getElementById("datePicker") || document.getElementById("dateFilter");

  if (datePicker) {
    datePicker.value = selectedDate;
    datePicker.addEventListener("change", (e) => {
      selectedDate = e.target.value;
      loadAppointments();
    });
  }

  if (todayButton) {
    todayButton.addEventListener("click", () => {
      selectedDate = new Date().toISOString().split("T")[0];
      if (datePicker) {
        datePicker.value = selectedDate;
      }
      loadAppointments();
    });
  }

  loadAppointments();
});

export async function loadAppointments() {
  const tbody = tableBody || document.getElementById("patientTableBody");
  if (!tbody) return;

  try {
    const appointments = await getAllAppointments(selectedDate, patientName || "null", token);
    tbody.innerHTML = "";

    if (!appointments || appointments.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="noPatientRecord">No Appointments found for today</td>
        </tr>`;
      return;
    }

    appointments.forEach((appointment) => {
      const patient = appointment.patient || appointment;
      const row = createPatientRow(patient, appointment.id, appointment.doctor?.id);
      tbody.appendChild(row);
    });
  } catch (error) {
    console.error("Error loading appointments:", error);
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="noPatientRecord">Failed to load appointments. Please try again later.</td>
      </tr>`;
  }
}
