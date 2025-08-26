const express = require("express");
const { createUser, getUsers, deleteUser, updateUser } = require("../controllers/userController");
const router = express.Router();

router.post("/", createUser);       // POST /api/users
router.get("/", getUsers);          // GET /api/users
router.delete("/:id", deleteUser);  // DELETE /api/users/:id
router.put("/:id", updateUser);     // PUT /api/users/:id

module.exports = router;
