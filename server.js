const express = require('express');
const app = express();

app.use(express.json());

// Fake database
let users = [
  { id: 1, email: "test@test.com", password: "123456" }
];

// GET users
app.get('/users', (req, res) => {
  res.json(users);
});

// REGISTER
app.post('/register', (req, res) => {
  const { email, password } = req.body;

  const newUser = {
    id: users.length + 1,
    email,
    password
  };

  users.push(newUser);

  res.json({ id: newUser.id, token: "registered-token" });
});

// LOGIN
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    res.json({ token: "fake-jwt-token-123" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));