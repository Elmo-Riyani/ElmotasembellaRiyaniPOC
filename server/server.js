// server/server.js

const app = require("./app");

// Use a dynamic port for local use and deployment
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});