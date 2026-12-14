export interface ScriptPart {
  label: string;
  text: string;
}

export interface ScriptEntry {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  instagramHandle: string;
  instagramUrl: string;
  background: 'white' | 'lavender';
  parts: ScriptPart[];
}

export interface WritingCard {
  title: string;
  description: string;
  meta?: string;
  buttonLabel: string;
  url: string;
}

export interface AnalysisBlock {
  type: 'paragraph' | 'bullets' | 'numbered' | 'quote' | 'callout';
  label?: string;
  text?: string;
  items?: string[];
  quotes?: string[];
}

export interface AnalysisCard {
  id: string;
  number: string;
  heading: string;
  preview: string;
  blocks: AnalysisBlock[];
}

export const HERO_CONTENT = {
  name: 'Harshika Gahlot',
  headline:
    "A final-year student, figuring out what I'd actually love to do, and testing it with real work.",
  subline: "I haven't worked as a scriptwriter before. These are my first attempts.",
  ctaLabel: 'Read the scripts',
};

export const ABOUT_CONTENT = {
  paragraphs: [
    "I'm a final-year B.Tech student, and I realised early that a coding career isn't for me. I know that might sound late, but I'd rather figure it out now than never.",
    "I want to earn money through skills I actually enjoy, so I'm experimenting with different things to find out what those are.",
    "I'll be honest: I have no experience in scriptwriting. But I wanted to try, so I made three scripts and studied Ayushman's YouTube and Instagram content to understand how he presents ideas, structures his videos and connects with his audience.",
    "I also love managing things, so I'm curious about what a creative strategist's work really looks like. I'm looking for an internship or a role that helps me learn that.",
  ],
  processTitle: 'How I write',
  processParagraphs: [
    "When I work on an Instagram business script, I first look for what makes the business interesting. It could be an ordinary product presented in an unusual way, a small twist in how something is made or sold, or an experience people might not have seen before. I want the opening to make someone curious enough to stop scrolling.",
    "Then I explain what the business actually does, what makes people like it and why the idea might work in India. I try to keep the explanation simple, build towards a closing thought and give viewers a reason to engage. I don't want the script to feel like someone is just listing facts about a business.",
  ],
};

export const SCRIPTS_INTRO = {
  label: 'INSTAGRAM SCRIPT SAMPLES',
  heading: "Three business ideas I'd love to bring to your Instagram.",
  description:
    'These are three sample scripts I prepared for this application, inspired by the business-feature videos on your Instagram page. I explored each business, looked for what makes its idea different, and thought about how I could present it to an Indian audience in a short video.',
  subline:
    'Three businesses. Three different ideas. My first attempt at your format.',
};

