const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/:householdId", (req, res) => {
    const { householdId } = req.params;

    db.query(
        "SELECT * FROM bills WHERE household_id = ?",
        [householdId],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json(result);
        }
    );
});

module.exports = router;