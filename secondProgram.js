const express = require('express');
const app = express();
app.use(express.json()); // for parsing JSON body

// 1️⃣ Home route
app.get('/', (req, res) => res.send('Welcome to the Home Page!'));

// 2️⃣ About route
app.get('/about', (req, res) => res.send('This is the About Page.'));

// 3️⃣ Route with parameter
app.get('/user/:id', (req, res) => {
  res.send(User ID: ${req.params.id});
});

// 4️⃣ Route with query parameters
app.get('/search', (req, res) => {
  const { q } = req.query;
  res.send(q ? Search results for: ${q} : 'No search query provided.');
});

// 5️⃣ POST route (contact form)
app.post('/contact', (req, res) => {
  const { name, message } = req.body;
  res.send(Thanks ${name}, we received your message: "${message}");
});

// Start server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));
