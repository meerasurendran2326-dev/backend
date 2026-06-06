const express = require('express');
const app = express();
const PORT = 3000;
const userRoutes = require('./routes/userRoutes');
app.use(express.json());
app.get('/', (req, res) => {
 res.json({
 message: 'Welcome to the Internship API Server'
 });
});
app.use('/api/users', userRoutes);
app.listen(PORT, () => {
 console.log(`Server running at http://localhost:${PORT}`);
});