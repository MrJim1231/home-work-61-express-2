const Article = require("../models/Article");

// GET /articles
exports.getAll = (req, res) => {
  const articles = Article.getAll();
  res.send("Articles: " + JSON.stringify(articles));
};

// GET /articles/:articleId
exports.getById = (req, res) => {
  const id = Number(req.params.articleId);
  const article = Article.getById(id);

  if (!article) {
    return res.status(404).send("Article not found");
  }

  res.send("Article: " + JSON.stringify(article));
};

// POST /articles
exports.create = (req, res) => {
  const article = Article.create(req.body);
  res.status(201).send("Article created: " + JSON.stringify(article));
};

// PUT /articles/:articleId
exports.update = (req, res) => {
  const id = Number(req.params.articleId);
  const updated = Article.update(id, req.body);

  if (!updated) {
    return res.status(404).send("Article not found");
  }

  res.send("Article updated: " + JSON.stringify(updated));
};

// DELETE /articles/:articleId
exports.remove = (req, res) => {
  const id = Number(req.params.articleId);
  const success = Article.remove(id);

  if (!success) {
    return res.status(404).send("Article not found");
  }

  res.send("Article deleted");
};
