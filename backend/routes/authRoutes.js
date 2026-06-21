const express = require("express");
const router = express.Router();

const {
    registerAdmin,
    joinFamily,
    login
} = require("../controllers/authController");
router.post("/register-admin", registerAdmin);
router.post("/join-family", joinFamily);
router.post("/login", login);

module.exports = router;