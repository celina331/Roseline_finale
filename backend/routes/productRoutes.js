const router = require("express").Router();
const c = require("../controllers/productController");
const protect = require("../middleware/authMiddleware");

router.get("/", c.getAll);
router.get("/:id", c.getOne);
router.post("/", protect, c.create);
router.put("/:id", protect, c.update);
router.delete("/:id", protect, c.remove);

module.exports = router;
