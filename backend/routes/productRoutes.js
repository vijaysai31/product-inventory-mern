const express = require("express");

const Product = require("../models/Product");

const router = express.Router();

router.post("/", async (req,res) => {
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch(err) {
        res.status(400).json({error : err.message});
    }
})

router.get("/", async (req,res) => {
    const products = await Product.find();
    res.json(products);
});

router.get("/:id" , async (req,res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product ? [product] : []);
    } catch {
        res.json([]);
    }
})

router.put("/:id", async (req,res) => {
    try {
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new : true}
        );
        res.json(updated);
    } catch {
        res.status(400).json({error : "Invalid ID"});
    }
});

router.delete("/:id", async (req,res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({message: "Deleted Successfully"});
    } catch {
        res.status(400).json({error : "Invalid ID"});
    }
});

module.exports = router;