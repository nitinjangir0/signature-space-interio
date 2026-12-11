const Hero = require("../models/Hero");

// GET HERO
const getHero = async (req, res) => {
  try {
    const hero = await Hero.findOne({ active: true })
      .sort({ createdAt: -1 });

    if (!hero) {
      return res.status(404).json({
        message: "Hero data not found",
      });
    }

    res.status(200).json(hero);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get hero",
      error: error.message,
    });
  }
};

// CREATE HERO
const createHero = async (req, res) => {
  try {
    const hero = await Hero.create(req.body);

    res.status(201).json({
      message: "Hero created successfully",
      hero,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create hero",
      error: error.message,
    });
  }
};

// UPDATE HERO
const updateHero = async (req, res) => {
  try {
    const hero = await Hero.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!hero) {
      return res.status(404).json({
        message: "Hero not found",
      });
    }

    res.status(200).json({
      message: "Hero updated successfully",
      hero,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update hero",
      error: error.message,
    });
  }
};

module.exports = {
  getHero,
  createHero,
  updateHero,
};