export const SCRIPTS: ScriptEntry[] = [
  {
    id: 'scripts',
    label: 'SCRIPT 1 OF 3',
    title: 'TEAMO, Thailand',
    subtitle: 'A fruit tea you can eat first and sip after.',
    instagramHandle: '@teamo_thailand',
    instagramUrl: 'https://www.instagram.com/teamo_thailand/',
    background: 'white',
    parts: [
      {
        label: 'OPENING LINE',
        text: "Why hasn't anyone tried this in India yet?",
      },
      {
        label: '1. INTRODUCTION',
        text: "In Thailand, this fresh fruit tea shop called TEAMO sells its signature product as fruit tea, packed full of mixed fruits in a big can, lightly sweetened with real fruit taste. So customers can eat the fruit, then sip the tea. It's a fresh and fun, lighter way to enjoy a drink.",
      },
      {
        label: "2. WHAT'S INSIDE",
        text: 'The tea is a light tea base mixed with lots of real fruits instead of syrup, and they have flavors like watermelon, apple, mango, green grape with cream cheese and fresh longan juice.',
      },
      {
        label: '3. HOW CUSTOMERS BUY',
        text: 'Customers visit their shop in Pattaya for fresh fruit drinks and others order in bulk and get it shipped across Thailand in cold truck.',
      },
      {
        label: '4. THE OFFER',
        text: 'They also have this amazing offer of getting a free cold truck delivery on ordering 20 drinks, making customers order more in bulk.',
      },
      {
        label: '5. CONCLUSION',
        text: 'So not only is this product light, but it is also a fresher choice than a regular sugary drink.',
      },
      {
        label: 'CLOSING THOUGHT',
        text: "Sometimes a good idea doesn't have to be completely different. Fruit and tea were both already popular, and someone simply put them together in one can. It's fresh, it's simple, and it's just two existing ideas combined.",
      },
      {
        label: 'CALL TO ACTION',
        text: 'Follow me for more such business ideas.',
      },
    ],
  },
  {
    id: 'script-2',
    label: 'SCRIPT 2 OF 3',
    title: 'Marlén, South Korea',
    subtitle: 'A bouquet built around a soft toy.',
    instagramHandle: '@marlen.flowers.ansan',
    instagramUrl: 'https://www.instagram.com/marlen.flowers.ansan/',
    background: 'lavender',
    parts: [
      {
        label: 'OPENING LINE',
        text: "If you really want to make your girlfriend or the girls in your life happy, this is a gift worth giving. And it's worth trying in India.",
      },
      {
        label: '1. INTRODUCTION',
        text: 'In South Korea, there is a flower shop called Marlén that makes trendy bouquets, the kind you usually see on Pinterest. Instead of a simple bunch of flowers, they build the bouquet around one center-of-attention piece.',
      },
      {
        label: '2. WHAT THEY ACTUALLY DO',
        text: 'They place a cute soft toy in the center and surround it with flowers of the same color. A pink toy gets pink flowers, and a blue toy gets blue and purple flowers. They finish it with soft wrapping and lace, so the whole bouquet looks aesthetic.',
      },
      {
        label: '3. WHY CUSTOMERS LOVE IT',
        text: 'It gives a very cute, happy vibe. Boyfriends buy it for their girlfriends, and even girls buy it for themselves. The person gets flowers and a soft toy in one gift.',
      },
      {
        label: '4. HOW TO TRY IT IN INDIA',
        text: 'You just need a soft toy and similar color flowers. Buy the soft toy from a gift or toy shop and the flowers from a flower shop. Keep one specific color for the toy and keep similar flowers around it, and you can form this beautiful bouquet. A small soft toy costs around ₹150 to ₹300, and the flowers around ₹250 to ₹600. So the whole bouquet could cost roughly ₹500 to ₹1,000 to make. Because it looks aesthetic, it could sell for around ₹1,200 to ₹2,000, which leaves a good profit.',
      },
      {
        label: 'CLOSING THOUGHT',
        text: "Sometimes a good idea doesn't have to be completely different. Bouquets and soft toys were both already popular gifts, and someone simply merged the two. It's cute, it's simple, and it's just two existing ideas combined.",
      },
      {
        label: 'CALL TO ACTION',
        text: 'Follow me for more such business ideas.',
      },
    ],
  },
  {
    id: 'script-3',
    label: 'SCRIPT 3 OF 3',
    title: 'Trizza, Armenia',
    subtitle: 'Three mini pizzas in one order.',
    instagramHandle: '@trizza_pizza_',
    instagramUrl: 'https://www.instagram.com/trizza_pizza_/',
    background: 'white',
    parts: [
      {
        label: 'OPENING LINE',
        text: 'Someone should definitely start this in India, because this idea is going to really work.',
      },
      {
        label: '1. INTRODUCTION',
        text: 'In Armenia, there is a pizzeria called Trizza that asks one question: is one flavor ever enough? Normally, when we order a pizza, we get one flavor in one square box. Here, every order comes with three 15 centimeter mini pizzas.',
      },
      {
        label: '2. WHAT THEY ACTUALLY DO',
        text: "You can choose three different flavors, or triple your favorite. The pizzas come in a long, rectangular yellow box, with sauces on the side. So it's one order, three experiences.",
      },
      {
        label: '3. WHY CUSTOMERS LOVE IT',
        text: "The small pizzas look cute, and every bite is a different taste. The yellow box itself is different, so people feel like they're getting something special and not just a regular pizza order.",
      },
      {
        label: '4. HOW CUSTOMERS BUY',
        text: 'Customers can go to their website and build their own triple, choosing which three mini pizzas they want.',
      },
      {
        label: '5. WHY IT COULD WORK IN INDIA',
        text: 'This idea is simple: smaller pizzas, a long box, three flavors in one order. People will like the taste, but they will also be curious about the idea itself, and that makes them want to try it.',
      },
      {
        label: 'CLOSING THOUGHT',
        text: "Sometimes a good idea doesn't have to be completely different. Pizza was already popular, and someone simply changed the size and the box. It's simple, and it's just an old idea in a new way.",
      },
      {
        label: 'CALL TO ACTION',
        text: 'Follow me for more such business ideas.',
      },
    ],
  },
];

