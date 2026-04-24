const express = require("express");
const problemaController = require("../controllers/problemaController");

const router = express.Router();

router.post("/", problemaController.criar);
router.get("/", problemaController.listar);
router.get("/:id", problemaController.buscarPorId);
router.put("/:id", problemaController.atualizar);
router.delete("/:id", problemaController.remover);

module.exports = router;
