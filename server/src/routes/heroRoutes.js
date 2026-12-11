const express = require("express");

const {getHero,createHero,updateHero,} = require("../controllers/heroController");

const router = express.Router();

router.get("/", getHero);
router.post("/", createHero);
router.put("/:id", updateHero);

module.exports = router;