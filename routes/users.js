const express = require("express");
const router = express.Router();

const PUBLIC_DOMAINS = [
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "live.com"
];

router.post("/", (req, res) => {
  const users = req.body;

  if (!Array.isArray(users)) {
    return res.status(400).json({ message: "Expected array of users" });
  }

  const result = users.map(user => {
    const domain = user.email.split("@")[1]?.toLowerCase();
    const emailType = PUBLIC_DOMAINS.includes(domain)
      ? "PUBLIC"
      : "OFFICIAL";

    return {
      ...user,
      emailType
    };
  });

  res.json(result);
});

module.exports = router;