export const SCRIPTS_FOOTER_NOTES = {
  mediaCredit: 'Videos and photos belong to the businesses.',
  draftingNote:
    'The ideas, business selection, and direction are mine; I also used Claude to help organise and draft some of the wording, which I then reviewed and edited.',
};

export const YOUTUBE_ANALYSIS_CONTENT = {
  label: 'YOUTUBE ANALYSIS',
  heading: 'YouTube Analysis',
  channelHandle: '@AyushmanPandita',
  channelUrl: 'https://www.youtube.com/@AyushmanPandita',
  intro:
    "Personal observations after studying Ayushman Pandita's YouTube content — paying attention to how he starts his videos, involves viewers, demonstrates AI tools, and closes.",
  cards: [
    {
      id: 'how-he-starts',
      number: '01',
      heading:
        "He didn't start by explaining AI. He started with a child watching cartoons.",
      preview:
        'How he opens his videos — from direct value hooks to a real-life moment with AI-generated cartoons.',
      blocks: [
        {
          type: 'paragraph',
          text: 'I noticed that he uses different ways to begin his videos:',
        },
        {
          type: 'bullets',
          items: [
            'Sometimes he starts with a direct hook that tells viewers what they are going to learn or what value they will get from watching.',
            'Sometimes he starts with a relatable everyday problem or situation.',
            'He also uses personal experiences or small stories and then connects them to the topic.',
            'Sometimes he asks viewers a question to make them think or participate.',
          ],
        },
        {
          type: 'callout',
          label: 'An example that stayed with me',
          text: "In a video about AI-generated cartoons, he shared a personal experience of visiting a relative's house and seeing a child watching cartoons. He realised that the cartoons were AI-generated. He then asked the child's parents whether they knew that, and they didn't.",
        },
        {
          type: 'paragraph',
          label: 'Why I found this interesting',
          text: 'He used a very ordinary real-life situation to demonstrate how realistic AI-generated content has become. Instead of beginning with a technical explanation of AI, he connected the topic to something people could encounter in everyday life.',
        },
      ],
    },
    {
      id: 'how-he-involves-viewers',
      number: '02',
      heading: "Watching isn't enough. He gives people a reason to participate.",
      preview:
        'Questions, comment prompts, opening tasks, gifts, and Zoom opportunities that turn viewers into participants.',
      blocks: [
        {
          type: 'paragraph',
          text: "I noticed that he doesn't always treat the audience as passive viewers:",
        },
        {
          type: 'bullets',
          items: [
            'He asks questions and sometimes asks people to answer in the comments.',
            'Sometimes he gives viewers a task or challenge at the beginning of a video.',
            'In some videos, he mentions gifts or opportunities for selected viewers.',
            'He also mentions opportunities for people to have a personal Zoom meeting or conversation with him.',
          ],
        },
        {
          type: 'paragraph',
          text: "I remember him mentioning that a group of people could get an opportunity to meet him — possibly around ten or more people, though I don't remember the exact number.",
        },
        {
          type: 'paragraph',
          text: 'These small interactions give viewers a concrete reason to participate rather than simply watching the video from start to finish.',
        },
      ],
    },
    {
      id: 'practical-ai-demonstrations',
      number: '03',
      heading:
        "He doesn't just tell you what an AI tool does. He opens it and shows you.",
      preview:
        'Live demonstrations, practical techniques, actual outputs, and free resources instead of dry theory.',
      blocks: [
        {
          type: 'paragraph',
          text: "This is one of the most noticeable parts of his content. He doesn't only talk about AI tools or explain their features theoretically. He opens the tools, uses them, demonstrates the steps, and shows the actual output.",
        },
        {
          type: 'paragraph',
          text: 'I personally find this more interesting as a viewer because I can see what happens when someone actually uses the tool, rather than just listening to someone describe what it can do.',
        },
        {
          type: 'bullets',
          label: 'What I noticed',
          items: [
            'He explains AI tools and their features.',
            'He demonstrates how to use them.',
            'He shares practical techniques and tricks that viewers can try themselves.',
            'He shows outputs and results instead of relying only on theory.',
            'He often shares free tools or resources that can be useful, particularly for students and people who are learning AI.',
          ],
        },
        {
          type: 'paragraph',
          text: "His content is mainly about AI, but it doesn't feel like a boring technical lecture. The practical demonstrations, examples, and way of explaining things make it easier to follow.",
        },
        {
          type: 'callout',
          label: 'My impression (observation, not a confirmed fact)',
          text: 'I also got the impression that he or his team may first explore and understand the tools before recording, because he seems comfortable demonstrating them. This is my personal inference from watching his videos, not something I know about his actual preparation process.',
        },
      ],
    },
    {
      id: 'comment-section-observation',
      number: '04',
      heading: 'One comment from a 15-year-old genuinely surprised me.',
      preview:
        'What I noticed in his comment section — young viewers learning AI, and one particular comment about building an AI startup.',
      blocks: [
        {
          type: 'paragraph',
          text: 'While going through the comments on his videos, I noticed young viewers, including people around 15 or 16 years old, saying that they were learning AI through his videos. Some thanked him for teaching them, while others talked about the things they were trying to build.',
        },
        {
          type: 'callout',
          label: 'The comment that stood out',
          text: 'One particular comment mentioned a 15- or 16-year-old building an AI startup.',
        },
        {
          type: 'paragraph',
          label: 'My reaction',
          text: "I was genuinely surprised when I saw that. I didn't expect someone that young to already be learning AI and trying to build something with it. (Of course, not every young commenter was building a startup — this was one particular comment I noticed.)",
        },
        {
          type: 'paragraph',
          text: 'It made me think about how accessible practical AI education can become when someone explains things in a way that younger viewers can understand and encourages them to experiment.',
        },
      ],
    },
    {
      id: 'beyond-teaching',
      number: '05',
      heading: "There's more happening in the video than just teaching.",
      preview:
        'How educational demos, the Hustle course, and the Future School community sit together inside the same video.',
      blocks: [
        {
          type: 'paragraph',
          text: 'I also noticed that the videos are not only about explaining AI tools.',
        },
        {
          type: 'paragraph',
          text: 'At different points, he promotes his Hustle course and mentions things connected to it, such as coupon codes and results or outcomes associated with people who have taken the course.',
        },
        {
          type: 'paragraph',
          text: 'He also directs viewers towards his Future School community.',
        },
        {
          type: 'paragraph',
          text: 'Watching this showed me how educational content, course promotion, and community-building can exist together within the same video.',
        },
      ],
    },
    {
      id: 'ending-pattern',
      number: '06',
      heading: 'Even the ending has a pattern.',
      preview:
        'Viewer questions, callbacks to the opening, community invites, and his recurring closing lines.',
      blocks: [
        {
          type: 'paragraph',
          text: 'I noticed several recurring elements in his endings:',
        },
        {
          type: 'bullets',
          items: [
            'He sometimes asks viewers where they are from and what they do.',
            'He asks questions such as "आप AI क्यों सीखना चाहते हो?" and encourages people to answer in the comments.',
            'He mentions opportunities such as personal Zoom meetings or mentoring around AI hacks.',
            'He invites viewers to join the Future School community.',
            'Sometimes he returns to a task, question, or surprise that he introduced at the beginning.',
            'He talks about what he is building or what viewers can expect in upcoming videos.',
          ],
        },
        {
          type: 'quote',
          label: 'Recurring closing lines I noticed',
          quotes: [
            '"Keep hustling and keep making money."',
            '"Keep hustling, keep learning AI and keep making money."',
          ],
          text: 'The first line appears regularly as a recognisable closing, and in one video I also noticed the longer version with "keep learning AI."',
        },
      ],
    },
    {
      id: 'long-form-approach',
      number: '07',
      heading:
        "If I were given a long-form video, this is how I'd approach it.",
      preview:
        "I haven't written a complete long-form YouTube script yet — here is the research and tool-testing process I would follow.",
      blocks: [
        {
          type: 'callout',
          label: 'To be clear upfront',
          text: "I have not created a complete long-form YouTube script yet, and I don't want this portfolio to suggest otherwise. However, after observing his content, I have started thinking about how I would approach such a task if given the opportunity.",
        },
        {
          type: 'numbered',
          label: 'My proposed process',
          items: [
            'First, discuss the topic with Ayushman and understand what he wants the video to communicate.',
            'Understand the audience and the purpose of the video.',
            'Suggest possible topics if needed, especially topics that are currently gaining attention and would be useful for viewers.',
            'Once a topic is selected, research it properly.',
            "Explore the relevant AI tools myself instead of writing about tools I haven't tried.",
            'Test different features, understand how the tools work, see what outputs they produce, and identify what actually works.',
            'Build the script around the actual process, experiments, findings, and results.',
            'Organise the information into a clear sequence so the viewer can follow along.',
            'Share the script and research with Ayushman, get feedback, and make revisions.',
          ],
        },
      ],
    },
  ] as AnalysisCard[],
  takeaway: {
    heading: 'My personal takeaway',
    text: 'I noticed that good AI content is not simply about listing tools or explaining features. It involves finding an interesting way to introduce a topic, making the explanation relatable, showing people what is actually possible, and giving viewers a reason to participate or try things themselves.',
  },
};

export const WRITING_CONTENT = {
  heading: 'Other writing',
  cards: [
    {
      title: 'I Built an Auto-Reply Workflow in n8n Without Paying for an AI API',
      description:
        'I built an automated onboarding email workflow using n8n, Ollama and Gmail. The post covers how I built it, the problems I encountered and what I learned while testing the workflow.',
      meta: '5 reactions and 1 comment.',
      buttonLabel: 'Read the post',
      url: 'https://dev.to/harshika_gahlot_06a853c7e/i-built-an-auto-reply-workflow-in-n8n-without-paying-for-an-ai-api-39cg',
    },
    {
      title: 'My blog, productandperspective.blogspot.com',
      description: 'I also write product analyses.',
      buttonLabel: 'Visit the blog',
      url: 'https://productandperspective.blogspot.com',
    },
  ] as WritingCard[],
};

export const CONTACT_CONTENT = {
  heading: "Let's talk",
  text: "Thank you for reading. I'd love to work on scripts with you.",
  email: 'harshikagahlot01@gmail.com',
  devCommunity: 'https://dev.to/harshika_gahlot_06a853c7e',
  closingName: 'Harshika Gahlot',
};
