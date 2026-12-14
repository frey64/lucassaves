(function () {
  "use strict";

  const PREFIX = (typeof window !== "undefined" && window.LUCAS_ASSET_PREFIX) ? window.LUCAS_ASSET_PREFIX : "";

  const LUCAS_DATA = {
    brand: {
      name: "LUCAS SAVES!",
      tagline: "Chasing Excellence in Net",
      jersey: "95",
      intro:
        "My name is Lucas and this is my story. I am striving to become the best hockey goalie that I can be. I really enjoy making new friends and playing the sport that I love. Please follow me on my journey at www.LucasSaves.com.",
      logo: PREFIX + "assets/images/logo-lexington.jpg",
      favicon: PREFIX + "assets/images/favicon.jpg",
      heroPhotos: [
        {
          src: PREFIX + "assets/images/hero-edwardsville.jpg",
          caption: "JV Bulldog game in Edwardsville, IL",
        },
        {
          src: PREFIX + "assets/images/hero-nashville.jpg",
          caption: "At a tournament in Nashville, TN",
        },
        {
          src: PREFIX + "assets/images/carshield-spring-2025.jpg",
          caption: "Carshield AAA Spring League 2025",
        },
      ],
    },

    profile: {
      name: "Lucas Frey",
      age: "15",
      height: "5'9"",
      weight: "150 lbs",
      hometown: "Highland, IL",
      position: "Goaltender",
      jersey: "#95,#1"
      currentTeams: [
        "Affton Americans 16U A1",
        "Highland Bulldogs Hockey Club (Varsity & JV)",
      ],
      photo: PREFIX + "assets/images/about-lucas.jpg",
      paragraphs: [
        "For many, hockey is more than just a sport; it is a lifestyle defined by early mornings and high-intensity competition. While the ice rink is where I hone my discipline and teamwork, my life is balanced by a diverse array of interests that take me from the quiet of the woods to the digital battlefields of gaming and the roaring stands of Enterprise Center.",
        "The outdoors provides a necessary contrast to the fast-paced nature of hockey. When I am hunting or fishing, the objective shifts from physical speed to patient observation. Hunting requires a deep connection with the environment and a mastery of stealth, while fishing offers a meditative reprieve where success is measured by persistence. Similarly, trap shooting allows me to refine my hand-eye coordination and focus in a way that mirrors the precision needed for a perfect save, yet it remains a distinct discipline that demands its own brand of mental fortitude.",
        "When I am not in the woods or on the water, I often find relaxation and social connection through video games. Gaming serves as a modern competitive outlet, allowing me to strategize and solve problems in real time. It is a space where I can unwind while still engaging the competitive drive that hockey instilled in me. Whether playing solo or with friends, it offers a different kind of immersion that complements my physical hobbies.",
        "However, some of my most cherished moments occur when I step out of the player's role and into the role of a fan. Going to St. Louis Blues games with my father is a cornerstone of my sporting life. Sitting in the stands, I am able to appreciate the game from a different perspective, analyzing the professionals while sharing in the collective energy of the crowd. These outings are about more than just hockey; they are about the bond shared with my dad over a lifelong passion for the \"Note.\"",
        "In conclusion, while hockey is a central pillar of my identity, it is enriched by my love for the outdoors, my interest in gaming, and the time spent at Blues games with my father. These activities provide a well-rounded perspective on life, teaching me that whether I am on the ice, in a deer stand, or in the stands of an arena, there is always a new skill to master and a memory to be made.",
      ],
    },

    socials: [
      {
        id: "youtube",
        platform: "YouTube",
        cta: "Full Highlight Reels",
        handle: "@lucassaves",
        url: "https://www.youtube.com/@lucassaves",
        description:
          "My YouTube channel has the most content with full-length save videos plus my favorite saves in the Shorts section.",
      },
      {
        id: "shorts",
        platform: "YouTube Shorts",
        cta: "My Favorite Saves",
        handle: "@lucassaves/shorts",
        url: "https://www.youtube.com/@lucassaves/shorts",
        description:
          "Quick-hit highlight reel of top glove saves, breakaway stops, and tournament moments.",
      },
      {
        id: "tiktok",
        platform: "TikTok",
        cta: "Follow on TikTok",
        handle: "@lucas.saves.95",
        url: "https://www.tiktok.com/@lucas.saves.95",
        description:
          "My TikTok has many of the same save clips and highlights as my YouTube.",
      },
      {
        id: "instagram",
        platform: "Instagram",
        cta: "Follow on Instagram",
        handle: "@lucassaves_95",
        url: "https://www.instagram.com/lucassaves_95",
        description:
          "Photos from my hockey games and other fun things I get to do.",
      },
    ],

    stats: {
      club: "Affton Americans 16U A1 & Highland Bulldogs",
      items: [
        { label: "Win / Loss / Tie", value: "8-7-2", shortLabel: "W-L-T" },
        { label: "YTD Save %", value: ".870", shortLabel: "SAVE %" },
        { label: "GAA (Affton / Bulldogs)", value: "6.00 / 2.02", shortLabel: "GAA" },
        { label: "YTD Shots Faced", value: "469", shortLabel: "SHOTS" },
        { label: "YTD Goals Allowed", value: "61", shortLabel: "GA" },
        { label: "Penalty Min", value: "0:00", shortLabel: "PIM" },
      ],
    },

    awards: [
      {
        year: "2024",
        badge: "2024 State Wars Awards",
        title: "Team Missouri Top Goalie Competition Winner",
        image: PREFIX + "assets/images/award-state-wars.jpg",
        description:
          "This was an international roller hockey goalie competition. I faced shooters from many states, Canada, Great Britain, & even Australia!",
      },
      {
        year: "2025",
        badge: "Yeti Series Champs",
        title: "2025 Yeti Series SmackDown Bantam Champion",
        image: PREFIX + "assets/images/award-yeti-series.jpg",
        description:
          "My Big Deke Energy spring team won this 14U tournament in St. Louis. I got a shutout in the championship game.",
      },
      {
        year: "2025",
        badge: "Team Marines Bantam Champs",
        title: "2025 Ice Wars Bantam Champion",
        image: PREFIX + "assets/images/award-ice-wars.jpg",
        description:
          "This is one of my favorite tournaments of the year. I had been trying for many years to win. It's held every spring in Wisconsin Dells. You are assigned a completely random team so you have to make friends fast and learn to play well with people you don't know.",
      },
      {
        year: "2025",
        badge: "FZS Kennel Keeper Award",
        title: "2025 FZS Bulldogs Kennel Keeper Award",
        image: PREFIX + "assets/images/award-fzs-kennel-keeper.jpg",
        description:
          "I received this award for having the highest save percentage (.905) not only for all of Fort Zumwalt South's hockey teams, but also for the entire state of Missouri in roller hockey!",
      },
    ],

    schedule: [
      {
        id: "hhs-bulldogs-varsity-game-12",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Edwardsville",
        dateLabel: "Mon, Dec 14, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "8:15 PM – 9:45 PM",
        startISO: "2026-12-14T20:15:00-06:00",
        endISO: "2026-12-14T21:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "affton-16u-a1-game-12",
        team: "Affton 16U A1",
        teamKey: "affton",
        opponent: "Vs St. Louis Rockets",
        dateLabel: "Wed, Dec 16, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "8:30 PM – 10:00 PM",
        startISO: "2026-12-16T20:30:00-06:00",
        endISO: "2026-12-16T22:00:00-06:00",
        rink: "Affton Ice Rink",
        address: "10300 Gravois Rd, Affton, MO 63123, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-13",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Alton",
        dateLabel: "Thu, Dec 17, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "8:15 PM – 9:45 PM",
        startISO: "2026-12-17T20:15:00-06:00",
        endISO: "2026-12-17T21:45:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-10",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Bethalto",
        dateLabel: "Sat, Dec 19, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "9:00 PM – 10:30 PM",
        startISO: "2026-12-19T21:00:00-06:00",
        endISO: "2026-12-19T22:30:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-jv-game-11",
        team: "HHS Bulldogs JV",
        teamKey: "jv",
        opponent: "Vs Edwardsville North",
        dateLabel: "Sun, Dec 20, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        timeLabel: "6:45 PM – 8:15 PM",
        startISO: "2026-12-20T18:45:00-06:00",
        endISO: "2026-12-20T20:15:00-06:00",
        rink: "R.P. Lumber Center",
        address: "6289 Tiger Dr, Edwardsville, IL 62025, USA",
      },
      {
        id: "hhs-bulldogs-varsity-game-14",
        team: "HHS Bulldogs Varsity",
        teamKey: "varsity",
        opponent: "Vs Collinsville",
        dateLabel: "Mon, Dec 21, 2026",
        monthKey: "2026-12",
        monthLabel: "December 2026",
        time
