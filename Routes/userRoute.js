const express = require("express");
const router = express.Router();

const {
  registerUser,
  getAllUsers
} = require("../Controllers/userController");

router.post("/user-register", registerUser);
router.get("/get", getAllUsers);


module.exports = router;