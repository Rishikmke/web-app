// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "login.html";
});

// Load Users
async function loadUsers() {
  try {
    const res = await fetch("http://127.0.0.1:5000/users");
    const users = await res.json();
    const tbody = document.querySelector("#usersTable tbody");
    tbody.innerHTML = "";

    users.forEach(u => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    alert("⚠ Failed to load users");
  }
}

// Load Patients
async function loadPatients() {
  try {
    const res = await fetch("http://127.0.0.1:5000/patients");
    const patients = await res.json();
    const tbody = document.querySelector("#patientsTable tbody");
    tbody.innerHTML = "";

    patients.forEach(p => {
      const row = document.createElement("tr");
      row.innerHTML = `
        
        <td>${p.name}</td>
        <td>${p.dob}</td>
        <td>${p.gender}</td>
        <td>${p.aadhar}</td>
        <td>${p.admitDate}</td>
        <td>${p.reason}</td>
        <td>${p.treatment}</td>
        <td>${p.room}</td>
        <td>${p.emergency}</td>
      `;
      tbody.appendChild(row);
    });
  } catch (err) {
    console.error(err);
    alert("⚠ Failed to load patients");
  }
}

// Load both on page start
window.addEventListener("DOMContentLoaded", () => {
  loadUsers();
  loadPatients();
});
