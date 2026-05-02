const express = require("express");
const router = express.Router();
const Form = require("../models/Form");

// Submit Form
router.post("/submit", async (req, res) => {
  try {
    const newForm = new Form(req.body);
    await newForm.save();

    res.json({
      success: true,
      message: "Form Submitted"
    });
  } catch (error) {
    res.status(500).json({
      success: false
    });
  }
});

// Get All Forms (Admin)
router.get("/all", async (req, res) => {
  const data = await Form.find().sort({
    createdAt: -1
  });

  res.json(data);
});

// Get Single User Data
router.get("/user/:email", async (req, res) => {
  const data = await Form.findOne({
    email: req.params.email
  });

  res.json(data);
});

// Delete
router.delete("/delete/:id", async (req, res) => {
  await Form.findByIdAndDelete(
    req.params.id
  );

  res.json({
    success: true
  });
});

module.exports = router;