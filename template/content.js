/* =====================================================================
   YOUR PORTFOLIO CONTENT. Everything on the page comes from this file.
   Entries below are SAMPLE content. Replace or delete them.
   Field reference: guides/content-format.md
   After editing run:  node scripts/check-content.mjs
   ===================================================================== */
window.PORTFOLIO = {
  owner: {
    name: "Your Name",
    role: "Software Engineer",
    townName: "My Town",
    tagline: "walk the loop · step inside · meet the people",
    vehicle: "tuktuk",                       // "walk" | "bicycle" | "tuktuk" | "custom"
    vehicleColor: "rgba(214,40,40,.6)",      // bicycle frame / tuk-tuk body colour
    vehicleImage: "",                        // custom only: side-view picture facing right, e.g. "assets/vehicle.svg"
    vehicleVerb: "",                         // custom only: button word, e.g. "Ride", "Fly", "Paddle"
    resume: "",                              // e.g. "assets/resume.pdf" or an https link; "" hides it
    siteUrl: ""                              // your live address, used for the link preview
  },

  places: [
    {
      id: "startups", kind: "startup", label: "Startups", title: "The Startup Garage",
      blurb: "Small teams, short runways, shipping every week. Where I learned to own things end to end.",
      work: [
        { role: "Full-Stack Developer", org: "Sample Startup A", period: "2022 – 2023",
          summary: "Built the customer dashboard from zero to launch and set up the deploy pipeline." },
        { role: "Frontend Engineer", org: "Sample Startup B", period: "2021 – 2022",
          summary: "Shipped a small design system and cut first-load time roughly in half." }
      ],
      trophies: [
        { name: "React", icon: "Re", note: "Core SPA" },
        { name: "Node.js", icon: "No", note: "APIs" },
        { name: "PostgreSQL", icon: "Pg" },
        { name: "Docker", icon: "Dk" }
      ]
    },
    {
      id: "bigco", kind: "bigco", label: "Big Companies", title: "Big Company Towers",
      blurb: "Scale, process and many stakeholders. Where I learned to build things that last.",
      work: [
        { role: "Software Engineer", org: "Sample Corp", period: "2023 – Present",
          summary: "Angular front ends and .NET services for internal platforms used by thousands of staff." }
      ],
      trophies: [
        { name: "Angular", icon: "Ng" },
        { name: "C# / .NET", icon: "C#" },
        { name: "AWS", icon: "☁" },
        { name: "CI / CD", icon: "⚙" }
      ]
    },
    {
      id: "education", kind: "education", label: "Education", title: "Campus Hall",
      blurb: "The foundations: theory, late nights and group projects.",
      work: [
        { role: "B.Sc. in Computer Science", org: "Sample University", period: "20XX – 20XX",
          summary: "Algorithms, databases, distributed systems. Final-year project on …" },
        { role: "Certification", org: "e.g. a cloud certification", period: "20XX" }
      ],
      trophies: [
        { name: "Algorithms", icon: "λ" },
        { name: "Data Structures", icon: "{ }" },
        { name: "SQL", icon: "DB" }
      ]
    },
    {
      id: "freelance", kind: "studio", label: "Freelance", title: "The Freelance Studio",
      blurb: "Working directly with clients: scoping, building, shipping and supporting.",
      work: [
        { role: "Freelance Web Developer", org: "Self-employed", period: "2020 – Present",
          summary: "Websites and small web apps for local businesses, from first call to hand-off." }
      ],
      trophies: [
        { name: "Vue", icon: "Vu" },
        { name: "GraphQL", icon: "GQ" },
        { name: "Client comms", icon: "✉" }
      ]
    },
    {
      id: "wip", kind: "construction", label: "Under Construction", title: "Under Construction",
      blurb: "What I'm learning and building right now. Hard hats on.",
      items: [
        { title: "This walkable portfolio", type: "Building", progress: 0.7, note: "Single-file canvas, hand-drawn style." },
        { title: "AI agents & LLM apps", type: "Learning", progress: 0.4, note: "Tool use, evals, shipping small agents." },
        { title: "System design", type: "Learning", progress: 0.3, note: "Queues, caching, consistency trade-offs." }
      ],
      trophies: [
        { name: "Kubernetes", icon: "K8" },
        { name: "Rust", icon: "Rs" }
      ]
    }
  ],

  recommendations: [
    { name: "Former Manager", role: "Engineering Manager · Sample Corp", relation: "Sample, replace me",
      quote: "Picks up unfamiliar codebases fast and leaves them cleaner than they found them." },
    { name: "Startup Founder", role: "CEO · Sample Startup A", relation: "Sample, replace me",
      quote: "Took our dashboard from an idea on a napkin to paying customers in one quarter." },
    { name: "Professor", role: "Faculty · Sample University", relation: "Sample, replace me",
      quote: "One of the most curious students in the cohort. Always asked the next question." },
    { name: "Happy Client", role: "Owner · Local Business", relation: "Sample, replace me",
      quote: "Clear communication, on time, and the site just works.", link: "" }
  ]
};
