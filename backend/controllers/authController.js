const db = require("../config/db");

const registerAdmin = (req, res) => {

    const {
        household_name,
        name,
        email,
        username,
        password
    } = req.body;

    const inviteCode =
        Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase();

    db.query(
        "INSERT INTO households (household_name, invite_code) VALUES (?, ?)",
        [household_name, inviteCode],
        (err, householdResult) => {

            if (err) {
                return res.status(500).json(err);
            }

            const householdId = householdResult.insertId;

            db.query(
                `INSERT INTO users
                (household_id,name,email,username,password,role)
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    householdId,
                    name,
                    email,
                    username,
                    password,
                    "admin"
                ],
                (err) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.json({
                        message: "Admin Registered",
                        inviteCode
                    });

                }
            );
        }
    );
};

const joinFamily = (req, res) => {
    console.log("REQ BODY:", req.body);
    console.log("INVITE CODE:", req.body.invite_code);

    const {
        invite_code,
        name,
        email,
        username,
        password
    } = req.body;
const cleanInviteCode = invite_code.trim();
    db.query(
        "SELECT * FROM households WHERE invite_code = ?",
        [cleanInviteCode],
        (err, householdResult) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (householdResult.length === 0) {
                return res.status(404).json({
                    message: "Invalid Invite Code"
                });
            }

            const householdId = householdResult[0].id;

            db.query(
                `INSERT INTO users
                (household_id,name,email,username,password,role)
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    householdId,
                    name,
                    email,
                    username,
                    password,
                    "member"
                ],
                (err) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.json({
                        message: "Joined Family Successfully"
                    });

                }
            );
        }
    );
};
const login = (req, res) => {

    const { username, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE username = ? AND password = ?",
        [username, password],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(401).json({
                    message: "Invalid Username or Password"
                });
            }

            const user = result[0];

            res.json({
                message: "Login Successful",
                user: {
                    id: user.id,
                    name: user.name,
                    role: user.role,
                    household_id: user.household_id
                }
            });

        }
    );
};
//const db = require("../db"); // your mysql connection


module.exports = {
    registerAdmin,
    joinFamily,
    login
};