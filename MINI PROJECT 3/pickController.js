const Pick = require("../models/Pick");

// CREATE
const createPick = async (req, res) => {
  try {
    const newPick = await Pick.create(req.body);
    res.status(201).json(newPick);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ ALL
const getPicks = async (req, res) => {
  try {
    const picks = await Pick.find();
    res.status(200).json(picks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// READ ONE
const getPickById = async (req, res) => {
  try {
    const pick = await Pick.findById(req.params.id);

    if (!pick) {
      return res.status(404).json({ message: "Pick not found" });
    }

    res.status(200).json(pick);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE
const updatePick = async (req, res) => {
  try {
    const updatedPick = await Pick.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedPick) {
      return res.status(404).json({ message: "Pick not found" });
    }

    res.status(200).json(updatedPick);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE
const deletePick = async (req, res) => {
  try {
    const deletedPick = await Pick.findByIdAndDelete(req.params.id);

    if (!deletedPick) {
      return res.status(404).json({ message: "Pick not found" });
    }

    res.status(200).json({ message: "Pick deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// FAKE EXTERNAL API FETCH / SEED DATABASE
const fetchExternalPicks = async (req, res) => {
  try {
    const externalPicks = [
      {
        sport: "MLB",
        matchup: "Angels vs Reds",
        pick: "Over 7.5 Total Runs",
        odds: -110,
        units: 2,
        confidence: 75,
        result: "Pending",
        source: "External API Demo",
      },
      {
        sport: "Tennis",
        matchup: "Alexander Zverev Match",
        pick: "Zverev Moneyline",
        odds: -140,
        units: 1,
        confidence: 70,
        result: "Pending",
        source: "External API Demo",
      },
    ];

    const savedPicks = await Pick.insertMany(externalPicks);

    res.status(201).json({
      message: "External data fetched and inserted into database",
      data: savedPicks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPick,
  getPicks,
  getPickById,
  updatePick,
  deletePick,
  fetchExternalPicks,
};