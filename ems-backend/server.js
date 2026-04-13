const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/ems")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const employeeSchema = new mongoose.Schema({
  empId: String,
  name: String,
  email: String,
  phone: String,
  department: String,
  designation: String,
  salary: Number,
  doj: String
});

const Employee = mongoose.model("Employee", employeeSchema);

// GET (Fetch)
app.get("/employees", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});

// POST (Add)
app.post("/employees", async (req, res) => {
  const emp = new Employee(req.body);
  await emp.save();
  res.send("Added");
});

// PUT (Update)
app.put("/employees/:id", async (req, res) => {
  await Employee.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

// DELETE
app.delete("/employees/:id", async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// Server start
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});