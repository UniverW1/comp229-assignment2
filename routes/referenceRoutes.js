const express = require("express");
const router = express.Router();
const controller = require("../controllers/projectController");
const auth = require("../middleware/auth");

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", auth, controller.add);
router.put("/:id", auth, controller.update);
router.delete("/:id", auth, controller.remove);

module.exports = router;