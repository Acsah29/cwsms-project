import express from "express";
import mysql from "mysql2";
import cors from "cors";
import session from "express-session";

const app = express();

// ================== MIDDLEWARE ==================
app.use(cors());
app.use(express.json());

app.use(session({
  secret: "cwsms-secret",
  resave: false,
  saveUninitialized: true
}));

// ================== DATABASE ==================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "CWSMS"
});

db.connect((err) => {
  if (err) console.log(err);
  else console.log("Connected to MySQL ✅");
});

// ================== AUTH MIDDLEWARE ==================
const isAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    return res.status(401).json("Please login first");
  }
  next();
};

// ================== LOGIN ==================
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    req.session.user = { username };
    res.json("Login successful");
  } else {
    res.status(401).json("Invalid credentials");
  }
});

// ================== LOGOUT ==================
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.json("Logged out");
});

// ================== CHECK SESSION ==================
app.get("/check", (req, res) => {
  if (req.session.user) {
    res.json(req.session.user);
  } else {
    res.status(401).json("Not logged in");
  }
});

// ================== CAR ==================
app.post("/cars", isAuthenticated, (req, res) => {
  const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;

  const sql = "INSERT INTO Car VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [PlateNumber, CarType, CarSize, DriverName, PhoneNumber], (err) => {
    if (err) return res.json(err);
    res.json("Car added successfully");
  });
});

// ================== SERVICE ==================

// GET
app.get("/service", isAuthenticated, (req, res) => {
  const sql = `
    SELECT sp.RecordNumber, c.PlateNumber, p.PackageName
    FROM ServicePackage sp
    JOIN Car c ON sp.PlateNumber = c.PlateNumber
    JOIN Package p ON sp.PackageNumber = p.PackageNumber
  `;

  db.query(sql, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

// POST
app.post("/service", isAuthenticated, (req, res) => {
  const { PlateNumber, PackageNumber, ServiceDate } = req.body;

  const sql = "INSERT INTO ServicePackage (PlateNumber, PackageNumber, ServiceDate) VALUES (?, ?, ?)";
  db.query(sql, [PlateNumber, PackageNumber, ServiceDate], (err) => {
    if (err) return res.json(err);
    res.json("Service added");
  });
});

// DELETE
app.delete("/service/:id", isAuthenticated, (req, res) => {
  db.query("DELETE FROM ServicePackage WHERE RecordNumber=?", [req.params.id], (err) => {
    if (err) return res.json(err);
    res.json("Service deleted");
  });
});

// ================== PAYMENT ==================
app.post("/payment", isAuthenticated, (req, res) => {
  const { RecordNumber, AmountPaid, PaymentDate } = req.body;

  const sql = "INSERT INTO Payment (RecordNumber, AmountPaid, PaymentDate) VALUES (?, ?, ?)";
  db.query(sql, [RecordNumber, AmountPaid, PaymentDate], (err) => {
    if (err) return res.json(err);
    res.json("Payment added");
  });
});

// ================== REPORT ==================
app.get("/report", isAuthenticated, (req, res) => {
  const sql = `
    SELECT c.PlateNumber, p.PackageName, p.PackageDescription,
           pay.AmountPaid, pay.PaymentDate
    FROM Payment pay
    JOIN ServicePackage sp ON pay.RecordNumber = sp.RecordNumber
    JOIN Car c ON sp.PlateNumber = c.PlateNumber
    JOIN Package p ON sp.PackageNumber = p.PackageNumber
  `;

  db.query(sql, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

// ================== SERVER ==================
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});