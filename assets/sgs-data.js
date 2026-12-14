/**
 * The Standing Gap Score - shared question bank, dimension metadata,
 * and interpretation copy. Used by workbooks/standing-gap-score/index.php
 * (the assessment wizard) and workbooks/standing-gap-score/results/
 * (the score report).
 */
window.SGS_NICHES = {
  RE:  'Luxury Residential Real Estate Broker',
  MF:  'HNI Mutual Fund Advisor',
  INS: 'Estate-Planning Insurance Specialist'
};

window.SGS_DIMENSIONS = [
  {
    key: 'visibility',
    label: 'Visibility',
    question: 'Do enough of the right people know you exist - and can they find you without a referral?',
    low: 'Your market cannot find you independently. You are entirely dependent on referrals. Every new prospect conversation requires someone else to initiate the introduction.',
    high: 'Prospects can find you, consume your thinking, and arrive at conversations with context. You are partially replacing referral dependency with structural visibility.',
    mid: 'Some prospects find you without a referral, but not reliably. Your presence is real but inconsistent. One steady rhythm in the place where your ideal clients already look would turn occasional discovery into a habit.',
    gap: {
      title: 'The Visibility Gap',
      question: 'Do enough of the right people know you exist - without a referral being required?',
      symptoms: [
        'New prospects cannot find you unless someone sends them',
        'Your market does not know your thinking - only your name if that',
        'You are absent from the platforms your HNI clients actually use'
      ],
      rootCause: 'Absence from the channels where your ideal clients look when they are looking - and no consistent body of content that creates discoverability independent of referrals.',
      remedy: 'The Bridge (Book 2), which lives at Layers 1 and 2 of the Full Authority Stack. Specifically: establishing a Singular Signal (Book 2, Part 10): a visible, repeatable, market-facing expression of your Singular Position, deployed consistently where the right people are present.'
    }
  },
  {
    key: 'recognition',
    label: 'Recognition',
    question: 'When people hear your name, do they remember something specific - and can they describe it to someone else?',
    low: 'Prospects have nothing specific to remember about you. When they refer you, they say ‘good broker/advisor’ - which produces prospects who arrive with no particular expectation and compare you to everyone.',
    high: 'Your name carries a specific, repeatable association. Referrals are precise. Prospects arrive pre-positioned. Reconnection happens without prompting.',
    mid: 'Some people can say what you are known for, but they do not all say the same thing. Referrals are partly precise. One named outcome, repeated until it sticks, would sharpen what people remember.',
    gap: {
      title: 'The Recognition Gap',
      question: 'When people hear your name, does something specific come to mind - and can they describe it to someone else?',
      symptoms: [
        'Referrals arrive as ‘good advisor’ not ‘the person who does X specifically’',
        'Prospects cannot describe you in one sentence to a peer',
        'You are remembered as pleasant - not as precise'
      ],
      rootCause: 'Absence of a Named Crossing - the advisor has not yet named their specific route, their specific story, their specific outcome in a way that becomes the referral language.',
      remedy: 'The Bridge (Book 2, Parts 6 to 8). Specifically: defining The Crossing, developing The Walk (a true client story by name, with specifics), and naming the Crossing so it carries the advisor’s identity into every external introduction.'
    }
  },
  {
    key: 'positioning',
    label: 'Positioning',
    question: 'Is it immediately clear who you are for, what you stand for, and why someone should choose you over any alternative?',
    low: 'Your positioning is generic. Prospects compare you to others because there is no visible reason not to. You are in the same mental category as every other advisor in your field.',
    high: 'Your positioning is precise and self-selective. The right prospects recognise themselves in your language. The wrong prospects self-deselect before reaching you.',
    mid: 'Your positioning is partly clear. The right prospects often recognise themselves, but others still compare you with other advisors. One sharper sentence about who you serve and what you stand for would close much of the remaining gap.',
    gap: {
      title: 'The Positioning Gap',
      question: 'Is it immediately, unmistakably clear who you are for, what problem you solve, and why someone should choose you over any alternative?',
      symptoms: [
        'Prospects compare you to other advisors on fees',
        'You are asked ‘what makes you different?’ in initial meetings',
        'Your introductory explanation takes more than 15 seconds'
      ],
      rootCause: 'The advisor has not yet found and stated their Singular Position - the one-sentence definition of uniqueness that removes them from the standard comparison category.',
      remedy: 'The Bridge (Book 2, Part 8) is where your Singular Position is defined, and Part 10 shows how to deploy it as the Singular Signal. The Trusted Advisor Method (Book 1, Phase 1) adds your Signature Authority Statement and the identity that makes the position credible. The Authority Shift Masterclass introduces the Singular Position as its first shift, Attract.'
    }
  },
  {
    key: 'trust',
    label: 'Trust',
    question: 'Do prospects arrive at conversations already trusting you - or does trust have to be built from scratch every time?',
    low: 'Every prospect arrives as a stranger. Trust is built from zero in every conversation. Your conversion depends entirely on your performance in the room - nothing happens before you speak.',
    high: 'Prospects arrive pre-warmed. Trust is established before the meeting begins. Conversations start from a different position - you are confirming a decision, not building a case.',
    mid: 'Some prospects arrive with a picture of you, others still start from zero. Trust is built partly before the meeting and partly in it. Content that shows your thinking, and conversations where you guide instead of prove, would move more of it forward.',
    gap: {
      title: 'The Trust Gap',
      question: 'Do prospects arrive at conversations already trusting you - or does trust have to be built from scratch every time you meet someone new?',
      symptoms: [
        'Every prospect meeting starts from zero',
        'You need to explain yourself before the conversation can begin',
        'Conversion rates are good in face-to-face but only after significant time invested per prospect'
      ],
      rootCause: 'The advisor has not yet built the pre-contact trust infrastructure - content, named outcomes, visible thinking - that allows a prospect to arrive at the first conversation already holding a picture of who the advisor is and how they think.',
      remedy: 'The Bridge (Book 2) builds the pre-contact side (Q16, Q19, Q20): the Stuck Side that resonates, the Bright Side that attracts, and the Walk that proves the crossing holds. The Trusted Advisor Method (Book 1, Phase 2, Advisor-Led Conversations) closes the in-conversation side (Q17, Q18): conversations where the client thinks alongside you and you never need to prove yourself mid-conversation.'
    }
  },
  {
    key: 'standing',
    label: 'Standing',
    question: 'Are you being valued - financially, professionally, and in the rooms that matter - in proportion to the work you actually do?',
    low: 'Your standing does not match your competence. You are being negotiated with, treated as a vendor, and introduced as a broker or agent. The gap between what you deliver and how the market sees you is significant.',
    high: 'Your standing is beginning to match your competence. Clients introduce you at the right level. Fee conversations are short. You are sought out, not just called when a transaction is ready.',
    mid: 'Your standing is uneven. Some clients treat you as their advisor and accept your fee without negotiation, others still treat you as a vendor. The gap is closing in places. Consistency across all five dimensions is what makes it hold everywhere.',
    gap: {
      title: 'The Standing Gap (Value Dimension)',
      question: 'Are you being valued - financially, professionally, and in the rooms that matter - in proportion to what you actually deliver?',
      symptoms: [
        'Fees are negotiated even after strong rapport is established',
        'Clients introduce you by category - broker, agent, MFD - not by the outcome you create',
        'You are called for transactions but not for guidance'
      ],
      rootCause: 'Standing is the output of visibility + recognition + positioning + trust compounding over time. A gap in any upstream dimension produces a standing deficit. The advisor cannot claim standing they have not yet built - and cannot claim it until the market has been given the architecture to recognise it.',
      remedy: 'The full Authority Engine: Attract (The Bridge) → Trust (The Trusted Advisor Method) → Convert (The Decision Architecture). Standing is the cumulative result of the system working consistently - not a single tactic.'
    }
  }
];

