const form = document.getElementById("signupForm");
const message = document.getElementById("message");


form.addEventListener("submit", async (e) => {
e.preventDefault();


const data = {
name: document.getElementById("name").value,
email: document.getElementById("email").value,
password: document.getElementById("password").value
};


const res = await fetch("/signup", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(data)
});


const result = await res.json();
message.textContent = result.message;
});