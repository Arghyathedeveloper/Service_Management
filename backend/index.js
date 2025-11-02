import express from "express";
import cors from "cors";
import { v4 as uuidv4 } from "uuid";

const app = express();
app.use(cors());
app.use(express.json());

// 🧠 In-memory data store (replace later with DB if needed)
let users = [];
let bookings = [];

/* ============================================================
   1️⃣  REGISTER NEW CUSTOMER
============================================================ */
app.post("/api/register", (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  if (!firstName || !lastName || !email || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  const exists = users.find((u) => u.email === email);
  if (exists) {
    return res.status(400).json({ error: "User already exists with this email." });
  }

  const userId = "USR" + Math.floor(10000 + Math.random() * 90000);
  const newUser = {
    userId,
    firstName,
    lastName,
    email,
    password,
    role: "user",
    active: true,
  };

  users.push(newUser);
  return res.json({ message: "✅ Customer registered successfully!", userId });
});

/* ============================================================
   2️⃣  LOGIN (ADMIN OR CUSTOMER)
============================================================ */
app.post("/api/login", (req, res) => {
  const { userId, password } = req.body;

  // Admin Login
  if (userId === "admin" && password === "admin123") {
    return res.json({
      userId: "admin",
      userName: "Administrator",
      role: "admin",
    });
  }

  // Customer Login
  const user = users.find((u) => u.userId === userId && u.password === password);
  if (!user) {
    return res.status(401).json({ error: "❌ Invalid credentials." });
  }

  res.json({
    userId: user.userId,
    userName: `${user.firstName} ${user.lastName}`,
    email: user.email,
    role: "user",
  });
});

/* ============================================================
   3️⃣  VIEW ALL CUSTOMERS (ADMIN)
============================================================ */
app.get("/api/customers", (req, res) => {
  const activeUsers = users.filter((u) => u.role === "user" && u.active);
  res.json(activeUsers);
});

/* ============================================================
   4️⃣  VIEW SINGLE CUSTOMER BY ID
============================================================ */
app.get("/api/customers/:id", (req, res) => {
  const user = users.find((u) => u.userId === req.params.id);
  if (!user) {
    return res.status(404).json({ error: "Customer not found." });
  }
  res.json(user);
});

/* ============================================================
   5️⃣  UPDATE CUSTOMER (Admin)
============================================================ */
app.put("/api/customers/:id", (req, res) => {
  const index = users.findIndex((u) => u.userId === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Customer not found." });

  const { firstName, lastName, email, password } = req.body;

  // Prevent ID modification
  users[index] = {
    ...users[index],
    firstName: firstName || users[index].firstName,
    lastName: lastName || users[index].lastName,
    email: email || users[index].email,
    password: password || users[index].password,
  };

  res.json({ message: "✅ Customer updated successfully." });
});

/* ============================================================
   6️⃣  DELETE CUSTOMER (Admin)
============================================================ */
app.delete("/api/customers/:id", (req, res) => {
  const index = users.findIndex((u) => u.userId === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Customer not found." });

  users[index].active = false;
  res.json({ message: "🗑️ Customer deleted (marked inactive)." });
});

/* ============================================================
   7️⃣  SEARCH CUSTOMER BY ID
============================================================ */
app.get("/api/search/:id", (req, res) => {
  const user = users.find((u) => u.userId === req.params.id);
  if (!user) {
    return res.status(404).json({ message: "❌ User not found." });
  }
  res.json({
    message: "✅ User found.",
    data: user,
  });
});

/* ============================================================
   8️⃣  BOOKING LIST (Admin)
============================================================ */
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

/* ============================================================
   9️⃣  ADD A BOOKING (Customer)
============================================================ */
app.post("/api/book", (req, res) => {
  const { userId, userName, serviceId, date, slot, serviceType, status } = req.body;

  if (!userId || !serviceId || !date || !slot) {
    return res.status(400).json({ error: "All booking fields are required." });
  }

  const bookingId = uuidv4();
  const newBooking = {
    bookingId,
    userId,
    userName,
    serviceId,
    date,
    slot,
    serviceType: serviceType || "General Service",
    status: status || "Pending",
  };

  bookings.push(newBooking);
  res.json({ message: "✅ Booking created successfully.", bookingId });
});

/* ============================================================
   🔟  ROOT CHECK ROUTE
============================================================ */
app.get("/", (req, res) => {
  res.send("🚀 Service Management Backend Running Successfully!");
});

/* ============================================================
   🟢  SERVER START
============================================================ */
app.listen(4000, () => console.log("✅ Server running on http://localhost:4000"));
