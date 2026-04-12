const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");
const auth = require("../middleware/auth");

router.post("/signup", controller.signup);
router.post("/signin", controller.signin);

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.add);
router.put("/:id", auth, controller.update);
router.delete("/:id", auth, controller.remove);

module.exports = router;