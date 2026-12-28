import { linksConfig } from "@/config/links.config";

export const registrationConfig = {
  windowStart: "2027-01-07",
  windowEnd: "2027-03-01",
  sessionStorageKey: "blythewood-spring-2027-registration-popup-dismissed-v2",
  popup: {
    eyebrow: "MLS GO Recreation",
    title: "Spring 2027 MLS GO registration is open.",
    body:
      "Register for Spring 2027 MLS GO recreational soccer. Practices start March 9 at Richland County Wellness Center. Games are Fridays at 6 PM.",
    details: [
      { label: "Registration", value: "Jan 7 – Mar 1, 2027" },
      { label: "First practice", value: "March 9, 2027" },
      { label: "Location", value: "Richland County Wellness Center" },
    ],
    primaryCtaLabel: "Register For MLS GO",
    primaryCtaHref: linksConfig.recreationalRegistration,
    secondaryCtaLabel: "Learn More",
    secondaryCtaHref: "/programs/recreational/",
  },
} as const;
