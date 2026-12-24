/**
 * Blog posts live here. To add a new post, copy the object below, give it a new
 * slug, put its images in public/blog/<slug>/, and rewrite the slides.
 *
 * Text markup you can use inside slide text:
 *   *italic*   **bold**   ~~coral text~~
 *   {{lavender highlight}}   ((salmon highlight))   [[coral highlight]]
 */

export type Chart =
  /** Tap between options; a row of "jars" and a % bar change. */
  | { type: "jars"; caption: string; options: { label: string; count: number; value: number }[] }
  /** A ring that fills up to `value` percent. */
  | { type: "ring"; value: number; prefix?: string; suffix?: string; label: string }
  /** Tap between options to see a different result word. */
  | { type: "switch"; prompt?: string; options: { label: string; result: string }[] }
  /** A balance that tips toward the heavier (bigger) side when tapped. */
  | { type: "balance"; left: string; right: string; prompt?: string }
  /** A big number that counts up, with one dot per unit. */
  | { type: "count"; value: number; suffix: string; label: string };

export type Slide = (
  | {
    kind: "cover";
    number: string;
    title: string[];
    years: string;
    /** Where the year note sits next to the title (default: bottom) */
    yearsAt?: "top" | "bottom" | "above";
    hook: string;
  }
  | {
    kind: "timeline";
    label: string;
    rows: { big: string; text: string; tone: "ink" | "coral" | "torn" }[];
    note: string;
    lead: string;
    text: string;
    /** Size of the big words in the left column (default 140) */
    bigSize?: number;
  }
  | {
    kind: "reveal";
    before: { note: string; text: string };
    after: { note: string; text: string; aside: string };
    prompt: string;
  }
  | { kind: "stack"; label: string; lines: string[]; note: string; lead: string; text: string }
  | {
    kind: "question";
    n: number;
    q: string;
    headline: string;
    body?: string;
    groups?: string[][];
    chart?: Chart;
    note?: string;
  }
  | { kind: "takeaway"; lines: string[]; text?: string; note: string }
) & {
  /** Dark plum background (true) or cream (false). Each kind has its own default. */
  dark?: boolean;
};

export type Post = {
  slug: string;
  /** "Deep dive" label and its number, shown as "Deep dive No. 13" */
  kind: string;
  number: string;
  /** Short name, used as the card title */
  title: string;
  /** Title used in Google results and when the link is shared */
  seoTitle: string;
  /** The first lines of the post */
  headline: string;
  summary: string;
  readMinutes: number;
  tags: string[];
  linkedinUrl: string;
  cover: string;
  /** The original LinkedIn carousel images, in order */
  images: string[];
  slides: Slide[];
  /** Use the extra-heavy display font for the big headings */
  heavy?: boolean;
  /** The full text, one paragraph per entry. Starts with the lead, ends with the takeaway. */
  article: string[];
};

const dir = "/blog/trader-joes";
const cocaDir = "/blog/cocacola";
const ikeaDir = "/blog/ikea";
const nikeDir = "/blog/nike";
const costcoDir = "/blog/costco";
const ferrariDir = "/blog/ferrari";
const clippyDir = "/blog/clippy";
const cpepsiDir = "/blog/cpepsi";
const spotifyDir = "/blog/spotify";

