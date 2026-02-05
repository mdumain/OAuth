const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// POST /api/game/score - Soumettre un score
router.post('/score', authenticateToken, async (req, res) => {
    try {
        const { score } = req.body;
        const db = req.app.locals.db;
        const { updateHighscore } = require('../models/User');

        if (score === undefined || score === null) {
            return res.status(400).json({ error: 'Score requis' });
        }

        const updatedUser = await updateHighscore(db, req.user._id, score);

        // Si updatedUser est null, cela signifie que le score n'était pas un highscore
        // On renvoie quand même un succès
        res.json({
            message: 'Score traité',
            newHighscore: !!updatedUser,
            highscore: updatedUser ? updatedUser.highscore : undefined
        });
    } catch (error) {
        console.error('Erreur score:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// GET /api/game/leaderboard - Obtenir le classement
router.get('/leaderboard', async (req, res) => {
    try {
        const db = req.app.locals.db;
        const { getLeaderboard } = require('../models/User');

        const leaderboard = await getLeaderboard(db);

        res.json({
            leaderboard
        });
    } catch (error) {
        console.error('Erreur leaderboard:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

module.exports = router;
