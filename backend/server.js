import express from "express";
import db from "./db.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
}); 

pp.post("/cars", (req, res) => {
    const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;

    if (!PlateNumber || !CarType || !CarSize || !DriverName || !PhoneNumber) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const sql = `
    INSERT INTO Car (PlateNumber, CarType, CarSize, DriverName, PhoneNumber)
    VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [PlateNumber, CarType, CarSize, DriverName, PhoneNumber], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database error" });
        }

        res.json({ message: "Car added successfully" });
    });
});

app.post("/service", (req, res) => {
    const { PlateNumber, PackageNumber, ServiceDate } = req.body;

    const sql = "INSERT INTO ServicePackage (PlateNumber, PackageNumber, ServiceDate) VALUES (?, ?, ?)";
    db.query(sql, [PlateNumber, PackageNumber, ServiceDate], (err, result) => {
        if (err) return res.json(err);
        res.json("Service recorded successfully");
    });
});

app.post("/payment", (req, res) => {
    const { RecordNumber, AmountPaid, PaymentDate } = req.body;

    const sql = "INSERT INTO Payment (RecordNumber, AmountPaid, PaymentDate) VALUES (?, ?, ?)";
    db.query(sql, [RecordNumber, AmountPaid, PaymentDate], (err, result) => {
        if (err) return res.json(err);
        res.json("Payment added successfully");
    });
});


app.get("/service", (req, res) => {
    const sql = `
        SELECT sp.RecordNumber, c.PlateNumber, p.PackageName, p.PackageDescription,
               sp.ServiceDate
        FROM ServicePackage sp
        JOIN Car c ON sp.PlateNumber = c.PlateNumber
        JOIN Package p ON sp.PackageNumber = p.PackageNumber
    `;
    db.query(sql, (err, result) => {
        if (err) return res.json(err);
        res.json(result);
    });
});

app.delete("/service/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM ServicePackage WHERE RecordNumber=?";
    db.query(sql, [id], (err, result) => {
        if (err) return res.json(err);
        res.json("Service deleted successfully");
    });
});


app.get("/report", (req, res) => {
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
