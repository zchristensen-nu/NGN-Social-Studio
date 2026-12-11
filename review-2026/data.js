// The seven 2026 carousels: the five stories the editors selected for each category ("2026 recap stories", Dec. 2026), in their order.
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
   "para": "From the Scottish Parliament to an Ecuadorian cloud forest, five co-ops from the year.",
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
    }
   ]
  },
  {
   "key": "entrepreneurship",
   "name": "Entrepreneurship",
   "para": "Five founders and ventures from Northeastern that stood out this year.",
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
    }
   ]
  },
  {
   "key": "research",
   "name": "Research",
   "para": "Five discoveries and honors from Northeastern researchers this year.",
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
    }
   ]
  },
  {
   "key": "ai",
   "name": "AI",
   "para": "From ChatGPT’s goblins to kill switches, five AI stories from the year.",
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
    }
   ]
  },
  {
   "key": "health",
   "name": "Health & Wellness",
   "para": "From axolotls to ashwagandha, five health findings from Northeastern researchers.",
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
    }
   ]
  },
  {
   "key": "grad",
   "name": "Graduate Spotlight",
   "para": "Five graduates and students who made headlines this year.",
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
    }
   ]
  }
 ]
};
