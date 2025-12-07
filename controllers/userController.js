const User = require("../models/User");

// GET /users
exports.getAll = (req, res) => {
  const users = User.getAll();
  res.send("Users: " + JSON.stringify(users));
};

// GET /users/:userId
exports.getById = (req, res) => {
  const id = Number(req.params.userId);
  const user = User.getById(id);

  if (!user) {
    return res.status(404).send("User not found");
  }

  res.send("User: " + JSON.stringify(user));
};

// POST /users
exports.create = (req, res) => {
  const user = User.create(req.body);
  res.status(201).send("User created: " + JSON.stringify(user));
};

// PUT /users/:userId
exports.update = (req, res) => {
  const id = Number(req.params.userId);
  const updated = User.update(id, req.body);

  if (!updated) {
    return res.status(404).send("User not found");
  }

  res.send("User updated: " + JSON.stringify(updated));
};

// DELETE /users/:userId
exports.remove = (req, res) => {
  const id = Number(req.params.userId);
  const success = User.remove(id);

  if (!success) {
    return res.status(404).send("User not found");
  }

  res.send("User deleted");
};
