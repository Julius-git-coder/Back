// // Required
// const express = require("express");
// // Port number assigning to PORT
// const PORT = 3000;

// // defining server
// const server = express();

// // middleware
// const middlewareChecker = (req, res, next) => {
//   console.log("middleware connected");
//   next(); // important! Pass control to the next middleware or controller
// };

// // controllers
// const home = (req, res) => {
//   res.send("welcome to codetrain");
// };

// const things = (req, res) => {
//   res.send("welcome to things");
// };

// // routes
// server.use(middlewareChecker); 
// server.get("/", home);
// server.get("/thing", things); // middleware applied to /things
// // middleware applied to /product



// // server listener
// server.listen(PORT, () => console.log("server is live on port 3000"));
// Import required modules





const express = require("express");
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// --- ROUTES ---

// 1. GET route - Home
app.get("/", (req, res) => {
  res.json({ message: "Welcome to my Express API " });
});

// 2. GET route with query parameter (/search?name=John)
app.get("/search", (req, res) => {
  const { name } = req.query;
  if (!name) {
    return res.status(400).json({ error: "Name query parameter is required" });
  }
  res.json({ message: `Search results for '${name}'` });
});

// 3. GET route with route parameter (/users/:id)
app.get("/users/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `User details for ID ${id}`, userId: id });
});

// 4. POST route to accept JSON data
app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }
  res.json({ message: "User created successfully", user: { name, email } });
});

// 5. PUT route to update user
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  res.json({
    message: `User with ID ${id} updated successfully`,
    updatedUser: { id, name, email },
  });
});

// 6. DELETE route (extra)
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `User with ID ${id} deleted successfully` });
});

// --- ERROR HANDLING ---

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// --- SERVER LISTEN ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
