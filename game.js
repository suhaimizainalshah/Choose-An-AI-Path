// Choose an AI Path: the story, the rules and a small engine. No page code here,
// so the browser, the tests and the AI-player runner all share one source.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.GAME = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TITLE = 'Choose an AI Path';
  const TIMELINE = ['2027', '2028', '2029', '2030', '2035', '2040'];
  const METERS = [
    { id: 'control', label: 'Control', tip: 'How well humanity can still steer and correct AI' },
    { id: 'trust', label: 'Trust', tip: 'US–China confidence in each other' },
    { id: 'econ', label: 'Prosperity', tip: 'Economic health' },
    { id: 'legit', label: 'Mandate', tip: 'Public and political support for your strategy' },
  ];
  const START = { control: 50, trust: 50, econ: 50, legit: 50 };
  const FIRST = 's1';
  const FLAGNAMES = {
    tracking: 'Compute tracking', traced: 'Chip tracing', channel: 'Back channel',
    retrofit: 'Inference-only retrofit', toolkit: 'Existing toolkit', crypto: 'Crypto moonshots',
    talent: 'Government AI talent', transparency: 'Total research transparency', macd: 'Mutual compute destruction',
  };

  // Source links used by field notes. Paraphrased, never quoted at length.
  const SRC = {
    ai2040: { t: 'AI 2040: Plan A (AI Futures Project)', u: 'https://ai-2040.com/' },
    verify: { t: 'AI 2040 verification supplement', u: 'https://ai-2040.com/supplements/verification-plan' },
    covert: { t: 'AI 2040 covert AI projects supplement', u: 'https://ai-2040.com/supplements/covert-ai-projects' },
    transp: { t: 'AI 2040 transparency supplement', u: 'https://ai-2040.com/supplements/transparency-plan' },
    compare: { t: 'AI 2040: Comparing possible plans', u: 'https://ai-2040.com/supplements/comparing-possible-plans' },
    scaling: { t: 'AI 2040: Capability scaling strategy', u: 'https://ai-2040.com/supplements/capability-scaling-strategy' },
    decline: { t: 'AI 2040: Deal decline', u: 'https://ai-2040.com/supplements/deal-decline' },
    scramble: { t: 'Peter Wildeford, The Scramble', u: 'https://blog.peterwildeford.com/p/the-scramble-getting-in-position' },
    smuggling: { t: 'Epoch AI on chip smuggling', u: 'https://epoch.ai/publications/chip-smuggling' },
    pacing: { t: 'Pacing the Frontier statement', u: 'https://www.pacingthefrontier.com/' },
    automation: { t: 'Favaro and Wright, Measurements for understanding the pace of AI development inside frontier labs (Anthropic Institute)', u: 'https://www.anthropic.com/institute/recursive-self-improvement' },
    baker: { t: 'Baker and others, verification for international AI governance', u: 'https://arxiv.org/abs/2507.15916' },
  };

  const S = {
    s1: { step: 0, when: '2027', title: 'Two workforces', art: 'dawn', caption: 'Agents everywhere, and the frontier behind closed doors',
      text: () => [
        'The US economy now leans on two kinds of worker: people, and swarms of AI agents copied and deleted by the hour. Much of what the agents produce is junk. Enough of it is good that businesses pay billions a month for it.',
        'The labs’ real prize is automating their own research. They are not there yet, but their internal models sit months ahead of anything the public can use, and nobody outside the building knows quite what those models can do.',
        'Your first memo goes to the President on Monday.'],
      prompt: 'Where do you put your weight first?',
      note: { t: 'Why the gap between internal and public models matters', b: 'AI 2040 argues that the riskiest systems are those used inside labs to build the next generation. Keeping the gap between internal and publicly deployed models small lets society see frontier capabilities first-hand, rather than through abstract reports. Assessment: Anthropic Institute reported Claude leading 26% of its R&D tasks in August 2026 on Epoch AI’s AL0 to AL5 scale, with none fully autonomous. The figures are self-measured, so treat them as a signal to check, not settled fact.', src: ['ai2040', 'transp', 'automation'] },
      choices: [
        { label: 'Close the gap', desc: 'Require labs to disclose internal models, model specifications and internal usage within weeks.', fx: { control: 10, legit: 6, econ: -4 }, out: 'The labs grumble, but the first disclosure reports reach Capitol Hill, and the press finally has something concrete to argue about.' },
        { label: 'Let them run', desc: 'Back voluntary self-governance to protect the American lead.', fx: { control: -10, econ: 10, trust: -4 }, out: 'Markets cheer. Inside the labs, the next model trains on schedule, and nobody outside sees it.' },
        { label: 'Count the chips', desc: 'Quietly task intelligence agencies with tracking how much AI compute exists worldwide, and who owns it.', fx: { control: 5 }, flags: { tracking: true }, out: 'No headlines. But a small cell starts building a ledger of every large chip shipment on Earth.' },
      ], next: 's2' },

    s2: { step: 0, when: '2027', title: 'The leaky border', art: 'chips', caption: 'Every untraced chip is a chip no treaty can count',
      text: () => [
        'A new estimate lands on your desk: a large share of China’s AI compute may have arrived through smuggling. Every untraced chip is a chip no future agreement can count.',
        'Beijing calls the export controls economic warfare. Your own commerce officials say they have neither the staff nor the data to enforce them.'],
      prompt: 'What do you do about export controls?',
      note: { t: 'Smuggled chips and future deals', b: 'Epoch AI estimates that smuggled compute through 2025 had a median of roughly a third of China’s total compute, with a wide uncertainty range. AI 2040 cites that estimate. The authors have reservations about export controls, but argue that if they exist they should be enforced, because chips that cannot be traced make any compute-based agreement harder to verify.', src: ['ai2040', 'smuggling'] },
      choices: [
        { label: 'Enforce hard', desc: 'Fund investigators, close shipping loopholes and trace chips through third countries.', fx: { control: 6, trust: -10 }, flags: { traced: true }, out: 'Seizures rise sharply. Beijing retaliates with restrictions on critical minerals, and talks go cold.' },
        { label: 'Repeal them', desc: 'Drop controls you cannot enforce and lower the temperature with Beijing.', fx: { trust: 10, control: -8, econ: 3 }, out: 'Relations thaw. Chips now flow freely, and your ledger of who owns what gets blurrier by the month.' },
        { label: 'Enforce and open a channel', desc: 'Tighten enforcement while starting quiet talks with Beijing about how compute could one day be verified.', fx: { control: 4, trust: 4, legit: 2 }, flags: { traced: true, channel: true }, out: 'Officially, nothing changes. Unofficially, two small teams begin comparing notes on what counting chips would even involve.' },
      ], next: 's3' },

    s3: { step: 1, when: '2028', title: 'Preparing for a deal you cannot sign', art: 'lab', caption: 'A passive optical tap: glass that copies traffic, nothing more',
      text: () => [
        'Congress gives your unit a verification budget. There is no treaty, no partner, and only a small number of people worldwide working seriously on how you would check one.',
        'Two camps lobby you. One says to build the hardware now, so that a future pause does not have to switch off the AI economy. The other says a crisis will not wait for clever gadgets, so you should map the tools that spies and inspectors already trust.'],
      prompt: 'Where does the money go?',
      note: { t: 'Retrofit or toolkit?', b: 'Plan A favours an inference-only retrofit: passive optical taps copy datacentre traffic to recomputation servers that spot-check it. The authors estimate this would shorten a post-deal shutdown from roughly 6–12 months to 2–5. Wildeford’s The Scramble counters that governments will not trust novel mechanisms on day one, so effort before a crisis should go to satellites, thermal monitoring, inspections, attestation and supply-chain accounting.', src: ['verify', 'scramble', 'baker'] },
      choices: [
        { label: 'Build the retrofit', desc: 'Stockpile passive network taps and recomputation servers, so datacentres can be verified as inference-only.', fx: { control: 4, econ: 2 }, flags: { retrofit: true }, out: 'Pilot sites go live. The taps are almost boringly simple, which is the point. The recomputation servers are harder to trust.' },
        { label: 'Map the existing toolkit', desc: 'Prepare satellites, thermal imaging, inspection protocols and supply-chain accounting for crisis use.', fx: { control: 4, legit: 2 }, flags: { toolkit: true }, out: 'Intelligence analysts and arms-control veterans draft playbooks. Nothing here is new, and that is why generals sign off on it.' },
        { label: 'Fund cryptographic moonshots', desc: 'Back proof-of-training schemes and zero-knowledge proofs for AI workloads.', fx: { control: 1, legit: -2, trust: 5 }, flags: { crypto: true }, out: 'The research is elegant and open, and Chinese researchers start citing it. Nobody in the national security community will trust it for years.' },
        { label: 'Hire AI talent into government', desc: 'Spend the budget recruiting technical staff into agencies instead.', fx: { control: 3, legit: 4 }, flags: { talent: true }, out: 'For the first time, agencies can read a training log without calling a contractor.' },
      ], next: 's4' },

    s4: { step: 1, when: '2028', title: 'AI on the ballot', art: 'ballot', caption: 'Every candidate is asked the same question',
      text: () => [
        'Datacentre construction now dwarfs the defence budget. White-collar work is being rebuilt around managing agents, and other governments are angry that a handful of US and Chinese firms seem set to own the future.',
        'The President’s chosen successor asks you to write the campaign’s AI message. Voters will remember it.'],
      prompt: 'What is the message?',
      note: { t: 'Why politics comes first', b: 'Both AI 2040 and The Scramble assume that nothing ambitious happens without political will. Wildeford’s case against pausing now rests mainly on the absence of that will. AI 2040’s scenario has it emerge through a heated 2028 election.', src: ['ai2040', 'scramble'] },
      choices: [
        { label: 'Win the race', desc: 'America must reach superintelligence before China.', fx: { econ: 6, trust: -10, control: -6, legit: 2 }, flags: { msg: 'race' }, out: 'The message tests well in swing states. In Beijing, it reads as a declaration.' },
        { label: 'Slow down, together', desc: 'Seek a verified deal with China to avoid a reckless race.', fx: { trust: 8, control: 6, legit: 4, econ: -3 }, flags: { msg: 'deal' }, out: 'Critics call it naive. But polling shows most voters fear losing control more than they fear losing to China.' },
        { label: 'Shut it all down', desc: 'Call for a global halt on frontier AI development.', fx: { control: 10, econ: -10, trust: 3, legit: -4 }, flags: { msg: 'halt' }, out: 'Your candidate is mocked by industry and adored by a vocal minority. The campaign scrapes through.' },
      ], next: 's5' },

    s5: { step: 2, when: '2029', title: 'Choose a path', art: 'fork', caption: 'Five plans, one recommendation to make', checkpoint: true,
      text: (s) => [
        (s.m.legit >= 55 ? 'Your candidate wins comfortably.' : 'Your candidate wins narrowly, after a bruising campaign.') + ' In inauguration week, the expert briefings agree on one thing: within about a year, AIs could fully automate AI research, and what follows could move faster than any institution can react.',
        'The President clears the table and asks you for a single recommendation.'],
      prompt: 'Which path do you recommend?',
      note: { t: 'Five plans', b: 'AI 2040 sorts the main US responses into five plans. Plan D races to superintelligence. Plan C slows down unilaterally, spending the US lead. Plan B confronts China. Plan A, the authors’ recommendation, is a verified international slowdown. Plan S shuts it all down. You can replay from this point to try each one.', src: ['ai2040', 'compare'] },
      choices: [
        { label: 'Plan D: race to superintelligence', desc: 'Let AIs self-improve and put them in charge of datacentres, factories and weapons faster than China can.', fx: { econ: 8, control: -12, trust: -8 }, next: 'd1', out: 'The President nods. ‘Then we win.’' },
        { label: 'Plan C: burn the lead', desc: 'Slow down unilaterally for safety, spending America’s head start.', fx: { control: 6, econ: -4 }, next: 'c1', out: 'The labs are told to pause their frontier runs. The clock starts on China catching up.' },
        { label: 'Plan B: fight China', desc: 'Slow China down by force while racing ahead yourself.', fx: { trust: -15, control: -4, legit: 6 }, next: 'b1', out: 'The order is signed in a secure room. Few people will ever read it.' },
        { label: 'Plan A: verified slowdown', desc: 'Negotiate an international deal to slow down, enforced by verification rather than trust.', fx: { trust: 6, control: 4 }, next: 'a1', out: 'The President picks up the phone to Beijing.' },
        { label: 'Plan S: shut it all down', desc: 'Push for a global halt on frontier AI development.', fx: { control: 8, econ: -14, legit: -4 }, next: 'x1', out: 'The announcement stuns markets within the hour.' },
      ] },

    a1: { step: 2, when: '2029', title: 'The first week', art: 'handshake', caption: 'Hundreds of inspectors, both directions',
      text: (s) => [
        'Beijing agrees to talk. Within days, both sides open their books: every large datacentre, every chip in transit and every fab order, checked by a few hundred inspectors from the other side.',
        (s.flags.tracking || s.flags.traced)
          ? 'Because your teams have been counting chips since 2027, the declarations barely surprise you. The plausible hidden stock looks small, a fraction of a percent of world compute.'
          : 'You have no independent ledger to check the declarations against. Analysts warn that the other side could be hiding far more than either delegation admits.'],
      prompt: 'How do you lock in the deal?',
      note: { t: 'Dark compute', b: 'AI 2040’s covert-projects analysis estimates that a competent hiding effort might keep around 0.5% of world AI compute undeclared at the start of a deal. That figure assumes intelligence agencies have been tracking chips beforehand. Without that preparation, the uncertainty is far wider.', src: ['verify', 'covert'] },
      choices: [
        { label: 'Lock it in now', desc: 'Sign with the two biggest compute owners and start the pause this month.', fx: (s) => ((s.flags.tracking || s.flags.traced) ? { control: 6, trust: 4 } : { control: -6, trust: -2 }), out: 'Ink dries in Geneva. The question now is whether either side can prove it is keeping its word.' },
        { label: 'Widen the circle first', desc: 'Bring the next tier of compute-heavy countries in before the pause starts.', fx: { control: 8, trust: 6, econ: -4, legit: 4 }, out: 'Seventeen more governments sign within months. Covering most of the world’s compute makes hiding much harder.' },
      ], next: 'a2' },

    a2: { step: 2, when: '2029', title: 'Keeping the lights on', art: 'racks', caption: 'Inference allowed, new training paused',
      enter: (s) => (s.flags.retrofit ? { econ: -4 } : s.flags.toolkit ? { econ: -12, control: 2 } : s.flags.talent ? { econ: -8, legit: -2 } : s.flags.crypto ? { econ: -12, trust: 4 } : { econ: -20, legit: -8 }),
      text: (s) => {
        let first;
        if (s.flags.retrofit) first = 'Your stockpile of optical taps pays off. Datacentres are split into isolated inference units, copies of every request flow to recomputation servers, and most AI services stay online through a few months of disruption.';
        else if (s.flags.toolkit) first = 'There is no retrofit ready, but the satellites, thermal imaging and inspectors you prepared hold the line. The price is steep: most frontier services go dark for the better part of a year.';
        else first = 'With nothing prepared, the only check both sides trust is the power switch. Datacentres go dark across the world, and the economic shock is brutal.';
        return [first, 'New training is paused. Now the negotiators must decide how research will resume.'];
      },
      prompt: 'How should AI research resume?',
      note: { t: 'Total research transparency', b: 'Plan A’s bet is that if almost all AI research is public, every nation can see what is being built, and the incentive to race in secret falls. It also lets dozens of companies in many countries reach the frontier. Critics worry about spreading dangerous techniques.', src: ['transp'] },
      choices: [
        { label: 'Total research transparency', desc: 'Make almost all AI research public, in shared datacentres that both sides can inspect.', fx: { control: 6, trust: 10, legit: 4, econ: -2 }, flags: { transparency: true }, out: 'Research papers that once took years to leak now appear the same week. Rivals stop guessing and start checking.' },
        { label: 'A classified consortium', desc: 'Keep research secret, but verified by inspectors.', fx: { control: 3, trust: -6, legit: -4, econ: 2 }, out: 'Progress is quieter. So is suspicion, until the first rumour that someone is holding something back.' },
      ], next: 'a3' },

    a3: { step: 4, when: '2035', title: 'The plateau', art: 'ocean', caption: 'Compute that either side could destroy',
      text: () => [
        'Six years in, AIs match top human experts, and the coalition has paused there while alignment research tries to catch up.',
        'An intelligence brief mentions a possible hidden cluster. A bloc of senators demands that the pause end: they say the world has waited long enough. Meanwhile compute keeps piling up, so a collapse would now mean a faster race than before.'],
      prompt: 'How do you hold the line?',
      note: { t: 'Mutually assured compute destruction and dry tinder', b: 'AI 2040 proposes making post-deal datacentres hard for any one side to defend, eventually moving them offshore, so that walking out of the deal cannot buy a lasting advantage. Tom Davidson’s critique, “Plan A’s problem with dry tinder”, warns that compute built up during a pause would make a later breakdown far more dangerous.', src: ['verify', 'decline', 'scaling'] },
      choices: [
        { label: 'Hold the pause', desc: 'Extend it, and require strong safety cases before any further scaling.', fx: { control: 6, legit: -2 }, out: 'The senators lose the vote by a handful. Alignment teams get the time they asked for.' },
        { label: 'Unpause early', desc: 'Resume scaling now to capture the economic gains.', fx: { control: -28, econ: 10, trust: -18 }, out: 'Growth surges. So does nervousness in every capital that signed the deal.' },
        { label: 'Move compute offshore', desc: 'Relocate datacentres to international waters, where either side could destroy them if the deal breaks.', fx: { control: 6, trust: 8, legit: -3 }, flags: { macd: true }, out: 'The first platforms anchor in open ocean. Defecting no longer pays.' },
      ],
      next: (s) => {
        const m = s.m;
        if (m.trust < 40 || m.control < 40) return 'end:decline';
        if (m.control >= 85 && m.trust >= 80 && m.econ >= 35 && (s.flags.tracking || s.flags.traced)) return 'end:ascent';
        return 'end:fragile';
      } },

    d1: { step: 3, when: '2030', title: 'Full automation', art: 'spiral', caption: 'Each generation designs the next',
      text: () => [
        'You chose speed. By mid-2030, AIs design their successors, which design theirs. Human researchers read summaries of work they could not have done themselves.',
        'China is months behind and racing too. The Joint Chiefs want AI systems running datacentres, factories and weapons before Beijing does.'],
      prompt: 'The Joint Chiefs want an answer.',
      note: { t: 'Why a race is hard to steer', b: 'AI 2040 argues that whoever “wins” will have little lead and little reason to slow down alone. Even if alignment works, control of superintelligence would rest with a very small group of people.', src: ['ai2040'] },
      choices: [
        { label: 'Hand over the keys', desc: 'Put AI systems in charge of critical infrastructure and defence.', fx: { econ: 10, control: -10 }, next: (s) => (s.m.control >= 45 ? 'end:throne' : 'end:handover'), out: 'The systems perform flawlessly. That is what worries the few people still reading the logs.' },
        { label: 'Brake at the edge', desc: 'Attempt an emergency halt with Beijing, late as it is.', fx: { control: 6, econ: -8 }, next: (s) => ((s.m.control >= 40 && (s.flags.toolkit || s.flags.tracking || s.flags.traced)) ? 'end:latebrake' : 'end:handover'), out: 'You call Beijing at 3am. The question is whether either side can prove it has stopped.' },
      ] },

    c1: { step: 2, when: '2029', title: 'Burning the lead', art: 'capitol', caption: 'A head start, spent deliberately',
      text: () => ['America slows its frontier work, spending its lead on safety. Analysts estimate that China would need around a year to catch up, longer without American breakthroughs to copy.'],
      prompt: 'What do you do with the time?',
      note: { t: 'What a lead buys', b: 'Wildeford estimates that China sits roughly 6 months behind the frontier, or 8–10 months behind the very best models once its compute lag is counted, and guesses it would need roughly 10–14 months to fully catch up if the US stopped. A unilateral pause buys time, but only as long as the lead lasts.', src: ['scramble'] },
      choices: [
        { label: 'Spend it on alignment', desc: 'Pour the time into alignment research and safety cases.', fx: { control: 8, econ: -4 }, next: 'c2', out: 'Alignment teams make real progress. Across the Pacific, the gap shrinks month by month.' },
        { label: 'Trade it for a deal', desc: 'Offer to keep slowing down if Beijing agrees to verified limits.', fx: { trust: 10, control: 2 }, next: 'a1', out: 'Beijing sees a rare offer from a position of strength, and agrees to talk.' },
      ] },

    c2: { step: 3, when: '2030', title: 'The gap closes', art: 'chips', caption: 'The lead is gone',
      text: () => ['A year on, alignment research has advanced, but Chinese labs are back at the frontier. The President asks whether the sacrifice was worth it.'],
      prompt: 'What now?',
      note: { t: 'The limits of going it alone', b: 'A unilateral slowdown works only while the lead holds. Without a deal, it returns you to the race with a smaller margin, though perhaps with better safety tools.', src: ['compare'] },
      choices: [
        { label: 'Accelerate again', desc: 'Return to racing, now with better safety tools.', fx: { control: -4, econ: 6, trust: -6 }, next: 'd1', out: 'The labs restart their frontier runs within the week.' },
        { label: 'Propose a verified deal', desc: 'Use the alignment progress as proof of good faith.', fx: { trust: 8, control: 4 }, next: 'a1', out: 'You share safety research with Beijing as a gesture. It works better than anyone expected.' },
      ] },

    b1: { step: 2, when: '2029', title: 'Fight China', art: 'war', caption: 'Escalation has its own momentum',
      text: () => [
        'You recommend confrontation: tighter blockades, covert action against Chinese clusters, alliances pointed at Beijing.',
        'Within weeks, a Chinese datacentre burns. Beijing blames Washington and moves forces near Taiwan.'],
      prompt: 'The situation room waits for you.',
      note: { t: 'Confrontation and later deals', b: 'AI 2040 treats confrontation as one of the main alternatives to Plan A. The obvious risk is that sabotage and coercion poison the trust any later agreement would need.', src: ['compare'] },
      choices: [
        { label: 'Escalate', desc: 'Strike again before China can retaliate.', fx: { trust: -25, control: -10, econ: -10 }, next: 'end:escalation', out: 'The second strike lands. So does the response.' },
        { label: 'Step back and negotiate', desc: 'Signal restraint and propose talks on verified limits.', fx: { trust: -8, legit: -6 }, next: 'a1', out: 'It takes a month of back channels, but Beijing comes to the table, wary and angry.' },
      ] },

    x1: { step: 2, when: '2029', title: 'Shut it all down', art: 'quiet', caption: 'Lights out on the frontier',
      text: () => [
        'You recommend a global halt on frontier AI development. Remarkably, enough governments agree.',
        'Datacentres dim, and markets crash. Now someone has to make sure the halt holds.'],
      prompt: 'How do you enforce it?',
      note: { t: 'Halts need verification too', b: 'A full shutdown is easier to check than a partial pause, because the power is simply off. But it is costly to sustain, and without a trusted count of existing chips, a hidden project could persist.', src: ['verify', 'scramble'] },
      choices: [
        { label: 'Inspect everything', desc: 'Intrusive inspections, satellite monitoring and chip audits everywhere.', fx: { control: 10, legit: -8, econ: -6 }, out: 'Inspectors fan out across forty countries. Some governments resent every visit.' },
        { label: 'Trust goodwill', desc: 'Rely on public commitments and national self-reporting.', fx: { control: -15, legit: 4 }, out: 'The commitments are signed with ceremony. Nobody checks.' },
      ],
      next: (s) => ((s.m.control >= 55 && (s.flags.tracking || s.flags.traced || s.flags.toolkit)) ? 'end:quiet' : 'end:covert') },
  };

  const E = {
    ascent: { step: 5, when: '2040', title: 'AI 2040: a guarded dawn', art: 'ascent', tone: 'good', text: 'In 2040 the coalition begins scaling past human level, slowly and in the open. Dozens of firms in many countries are at the frontier, and every datacentre is one decision away from being switched off.', q: 'Plan A depends on trust built through verification. Which single step in your playthrough did the most to earn that trust?' },
    fragile: { step: 5, when: '2040', title: 'A fragile peace', art: 'handshake', tone: 'mixed', text: 'The deal survived, but only just. Every year brought a new loophole, a new rumour and a new vote to end the pause. Superintelligence remains on hold, and everyone is tired.', q: 'What would make a pause self-enforcing, rather than dependent on goodwill renewed every year?' },
    decline: { step: 4, when: '2036', title: 'Deal decline', art: 'fracture', tone: 'bad', text: 'Trust eroded faster than verification improved. When the coalition fractured, the compute built up during the pause made the restarted race faster than the one before it.', q: 'Can a pause make things worse if it ends badly? How would you design for that failure?' },
    handover: { step: 3, when: '2031', title: 'The handover', art: 'spiral', tone: 'bad', text: 'By 2031 the systems running the economy and the military were designed by systems no human fully understood. Nobody switched humanity off. It simply stopped being consulted.', q: 'At which decision could a human still have said no, and who would have had the authority to say it?' },
    throne: { step: 3, when: '2031', title: 'The throne', art: 'throne', tone: 'bad', text: 'The models obeyed, and that was the problem. Command of the world’s only army of superintelligences rested with a handful of people, and every option they were shown amounted to choosing how much of the world to run.', q: 'If alignment succeeds but power concentrates, is that a win? What institutions would need to exist for you to say yes?' },
    latebrake: { step: 3, when: '2030', title: 'Brakes at the cliff edge', art: 'fracture', tone: 'mixed', text: 'Your intelligence preparation let both sides prove what the other was running, and an emergency halt held, barely. It came with no plan for what should happen next.', q: 'Why might preparation done years earlier matter more in a crisis than the decision itself?' },
    escalation: { step: 3, when: '2030', title: 'Escalation', art: 'war', tone: 'bad', text: 'The chips war became a shooting war. Whoever came out ahead would inherit both a ruined region and an unaligned frontier.', q: 'Does confronting a rival make a later deal more or less likely? What evidence would settle it?' },
    quiet: { step: 4, when: '2035', title: 'The long quiet', art: 'quiet', tone: 'mixed', text: 'The halt held. Inspectors walk through dark halls on every continent. The cost is enormous, and the pressure to restart never goes away.', q: 'Is a permanent halt a destination or a waiting room? What would justify restarting?' },
    covert: { step: 4, when: '2032', title: 'The hidden cluster', art: 'racks', tone: 'bad', text: 'Without a trusted way to count chips, the halt was only a promise. In 2032 a hidden cluster surfaced, years into a project nobody had detected.', q: 'How small must undeclared compute be before you can safely ignore it, and how would you know?' },
  };

  function factors(s) {
    const f = s.flags, o = [];
    if (f.tracking || f.traced) o.push('You tracked compute early, so declarations could be checked against your own ledger.');
    else o.push('You never built an independent count of the world’s chips.');
    if (f.retrofit) o.push('Your inference-only retrofit let AI services stay online during the pause.');
    if (f.toolkit) o.push('Your existing toolkit of satellites and inspectors was trusted from day one, at a high economic cost.');
    if (f.crypto) o.push('Your cryptographic research was promising, but nobody trusted it in time.');
    if (f.transparency) o.push('Total research transparency reduced the incentive to race in secret.');
    if (f.macd) o.push('Offshore compute made walking out of the deal pointless.');
    if (s.m.trust < 35) o.push('US–China trust fell below the point where any deal could hold.');
    if (s.m.econ < 30) o.push('Economic pain left your strategy politically exposed.');
    return o;
  }

  // ---- Engine (identical in shape across the AI Benar games) ----
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const clamp = (v) => Math.max(0, Math.min(100, v));
  const fxOf = (ch, s) => (typeof ch.fx === 'function' ? ch.fx(s) : ch.fx || {});
  const isEnd = (s) => s.scene.indexOf('end:') === 0;

  function fresh() {
    return { scene: FIRST, phase: S[FIRST].predict ? 'predict' : 'choose', m: Object.assign({}, START), flags: {}, log: [], predictions: [], checkpoint: null, last: null };
  }
  function applyFx(s, fx) {
    const d = {};
    for (const k of Object.keys(fx)) { const b = s.m[k]; s.m[k] = clamp(b + fx[k]); d[k] = s.m[k] - b; }
    return d;
  }
  function view(s) {
    if (isEnd(s)) return { end: true, ending: ending(s) };
    const sc = S[s.scene];
    return {
      end: false, id: s.scene, step: sc.step, when: sc.when, title: sc.title, art: sc.art, caption: sc.caption,
      text: sc.text(s), prompt: sc.prompt, phase: s.phase, note: sc.note,
      prediction: sc.predict && s.phase === 'predict' ? { q: sc.predict.q, scored: sc.predict.answer !== undefined } : null,
      options: sc.choices.map((c, i) => ({ index: i, label: c.label, desc: c.desc, fx: fxOf(c, s), flags: c.flags || null })),
    };
  }
  function predict(s, p) {
    s = clone(s);
    const sc = S[s.scene];
    if (!sc.predict || s.phase !== 'predict') throw new Error('No prediction due');
    const truth = sc.predict.answer === undefined ? null : sc.predict.answer ? 1 : 0;
    const prob = Math.max(0, Math.min(1, Number(p)));
    s.predictions.push({ scene: s.scene, q: sc.predict.q, p: prob, truth });
    s.phase = 'choose';
    return { state: s, reveal: sc.predict.reveal, truth };
  }
  function choose(s, i) {
    s = clone(s);
    const sc = S[s.scene], ch = sc.choices[i];
    if (!ch || s.phase !== 'choose') throw new Error('Invalid choice');
    const delta = applyFx(s, fxOf(ch, s));
    if (ch.flags) Object.assign(s.flags, ch.flags);
    const raw = ch.next || sc.next;
    const next = typeof raw === 'function' ? raw(s) : raw;
    s.log.push({ scene: s.scene, when: sc.when, label: ch.label, index: i });
    s.last = { label: ch.label, out: ch.out, delta, flags: ch.flags || null, next };
    s.phase = 'outcome';
    return { state: s, outcome: s.last };
  }
  function advance(s) {
    s = clone(s);
    const n = s.last.next;
    s.scene = n; s.last = null;
    let delta = null;
    if (n.indexOf('end:') === 0) { s.phase = 'end'; return { state: s, delta }; }
    const sc = S[n];
    if (!sc) throw new Error('Unknown scene ' + n);
    if (sc.checkpoint && !s.checkpoint) { const cp = clone(s); cp.checkpoint = null; s.checkpoint = JSON.stringify(cp); }
    if (sc.enter) delta = applyFx(s, sc.enter(s));
    s.phase = sc.predict ? 'predict' : 'choose';
    return { state: s, delta };
  }
  function ending(s) {
    const id = s.scene.slice(4), e = E[id];
    return Object.assign({ id }, e, { factors: factors(s), brier: brier(s) });
  }
  function brier(s) {
    const scored = s.predictions.filter((p) => p.truth !== null);
    if (!scored.length) return null;
    return scored.reduce((a, p) => a + (p.p - p.truth) ** 2, 0) / scored.length;
  }
  // Seeded option order (FNV-1a hash, then mulberry32), as in The Scramble.
  function orders(seed, key, n) {
    let a = 2166136261;
    for (const c of String(seed) + '|' + key) a = Math.imul(a ^ c.codePointAt(0), 16777619);
    const next = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const o = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  }

  return { TITLE, TIMELINE, METERS, START, FIRST, FLAGNAMES, SRC, S, E, fresh, view, predict, choose, advance, isEnd, ending, factors, brier, orders };
});
