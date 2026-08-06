const title = document.querySelector("#title");
const description = document.querySelector("#description");
const image = document.querySelector("#image");
const btn = document.querySelector("#btn");
const incidentContainer = document.querySelector("#incidentContainer");
// Check if users are authenticated
const token = localStorage.getItem("token");
if (!token) {
  alert("Please Login first");
  window.location.href = "login.html";
}
// create incident
const createIncident = async (e) => {
  e.preventDefault();
  //   title, description, image
  const incidentDetails = {
    title: title.value,
    description: description.value,
    image: image.files[0],
  };
  const formData = new FormData();
  formData.append("title", incidentDetails.title);
  formData.append("description", incidentDetails.description);
  formData.append("image", incidentDetails.image);
  try {
    const response = await fetch(`${BASE_URL}/incidents`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    const data = await response.json();
    if (!response.ok) {
      alert(data.msg);
      return;
    }
    alert("Incident Reported Successfully");
    // incidentForm.reset();
    getIncidents();
  } catch (error) {
    alert("Something went wrong", error.message);
  }
};

// Get all incidents
async function getIncidents() {
  try {
    const response = await fetch(`${BASE_URL}/incidents`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await response.json();
    // return data;
    displayData(data);
  } catch (error) {
    alert("Something went wrong", error.message);
  }
}
// incidents = []
// displaydata
function displayData(incidents) {
  incidentContainer.innerHTML = "";
  incidents.forEach((incident) => {
    const incidentCard = document.createElement("div");
    incidentCard.innerHTML = `
    <h2>${incident.title}</h2>
    <p>${incident.description}</p>
    <img src ="${incident.image}" width="250"/>
    `;
    incidentContainer.appendChild(incidentCard);
  });
}

btn.addEventListener("click", createIncident);

// update incident
// delete incident
// add images to incident

// Logout
// update incident
// delete incident

