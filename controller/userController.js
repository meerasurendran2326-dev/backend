const mockUsers = [
  { id: 1, name: "Alice Smith", email: "alice@example.com", role: "Developer" },
  { id: 2, name: "Bob Jones", email: "bob@example.com", role: "Designer" },
  {
    id: 3,
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "Product Manager",
  },
];
const getAllUsers = (req, res) => {
  res.status(200).json({
    success: true,
    count: mockUsers.length,
    data: mockUsers,
  });
};
const getUserById = (req, res) => {
  const userId = parseInt(req.params.id);
  const user = mockUsers.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
};
const createUser = (req, res) => {
  const { name, email, role } = req.body;
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required",
    });
  }
  const newUser = {
    id: mockUsers.length + 1,
    name,
    email,
    role: role || "User",
  };
  mockUsers.push(newUser);
  res.status(201).json({
    success: true,
    data: newUser,
  });
};
module.exports = {
  getAllUsers,
  getUserById,
  createUser,
};
