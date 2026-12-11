// The seven 2026 carousels, ten stories each: the five the editors selected for the carousel ("2026 recap stories", Dec. 2026),
// then their "more stories for website" picks, then the most-read 2026 stories in the category not already used.
// headline: the cover's headline (Mosaic and Grid covers); name is the category, used for the tab and the older covers.
// title and blurb: the slide's heading and paragraph, written for the recap (looking back); original is the story's own headline.
// layout: a text position (and optionally photo focus) set by hand where the automatic layout covered the subject.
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
     "slug": "applications-surge-2026",
     "link": "https://news.northeastern.edu/2026/02/24/applications-surge-2026/",
     "title": "Co-op and global campuses drew a surge of applicants",
     "original": "Northeastern’s co-ops, global network are biggest draws for applicants",
     "date": "2026-02-24",
     "views": 4616,
     "likes": null,
     "blurb": "Applications surged again in February. Students and parents pointed to co-op, career outcomes and the global campus network as the draw."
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
     "slug": "sea-tac-airport-ai-chatbot",
     "link": "https://news.northeastern.edu/2026/12/08/sea-tac-airport-ai-chatbot/",
     "title": "Students built an AI chatbot to ease airport congestion",
     "original": "A student-designed AI chatbot could mitigate airport runway congestion",
     "date": "2026-12-08",
     "views": 75,
     "likes": null,
     "blurb": "Seattle students built a prototype AI chatbot for Sea-Tac airport. It turns runway data such as taxi times and gate availability into answers in seconds."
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
     "blurb": "Ray Shurtleff had just started a co-op at the National Archives in 1963. At 21, he ended up working on the Warren Commission’s investigation."
    },
    {
     "slug": "piraeus-bank-co-op-greece",
     "link": "https://news.northeastern.edu/2026/05/15/piraeus-bank-co-op-greece/",
     "title": "A co-op made smart moves at a Greek bank",
     "original": "This co-op made some smart moves at a Greek bank",
     "date": "2026-05-15",
     "views": 922,
     "likes": null,
     "blurb": "On co-op at Piraeus Bank in Greece, Rowan Frew warned of a risky international loan and made a small profit betting on currency."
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
     "blurb": "Graduate Brian Gellman opens his pitch for the Nook toothbrush holder with an unpleasant science lesson about what ends up on your toothbrush."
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
     "blurb": "The Women Who Empower Innovator Awards named 34 recipients in August. In six years the awards have invested more than $2.3 million in ventures."
    },
    {
     "slug": "entrepreneur-tips-advice-from-graduates",
     "link": "https://news.northeastern.edu/2026/08/25/entrepreneur-tips-advice-from-graduates/",
     "title": "Alumni founders shared what they learned",
     "original": "How Northeastern prepared these graduates for entrepreneurial success",
     "date": "2026-08-25",
     "views": 1482,
     "likes": null,
     "blurb": "At a leadership retreat in August, alumni founders traded lessons from ventures that ranged from growing vegetable greens to growing audiences."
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
     "blurb": "Alan McKim started Clean Harbors in 1980 with one truck and $350. In October the new entrepreneur-in-residence told how it became a multi-billion-dollar company."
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
     "slug": "string-theory-neuron-connections",
     "link": "https://news.northeastern.edu/2026/01/07/string-theory-neuron-connections/",
     "title": "String theory solved a mystery of the brain’s wiring",
     "original": "How string theory helped solve a mystery of the brain’s architecture",
     "date": "2026-01-07",
     "views": 5653,
     "likes": null,
     "blurb": "Network scientists borrowed the math of string theory to solve a long-standing mystery about how the brain’s neurons are wired together."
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
     "slug": "complex-networks-physics-honor",
     "link": "https://news.northeastern.edu/2026/01/15/complex-networks-physics-honor/",
     "title": "Europe’s physicists honored a pioneer of epidemic modeling",
     "original": "He’s been knighted by Italy, and now has another feather in his cap",
     "date": "2026-01-15",
     "views": 458,
     "likes": null,
     "blurb": "The European Physical Society honored Alessandro Vespignani in January for the physics behind models of how diseases such as COVID-19 and Ebola spread."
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
     "slug": "gratitude-expression-research",
     "link": "https://news.northeastern.edu/2026/09/02/gratitude-expression-research/",
     "title": "It matters who hears you say “thank you”",
     "original": "Who hears you say “thank you”? It matters more than you might think",
     "date": "2026-09-02",
     "views": 3709,
     "likes": null,
     "blurb": "Northeastern researchers found that people who watch someone say “thank you” become more willing to work with that person themselves."
    },
    {
     "slug": "intrinsic-motivation-at-work-burnout-research",
     "link": "https://news.northeastern.edu/2026/03/18/intrinsic-motivation-at-work-burnout-research/",
     "title": "Motivated employees were handed more work",
     "original": "Motivated employees get tasked with more work, study finds",
     "date": "2026-03-18",
     "views": 3629,
     "likes": null,
     "blurb": "Managers hand more work to the employees they see as most motivated, assuming they will enjoy it, Northeastern research found in March."
    },
    {
     "slug": "meditation-benefits-mindfulness",
     "link": "https://news.northeastern.edu/2026/09/01/meditation-benefits-mindfulness/",
     "title": "Five insights about where your attention goes",
     "original": "Where did your attention go? Five insights about changing your mind",
     "date": "2026-09-01",
     "views": 2958,
     "likes": null,
     "blurb": "Northeastern experts shared five insights into what happens when you slow down, and how meditation can change the way everyday life feels."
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
      "preset": "Bottom"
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
     "blurb": "Arts and design professors built an AI “mediator” that summarizes live discussions, so classes in Boston and Oakland could work as one room."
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
     "blurb": "Anthropic, OpenAI and SpaceX all moved toward going public in June. Together they were expected to command valuations rarely seen in public markets."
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
     "blurb": "Northeastern University London was named University of the Year at the 2026 Multicultural Apprenticeship Awards, ahead of seven other finalists."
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
     "blurb": "Oakland marked its new four-year engineering and design degree in November with a pumpkin launch, the catapults built by students and judged by industry."
    },
    {
     "slug": "columbus-ave-new-dorm-groundbreaking",
     "link": "https://news.northeastern.edu/2026/02/03/columbus-ave-new-dorm-groundbreaking/",
     "title": "Boston broke ground on a 23-story residence hall",
     "original": "In a celebration of partnerships, Mayor Wu joined President Aoun to mark the beginning of a new 23-story residence hall taking shape",
     "date": "2026-02-03",
     "views": 4313,
     "likes": null,
     "blurb": "Mayor Michelle Wu joined President Aoun in February to break ground on a 23-story residence hall at 840 Columbus Ave."
    },
    {
     "slug": "eight-oakland-students-full-scholarship",
     "link": "https://news.northeastern.edu/2026/08/31/eight-oakland-students-full-scholarship/",
     "title": "Eight Oakland students won full scholarships",
     "original": "Northeastern awards full scholarships to accomplished Oakland students",
     "date": "2026-08-31",
     "views": 4587,
     "likes": null,
     "blurb": "Eight Oakland-area high school seniors won the Northeastern Oakland Opportunity Scholarship, which covers full tuition, housing, food and fees."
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
     "slug": "newborn-brain-scans-research",
     "link": "https://news.northeastern.edu/2026/11/25/newborn-brain-scans-research/",
     "title": "The littlest research subjects helped explain infant brains",
     "original": "The littlest and cutest research subjects help explain infant brains",
     "date": "2026-11-25",
     "views": 580,
     "likes": null,
     "blurb": "The BEANIE study follows women in late pregnancy, then scans their newborns’ brains at two to four weeks old while the babies sleep."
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
     "slug": "olympic-hockey-team-graduates-gold-2026",
     "link": "https://news.northeastern.edu/2026/02/19/olympic-hockey-team-graduates-gold-2026/",
     "title": "Four Huskies won Olympic gold with Team USA",
     "original": "Husky pride shines as four Northeastern grads on Team USA win Olympic gold",
     "date": "2026-02-19",
     "views": 3460,
     "likes": null,
     "blurb": "Four Northeastern graduates won Olympic gold with the U.S. women’s hockey team in February as fans watched from the Curry Student Center."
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
     "slug": "schwarzman-scholars-2026",
     "link": "https://news.northeastern.edu/2026/03/27/schwarzman-scholars-2026/",
     "title": "Two grads were named Schwarzman Scholars",
     "original": "These globe-trotting grads will study in China as Schwarzman Scholars",
     "date": "2026-03-27",
     "views": 1071,
     "likes": null,
     "blurb": "Graduates Su Cizem and Debbie Madueke were named Schwarzman Scholars, a fellowship based at Tsinghua University in Beijing.",
     "layout": {
      "preset": "Bottom",
      "focus": [
       0.3,
       0.5
      ]
     }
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
     "slug": "ai-career-amazon-graduate",
     "link": "https://news.northeastern.edu/2026/07/22/ai-career-amazon-graduate/",
     "title": "A childhood tinkerer now builds AI at Amazon",
     "original": "Northeastern graduate finds success and comfort in computer codes",
     "date": "2026-07-22",
     "views": 725,
     "likes": null,
     "blurb": "At 12, Surya Sai Brahmendra Ramoju took apart his brother’s computer to see how it worked. He now builds AI at Amazon in Boston."
    }
   ]
  }
 ]
};
