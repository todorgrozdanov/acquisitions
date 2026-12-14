import express from "express";

const router = express.Router();

router.post('/sing-up', (req, res) => {
    res.send('POST /api/auth/sing-up response');
});

router.post('/sing-in', (req, res) => {
    res.send('POST /api/auth/sing-in response');
});

router.post('/sing-out', (req, res) => {
    res.send('POST /api/auth/sing-out response');
});

export default router;