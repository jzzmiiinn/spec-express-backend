let users = [];
let idCounter = 1;

// GET /users
export const getUsers = (req, res) => {
  res.json(users);
};

// GET /users/:id
export const getUserById = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// POST /users
export const createUser = (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ message: "Name required" });
  }

  const newUser = {
    id: idCounter++,
    name: req.body.name
  };

  users.push(newUser);
  res.status(201).json(newUser);
};

// PUT /users/:id
export const updateUser = (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  if (!req.body.name)
    return res.status(400).json({ message: "Name required" });

  user.name = req.body.name;
  res.json(user);
};

// DELETE /users/:id
export const deleteUser = (req, res) => {
  const index = users.findIndex(u => u.id === Number(req.params.id));
  if (index === -1)
    return res.status(404).json({ message: "User not found" });

  users.splice(index, 1);
  res.json({ message: "User deleted" });
};