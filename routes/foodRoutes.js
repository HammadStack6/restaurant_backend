const express = require("express");

const router = express.Router();

const {
    getFoods,
    addFood,
    deleteFood
} = require("../controllers/foodController");

router.get("/", getFoods);

router.post("/", addFood);
router.delete("/:id", deleteFood);


module.exports = router;