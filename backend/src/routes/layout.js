const express = require("express");

const router = express.Router();

/** Mirrors `src/constants/layout.tsx` MenuItems for SSR / CMS-style consumption. */
router.get("/menu", (_req, res) => {
  res.json({
    ok: true,
    data: [
      {
        icon: "home",
        label: "Home",
        href: ["/home", "/"],
      },
      {
        icon: "swap",
        label: "Swap",
        href: ["/swap"],
      },
      {
        icon: "ufc",
        label: "UFC",
        href: ["/ufc"],
      },
    ],
  });
});

module.exports = router;
