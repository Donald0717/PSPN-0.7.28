const express = require("express");

const router = express.Router();

/** Static copy aligned with Dashboard hero text; extend later with real analytics. */
router.get("/summary", (_req, res) => {
  res.json({
    ok: true,
    data: {
      headline:
        "Track your holdings, monitor your earnings, and watch your yield grow in real-time.",
      sections: [
        { key: "dailyYield", title: "Daily Yield", icon: "MonetizationOn" },
        { key: "expectedYield", title: "Expected Yield", icon: "TrendingUp" },
      ],
      api: {
        config: "/api/config",
        health: "/api/health",
        ufcMatches: "/api/ufc/matches",
        rounds: "/api/rounds",
        layoutMenu: "/api/layout/menu",
      },
    },
  });
});

module.exports = router;