const RAW_POSTS: Post[] = [
  {
    slug: "spotify-wrapped",
    kind: "Deep dive",
    number: "19",
    title: "Spotify Wrapped",
    seoTitle: "Spotify Wrapped: when your data feels like your identity",
    headline:
      "Spotify Wrapped doesn't spread because people love statistics. It spreads because the stats feel like a picture of who you are.",
    summary:
      "From a 2016 recap to 200 million users in a day. Why data feels shareable when it works as a mirror, not a report.",
    readMinutes: 3,
    tags: [
      "BehaviouralScience",
      "ConsumerPsychology",
      "ProductStrategy",
      "GrowthMarketing",
      "Branding",
    ],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${spotifyDir}/s1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${spotifyDir}/s${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        dark: true,
        number: "19",
        title: ["Spotify", "Wrapped"],
        years: "2016 — now",
        yearsAt: "above",
        hook: "What happens when your data becomes your identity?",
      },
      {
        kind: "timeline",
        dark: true,
        label: "What actually happened",
        rows: [
          { big: "2016", text: "Spotify launches Wrapped, a personal recap of your year.", tone: "ink" },
          { big: "2022", text: "Over 156 million users open theirs.", tone: "coral" },
          { big: "2025", text: "200 million users engage in the first 24 hours.", tone: "torn" },
        ],
        note: "your data. their billboard.",
        lead: "Spotify frames it as identity.",
        text: "A senior marketing exec called Wrapped its yearly spotlight on how people see themselves.",
      },
      {
        kind: "reveal",
        dark: true,
        before: { note: "what it seemed to offer", text: "Want a *yearly* {{recap?}}" },
        after: {
          note: "what it was really asking",
          text: "Will you *show* us ((who you are?))",
          aside: "(that's a mirror, not a recap)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        dark: true,
        label: "You already knew these",
        lines: ["{{Press play.}}", "Skip a few.", "{{Hit repeat.}}", "~~Post it?~~"],
        note: "...who's watching?",
        lead: "Listening is private.",
        text: "Most of what you play never leaves your headphones. Wrapped turns it into something you can show.",
      },
      {
        kind: "question",
        dark: true,
        n: 1,
        q: "Does it show who you are?",
        headline: "Your stats feel like you.",
        body: "Wrapped turns plays into a picture of you. People like understanding themselves, and a list of top songs feels like a mirror. That's **self-concept**.",
      },
      {
        kind: "question",
        dark: true,
        n: 2,
        q: "Does it make you feel special?",
        headline: "Different ≠ alone.",
        body: "It says you listen to an artist more than most people, in a format millions of others share. People want to stand out and belong at once. That's **optimal distinctiveness**.",
      },
      {
        kind: "question",
        dark: true,
        n: 3,
        q: "Did you look at theirs too?",
        headline: "Sharing ≠ just showing.",
        body: "Posting yours invites others to post theirs. We measure ourselves against friends, and look for people with the same taste. That's **social comparison**.",
        note: "finding your tribe",
      },
      {
        kind: "question",
        dark: true,
        n: 4,
        q: "Did it ever feel risky?",
        headline: "Public ≠ private.",
        body: "Wrapped invites you to share what you played, and some people feel judged or embarrassed by their list. We curate what we show. That's **self-presentation**.",
        note: "often: proud, not private",
      },
      {
        kind: "takeaway",
        dark: false,
        lines: [
          "Data isn't automatically [[yours.]]",
          "It has to feel like a *mirror*, not a [[report.]]",
        ],
        note: "(save this before your next recap)",
      },
    ],
    article: [
      "Spotify Wrapped doesn't spread because people love statistics. It spreads because the stats feel like a picture of who you are.",
      "In 2016, Spotify launched Wrapped, a personal recap of your year. By 2022, over 156 million users opened theirs. In 2025, 200 million engaged in the first 24 hours. A senior Spotify marketing exec has described it as a yearly spotlight on how people see themselves.",
      "Listening is private. Press play, skip a few, hit repeat. Most of it never leaves your headphones. Wrapped turns it into something you can show.",
      "It starts with the mirror. People like understanding themselves, and a list of top songs feels less like data and more like a portrait.",
      "Then it makes you feel special, but not alone. It tells you that you listen to an artist more than most people, in a format millions of others share. We want to stand out and belong at the same time.",
      "Posting yours invites others to post theirs. We measure ourselves against friends and look for people with the same taste.",
      "It isn't always comfortable. Some people feel judged or embarrassed by their list, so we curate what we show.",
      "Your data. Their billboard.",
      "The takeaway for anyone building a product: data isn't automatically yours. It has to feel like a mirror, not a report.",
    ],
  },
  {
    slug: "crystal-pepsi",
    kind: "Deep dive",
    number: "18",
    title: "Crystal Pepsi",
    seoTitle: "Crystal Pepsi: why a drink that doesn't look like cola fails",
    headline:
      "Crystal Pepsi didn't fail because people hated the taste. It failed because the drink didn't look like what it was.",
    summary:
      "A clear cola launched in 1992 and was gone by late 1993. Why a look that doesn't match the label costs a launch, even with $40 million behind it.",
    readMinutes: 3,
    tags: [
      "BehaviouralScience",
      "ConsumerPsychology",
      "ProductLaunch",
      "Branding",
      "Marketing",
    ],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${cpepsiDir}/cp1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${cpepsiDir}/cp${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        number: "18",
        title: ["Crystal", "Pepsi"],
        years: "1992 — 1993",
        yearsAt: "above",
        hook: "What happens when a drink doesn't look like what it is?",
      },
      {
        kind: "timeline",
        label: "What actually happened",
        rows: [
          { big: "1992", text: "Clear, caffeine-free cola goes nationwide.", tone: "ink" },
          { big: "1993", text: "Production stops by late 1993.", tone: "coral" },
          { big: "2016", text: "Returns for a limited run, after fan demand.", tone: "torn" },
        ],
        note: "clear look. unclear message.",
        lead: "Coke helped it fail on purpose.",
        text: "Its marketing chief later said Tab Clear was meant to confuse shoppers and sink both clear colas.",
      },
      {
        kind: "reveal",
        before: {
          note: "what it seemed to offer",
          text: "Want a *clearer* {{alternative?}}",
        },
        after: {
          note: "what it was really asking",
          text: "Will you *sip* a cola that ((isn't brown?))",
          aside: "(that's a mismatch, not a makeover)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        label: "You already knew these",
        lines: [
          "{{See brown.}}",
          "Expect cola.",
          "{{Take a sip.}}",
          "~~Clear cola?~~",
        ],
        note: "...since when?",
        lead: "Colour sets expectations.",
        text: "People read a drink's colour before they taste it. When the colour and the name disagree, it feels off.",
      },
      {
        kind: "question",
        n: 1,
        q: "Did the look match the label?",
        headline: "Looks make promises.",
        body: "The bottle said Pepsi. The liquid didn't look like cola. Shoppers got two signals that didn't agree. That's **expectation mismatch**.",
      },
      {
        kind: "question",
        n: 2,
        q: "Did clear mean healthy?",
        headline: "Clear ≠ better for you.",
        body: "Clear products of the early '90s were meant to signal purity. Crystal Pepsi was caffeine-free, but it wasn't a diet drink. That's the **health halo**.",
      },
      {
        kind: "question",
        n: 3,
        q: "Did a rival muddy the message?",
        headline: "Clear ≠ diet.",
        body: "Coke launched Tab Clear, a diet cola, and its marketing chief later said the aim was to make shoppers think Crystal Pepsi was diet too. That's **categorisation**.",
        note: "stocked side by side",
      },
      {
        kind: "question",
        n: 4,
        q: "What did the hype actually buy?",
        headline: "Trial ≠ loyalty.",
        body: "A $40 million campaign and a Super Bowl ad helped win about 1% of US soft drink sales in year one. Then it faded. That's the **novelty effect**.",
        note: "often: curious, not committed",
      },
      {
        kind: "takeaway",
        dark: true,
        lines: [
          "Different isn't automatically [[better.]]",
          "It has to feel like a *match*, not a [[mismatch.]]",
        ],
        note: "(save this before your next launch)",
      },
    ],
    article: [
      "Crystal Pepsi didn't fail because people hated the taste. It failed because the drink didn't look like what it was.",
      "In 1992, Pepsi took a clear, caffeine-free cola nationwide. By late 1993, production had stopped. In 2016, it came back for a limited run after fan demand.",
      "We read a drink's colour before we taste it. See brown, expect cola. When the colour and the name disagree, something feels off before the first sip.",
      "The bottle said Pepsi. The liquid didn't look like cola. Shoppers got two signals that didn't agree.",
      "Clear also seemed to promise something it didn't deliver. Clear products of the early '90s were meant to signal purity. Crystal Pepsi was caffeine-free, but it wasn't a diet drink.",
      "Then a rival muddied it further. Coke launched Tab Clear, a diet cola, and its marketing chief later said the aim was to make shoppers think Crystal Pepsi was diet too, and sink both clear colas.",
      "The hype bought curiosity, not loyalty. A $40 million campaign and a Super Bowl ad helped win about 1% of US soft drink sales in year one. Then it faded.",
      "Clear look. Unclear message.",
      "The takeaway for anyone planning a launch: different isn't automatically better. It has to feel like a match, not a mismatch.",
    ],
  },
  {
    slug: "clippy",
    kind: "Deep dive",
    number: "16",
    title: "Microsoft Clippy",
    seoTitle: "Microsoft Clippy: why help nobody asked for feels like a judgment",
    headline:
      "Clippy didn't fail because it gave bad advice. It failed because nobody asked for it.",
    summary:
      "The Office paperclip arrived in 1997 and was gone by 2007. Why help that shows up uninvited reads as a judgment, not a favour.",
    readMinutes: 3,
    tags: [
      "BehaviouralScience",
      "ConsumerPsychology",
      "UXDesign",
      "ProductDesign",
      "ProductStrategy",
    ],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${clippyDir}/cl1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${clippyDir}/cl${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        number: "16",
        title: ["Microsoft", "Clippy"],
        years: "1997 - 2007",
        yearsAt: "above",
        hook: "What happens when help shows up uninvited?",
      },
      {
        kind: "timeline",
        label: "What actually happened",
        rows: [
          { big: "1997", text: "Clippy arrives in Office 97 as the default assistant.", tone: "ink" },
          { big: "2001", text: "Office XP switches it off by default.", tone: "coral" },
          { big: "2007", text: "Removed from Office for good.", tone: "torn" },
        ],
        note: "helpful on paper. hated on screen.",
        lead: "Microsoft joked about it too.",
        text: "It sold Office XP by mocking Clippy, and a Clippy mascot even begged for his job back at the launch event.",
      },
      {
        kind: "reveal",
        before: { note: "what it seemed to offer", text: "Want some *quick* {{help?}}" },
        after: {
          note: "what it was really asking",
          text: "Can I *interrupt* you ((right now?))",
          aside: "(that's a pop-up, not a helper)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        label: "You already knew these",
        lines: ["{{Type it.}}", "Format it.", "{{Save it.}}", "~~Need help?~~"],
        note: "...who asked?",
        lead: "Familiar tasks run on autopilot.",
        text: "Advice nobody asked for doesn't feel like help. It feels like being told you're doing it wrong.",
      },
      {
        kind: "question",
        n: 1,
        q: "Did users ask for the help?",
        headline: "Offered ≠ wanted.",
        body: "Clippy popped up based on what you typed, not on whether you were stuck. Help that arrives uninvited reads as a judgment. That's **unsolicited advice**.",
      },
      {
        kind: "question",
        n: 2,
        q: "Could people make it stop?",
        headline: "Control beats convenience.",
        body: "Its own designer later said people hated it and wanted to switch it off, but couldn't see how. Help you can't dismiss starts to feel like a trap. That's **perceived control**.",
      },
      {
        kind: "question",
        n: 3,
        q: "Did it break your focus?",
        headline: "Every interruption has a price.",
        body: "A pop-up mid-sentence pulls attention off the task, then makes you rebuild your train of thought. That's the **cost of interruption**.",
        note: "it looks like you're busy",
      },
      {
        kind: "question",
        n: 4,
        q: "Why give a paperclip a face?",
        headline: "A face sets expectations.",
        body: "Give software eyes and people expect it to have manners. A cartoon that keeps butting in feels rude, not just unhelpful. That's **anthropomorphism**.",
        note: "often: rude, not wrong",
      },
      {
        kind: "takeaway",
        dark: true,
        lines: [
          "Helpful isn't automatically [[welcome.]]",
          "It has to feel like an *answer*, not an [[interruption.]]",
        ],
        note: "(save this before your next pop-up)",
      },
    ],
    article: [
      "Clippy didn't fail because it gave bad advice. It failed because nobody asked for it.",
      "In 1997, the animated paperclip arrived in Office 97 as the default assistant. By 2001, Office XP switched it off by default. By 2007, it was gone for good. Microsoft even sold Office XP by mocking Clippy, and a Clippy mascot begged for his job back at the launch event.",
      "Most of what we do in a document runs on autopilot. Type it, format it, save it. Advice nobody asked for doesn't feel like help. It feels like being told you're doing it wrong.",
      "Clippy popped up based on what you typed, not on whether you were stuck. Help that arrives uninvited reads as a judgment.",
      "It was also hard to escape. Its own designer later said people hated it and wanted to switch it off, but couldn't see how. Help you can't dismiss starts to feel like a trap.",
      "Then there was the timing. A pop-up mid-sentence pulls attention off the task and makes you rebuild your train of thought.",
      "And the face made it worse. Give software eyes and people expect it to have manners. A cartoon that keeps butting in feels rude, not just unhelpful.",
      "Helpful on paper. Hated on screen.",
      "The takeaway for anyone building a product: helpful isn't automatically welcome. It has to feel like an answer, not an interruption.",
    ],
  },
  {
    slug: "ferrari",
    kind: "Deep dive",
    number: "15",
    title: "Ferrari One Less",
    seoTitle: "Ferrari builds one car fewer than the market wants. On purpose.",
    headline:
      "Ferrari doesn't lose sales by building too few cars. It builds too few cars on purpose.",
    summary:
      "112 fewer cars delivered, and net profit still rose. Why saying no can feel like an invitation.",
    readMinutes: 3,
    tags: ["BehaviouralScience", "ConsumerPsychology", "LuxuryBranding", "Pricing", "Branding"],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${ferrariDir}/f1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${ferrariDir}/f${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        dark: true,
        number: "15",
        title: ["Ferrari", "One Less"],
        years: "1947 - now",
        hook: "What happens when a brand sells you less than you want?",
      },
      {
        kind: "timeline",
        dark: true,
        label: "What actually happened",
        rows: [
          { big: "2024", text: "{13,752} cars shipped. A record year.", tone: "ink" },
          { big: "2025", text: "{112} fewer cars delivered. On purpose.", tone: "coral" },
          { big: "2026", text: "Orders already booked into 2027.", tone: "torn" },
        ],
        note: "fewer cars. more profit.",
        lead: "The rule is said out loud.",
        text: "Ferrari's bosses keep repeating a line credited to its founder: always build one car fewer than the market wants.",
      },
      {
        kind: "reveal",
        dark: true,
        before: { note: "what it seemed to offer", text: "Want a *faster* {{car?}}" },
        after: {
          note: "what it was really asking",
          text: "Will you *wait* to be ((chosen?))",
          aside: "(that's a club, not a purchase)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        dark: true,
        label: "You already did these",
        lines: ["{{Want it.}}", "Order it.", "{{Pay for it.}}", "~~Wait years?~~"],
        note: "...and still say thank you?",
        lead: "Normal shopping runs on now.",
        text: "Ferrari turns the wait itself into part of what you're buying.",
      },
      {
        kind: "question",
        dark: true,
        n: 1,
        q: "Does less supply create more desire?",
        headline: "Hard to get = worth getting.",
        body: "We assume rare things are better, and we want them more when they might run out. That's the **scarcity principle**.",
      },
      {
        kind: "question",
        dark: true,
        n: 2,
        q: "Who decides who gets one?",
        headline: "Invited ≠ just bought.",
        body: "Special series and limited supercars are sold by invitation, usually to clients with a history with the brand. Being picked becomes part of the prize. That's **status signalling**.",
      },
      {
        kind: "question",
        dark: true,
        n: 3,
        q: "Why not just build more?",
        headline: "Volume ≠ value.",
        body: "In 2025 Ferrari delivered 112 fewer cars than the year before, yet net profit rose 5% to €1.6 billion. Each car is worth more when fewer exist. That's the **scarcity premium**.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "More cars", result: "each worth less." },
            { label: "Fewer cars", result: "each worth more." },
          ],
        },
        note: "fewer cars, fatter margins",
      },
      {
        kind: "question",
        dark: true,
        n: 4,
        q: "What does the wait do to the owner?",
        headline: "The wait is part of the product.",
        body: "Months of looking forward raise the value of the day the car arrives. We enjoy what we've waited for more, and we talk about it. That's **anticipatory utility**.",
        note: "often: the wait is the ad",
      },
      {
        kind: "takeaway",
        dark: false,
        lines: [
          "Saying no isn't automatically losing a [[sale.]]",
          "It has to feel like an *invitation*, not a [[rejection.]]",
        ],
        note: "(save this before your next launch)",
      },
    ],
    article: [
      "Ferrari doesn't lose sales by building too few cars. It builds too few cars on purpose.",
      "Its bosses keep repeating a line credited to the founder: always build one car fewer than the market wants. In 2024, Ferrari shipped a record 13,752 cars. In 2025, it delivered 112 fewer. Orders are already booked into 2027.",
      "Normal shopping runs on now. Want it, order it, get it. Ferrari turns the wait itself into part of what you're buying.",
      "It starts with scarcity. We assume rare things are better, and we want them more when they might run out. Hard to get starts to feel like worth getting.",
      "Then there's who gets one. Special series and limited supercars are sold by invitation, usually to clients with a history with the brand. Being picked becomes part of the prize.",
      "And the numbers back it up. Fewer cars in 2025, yet net profit rose 5% to €1.6 billion. Each car is worth more when fewer exist.",
      "Even the wait does work. Months of looking forward raise the value of the day the car arrives, and owners talk about it while they wait.",
      "Fewer cars. More profit.",
      "The takeaway for anyone planning a launch: saying no isn't automatically losing a sale. It has to feel like an invitation, not a rejection.",
    ],
  },
  {
    slug: "costco-hot-dog",
    kind: "Deep dive",
    number: "14",
    title: "Costco Hot Dog",
    seoTitle: "Costco's $1.50 hot dog: a promise about every other price",
    headline:
      "Costco's $1.50 hot dog isn't really a lunch deal. It's a promise about every other price in the store.",
    summary:
      "The combo launched at $1.50 in 1985 and is still $1.50. Why a price that never moves vouches for the rest.",
    readMinutes: 3,
    tags: ["BehaviouralScience", "ConsumerPsychology", "Pricing", "Retail", "Branding"],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${costcoDir}/c1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${costcoDir}/c${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        number: "14",
        title: ["Costco", "Hot Dog"],
        years: "1985 - now",
        hook: "What happens when a price refuses to move?",
      },
      {
        kind: "timeline",
        label: "What actually happened",
        rows: [
          { big: "1985", text: "Hot dog and soda combo launches at $1.50.", tone: "ink" },
          {
            big: "2024",
            text: "Membership fee rises to $65. The combo stays $1.50.",
            tone: "coral",
          },
          { big: "2025", text: "{245} million combos sold. Its best year yet.", tone: "torn" },
        ],
        note: "one price moved. one never will.",
        lead: "The rule came from the top.",
        text: "When Craig Jelinek told co-founder Jim Sinegal the combo was losing money, the reply: don't raise it. Figure it out.",
      },
      {
        kind: "reveal",
        before: { note: "what it seemed to offer", text: "Want a *cheap* {{lunch?}}" },
        after: {
          note: "what it was really asking",
          text: "Will you trust *every other* ((price in here?))",
          aside: "(that's a promise, not a promo)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        label: "You already knew these",
        lines: ["{{Rent.}}", "Bills.", "{{Groceries.}}", "~~$1.50?~~"],
        note: "...wait, still that price?",
        lead: "Everything else keeps climbing.",
        text: "A price that never moves becomes the one you remember, and it quietly vouches for the rest.",
      },
      {
        kind: "question",
        n: 1,
        q: "Was it a product, or a proof?",
        headline: "One price speaks for thousands.",
        body: "Shoppers can't check every price in a warehouse. They judge the whole store by the few they remember. That's **price image**.",
      },
      {
        kind: "question",
        n: 2,
        q: "Why not raise it with inflation?",
        headline: "Fair ≠ justified.",
        body: "Adjusted for inflation, the combo would cost about $4.65 today. But shoppers don't compare to inflation. They compare to $1.50. Any rise reads as a loss from their **reference price**.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "Compare to inflation", result: "about $4.65 today." },
            { label: "Compare to $1.50", result: "any rise reads as a loss." },
          ],
        },
      },
      {
        kind: "question",
        n: 3,
        q: "Who paid to keep the promise?",
        headline: "Cheap at the counter ≠ free.",
        body: "Rather than touch the price, Costco built its own hot dog plants and limited the food court to members. Once a promise is public, breaking it costs more than keeping it. That's **commitment and consistency**.",
        note: "40 years of figuring it out",
      },
      {
        kind: "question",
        n: 4,
        q: "What did the hot dog protect?",
        headline: "A kept promise is a signal.",
        body: "In 2024 the membership fee rose for the first time in seven years. The $1.50 combo didn't. Holding one price, at a cost, makes the rest easier to believe. That's **costly signalling**.",
        note: "often: the hot dog is the receipt",
      },
      {
        kind: "takeaway",
        dark: true,
        lines: [
          "A low price isn't automatically a [[signal.]]",
          "It has to feel like a *promise*, not a [[promo.]]",
        ],
        note: "(save this before your next price change)",
      },
    ],
    article: [
      "Costco's $1.50 hot dog isn't really a lunch deal. It's a promise about every other price in the store.",
      "The hot dog and soda combo launched in 1985 at $1.50. It's still $1.50. When Craig Jelinek told co-founder Jim Sinegal the combo was losing money, the reply was simple: don't raise it. Figure it out.",
      "Shoppers can't check every price in a warehouse. They judge the whole store by the few they remember. A price that never moves becomes the one everyone quotes, and it quietly vouches for the rest.",
      "Raising it with inflation would have been fair. Adjusted, the combo would cost about $4.65 today. But shoppers don't compare to inflation. They compare to $1.50, and any rise reads as a loss.",
      "So Costco paid to keep it. It built its own hot dog plants and limited the food court to members. Once a promise is public, breaking it costs more than keeping it.",
      "And the promise protects something bigger. In 2024 the membership fee rose to $65, the first increase in seven years. The combo didn't move. Holding one price, at a cost, makes the other one easier to accept.",
      "One price moved. One never will.",
      "The takeaway for anyone setting prices: a low price isn't automatically a signal. It has to feel like a promise, not a promo.",
    ],
  },
  {
    slug: "trader-joes",
    kind: "Deep dive",
    number: "13",
    title: "Trader Joe's",
    seoTitle: "Trader Joe's: less choice, more trust",
    headline:
      "Trader Joe's doesn't win despite giving you less. It wins because it does the choosing for you.",
    summary:
      "A shorter shelf only feels like a gift if you trust whoever did the cutting. What a 660-store chain can teach anyone building a product.",
    readMinutes: 3,
    tags: ["BehaviouralScience", "ConsumerPsychology", "Retail", "ProductStrategy"],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${dir}/l1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${dir}/l${i + 1}.jpeg`),
    slides: [
      {
        kind: "cover",
        number: "13",
        title: ["Trader", "Joe's"],
        years: "1967 - now",
        hook: "What happens when a store gives you less, and you love it more?",
      },
      {
        kind: "timeline",
        label: "What actually happened",
        rows: [
          { big: "1967", text: "First store opens in Pasadena.", tone: "ink" },
          { big: "1972", text: "First own-label product: granola.", tone: "coral" },
          {
            big: "2026",
            text: "~{660} stores. Still no online orders or loyalty app.",
            tone: "torn",
          },
        ],
        note: "fewer options. louder fans.",
        lead: "The strategy is said out loud.",
        text: "On its own podcast, Trader Joe's said the in-store treasure hunt can't be copied online. So: no search bar.",
      },
      {
        kind: "reveal",
        before: { note: "what it seemed to offer", text: "Want *fewer* {{options?}}" },
        after: {
          note: "what it was really asking",
          text: "Will you let *someone else* ((choose)) for you?",
          aside: "(that's trust, not a smaller shelf)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        label: "You already did these",
        lines: ["{{Compare it.}}", "Price it.", "{{Clip it.}}", "~~Trust it?~~"],
        note: "...isn't that my job?",
        lead: "Old routines run on comparing.",
        text: "A shorter shelf only feels like a gift if you trust whoever did the cutting. Without that trust, less choice just feels like less.",
      },
      {
        kind: "question",
        n: 1,
        q: "Did fewer options make choosing easier?",
        headline: "Six jams sold. Twenty-four barely did.",
        body: "In a 2000 study (not at TJ's), 30% of tasters at a 6-jam table bought a jar. At 24 jams, 3% did. That's **choice overload**, but later meta-analyses found the effect is fragile and depends on context.",
        chart: {
          type: "jars",
          caption: "of tasters bought a jar",
          options: [
            { label: "6 jams", count: 6, value: 30 },
            { label: "24 jams", count: 24, value: 3 },
          ],
        },
      },
      {
        kind: "question",
        n: 2,
        q: "Who was doing the choosing?",
        headline: "Curated ≠ limited.",
        body: "By the company's own count, over 80% of the shelf is its own label. One house version of most things means the store's taste stands in for yours.",
        chart: { type: "ring", value: 80, prefix: "80%+", label: "of the shelf is its own label" },
      },
      {
        kind: "question",
        n: 3,
        q: "Why does it feel like a treasure hunt?",
        headline: "Here today, gone next season.",
        groups: [
          ["New items land every week.", "Seasonal ones vanish.", "Favourites can get cut."],
          ["Scarcity makes you browse.", "Losing a favourite stings.", "That's the price of the hunt."],
        ],
      },
      {
        kind: "question",
        n: 4,
        q: "What did it refuse to hand back?",
        headline: "Some convenience is a chore in disguise.",
        body: "No self-checkout. Its CEO's verdict: self-checkout is **work**. The store kept the chore. You kept the browsing.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "Effort you choose", result: "feels like play." },
            { label: "Effort you're handed", result: "feels like homework." },
          ],
        },
        note: "sound familiar? (see No. 11)",
      },
      {
        kind: "takeaway",
        lines: [
          "More choice isn't automatically more [[value.]]",
          "It has to feel like *help*, not [[homework.]]",
        ],
        text: "Curation is part of why TJ's works. Trust is what makes curation work.",
        note: "(save this before your next feature list)",
      },
    ],
    article: [
      "Trader Joe's doesn't win despite giving you less. It wins because it does the choosing for you.",
      "The first store opened in Pasadena in 1967. Today there are about 660. There's still no online ordering, no loyalty app, and no self-checkout.",
      "More choice sounds like more value. But in a well-known 2000 study, 30% of shoppers at a 6-jam table bought a jar. At 24 jams, only 3% did. Later research found the effect depends on context. Still, the point holds: a longer shelf can feel like homework.",
      "A shorter shelf only feels like a gift if you trust whoever did the cutting. More than 80% of what Trader Joe's sells is its own label. One house version of most things means the store's taste stands in for yours, and that only works if you trust it.",
      "It also keeps the shelf moving. New items arrive every week, seasonal ones disappear, and favourites can get cut. That scarcity turns shopping into a treasure hunt, though losing a favourite is the price of it.",
      "And it decides which effort to keep. Its CEO has called self-checkout work, so the store kept that chore and left you the browsing. Effort you choose feels like play. Effort you're handed feels like homework.",
      "Less choice. More trust.",
      "The takeaway for anyone building a product: more options aren't automatically more value. Curation has to feel like help, not homework.",
    ],
  },
  {
    slug: "coca-cola",
    kind: "Deep dive",
    number: "12",
    title: "Coca-Cola",
    seoTitle: "New Coke: better taste, worse feeling",
    headline:
      "New Coke didn't fail because people disliked the taste. In blind tests, most preferred it. It failed because people were being asked to give up the one they grew up with.",
    summary:
      "A behavioural science lens on New Coke (1985): why a better product can still feel like a loss.",
    readMinutes: 3,
    tags: ["BehavioralScience", "ConsumerPsychology", "Marketing", "ProductManagement", "Branding"],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${cocaDir}/a1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${cocaDir}/a${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        dark: false,
        number: "12",
        title: ["Coca-", "Cola"],
        years: "1985",
        yearsAt: "top",
        hook: "What happens when a better product feels like a loss?",
      },
      {
        kind: "timeline",
        label: "What actually happened",
        bigSize: 120,
        rows: [
          {
            big: "APR",
            text: "Replaces its 99-year-old formula. Taste tests favour the new one.",
            tone: "ink",
          },
          { big: "JUN", text: "Hotline calls jump from {400} a day to {1,500}.", tone: "coral" },
          { big: "JUL", text: "The original returns as Coca-Cola Classic.", tone: "torn" },
        ],
        note: "better taste. worse feeling.",
        lead: "The diagnosis came with the reversal.",
        text: "Coke's president admitted the research couldn't measure how attached people were to the original.",
      },
      {
        kind: "reveal",
        dark: false,
        before: { note: "what it seemed to offer", text: "Want a *better* {{taste?}}" },
        after: {
          note: "what it was really asking",
          text: "Will you give up the Coke *you* ((grew up with?))",
          aside: "(that's a loss, not an upgrade)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        dark: false,
        label: "You already had these",
        lines: ["{{First sips.}}", "Summers.", "{{Family meals.}}", "~~New formula?~~"],
        note: "...who asked for a new memory?",
        lead: "Familiar things run on feeling, not features.",
        text: "A change has to feel like a gain, not like something being taken away.",
      },
      {
        kind: "question",
        dark: false,
        n: 1,
        q: "Did people lose more than they gained?",
        headline: "Losses feel bigger than gains.",
        body: "A slightly sweeter taste was a small gain. Losing the Coke people grew up with was a big loss. That imbalance has a name: **loss aversion**.",
        chart: {
          type: "balance",
          left: "A sweeter sip",
          right: "The Coke they grew up with",
          prompt: "Tap to weigh it",
        },
      },
      {
        kind: "question",
        dark: false,
        n: 2,
        q: "Did people feel they owned it?",
        headline: "Owned ≠ owned by.",
        body: "Coke owned the recipe. Drinkers felt the drink was theirs. We value what feels like ours, so a change can feel like something was taken. That's **psychological ownership**.",
        chart: {
          type: "switch",
          prompt: "Who owned it?",
          options: [
            { label: "On paper", result: "Coke's recipe." },
            { label: "In people's minds", result: "Their drink." },
          ],
        },
      },
      {
        kind: "question",
        dark: false,
        n: 3,
        q: "Was the choice taken away?",
        headline: "Remove a choice, and people want it more.",
        body: "Coke didn't add a new option. It replaced the old one. When people lose a freedom, they push to get it back, even if the replacement is better. That's **reactance**.",
        chart: { type: "count", value: 79, suffix: " days", label: "of pushing back" },
      },
      {
        kind: "question",
        dark: false,
        n: 4,
        q: "Did the research measure the feeling?",
        headline: "A sip isn't a story.",
        body: "Taste tests were built to measure which sip people preferred. Memories, identity, and habit were underweighted in the scores.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "What it measured", result: "which sip won." },
            { label: "What it missed", result: "memory, identity, habit." },
          ],
        },
        note: "often: the feeling wins",
      },
      {
        kind: "takeaway",
        lines: [
          "A better product isn't automatically an [[upgrade.]]",
          "It has to feel like a *gain*, not a [[loss.]]",
        ],
        note: "(save this before your next relaunch)",
      },
    ],
    article: [
      "New Coke didn't fail because people disliked the taste. In blind tests, most preferred it. It failed because people were being asked to give up the one they grew up with.",
      "In April 1985, Coca-Cola replaced its 99-year-old formula. The research backed the move. By June, hotline calls had climbed from around 400 a day to 1,500. Seventy-nine days after launch, the original was back as Coca-Cola Classic.",
      "A slightly sweeter sip was a small gain. Losing something familiar was a big loss, and losses tend to weigh more than gains. The drink also didn't feel like Coke's to change. The company owned the recipe, but drinkers felt the drink was theirs.",
      "And Coke didn't add a new option. It replaced the old one. When people lose a choice, they often want it more, even if the replacement is better on paper.",
      "The taste tests were built to measure which sip people preferred. Memories, identity and habit were underweighted. Coke's president later admitted the research couldn't measure how attached people were to the original.",
      "Better taste. Worse feeling.",
      "The takeaway for anyone planning a relaunch: a better product isn't automatically an upgrade. It has to feel like a gain, not a loss.",
    ],
  },
  {
    slug: "ikea",
    kind: "Deep dive",
    number: "11",
    title: "IKEA Japan",
    seoTitle: "IKEA Japan: same brand, new homework",
    headline:
      "IKEA didn't leave Japan in 1986 because people disliked the furniture. They left because customers didn't want the job that came with it.",
    summary:
      "Why IKEA left Japan in 1986, and what changed when it came back: effort only feels like pride when it's chosen.",
    readMinutes: 3,
    tags: ["BehaviouralScience", "ConsumerPsychology", "MarketEntry", "GoToMarket", "Branding"],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${ikeaDir}/b1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${ikeaDir}/b${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        number: "11",
        title: ["IKEA", "Japan"],
        years: "1974 - 1986",
        yearsAt: "top",
        hook: "What happens when the thing customers love in one country is a chore in another?",
      },
      {
        kind: "timeline",
        dark: true,
        label: "What actually happened",
        bigSize: 116,
        rows: [
          { big: "1974", text: "Enters Japan through a joint venture.", tone: "ink" },
          { big: "1986", text: "Exits after years of poor sales.", tone: "coral" },
          { big: "2006", text: "Comes back. Opens in Funabashi.", tone: "torn" },
        ],
        note: "same furniture. different homes.",
        lead: "The diagnosis came later.",
        text: "In 2006, IKEA Japan's CEO said customers back then weren't ready to drive furniture home and assemble it themselves.",
      },
      {
        kind: "reveal",
        before: { note: "what it seemed to offer", text: "Want a *stylish* {{home?}}" },
        after: {
          note: "what it was really asking",
          text: "Will you drive *it home* and ((build it)) yourself?",
          aside: "(that's a whole new weekend)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        label: "You already did these",
        lines: ["{{Pick it.}}", "Pay for it.", "{{Wait for it.}}", "~~Build it?~~"],
        note: "...isn't that the shop's job?",
        lead: "Old routines run on autopilot.",
        text: "A new step has to feel like a gain, not like the shop's job handed back to you.",
      },
      {
        kind: "question",
        n: 1,
        q: "Does the IKEA effect work everywhere?",
        headline: "Effort feels like pride only when it's chosen.",
        body: "We tend to value what we build ourselves. But when building is a demand, not a choice, it isn't pride. It's labour.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "Effort you choose", result: "feels like pride." },
            { label: "Effort you're handed", result: "feels like labour." },
          ],
        },
      },
      {
        kind: "question",
        n: 2,
        q: "Did the furniture fit the home?",
        headline: "Designed ≠ designed for.",
        body: "Pieces built around one idea of a home had to compete with how space works in another. A great product in the wrong room is just in the way.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "The right room", result: "a great product." },
            { label: "The wrong room", result: "just in the way." },
          ],
        },
      },
      {
        kind: "question",
        n: 3,
        q: "Who was doing the work?",
        headline: "Every saving brings a chore.",
        groups: [["Drive it home.", "Carry it in.", "Build it yourself."]],
      },
      {
        kind: "question",
        n: 4,
        q: "What changed when IKEA came back?",
        headline: "Same brand. New homework.",
        body: "Before returning, IKEA visited Japanese homes and rebuilt its range around **“small space living”**: sofa beds, two-seater sofas, storage boxes.",
        note: "this time, the research came first",
      },
      {
        kind: "takeaway",
        dark: false,
        lines: [
          "Loyalty in one market isn't automatically [[portable.]]",
          "It has to *fit* the routines people already [[have.]]",
        ],
        note: "(save this before your next market launch)",
      },
    ],
    article: [
      "IKEA didn't leave Japan in 1986 because people disliked the furniture. They left because customers didn't want the job that came with it.",
      "In 1974, IKEA entered Japan with the same model that worked everywhere else. Pick it. Pay for it. Wait for it. Drive it home. Build it yourself.",
      "Elsewhere, that last step had become part of the appeal. We value what we build ourselves. But effort only feels like pride when it's chosen. In Japan, it felt like the shop's work being handed back to the customer.",
      "The furniture had a fit problem too. Pieces designed around one idea of a home had to compete with how space works in a Japanese apartment. A great product in the wrong room is just in the way.",
      "Twelve years later, IKEA exited.",
      "When it came back in 2006, the research came first. The team visited Japanese homes and rebuilt the range around small-space living: sofa beds, two-seater sofas, storage boxes.",
      "Same brand. New homework.",
      "The takeaway for anyone planning a launch: loyalty in one market isn't automatically portable. Your product has to fit the routines people already have, not ask them to build new ones.",
    ],
  },
  {
    slug: "nike-fuelband",
    kind: "Deep dive",
    number: "01",
    title: "Nike FuelBand",
    seoTitle: "Nike FuelBand: when the metric means nothing to the person measuring",
    headline:
      "FuelBand was one of the first wearables to make daily tracking mainstream. Its single score, Fuel, shows why a metric has to mean something to the person measuring it.",
    summary:
      "Launched 2012, gone by 2015. Why a brand-new unit has to earn its meaning before it can motivate anyone.",
    readMinutes: 3,
    tags: ["BehaviouralDesign", "ProductDesign", "UXDesign", "ProductManagement"],
    linkedinUrl: "https://www.linkedin.com/company/psyfilab/posts/",
    cover: `${nikeDir}/c1.jpeg`,
    images: Array.from({ length: 9 }, (_, i) => `${nikeDir}/c${i + 1}.jpeg`),
    heavy: true,
    slides: [
      {
        kind: "cover",
        number: "01",
        title: ["Nike", "FuelBand"],
        years: "2012 - 2015",
        hook: "What happens when the thing you ask people to measure doesn't mean anything to them?",
      },
      {
        kind: "timeline",
        label: "What we know",
        rows: [
          {
            big: "2012",
            text: "Launches. A wristband that turns how much you move into one score: NikeFuel.",
            tone: "ink",
          },
          { big: "2015", text: "Gone.", tone: "coral" },
        ],
        note: "← this one",
        lead: "One criticism is the one behavioural designers should study:",
        text: "“Fuel Points” didn't map onto activities users already understood.",
      },
      {
        kind: "reveal",
        before: { note: "what it seemed to ask", text: "Will *you* {{exercise?}}" },
        after: {
          note: "what it was really asking",
          text: "Will you learn a *whole new* ((way to measure)) exercise?",
          aside: "(that's a behavioural leap)",
        },
        prompt: "Tap to see what it was really asking",
      },
      {
        kind: "stack",
        label: "You already knew these",
        lines: ["{{Steps.}}", "Kilometres.", "{{Calories.}}", "~~Fuel?~~"],
        note: "...what is a Fuel, exactly?",
        lead: "Familiar units arrive with meaning built in.",
        text: "A brand-new unit has to earn that meaning before it can motivate anyone.",
      },
      {
        kind: "question",
        n: 1,
        q: "Did users know what they were rewarded for?",
        headline: "A reward only motivates if you can trace it.",
        body: "If you can't connect an action to the points it earned, the points stop steering behaviour. They just become a number that goes up.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "Points you can trace", result: "steer behaviour." },
            { label: "Points you can't", result: "just a number that goes up." },
          ],
        },
      },
      {
        kind: "question",
        n: 2,
        q: "Was the metric psychologically meaningful?",
        headline: "Measurable ≠ meaningful.",
        body: "10,000 steps means something. So does a 5K. A number motivates when it connects to a story people already carry about themselves.",
        chart: {
          type: "switch",
          prompt: "Try it",
          options: [
            { label: "A number with a story", result: "motivates." },
            { label: "A number without one", result: "is just measurable." },
          ],
        },
      },
      {
        kind: "question",
        n: 3,
        q: "Did it fit existing fitness habits?",
        headline: "New tools ride on old routines.",
        groups: [
          [
            "Runners already had pace and distance.",
            "Gym-goers already had sets and reps.",
            "Fuel asked both to care about a third number.",
          ],
        ],
      },
      {
        kind: "question",
        n: 4,
        q: "Was there enough value behind the switch?",
        headline: "Every behaviour change has a price.",
        body: "The user isn't asking *“is this better?”* They're asking *“is it better enough to relearn how I track my progress?”*",
        note: "usually: not enough",
      },
      {
        kind: "takeaway",
        dark: true,
        lines: [
          "A metric isn't useful just because it's [[measurable.]]",
          "It has to *mean* something to the person measuring [[it.]]",
        ],
        note: "(save this before you ship your next metric)",
      },
    ],
    article: [
      "Nike FuelBand was one of the first wearables to make daily activity tracking mainstream. Looking back at it, there's a lot to learn about how people relate to metrics.",
      "FuelBand introduced “Fuel”, a single score meant to measure all kinds of movement equally. It was an ambitious idea. The challenge was that people already had steps, kilometres and calories, units they understood and cared about. A new unit had to earn that meaning from scratch.",
      "A metric changes behaviour when it matters to the person being measured. It helps when it connects to a goal they already have, or shows clearly how their actions turn into the number.",
      "Switching also has a cost. People ask, “Is this worth relearning how I track progress?” A new metric earns that switch when it shows them something their old one couldn't, and they can see it early on.",
      "FuelBand helped shape the wearables that came after it, and its story is a useful one for anyone designing how progress gets measured.",
    ],
  },
];

/** Posts whose slides are cream (light) apart from the dark takeaway. */
const LIGHT_POSTS = ["crystal-pepsi", "clippy", "costco-hot-dog", "nike-fuelband"];

export const POSTS: Post[] = RAW_POSTS.map((p) =>
  LIGHT_POSTS.includes(p.slug)
    ? {
      ...p,
      slides: p.slides.map((s) =>
        s.kind !== "takeaway" && s.dark === undefined ? { ...s, dark: false } : s,
      ),
    }
    : p,
);

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}