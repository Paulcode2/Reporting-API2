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
      headers:{
        
      }
    });
    // post
    const data = await response.json();
  } catch (error) {
    console.log(error);
  }
});
