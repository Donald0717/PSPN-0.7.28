const express = require("express");
const appConfig = require("../constants/appConfig");

const router = express.Router();

router.get("/", (_req, res) => {
  res.json({
    ok: true,
    data: {
      chain: appConfig.chain,
      app: appConfig.app,
      contracts: appConfig.contracts,
      swapTokens: appConfig.swapTokens,
    },
  });
});

router.get("/swap-tokens", (_req, res) => {
  res.json({ ok: true, data: appConfig.swapTokens });
});

module.exports = router;
