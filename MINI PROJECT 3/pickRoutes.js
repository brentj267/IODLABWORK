const express = require("express");
const router = express.Router();

const {
  createPick,
  getPicks,
  getPickById,
  updatePick,
  deletePick,
  fetchExternalPicks,
} = require("../controllers/pickController");

router.post("/fetch", fetchExternalPicks);

router.route("/")
  .get(getPicks)
  .post(createPick);

router.route("/:id")
  .get(getPickById)
  .put(updatePick)
  .delete(deletePick);

module.exports = router;