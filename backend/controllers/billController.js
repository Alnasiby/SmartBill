const db = require("../config/db");

const addBill = (req, res) => {

    const {
        household_id,
        title,
        amount,
        due_date
    } = req.body;

    db.query(
        `INSERT INTO bills
        (household_id, title, amount, due_date)
        VALUES (?, ?, ?, ?)`,
        [
            household_id,
            title,
            amount,
            due_date
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Bill Added Successfully",
                billId: result.insertId
            });

        }
    );

};
const getBills = (req, res) => {

    const householdId = req.params.householdId;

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
};
module.exports = {
    addBill,
    getBills
};