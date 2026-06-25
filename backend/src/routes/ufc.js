const express = require("express");
const ufcMatches = require("../data/ufcMatches");

const router = express.Router();

router.get("/matches", (_req, res) => {
  res.json({ ok: true, data: ufcMatches });
});

router.get("/matches/:matchEventId", (req, res) => {
  const matchEventId = Number(req.params.matchEventId);
  if (Number.isNaN(matchEventId)) {
    res.status(400).json({ ok: false, message: "Invalid match event id" });
    return;
  }

  const cards = ufcMatches.filter((m) => m.matchId === matchEventId);
  if (!cards.length) {
    res.status(404).json({ ok: false, message: "Match event not found" });
    return;
  }

  res.json({ ok: true, data: cards });
});

router.get("/matches/:matchEventId/cards/:cardId", (req, res) => {
  const matchEventId = Number(req.params.matchEventId);
  const cardId = Number(req.params.cardId);

  if (Number.isNaN(matchEventId) || Number.isNaN(cardId)) {
    res.status(400).json({ ok: false, message: "Invalid id parameters" });
    return;
  }

  const card = ufcMatches.find(
    (m) => m.matchId === matchEventId && m.id === cardId
  );

  if (!card) {
    res.status(404).json({ ok: false, message: "Fight card not found" });
    return;
  }

  res.json({ ok: true, data: card });
});

module.exports = router;
