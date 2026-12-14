// The eight 2026 carousels, ten stories each: the five the editors selected for the carousel ("2026 recap stories", Dec. 2026),
// then their "more stories for website" picks, then the most-read 2026 stories in the category not already used.
// headline: the cover's headline (Mosaic and Grid covers); name is the category, used for the tab and the older covers.
// title and blurb: the slide's heading and paragraph, written for the recap (looking back); original is the story's own headline.
// layout: a text position (and optionally photo focus, or bg: "blur" for the whole photo over a blurred copy) set by hand where the automatic layout covered the subject.
// instagram: the post the editors picked the story from (its likes in likes); the slide uses the story’s own photo.
// views: Parse.ly page views for the story. likes: Instagram likes for its post, null until the Instagram audit is added.
const RECAP_2026 = {
 "views": "Parse.ly page views, Jan. 1 to Dec. 9, 2026",
 "likes": null,
 "categories": [
  {
   "key": "coop",
   "name": "Co-op",
   "para": "From the Scottish Parliament to an Ecuadorian cloud forest, ten co-ops from the year.",
   "headline": "The co-ops that defined 2026",
   "stories": [
    {
     "slug": "larkin-street-youth-theater-psychology",
     "link": "https://news.northeastern.edu/2026/10/02/larkin-street-youth-theater-psychology/",
     "title": "She brought theater and psychology to homeless youth",
     "original": "The student combining theater and psychology to support homeless youth",
     "date": "2026-10-02",
     "views": 713,
     "likes": null,
     "blurb": "Rachel Oppong compared two cities’ homelessness crises, from her social work co-op at Boston’s Pine Street Inn to the arts with homeless youth in the Bay Area.",
     "layout": {
      "preset": "Bottom Left Corner",
      "focus": [
       0.44,
       0.5
      ]
     }
    },
    {
     "slug": "scottish-parliament-co-op",
     "link": "https://news.northeastern.edu/2026/10/20/scottish-parliament-co-op/",
     "title": "A cow farm visit led her to a co-op in Scottish politics",
     "original": "A visit to a cow farm led her to the top of Scottish politics",
     "date": "2026-10-20",
     "views": 3177,
     "likes": null,
     "blurb": "A conversation about Brexit on a Highland cattle farm led Kayla Ruggiero to a co-op in the office of Scottish Labour deputy leader Jackie Baillie."
    },
    {
     "slug": "health-care-co-op-snow-days",
     "link": "https://news.northeastern.edu/2026/02/23/health-care-co-op-snow-days/",
     "title": "Health care co-ops worked through the blizzard",
     "original": "Health care co-ops don’t get snow days",
     "date": "2026-02-23",
     "views": 1940,
     "likes": null,
     "blurb": "A February blizzard didn’t stop students on health care co-ops. They learned that patients need care no matter what the weather brings.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.22,
       0.4
      ]
     }
    },
    {
     "slug": "rowing-engineering-co-op",
     "link": "https://news.northeastern.edu/2026/01/09/rowing-engineering-co-op/",
     "title": "A world-class rower spent his co-op working the rails",
     "original": "This world-class rower bounced from the boathouse to working the rails",
     "date": "2026-01-09",
     "views": 1727,
     "likes": null,
     "blurb": "Ed Lopas, a world-class rower from New Zealand, was at the boathouse by 5:30 a.m., then off to his co-op as a field engineer working the rails."
    },
    {
     "slug": "ecuadorian-cloud-forest-co-op",
     "link": "https://news.northeastern.edu/2026/08/21/ecuadorian-cloud-forest-co-op/",
     "title": "A co-op counting birds in an Ecuadorian cloud forest",
     "original": "A co-op shrouded in mist and color in an Ecuadorian cloud forest",
     "date": "2026-08-21",
     "views": 656,
     "likes": null,
     "blurb": "Adrian Baez was up at 5 a.m. on his co-op at a research station in an Ecuadorian cloud forest, where he counted thousands of tropical birds."
    },
    {
     "slug": "olson-kundig-internship-architecture-co-op",
     "link": "https://news.northeastern.edu/2026/11/17/olson-kundig-internship-architecture-co-op/",
     "title": "An architecture co-op at the firm behind the Space Needle’s renovation",
     "original": "Architecture co-op creates 3D models for leading Seattle design firm",
     "date": "2026-11-17",
     "views": 330,
     "likes": null,
     "blurb": "Architecture student Pearl Brandow spent her co-op at Olson Kundig in Seattle, building 3D models and printing miniature versions of the firm’s buildings."
    },
    {
     "slug": "african-wildlife-conservation-student-co-op-malawi",
     "link": "https://news.northeastern.edu/2026/02/16/african-wildlife-conservation-student-co-op-malawi/",
     "title": "A co-op brought him face to face with a lioness",
     "original": "Co-op brings student up close and personal with a lioness",
     "date": "2026-02-16",
     "views": 440,
     "likes": null,
     "blurb": "Ryan Sewell spent his co-op protecting Malawi’s wildlife with Lilongwe Wildlife Trust. One night he helped examine a tranquilized lion in Liwonde National Park.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "ship-hull-cleaning-robot-co-op",
     "link": "https://news.northeastern.edu/2026/10/14/ship-hull-cleaning-robot-co-op/",
     "title": "A co-op building robots that clean giant ships",
     "original": "How do you clean a giant ship? This student builds robots for the job",
     "date": "2026-10-14",
     "views": 1775,
     "likes": null,
     "blurb": "Barnacles and algae cost the shipping industry billions. Timothy Wong spent his co-op helping develop robots that clean them off giant ships."
    },
    {
     "slug": "jfk-assassination-warren-commission-coop",
     "link": "https://news.northeastern.edu/2026/02/25/jfk-assassination-warren-commission-coop/",
     "title": "The co-op who helped investigate JFK’s assassination",
     "original": "Meet the student who helped investigate JFK’s assassination",
     "date": "2026-02-25",
     "views": 1485,
     "likes": null,
     "blurb": "Ray Shurtleff had just started a co-op at the National Archives in 1963. At 21, he ended up working on the Warren Commission’s investigation.",
     "layout": {
      "preset": "Bottom Left Corner",
      "focus": [
       0.3,
       0.5
      ]
     }
    },
    {
     "slug": "prion-disease-research-co-op",
     "link": "https://news.northeastern.edu/2026/09/28/prion-disease-research-co-op/",
     "title": "A grandfather’s struggle led her to a co-op studying prion disease",
     "original": "Grandfather’s struggle leads student to a co-op studying prion disease",
     "date": "2026-09-28",
     "views": 663,
     "likes": 311,
     "instagram": "https://www.instagram.com/p/Dd-k5bEjDzK/",
     "blurb": "Inspired by her grandfather’s Parkinson’s, Sofi Gandsas spent her co-op at Massachusetts General Hospital helping run three studies of the rare, fatal prion disease.",
     "layout": {
      "preset": "Bottom Left Corner",
      "focus": [
       0.62,
       0.5
      ]
     }
    }
   ]
  },
  {
   "key": "entrepreneurship",
   "name": "Entrepreneurship",
   "para": "Ten founders and ventures from Northeastern that stood out this year.",
   "headline": "The founders who broke out in 2026",
   "stories": [
    {
     "slug": "how-to-keep-toothbrush-clean-nook",
     "link": "https://news.northeastern.edu/2026/07/15/how-to-keep-toothbrush-clean-nook/",
     "title": "A graduate rethought the toothbrush holder",
     "original": "Revolutionizing dental hygiene, starting with your toothbrush",
     "date": "2026-07-15",
     "views": 1725,
     "likes": null,
     "blurb": "Graduate Brian Gellman opens his pitch for the Nook toothbrush holder with an unpleasant science lesson about what ends up on your toothbrush.",
     "layout": {
      "preset": "Top Right Corner",
      "focus": [
       0.62,
       0.5
      ]
     }
    },
    {
     "slug": "honey-pre-workout-code-nutra",
     "link": "https://news.northeastern.edu/2026/10/14/honey-pre-workout-code-nutra/",
     "title": "Two grads took their supplements from Marino to Miami",
     "original": "Grads take their workout supplements from Marino to Miami",
     "date": "2026-10-14",
     "views": 1678,
     "likes": null,
     "blurb": "Alex Jimenez and Andrew Leisengang started Code Nutra in a Northeastern dorm room. The 2025 graduates have since taken their workout supplements to Miami."
    },
    {
     "slug": "climate-change-solutions-jenna-woods",
     "link": "https://news.northeastern.edu/2026/04/02/climate-change-solutions-jenna-woods/",
     "title": "From co-op to CEO of a climate startup",
     "original": "From co-op to CEO, this grad student aims to speed up climate change solutions",
     "date": "2026-04-02",
     "views": 1151,
     "likes": null,
     "blurb": "Jenna Woods studied the mineral olivine on a co-op in Milan. Now a graduate student, she runs a company that wants to make it part of the climate solution.",
     "layout": {
      "preset": "Bottom"
     }
    },
    {
     "slug": "northeastern-ice-cream-flavor",
     "link": "https://news.northeastern.edu/2026/09/11/northeastern-ice-cream-flavor/",
     "title": "Alumni scooped a Northeastern-inspired ice cream",
     "original": "We all scream for Northeastern-inspired Cherry Fudge Swirl ice cream",
     "date": "2026-09-11",
     "views": 1047,
     "likes": null,
     "blurb": "Cherry Fudge Swirl arrived in September, a Northeastern-inspired ice cream from Green Line Apothecary, the brand founded by two alumni."
    },
    {
     "slug": "300-mass-ave-entrepreneurship-hub",
     "link": "https://news.northeastern.edu/2026/11/16/300-mass-ave-entrepreneurship-hub/",
     "title": "Global entrepreneurship got a new hub at 300",
     "original": "Global entrepreneurship at Northeastern has a new hub in 300",
     "date": "2026-11-16",
     "views": 1997,
     "likes": null,
     "blurb": "Northeastern opened 300 in November. The historic Horticulture Hall on Massachusetts Avenue is now its flagship hub for global entrepreneurship.",
     "layout": {
      "preset": "Bottom"
     }
    },
    {
     "slug": "women-who-empower-awards-2026",
     "link": "https://news.northeastern.edu/2026/08/12/women-who-empower-awards-2026/",
     "title": "Women Who Empower honored 34 innovators",
     "original": "And the recipients of the 2026 Women Who Empower Innovator Awards are…",
     "date": "2026-08-12",
     "views": 2233,
     "likes": null,
     "blurb": "The Women Who Empower Innovator Awards named 34 recipients in August. In six years the awards have invested more than $2.3 million in ventures.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "entrepreneur-tips-advice-from-graduates",
     "link": "https://news.northeastern.edu/2026/08/25/entrepreneur-tips-advice-from-graduates/",
     "title": "Alumni founders shared what they learned",
     "original": "How Northeastern prepared these graduates for entrepreneurial success",
     "date": "2026-08-25",
     "views": 1482,
     "likes": null,
     "blurb": "At a leadership retreat in August, alumni founders traded lessons from ventures that ranged from growing vegetable greens to growing audiences.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "nouf-alawadhi-coya-jewelry",
     "link": "https://news.northeastern.edu/2026/10/28/nouf-alawadhi-coya-jewelry/",
     "title": "A gift of earrings became a jewelry business",
     "original": "How a gift of earrings created opportunities in Latin America",
     "date": "2026-10-28",
     "views": 1142,
     "likes": null,
     "blurb": "A gift of earrings led graduate Nouf Alawadhi to found Coya, a Kuwait-based online business selling jewelry handmade by artisans in Latin America."
    },
    {
     "slug": "alan-mckim-clean-harbors",
     "link": "https://news.northeastern.edu/2026/10/27/alan-mckim-clean-harbors/",
     "title": "Alan McKim on building a company from one truck",
     "original": "New entrepreneur-in-residence Alan McKim on building his business from one truck to a multi-billion-dollar global enterprise",
     "date": "2026-10-27",
     "views": 1091,
     "likes": null,
     "blurb": "Alan McKim started Clean Harbors in 1980 with one truck and $350. In October the new entrepreneur-in-residence told how it became a multi-billion-dollar company.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "ai-scribe-for-ems-hackathon",
     "link": "https://news.northeastern.edu/2026/11/23/ai-scribe-for-ems-hackathon/",
     "title": "An AI device for EMTs won the first hackathon at 300",
     "original": "AI device for EMTs takes home hackathon prize at 300 launch",
     "date": "2026-11-23",
     "views": 916,
     "likes": null,
     "blurb": "Seventeen student teams had 62 hours at the AI hackathon that opened 300. Earshot, a device for EMTs the size of an ice cube, won the $10,000 prize.",
     "layout": {
      "preset": "Bottom"
     }
    }
   ]
  },
  {
   "key": "research",
   "name": "Research",
   "para": "Ten discoveries and honors from Northeastern researchers this year.",
   "headline": "The biggest research discoveries of 2026",
   "stories": [
    {
     "slug": "crumb-rubber-health-risks",
     "link": "https://news.northeastern.edu/2026/01/09/crumb-rubber-health-risks/",
     "title": "Artificial turf’s rubber fill decays into a chemical cocktail",
     "original": "Tire rubber decays into a potentially dangerous chemical cocktail",
     "date": "2026-01-09",
     "views": 7890,
     "likes": null,
     "blurb": "A January study examined the chemicals released as crumb rubber decays. The recycled-tire fill is used in many artificial turf fields."
    },
    {
     "slug": "newborn-brain-scans-research",
     "link": "https://news.northeastern.edu/2026/11/25/newborn-brain-scans-research/",
     "title": "“BEANIE babies” helped explain infant brains",
     "original": "The littlest and cutest research subjects help explain infant brains",
     "date": "2026-11-25",
     "views": 580,
     "likes": null,
     "blurb": "Getting a newborn to sleep is hard enough. Northeastern researchers had to do it inside an MRI, for the BEANIE study of mothers and their babies."
    },
    {
     "slug": "how-to-speak-whale",
     "link": "https://news.northeastern.edu/2026/10/22/how-to-speak-whale/",
     "title": "Learning to speak whale",
     "original": "How to speak whale",
     "date": "2026-10-22",
     "views": 1511,
     "likes": null,
     "blurb": "Northeastern London physicist Giovanni Petri joined Project CETI off Dominica, pairing sperm whale clicks with dive data to see whether AI can decode them."
    },
    {
     "slug": "mira-fertility-tracker-security-flaws",
     "link": "https://news.northeastern.edu/2026/11/03/mira-fertility-tracker-security-flaws/",
     "title": "Students found a fertility tracker could be hacked",
     "original": "Female fertility trackers can be hacked, Northeastern students found",
     "date": "2026-11-03",
     "views": 521,
     "likes": null,
     "blurb": "Graduate students at the Archimedes Center found security flaws in the popular Mira fertility tracker. The maker updated its service in response."
    },
    {
     "slug": "new-england-clams-decline-research",
     "link": "https://news.northeastern.edu/2026/10/16/new-england-clams-decline-research/",
     "title": "Bringing soft-shell clams back to New England",
     "original": "Helping to restore an icon to New England marshes and dinner plates",
     "date": "2026-10-16",
     "views": 1279,
     "likes": null,
     "blurb": "Soft-shell clams have been a New England staple for generations. Northeastern researchers waded into the Parker River marshes to help bring them back."
    },
    {
     "slug": "exercise-and-brain-health-speech-perception",
     "link": "https://news.northeastern.edu/2026/09/03/exercise-and-brain-health-speech-perception/",
     "title": "Exercise may help you hear in a noisy room",
     "original": "Could exercise help you hear in a noisy room? Early results say yes",
     "date": "2026-09-03",
     "views": 4008,
     "likes": null,
     "blurb": "Fitness may help you follow a conversation in a noisy room. Early results from Northeastern researchers tied exercise to better speech perception."
    },
    {
     "slug": "sperm-whale-birth-research",
     "link": "https://news.northeastern.edu/2026/03/26/sperm-whale-birth-research/",
     "title": "Whales helped at a birth, the way humans do",
     "original": "Whales display behavior typically seen in humans, new research shows",
     "date": "2026-03-26",
     "views": 3946,
     "likes": null,
     "blurb": "Scientists captured the first detailed footage of a sperm whale birth and found that whales outside the family helped, a behavior rare outside humans."
    },
    {
     "slug": "solid-state-battery-research-award",
     "link": "https://news.northeastern.edu/2026/10/29/solid-state-battery-research-award/",
     "title": "A professor set out to build a better battery",
     "original": "Northeastern professor builds a better battery, wins acclaim.",
     "date": "2026-10-29",
     "views": 617,
     "likes": null,
     "blurb": "News of battery fires drove professor Hongli “Julie” Zhu. Her lab worked on solid-state batteries that last longer and are safer, and won her acclaim."
    },
    {
     "slug": "virtual-reality-game-emotions",
     "link": "https://news.northeastern.edu/2026/07/03/virtual-reality-game-emotions/",
     "title": "A VR game read players’ emotions",
     "original": "Rekindle ignites player emotions for next-level VR immersion",
     "date": "2026-07-03",
     "views": 624,
     "likes": null,
     "blurb": "A Ph.D. student designed Rekindle, a virtual reality game that tracked players’ emotions, in hopes of building empathy for marginalized communities."
    },
    {
     "slug": "morphogenesis-limb-growth-math-music",
     "link": "https://news.northeastern.edu/2026/05/05/morphogenesis-limb-growth-math-music/",
     "title": "Students turned a growing limb into music",
     "original": "What if you could hear how a limb grows? With this project you can",
     "date": "2026-05-05",
     "views": 608,
     "likes": null,
     "blurb": "In May, students and faculty turned morphogenesis, the process that shapes a growing limb, into music anyone could listen to."
    }
   ]
  },
  {
   "key": "ai",
   "name": "AI",
   "para": "From ChatGPT’s goblins to kill switches, ten AI stories from the year.",
   "headline": "What we learned about AI in 2026",
   "stories": [
    {
     "slug": "chatgpt-goblins-problem-ai-behavior",
     "link": "https://news.northeastern.edu/2026/05/06/chatgpt-goblins-problem-ai-behavior/",
     "title": "ChatGPT’s goblin problem was bigger than a quirk",
     "original": "ChatGPT has a goblin problem. It’s bigger than an AI quirk.",
     "date": "2026-05-06",
     "views": 7855,
     "likes": null,
     "blurb": "ChatGPT couldn’t stop mentioning goblins. OpenAI clamped down on the quirk, and a Northeastern expert said it pointed to a problem across the AI industry."
    },
    {
     "slug": "ai-kill-switch-debate",
     "link": "https://news.northeastern.edu/2026/09/16/ai-kill-switch-debate/",
     "title": "Can you really turn off an AI?",
     "original": "Can you really turn off an AI? The debate over “kill switches”",
     "date": "2026-09-16",
     "views": 4580,
     "likes": null,
     "blurb": "A series of AI hacking incidents raised a deceptively simple question in September: can these systems actually be turned off when things go sideways?"
    },
    {
     "slug": "signs-of-ai-writing",
     "link": "https://news.northeastern.edu/2026/09/17/signs-of-ai-writing/",
     "title": "Chatbots started changing how people talk",
     "original": "Are bots changing how people talk? Language in the age of AI",
     "date": "2026-09-17",
     "views": 4023,
     "likes": null,
     "blurb": "Chatbots are leaving fingerprints on human language. Three Northeastern experts looked at how AI is changing word choice, sentences and conversation.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "deepwater-horizon-oil-spill-data",
     "link": "https://news.northeastern.edu/2026/10/16/deepwater-horizon-oil-spill-data/",
     "title": "Training AI to prevent another Deepwater Horizon",
     "original": "The researchers using AI to avert another Deepwater Horizon oil spill",
     "date": "2026-10-16",
     "views": 3191,
     "likes": null,
     "blurb": "A Northeastern team in Silicon Valley is using AI to address one of the root causes of accidents like the Deepwater Horizon oil spill."
    },
    {
     "slug": "ai-collaboration-network-boston-oakland",
     "link": "https://news.northeastern.edu/2026/09/01/ai-collaboration-network-boston-oakland/",
     "title": "An AI mediator turned two campuses into one classroom",
     "original": "How new AI tech is turning two campuses into one classroom",
     "date": "2026-09-01",
     "views": 850,
     "likes": null,
     "blurb": "Arts and design professors built an AI “mediator” that summarizes live discussions, so classes in Boston and Oakland could work as one room.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "open-claw-ai-assistant",
     "link": "https://news.northeastern.edu/2026/02/10/open-claw-ai-assistant/",
     "title": "The OpenClaw AI agent was a “privacy nightmare”",
     "original": "Why the OpenClaw AI agent is a ‘privacy nightmare’",
     "date": "2026-02-10",
     "views": 6568,
     "likes": null,
     "blurb": "OpenClaw could organize files, write emails and build apps. Northeastern experts warned in February about the risks of giving it full access to a computer.",
     "layout": {
      "preset": "Bottom"
     }
    },
    {
     "slug": "ai-chatbots-psychological-harm-mental-health",
     "link": "https://news.northeastern.edu/2026/09/28/ai-chatbots-psychological-harm-mental-health/",
     "title": "A study linked AI chatbots to psychological harm",
     "original": "AI chatbots linked to psychological harm, Northeastern study finds",
     "date": "2026-09-28",
     "views": 4674,
     "likes": null,
     "blurb": "A Northeastern study in September linked the use of AI chatbots for companionship and support with “severe negative outcomes.”",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.15,
       0.5
      ]
     }
    },
    {
     "slug": "gender-differences-ai-risk-research",
     "link": "https://news.northeastern.edu/2026/01/22/gender-differences-ai-risk-research/",
     "title": "Why women are more skeptical of AI than men",
     "original": "Why women are more skeptical of AI than men, according to a new study",
     "date": "2026-01-22",
     "views": 4200,
     "likes": null,
     "blurb": "Women see AI as riskier than men do, a Northeastern study found in January, but only when its economic effects are uncertain."
    },
    {
     "slug": "anthropic-openai-spacex-ipo-race",
     "link": "https://news.northeastern.edu/2026/06/08/anthropic-openai-spacex-ipo-race/",
     "title": "Anthropic, OpenAI and SpaceX raced to go public",
     "original": "Why Anthropic, OpenAI and SpaceX are all racing to go public now",
     "date": "2026-06-08",
     "views": 3947,
     "likes": null,
     "blurb": "Anthropic, OpenAI and SpaceX all moved toward going public in June. Together they were expected to command valuations rarely seen in public markets.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "nvidia-northeastern-6g-supercomputer",
     "link": "https://news.northeastern.edu/2026/12/01/nvidia-northeastern-6g-supercomputer/",
     "title": "Northeastern and NVIDIA teamed up on 6G research",
     "original": "Northeastern and NVIDIA to launch AI-native 6G research platform",
     "date": "2026-12-01",
     "views": 3836,
     "likes": null,
     "blurb": "Northeastern and NVIDIA announced Colosseum 2.0 in December, a research platform that pairs AI with next-generation wireless on the way to 6G networks."
    }
   ]
  },
  {
   "key": "global",
   "name": "Global University System",
   "para": "A year across the network, from New York City to London, Seattle and Oakland.",
   "headline": "2026 across our global campuses",
   "stories": [
    {
     "slug": "new-york-city-campus-launch",
     "link": "https://news.northeastern.edu/2026/07/10/new-york-city-campus-launch/",
     "title": "Northeastern University – New York City became official",
     "original": "Northeastern finalizes merger with Marymount Manhattan College, officially becomes Northeastern University – New York City",
     "date": "2026-07-10",
     "views": 17468,
     "likes": null,
     "blurb": "The merger with Marymount Manhattan College became final in July, creating Northeastern University – New York City on the Upper East Side."
    },
    {
     "slug": "harvard-business-school-case-study",
     "link": "https://news.northeastern.edu/2026/09/30/harvard-business-school-case-study/",
     "title": "Harvard Business School made Northeastern a case study",
     "original": "Harvard Business School takes up Northeastern’s case for higher education",
     "date": "2026-09-30",
     "views": 9835,
     "likes": null,
     "blurb": "Harvard Business School published a case study in September on Northeastern’s 20-year rise from a regional school to one of the most selective universities in the U.S."
    },
    {
     "slug": "multicultural-apprenticeship-awards-london-2026",
     "link": "https://news.northeastern.edu/2026/11/16/multicultural-apprenticeship-awards-london-2026/",
     "title": "London was named University of the Year for apprenticeships",
     "original": "NU London wins ‘University of the Year’ at UK multicultural awards",
     "date": "2026-11-16",
     "views": 470,
     "likes": null,
     "blurb": "Northeastern University London was named University of the Year at the 2026 Multicultural Apprenticeship Awards, ahead of seven other finalists.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "seattle-flexlab-makerspace",
     "link": "https://news.northeastern.edu/2026/11/30/seattle-flexlab-makerspace/",
     "title": "Seattle’s FlexLab became a hub for making and community",
     "original": "Seattle FlexLab is a hub of creativity and fun on a tech-heavy campus",
     "date": "2026-11-30",
     "views": 264,
     "likes": null,
     "blurb": "Seattle’s FlexLab makerspace opened in April. Manager and DJ Becky Buckler has made it a place to build robots, make art and make friends."
    },
    {
     "slug": "oakland-engineering-design-degree",
     "link": "https://news.northeastern.edu/2026/11/09/oakland-engineering-design-degree/",
     "title": "Oakland launched an engineering and design degree, and pumpkins",
     "original": "Oakland celebrates new engineering design program with pumpkin launch",
     "date": "2026-11-09",
     "views": 535,
     "likes": null,
     "blurb": "Oakland marked its new four-year engineering and design degree in November with a pumpkin launch, the catapults built by students and judged by industry.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "columbus-ave-new-dorm-groundbreaking",
     "link": "https://news.northeastern.edu/2026/02/03/columbus-ave-new-dorm-groundbreaking/",
     "title": "Boston broke ground on a 23-story residence hall",
     "original": "In a celebration of partnerships, Mayor Wu joined President Aoun to mark the beginning of a new 23-story residence hall taking shape",
     "date": "2026-02-03",
     "views": 4313,
     "likes": null,
     "blurb": "Mayor Michelle Wu joined President Aoun in February to break ground on a 23-story residence hall at 840 Columbus Ave.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "eight-oakland-students-full-scholarship",
     "link": "https://news.northeastern.edu/2026/08/31/eight-oakland-students-full-scholarship/",
     "title": "Eight Oakland students won full scholarships",
     "original": "Northeastern awards full scholarships to accomplished Oakland students",
     "date": "2026-08-31",
     "views": 4587,
     "likes": null,
     "blurb": "Eight Oakland-area high school seniors won the Northeastern Oakland Opportunity Scholarship, which covers full tuition, housing, food and fees.",
     "layout": {
      "preset": "Bottom",
      "bg": "blur"
     }
    },
    {
     "slug": "northeastern-enrollment-financial-aid-2026-27",
     "link": "https://news.northeastern.edu/2026/10/07/northeastern-enrollment-financial-aid-2026-27/",
     "title": "A record $525 million in aid met the largest class yet",
     "original": "Northeastern invests a record $525m in financial aid, welcomes talented class to multiple campuses",
     "date": "2026-10-07",
     "views": 1551,
     "likes": null,
     "blurb": "Northeastern invested a record $525 million in financial aid for 2026-27 and welcomed its largest incoming class, more than 7,200 students."
    },
    {
     "slug": "tech-mentorship-program-silicon-valley",
     "link": "https://news.northeastern.edu/2026/10/15/tech-mentorship-program-silicon-valley/",
     "title": "A Silicon Valley club coached students through tech interviews",
     "original": "Silicon Valley mentorship club helps students ace technical interviews",
     "date": "2026-10-15",
     "views": 595,
     "likes": null,
     "blurb": "The HuskyCode Club’s informal mentorship sessions have helped more than 170 students get ready for technical interviews in Silicon Valley."
    },
    {
     "slug": "vancouver-campus-embedded-partners",
     "link": "https://news.northeastern.edu/2026/11/06/vancouver-campus-embedded-partners/",
     "title": "Vancouver startups recruited students between classes",
     "original": "Vancouver tech startups recruit Northeastern students between classes",
     "date": "2026-11-06",
     "views": 482,
     "likes": null,
     "blurb": "Dozens of tech entrepreneurs work from Northeastern’s Vancouver campus each day. Graduate students have come away with mentors and job offers."
    }
   ]
  },
  {
   "key": "health",
   "name": "Health & Wellness",
   "para": "From axolotls to ashwagandha, ten health stories from Northeastern.",
   "headline": "2026 in health and wellness research",
   "stories": [
    {
     "slug": "mescaline-drug-psychedelic",
     "link": "https://news.northeastern.edu/2026/07/20/mescaline-drug-psychedelic/",
     "title": "An ancient psychedelic met modern brain imaging",
     "original": "One of the oldest psychedelics meets modern brain imaging",
     "date": "2026-07-20",
     "views": 4337,
     "likes": null,
     "blurb": "People have used mescaline for millennia. Northeastern researchers studied how the psychedelic, found in peyote cacti, changes perception in the brain."
    },
    {
     "slug": "axolotl-regeneration-anti-aging",
     "link": "https://news.northeastern.edu/2026/07/27/axolotl-regeneration-anti-aging/",
     "title": "What axolotls can teach us about regrowing limbs",
     "original": "Cracking the axolotl code: How to regrow limbs and stay young",
     "date": "2026-07-27",
     "views": 1003,
     "likes": null,
     "blurb": "Axolotls can regrow limbs, eyes and even bits of their brain. A Northeastern professor studied how, with an eye toward wound healing and aging."
    },
    {
     "slug": "ashwagandha-northeastern-research-findings",
     "link": "https://news.northeastern.edu/2026/01/30/ashwagandha-northeastern-research-findings/",
     "title": "Ashwagandha’s compounds were recreated in yeast",
     "original": "Ashwagandha is having a moment. They want to take this shrub further",
     "date": "2026-01-30",
     "views": 13253,
     "likes": null,
     "blurb": "Researchers recreated ashwagandha’s compounds in yeast, which could make the popular herb easier to produce and to study for cancer and Alzheimer’s."
    },
    {
     "slug": "longevity-research-drugs",
     "link": "https://news.northeastern.edu/2026/06/26/longevity-research-drugs/",
     "title": "Existing drugs could be repurposed for longevity",
     "original": "Is a key to longevity sitting in your medicine cabinet?",
     "date": "2026-06-26",
     "views": 6720,
     "likes": null,
     "blurb": "A Northeastern-led study found that aging-related genes sit in one network, and used it to look for existing drugs that could slow aging or speed it up."
    },
    {
     "slug": "foxglove-plant-drug-development",
     "link": "https://news.northeastern.edu/2026/04/22/foxglove-plant-drug-development/",
     "title": "A toxic flower held clues for safer heart drugs",
     "original": "This flower’s toxic traits hold clues for safer drugs",
     "date": "2026-04-22",
     "views": 1265,
     "likes": null,
     "blurb": "Researchers found a mammal-like hormonal pathway in foxglove, the toxic plant behind the heart drug digoxin. It could make heart and cancer drugs safer.",
     "layout": {
      "preset": "Bottom"
     }
    },
    {
     "slug": "looksmaxxing-tiktok-trend-explained",
     "link": "https://news.northeastern.edu/2026/03/04/looksmaxxing-tiktok-trend-explained/",
     "title": "Experts took a closer look at “looksmaxxing”",
     "original": "‘Looksmaxxing’ is all over TikTok. Our experts take a closer look.",
     "date": "2026-03-04",
     "views": 5048,
     "likes": null,
     "blurb": "Young men were spending tens of thousands of dollars to reshape their chins and jaws. Northeastern experts took a closer look at the TikTok trend."
    },
    {
     "slug": "peptides-health-explained",
     "link": "https://news.northeastern.edu/2026/07/27/peptides-health-explained/",
     "title": "Peptides: the key to longevity, or a health grift?",
     "original": "Peptides — Are they the key to longevity or another health grift?",
     "date": "2026-07-27",
     "views": 1037,
     "likes": null,
     "blurb": "Proponents said peptides could slow aging and cure a range of ailments. Northeastern scientists warned that the claims had outpaced the evidence."
    },
    {
     "slug": "pfas-hypertension-pregnancy",
     "link": "https://news.northeastern.edu/2026/10/06/pfas-hypertension-pregnancy/",
     "title": "Forever chemicals were linked to high blood pressure in pregnancy",
     "original": "PFAS may raise blood pressure during pregnancy. Who is at risk?",
     "date": "2026-10-06",
     "views": 863,
     "likes": null,
     "blurb": "A Northeastern study linked forever chemicals to higher blood pressure in pregnancy, especially for first-time mothers and women carrying girls."
    },
    {
     "slug": "vitamin-d-and-brain-health",
     "link": "https://news.northeastern.edu/2026/09/22/vitamin-d-and-brain-health/",
     "title": "Trusted supplements landed in the hot seat",
     "original": "Trusted supplements in the hot seat: could they harm the aging brain?",
     "date": "2026-09-22",
     "views": 4011,
     "likes": null,
     "blurb": "Headlines in September linked vitamin D, fish oil and glucosamine to cognitive decline. Northeastern professors said the case was far from closed."
    }
   ]
  },
  {
   "key": "grad",
   "name": "Graduate Spotlight",
   "para": "Ten graduates and students who made headlines this year.",
   "headline": "The graduates who stood out in 2026",
   "stories": [
    {
     "slug": "alexandra-adams-deaf-blind-doctor-uk",
     "link": "https://news.northeastern.edu/2026/07/08/alexandra-adams-deaf-blind-doctor-uk/",
     "title": "Britain’s first deaf-blind doctor earned a writing degree",
     "original": "This Northeastern grad has big plans for writing and healing",
     "date": "2026-07-08",
     "views": 16479,
     "likes": null,
     "blurb": "Alexandra Adams, Britain’s first deaf-blind doctor, received a master’s in creative writing from Northeastern University London in July."
    },
    {
     "slug": "stew-love-is-blind",
     "link": "https://news.northeastern.edu/2026/10/23/stew-love-is-blind/",
     "title": "A ‘Love Is Blind’ star on life after the pods",
     "original": "‘Love Is Blind’ Scott Stewart on Northeastern and life after the pods",
     "date": "2026-10-23",
     "views": 14963,
     "likes": null,
     "blurb": "Graduate Scott “Stew” Stewart, an engineering director at SharkNinja, talked about life after the pods of “Love Is Blind,” set this season in Boston."
    },
    {
     "slug": "medical-device-components-marketplace-startup",
     "link": "https://news.northeastern.edu/2026/10/13/medical-device-components-marketplace-startup/",
     "title": "She helps run the Amazon of medical devices",
     "original": "This grad helps run the Amazon of the medical device world",
     "date": "2026-10-13",
     "views": 3807,
     "likes": null,
     "blurb": "Katie Karmelek helps run a marketplace for medical device components, the Amazon of that world. She credits her three co-ops for getting her there."
    },
    {
     "slug": "ceo-yik-yak-social-media",
     "link": "https://news.northeastern.edu/2026/05/26/ceo-yik-yak-social-media/",
     "title": "A Yik Yak fan became its CEO",
     "original": "Social media can be toxic. Yik Yak’s CEO says it doesn’t have to be.",
     "date": "2026-05-26",
     "views": 1185,
     "likes": 475,
     "instagram": "https://www.instagram.com/p/DY5Cv9hFO7U/",
     "blurb": "Kyle Venn was inspired by Yik Yak as a computer science student. In May, as its new CEO, he set out to protect “one of the last good social platforms.”"
    },
    {
     "slug": "sophie-feriani-musician-london",
     "link": "https://news.northeastern.edu/2026/10/19/sophie-feriani-musician-london/",
     "title": "A London law student with a rising music career",
     "original": "Northeastern law student Sophie Feriani is a rising singer-songwriter",
     "date": "2026-10-19",
     "views": 3524,
     "likes": null,
     "blurb": "Sophie Feriani is a third-year law student at Northeastern University London with nine singles on Spotify and 20,000 followers on TikTok."
    },
    {
     "slug": "what-will-replace-the-iss",
     "link": "https://news.northeastern.edu/2026/11/23/what-will-replace-the-iss/",
     "title": "A Toronto grad’s startup wants to keep astronauts safe",
     "original": "Toronto grad’s startup aims to keep astronauts safe in next space race",
     "date": "2026-11-23",
     "views": 393,
     "likes": null,
     "blurb": "With the space station due to retire by 2031, Toronto biotech graduate Rujavi Ghelani co-founded Syslunar to help astronauts survive space voyages."
    },
    {
     "slug": "norman-katz-cold-war-history",
     "link": "https://news.northeastern.edu/2026/08/07/norman-katz-cold-war-history/",
     "title": "He bore witness to the Kennedy White House",
     "original": "This Northeastern grad bore witness to the Kennedy White House",
     "date": "2026-08-07",
     "views": 1236,
     "likes": null,
     "blurb": "A year out of Northeastern and its ROTC program, Army Lt. Norman Katz was a communications officer in the Kennedy White House during the Cuban Missile Crisis."
    },
    {
     "slug": "marketing-career-path-oura-vp",
     "link": "https://news.northeastern.edu/2026/06/01/marketing-career-path-oura-vp/",
     "title": "An architecture grad designed her way to VP at Oura",
     "original": "Northeastern grad architected career to become marketing VP at Oura",
     "date": "2026-06-01",
     "views": 933,
     "likes": 216,
     "instagram": "https://www.instagram.com/p/DZk7i-TkxQz/",
     "blurb": "Lindsey Belknap studied architecture at Northeastern. She took its lessons into marketing and rose to vice president of marketing at Oura."
    },
    {
     "slug": "peabody-essex-museum-cfo",
     "link": "https://news.northeastern.edu/2026/10/12/peabody-essex-museum-cfo/",
     "title": "From music teacher to museum CFO",
     "original": "Northeastern grad now steers the finances at the Peabody Essex Museum",
     "date": "2026-10-12",
     "views": 784,
     "likes": null,
     "blurb": "Daniel Draper, once an elementary school music teacher, became chief financial officer of the Peabody Essex Museum in Salem."
    },
    {
     "slug": "vallabhi-singh-the-almost-era-northeastern",
     "link": "https://news.northeastern.edu/2026/07/24/vallabhi-singh-the-almost-era-northeastern/",
     "title": "A grad embraced “the almost era”",
     "original": "The host with the most – from roundtables, to podcasts, to meals",
     "date": "2026-07-24",
     "views": 510,
     "likes": 232,
     "instagram": "https://www.instagram.com/p/DblKckdkxEm/",
     "blurb": "Instead of fearing uncertainty, graduate Vallabhi Singh leaned into it, launching “The Almost Era,” a podcast about the pivots in her life and her friends’."
    }
   ]
  },
  {
   "key": "sports",
   "name": "Sports",
   "para": "From Olympic ice to the World Cup, ten Husky moments from the year.",
   "headline": "The Husky moments of 2026",
   "stories": [
    {
     "slug": "northeastern-womens-ice-hockey-2026-olympic-gold",
     "link": "https://news.northeastern.edu/2026/02/18/northeastern-womens-ice-hockey-2026-olympic-gold/",
     "title": "Four Huskies led Team USA to Olympic gold",
     "original": "Four Northeastern hockey graduates lead US to Olympic gold medal game",
     "date": "2026-02-18",
     "views": 2780,
     "likes": null,
     "blurb": "Kendall Coyne Schofield, Hayley Scamurra, Aerin Frankel and Gwyneth Philips anchored the U.S. women’s hockey team in February on its way to gold.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.35,
       0.5
      ]
     }
    },
    {
     "slug": "alessia-baechler-olympics-swiss-hockey",
     "link": "https://news.northeastern.edu/2026/02/05/alessia-baechler-olympics-swiss-hockey/",
     "title": "A first-year Husky skated for Switzerland at the Olympics",
     "original": "First-year student Alessia Baechler takes to Olympic ice",
     "date": "2026-02-05",
     "views": 1370,
     "likes": null,
     "blurb": "Alessia Baechler was the only current Northeastern student at the Winter Olympics in February, playing defense for Switzerland in Milan.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.33,
       0.5
      ]
     }
    },
    {
     "slug": "frantzdy-pierrot-soccer-world-cup",
     "link": "https://news.northeastern.edu/2026/08/03/frantzdy-pierrot-soccer-world-cup/",
     "title": "A former Husky played for Haiti at the World Cup",
     "original": "Northeastern helped launch this World Cup star for Haiti",
     "date": "2026-08-03",
     "views": 622,
     "likes": 676,
     "instagram": "https://www.instagram.com/p/DboLxZ-HA9q/",
     "blurb": "Frantzdy Pierrot’s journey ran from Haiti to Northeastern to soccer fields around the world. In the summer he played for Haiti at the World Cup.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.58,
       0.5
      ]
     }
    },
    {
     "slug": "nu-student-world-cup",
     "link": "https://news.northeastern.edu/2026/07/17/nu-student-world-cup/",
     "title": "A photography class landed him at the World Cup",
     "original": "This Northeastern student worked for FIFA at the World Cup",
     "date": "2026-07-17",
     "views": 246,
     "likes": 327,
     "instagram": "https://www.instagram.com/p/DbKNs7tDlIz/",
     "blurb": "An elective photography class helped computer science major Nicolas Dominguez land an internship filming fans and players at the World Cup in Boston."
    },
    {
     "slug": "800-meter-record-northeastern",
     "link": "https://news.northeastern.edu/2026/07/14/800-meter-record-northeastern/",
     "title": "She broke a Guatemalan record that had stood since 2001",
     "original": "Track star sets Guatemalan running record, aims for Olympics",
     "date": "2026-07-14",
     "views": 1504,
     "likes": 448,
     "instagram": "https://www.instagram.com/p/DazFS7ejp7a/",
     "blurb": "Lola Satre Morales ran the 800 meters in 2:08.17 in March, a Guatemalan record. She set her sights on running for Guatemala at the Olympics, like her mother.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.28,
       0.5
      ]
     }
    },
    {
     "slug": "cam-schlittler-stats-all-star-roster",
     "link": "https://news.northeastern.edu/2026/07/13/cam-schlittler-stats-all-star-roster/",
     "title": "Cam Schlittler made the All-Star team",
     "original": "Former Northeastern Husky makes MLB All-Star roster as a top pitcher",
     "date": "2026-07-13",
     "views": 781,
     "likes": 498,
     "instagram": "https://www.instagram.com/p/DavkCprEUQY/",
     "blurb": "In July, midway through his second season with the Yankees, the former Husky was among baseball’s pitching leaders and earned a spot on the All-Star roster."
    },
    {
     "slug": "transamerica-trail-biking-across-america",
     "link": "https://news.northeastern.edu/2026/06/23/transamerica-trail-biking-across-america/",
     "title": "4,200 miles by bike, on the kindness of strangers",
     "original": "What a 4,200-mile bike trek across US taught this NU student",
     "date": "2026-06-23",
     "views": 1173,
     "likes": 326,
     "instagram": "https://www.instagram.com/p/DZ-aUsYjF4P/",
     "blurb": "Between semesters, Tim Milich biked 4,200 miles across the U.S. on the TransAmerica Trail, and found strangers ready to help him along the way.",
     "layout": {
      "preset": "Top Left Corner",
      "focus": [
       0.46,
       0.5
      ]
     }
    },
    {
     "slug": "northeastern-runner-ajay-haridasse-boston-marathon",
     "link": "https://news.northeastern.edu/2026/04/24/northeastern-runner-ajay-haridasse-boston-marathon/",
     "title": "Two strangers helped him to the marathon finish",
     "original": "Northeastern runner reflects on his viral marathon moment",
     "date": "2026-04-24",
     "views": 3652,
     "likes": 2911,
     "instagram": "https://www.instagram.com/p/DXhuvztGp0F/",
     "blurb": "Ajay Haridasse collapsed yards from the Boston Marathon finish in April. Two runners helped him across, and two days later he was back at his co-op."
    },
    {
     "slug": "northeastern-womens-ice-hockey-frozen-four-2026",
     "link": "https://news.northeastern.edu/2026/03/16/northeastern-womens-ice-hockey-frozen-four-2026/",
     "title": "Women’s hockey reached the Frozen Four",
     "original": "Northeastern women’s ice hockey team advances to Frozen Four",
     "date": "2026-03-16",
     "views": 692,
     "likes": 1026,
     "instagram": "https://www.instagram.com/p/DV_QI41DDyX/",
     "blurb": "The Huskies beat Minnesota in March to reach the Frozen Four, their fourth semifinal in six years. Their title run ended against Ohio State.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.42,
       0.5
      ]
     }
    },
    {
     "slug": "huskies-ncaa-baseball-tournament-2026",
     "link": "https://news.northeastern.edu/2026/06/01/huskies-ncaa-baseball-tournament-2026/",
     "title": "Baseball capped a historic season",
     "original": "Thrilling Northeastern baseball season comes to a close",
     "date": "2026-06-01",
     "views": 1133,
     "likes": null,
     "blurb": "The Huskies won back-to-back conference titles for the first time and made consecutive NCAA Tournaments for the first time since 1972 and 1973.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.45,
       0.5
      ]
     }
    }
   ]
  }
 ]
};
