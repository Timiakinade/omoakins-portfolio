// Built in case studies. Used when Supabase is not connected, and as the
// seed for the case_studies table. Every case study is an ordered array of
// blocks (see lib/blocks.js). A "section" block starts a numbered section,
// which is what the progress sidebar lists.
//
// Images: leave src empty and the page renders a sized frame with the
// caption, so layouts hold until real exports are uploaded.

const lightTheme = {
  mode: "light",
  bg: "#FFFFFF",
  surface: "#FBFBFA",
  ink: "#101928",
  muted: "#667185",
  line: "#EBEBE8",
  accent: "#101928",
  accentSoft: "#F4F4F2",
  onAccent: "#FFFFFF",
};

export const caseStudies = [
  {
    slug: "uba-send-money",
    position: 1,
    status: "published",
    category: "product",
    subgroup: "",
    badge: "Case study", // TODO switch to "Shipped" if this was done with UBA
    kind: "Mobile app",
    client: "UBA",
    year: "2026",
    title: "People open the UBA app for one job: sending money.",
    summary:
      "18 of 20 people I surveyed send money to other banks, so the redesign starts there: account number first, real progress, and a failure screen that says whether you were charged.",
    tags: ["UX research", "Fintech", "Mobile"],
    meta: [
      { label: "Role", value: "Solo researcher and designer" },
      { label: "Client", value: "Self initiated" }, // TODO confirm
      { label: "Year", value: "2026" },
      { label: "Platform", value: "Mobile app" },
      { label: "Tools", value: "Figma, FigJam, Dovetail, Google Forms, Vercel" },
    ],
    cover: { src: "/work/uba/cover.webp", alt: "UBA Mobile Redesign case study cover", ratio: 16 / 9 },
    theme: {
      mode: "light",
      bg: "#FBF7F6",
      surface: "#FFFFFF",
      ink: "#1C1213",
      muted: "#6E6162",
      line: "#EADFDF",
      accent: "#D6001C",
      accentSoft: "#FBE4E6",
      onAccent: "#FFFFFF",
    },
    external_url: "https://www.behance.net/gallery/257145737",
    external_label: "See the full case study on Behance",
    glance: [
      { value: "3", label: "user interviews, about 30 minutes each" },
      { value: "20+", label: "survey responses" },
      { value: "56", label: "tagged statements, clustered by theme" },
      { value: "21", label: "design decisions tied to user evidence" },
    ],
    blocks: [
      { type: "section", label: "Context", title: "A bank app most people open for one job." },
      {
        type: "context",
        product: "UBA (United Bank for Africa) offers a mobile app for sending money, buying airtime and data, paying bills and viewing statements. For most people I spoke to, it is a utility they open for one job: sending money.",
        role: [
          "Interviewed 3 UBA app users and ran a 20 person survey",
          "Turned the findings into five pain points and six problem statements",
          "Redesigned the transfer flow and home screen, with 21 decisions tied to user evidence",
          "Designed the high fidelity screens and a clickable prototype in Figma",
        ],
      },
      {
        type: "scope",
        in: ["The home screen", "The send money flow, from recipient to receipt, including the failure state", "Transaction history and receipts"],
        out: ["App speed and network reliability", "Corporate account app", "PIN reset and setting up on a new phone", "Airtime and data", "Pending incoming transfers and reversals"],
      },

      { type: "section", label: "The problem", title: "Why does sending money in the UBA app still feel uncertain?" },
      {
        type: "text",
        body: [
          "Transfers are the reason most people open a banking app, and the one place doubt costs the most. A wrong bank, a spinner that never resolves, or a failed transfer with no word on whether money left the account all push people to call support, take screenshots, or switch apps.",
          "The survey showed how common this is. The interviews showed something quieter: people have stopped expecting better.",
        ],
      },
      {
        type: "stats",
        items: [
          { value: "18 of 20", label: "regularly transfer to other banks, so this is the job that matters" },
          { value: "13 of 20", label: "have abandoned a task in the app" },
          { value: "16 of 20", label: "have used another banking app that looks or feels better" },
          { value: "3 of 20", label: "rated satisfaction 4 out of 5. Nobody gave a 5" },
        ],
      },
      { type: "quote", text: "I'm already used to the problems on the app.", cite: "Ruth, UBA app user" },

      { type: "section", label: "Research", title: "Three interviews first, then a survey to see how far their stories held." },
      {
        type: "text",
        body: ["I ran three one on one interviews of about 30 minutes, then a 20 person survey to check the patterns across a wider group. 85% of respondents were aged 18 to 34 and 80% were on Android. Every statement from the interviews was tagged and clustered by theme in FigJam."],
      },
      {
        type: "bars",
        title: "What matters most when sending money",
        note: "Rated very important, out of 20 respondents",
        items: [
          { label: "Speed", value: 17, of: 20 },
          { label: "Security cues", value: 16, of: 20 },
        ],
      },

      { type: "section", label: "Where it breaks", title: "Seven stages, and every one of them leaks confidence." },
      {
        type: "text",
        body: ["I mapped the current send money flow stage by stage: what happens today, what users said about it, and the fix each stage gets in the redesign. The feeling row is my reading of each stage, not something users reported."],
      },
      {
        type: "journey",
        stages: [
          { stage: "Choose bank", today: "You must pick a bank before anything else", said: "Ruth: other apps start with the account number", feeling: "Friction", fix: "Bank matched from the account number" },
          { stage: "Enter and validate account", today: "A wrong number resets the bank. Switching banks clears the number", said: "Ruth and Ini", feeling: "Annoyance", fix: "Verified recipient, and nothing resets" },
          { stage: "Amount and narration", today: "A description is compulsory", said: "Ruth. Zainab confirms the field is enforced", feeling: "Irritation", fix: "Optional note, fee shown upfront" },
          { stage: "Review", today: "Key details, such as fees, are not clearly prioritised", said: "Fees only appear in a final pop up", feeling: "Uncertainty", fix: "Clear review with the total first" },
          { stage: "PIN and processing", today: "A plain loader, and an extra confirmation after the PIN", said: "Zainab. Ruth was once debited while the recipient got nothing", feeling: "Anxiety", fix: "Live status steps" },
          { stage: "Success", today: "A notification, not a receipt", said: "Ini and Zainab take screenshots instead", feeling: "Unfinished", fix: "A real receipt to share" },
          { stage: "Failure", today: "A generic error with no clear next step", said: "Ruth: \"It just says Error.\"", feeling: "Helplessness", fix: "Reassurance, then Try again or Get help" },
        ],
      },

      { type: "section", label: "Pain points", title: "Five patterns, each checked against the survey." },
      {
        type: "findings",
        items: [
          { title: "Transfers make you start over", by: "Ruth and Ini", body: "Zainab also mentioned an extra confirmation screen after the PIN. In the survey, two people called out \"too many steps\" and one left a transfer and moved to another app.", quote: "But instead of just asking me to correct the number, it resets the selected bank completely.", who: "Ruth" },
          { title: "Errors don't always explain themselves", by: "Ruth and Ini", body: "Ini and Zainab found validation messages clear. But Ruth gets a bare \"Error\", and Ini's statement requests sometimes look failed when they weren't.", quote: "It just says Error. It doesn't explain anything.", who: "Ruth" },
          { title: "A success message isn't proof of payment", by: "Ini and Zainab", body: "To share a real receipt, both leave the success screen and dig through history, or just take a screenshot.", quote: "Immediately after completing a transfer, the app only shows a success notification. It isn't an actual payment receipt.", who: "Ini" },
          { title: "It works, but it feels lifeless", by: "Zainab and Ruth", body: "In the survey, 45% dislike the look and 40% say it looks old or outdated. Ini disagreed and prefers UBA's interface to PiggyVest's.", quote: "Compared to other banking apps, it feels like there's no life in it.", who: "Zainab" },
          { title: "Hidden features keep people on autopilot", by: "Ruth and Zainab", body: "Services sit in a sideways scrolling slider, and nobody in the survey regularly used cards, account opening or in app support.", quote: "With UBA, I've never even noticed some of the services because they're hidden behind scrolling.", who: "Ruth" },
        ],
      },

      { type: "section", label: "Goals", title: "Four goals, one for each kind of doubt." },
      {
        type: "goals",
        items: [
          { title: "Fast and certain", body: "Make sending money feel quick, and let people fix a mistake without losing what they typed." },
          { title: "Clear outcomes", body: "Show progress live. When a transfer fails, say plainly what happened and what to do next." },
          { title: "Instant proof", body: "A shareable receipt on the success screen, not buried in history." },
          { title: "Services in view", body: "One visible services grid, a smaller balance and a way to personalise home." },
        ],
      },
      {
        type: "hmw",
        intro: "Six questions bridge the problems to the design. Each one traces back to what users said.",
        items: [
          { q: "let people fix a mistake without losing what they've already entered?", from: "Ruth, Ini" },
          { q: "make every transfer outcome, whether success, pending or failed, explain itself?", from: "Ruth, Ini" },
          { q: "give people proof of payment the moment a transfer succeeds?", from: "Ini, Zainab" },
          { q: "remove steps that don't help the user, like a compulsory description?", from: "Ruth" },
          { q: "put the services people need in view without making the home screen busier?", from: "Ruth, Zainab" },
          { q: "keep one interface usable for younger and older users alike?", from: "Survey, Ruth's mum" },
        ],
      },

      { type: "section", label: "Key decisions", title: "21 decisions, each tied to user evidence. These six mattered most." },
      {
        type: "decisions",
        detailed: true,
        items: [
          {
            title: "Account number first, bank matched for you",
            problem: "The current flow makes you pick a bank before anything else. Enter a wrong number and the bank resets. Switch banks and the number clears. Ruth described the order she's used to in other apps: \"I enter the account number, choose the bank, enter the amount, put my PIN, and I'm done.\"",
            decision: "The account number comes first. The app matches the bank and shows it as a card to confirm, with a searchable picker to change it. UBA is pinned at the top and tagged Free. Fixing one field never clears the other, and a confirm sheet shows name, bank and number before you move on.",
            why: "It follows the order users already expect and removes the reset loop. The same account number can exist at more than one bank, so the bank is suggested, never assumed.",
            images: [{ src: "/work/uba/before-send-money.webp", alt: "Current send money screen: pick a bank first", tag: "Before" }, { src: "/work/uba/recipient.webp", alt: "Redesigned: enter the account number first", tag: "After" }],
          },
          {
            title: "Optional note, fee shown upfront",
            problem: "You can't send money without a description, even one random letter. It was Ruth's number one fix. The transfer fee only appeared in a final pop up.",
            decision: "The note is labelled optional. The fee (\u20a610.75, VAT included) and your balance after the transfer show on the amount screen.",
            why: "A required field with no value to the user is pure friction. Showing the fee early means no surprise at the last step.",
            images: [{ src: "/work/uba/before-transfer.webp", alt: "Current transfer screen with required narration", tag: "Before" }, { src: "/work/uba/amount.webp", alt: "Redesigned amount screen with optional note and fee", tag: "After" }],
          },
          {
            title: "Every outcome explains itself",
            problem: "Processing was a plain spinner. Ruth was once debited while the recipient never received the money. The current error screen tells users to message a WhatsApp contact.",
            decision: "Processing shows live steps: recipient verified, sending funds, awaiting bank confirmation. You can leave and get notified. If a transfer can't be confirmed, the screen says your balance hasn't changed, gives a plain reason, and leads with checking status before trying again.",
            why: "Money is a high trust task. Showing progress replaces anxious re checking with information, and a clear failure state protects trust when things go wrong.",
            images: [{ src: "/work/uba/before-failed.webp", alt: "Current failure pop up", tag: "Before" }, { src: "/work/uba/failure.webp", alt: "Redesigned failure screen with next steps", tag: "After" }],
          },
          {
            title: "A real receipt the moment it succeeds",
            problem: "The success screen was a notification, not a receipt, and it carried a DSTV upsell. Ini wanted \"the proper receipt immediately after every successful transaction.\" Zainab screenshots instead.",
            decision: "The success screen shows bank, reference, date and fee, with Share receipt. A full branded receipt can be shared or downloaded as a PDF, and it's one tap from every row in history.",
            why: "For most transfers, proof of payment is part of the job. No upsell, no detour through history.",
            images: [{ src: "/work/uba/before-success.webp", alt: "Current success pop up", tag: "Before" }, { src: "/work/uba/success.webp", alt: "Redesigned transfer successful screen", tag: "After" }],
          },
          {
            title: "Home: services first, balance smaller",
            problem: "The balance took up almost half the screen, while services hid in a sideways slider. Ruth and Zainab both raised this on their own, and neither knew the home screen could be customised.",
            decision: "One compact balance card. A visible services grid replaces the slider. Recent recipients sit under Send again, Personalize your home is in plain view, and a four tab nav replaces Home and More.",
            why: "Every key action is visible without scrolling sideways. Customisation stays, but now people can find it.",
            images: [{ src: "/work/uba/before-home.webp", alt: "Current home screen", tag: "Before" }, { src: "/work/uba/home.webp", alt: "Redesigned home screen", ratio: 390 / 1210, tag: "After" }],
          },
          {
            title: "Readable transaction history",
            problem: "Statements show raw codes like MOB/UTO/LIGHTHOUSE BAP/tithe, and Ini found statements \"not so straightforward\". Zainab checks her history regularly.",
            decision: "History is grouped by date, with filter chips for All, Money in and Money out. Each row shows name, purpose and date, with a receipt one tap away.",
            why: "Seeing your own activity at a glance builds confidence. Two interviewees are behind this one.",
            images: [{ src: "/work/uba/before-history.webp", alt: "Current transaction history", tag: "Before" }, { src: "/work/uba/transactions.webp", alt: "Redesigned history grouped by date", tag: "After" }],
          },
        ],
      },
      { type: "section", label: "Screens", title: "The send money flow, end to end." },
      {
        type: "slider",
        items: [
          { src: "/work/uba/home.webp", alt: "Home", ratio: 390 / 1210, caption: "Home" },
          { src: "/work/uba/recipient.webp", alt: "Enter recipient", ratio: 390 / 844, caption: "Recipient" },
          { src: "/work/uba/bank-detected.webp", alt: "Bank detected", ratio: 390 / 844, caption: "Bank detected" },
          { src: "/work/uba/amount.webp", alt: "Amount", ratio: 390 / 844, caption: "Amount and fee" },
          { src: "/work/uba/confirm.webp", alt: "Confirm", ratio: 390 / 844, caption: "Confirm" },
          { src: "/work/uba/processing.webp", alt: "Processing", ratio: 390 / 844, caption: "Live progress" },
          { src: "/work/uba/success.webp", alt: "Success", ratio: 390 / 844, caption: "Success" },
          { src: "/work/uba/receipt.webp", alt: "Receipt", ratio: 390 / 844, caption: "Receipt" },
          { src: "/work/uba/failure.webp", alt: "Failure", ratio: 390 / 844, caption: "Failure, with next steps" },
          { src: "/work/uba/transactions.webp", alt: "Transactions", ratio: 390 / 844, caption: "History" },
        ],
      },
      { type: "section", label: "Prototype", title: "Try the flow yourself." },
      {
        type: "prototype",
        url: "https://uba-redesign.vercel.app/",
        label: "Open the prototype",
        title: "Send money prototype",
        note: "15 clickable screens with sample data: recipient, bank match, review, live progress, receipt and three failure states. Best on a phone.",
      },
      { type: "section", label: "Testing", title: "Ten people, two tasks, about ten minutes each." },
      {
        type: "text",
        body: [
          "I tested the clickable prototype remotely with volunteers from the survey. Each person worked alone on their own phone or computer. In Task 1 they sent money from the account number through to the success screen. In Task 2 the transfer failed, and I watched what they did next.",
          "A small analytics dashboard built into the prototype logged which screens people reached, whether they finished each task, how long they paused when the transfer failed, and what they did next. A short form followed.",
        ],
      },
      {
        type: "stats",
        items: [
          { value: "10 of 10", label: "sent money end to end on the prototype" },
          { value: "7 of 7", label: "form responses would bank with it, and rated ease, the confirm screen and error clarity 5/5" },
          { value: "9.4s", label: "median pause on the error screen" },
          { value: "4 of 8", label: "checked their status after the failed transfer. 3 tried again, 1 closed the app" },
        ],
      },
      { type: "section", label: "What I learned", title: "What the failure screen taught me." },
      {
        type: "goals",
        items: [
          { title: "The failure screen got read", body: "A 9.4 second median pause, and 4 of 8 testers checked their status next, as the screen intends." },
          { title: "It may invite retries", body: "3 of 8 tried again. A retry after a timeout could duplicate a payment, so the screen now leads with checking status." },
          { title: "No charge can't be promised", body: "On a real timeout the app can't know. The copy now says your transfer did not go through and points to status first." },
          { title: "Testers felt safe", body: "All 7 form responses rated it 5/5 and would bank with it. Two said that feeling is why they would retry." },
        ],
      },
      { type: "callout", text: "Testing is still running. Insufficient funds and unresolved account failures come next, each with its own link." },
      { type: "outbound" },
    ],
  },
  {
    slug: "providus-mobile",
    position: 2,
    status: "published",
    category: "product",
    subgroup: "",
    badge: "Case study",
    kind: "Mobile app",
    client: "ProvidusBank",
    year: "2026",
    title: "From friction to flow: redesigning the ProvidusBank mobile experience.",
    summary: "Key actions were scattered, navigation ignored how people bank, and transfers made you decide before you started. The redesign fixes the dashboard, the navigation and the transfer flow.",
    tags: ["UX redesign", "Fintech", "Mobile"],
    meta: [
      { label: "Role", value: "Product designer" },
      { label: "Client", value: "Self initiated" }, // TODO confirm
      { label: "Year", value: "2026" },
      { label: "Platform", value: "Mobile app" },
      { label: "Focus", value: "Dashboard, navigation, cards, transfers" },
    ],
    cover: { src: "/work/providus/cover.webp", alt: "ProvidusBank mobile redesign cover", ratio: 1440 / 1071 },
    theme: {
      mode: "dark",
      bg: "#0E1621",
      surface: "#152030",
      ink: "#F3F1EA",
      muted: "#A3ACB8",
      line: "#243246",
      accent: "#F7C948",
      accentSoft: "#1B2636",
      onAccent: "#101A26",
    },
    external_url: "https://www.behance.net/gallery/251545521/Redesigning-the-Providus-Bank-Mobile-Experience",
    external_label: "See the full case study on Behance",
    blocks: [
      { type: "section", label: "Context", title: "Mobile banking is where speed and simplicity count." },
      {
        type: "context",
        product: "The ProvidusBank app is where customers make transfers, keep an eye on their accounts and manage their cards. Mobile has become the main way people handle their money, so every extra step in these everyday tasks costs something.",
        role: [
          "Ran a heuristic evaluation of the existing app, covering navigation, dashboard interactions and money transfers",
          "Turned the friction points into four opportunity areas",
          "Redesigned the dashboard, the navigation, a dedicated cards section and the transfer flow",
          "Designed the high fidelity screens",
        ],
      },

      { type: "section", label: "The problem", title: "Key actions were hard to find, and transfers asked too much too early." },
      {
        type: "text",
        body: [
          "For the business: the app offered a wide range of services, but products like card management and promotional offers had little visibility. Navigation gave the primary spots to lower value features, which limited adoption, engagement and discovery. Friction in a high frequency task like transfers also put task completion and satisfaction at risk.",
          "For users: people open the app to make transfers, check their accounts and manage cards. Key actions were hard to find and often took several steps and unnecessary decisions, which raised cognitive load and slowed down common banking tasks.",
        ],
      },

      { type: "section", label: "Research", title: "Five friction points from a heuristic evaluation." },
      {
        type: "text",
        width: "prose",
        body: ["I evaluated the existing app against heuristics, focusing on navigation, dashboard interactions and money transfers. The aim was to find friction in high frequency tasks and where features could be easier to discover."],
      },
      {
        type: "findings",
        items: [
          { title: "High frequency actions lacked visibility", body: "Common tasks like transfers, account management and card services needed several steps to reach." },
          { title: "Navigation did not match user priorities", body: "Frequently used services were buried in secondary menus, while lower value features sat in the primary navigation." },
          { title: "The transfer flow was unnecessarily complex", body: "People had to choose a transfer type before they could do the thing they came for, which added friction and cognitive load." },
          { title: "The dashboard was underused", body: "It is the most visited screen in the app, yet it did little to support everyday tasks or surface key products." },
          { title: "Beneficiaries were cut off from transfers", body: "Saved beneficiaries lived apart from the transfer flow, so repeat transactions took extra steps." },
        ],
      },

      { type: "section", label: "Opportunities", title: "Four areas to redesign." },
      {
        type: "goals",
        items: [
          { title: "Make the dashboard an action hub", body: "Faster access to frequent tasks, clearer account activity, and a place to surface relevant products, services and announcements." },
          { title: "Restructure navigation around priorities", body: "Put high frequency services first, make features easier to discover and give strategic banking products more visibility." },
          { title: "Give cards their own experience", body: "A dedicated Cards section that improves discoverability, simplifies card management and makes card features easy to reach." },
          { title: "Simplify transfers", body: "Cut unnecessary decisions, bring beneficiaries into the flow and let people finish a transfer in fewer steps." },
        ],
      },

      { type: "section", label: "Key decisions", title: "What changed, and why." },
      {
        type: "decisions",
        detailed: true,
        items: [
          {
            title: "A dashboard that leads with money",
            problem: "The original dashboard gave a lot of room to the user's name and pushed the balance and key actions further down. Large areas of empty space added nothing, and people's main financial information was hard to see at a glance.",
            decision: "The redesign puts the account balance first, brings frequently used services up and uses the screen more deliberately, with a structured layout, a promotional banner and recent transactions.",
            why: "Quicker access to essential information and faster task completion, with room to surface products and offers.",
            images: [{ src: "/work/providus/before-home.webp", alt: "Current dashboard", tag: "Before" }, { src: "/work/providus/home.webp", alt: "Redesigned dashboard", ratio: 361 / 782, tag: "After" }],
          },
          {
            title: "Navigation built around what people do",
            problem: "Related banking features were spread across several sections, so people had to hunt through tabs to complete common tasks. Secondary functions were also hidden under a \"More\" section.",
            decision: "Four tabs replace five: Home, Services, Cards and Settings. Services groups account services and help. Settings separates account and security from preferences and app control.",
            why: "Related actions sit together, core banking tasks live in one predictable place, and security and profile controls are no longer mixed in with everything else.",
            images: [{ src: "/work/providus/before-services.webp", alt: "Current services screen", tag: "Before" }, { src: "/work/providus/services.webp", alt: "Redesigned Services tab", ratio: 361 / 782, tag: "After" }],
          },
          {
            title: "A home for cards",
            problem: "Card management was grouped with unrelated financial actions, which cut its visibility and made card specific functions harder to find.",
            decision: "A dedicated Cards section brings card details, actions such as freezing, and card transactions into one place. Card promotions now show up inside the app.",
            why: "Cards get a focused space, people understand what they can do with them, and the app supports the bank's marketing instead of leaving it outside.",
            images: [{ src: "/work/providus/cards.webp", alt: "Redesigned Cards tab", ratio: 361 / 782 }],
          },
          {
            title: "A transfer that starts with the task",
            problem: "Every transfer type had equal prominence, whether people used it often or not. Users weighed several options before starting, even though most transfers go to another Providus account or to another bank. Beneficiaries were managed somewhere else.",
            decision: "Providus and other banks are now the two primary entry points. Beneficiaries are part of the flow, and transfers between your own accounts and bulk transfers move to Services. The flow then guides you step by step.",
            why: "Fewer decisions at the start, quicker repeat transfers, and everyday actions separated from advanced ones.",
            images: [{ src: "/work/providus/before-transfer.webp", alt: "Current transfer options", tag: "Before" }, { src: "/work/providus/transfer.webp", alt: "Redesigned transfer screen", ratio: 361 / 782, tag: "After" }],
          },
        ],
      },

      { type: "section", label: "Screens", title: "The redesigned screens." },
      {
        type: "slider",
        items: [
          { src: "/work/providus/home.webp", alt: "Home", ratio: 361 / 782, caption: "Home" },
          { src: "/work/providus/services.webp", alt: "Services", ratio: 361 / 782, caption: "Services" },
          { src: "/work/providus/cards.webp", alt: "Cards", ratio: 361 / 782, caption: "Cards" },
          { src: "/work/providus/settings.webp", alt: "Settings", ratio: 361 / 782, caption: "Settings" },
          { src: "/work/providus/transfer.webp", alt: "Transfer", ratio: 361 / 782, caption: "Transfer" },
        ],
      },

      { type: "section", label: "Impact", title: "What the redesign is built to improve." },
      {
        type: "goals",
        items: [
          { title: "Faster everyday banking", body: "Quicker access to common actions and less friction in transfers and other high frequency tasks." },
          { title: "Easier discovery", body: "Clearer navigation makes services easier to find, and a dedicated cards section makes card management simpler." },
          { title: "More engagement", body: "Better visibility for card related services and for banking products and self service features." },
          { title: "Fewer drop offs", body: "Reduced transaction drop offs in key flows, and an information architecture that can grow with the product." },
        ],
      },

      { type: "section", label: "Reflection", title: "In banking, trust is designed in from the start." },
      {
        type: "text",
        body: [
          "In financial products people are not just using an interface, they are trusting it. Every action, especially moving money, has to feel clear, predictable and safe.",
          "The original transfer flow was organised more around the system's structure than around how people think when they send money. In the redesign I put the most frequent actions first, Providus to Providus and transfers to other banks. Rarer actions moved to Services, not to remove them but to separate everyday actions from advanced ones.",
          "Trust is also structural. Clear grouping, predictable navigation and consistent patterns reduce uncertainty, so people don't have to think about where to go next.",
        ],
      },
      { type: "callout", text: "Users may not notice when a financial interface is well designed, but they notice straight away when it isn't. Clarity, hierarchy and simplicity are part of the experience, not just visual decisions." },
      { type: "outbound" },
    ],
  },
  {
    slug: "lg-app",
    position: 3,
    status: "published",
    category: "product",
    subgroup: "",
    badge: "Case study",
    kind: "Mobile app",
    client: "LG",
    year: "2024",
    title: "LG ThinQ app redesign.",
    summary: "A redesign of the LG ThinQ app built on what customers asked for in online reviews: easier device connection, voice control and a way to keep track of what is in the fridge.",
    tags: ["Redesign", "Smart home", "Mobile"],
    meta: [
      { label: "Role", value: "Product designer" },
      { label: "Client", value: "Self initiated" }, // TODO confirm
      { label: "Year", value: "2024" },
      { label: "Platform", value: "Mobile app and landing page" },
      { label: "Tool", value: "Figma" },
    ],
    cover: { src: "/work/lg/cover.webp", alt: "LG ThinQ app redesign case study cover", ratio: 16 / 9 },
    external_url: "https://www.behance.net/gallery/205702503/LG-ThinQ-App-Redesign",
    external_label: "See the full case study on Behance",
    blocks: [
      { type: "section", label: "Overview", title: "A redesign led by user feedback and requested features." },
      {
        type: "text",
        width: "prose",
        body: [
          "LG ThinQ is the app people use to connect and control their LG home appliances. This redesign started from what customers were already saying about smart appliance apps, and focused on the features they asked for.",
          "The project covers the mobile app, new features and a landing page, designed in Figma.",
        ],
      },

      { type: "section", label: "Research", title: "What customers were saying." },
      {
        type: "text",
        width: "prose",
        body: ["Secondary data analysis of Amazon and BestBuy customer reviews, to identify the issues users ran into, combined with primary data to shape the inclusive features."],
      },
      { type: "heading", text: "User feedback" },
      {
        type: "findings",
        items: [
          { title: "Connecting is hard", body: "Challenges in establishing a seamless connection between their smartphones and home appliances." },
          { title: "People want voice control", body: "Users indicated a desire for voice activated control features to interact with the refrigerator app." },
        ],
      },
      { type: "callout", text: "These findings revealed the crucial user pain points and expectations that guide the redesign." },
      { type: "heading", text: "Inclusive features" },
      {
        type: "goals",
        items: [
          { title: "Inventory management", body: "Users expressed a strong desire for an inventory management system within the app." },
          { title: "Expiry tracking", body: "A feature that indicates food item expiration dates, reducing food waste." },
          { title: "Recipe suggestions", body: "A feature that suggests recipes based on the available ingredients stored in the refrigerator." },
        ],
      },

      { type: "section", label: "Users", title: "Two personas, two sets of goals." },
      {
        type: "text",
        width: "prose",
        body: ["User expectations and goals vary based on their needs and what they hope to achieve while interacting with the app. Each persona has a different reason to open it."],
      },
      {
        type: "personas",
        items: [
          { name: "Sarah", role: "Mother, 39 years old", goals: [
            { label: "Remotely monitor my fridge", level: 0.95 },
            { label: "Reduce food waste", level: 0.8 },
            { label: "Recipe suggestions", level: 0.65 },
          ] },
          { name: "Caleb", role: "Single, 25 years old", goals: [
            { label: "Remotely monitor my fridge", level: 0.7 },
            { label: "Eat healthier", level: 0.95 },
          ] },
        ],
      },
      { type: "heading", text: "Empathy map" },
      {
        type: "text",
        width: "prose",
        body: ["By creating the map, the needs, frustrations and desires behind those goals come through."],
      },
      {
        type: "empathy",
        name: "Sarah",
        pronoun: "She",
        items: [
          { k: "Says", quotes: true, lines: [
            "I'm too busy to deal with complicated technology.",
            "I hate wasting food because I forget what's in the fridge.",
            "I need something to help me plan meals and manage groceries.",
          ] },
          { k: "Does", lines: [
            "Creates weekly meal plans.",
            "Makes frequent grocery trips.",
            "Uses a variety of apps for time management.",
          ] },
          { k: "Thinks", lines: [
            "There must be a simpler way to manage my household.",
            "I want to save money on groceries and reduce food waste.",
            "Technology should make my life easier, not harder.",
          ] },
          { k: "Feels", lines: [
            "Overwhelmed by daily responsibilities.",
            "Frustrated with inefficient household management.",
            "Eager for solutions to simplify her life.",
          ] },
        ],
      },
      {
        type: "empathy",
        name: "Caleb",
        pronoun: "He",
        items: [
          { k: "Says", quotes: true, lines: [
            "I want to eat healthier, but I never know what is in my fridge.",
            "I don't have time to cook from scratch every night.",
            "Can I just check it from my phone?",
          ] },
          { k: "Does", lines: [
            "Cooks quick meals after work.",
            "Orders food in when he forgets what he already has.",
            "Checks the fridge before deciding what to eat.",
          ] },
          { k: "Thinks", lines: [
            "If I could see what I have, I would cook more.",
            "Eating well should not take a lot of planning.",
            "Food I forget about is money wasted.",
          ] },
          { k: "Feels", lines: [
            "Tempted by takeaway when he is short on time.",
            "Motivated to eat healthier.",
            "Annoyed when food spoils without him noticing.",
          ] },
        ],
      },

      { type: "section", label: "Solutions", title: "Features built from the findings." },
      {
        type: "decisions",
        items: [
          { title: "Adding a new device", body: "Scan the QR code on the appliance you own. As a second option, enter the details by hand: type of device, model number, serial number and an optional device name, with a checkbox to save the serial number for future reference or updates." },
          { title: "Voice assistant setup", body: "To deal with voice assistant connectivity issues, people choose the assistant they prefer, based on what their device supports: Google Assistant, Cortana, Amazon Alexa or Apple Siri." },
          { title: "Remote access to devices", body: "Control appliances from the app, so there is no need to switch them on and off by hand. The home screen lists every device with its room and a power toggle, with the voice assistant one tap away in the navigation." },
          { title: "Refrigerator inventory", body: "See what is in the fridge, filtered by All, Recently added and Expiring. Each item shows its quantity, where it is stored and how long it has been in, with alerts for items that are close to or past expiry." },
          { title: "Adding food items", body: "Scan a QR code on a food item to add it to the inventory, or enter the details manually: item name, quantity, date added and expiry date." },
          { title: "Personalised recipe suggestions", body: "Recipes suggested from the items that are already in the fridge. Picking an item, like soup, shows what is expiring and meal suggestions built from it." },
        ],
      },

      { type: "section", label: "Screens", title: "The redesigned screens." },
      {
        type: "slider",
        items: [
          { src: "/work/lg/home.webp", alt: "Home, my devices", ratio: 375 / 812, caption: "My devices" },
          { src: "/work/lg/scan-qr.webp", alt: "Scan QR to add a device", ratio: 375 / 812, caption: "Scan QR" },
          { src: "/work/lg/add-device.webp", alt: "Add a device manually", ratio: 375 / 812, caption: "Add device" },
          { src: "/work/lg/voice.webp", alt: "Choose a voice assistant", ratio: 375 / 812, caption: "Voice assistant" },
          { src: "/work/lg/inventory.webp", alt: "Refrigerator inventory", ratio: 375 / 812, caption: "Inventory" },
          { src: "/work/lg/add-item.webp", alt: "Add a food item", ratio: 375 / 812, caption: "Add item" },
          { src: "/work/lg/recipes.webp", alt: "Meal suggestions", ratio: 375 / 812, caption: "Recipes" },
        ],
      },

      { type: "section", label: "Landing page", title: "A page to introduce the app." },
      {
        type: "text",
        width: "prose",
        body: ["A landing page presents the app as a way to control your appliances from your phone. It highlights recipes based on fridge contents, voice commands and easy tracking of the refrigerator inventory, with download links for both app stores."],
      },
      { type: "image", src: "/work/lg/landing.webp", alt: "LG ThinQ landing page, full length", ratio: 1512 / 4213 },
      { type: "outbound" },
    ],
  },
  {
    slug: "onile",
    position: 0, // first in the list, above UBA
    inProgress: true, // card shows "In progress" and does not open; delete this line to unlock
    status: "published",
    category: "product",
    subgroup: "",
    badge: "Concept",
    kind: "Web app",
    client: "Onile",
    year: "2026",
    title: "A back office that only counts money once it's real.",
    summary: "A concept back office for operators running 10 to 30 shortlet apartments in Lagos. Bookings, payments and apartments, clearly tracked in one place.",
    tags: ["UX design", "Property", "Web app"],
    meta: [
      { label: "Role", value: "Solo product designer" },
      { label: "Client", value: "Self initiated concept" },
      { label: "Year", value: "2026" },
      { label: "Platform", value: "Web app" },
      { label: "Tool", value: "Figma" },
    ],
    cover: { src: "/work/onile/cover.webp", alt: "Onile concept case study cover with the Overview screen", ratio: 16 / 9 },
    zoom: true, // click any screen to open it full size
    theme: {
      mode: "light",
      bg: "#FFFFFF",
      surface: "#F9FAFB",
      ink: "#101928",
      muted: "#667185",
      line: "#E4E7EC",
      accent: "#175CD3",
      accentSoft: "#EFF6FF",
      onAccent: "#FFFFFF",
    },
    blocks: [
      { type: "section", label: "Overview", title: "One place for units, bookings and money." },
      {
        type: "context",
        product: "Onile is a back office web app for people who manage 10 to 30 shortlet apartments in Lagos. It replaces chat threads, bank app screenshots and spreadsheets with one place for units, bookings, payments, deposits and building statements.",
        role: [
          "Audited 31 screens of Clavibase, plus Dwellrs and Guesty",
          "Mapped 8 objects and their statuses before drawing a screen",
          "Built a design system with 40 tokens, 6 text styles, 33 components and 24 icons",
          "Designed 38 screens across the Owner and Manager roles",
        ],
      },
      { type: "callout", text: "This is a concept project. The decisions come from competitor analysis and usability principles, not user interviews, so I treat them as assumptions to test." },
      {
        type: "scope",
        in: ["Owner and Manager desktop screens", "Payments as a ledger: record, attach proof, confirm", "Deposits kept apart from revenue", "Building statements", "Mobile Overview and onboarding"],
        out: ["Housekeeper app, parked for version 2", "Accountant role and landlord accounts", "Automatic payment confirmation", "Guest booking website", "Channel sync with Airbnb or Booking.com"],
      },

      { type: "section", label: "The problem", title: "When records disagree, money and bookings slip." },
      {
        type: "text",
        body: ["Picture an operator with 18 units in 5 buildings, running the business across four tools that don't agree. I expect that to show up as four everyday failures. These are problems to check with operators, not interview findings."],
      },
      {
        type: "findings",
        items: [
          { title: "Double bookings", body: "Two people take the same unit on different phones." },
          { title: "Unverified payments", body: "Keys are handed over on a screenshot before anyone checks the bank app." },
          { title: "Muddled money", body: "Refundable deposits sit with rent, so profit looks higher than it is." },
          { title: "No view of today", body: "Nobody can see which unit is occupied, being cleaned or about to receive a guest." },
        ],
      },

      { type: "section", label: "Approach", title: "Competitors came first, since I had no operators to interview." },
      {
        type: "stats",
        items: [
          { value: "31", label: "Clavibase screens taken apart" },
          { value: "19", label: "Nigerian property apps scanned" },
          { value: "8", label: "objects mapped with their statuses" },
          { value: "38", label: "screens designed across 2 roles" },
        ],
      },
      {
        type: "text",
        body: ["In my audit, Clavibase handled bookings and payouts but split finance across four sections. Dwellrs handled proof of payment but had no booking calendar. Guesty covered most of the ground, but was built around card payments and priced in dollars. That pointed to bank transfers checked by hand, Naira pricing and money that counts only after a check."],
      },

      { type: "section", label: "The system", title: "One event updates several records." },
      {
        type: "text",
        body: ["Every screen reads from the same map of objects and statuses, so a status means the same thing everywhere."],
      },
      {
        type: "goals",
        items: [
          { title: "A booking is saved", body: "The nights are blocked, a payment is created as Waiting, and a clash is stopped before save." },
          { title: "A guest checks out", body: "The unit moves to Cleaning, a cleaning task is created and the deposit is due for inspection." },
          { title: "A payment is confirmed", body: "It gets a Manually confirmed badge, counts toward profit and appears on the building statement." },
        ],
      },
      { type: "image", src: "/work/onile/overview.webp", screen: true, ratio: 1440 / 1024, alt: "Owner Overview with revenue, occupancy, transfers waiting, unit status and today's check ins", caption: "Owner Overview: money, today and what needs attention. All figures are sample data." },

      { type: "section", label: "Key decisions", title: "Four decisions that could have gone the other way." },
      { type: "heading", text: "Stop the clash before it is saved" },
      {
        type: "text",
        body: [
          "The usual way is to let the booking save and warn about the overlap later. I block the save and offer two ways out: move the booking or pick another unit.",
          "The cost: one more step when entering a booking, but no apology call to a guest.",
        ],
      },
      { type: "image", src: "/work/onile/calendar.webp", screen: true, ratio: 1440 / 1200, alt: "Bookings calendar grouped by building with a blocked clash and two ways out", caption: "The calendar groups flats by building and blocks a clash before save." },
      { type: "heading", text: "Count money only when it is confirmed" },
      {
        type: "text",
        body: [
          "The usual way is to add every payment to revenue the moment it is entered. Here, waiting transfers and deposits sit in a Kept out of profit card until they are confirmed or returned.",
          "The cost: revenue looks lower in the middle of the month, but every number on a statement is real.",
        ],
      },
      { type: "image", src: "/work/onile/finance.webp", screen: true, ratio: 1440 / 1024, alt: "Finance for one flat with net profit and money kept out of profit", caption: "Finance per unit keeps unconfirmed money outside profit." },
      { type: "heading", text: "Someone checks before money counts" },
      {
        type: "text",
        body: [
          "The usual way lets whoever records a payment mark it as paid. In Onile, managers record. The owner, or another manager the owner trusts, confirms it beside the bank reference and the guest's receipt. Managers never confirm their own entries.",
          "The cost: a transfer stays Waiting until someone checks the bank app. A solo owner checks their own.",
        ],
      },
      { type: "image", src: "/work/onile/confirm.webp", screen: true, ratio: 1440 / 1081, alt: "Confirm transfer panel showing the bank reference and the guest receipt", caption: "The confirm panel asks for one check in the bank app." },
      { type: "image", src: "/work/onile/team.webp", screen: true, ratio: 1440 / 1024, alt: "Team settings with a permission switch for each action", caption: "The owner switches each permission on or off for each person." },
      { type: "heading", text: "Hide what a role cannot open" },
      {
        type: "text",
        body: [
          "The usual way is to grey out menu items a person cannot use. I hide them. By default the Manager sees no Finance or Statements, and the Manager Overview shows no revenue.",
          "The cost: people cannot see what they are missing, so the owner has to explain permissions.",
        ],
      },
      { type: "image", src: "/work/onile/manager-overview.webp", screen: true, ratio: 1440 / 1024, alt: "Manager Overview with occupancy, check ins, check outs and tasks, and no revenue", caption: "Manager Overview: the day's operations, without the money." },

      { type: "section", label: "Screens", title: "The rest of the work runs from the same records." },
      { type: "image", src: "/work/onile/units.webp", screen: true, ratio: 1440 / 1024, alt: "Units grouped by building with status and nightly rate", caption: "Units, grouped by building, because one building can hold several similar flats." },
      { type: "image", src: "/work/onile/booking.webp", screen: true, ratio: 1440 / 1183, alt: "Booking detail with stay, payments, guest, unit and activity", caption: "Booking detail: stay, payments, guest and activity in one view." },
      { type: "image", src: "/work/onile/deposits.webp", screen: true, ratio: 1440 / 1024, alt: "Caution deposits screen", caption: "Caution deposits have their own screen and never count as revenue." },
      { type: "image", src: "/work/onile/statement.webp", screen: true, ratio: 1440 / 1024, alt: "December statement for one building with revenue, costs and net profit by unit", caption: "A month end statement for each building." },
      { type: "image", src: "/work/onile/add-unit.webp", screen: true, ratio: 1440 / 1100, alt: "Last step of adding a unit, with a listing preview", caption: "Adding a unit ends with a review and a listing preview." },

      { type: "section", label: "First run", title: "Four steps from an empty app to a working one." },
      {
        type: "text",
        body: ["A new operator should not land on a dashboard full of zeros. Every step can be skipped, sample units let people try the product first, and an owner working alone can invite a team later."],
      },
      {
        type: "slider",
        items: [
          { src: "/work/onile/onboarding-1.webp", alt: "Onboarding step 1, your business", caption: "Your business" },
          { src: "/work/onile/onboarding-2.webp", alt: "Onboarding step 2, add your units", caption: "Your units" },
          { src: "/work/onile/onboarding-3.webp", alt: "Onboarding step 3, invite your team", caption: "Your team" },
          { src: "/work/onile/onboarding-4.webp", alt: "Onboarding step 4, how money works", caption: "How money works" },
        ],
      },

      { type: "section", label: "Next", title: "Targets to test, not results." },
      {
        type: "stats",
        items: [
          { value: "< 1 min", label: "to confirm a transfer from the queue" },
          { value: "0", label: "double bookings reaching a guest each month" },
          { value: "1 click", label: "for a month end statement per building" },
        ],
      },
      {
        type: "text",
        body: ["The first test is planned with 5 people and 3 tasks: confirm a transfer, find out why a flat is not ready for check in, and find what one building made in December. I will record time and errors for each task, then fix the worst problems."],
      },
      { type: "heading", text: "What I explored and parked" },
      {
        type: "text",
        body: ["I designed a housekeeper app, pressure tested it and cut it from version 1. Its answers depend on how cleaners work day to day, which I could not observe. For now, cleaning is a task the manager assigns and marks done. The Accountant role and landlord accounts are parked for version 2."],
      },
    ],
  },
  {
    slug: "summer-platinum",
    position: 5,
    status: "published",
    category: "campaigns",
    subgroup: "",
    badge: "Campaign",
    kind: "Campaign",
    client: "ProvidusBank",
    year: "2025",
    title: "Make it a summer to remember.",
    summary: "Every summer, thousands of Nigerians fly out. This campaign told the story of the trip and let the ProvidusBank Platinum Mastercard come along for the ride.",
    tags: ["Campaign", "Financial services", "Social, OOH, ATM, Email"],
    meta: [
      { label: "Role", value: "Lead designer, look and feel" },
      { label: "Client", value: "ProvidusBank" },
      { label: "Year", value: "Summer 2025" },
      { label: "Channels", value: "Social, OOH, ATM screens, Email, QR" },
    ],
    cover: { src: "/work/summer/cover.webp", alt: "ProvidusBank summer campaign destination posts", ratio: 2.4 },
    theme: {
      mode: "light",
      bg: "#FFFFFF",
      surface: "#FBFBFA",
      ink: "#101928",
      muted: "#667185",
      line: "#EBEBE8",
      accent: "#101928",
      accentSoft: "#F4F4F2",
      onAccent: "#FFFFFF",
    },
    blocks: [
      { type: "section", label: "The ask", title: "Get travelling Nigerians to use the Platinum card abroad." },
      {
        type: "text",
        body: [
          "Every summer, thousands of Nigerians fly out, to London, Dubai, Houston. They pack passports, boarding passes and usually another bank's card.",
          "ProvidusBank wanted its Platinum Mastercard in those travellers' hands, swiped at home and abroad, and wanted to push the $3,000 monthly spend limit.",
        ],
      },
      { type: "section", label: "The idea", title: "Sell the journey, not the card." },
      {
        type: "text",
        body: [
          "This audience buys experiences, not features. So instead of a card floating on a colour, I told the story of a trip and let the card come along for the ride.",
          "Each visual is a moment in a traveller's summer: departure, flight, lounge, arrival, with the card placed naturally in the scene.",
        ],
      },
      { type: "image", src: "/work/summer/hero.webp", alt: "Summer campaign key visual", ratio: 504 / 691, caption: "One of the four key visuals", width: "prose" },
      { type: "section", label: "The system", title: "Three rules that made it read as Providus from across the street." },
      {
        type: "decisions",
        items: [
          { title: "Low light, warm tones", body: "Luxury rarely shouts. Moody scenes let the card and the yellow glow." },
          { title: "In the scene, never posing", body: "The card is always in use, in hand, on a passport, beside a drink." },
          { title: "One yellow panel", body: "Copy and QR always sit in the same block, so every channel looks like the same campaign." },
        ],
      },
      { type: "callout", text: "4 key visuals adapted across 5 channels: social, OOH, ATM screens, email and QR." },
      { type: "section", label: "The summer, continued", title: "Two carousels from the same campaign." },
      { type: "heading", text: "Summer tips: a safer summer for your money", level: 3 },
      {
        type: "text",
        body: ["Travel inspiration for the season, with Dubai Marina, Nungwi Beach, the Giraffe Centre, Labadi Beach and Kigali, each destination framed like a postcard."],
      },
      {
        type: "carousel",
        label: "Summer tips carousel",
        items: [
          { src: "/work/summer/tips.webp", alt: "Summer tips: a safer summer for your money, cover" },
          { src: "/work/summer/dubai.webp", alt: "Dubai Marina" },
          { src: "/work/summer/giraffe.webp", alt: "Giraffe Centre" },
          { src: "/work/summer/labadi.webp", alt: "Labadi Beach" },
          { src: "/work/summer/kigali.webp", alt: "Kigali Genocide Memorial" },
          { src: "/work/summer/nungwi.webp", alt: "Nungwi Beach" },
        ],
      },
      { type: "heading", text: "Your card for every adventure", level: 3 },
      {
        type: "text",
        body: ["Nigeria, Morocco, Kenya, Egypt and Tanzania, each set in its own arch, with landmarks listed for planning."],
      },
      {
        type: "carousel",
        label: "Your card for every adventure carousel",
        items: [
          { src: "/work/summer/africa.webp", alt: "5 African countries to consider this summer, cover" },
          { src: "/work/summer/nigeria.webp", alt: "Nigeria" },
          { src: "/work/summer/morocco.webp", alt: "Morocco" },
          { src: "/work/summer/kenya.webp", alt: "Kenya" },
          { src: "/work/summer/egypt.webp", alt: "Egypt" },
          { src: "/work/summer/tanzania.webp", alt: "Tanzania" },
        ],
      },
    ],
  },
  {
    slug: "pioneering-spirit",
    position: 6,
    status: "published",
    category: "brand-comms",
    subgroup: "editorial",
    badge: "Editorial",
    kind: "Editorial collection",
    client: "ProvidusBank",
    year: "2025/26",
    title: "Pioneering Spirit: four stories of ideas that moved the world forward.",
    summary: "A magazine style collection for ProvidusBank. Four subjects, four completely different worlds, held together by one frame so the series still reads as one.",
    tags: ["Editorial", "History", "Storytelling", "Social"],
    meta: [
      { label: "Role", value: "Designer" },
      { label: "Client", value: "ProvidusBank" },
      { label: "Year", value: "2025/26" },
      { label: "Format", value: "Editorial collection, 4 to 5 pages per feature" },
    ],
    cover: { src: "/work/pioneering/cover.webp", alt: "Pioneering Spirit issue covers: Rolex, Graff, Rubik's Cube, Lewis Hamilton", ratio: 2560 / 920 },
    theme: {
      mode: "light",
      bg: "#FFFFFF",
      surface: "#FBFBFA",
      ink: "#101928",
      muted: "#667185",
      line: "#EBEBE8",
      accent: "#101928",
      accentSoft: "#F4F4F2",
      onAccent: "#FFFFFF",
    },
    blocks: [
      { type: "section", label: "The brief", title: "Make a story worth stopping for." },
      {
        type: "text",
        body: [
          "Pioneering Spirit is a collection of famous inventions, people and discoveries, the ideas that moved the world forward, gathered into one magazine style book for ProvidusBank.",
          "The ask was simple to say and hard to do: turn each story into a feature worth stopping for. Something people pick up, flip through and remember.",
        ],
      },
      { type: "section", label: "The approach", title: "One frame, four worlds." },
      {
        type: "text",
        body: [
          "I treated every feature like a magazine cover. Each subject gets its own world, with its own colours and its own mood, while the ProvidusBank frame stays the same.",
          "That balance was the whole design problem. Every feature had to feel new, and the collection still had to read as one.",
        ],
      },
      {
        type: "decisions",
        items: [
          { title: "Each subject owns its colour", body: "Deep green for the watch, black and emerald for the diamonds, warm red for the cube and racing red for the driver. A reader can tell the issues apart from across the table." },
          { title: "The frame never changes", body: "The ProvidusBank mark, the Pioneering Spirit line and the page structure repeat on every cover, which is what turns four stories into a series." },
          { title: "Every feature ends on a turn", body: "The last page of each story looks forward, and sometimes hands a question to the reader, so the piece stays with them after the flip." },
        ],
      },
      { type: "section", label: "Rolex", title: "Built for the extremes." },
      {
        type: "text",
        body: [
          "The story is a run of \u201cDid you know?\u201d facts about a watch tested in the harshest conditions on Earth: the world's first waterproof wristwatch (1926), and the watches that went to the deepest oceans and highest peaks.",
          "The design uses macro close-ups in deep shadow, so you feel the weight of the metal. The last page finally breaks into light, the watch out in the world.",
        ],
      },
      { type: "image", src: "/work/pioneering/rolex.webp", alt: "Rolex issue: cover and inside pages", ratio: 1398 / 628, width: "wide" },
      { type: "section", label: "Graff Eternal Twins", title: "From the earth to the ear." },
      {
        type: "text",
        body: [
          "A single 269 carat rough diamond from Botswana's Karowe mine became two flawless 50.23 carat earrings.",
          "I followed the stone's journey, the mine, the model and the macro shot, and let emerald green and gold carry the luxury.",
        ],
      },
      { type: "image", src: "/work/pioneering/graff.webp", alt: "Graff Eternal Twins issue: cover and inside pages", ratio: 1398 / 628, width: "wide" },
      { type: "section", label: "Rubik's Cube", title: "A puzzle that started as a lesson." },
      {
        type: "text",
        body: [
          "Ern\u0151 Rubik built it in 1974 to teach three dimensional movement. It became a global obsession, from classrooms to competition halls.",
          "The design is warm, textured red with bold, playful type. The final page turns the story back to the reader: how will you reimagine your challenges?",
        ],
      },
      { type: "image", src: "/work/pioneering/rubik.webp", alt: "Rubik's Cube issue: cover and inside pages", ratio: 1688 / 628, width: "wide" },
      { type: "section", label: "Lewis Hamilton", title: "Changing the field." },
      {
        type: "text",
        body: [
          "The youngest world champion in 2008, seven titles later, and a voice that widened who motorsport is for.",
          "Racing red and a giant 44 on the cover. The pages move from podium to helmet to car, and end on a question: how will you use your platform?",
        ],
      },
      { type: "image", src: "/work/pioneering/hamilton.webp", alt: "Lewis Hamilton issue: cover and inside pages", ratio: 1398 / 628, width: "wide" },
      { type: "section", label: "Looking back", title: "The real challenge was keeping four worlds as one." },
      { type: "quote", text: "Four subjects, four completely different worlds. The real challenge was making them still feel like one collection.", cite: "Timi Omoakin, designer" },
    ],
  },
  {
    slug: "providus-cards",
    position: 7,
    status: "published",
    category: "campaigns",
    subgroup: "card-campaigns",
    badge: "Campaign",
    kind: "Campaign",
    client: "ProvidusBank",
    year: "2025/26",
    title: "One bank, four cards, four personalities.",
    summary: "A bank card is a small, flat rectangle, and almost every bank's looks the same. These four launches gave each ProvidusBank card its own person, mood and colour world.",
    tags: ["Campaign", "Financial services", "Social, Email"],
    meta: [
      { label: "Role", value: "Designer" },
      { label: "Client", value: "ProvidusBank" },
      { label: "Year", value: "2025/26" },
      { label: "Cards", value: "Credit, Platinum, Eco, Regal" },
      { label: "Channels", value: "Social, Email" },
    ],
    cover: { src: "/work/cards/cover.webp", alt: "Four ProvidusBank card campaigns", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The ask", title: "Four cards, each speaking to a different person." },
      {
        type: "text",
        body: [
          "A bank card is a small, flat rectangle, and almost every bank's looks the same. What makes one worth choosing is who it was made for.",
          "ProvidusBank needed to launch and promote four cards, each speaking to a different person, all within one brand.",
        ],
      },
      { type: "section", label: "The approach", title: "A personality before a layout." },
      {
        type: "text",
        body: [
          "I gave every card a personality before I gave it a layout. Each one got its own audience, mood and colour world, while the ProvidusBank frame, the logo, the footer and the yellow, kept them in the same family.",
        ],
      },
      {
        type: "decisions",
        items: [
          { title: "Credit: the reveal", body: "For salaried professionals and business owners who need spending power at home and abroad." },
          { title: "Platinum: luxury, made personal", body: "For premium customers who spend, and travel, internationally." },
          { title: "Eco: a card that gives back", body: "For customers who want their everyday spending to do some good." },
          { title: "Regal: made for her", body: "For women of substance and style, the bank's quintessential woman." },
        ],
      },
      { type: "section", label: "Credit", title: "Hide the card, then explain it simply." },
      {
        type: "text",
        body: [
          "The brief was to build anticipation before the launch, then explain a fairly complex product without making anyone work for it.",
          "I hid the card, under silk, behind glass, in a spotlight, and let \u201cSomething BIG is coming\u201d do the teasing. At launch, black and gold and bright yellow benefit sheets introduced it, and a long FAQ answered the questions before anyone had to ask.",
        ],
      },
      {
        type: "carousel",
        label: "Naira/USD Credit Card campaign",
        items: [
          { src: "/work/cards/credit-4.webp", alt: "Something big is coming, the card under silk" },
          { src: "/work/cards/credit-3.webp", alt: "Something big is coming, the card behind glass" },
          { src: "/work/cards/credit-1.webp", alt: "Introducing the Naira/USD Credit Card, black and gold benefit sheet" },
          { src: "/work/cards/credit-2.webp", alt: "Get familiar with the Naira/USD Credit Card, yellow benefit sheet" },
          { src: "/work/cards/credit-faq.webp", alt: "Credit card FAQs" },
        ],
      },
      { type: "section", label: "Platinum", title: "Two moods for one card." },
      {
        type: "text",
        body: [
          "The brief was to keep the Platinum Mastercard front of mind through the year, tied to moments people actually care about.",
          "For Valentine's, a wallet bursting with hearts: \u201cLove is in the air, and in your wallet.\u201d For the diaspora, \u201cBank Without Borders\u201d, with the card on a suitcase and a globe in black and silver. The card's summer campaign has its own case study.",
        ],
      },
      {
        type: "carousel",
        label: "Platinum Mastercard campaign",
        items: [
          { src: "/work/cards/platinum-1.webp", alt: "Love is in the air, soft pink" },
          { src: "/work/cards/platinum-2.webp", alt: "Love is in the air, red" },
          { src: "/work/cards/platinum-3.webp", alt: "Bank Without Borders, suitcase" },
          { src: "/work/cards/platinum-4.webp", alt: "Bank Without Borders, globe" },
        ],
      },
      { type: "section", label: "Eco", title: "Let the card become nature." },
      {
        type: "text",
        body: [
          "The brief was to launch Nigeria's first eco-friendly card, made from recycled PVC, with a tree planted for every card issued.",
          "So the card grows from the soil, wraps into the recycling symbol and sits in a forest covered world. Soft greens and golden hour light step away from ProvidusBank's usual black and yellow, on purpose.",
        ],
      },
      {
        type: "carousel",
        label: "Eco Card campaign",
        items: [
          { src: "/work/cards/eco-1.webp", alt: "A card that gives back, globe" },
          { src: "/work/cards/eco-2.webp", alt: "A card that gives back, tree" },
          { src: "/work/cards/eco-3.webp", alt: "Nigeria's first eco-friendly card" },
          { src: "/work/cards/eco-4.webp", alt: "Support sustainable banking, recycling symbol" },
          { src: "/work/cards/eco-5.webp", alt: "Support sustainable banking, forest hand" },
        ],
      },
      { type: "section", label: "Regal", title: "Made for her." },
      {
        type: "text",
        body: [
          "The brief was to launch Regal, a card and account for women who have worked for their success and choose to enjoy it.",
          "Rich pinks and gold, real women in aspirational moments, a private jet, a mall, a quiet dinner, and lines like \u201cPower in her name, prestige in her wallet.\u201d The card is always in her hand, never just floating on a background.",
        ],
      },
      {
        type: "carousel",
        label: "Regal Card campaign",
        items: [
          { src: "/work/cards/regal-1.webp", alt: "Elegance in her choices" },
          { src: "/work/cards/regal-2.webp", alt: "Elegance in every transaction" },
          { src: "/work/cards/regal-3.webp", alt: "Banking redefined for the quintessential woman" },
          { src: "/work/cards/regal-4.webp", alt: "Power in her name, prestige in her wallet" },
          { src: "/work/cards/regal-5.webp", alt: "The Regal Card, shopping bags" },
          { src: "/work/cards/regal-6.webp", alt: "This is more than banking" },
        ],
      },
    ],
  },
  {
    slug: "providusplus-app",
    position: 8,
    status: "published",
    category: "campaigns",
    subgroup: "",
    badge: "Campaign",
    kind: "App campaign",
    client: "ProvidusBank",
    year: "2025/26",
    title: "Your bank, in the passenger seat.",
    summary: "Most banking happens in between things, in traffic, in the back of a car, on the way somewhere. The ProvidusPlus app campaign put the app right there, then followed people home.",
    tags: ["App campaign", "Financial services", "OOH, Social"],
    meta: [
      { label: "Role", value: "Designer" },
      { label: "Client", value: "ProvidusBank" },
      { label: "Year", value: "2025/26" },
      { label: "Channels", value: "OOH, Social" },
    ],
    cover: { src: "/work/app/cover.webp", alt: "ProvidusPlus app campaign", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The ask", title: "Get people to download ProvidusPlus, finish setting up, and keep using it." },
      {
        type: "text",
        body: [
          "Most banking happens in between things, in traffic, in the back of a car, on the way somewhere. The ProvidusPlus app needed to feel like it belonged right there.",
          "The ask was bigger than a download. People had to download it, then finish setting up, then keep using it.",
        ],
      },
      { type: "section", label: "Act one", title: "Sell the moment." },
      {
        type: "text",
        body: [
          "I built the campaign in two acts. Act one sells the moment: the phone buckled into a car seat, \u201cSeamless transactions on the go\u201d, stretched from a social post to a 20 by 10 billboard.",
        ],
      },
      {
        type: "carousel",
        label: "Act one, the moment",
        items: [
          { src: "/work/app/social.webp", alt: "Social post, experience seamless transactions on the go" },
          { src: "/work/app/billboard.webp", alt: "20 by 10 billboard, experience seamless transactions on the go" },
        ],
      },
      { type: "section", label: "Act two", title: "Bring people in, and keep them." },
      {
        type: "text",
        body: [
          "Act two brings people in and keeps them. Bold yellow prompts ask people to complete setup and earn as they transact, because a download that never finishes registration is a download that never pays off.",
        ],
      },
      {
        type: "carousel",
        label: "Act two, setup and rewards",
        items: [
          { src: "/work/app/setup.webp", alt: "Complete your setup to start earning" },
          { src: "/work/app/transact.webp", alt: "The more you transact, the more you gain" },
        ],
      },
      { type: "section", label: "Matchday", title: "Matchday, in your pocket." },
      {
        type: "text",
        body: [
          "The Premier League is back, and for a lot of fans, so is the rush to fund a betting or gaming wallet before kick off. The ask was to position ProvidusPlus as the quickest way to fund Bet9ja and gaming wallets, timed to the start of the new season.",
          "I led with the moment, not the bank: stadium lights, a phone showing the funding screen and a headline fans already feel, \u201cThe Premier League is back!\u201d For gaming, a familiar face, a phone in hand and one simple promise: funding is now easier.",
        ],
      },
      {
        type: "carousel",
        label: "Bet9ja funding posts",
        items: [
          { src: "/work/app/bet-1.webp", alt: "The Premier League is back, post one" },
          { src: "/work/app/bet-2.webp", alt: "The Premier League is back, post two" },
          { src: "/work/app/bet-3.webp", alt: "Funding your console is now simpler with the ProvidusPlus app" },
        ],
      },
    ],
  },
  {
    slug: "world-cup-2026-logo",
    position: 9,
    status: "published",
    category: "brand-comms",
    subgroup: "editorial",
    badge: "Editorial",
    kind: "Visual essay",
    client: "Ripe Creatives",
    year: "2026",
    title: "Brilliant or terrible? Depends who you ask.",
    summary: "A visual essay on the World Cup 2026 logo, built like a trial so the reader gets to be the jury.",
    tags: ["Editorial", "Visual essay", "Brand thinking"],
    meta: [
      { label: "Role", value: "Designer and writer" },
      { label: "Client", value: "Ripe Creatives" },
      { label: "Year", value: "2026" },
      { label: "Format", value: "Instagram carousel" },
    ],
    cover: { src: "/work/worldcup/cover.webp", alt: "World Cup 2026 logo visual essay", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The brief", title: "Make a design argument people actually want to read." },
      { type: "text", body: [
        "Ripe Creatives wanted a post that took a stand on the loudest design debate of the year, the FIFA World Cup 2026 logo, without picking a side too early.",
        "I treated it like a trial. A cold open, the case against, the case for, the creative directors who weighed in, then the logo in the wild. The reader is the jury.",
      ] },
      { type: "section", label: "The essay", title: "Eleven pages, one question." },
      {
        type: "carousel",
        label: "The visual essay, 11 slides",
        items: [
          { src: "/work/worldcup/s-01.webp", alt: "The World Cup 2026 logo is either brilliant or terrible" },
          { src: "/work/worldcup/s-02.webp", alt: "Every few years FIFA hands the world a symbol" },
          { src: "/work/worldcup/s-03.webp", alt: "A bold blocky 26" },
          { src: "/work/worldcup/s-04.webp", alt: "Here is where the conversation fractures" },
          { src: "/work/worldcup/s-05.webp", alt: "The layered 26 pattern" },
          { src: "/work/worldcup/s-06.webp", alt: "Who judges a logo" },
          { src: "/work/worldcup/s-07.webp", alt: "Who is a logo actually for" },
          { src: "/work/worldcup/s-08.webp", alt: "A logo is not a brand" },
          { src: "/work/worldcup/s-09.webp", alt: "The people calling it bland aren't wrong" },
          { src: "/work/worldcup/s-10.webp", alt: "Does great brand design need to move everyone" },
          { src: "/work/worldcup/s-11.webp", alt: "So. What do you think?" },
        ],
      },
      { type: "decisions", items: [
        { title: "Let the logo lead", body: "Every page keeps the mark in view, so the argument is always about something the reader can see." },
        { title: "Mood follows the argument", body: "The palette shifts from black to red to blue as the debate does, so the colour tells you where you are." },
        { title: "End on a question", body: "The last page hands the verdict to the reader: \u201cSo. What do you think?\u201d" },
      ] },
      { type: "quote", text: "The real debate isn't about this logo. It's about what we believe design is supposed to do.", cite: "Closing page" },
    ],
  },
  {
    slug: "what-ads-really-sell",
    position: 10,
    status: "published",
    category: "brand-comms",
    subgroup: "editorial",
    badge: "Editorial",
    kind: "Visual essay",
    client: "Ripe Creatives",
    year: "2026",
    title: "What ads really sell.",
    summary: "A seven page visual essay on why people buy what they buy, from vintage Nigerian beer ads to Beats.",
    tags: ["Editorial", "Visual essay", "Advertising"],
    meta: [
      { label: "Role", value: "Designer and writer" },
      { label: "Client", value: "Ripe Creatives" },
      { label: "Year", value: "2026" },
      { label: "Format", value: "Instagram carousel" },
    ],
    cover: { src: "/work/ads/cover.webp", alt: "What ads really sell visual essay", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The brief", title: "Explain what advertising has always really sold." },
      { type: "text", body: [
        "Ripe Creatives wanted a post that made brand thinking feel obvious. The idea was to start with old ads people recognise, ask what they notice, and let the answer arrive on the next page.",
        "Vintage Mercedes-Benz, Gulder and Star posters pasted on real walls set the scene. Then the turn: what those ads sold had very little to do with the product.",
      ] },
      { type: "section", label: "The essay", title: "Seven pages, one idea." },
      {
        type: "carousel",
        label: "The visual essay, 7 slides",
        items: [
          { src: "/work/ads/s-01.webp", alt: "What do you notice about these ads" },
          { src: "/work/ads/s-02.webp", alt: "Gulderman and Star posters" },
          { src: "/work/ads/s-03.webp", alt: "Monsieur Rochas" },
          { src: "/work/ads/s-04.webp", alt: "What those ads sold" },
          { src: "/work/ads/s-05.webp", alt: "Advertising and psychologists" },
          { src: "/work/ads/s-06.webp", alt: "Beats by Dre" },
          { src: "/work/ads/s-07.webp", alt: "Louis Vuitton billboard" },
        ],
      },
      { type: "decisions", items: [
        { title: "Start with a question", body: "\u201cWhat do you notice about these ads?\u201d makes the reader do the first bit of thinking." },
        { title: "Old ads on real walls", body: "Weathered brick and torn billboards make history feel close, not academic." },
        { title: "A speech bubble to turn pages", body: "The tail on each page points forward, so the story keeps moving." },
      ] },
      { type: "quote", text: "What does buying this say about the person buying it?", cite: "Closing page" },
    ],
  },
  {
    slug: "event-identity",
    position: 11,
    status: "published",
    category: "campaigns",
    subgroup: "events",
    badge: "Campaign",
    kind: "Event identity",
    client: "ProvidusBank, Equinorth Capital",
    year: "2025/26",
    title: "One night, every distance.",
    summary: "Three events, three rooms: a poetry evening in black and gold, a golf day on real turf, and a partners night where every logo gets equal room.",
    tags: ["Event identity", "Stage and signage", "Print and digital"],
    meta: [
      { label: "Role", value: "Co designer, designer" },
      { label: "Events", value: "World Poetry Day, Swing Against Cancer, Partners Night" },
      { label: "Year", value: "2025/26" },
      { label: "Touchpoints", value: "Stage, LED screens, wayfinding, poet cards, step and repeat" },
    ],
    cover: { src: "/work/events/cover.webp", alt: "Event identity work", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The ask", title: "One night has to work at every distance." },
      {
        type: "text",
        body: [
          "Events are judged from three places: across the hall, at the door, and in the hand. A good identity holds up at all three.",
          "Three events, three very different rooms: a poetry evening built on words, a charity golf day on real turf, and a partners night where every logo needs equal room.",
        ],
      },
      { type: "section", label: "World Poetry Day", title: "Power & Order: Freedom & Illusion." },
      {
        type: "text",
        body: [
          "Seven editions in, ProvidusBank's World Poetry Day brings poets from Spain, Portugal, Germany, Mexico and Nigeria onto one stage. I co designed the 7th edition identity, big enough to carry a whole evening, from the stage to the screens to the hallway outside.",
          "I built everything around the theme. The words break into tall vertical columns, set in a black and gold world with a radiating line texture, and it runs through every touchpoint: the stage backdrop, LED screens, step and repeat, poet cards, a history timeline and wayfinding that walks guests to the banquet hall.",
        ],
      },
      {
        type: "carousel",
        label: "World Poetry Day, 7th edition",
        items: [
          { src: "/work/events/wpd-main.webp", alt: "Stage backdrop, power order freedom illusion" },
          { src: "/work/events/wpd-cover.webp", alt: "Title screen" },
          { src: "/work/events/wpd-vertical.webp", alt: "Vertical theme screen" },
          { src: "/work/events/wpd-timeline.webp", alt: "History timeline" },
          { src: "/work/events/wpd-stage.webp", alt: "LED screen, centre piece" },
          { src: "/work/events/wpd-stage2.webp", alt: "LED screen, radiating lines" },
          { src: "/work/events/wpd-backdrop.webp", alt: "Step and repeat backdrop" },
          { src: "/work/events/wpd-poets.webp", alt: "Poet lineup wall" },
          { src: "/work/events/wpd-wayfinding.webp", alt: "Wayfinding signs to the banquet hall" },
          { src: "/work/events/wpd-cards.webp", alt: "Poet cards" },
        ],
      },
      { type: "section", label: "Swing Against Cancer", title: "A tee off for a cause." },
      {
        type: "text",
        body: [
          "A charity golf tournament at Ikoyi Golf Course, run by ProvidusBank with the Foundation for Cancer Care to raise support for cancer care.",
          "The ProvidusBank mark became the golf ball, sitting on the tee and waiting for the swing. Bold yellow and white type on real turf keeps it sporty, not sombre.",
        ],
      },
      {
        type: "carousel",
        label: "Swing Against Cancer",
        items: [
          { src: "/work/events/golf-poster.webp", alt: "Swing Against Cancer poster" },
          { src: "/work/events/golf-banner.webp", alt: "Swing Against Cancer banner" },
        ],
      },
      { type: "section", label: "Partners Night 2025", title: "One night, every partner." },
      {
        type: "text",
        body: [
          "An evening for Equinorth Capital to thank the banks and institutions it works with.",
          "A clean white step and repeat where every partner's logo gets equal room, with the Partners Night 2025 mark, green and gold, holding the centre.",
        ],
      },
      {
        type: "carousel",
        label: "Partners Night 2025",
        items: [
          { src: "/work/events/partners-stage.webp", alt: "Partners Night step and repeat on stage" },
          { src: "/work/events/partners-wall.webp", alt: "Partners Night logo wall" },
        ],
      },
      { type: "quote", text: "An event identity has to work at every distance, from across the hall to the card in your hand.", cite: "Looking back" },
    ],
  },
  {
    slug: "bank-communications",
    position: 12,
    status: "published",
    category: "brand-comms",
    subgroup: "comms",
    badge: "Brand",
    kind: "Communications",
    client: "ProvidusBank",
    year: "2025/26",
    title: "Invitations, not announcements.",
    summary: "Emails, a trifold brochure and internal comms for a bank, designed to be opened, understood and acted on.",
    tags: ["Communications", "Email design", "Print", "Internal comms"],
    meta: [
      { label: "Role", value: "Designer" },
      { label: "Client", value: "ProvidusBank" },
      { label: "Year", value: "2025/26" },
      { label: "Formats", value: "Email, A5 trifold brochure, internal mailers" },
    ],
    cover: { src: "/work/comms/cover.webp", alt: "ProvidusBank communications", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The ask", title: "Make a bank's messages worth opening." },
      {
        type: "text",
        body: [
          "Most bank communication gets skimmed or ignored. I worked across three audiences: premium clients, everyday customers and businesses, and the bank's own staff.",
          "The rule was the same for all three. One idea per message, one strong visual, and the details easy to scan.",
        ],
      },
      { type: "section", label: "Premium clients", title: "Invitations, not announcements." },
      {
        type: "text",
        body: [
          "A bank's most valuable clients don't want a newsletter. They want to feel let in on something: a private weekend at the Monaco Grand Prix, an invitation only Dubai property consultation.",
          "I treated every email like an invitation card. An editorial headline, rich destination photography, and the details gathered in one clean panel that is easy to scan. The Lifestyle Management brochure carries the same thinking into print, a black and gold trifold that answers the questions clients actually ask.",
        ],
      },
      {
        type: "carousel",
        label: "Premium client communications",
        items: [
          { src: "/work/comms/monaco.webp", alt: "Monaco Grand Prix invitation email" },
          { src: "/work/comms/dubai.webp", alt: "Private Dubai property consultation email" },
          { src: "/work/comms/faq1.webp", alt: "Lifestyle FAQ trifold, outside" },
          { src: "/work/comms/faq2.webp", alt: "Lifestyle FAQ trifold, inside" },
        ],
      },
      { type: "section", label: "Customers and businesses", title: "Everyday messages, made worth reading." },
      {
        type: "text",
        body: [
          "Not every email gets to be an event. Most have one job: get opened, get understood, get acted on. Each one leads with a single idea, one headline and one hero image, and keeps the details easy to scan.",
          "The set covers ProvidusPlus security tips, Regal for World Breastfeeding Week, the Providus Prime Kidz rebrand teaser, the 2026 SME Development Programme, a summer travel guide, new premium lifestyle partners, an instant card activation notice and the Diaspora Banking propositions.",
        ],
      },
      {
        type: "carousel",
        label: "Customer and business emails",
        items: [
          { src: "/work/comms/e1.webp", alt: "ProvidusPlus Valentine's security tips" },
          { src: "/work/comms/e2.webp", alt: "Regal, World Breastfeeding Week" },
          { src: "/work/comms/e3.webp", alt: "Providus Prime Kidz rebrand teaser" },
          { src: "/work/comms/e4.webp", alt: "2026 SME Development Programme" },
          { src: "/work/comms/e5.webp", alt: "Summer travel guide" },
          { src: "/work/comms/e6.webp", alt: "Lifestyle, new premium partners" },
          { src: "/work/comms/e7.webp", alt: "Instant card activation notice" },
          { src: "/work/comms/e8.webp", alt: "Diaspora Banking propositions" },
        ],
      },
      { type: "section", label: "Internal", title: "Talking to the team." },
      {
        type: "text",
        body: [
          "Internal emails are the ones everybody skims. Cyber security tips, policy attestations, recycling rules: important, and very easy to ignore. The ask came from IT Risk, HR, Operations, Sales and Sustainability, and it was the same each time. Make people want to open it.",
          "I gave every message a face. A padlocked phone for mobile device risk, a bell over a laptop for staff attestation, a real recycling bin under a pun of a headline. One strong visual and one headline do the hooking, and a tidy yellow panel carries the checklist.",
        ],
      },
      {
        type: "carousel",
        label: "Internal communications",
        items: [
          { src: "/work/comms/i1.webp", alt: "Mobile device risk, your phone is also a target" },
          { src: "/work/comms/i2.webp", alt: "Yearly staff attestation" },
          { src: "/work/comms/i3.webp", alt: "Bin there, done that" },
          { src: "/work/comms/i4.webp", alt: "Sort today, sustain tomorrow" },
          { src: "/work/comms/i5.webp", alt: "Public holiday notification" },
          { src: "/work/comms/i6.webp", alt: "Activation and client onboarding for Lifestyle Management" },
          { src: "/work/comms/i7.webp", alt: "Service process automation" },
        ],
      },
    ],
  },
  {
    slug: "equinorth-capital",
    position: 13,
    status: "published",
    category: "brand-comms",
    subgroup: "corporate",
    badge: "Brand",
    kind: "Company profile and social",
    client: "Equinorth Capital",
    year: "2025/26",
    title: "Making trade finance feel tangible.",
    summary: "A company profile and a twelve post social series that turned an invisible product into crops, containers and one confident green.",
    tags: ["Corporate", "Company profile", "Social media"],
    meta: [
      { label: "Role", value: "Designer" },
      { label: "Client", value: "Equinorth Capital" },
      { label: "Year", value: "2025/26" },
      { label: "Formats", value: "Company profile, social series" },
    ],
    cover: { src: "/work/equinorth/cover.webp", alt: "Equinorth Capital profile and social", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The ask", title: "Make trade finance feel tangible." },
      {
        type: "text",
        body: [
          "Trade finance is invisible by nature: receivables, collateral, cash flow gaps. Equinorth Capital needed it to look like what it really moves, crops, containers and real economies.",
          "The ask was a visual voice across the company profile and social, confident and clear enough for investors and exporters alike.",
        ],
      },
      { type: "section", label: "The approach", title: "One colour doing the heavy lifting." },
      {
        type: "text",
        body: [
          "A vivid Equinorth green against clean white and deep black. Real world imagery, tractors, cargo ships, warehouses, grounds every claim, and the profile turns projections and opportunities into simple, numbered blocks.",
        ],
      },
      { type: "section", label: "Company profile", title: "Selected pages." },
      {
        type: "carousel",
        label: "Company profile, selected pages",
        items: [
          { src: "/work/equinorth/p1.webp", alt: "2025 Key Achievements, 2026 Strategic Outlook" },
          { src: "/work/equinorth/p2.webp", alt: "Financial projection 2026" },
          { src: "/work/equinorth/p3.webp", alt: "Export product launch" },
          { src: "/work/equinorth/p4.webp", alt: "Investment opportunities in Equinorth" },
        ],
      },
      { type: "section", label: "Social series", title: "Twelve posts, one green thread." },
      {
        type: "text",
        body: [
          "Educational posts explain trade finance in a single line. Seasonal posts for Eid, New Year and Women's Day keep the brand present between campaigns. Every post carries the same green rule along its bottom edge, so the grid reads as one.",
        ],
      },
      {
        type: "carousel",
        label: "Social series, 12 posts",
        items: [
          { src: "/work/equinorth/s01.webp", alt: "Capital moves first" },
          { src: "/work/equinorth/s02.webp", alt: "Food and minerals remain the backbone of real economies" },
          { src: "/work/equinorth/s03.webp", alt: "Take bold steps" },
          { src: "/work/equinorth/s04.webp", alt: "Africa's export advantage" },
          { src: "/work/equinorth/s05.webp", alt: "Securing your trade, strengthening your trust" },
          { src: "/work/equinorth/s06.webp", alt: "Smooth cash flow keeps your business moving" },
          { src: "/work/equinorth/s07.webp", alt: "Keep your business running with smart trade finance" },
          { src: "/work/equinorth/s08.webp", alt: "Eid Mubarak" },
          { src: "/work/equinorth/s09.webp", alt: "Happy New Year 2026" },
          { src: "/work/equinorth/s10.webp", alt: "2026 focus area" },
          { src: "/work/equinorth/s11.webp", alt: "How our trade finance helps your business grow" },
          { src: "/work/equinorth/s12.webp", alt: "Happy International Women's Day" },
        ],
      },
    ],
  },
  {
    slug: "sweet-sensation",
    position: 14,
    status: "published",
    category: "campaigns",
    subgroup: "",
    badge: "Campaign",
    kind: "Brand campaign",
    client: "Sweet Sensation",
    year: "2024",
    title: "Thirty years of classic faves.",
    summary: "Two product launches, a 30th anniversary and a steady run of promos for one of Nigeria's best known food brands.",
    tags: ["Campaign", "Food and FMCG", "Social", "Motion"],
    meta: [
      { label: "Role", value: "Sole designer" },
      { label: "Client", value: "Sweet Sensation" },
      { label: "Year", value: "2024" },
      { label: "Shown", value: "Launches, 30th anniversary, promos" },
    ],
    cover: { src: "/work/sweet/cover.webp", alt: "Sweet Sensation campaign work", ratio: 2.4 },
    theme: lightTheme,
    blocks: [
      { type: "section", label: "The ask", title: "Launch two products and celebrate thirty years." },
      {
        type: "text",
        body: [
          "Sweet Sensation has fed Nigerians for three decades. For its 30th anniversary, the smartest move was bringing back the dishes people already loved.",
          "As sole designer, I launched two new products, City Saver and Snack Stop, led the 30th anniversary campaign and kept a steady stream of promos moving.",
        ],
      },
      { type: "section", label: "The approach", title: "Bring the classics back, and make them stop a scroll." },
      {
        type: "text",
        body: [
          "Old menus came back as Classic Faves, archive ad videos were pulled back out, and static designs became motion for wider distribution.",
          "For launches and promos the look stayed bold orange red, with big food photography and one clear offer per post, made to stop a hungry scroll.",
        ],
      },
      {
        type: "carousel",
        label: "Launches, 30th anniversary and promos",
        items: [
          { src: "/work/sweet/s01.webp", alt: "Little bites, big surprises" },
          { src: "/work/sweet/s02.webp", alt: "Snack Stop is here" },
          { src: "/work/sweet/s03.webp", alt: "Celebrating version 3.0" },
          { src: "/work/sweet/s04.webp", alt: "Our Classic Faves" },
          { src: "/work/sweet/s05.webp", alt: "Xmas deal, buy one get one free" },
          { src: "/work/sweet/s06.webp", alt: "Buy one get one free deal on top up rice, Abeokuta" },
          { src: "/work/sweet/s07.webp", alt: "No meal prep, we got you" },
          { src: "/work/sweet/s08.webp", alt: "Buy one get one, Lagos" },
          { src: "/work/sweet/s09.webp", alt: "Turn up this weekend the crispy way" },
          { src: "/work/sweet/s10.webp", alt: "What's your vibe" },
          { src: "/work/sweet/s11.webp", alt: "Boga combo loaded feast" },
        ],
      },
    ],
  },
];
