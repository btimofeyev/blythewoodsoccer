import { contactConfig } from "@/config/contact.config";

const recreationalRegistration =
  "https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0xNDE1LTE4MDM2NTExOTV8cEI1ME9DM1MvWXRpcGFIRFE0aE8zdVY2ZkdFV3hiRnZLd0U1ZzNBSEtBRT0=&program_id=138255";

export const linksConfig = {
  contact: contactConfig.formHref,
  login: "https://app.playmetrics.com/login",
  recreationalRegistration,
  clubRegistration: recreationalRegistration,
  academyRegistration:
    "https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0xNDE1LTE3NDcxNDk0NDB8Ykc5dWhLb0JEUVpwd2c4eUR4OEpxNzBqNGw5QkJKTzZLcjhxT1d3cnYyST0=&program_id=57399",
  selectRegistration:
    "https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0xNDE1LTE3NDcxNDk0NDB8Ykc5dWhLb0JEUVpwd2c4eUR4OEpxNzBqNGw5QkJKTzZLcjhxT1d3cnYyST0=&program_id=57399",
  evaluations:
    "https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS0xNDE1LTE3OTgyMDc3MTR8RmN4elBRN2NacmFwa2pNWTBISWNjUEFFN0N2LzJCSUVkaGFzQnVhaXBOMD0=&program_id=128873",
  worldCupFantasyJoin: "https://play.fifa.com/fantasy/join-league/JG3WHC6O",
  worldCupFantasyHome: "https://play.fifa.com/fantasy/",
  worldCupFantasyStrategyGuide:
    "https://www.nytimes.com/athletic/7332295/2026/06/05/world-cup-fantasy-rules-points-strategies/",
} as const;
