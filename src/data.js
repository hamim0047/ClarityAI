// Curated, static research stimuli. Sources are real; responses and scenarios
// are authored for the prototype, not generated or verified live.
const src = (title, type, url, detail, limit) => ({
  title,
  type,
  url,
  detail,
  limit,
});
const c = (text, simple, source = null, reason = "") => ({
  text,
  simple,
  source,
  status: source === null ? "Uncertain" : "Source linked",
  reason,
});
export const scenarios = [
  {
    id: "study",
    question: "How can I improve my study routine?",
    title: "A flexible, evidence-informed study routine",
    summary:
      "Instead of spending all your time rereading, organize your week around recalling information and returning to it on different days. Research supports these techniques across many learning settings. The right session duration, workload and frequency depend on your goals and circumstances.",
    simple:
      "Test yourself and review on different days. Start with a small routine and change it if it does not work for you.",
    claims: [
      c(
        "Practice testing involves retrieving material from memory before checking the answer. Use closed-book questions, flashcards or a short explanation of a concept, then correct mistakes. A major review identifies practice testing as a useful alternative to passive rereading.",
        "Try answering without looking at your notes, then check your work.",
        0,
      ),
      c(
        "Distributed practice spreads learning over several sessions rather than concentrating the same work in one sitting. A meta-analysis of 242 studies placed distributed practice and practice testing among the strongest of the ten techniques examined.",
        "Review a topic on different days instead of cramming.",
        1,
      ),
      c(
        "Highlighting can help identify material, but a review found limited overall benefits when it is used as the main learning strategy. Turn highlighted points into questions you can answer independently.",
        "Use highlighting to make questions, not as your only study method.",
        0,
      ),
      c(
        "A 25-minute session followed by a five-minute break is a possible scheduling experiment, not a universally validated optimal duration.",
        "Try a short study session and adjust it.",
        null,
        "The cited reviews do not establish a universal ideal study-session duration.",
      ),
      c(
        "Your exam score improvement cannot be predicted from the study method alone. Prior knowledge, test format, sleep, practice quality and available time can change the result.",
        "No method guarantees a particular grade.",
        null,
        "No individual baseline or outcome data are available.",
      ),
    ],
    sources: [
      src(
        "Dunlosky et al. (2013) — Improving Students’ Learning With Effective Learning Techniques",
        "Peer-reviewed review",
        "https://pubmed.ncbi.nlm.nih.gov/26173288/",
        "Review of ten techniques; discusses the usefulness of retrieval practice and limitations of rereading and highlighting.",
        "Broad research synthesis, not a personal study timetable or a guarantee of grades.",
      ),
      src(
        "Donoghue & Hattie (2021) — A Meta-Analysis of Ten Learning Techniques",
        "Peer-reviewed meta-analysis",
        "https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2021.581216/full",
        "A quantitative synthesis of learning-technique studies found strong relative results for distributed practice and practice testing.",
        "Aggregate results do not establish the ideal spacing interval for a particular learner.",
      ),
    ],
    variants: [
      "Prioritize retrieval practice. On Monday, create questions from your notes; on Wednesday, answer them from memory; on Saturday, attempt a mixed quiz. Track errors rather than time alone.",
      "Prioritize spaced review. Divide a large chapter into three parts and revisit each part on several separate days. Keep the sessions flexible and reserve time for correcting misunderstandings.",
      "Start with a manageable routine: one short review session and a small self-test each day. Increase the workload only if you can maintain accuracy and consistency.",
    ],
    disagreement:
      "All three versions emphasize active learning and repetition. They differ in scheduling and initial workload; the evidence does not establish one exact timetable.",
    example:
      "Illustrative two-week plan: a student has four chapters and 45 minutes a day. Days 1–4: read one chapter and create five questions each day. Days 5–7: answer questions from earlier chapters without notes and maintain an error log. Days 8–12: revisit weak topics and mix questions from all four chapters. Days 13–14: take a practice test, compare error types and revise the next plan. If attention declines, divide a session into smaller blocks. This is an authored example, not a documented participant outcome.",
  },
  {
    id: "remote",
    question: "Is remote work more productive than office work?",
    title: "Hybrid work: what the evidence can and cannot establish",
    summary:
      "A large randomized trial found that working from home twice weekly did not reduce measured performance at one Chinese technology company, while staff retention improved. This is meaningful evidence for that hybrid arrangement, not proof that remote work is universally superior.",
    simple:
      "Working from home two days a week worked well in one large study. It may not work the same way in every job.",
    claims: [
      c(
        "Bloom and colleagues studied 1,612 employees over six months in a randomized comparison of a two-day home-working arrangement with full-time office attendance.",
        "Researchers compared hybrid work with office work in a large experiment.",
        0,
      ),
      c(
        "The hybrid group experienced about a one-third reduction in quitting and reported greater job satisfaction.",
        "Fewer people left their jobs in the hybrid group.",
        0,
      ),
      c(
        "The study detected no adverse effect on performance grades or promotions during the subsequent review period.",
        "The hybrid group did not perform worse on the measures studied.",
        1,
      ),
      c(
        "Fully remote teams, manufacturing jobs and organizations with different management practices may have substantially different outcomes.",
        "The study does not tell us what happens in every workplace.",
        null,
        "The study evaluated a specific employer, workforce and hybrid schedule.",
      ),
      c(
        "The best arrangement for a new team cannot be chosen using employee satisfaction alone; delivery quality, coordination and retention may need separate measurement.",
        "Measure several outcomes before choosing a work policy.",
        null,
        "Local goals, baseline metrics and working conditions are missing.",
      ),
    ],
    sources: [
      src(
        "Bloom, Han & Liang (2024) — Hybrid working from home improves retention without damaging performance",
        "Peer-reviewed randomized trial",
        "https://www.nature.com/articles/s41586-024-07500-2",
        "Primary study of hybrid working at a Chinese travel technology company; reports experimental outcomes on retention and job satisfaction.",
        "A single employer and a two-day hybrid schedule limit generalization.",
      ),
      src(
        "Stanford Report (2024) — Hybrid work study summary",
        "University research summary",
        "https://news.stanford.edu/stories/2024/06/hybrid-work-is-a-win-win-win-for-companies-workers",
        "University summary explains measured productivity, promotion and retention findings.",
        "Reports the same underlying trial; it is not an independent replication.",
      ),
    ],
    variants: [
      "A hybrid schedule is a reasonable option for comparable knowledge-work teams. The randomized study supports testing two home-working days without assuming performance will decline.",
      "Office attendance may still be important for mentoring and coordination. Use hybrid arrangements selectively, depending on how the team works.",
      "Run a time-limited local trial and assess delivery, quality, retention and satisfaction. Make the final policy contingent on the results rather than adopting a universal rule.",
    ],
    disagreement:
      "The variants differ in how readily they recommend hybrid work. They agree that evidence from one employer does not establish a universal policy.",
    example:
      "Illustrative eight-week workplace trial: define delivery quality, response time and staff satisfaction in week 1; observe the current arrangement for weeks 2–3; introduce a two-day hybrid arrangement for weeks 4–7; review comparable outcomes in week 8. The proposed trial is fictional and may be affected by workload or seasonal changes.",
  },
  {
    id: "recycle",
    question: "Does recycling always benefit the environment?",
    title: "Recycling is useful, but material and local infrastructure matter",
    summary:
      "Recycling can conserve resources and divert waste, but not all items are accepted or successfully recovered. Reducing unnecessary consumption and reusing items also deserve attention. Consult local collection guidance before deciding how to dispose of a specific object.",
    simple:
      "Recycle what your local service accepts. Reuse items when possible, and do not assume every recyclable-looking item belongs in the bin.",
    claims: [
      c(
        "Recycling recovers materials that can be used in new products, helping reduce demand for newly extracted resources and the amount of waste requiring disposal.",
        "Recycling can save materials and reduce waste.",
        0,
      ),
      c(
        "Local rules are important because collection and processing facilities differ. An item labeled recyclable may not be accepted by your particular service.",
        "Check what your local recycling service accepts.",
        1,
      ),
      c(
        "Some materials require specialized collection rather than ordinary municipal bins. EPA guidance specifically directs lead-acid batteries to retailers or appropriate hazardous-waste services.",
        "Some items, such as certain batteries, need special disposal.",
        1,
      ),
      c(
        "The exact greenhouse-gas benefit for a particular item cannot be determined from the recycling symbol alone. Transport, sorting and processing must be considered.",
        "A recycling logo does not tell you the full environmental benefit.",
        null,
        "No item-specific lifecycle assessment or local transport data are supplied.",
      ),
      c(
        "Whether a particular plastic container will actually be recovered depends on the local facility and market for the material.",
        "Some plastic may not be recycled even if it looks recyclable.",
        null,
        "The local collection system and material grade are unspecified.",
      ),
    ],
    sources: [
      src(
        "US EPA — Recycling Basics and Benefits",
        "Government guidance",
        "https://www.epa.gov/recycle/recycling-basics-and-benefits",
        "Explains resource conservation and other potential benefits of recycling.",
        "General US guidance does not quantify the impact for an individual item or locality.",
      ),
      src(
        "US EPA — How Do I Recycle Common Recyclables?",
        "Government guidance",
        "https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables",
        "Provides material-specific guidance and emphasizes suitable disposal routes.",
        "US-based collection advice may differ from services available in Bangladesh or elsewhere.",
      ),
    ],
    variants: [
      "Recycle accepted materials according to local rules; avoid placing unsuitable items in the collection stream.",
      "Prioritize preventing waste and reusing products, then recycle materials where a recovery route exists.",
      "Evaluate the specific material and disposal options before making a claim about its environmental benefit.",
    ],
    disagreement:
      "These perspectives emphasize different decisions: sorting, waste prevention, and material-specific assessment. None establishes that every recycling action is beneficial.",
    example:
      "Illustrative household audit: record one week of paper, glass, plastic and food waste. Ask the local collection service which items it accepts. Separate special waste and reduce avoidable packaging the following week. Compare the amount of waste produced, not just the amount placed in a recycling bin. No measured environmental saving is implied.",
  },
  {
    id: "ev",
    question:
      "Are electric cars really better for the environment than petrol cars?",
    title: "Electric cars: compare lifetime emissions, not only the exhaust",
    summary:
      "Electric cars often have lower lifetime greenhouse-gas emissions than comparable petrol cars, despite emissions associated with battery manufacturing. The result depends on the electricity used for charging, vehicle size, battery production and lifetime distance. Climate benefits are not equivalent to zero environmental impact.",
    simple:
      "Electric cars often produce less climate pollution over their whole life, but making batteries and generating electricity still have impacts.",
    claims: [
      c(
        "Battery electric vehicles have no exhaust emissions during driving. Electricity generation and manufacturing can still create emissions elsewhere in the supply chain.",
        "Electric cars have no exhaust pollution, but electricity and production matter.",
        0,
      ),
      c(
        "Battery manufacturing can give an electric car a higher production-emissions footprint than a comparable conventional vehicle. A whole-life comparison also includes driving and charging.",
        "Making the battery can cause extra pollution, so compare the full lifetime.",
        0,
      ),
      c(
        "The IEA Global EV Outlook 2024 estimates that a medium-sized battery electric car has around half the lifecycle emissions of its conventional equivalent in its global stated-policies scenario, over approximately 200,000 km.",
        "One global model estimates much lower lifetime emissions for a comparable electric car.",
        1,
      ),
      c(
        "The precise emissions break-even distance for a vehicle used in Bangladesh cannot be inferred from that global estimate.",
        "We cannot tell the exact break-even distance for a car in Bangladesh from this report alone.",
        null,
        "Local electricity mix, vehicle specifications, battery manufacturing and driving patterns are unknown.",
      ),
      c(
        "The climate comparison does not settle other environmental questions such as mining impacts, land use or water consumption.",
        "Lower carbon emissions do not mean zero environmental harm.",
        null,
        "A broader environmental assessment would require additional impact-specific evidence.",
      ),
    ],
    sources: [
      src(
        "US EPA — Electric Vehicle Myths",
        "Government guidance",
        "https://www.epa.gov/greenvehicles/electric-vehicle-myths",
        "Explains emissions from vehicle manufacturing, batteries, electricity generation and operation.",
        "Illustrative comparisons use specific vehicle and electricity assumptions.",
      ),
      src(
        "IEA (2024) — Global EV Outlook: Outlook for emissions reductions",
        "International agency analysis",
        "https://www.iea.org/reports/global-ev-outlook-2024/outlook-for-emissions-reductions",
        "Models lifecycle emissions across vehicle technologies using specified scenarios and lifetime-distance assumptions.",
        "Scenario-based global estimate; not a prediction for a specific individual vehicle.",
      ),
    ],
    variants: [
      "Electric cars generally offer lower lifecycle climate emissions under many modeled conditions. Compare equivalent vehicle sizes and expected use.",
      "Battery production and electricity sources matter. Avoid claiming that electric vehicles are completely emission-free or assuming the same advantage in every region.",
      "Use a local lifecycle calculation before deciding between two specific vehicles. Include manufacturing, energy use, annual distance and expected lifetime.",
    ],
    disagreement:
      "The versions emphasize climate benefits, manufacturing burdens and local data requirements differently. The exact magnitude remains uncertain without matching assumptions.",
    example:
      "Illustrative comparison: two similar cars are expected to travel 15,000 km per year for 12 years. Collect manufacturing emissions, fuel economy, electricity use and local grid emissions. Compare cumulative emissions at 50,000, 100,000 and 180,000 km. The distances are proposed calculation points, not measured break-even results.",
  },
  {
    id: "ai",
    question:
      "Can I trust AI-generated references and answers for my university research?",
    title: "Use AI as a research assistant, not as the authority",
    summary:
      "A fluent AI answer can contain incorrect statements or invented references. Treat AI output as a starting point for investigation. Check that a cited publication exists, inspect its actual findings, and make sure the claim is supported by the original source before including it in academic work.",
    simple:
      "AI can help you find ideas, but it can make up facts or references. Open the original papers and check them yourself.",
    claims: [
      c(
        "NIST identifies confabulation, commonly called hallucination, as a risk of generative AI. A professional writing style does not eliminate this risk.",
        "AI can sound convincing even when it is wrong.",
        0,
      ),
      c(
        "UNESCO guidance emphasizes human agency and ethical and educational validation when using generative AI in education and research.",
        "People still need to judge and check AI use in education.",
        1,
      ),
      c(
        "To check an AI-generated citation, search for the title or DOI in a scholarly database, then read the original paper. Check whether its actual methods and results support the claim.",
        "Find the real paper and check what it actually says.",
        null,
        "This is a suggested verification workflow; the prototype has not executed it for your specific citations.",
      ),
      c(
        "Two tools producing the same reference does not establish that the reference exists or that it supports the claim.",
        "Matching AI answers are not proof.",
        null,
        "The independence and data sources of the tools are unknown.",
      ),
      c(
        "Whether a university permits particular AI-assisted writing practices depends on its assignment and institutional policies.",
        "Check your own university rules before using AI in submitted work.",
        null,
        "No specific assignment brief or institution policy is provided.",
      ),
    ],
    sources: [
      src(
        "NIST (2024) — AI risk management guidance for generative AI",
        "Government guidance",
        "https://www.nist.gov/news-events/news/2024/07/department-commerce-announces-new-guidance-tools-270-days-following",
        "NIST summarizes risks addressed by its generative AI profile, including hallucinated output.",
        "Risk guidance does not measure the accuracy of a particular answer or model.",
      ),
      src(
        "UNESCO (2023) — Guidance for generative AI in education and research",
        "International agency guidance",
        "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research",
        "Describes a human-centred approach to the ethical and educational validation of generative AI use.",
        "Does not substitute for an institution’s specific academic integrity policy.",
      ),
    ],
    variants: [
      "Use AI to brainstorm search terms and organize questions, then consult original papers. Verify every reference before citation.",
      "Use AI mainly to improve comprehension and writing structure after you have gathered the academic sources yourself.",
      "Treat AI outputs as provisional notes. For important claims, document source details, evidence, limitations and your own judgment in a verification table.",
    ],
    disagreement:
      "The responses differ in how early AI enters the research process. All require independent source checking and compliance with institutional rules.",
    example:
      "Illustrative assignment workflow: a student receives six AI-suggested references. The student searches each title and DOI, records whether the publication exists, reads the abstract and relevant results, and marks each claim as supported, unsupported or unresolved. Any citation that cannot be located is excluded. This is a proposed workflow; no fictional verification results are presented.",
  },
  {
    id: "activity",
    question: "How much physical activity should an adult do each week?",
    title: "Physical activity guidelines and individual adaptation",
    summary:
      "WHO recommends regular activity for adults, including 150–300 minutes of moderate-intensity aerobic activity weekly or the vigorous equivalent, plus muscle-strengthening activity. These are population-level recommendations, not a personalized exercise prescription.",
    simple:
      "Adults can aim for 150–300 minutes of moderate exercise each week and strength activities twice a week, adjusting for their abilities and health.",
    claims: [
      c(
        "WHO recommends 150–300 minutes of moderate-intensity aerobic physical activity weekly or 75–150 minutes of vigorous activity, or an equivalent combination.",
        "Aim for around 2.5–5 hours of moderate activity a week if appropriate.",
        0,
      ),
      c(
        "WHO also recommends strengthening the major muscle groups on at least two days each week for adults.",
        "Include strength activities on two or more days.",
        0,
      ),
      c(
        "Regular activity can support physical and mental wellbeing; activity includes more than organized sport or gym sessions.",
        "Walking and other daily movement can count as physical activity.",
        1,
      ),
      c(
        "An individual starting target may need to be lower depending on fitness, health, pain and functional abilities.",
        "Start at a level that is suitable for you.",
        null,
        "No personal health or fitness information is provided.",
      ),
      c(
        "A particular activity plan cannot guarantee weight loss or an exact improvement in mood or fitness.",
        "Exercise results differ between people.",
        null,
        "Individual outcomes require personal context and follow-up measurements.",
      ),
    ],
    sources: [
      src(
        "WHO — Physical activity recommendations",
        "International agency guidance",
        "https://www.who.int/europe/news-room/fact-sheets/item/physical-activity/",
        "Provides aerobic and muscle-strengthening recommendations for adults.",
        "Population guidance; not individualized clinical advice.",
      ),
      src(
        "WHO — Everyday actions for better health",
        "International agency guidance",
        "https://www.who.int/europe/news-room/fact-sheets/item/everyday-actions-for-better-health-who-recommendations",
        "Describes different forms of physical activity and broad wellbeing benefits.",
        "Does not determine the appropriate exercise intensity or schedule for a particular person.",
      ),
    ],
    variants: [
      "A general adult target can be split into five 30-minute moderate activity sessions, if suitable, with strength activity on two days.",
      "Start with manageable movement sessions and gradually work toward the guideline if appropriate for your abilities and health.",
      "Choose enjoyable forms of movement such as walking, cycling or dancing and adapt frequency and intensity to your circumstances.",
    ],
    disagreement:
      "The variants differ in scheduling and starting intensity. None establishes a personalized clinical exercise prescription.",
    example:
      "Illustrative schedule for an adult already comfortable with brisk walking: 30 minutes on five days equals 150 minutes weekly. Add suitable strength activities on two days, and adjust or seek individual guidance if health or mobility concerns make the plan unsuitable. This is an arithmetic example rather than a promised health outcome.",
  },
  {
    id: "sleep",
    question: "How does sleep affect concentration?",
    title: "Sleep, attention and learning: understanding the evidence",
    summary:
      "Sleep deficiency can interfere with attention, learning and reaction time. Both the duration and quality of sleep matter. While general guidelines provide a useful starting point, they do not determine the precise amount of sleep or level of concentration for every individual.",
    simple:
      "Getting enough good-quality sleep helps you focus and learn. People have different sleep needs, and other things can affect concentration too.",
    claims: [
      c(
        "Sleep deficiency can make learning and maintaining focus more difficult, and can slow reactions. These effects are relevant when studying, working or carrying out daily tasks.",
        "Not getting enough sleep can make it harder to focus and learn.",
        0,
      ),
      c(
        "CDC recommends at least seven hours of daily sleep for adults aged 18–60. Recommendations differ by age group.",
        "Many adults need seven or more hours of sleep.",
        1,
      ),
      c(
        "Sleep quality matters as well as duration; a regular bedtime and wake time are among CDC’s general sleep habits.",
        "Try to keep a regular sleep schedule and pay attention to sleep quality.",
        1,
      ),
      c(
        "Exactly how much your concentration would improve after sleeping an extra hour is unknown.",
        "An extra hour of sleep does not guarantee a specific improvement.",
        null,
        "There is no personal sleep, attention or health measurement available.",
      ),
      c(
        "Difficulty concentrating is not necessarily caused by sleep alone. Persistent concerns may require consideration of other causes and professional guidance.",
        "Sleep is not the only possible reason for trouble focusing.",
        null,
        "The prototype cannot assess individual symptoms or diagnose their cause.",
      ),
    ],
    sources: [
      src(
        "NIH NHLBI — How Sleep Affects Your Health",
        "Government health guidance",
        "https://www.nhlbi.nih.gov/health/sleep-deprivation/health-effects",
        "Discusses the consequences of insufficient sleep for learning, attention and reaction.",
        "General educational guidance; does not quantify an individual response.",
      ),
      src(
        "CDC — About Sleep",
        "Government health guidance",
        "https://www.cdc.gov/sleep/about/index.html?linkId=821098919",
        "Provides age-specific sleep-duration recommendations and guidance on healthy sleep habits.",
        "Not a personalized sleep assessment.",
      ),
    ],
    variants: [
      "Focus on sufficient sleep duration and a consistent schedule. Notice whether concentration changes alongside these habits.",
      "Consider sleep quality as well as total hours. If sleep problems persist, general advice may not be sufficient.",
      "Use a simple sleep and concentration log to explore patterns, but do not assume the observed relationship proves causation.",
    ],
    disagreement:
      "The variants emphasize duration, quality and self-observation. They do not establish how much a given individual will benefit.",
    example:
      "Illustrative one-week observation: record bedtime, wake time, perceived sleep quality and self-rated concentration at the same time each day. Keep normal, safe sleep habits; do not intentionally restrict sleep. Review patterns at the end of the week, remembering that workload and other factors may affect the results. This is a proposed observation exercise, not clinical testing.",
  },
];
// Presentation metadata; factual content and source mappings remain unchanged.
const responseHeadings = {
  study: [
    "Test yourself instead of just rereading",
    "Space out your revision",
    "Make highlighting more useful",
    "Build a schedule you can maintain",
    "Measure progress rather than predicting grades",
  ],
  remote: [
    "What the study actually tested",
    "Retention and job satisfaction",
    "What happened to performance",
    "Where these findings may not apply",
    "How to evaluate your own team",
  ],
  recycle: [
    "The environmental benefits",
    "Check your local recycling rules",
    "Materials that need special collection",
    "The emissions benefit is not always known",
    "Will an item actually be recycled?",
  ],
  ev: [
    "Driving emissions",
    "Battery production",
    "The full lifecycle comparison",
    "What depends on your location",
    "Other factors to consider",
  ],
  ai: [
    "AI can generate plausible but incorrect information",
    "Use AI to support your research process",
    "Check the original references",
    "Agreement between AI tools is not proof",
    "Follow your university rules",
  ],
  activity: [
    "Aerobic activity",
    "Muscle-strengthening activities",
    "What counts as physical activity",
    "Adjust your starting point",
    "Set realistic expectations",
  ],
  sleep: [
    "Attention and learning",
    "How much sleep do adults need?",
    "Sleep quality and consistency",
    "How much improvement can you expect?",
    "Other possible causes of concentration difficulties",
  ],
};
export function responseHeading(s, index) {
  return responseHeadings[s.id]?.[index] || `Point ${index + 1}`;
}
export const defaults = {
  length: "Balanced",
  format: "Paragraphs",
  language: "Standard",
  source: "Any source type",
  theme: "Light",
  size: 16,
  spacing: 1.65,
  width: 780,
  highlight: true,
  summary: true,
  uncertainty: true,
  evidence: true,
  confidence: true,
  compare: true,
  focus: false,
  reduceMotion: true,
  memory: false,
  retain: false,
  tone: "Neutral",
  mode: "Evidence-based",
  font: "System",
};
export const conditions = [
  "Full interface",
  "Baseline",
  "Confidence only",
  "Uncertainty only",
  "Evidence only",
  "Comparison only",
  "Accessibility only",
];
export function getScenario(q) {
  const s = q
    .toLowerCase()
    .trim()
    .replace(/[?.!]+$/, "");
  const exact = scenarios.find(
    (x) => x.question.toLowerCase().replace(/[?.!]+$/, "") === s,
  );
  if (exact) return exact;
  // Restrict matching to the authored topics; arbitrary prompts must not look like live answers.
  const matches = [
    ["sleep", /\bsleep\b.*\b(concentration|focus|attention|learning)\b/],
    [
      "ai",
      /\b(ai.generated references|ai references|ai hallucinations?|trust ai|verify ai|ai.generated citations|chatgpt citations)\b/,
    ],
    [
      "ev",
      /\b(electric cars?|electric vehicles?|evs?)\b.*\b(emissions?|environment|petrol|gasoline|climate)\b/,
    ],
    [
      "remote",
      /\b(remote work|office work|hybrid work|working from home)\b.*\b(productiv\w*|performance|better|retention)\b/,
    ],
    ["recycle", /\b(recycl\w*)\b.*\b(environment|benefit\w*|waste)\b/],
    [
      "activity",
      /\b(physical activity|exercise)\b.*\b(week\w*|adult\w*|minutes|how much)\b/,
    ],
    [
      "study",
      /\b(study routine|study schedule|study techniques|active recall|spaced repetition|study methods)\b/,
    ],
  ];
  return (
    scenarios.find((x) => x.id === matches.find(([, r]) => r.test(s))?.[0]) ||
    null
  );
}
