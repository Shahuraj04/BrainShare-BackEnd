const express = require('express');
const { Article, User } = require('../models/index');
const authMiddleware = require('../middleware/authMiddleware');
const { Op } = require('sequelize');
const router = express.Router();

// Get all articles (public)
router.get('/', async (req, res) => {
    try {
        const { search, category } = req.query;
        let where = {};

        if (search) {
            where = {
                [Op.or]: [
                    { title: { [Op.like]: `%${search}%` } },
                    { content: { [Op.like]: `%${search}%` } },
                    { tags: { [Op.like]: `%${search}%` } }
                ]
            };
        }

        if (category && category !== 'All') {
            where.category = category;
        }

        const articles = await Article.findAll({
            where,
            include: [{ model: User, as: 'author', attributes: ['username', 'email'] }],
            order: [['createdAt', 'DESC']]
        });
        res.json(articles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create article
router.post('/', authMiddleware, async (req, res) => {
    try {
        const { title, content, category, tags, summary } = req.body;
        const article = await Article.create({
            title,
            content,
            category,
            tags,
            summary,
            authorId: req.user.id
        });
        res.status(201).json(article);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update article
router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);
        if (!article) return res.status(404).json({ message: 'Article not found' });
        if (article.authorId !== req.user.id) return res.status(403).json({ message: 'Unauthorized' });

        await article.update(req.body);
        res.json(article);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete article
router.delete('/:id', authMiddleware, async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);
        if (!article) return res.status(404).json({ message: 'Article not found' });
        if (article.authorId !== req.user.id) return res.status(403).json({ message: 'Unauthorized' });

        await article.destroy();
        res.json({ message: 'Article deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single article
router.get('/:id', async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id, {
            include: [{ model: User, as: 'author', attributes: ['username', 'email'] }]
        });
        if (!article) return res.status(404).json({ message: 'Article not found' });
        res.json(article);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// User's own articles
router.get('/my/dashboard', authMiddleware, async (req, res) => {
    try {
        const articles = await Article.findAll({
            where: { authorId: req.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.json(articles);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
