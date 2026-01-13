import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory users storage
let users = [
  { id: 1, email: 'demo@example.com', password: '123456', name: 'Demo User' }
];

// Register endpoint
app.post('/api/register', (req, res) => {
  const { email, password, name } = req.body;

  // Validation
  if (!email || !password || !name) {
    return res.status(400).json({ error: 'Vui lòng nhập đầy đủ thông tin' });
  }

  // Check if email exists
  const userExists = users.find(u => u.email === email);
  if (userExists) {
    return res.status(400).json({ error: 'Email đã tồn tại' });
  }

  // Create new user
  const newUser = {
    id: users.length + 1,
    email,
    password,
    name
  };

  users.push(newUser);

  return res.status(201).json({
    message: 'Đăng ký thành công',
    user: { id: newUser.id, email: newUser.email, name: newUser.name }
  });
});

// Login endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({ error: 'Vui lòng nhập email và mật khẩu' });
  }

  // Find user
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
  }

  return res.json({
    message: 'Đăng nhập thành công',
    user: { id: user.id, email: user.email, name: user.name }
  });
});

// Get current user
app.get('/api/user/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ error: 'Người dùng không tồn tại' });
  }

  return res.json({
    user: { id: user.id, email: user.email, name: user.name }
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server chạy tại http://localhost:${PORT}`);
});
