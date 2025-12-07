const express = require("express");
const router = express.Router();

const controller = require("../controllers/articleController");
const auth = require("../middlewares/auth");
const articleAccess = require("../middlewares/articleAccess");

// кастомный логгер
const customLogger = require("../middlewares/customLogger");

// ТЗ: для articles должна быть авторизация и проверка прав

// GET /articles — получить все статьи
router.get(
  "/",
  auth,
  customLogger("User запросил все статьи"),
  controller.getAll
);

// GET /articles/:articleId — получить статью по ID
router.get(
  "/:articleId",
  auth,
  articleAccess,
  customLogger("User запросил статью по ID"),
  controller.getById
);

// POST /articles — создать статью
router.post(
  "/",
  auth,
  customLogger("User создаёт новую статью"),
  controller.create
);

// PUT /articles/:articleId — обновить статью
router.put(
  "/:articleId",
  auth,
  articleAccess,
  customLogger("User обновляет статью"),
  controller.update
);

// DELETE /articles/:articleId — удалить статью
router.delete(
  "/:articleId",
  auth,
  articleAccess,
  customLogger("User удаляет статью"),
  controller.remove
);

module.exports = router;
