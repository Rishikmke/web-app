document.getElementById("loginForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const roleInput = document.querySelector('input[name="role"]:checked');

  if (!roleInput) {
    alert("Please select role (Doctor or Nurse)!");
    return;
  }
  const role = roleInput.value;

  try {
    const response = await fetch("http://127.0.0.1:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role })
    });

    const data = await response.json();

    if (response.ok) {
      alert("Login successful!");
      if (role === "nurse") window.location.href = "nurse_dashboard.html";
      else window.location.href = "doctor_dashboard.html";
    } else {
      alert(data.error || "Invalid credentials");
    }
  } catch (err) {
    console.error(err);
    alert("Server error. Make sure backend is running.");
  }
});
