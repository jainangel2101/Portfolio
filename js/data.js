/* ==========================================================
   All of Angel's content lives here. Edit this file to update
   the site: no build step, just save and refresh.
   NOTE: dates and some details are placeholders until the
   real data is added.
   ========================================================== */
window.SITE = {
  email: "", // e.g. "angel@example.com": the letter opens a pre-filled email to this address
  socials: [
    { label: "GitHub", url: "https://github.com/jainangel2101" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/angel-jain-646019383/" },
    { label: "Instagram", url: "" },
  ],
  timeZone: "Asia/Kolkata",

  roles: ["AI & ML Student", "Creative Thinker", "Researcher", "Hackathon Kid", "Storyteller"],
  marquee: ["AI & ML", "Creative thinking", "Research", "Hackathons", "Storytelling", "Marketing", "Public speaking"],

  /* ---------- scrapbook tabs (one per world) ---------- */
  tabs: [
    {
      slug: "ai-lab",
      name: "The AI Lab",
      label: "AI Lab",
      color: "#4b2c3d",
      paper: "#f6eef0",
      accent: "#c9787f",
      peek: "assets/pxl.webp",
      note: "where things learn",
      intro: "Models, data and the occasional 2 a.m. bug. This is where I build things that learn, from forecasting EV demand to catching edited images.",
      items: [
        {
          kicker: "Research · Experiential Learning Project",
          title: "EV2Grid",
          tagline: "Advancing sustainable energy through smart power exchange.",
          body: "An AI-driven EV-to-Grid framework for India's charging network. LSTM models forecast charging demand, a DQN agent sets dynamic prices, and TOPSIS picks where new stations should go, using real-time grid, traffic and weather data.",
          stats: [["42→68%", "charger utilisation"], ["+66%", "operator revenue"], ["2.1 yrs", "ROI, 100 stations"]],
          tags: ["LSTM", "Deep Q-Network", "TOPSIS", "Python"],
          image: "assets/elp.webp",
          frame: "polaroid",
          caption: "poster day at Woxsen ✦",
        },
        {
          kicker: "AI · Image forensics",
          title: "[PXL]",
          tagline: "Because pixels shouldn't lie.",
          body: "AI-assisted image forensics software that inspects a photo for signs of manipulation, helping people tell what's real from what's been edited or generated.",
          stats: [["Real", "or edited?"], ["AI", "assisted checks"]],
          tags: ["Computer vision", "Deep learning", "Forensics"],
          image: "assets/pxl.webp",
          frame: "laptop",
          caption: "real or not? ask [PXL]",
        },
      ],
    },
    {
      slug: "hackathons",
      name: "Hackathon Hall",
      label: "Hackathons",
      color: "#1f4a52",
      paper: "#eef4f2",
      accent: "#3f8f86",
      peek: "assets/udhgam.webp",
      note: "24 hrs, no sleep",
      intro: "Twenty-four hours, one team, one idea and far too much coffee. Hackathons taught me to ship fast and pitch even faster.",
      items: [
        {
          kicker: "24-hour hackathon · Woxsen University",
          title: "Udhgam",
          tagline: "One sleepless night. One working demo.",
          body: "Took part in Woxsen's in-house 24-hour hackathon: brainstorming, building and pitching with my team against the clock.",
          stats: [["24", "hours"], ["1", "team"], ["∞", "ideas"]],
          tags: ["Teamwork", "Rapid prototyping", "Pitching"],
          image: "assets/udhgam.webp",
          frame: "polaroid",
          caption: "the team, mid-build ♡",
        },
        {
          kicker: "The playbook",
          title: "How I hack",
          tagline: "What 24 hours teaches you.",
          type: "steps",
          steps: [
            ["Hour 00", "Fall in love with the problem, not the first idea."],
            ["Hour 02", "Cut the scope in half. Then cut it again."],
            ["Hour 12", "Make one thing work end to end."],
            ["Hour 22", "Stop building. Start telling the story."],
            ["Hour 24", "Demo with a smile, whatever happens."],
          ],
        },
      ],
    },
    {
      slug: "the-stage",
      name: "The Stage",
      label: "The Stage",
      color: "#a3505c",
      paper: "#fbefed",
      accent: "#a3505c",
      peek: "assets/about.webp",
      note: "mic check ✦",
      intro: "Building it is half the job. The other half is standing up and making people care. This chapter is about presenting, explaining and being seen.",
      items: [
        {
          kicker: "Poster presentation",
          title: "Research on the wall",
          tagline: "Explaining EV2Grid to anyone who'd listen.",
          body: "Presented our EV-to-Grid research at Woxsen's School of Technology, turning LSTM forecasts and pricing models into a story people could follow in two minutes.",
          stats: [],
          tags: ["Research", "Public speaking", "Storytelling"],
          image: "assets/elp.webp",
          frame: "polaroid",
          caption: "proud poster moment",
        },
        {
          kicker: "On stage",
          title: "A moment in the spotlight",
          tagline: "Caught on film, golden hour and all.",
          body: "Called up on stage at Woxsen University. The full story is on its way; the smile says enough for now.",
          stats: [],
          tags: ["Recognition", "Woxsen University"],
          image: "assets/about.webp",
          frame: "polaroid",
          caption: "a good day ✦",
        },
      ],
    },
    {
      slug: "marketing",
      name: "Marketing Studio",
      label: "Marketing",
      color: "#b9822f",
      paper: "#fbf3e4",
      accent: "#b9822f",
      peek: "",
      note: "coming soon!",
      intro: "Where tech meets the people it's for. Campaigns, content and brand stories are being glued into these pages right now.",
      items: [{ type: "soon" }],
    },
  ],

  /* ---------- journey (departures board) ---------- */
  journey: [
    { code: "WOX", when: "JUL 2025", board: "WOXSEN UNI", title: "B.Tech CSE (AI & ML)", where: "Woxsen University, Hyderabad", body: "Day one of computer science with a specialisation in AI & ML. Picked the field where maths meets imagination." },
    { code: "HCK", when: "SEM 02", board: "HACKATHON", title: "Udhgam, 24-hour hackathon", where: "Woxsen in-house hackathon", body: "A crash course in shipping: one team, one idea, one sleepless night and a demo at the end." },
    { code: "EV2", when: "SEM 02", board: "EV2GRID", title: "EV2Grid research", where: "Experiential Learning Project", body: "An AI framework for smarter EV charging: LSTM forecasting, DQN pricing and TOPSIS site selection. Presented as a research poster." },
    { code: "PXL", when: "SEM 03", board: "[PXL]", title: "Building [PXL]", where: "AI image forensics", body: "Turned a simple question, “is this image real?”, into software that tries to answer it." },
    { code: "NOW", when: "NOW", board: "2ND YEAR", title: "Second year, and boarding", where: "Internships · collabs · big ideas", body: "Looking for teams where AI needs a voice: product, research and marketing. Maybe yours?" },
  ],
};
