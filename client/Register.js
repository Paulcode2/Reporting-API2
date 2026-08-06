const username = document.querySelector("#username");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const registerBtn = document.querySelector("#btn");

// email
// username
// password
registerBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  const userDetails = {
    username: username.value,
    email: email.value,
    password: password.value,
  };

  try {
    const response = await fetch(`${BASE_URL}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userDetails),
    });
    // post
    const data = await response.json();
    if (!response.ok) {
      alert(data.msg);
      return;
    }
    alert("Registration Successful");
  } catch (error) {
    alert(error.message);
  }
});
