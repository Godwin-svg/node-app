const express = require("express");
const path = require("path");


const app = express();
const PORT = 3000;


app.use(express.json());


// Serve built frontend
app.use(express.static(path.join(__dirname, "build")));


app.post("/signup", (req, res) => {
const { name, email, password } = req.body;


if (!name || !email || !password) {
return res.status(400).json({ message: "All fields are required" });
}


console.log("New user signup:", req.body);
res.json({ message: "Signup successful" });
});


app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});