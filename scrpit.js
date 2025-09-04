const API_URL = "http://localhost:5000";

if(document.getElementById("loginForm")) {
  document.getElementById("loginForm").addEventListener("submit", async (e)=>{
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.querySelector('input[name="role"]:checked').value;

    const res = await fetch(API_URL + "/login", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({email, password, role})
    });
    const data = await res.json();
    if(data.success){
      if(role==="Nurse") window.location.href="nurse_dashboard.html";
      else window.location.href="doctor_dashboard.html";
    } else alert(data.message);
  });
}

if(document.getElementById("createAccountForm")) {
  document.getElementById("createAccountForm").addEventListener("submit", async (e)=>{
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const role = document.getElementById("role").value;

    const res = await fetch(API_URL + "/users", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({name,email,password,role})
    });
    const data = await res.json();
    alert(data.message);
    window.location.href="login.html";
  });
}

// Doctor dashboard rendering
if(document.getElementById("normalPatients")) {
  async function renderDoctorView(){
    const res = await fetch(API_URL + "/patients");
    const patients = await res.json();
    const normalList = document.getElementById("normalPatients");
    const emergencyList = document.getElementById("emergencyPatients");
    normalList.innerHTML=""; emergencyList.innerHTML="";
    patients.forEach(p=>{
      const li=document.createElement("li");
      li.textContent = `${p.name} (Room: ${p.room}, Treatment: ${p.treatment})`;
      if(p.emergency==="Yes") emergencyList.appendChild(li);
      else normalList.appendChild(li);
    });
  }
  renderDoctorView();
}
