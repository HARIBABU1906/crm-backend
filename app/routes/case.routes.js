const router = require("express").Router();
const { createCase, getCases, getCaseById, updateCase, deleteCase } = require("../controllers/caseController");
const authMiddleware = require("../middleware/authMiddleware");

// Apply auth middleware
router.use(authMiddleware);

router.post("/", createCase);
router.get("/", getCases);
router.get("/:id", getCaseById);
router.patch("/:id", updateCase);
router.delete("/:id", deleteCase);

module.exports = router;
