const btn = document.querySelector("#btn");
const email = document.querySelector("#email");
const password = document.querySelector("#password");

// persistence
// localstorage
const token = localStorage.getItem("token");
if (token) {
  window.location.href = "dashboard.html";
}

btn.addEventListener("click", async (e) => {
  e.preventDefault();

  const userDetails = {
    email: email.value,
    password: password.value,
  };
  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    });
    const data = await response.json();
    if (!response.ok) {
      alert(data.msg);
      return;
    }

    localStorage.setItem("token", data.token);
    alert("Login Successful");
    window.location.href = "dashboard.html";
  } catch (error) {
    console.log(error);
  }
});
