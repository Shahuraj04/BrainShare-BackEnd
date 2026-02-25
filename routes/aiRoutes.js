const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// AI Writing Assistant: Improve with AI
router.post('/improve', authMiddleware, async (req, res) => {
    try {
        const { content, type } = req.body; // type: 'rewrite', 'grammar', 'concise', 'title'

        // Simulating AI delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        let improvedContent = content;

        if (type === 'rewrite') {
            improvedContent = `AI REWRITTEN: ${content} (Enhanced for clarity and flow)`;
        } else if (type === 'grammar') {
            improvedContent = content.replace(/ its /g, " it's ").replace(/ then /g, " than "); // very simple mock
            improvedContent = `AI FIXED GRAMMAR: ${improvedContent}`;
        } else if (type === 'concise') {
            improvedContent = `AI CONCISE: ${content.substring(0, content.length / 2)}... (Optimized for brevity)`;
        } else if (type === 'title') {
            improvedContent = `AI SUGGESTED TITLE: Mastering ${content.split(' ').slice(0, 3).join(' ')}`;
        }

        res.json({ improvedContent });
    } catch (err) {
        res.status(500).json({ message: 'AI processing failed' });
    }
});

// AI Summary Generator
router.post('/summarize', authMiddleware, async (req, res) => {
    try {
        const { content } = req.body;
        await new Promise(resolve => setTimeout(resolve, 1000));

        const summary = content.split('.').slice(0, 2).join('.') + '. (AI Generated Summary)';
        res.json({ summary });
    } catch (err) {
        res.status(500).json({ message: 'AI summarization failed' });
    }
});

// AI Tag Suggestions
router.post('/suggest-tags', authMiddleware, async (req, res) => {
    try {
        const { content } = req.body;
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock tag extraction
        const possibleTags = ['Tech', 'AI', 'Backend', 'Frontend', 'DevOps', 'JavaScript', 'Database'];
        const suggestedTags = possibleTags.filter(() => Math.random() > 0.6);

        res.json({ tags: suggestedTags.length > 0 ? suggestedTags : ['General'] });
    } catch (err) {
        res.status(500).json({ message: 'AI tag suggestion failed' });
    }
});

module.exports = router;