window.SGS_QUESTIONS = [
  // ── VISIBILITY ──────────────────────────────────────────────
  {
    id: 'q1', dim: 'visibility',
    text: 'New prospects regularly discover me without referrals.',
    examples: {
      RE:  'A developer’s marketing head called after seeing my Instagram walk-through series - no referral involved.',
      MF:  'A CFO reached out after seeing three LinkedIn posts on succession planning for business families.',
      INS: 'A business owner emailed after finding my YouTube video on MWPA policies - had never met anyone who knew me.'
    },
    meaning: 'If this scores 1–2, your market cannot find you unless someone sends them. You are invisible to the prospect who has not yet heard your name.'
  },
  {
    id: 'q2', dim: 'visibility',
    text: 'I consistently appear where my ideal HNI prospects spend time.',
    examples: {
      RE:  'I post in WhatsApp groups my premium developer contacts share, and at builder launches the right families attend.',
      MF:  'I write for executives who read Mint Lounge and Wealth Insight - not for retail SIP investors.',
      INS: 'My name surfaces in business-owner CA networking circles, not just in insurance industry forums.'
    },
    meaning: 'Appearing somewhere is not the same as appearing where it matters. If you are visible on platforms your HNI clients do not frequent, you are loud in an empty room.'
  },
  {
    id: 'q3', dim: 'visibility',
    text: 'I am visible beyond my immediate warm network.',
    examples: {
      RE:  'Prospects from cities I have never visited have heard my name through developer channels or peer introductions.',
      MF:  'Business families in Hyderabad and Pune know my work, not only my Bangalore or Mumbai client base.',
      INS: 'My articles appear in publications the CA community actually reads, not only in LIC advisor newsletters.'
    },
    meaning: 'A practice that lives only on referrals from existing clients has no compounding visibility. Every new year starts from zero.'
  },
  {
    id: 'q4', dim: 'visibility',
    text: 'Prospects mention seeing my content before speaking with me.',
    examples: {
      RE:  '‘I watched your site-visit methodology video before calling’ - they arrive pre-educated about your process.',
      MF:  '‘I follow your posts on equity allocation for business-owner families - that’s why I reached out specifically.’',
      INS: '‘I read your piece on key-man cover in the family business owners’ newsletter three weeks ago.’'
    },
    meaning: 'When prospects arrive pre-educated, conversations start at a different level. You confirm; you no longer explain.'
  },
  {
    id: 'q5', dim: 'visibility',
    text: 'I am easy to find online when someone searches my name or my specialty.',
    examples: {
      RE:  'Google ‘luxury residential broker South Mumbai second home’ - does your name appear on page one?',
      MF:  'Google ‘HNI mutual fund advisor Bangalore wealth succession’ - does your LinkedIn profile surface?',
      INS: 'Google ‘estate planning insurance business owners India’ - are you present in any meaningful way?'
    },
    meaning: 'Your ideal client’s CA is easy to find. At what point does your reputation precede you digitally, the way a senior CA’s does?'
  },

  // ── RECOGNITION ─────────────────────────────────────────────
  {
    id: 'q6', dim: 'recognition',
    text: 'People can clearly describe what I am known for - in one sentence.',
    examples: {
      RE:  '‘He is the broker who advises families on second homes - not a transaction, a decision.’ One sentence. Repeatable.',
      MF:  '‘She handles wealth that spans two generations - not just the husband’s portfolio.’ Said without prompting.',
      INS: '‘He does estate-protection work the CA actually endorses and co-presents.’ Said by a CA to another CA.'
    },
    meaning: 'If the people who know you cannot summarise you in one sentence, they cannot refer you precisely. Imprecise referrals attract imprecise prospects.'
  },
  {
    id: 'q7', dim: 'recognition',
    text: 'When prospects hear my name, they remember something specific about my work.',
    examples: {
      RE:  'They remember the Philippe Petit metaphor - ‘the broker who makes the walk look inevitable, not risky.’',
      MF:  'They remember your framework for the ‘I’ll invest after the election’ conversation - and that you named it.',
      INS: 'They remember your explanation of why MWPA matters before the succession conversation with the family’s CA.'
    },
    meaning: 'Memory is the currency of referral. If there is nothing specific to remember, your name competes with every other name in the category.'
  },
  {
    id: 'q8', dim: 'recognition',
    text: 'My name is associated with a specific, nameable outcome - not just a service.',
    examples: {
      RE:  '‘He gets families into the right home the first time - no years of looking, no developer pressure.’',
      MF:  '‘She is the person who got the Mehta family to consolidate their three separate portfolios under one strategy.’',
      INS: '‘He is the person who made sure the Sharma business survived its first year after the patriarch’s bypass surgery.’'
    },
    meaning: 'Outcomes are what HNI families tell other HNI families. Not services - outcomes. The advisor who owns a named outcome owns the referral.'
  },
  {
    id: 'q9', dim: 'recognition',
    text: 'Referrals come because the referring party remembered me for a specific reason.',
    examples: {
      RE:  'A client’s CA introduced me because ‘he handles the home decision the way you handle the tax decision - structured, not rushed, with no pressure to close.’',
      MF:  'My name was given because ‘she won’t manage your money - she will manage your family’s relationship with money.’',
      INS: 'I was referred because ‘he is the only insurance specialist who speaks in the language the CA already respects.’'
    },
    meaning: 'Generic referrals - ‘he is a good broker’ - produce generic prospects. Specific referrals produce pre-positioned prospects who already know what they are walking into.'
  },
  {
    id: 'q10', dim: 'recognition',
    text: 'People reconnect with me after consuming my content - without me prompting them.',
    examples: {
      RE:  '‘I watched your Worli sea-face pricing analysis six months ago and kept thinking about it when the market moved.’',
      MF:  '‘I followed your series on equity rebalancing and then my father asked me to get your number.’',
      INS: '‘I shared your post on succession-linked cover with three business-owner friends last week - finally someone explains it without jargon.’'
    },
    meaning: 'Content that prompts unprompted reconnection is The Bridge working. Your Stuck Side resonated. Your Bright Side attracted. The Walk held them.'
  },

  // ── POSITIONING ─────────────────────────────────────────────
  {
    id: 'q11', dim: 'positioning',
    text: 'I can state clearly - in one sentence - why someone should choose me over any alternative.',
    examples: {
      RE:  '‘I am the only luxury residential broker in this city who works exclusively with families buying their forever home - with a structured advisory process that removes developer pressure from the equation.’',
      MF:  '‘I am the only MF advisor in this region who works exclusively with business-owner families managing wealth across two generations - not schemes, family decisions.’',
      INS: '‘I am the only insurance specialist who designs estate-protection instruments the family CA actively endorses - because I designed them to solve a problem the CA cannot solve alone.’'
    },
    meaning: 'If you cannot state this in one sentence without hesitating, your Singular Position has not yet been found. The Authority Shift Masterclass shows you how to build it.'
  },
  {
    id: 'q12', dim: 'positioning',
    text: 'My ideal clients understand what I do without me explaining it at length.',
    examples: {
      RE:  'The client knows you are not a project-comparison portal. They know you are not MagicBricks with a phone number.',
      MF:  'The client knows you are not a mutual fund distributor in the commission-per-SIP sense. The conversation begins one level higher.',
      INS: 'The client knows you are not selling policies. They know you are designing a legacy instrument that outlasts any government regulation.'
    },
    meaning: 'When positioning is sharp, the explanation disappears. When it is soft, every conversation begins with a defence of your existence.'
  },
  {
    id: 'q13', dim: 'positioning',
    text: 'Prospects rarely compare me to competitors or ask me to match another quote.',
    examples: {
      RE:  '‘Can you match Magicbricks?’ should be a question that does not reach you. You are not in that comparison.',
      MF:  '‘Can you match the direct plan expense ratio?’ should not be the question your clients are asking.',
      INS: '‘My other advisor quoted a lower premium’ should be structurally irrelevant to the work you are doing.'
    },
    meaning: 'Comparison is the symptom of undifferentiated positioning. The advisor who is chosen before conversations begin does not enter price comparison.'
  },
  {
    id: 'q14', dim: 'positioning',
    text: 'People know exactly who I help - and who I do not help.',
    examples: {
      RE:  '‘I don’t handle rentals or commercial property. I work with families on their significant residential decision - second home or forever home.’',
      MF:  '‘I don’t handle retail SIP accounts. I work with families where the primary investor has ₹1 crore or more in managed assets.’',
      INS: '‘I don’t handle individual term plans. I work with business owners where the insurance instrument is part of an estate-protection or succession structure.’'
    },
    meaning: 'Knowing who you do not help is as important as knowing who you do. Exclusion is credibility. The advisor who works for everyone is trusted at depth by no one.'
  },
  {
    id: 'q15', dim: 'positioning',
    text: 'My expertise is visibly differentiated from others in the same field.',
    examples: {
      RE:  'Other brokers show listings. You show decision frameworks. Other brokers run site visits. You run structured advisory meetings.',
      MF:  'Other advisors show returns. You show multi-generational wealth conversations. You share how families think, not how funds perform.',
      INS: 'Other agents show premium comparisons. You show estate-protection architecture. You build something the CA references rather than replaces.'
    },
    meaning: 'Differentiation is not about being louder. It is about being precise where others are generic, and structural where others are transactional.'
  },

  // ── TRUST ────────────────────────────────────────────────────
  {
    id: 'q16', dim: 'trust',
    text: 'Prospects often arrive already trusting me - before the first conversation.',
    examples: {
      RE:  'They arrive having read three posts, watched a video, and spoken to a client who called you ‘the advisor who never rushed us on the final floor plan.’',
      MF:  'They arrive because a CA they respect introduced you as ‘the wealth advisor who thinks like a family steward, not a fund salesperson.’',
      INS: 'They arrive because a business-owner peer described you as ‘the person who got Sharma’s estate protected properly before the patriarch’s bypass surgery - and the CA was in the room.’'
    },
    meaning: 'Pre-built trust is the output of The Bridge. When The Bridge is working, the first meeting is a confirmation - not a pitch. The conversation starts halfway across.'
  },
  {
    id: 'q17', dim: 'trust',
    text: 'Conversations feel collaborative - the client is thinking alongside me, not evaluating me.',
    examples: {
      RE:  'The family is asking ‘what would you do in our position?’ - not ‘what do you get from this transaction?’',
      MF:  'The patriarch says ‘help me think through this’ - not ‘convince me why your recommendation is better than direct plans.’',
      INS: 'The business owner says ‘walk me through this structure’ - not ‘how does this compare to what LIC offered?’'
    },
    meaning: 'Collaborative conversations are the signature of a Trusted Advisor identity in the room. Evaluative conversations are the sign of an agent still trying to earn the right to be there.'
  },
  {
    id: 'q18', dim: 'trust',
    text: 'I rarely need to prove my credibility mid-conversation.',
    examples: {
      RE:  'You are not asked ‘how many transactions have you done this year?’ You are asked ‘when can we begin the process?’',
      MF:  'You are not asked for your SEBI registration number. You are asked how you think about the transition to the next generation.',
      INS: 'You are not asked why you recommend this insurer over another. You are asked what happens to the policy if the business ownership structure changes.'
    },
    meaning: 'The need to prove credibility mid-conversation means credibility was not established before it. The Standing Gap Score diagnoses this upstream, where it can actually be fixed.'
  },
  {
    id: 'q19', dim: 'trust',
    text: 'My content builds trust before any conversation takes place.',
    examples: {
      RE:  'Walk-through videos, site-visit methodology posts, and anonymised family-decision case studies establish your advisory process before you meet.',
      MF:  'Wealth-thinking posts, succession planning commentary, and anonymised family case insights do the trust-building before the CA introduction.',
      INS: 'Estate-protection explainers, MWPA case illustrations, and business continuity posts do the work of the first three minutes of every meeting - before the meeting.'
    },
    meaning: 'Content is not posting for likes. Content is depositing trust into your market’s attention account before you meet them. What is the current balance in yours?'
  },
  {
    id: 'q20', dim: 'trust',
    text: 'Prospects say they feel they already know me before we meet.',
    examples: {
      RE:  '‘I feel like I’ve been watching how you think for the last six months. I wanted to meet you specifically.’',
      MF:  '‘My CA mentioned your approach to multi-generation planning twice in the last year. I feel like I already know how you’ll approach this.’',
      INS: '‘I read everything you’ve written about key-man cover - I was already half-decided before I called you.’'
    },
    meaning: 'This is the signal that The Bridge is working. The prospect has walked most of the crossing before the conversation starts. Your job in the meeting is to confirm, not convince.'
  },

  // ── STANDING ─────────────────────────────────────────────────
  {
    id: 'q21', dim: 'standing',
    text: 'I am paid appropriately for the value I create - without negotiation.',
    examples: {
      RE:  'The family does not ask ‘can you do this for less?’ They ask ‘what is the process?’ and ‘when do we begin?’',
      MF:  'The commission or advisory fee is not the subject of negotiation. The relationship is. The work is. The family’s future is.',
      INS: 'The premium structure is not questioned. The protection logic is. The conversation is about what the instrument needs to do, not what it costs.'
    },
    meaning: 'Appropriate payment without negotiation is the output of a correctly built Singular Position. When the position is unclear, the price becomes the only thing to discuss.'
  },
  {
    id: 'q22', dim: 'standing',
    text: 'Prospects rarely negotiate my fees or commission structure.',
    examples: {
      RE:  'The conversation about your brokerage happens once, briefly, and moves to the next subject without drama.',
      MF:  'The fee conversation is short because the family had already decided before they raised it. They were checking, not negotiating.',
      INS: 'Commission is assumed and accepted. The discussion is about structure, about instruments, about family - not about your margin.'
    },
    meaning: 'Fee negotiation is a positioning problem wearing a pricing disguise. The advisor who is negotiated down is being treated as a commodity, regardless of what their service actually delivers.'
  },
  {
    id: 'q23', dim: 'standing',
    text: 'Clients refer to me as their advisor - not as their broker, agent, or distributor.',
    examples: {
      RE:  '‘This is my real estate advisor.’ Not ‘my broker.’ Not ‘the agent who showed us the apartment.’',
      MF:  '‘My wealth advisor.’ Not ‘my MFD.’ Not ‘the person who manages our SIPs.’ The category is different.',
      INS: '‘My estate planner.’ Not ‘my insurance agent.’ Not ‘the person who handles our policies.’'
    },
    meaning: 'The word a client uses for you in front of others is the word the market adopts. If the word is agent, you are positioned as an agent regardless of the depth of work you deliver.'
  },
  {
    id: 'q24', dim: 'standing',
    text: 'I am sought out for guidance - not just called when a transaction is ready.',
    examples: {
      RE:  'Clients call you when the developer changes the payment structure - before they decide what to do.',
      MF:  'Clients call you when a market event happens - before they react. You are the call before the CA call.',
      INS: 'Clients call you when the family ownership structure changes - before they sign anything. You are the person who thinks about what this means.'
    },
    meaning: 'Being sought out for guidance is the highest form of standing in the advisory relationship. It signals that the advisor’s thinking is trusted - not just their execution.'
  },
  {
    id: 'q25', dim: 'standing',
    text: 'I feel appropriately respected in my market - by peers, by clients, and inside my own home.',
    examples: {
      RE:  'Your batchmates who became senior managers know what you have built. Your clients’ CAs reference you in their own conversations. Your family sees the work clearly.',
      MF:  'Peer wealth managers send complex family cases to you. Client families introduce you at the level they introduce their CAs. Your income reflects the standing, not the other way around.',
      INS: 'Peer advisors send succession-linked cases to you because you are the person who can hold that conversation. The families you serve mention you to their CAs. Your family respects the practice.'
    },
    meaning: 'This question includes the home. The 3 AM thought - ‘I am 45 and still chasing like I am 25’ - is resolved not only by income, but by standing. Standing inside the home is the final test.'
  }
];

