const express = require("express");
const router = express.Router();

const controller = require("../controllers/userController");
const auth = require("../middlewares/auth");
const validateUser = require("../middlewares/validateUser");

// кастомный логгер
const customLogger = require("../middlewares/customLogger");

// ТЗ: /users требует аутентификацию

// GET /users — получить всех пользователей
router.get(
  "/",
  auth,
  customLogger("User запросил всех пользователей"),
  controller.getAll
);

// GET /users/:userId — получить пользователя по ID
router.get(
  "/:userId",
  auth,
  customLogger("User запросил пользователя по ID"),
  controller.getById
);

// POST /users — создать пользователя
router.post(
  "/",
  auth,
  validateUser,
  customLogger("User создаёт нового пользователя"),
  controller.create
);

// PUT /users/:userId — обновить пользователя
router.put(
  "/:userId",
  auth,
  validateUser,
  customLogger("User обновляет пользователя"),
  controller.update
);

// DELETE /users/:userId — удалить пользователя
router.delete(
  "/:userId",
  auth,
  customLogger("User удаляет пользователя"),
  controller.remove
);

module.exports = router;
