const patientForm = document.getElementById("patientForm");

patientForm.addEventListener("submit", async function(e) {
  e.preventDefault();

  const patient = {
    name: document.getElementById("name").value.trim(),
    dob: document.getElementById("dob").value,
    gender: document.getElementById("gender").value,
    aadhar: document.getElementById("aadhar").value.trim(),
    admitDate: document.getElementById("admitDate").value,
    reason: document.getElementById("reason").value.trim(),
    treatment: document.getElementById("treatment").value.trim(),
    room: document.getElementById("room").value.trim(),
    emergency: document.querySelector('input[name="emergency"]:checked')?.value || "No"
  };

  // Simple validation
  if (!patient.name || !patient.dob || !patient.gender || !patient.aadhar) {
    alert("⚠ Please fill all required fields!");
    return;
  }

  try {
    const response = await fetch("http://127.0.0.1:5000/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patient)
    });

    const data = await response.json();

    if (response.ok) {
      alert("✅ Patient added successfully!");
      patientForm.reset();
    } else {
      alert(data.error || "⚠ Server error. Check backend logs.");
      console.error(data);
    }
  } catch (err) {
    console.error(err);
    alert("⚠ Server not reachable. Make sure backend is running.");
  }
});
