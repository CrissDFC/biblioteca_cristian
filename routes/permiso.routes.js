const express = require("express");
const authenticate = require("../middlewares/authenticate");
const authorize = require("../middlewares/authorize");
const permisoController = require("../controllers/permiso.controller");

const router = express.Router();
const admin = [authenticate, authorize("admin")];

router.get("/", ...admin, permisoController.getAll);
router.get("/:id", ...admin, permisoController.getById);
router.post("/", ...admin, permisoController.create);
router.put("/:id", ...admin, permisoController.update);
router.delete("/:id", ...admin, permisoController.delete);

module.exports = router;
