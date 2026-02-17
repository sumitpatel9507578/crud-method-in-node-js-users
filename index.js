const express = require("express");
const app = express();

app.use(express.json());

/* ==============================
    USERS
================================ */
let users = [
  { id: 1, Name: "Sumit Patel", Email: "sumitpatel9507@gmail.com" },
  { id: 2, Name: "Ankit Patel", Email: "ankitpatel9507@gmail.com" },
  { id: 3, Name: "Ajay Patel", Email: "ajaypatel9507@gmail.com" },
];

app.post("/users", (req, res) => {
  const newUser = { id: users.length + 1, ...req.body };
  users.push(newUser);
  res.status(201).json({
    message: "User Created",
    data: newUser,
  });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.put("/users/:id", (req, res) => {
  const user = users.find((u) => u.id == req.params.id);
  if (!user)
    return res.status(404).json({
      message: "User Not Found",
    });

  Object.assign(user, req.body);
  res.json({ message: "User Updated", data: user });
});

app.delete("/users/:id", (req, res) => {
  const index = users.findIndex((u) => u.id == req.params.id);
  if (index === -1)
    return res.status(404).json({
      message: "User Not Found",
    });

  users.splice(index, 1);
  res.json({
    message: "User Deleted",
  });
});
