import type { LanguageId, UnlockedConcept } from "@/types";

/**
 * Curated zero-API sample library (synthetic textbook-style passages).
 * Covers all four supported code-switching language pairs so learners and
 * hackathon judges can explore the Before-vs-After experience immediately,
 * even offline or when free-tier API rate limits are reached.
 */
export const SAMPLE_CONCEPTS: readonly UnlockedConcept[] = [
  {
    id: "sample-hinglish-idempotent",
    language: "hinglish",
    subject: "Computer Science · APIs",
    source: "sample",
    createdAt: "2026-12-19T00:00:00.000Z",
    originalText:
      "An idempotent HTTP method guarantees that making multiple identical requests leaves the server state identical to making a single request, avoiding unintended side effects during retries over unreliable networks.",
    payload: {
      title: "Idempotent HTTP Methods",
      oneLineSummary:
        "Ek request ko 1 baar bhejo ya 5 baar, agar server ka final result same rahe toh woh idempotent hai.",
      codeSwitchedExplanation:
        "Jab aap browser ya app se server ko request bhejte ho, toh har HTTP Method ka ek fixed kaam hota hai. Agar koi request Idempotent hai, toh usse 1 baar bhejo ya 5 baar, final Server State bilkul same rehta hai. Matlab extra baar click karne se koi unwanted Side Effect (jaise double payment ya duplicate order) nahi hota. Isi wajah se slow internet par GET ya PUT ko auto-retry karna safe mana jata hai, jabki checkout wale POST call ko retry karna risky ho sakta hai.",
      stepByStep: [
        "Client server ko ek identical request bhejta hai (jaise profile address update karna).",
        "Network slow hone par app ya user wahi same request dubara bhej deta hai.",
        "Server pehli baar change apply karta hai; doosri aur teesri baar result change nahi hota.",
        "Final database state bilkul waise hi rehta hai jaise sirf 1 successful call hui ho.",
      ],
      jargonTerms: [
        {
          term: "HTTP Method",
          pronunciation: "AITCH-tee-tee-pee METH-uhd",
          shortMeaning:
            "Request ka action label (jaise GET, PUT, POST, DELETE) jo server ko batata hai kya karna hai.",
          dailyLifeAnalogy:
            "Chai tapri par order dene ka verb — 'dekhna' (menu padhna), 'badalna', ya 'naya order lagana'.",
          whyKeepEnglish:
            "API docs, Postman, interview sawalon, aur code mein yahi exact labels use hote hain.",
        },
        {
          term: "Idempotent",
          pronunciation: "eye-dem-POH-tent",
          shortMeaning:
            "Aisa operation jisko baar-baar repeat karne par bhi final output pehli baar jaisa hi rahe.",
          dailyLifeAnalogy:
            "Lift ka 4th floor button — 1 baar dabao ya 10 baar, lift 4th floor par ek hi baar jayegi.",
          whyKeepEnglish:
            "System design interviews aur backend textbooks mein is concept ka koi common Hindi synonym nahi chalta.",
        },
        {
          term: "Server State",
          pronunciation: "SUR-vur STAYT",
          shortMeaning:
            "Us waqt server aur database ke andar saved actual data ki condition.",
          dailyLifeAnalogy:
            "Bank passbook ka current balance — transaction ke baad jo final number likha hota hai.",
          whyKeepEnglish:
            "Debugging aur backend architecture discuss karte waqt sabhi developers isi term ko bolte hain.",
        },
        {
          term: "Side Effect",
          pronunciation: "SIDE ih-FEKT",
          shortMeaning:
            "Expected data read/update ke alawa koi extra badlaav jo system mein ho jaye (jaise double charge).",
          dailyLifeAnalogy:
            "Sirf balance check karne gaye ATM par, aur galti se paise bhi kat jayein.",
          whyKeepEnglish:
            "Software engineering aur React/API docs mein yeh ek core exam aur interview keyword hai.",
        },
      ],
      commonMistake:
        "Students aksar sochte hain ki Idempotent ka matlab 'server hamesha same response message bhejega'. Zaroori nahi — DELETE doosri baar 404 de sakta hai, par Server State (item deleted hai) same rehta hai.",
      conceptCheck: {
        question:
          "Train ticket booking app par 'Pay Now' button click karne par network atak gaya. Kaunsa behavior Idempotent design dikhata hai?",
        options: [
          "Har retry par account se naya ₹500 kat jana.",
          "3 retry jaane ke baad bhi sirf 1 ticket book hona aur 1 hi baar paisa katna.",
          "App ka har baar alag screen theme dikhana.",
          "Network error aate hi user ko logout kar dena.",
        ],
        correctIndex: 1,
        explanation:
          "Sahi! Repeat request ke bawajood final Server State (1 ticket + 1 payment) unchanged rahe, yahi Idempotent ka asli matlab hai.",
      },
    },
  },
  {
    id: "sample-marathi-bernoulli",
    language: "marathi",
    subject: "Physics · Fluid Mechanics",
    source: "sample",
    createdAt: "2026-12-19T00:00:00.000Z",
    originalText:
      "According to Bernoulli's principle, for an incompressible, non-viscous fluid in steady streamline flow, an increase in fluid velocity occurs simultaneously with a decrease in static fluid pressure or potential energy.",
    payload: {
      title: "Bernoulli's Principle",
      oneLineSummary:
        "Fluid jithe vegane vahato, tithe tyacha side pressure kami hoto — energy balance rahnyasathi.",
      codeSwitchedExplanation:
        "Jeva ekhadya pipe madhun pani kinva hawa steady flow karte, teva Bernoulli's Principle sangto ki jithe Velocity jast hote, tithe Fluid Pressure kami hoto. Pipe cha Cross-Sectional Area jar chhota jhala, tar fluid la titkach volume kadhayla jast vegane vahaave lagte. Speed vadhli mhanun tyachi kinetic energy vadhte, ani total energy balance rakhayla pipe chya bhinti varcha pressure kami hoto. Yaach logic var airplane chya wing la var uchalnari lift tayar hote.",
      stepByStep: [
        "Fluid ekha uniform pipe madhun shant ani steady line madhe vahaayla suruvat karto.",
        "Pipe pudhe chhota (narrow Cross-Sectional Area) jhala ki pani tyach vele madhe baher kadhayla fast hoto.",
        "Velocity vadhlaya mule kinetic energy vadhte, mhanun static Fluid Pressure khali yeto.",
        "Low pressure ani high pressure madhla farak force tayar karto (jase spray bottle kinva wing lift).",
      ],
      jargonTerms: [
        {
          term: "Bernoulli's Principle",
          pronunciation: "ber-NOO-leez PRIN-suh-pul",
          shortMeaning:
            "Flowing fluid madhe speed ani pressure ulte (inverse) direction madhe badaltat ha niyam.",
          dailyLifeAnalogy:
            "Tap chya pipe che tond angthyane dabalyavar pani lamb ani fast jate, pan pipe madhla side pressure kami hoto.",
          whyKeepEnglish:
            "Board exams, JEE/MHT-CET ani physics practicals madhe yach english naavane prashna yetat.",
        },
        {
          term: "Velocity",
          pronunciation: "vuh-LOS-uh-tee",
          shortMeaning:
            "Specific direction madhe fluid kinva object chi speed (veg).",
          dailyLifeAnalogy:
            "Local train kiti fast jatey — fatakavar ubhe rahun baghtana disnara veg.",
          whyKeepEnglish:
            "Physics formulas (v) ani numericals madhe speed peksha Velocity ha exact term garjecha asto.",
        },
        {
          term: "Fluid Pressure",
          pronunciation: "FLOO-id PRESH-ur",
          shortMeaning:
            "Pani kinva hawa aplya aaju-baju chya bhinti var kiti force ne dhakalte te maap.",
          dailyLifeAnalogy:
            "Cycle chya tyre madhli hawa aatun rubber la baher dhakalte.",
          whyKeepEnglish:
            "Numerical questions ani Pascal units sobat nehami haach term vaparla jato.",
        },
        {
          term: "Cross-Sectional Area",
          pronunciation: "KRAWSS SEK-shuh-nul AIR-ee-uh",
          shortMeaning:
            "Pipe madhun aatun baghitlyavar disnarya golakar bhaagacha aakar (rundi).",
          dailyLifeAnalogy:
            "Gajar kinva kakdi gol kaplyavar disnari varchi chakti.",
          whyKeepEnglish:
            "Continuity equation (A1v1 = A2v2) sodvtana ha technical shabda mahatvacha asto.",
        },
      ],
      commonMistake:
        "Baryach students na watte ki pipe chhota jhala tar velocity sobat pressure pan vadhel. Khare tar static Fluid Pressure kami hoto karan kinetic energy vadhte.",
      conceptCheck: {
        question:
          "Ek horizontal pipe madhun pani vahat aahe. Pipe pudhe ekdam narrow (chhota) jhala tar kay hoil?",
        options: [
          "Velocity kami hoil ani Fluid Pressure kami hoil.",
          "Velocity vadhel ani Fluid Pressure pan vadhel.",
          "Velocity vadhel ani Fluid Pressure kami hoil.",
          "Donhi same rahtil, kahi farak padnar nahi.",
        ],
        correctIndex: 2,
        explanation:
          "Barobar! Narrow bhagat pani fast vahaave lagte (Velocity vadhte), ani energy balance sathi tithe Fluid Pressure kami hoto.",
      },
    },
  },
  {
    id: "sample-bangla-photosynthesis",
    language: "bangla",
    subject: "Biology · Plant Science",
    source: "sample",
    createdAt: "2026-12-19T00:00:00.000Z",
    originalText:
      "During photosynthesis, chlorophyll pigments inside chloroplasts absorb photons of sunlight to synthesize ATP and NADPH, driving the conversion of carbon dioxide and water into glucose and oxygen.",
    payload: {
      title: "Photosynthesis & Light Energy",
      oneLineSummary:
        "Gachh surjer alo ke chemical energy (ATP) te bodle jol ar CO2 diye nijer khabar glucose toiri kore.",
      codeSwitchedExplanation:
        "Gachh nijer khabar nije bananor process ke Photosynthesis bole, ja surjer aloke chemical energy te bodlay. Ei puro kajta patar bhetore thaka chhoto Chloroplast cell part er moddhe hoy. Oi jaygay thaka Chlorophyll pigment surjer alo shushe ney, jar phole ATP (cell er rechargeable energy packet) toiri hoy. Pore ei energy diye gachh carbon dioxide ar jol ke glucose ar oxygen e convert kore.",
      stepByStep: [
        "Gachher pata surjer alo ar batash theke carbon dioxide grohon kore.",
        "Chloroplast er bhetore thaka Chlorophyll oi alo shushe energy collect kore.",
        "Oi energy diye jol (H2O) bhenge oxygen ber hoy ar ATP energy packet toiri hoy.",
        "ATP use kore CO2 ke glucose (gachher khabar) e convert kora hoy.",
      ],
      jargonTerms: [
        {
          term: "Photosynthesis",
          pronunciation: "foh-toh-SIN-thuh-sis",
          shortMeaning:
            "Alo (photo) use kore gachher khabar bananor (synthesis) natural process.",
          dailyLifeAnalogy:
            "Solar cooker er moto — surjer alo niye ranna (khabar toiri) kora.",
          whyKeepEnglish:
            "Science textbook, board exam ar NEET/medical diagrams e ei exact term ta thake.",
        },
        {
          term: "Chloroplast",
          pronunciation: "KLOR-oh-plast",
          shortMeaning:
            "Patar cell er bhetore thaka chhoto sobuj kitchen, jekhane khabar toiri hoy.",
          dailyLifeAnalogy:
            "Barir ranna-ghor (kitchen) jekhane sob upokoron mile khabar hoy.",
          whyKeepEnglish:
            "Cell structure diagram labelling er jonno exact English spelling mone rakha dorkar.",
        },
        {
          term: "Chlorophyll",
          pronunciation: "KLOR-oh-fil",
          shortMeaning:
            "Sobuj pigment (rong) ja surjer alo capture kore — etar jonnoi pata sobuj dekhay.",
          dailyLifeAnalogy:
            "Solar panel er glass, ja surjer roshni ke capture kore current banay.",
          whyKeepEnglish:
            "Students prayi Chloroplast ar Chlorophyll guliye fele — English term alada vabe chine rakha valo.",
        },
        {
          term: "ATP",
          pronunciation: "AY-tee-PEE",
          shortMeaning:
            "Cell er energy currency — khabar banano ba kaj korar jonno ready energy packet.",
          dailyLifeAnalogy:
            "Mobile power bank ba recharge kora battery, ja dorkar hole energy dey.",
          whyKeepEnglish:
            "Puro biology syllabus e ATP short form ta universally eki vabe byabohar hoy.",
        },
      ],
      commonMistake:
        "Oneke bhabe Chlorophyll ar Chloroplast eki jinish. Mone rakhben: Chloroplast holo puro 'kitchen room', ar Chlorophyll holo tar bhetore thaka 'solar panel pigment'.",
      conceptCheck: {
        question:
          "Gachher patar bhetore kon pigment ta surjer alo directly shushe nite sahajjo kore?",
        options: ["Chlorophyll", "Glucose", "Oxygen", "Stomata"],
        correctIndex: 0,
        explanation:
          "Ekdum thik! Chlorophyll holo sobuj pigment ja sunlight absorb kore Photosynthesis shuru kore.",
      },
    },
  },
  {
    id: "sample-tamil-recursion",
    language: "tamil",
    subject: "Computer Science · Algorithms",
    source: "sample",
    createdAt: "2026-12-19T00:00:00.000Z",
    originalText:
      "Recursion solves a problem by having a function invoke itself on smaller inputs until reaching a base case; omitting or misconfiguring that terminating condition exhausts the call stack and triggers a stack overflow error.",
    payload: {
      title: "Recursion & Stack Overflow",
      oneLineSummary:
        "Oru function thannai thane chinna problem ku call pannum; stop panna Base Case illana memory full aagidum.",
      codeSwitchedExplanation:
        "Programming la oru function thannai thane marubadiyum call pannina, adhai Recursion nu solrom. Ovvoru call um computer memory la irukura Call Stack la oru pudhu plate maadhiri add aagite pogum. Adha stop panna oru clear Base Case kandippa ezhudhanum, illana function nikkama odite irukkum. Memory full aana udane program Stack Overflow error kuduthu crash aagidum.",
      stepByStep: [
        "Periya problem ah chinna same problem ah pirichu function thannai call pannudhu.",
        "Ovvoru pending call um Call Stack memory la mela mela store aagudhu.",
        "Input chinna aagi Base Case reach aana udane function puthu calls ah stop pannudhu.",
        "Return values stack mela irundhu keezha onna onna solve aagi final answer tharudhu.",
      ],
      jargonTerms: [
        {
          term: "Recursion",
          pronunciation: "ree-KUR-zhun",
          shortMeaning:
            "Periya velaiyai chinna same step ah pirichu oru function thannai thane call panra method.",
          dailyLifeAnalogy:
            "Oru box kulla innoru chinna box, adhu kulla innoru box nu thiranthu kadai-si gift edukkaradhu.",
          whyKeepEnglish:
            "Coding interviews, LeetCode, matrum CS exams la idhe English term dhan standard.",
        },
        {
          term: "Base Case",
          pronunciation: "BAYS kays",
          shortMeaning:
            "Recursive function eppo stop aaganum nu solra exact condition.",
          dailyLifeAnalogy:
            "Road la irukura red signal — stop aagala na traffic jam (crash) aagidum.",
          whyKeepEnglish:
            "Code review matrum debugging nerathula teachers/mentors indha exact keyword use pannuvaanga.",
        },
        {
          term: "Call Stack",
          pronunciation: "KAWL stak",
          shortMeaning:
            "Pending function calls ellam line la (Last-In First-Out) store aagura memory area.",
          dailyLifeAnalogy:
            "Mess/canteen la mela mela adakki vachirukura plates — kadaisila vacha plate ah dhan modhalla eduppom.",
          whyKeepEnglish:
            "Error messages (stack trace) padikkum podhu Call Stack purinjirundha bug seekiram kandupidikkalam.",
        },
        {
          term: "Stack Overflow",
          pronunciation: "STAK oh-vur-FLOH",
          shortMeaning:
            "Call Stack memory limit thandi pogum podhu program crash aagura error.",
          dailyLifeAnalogy:
            "Plate rack capacity 20 dhan irukku, aana 200 plates adakkina ellam keezha vizhunthu odaiyuradhu.",
          whyKeepEnglish:
            "Compiler/runtime terminal la appadiye indha exact English error message dhan varum.",
        },
      ],
      commonMistake:
        "Pudhu learners sila neram Base Case ezhudhuvaanga, aana input ah chinna aakka (n - 1) marandhuduvaanga. Input maarala na function Base Case eh reach pannaadhu.",
      conceptCheck: {
        question:
          "Oru recursive function `countdown(n)` la Base Case ezhudha marandhuttaa enna nadakkum?",
        options: [
          "Function automatic ah 10 step la stop aagidum.",
          "Output always zero nu print aagum.",
          "Program speed double aagidum.",
          "Call Stack full aagi Stack Overflow error varum.",
        ],
        correctIndex: 3,
        explanation:
          "Correct! Stop condition (Base Case) illana calls nikkama add aagi memory full aagum — adhan Stack Overflow.",
      },
    },
  },
];

export const DEFAULT_SAMPLE: UnlockedConcept = SAMPLE_CONCEPTS[0];

export function getSampleById(id: string): UnlockedConcept | undefined {
  return SAMPLE_CONCEPTS.find((sample) => sample.id === id);
}

export function getSamplesByLanguage(language: LanguageId): UnlockedConcept[] {
  return SAMPLE_CONCEPTS.filter((sample) => sample.language === language);
}