// Section 5 - total-score interpretation bands
window.SGS_LEVELS = [
  { min: 25,  max: 49,  level: 'Invisible Advisor',  focus: 'Visibility - be seen. You are underdetected by your market.', action: 'Start publishing consistently. One post per week about a problem your ideal client faces. No names. No pitching. Just your thinking.' },
  { min: 50,  max: 74,  level: 'Emerging Advisor',    focus: 'Recognition & Positioning - be remembered for something specific.', action: 'Define your Singular Position. Write your Signature Authority Statement. Attend The Authority Shift Masterclass.' },
  { min: 75,  max: 99,  level: 'Recognised Advisor',  focus: 'Authority Assets - build proof of your standing in the market.', action: 'Develop a Named Crossing. Begin building The Bridge between your Stuck Side and your Bright Side.' },
  { min: 100, max: 114, level: 'Respected Advisor',   focus: 'Scaling Recognition - let the work do the introduction before you speak.', action: 'Invest in The Authority Engine. Your warm network is a Dormant Asset. It is time to activate it.' },
  { min: 115, max: 125, level: 'Trusted Advisor',     focus: 'Compounding Authority - the right clients arrive already convinced.', action: 'Deepen your positioning for your ideal HNI segment. Your Bridge is working. Protect the identity that made it work.' }
];
