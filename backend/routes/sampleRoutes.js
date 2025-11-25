const express = require("express");
const router = express.Router();
const sampleData = require("../models/sampleSchema.js");

router.post("/", async (req, res) => {
    try {
        const dto = await sampleData.create(req.body);
        res.json(dto);
    } catch (err) {
        res.status(400).json(err);
    }
});

router.get("/", async (req, res) => {
    const dto = await sampleData.find();
    res.json(dto);
});

module.exports = router;