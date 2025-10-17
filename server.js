const express = require('express');
const app = express();
const PORT = 3000;

// --- Middleware to check working hours ---
const checkWorkingHours = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0=Sunday, 1=Monday, ... 6=Saturday
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Continue to the route
  } else {
    res.send('<h1>Sorry, the website is only available during working hours (Mon-Fri, 9–17).</h1>');
  }
};

// --- Middleware usage ---
//app.use(checkWorkingHours);

// --- Set EJS as the template engine ---
app.set('view engine', 'ejs');

// --- Serve static files (CSS, images, etc.) ---
app.use(express.static('public'));

// --- Routes ---
app.get('/', (req, res) => {
  res.render('home');
});

app.get('/services', (req, res) => {
  res.render('services');
});

app.get('/contact', (req, res) => {
  res.render('contact');
});

// --- Start the server ---
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
