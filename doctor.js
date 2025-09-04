async function fetchPatients() {
  const res = await fetch("http://127.0.0.1:5000/patients");
  return await res.json();
}

async function renderDoctorDashboard() {
  const patients = await fetchPatients();
  const emergencyList = document.getElementById("emergencyPatients");
  const normalList = document.getElementById("normalPatients");

  emergencyList.innerHTML = "";
  normalList.innerHTML = "";

  patients.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} (Room: ${p.room}, Treatment: ${p.treatment})`;

    if(p.emergency === "Yes") emergencyList.appendChild(li);
    else normalList.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", renderDoctorDashboard);
