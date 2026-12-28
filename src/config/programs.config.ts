import { linksConfig } from "@/config/links.config";
import type { ProgramPage } from "@/lib/types";

export const programsConfig: ProgramPage[] = [
  {
    slug: "junior-academy",
    title: "Junior Academy",
    ageBand: "U8 to U12",
    summary:
      "Competitive development for younger players who are ready for structured training, league matches, and a year-round pathway.",
    heroImage: "/images/junior-academy-2026-action.jpg",
    intro:
      "The Junior Academy helps younger players build confidence, habits, and technical quality in a competitive environment.",
    forPlayers: [
      "Players moving from recreation into a more structured training environment.",
      "Families looking for clear coaching standards and a year-round development path.",
      "Younger athletes who are ready for more touches, more teaching, and balanced competition.",
    ],
    highlights: [
      "United Development League and other SCYSA competition built around age-appropriate matchups.",
      "Two to three weekly sessions led by licensed, background-checked coaches.",
      "Weekly technical work with Coerver Carolinas to reinforce ball mastery and decision-making.",
    ],
    developmentPoints: [
      "10 to 20 games per season with mostly local travel and selective regional events.",
      "Clear emphasis on individual skill-building, tactical understanding, and composure on the ball.",
      "Twice-yearly evaluations in May and December or January, offered free of charge.",
    ],
    scheduleDetails: [
      "Most travel stays within the Columbia metro area and nearby regions.",
      "Families receive club communication about placements, schedules, and team expectations.",
      "If a roster spot is not available, the club will help families find another option.",
    ],
    howToStart: [
      "Contact the club to share your player's age, experience, and program interest.",
      "Club staff will follow up with placement options and next steps.",
      "Complete team registration in PlayMetrics once a roster fit is confirmed.",
    ],
    seasonLabel: "2026-2027",
    ageBreakdown: [
      { label: "U8", birthYears: "Aug 2018 to Jul 2019" },
      { label: "U9", birthYears: "Aug 2017 to Jul 2018" },
      { label: "U10", birthYears: "Aug 2016 to Jul 2017" },
      { label: "U11", birthYears: "Aug 2015 to Jul 2016" },
      { label: "U12", birthYears: "Aug 2014 to Jul 2015" },
    ],
    feeRows: [
      {
        format: "7v7",
        ageGroups: "U8-U10",
        fee: "$950",
        seasons: "Fall/Spring",
      },
      {
        format: "9v9",
        ageGroups: "U11-U12",
        fee: "$950",
        seasons: "Fall/Spring",
      },
    ],
    feeNotes: [
      "Professional coaching and league registration are included.",
      "Uniform cost is separate.",
      "Tournaments are separate and depend on team decisions.",
    ],
    faq: [
      {
        question: "Do players need to attend evaluations before joining?",
        answer:
          "Evaluations are the clearest entry point for new players. They help coaches place each player in the right environment and do not require any commitment.",
      },
      {
        question: "How often does the team train?",
        answer:
          "Most academy teams train two to three times each week, with an added technical session cadence built into the season.",
      },
      {
        question: "Is Junior Academy a good fit for first-time competitive players?",
        answer:
          "Yes. The Academy is a good fit for players moving from recreation into a more structured competitive environment.",
      },
    ],
    primaryCtaLabel: "Contact the Club",
    primaryCtaHref: linksConfig.contact,
    secondaryCtaLabel: "Log In",
    secondaryCtaHref: linksConfig.login,
  },
  {
    slug: "select",
    title: "Select",
    ageBand: "U13 to U19",
    summary:
      "Higher-level team play for athletes pursuing stronger competition, promotion-based league placement, and a long-view development path.",
    heroImage: "/images/select-2026-match-action.jpg",
    intro:
      "Blythewood Select is for players ready for a more competitive team environment with stronger training and league play.",
    forPlayers: [
      "U13 to U19 players who want a more demanding team environment and stronger weekly competition.",
      "Families comfortable with a higher training standard and a more serious match rhythm.",
      "Athletes pursuing long-term development inside SCYSA league play.",
    ],
    highlights: [
      "Competitive programming for U13 to U19 players with multiple divisions that keep matches balanced.",
      "U13 and U14 teams can play in both fall and spring seasons depending on roster interest.",
      "U15 and older teams focus primarily on the fall season as most players move into high school soccer each spring.",
    ],
    developmentPoints: [
      "SCYSA league play with promotion and relegation to keep competition aligned with performance.",
      "Regional schedules that give players strong matchdays without excessive weekly travel.",
      "Clear expectation-setting for attendance, communication, and club-versus-school commitments.",
    ],
    scheduleDetails: [
      "Families can communicate spring school-soccer plans early so coaches can build rosters responsibly.",
      "Training sessions prioritize technical sharpness, speed of play, and tactical discipline.",
      "Select teams are built for players who want consistent competition and a higher training standard.",
    ],
    howToStart: [
      "Contact the club to discuss your player's age group, experience, and team interest.",
      "Club staff will follow up about roster availability and the right team environment.",
      "Move into PlayMetrics registration once the club confirms the right team fit.",
    ],
    seasonLabel: "2026-2027",
    ageBreakdown: [
      { label: "U13", birthYears: "Aug 2013 to Jul 2014" },
      { label: "U14", birthYears: "Aug 2012 to Jul 2013" },
      { label: "U15", birthYears: "Aug 2011 to Jul 2012" },
      { label: "U16", birthYears: "Aug 2010 to Jul 2011" },
      { label: "U17", birthYears: "Aug 2009 to Jul 2010" },
      { label: "U18", birthYears: "Aug 2008 to Jul 2009" },
    ],
    feeRows: [
      {
        format: "11v11",
        ageGroups: "U13-U14",
        fee: "$950",
        seasons: "Fall/Spring",
      },
      {
        format: "11v11",
        ageGroups: "U13-U14",
        fee: "$650",
        seasons: "Fall Only",
      },
      {
        format: "11v11",
        ageGroups: "U15-U19",
        fee: "$650",
        seasons: "Fall Only",
      },
    ],
    feeNotes: [
      "Professional coaching and league registration are included.",
      "Uniform cost is separate.",
      "Tournaments are separate and depend on team decisions.",
    ],
    faq: [
      {
        question: "Can U13 and U14 players balance school and club soccer?",
        answer:
          "Yes. Those age groups have more flexibility, and the club asks families to communicate their plans early so team planning stays clear.",
      },
      {
        question: "What does league placement look like?",
        answer:
          "Teams compete in SCYSA structures that use promotion and relegation, helping the club find the right level as teams grow.",
      },
      {
        question: "How do I get started?",
        answer:
          "Use the Select registration path or come through the club evaluation process so coaches can assess fit and roster availability.",
      },
    ],
    primaryCtaLabel: "Contact the Club",
    primaryCtaHref: linksConfig.contact,
    secondaryCtaLabel: "Log In",
    secondaryCtaHref: linksConfig.login,
  },
  {
    slug: "recreational",
    title: "Recreational Soccer",
    ageBand: "MLS GO",
    summary:
      "Spring 2027 co-ed MLS GO recreational soccer with weekday practices and Friday night games at Richland County Wellness Center.",
    heroImage: "/images/recreation-family.png",
    intro: "Join Blythewood Soccer Club for a spring of co-ed MLS GO soccer at Richland County Wellness Center.",
    forPlayers: [
      "First-time players who want a positive introduction to the game.",
      "Returning players looking to build skills in a recreational league.",
    ],
    highlights: [
      "Co-ed teams for new and returning players.",
      "Practices and games at one location.",
    ],
    developmentPoints: [
      "One-hour practices between 5 and 7 PM, Tuesday through Thursday.",
      "Friday games at 6 PM give players a chance to use their skills.",
    ],
    scheduleDetails: [
      "Registration runs January 7 through March 1, 2027.",
      "The first practice is March 9. The last game is May 7.",
      "Richland County Wellness Center, 306 Flora Drive, Columbia, SC 29223.",
    ],
    howToStart: [
      "Follow the registration link and sign in to PlayMetrics for Spring 2027 MLS GO.",
      "Watch for your team assignment and practice time in PlayMetrics.",
    ],
    seasonLabel: "Spring 2027",
    faq: [
      {
        question: "When can families register?",
        answer: "Registration opens January 7 and closes March 1, 2027. See PlayMetrics for fees.",
      },
      {
        question: "Where are practices and games?",
        answer: "Richland County Wellness Center, 306 Flora Drive, Columbia, SC 29223.",
      },
    ],
    primaryCtaLabel: "Register For MLS GO",
    primaryCtaHref: linksConfig.recreationalRegistration,
    secondaryCtaLabel: "View Spring Flyer",
    secondaryCtaHref: "/downloads/mls-go-spring-2027.png",
  },
];

export function getProgramBySlug(slug: string) {
  return programsConfig.find((program) => program.slug === slug);
}
