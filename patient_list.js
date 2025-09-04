let patients = [];
let selectedIndex = null;

async function fetchPatients() {
  const res = await fetch("http://127.0.0.1:5000/patients");
  patients = await res.json();
  renderPatients();
}

function renderPatients() {
  const tbody = document.querySelector("#patientList tbody");
  tbody.innerHTML = "";

  patients.forEach((p, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${p.name}</td>
      <td><button class="details-btn">View Details</button></td>
    `;
    tr.querySelector(".details-btn").onclick = () => openPopup(index);
    tbody.appendChild(tr);
  });
}

function openPopup(index) {
  selectedIndex = index;
  const p = patients[index];
  document.getElementById("popupDetails").innerHTML = `
    <p><strong>Name:</strong> ${p.name}</p>
    <p><strong>DOB:</strong> ${p.dob}</p>
    <p><strong>Gender:</strong> ${p.gender}</p>
    <p><strong>Aadhar:</strong> ${p.aadhar}</p>
    <p><strong>Admit Date:</strong> ${p.admitDate}</p>
    <p><strong>Reason:</strong> ${p.reason}</p>
    <p><strong>Treatment:</strong> ${p.treatment}</p>
    <p><strong>Room:</strong> ${p.room}</p>
    <p><strong>Emergency:</strong> ${p.emergency}</p>
  `;
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

async function editPatient() {
  if(selectedIndex === null) return;
  const p = patients[selectedIndex];
  localStorage.setItem("editPatient", JSON.stringify(p));
  window.location.href = "nurse_dashboard.html";
}

async function dischargePatient() {
  if(selectedIndex === null) return;
  if(confirm("Are you sure you want to discharge this patient?")) {
    await fetch(`http://127.0.0.1:5000/patients/${patients[selectedIndex].id}`, {
      method: "DELETE"
    });
    fetchPatients();
    closePopup();
  }
}

document.addEventListener("DOMContentLoaded", fetchPatients);
