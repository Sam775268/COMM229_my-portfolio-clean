// controllers/authController.js
export const users = []; // 簡單做法，實際應該用資料庫

export const signup = (req, res) => {
  const { email, password } = req.body;
  const existingUser = users.find(user => user.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'Email already exists' });
  }
  users.push({ email, password });
  res.status(201).json({ message: 'User created successfully' });
};

export const login = (req, res) => {
  const { email, password } = req.body;
  const user = users.find(user => user.email === email && user.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  res.json({ message: 'Login successful', email: user.email });
};