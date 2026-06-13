export const week04 = {
  id: 'week-04',
  label: 'Week 04',
  summary: 'Trade-off Analysis',
  topics: [
    {
      id: 'tradeoff-intro',
      title: '1. Introduction to Trade-off Analysis',
      sections: [
        {
          title: 'What is a Trade-off?',
          romanUrdu:
            'Trade-off ka matlab hai ke jab aap kisi aik cheez ko behtar banate hain to doosri cheez par us ka asar par sakta hai. Requirements Engineering mein trade-off analysis ka matlab hai ke mukhtalif requirements aur quality attributes ke darmiyan balance banana taake sab stakeholders ki zaroorat poori ho sake.',
          english:
            'A trade-off occurs when improving one aspect of a system negatively impacts another. In Requirements Engineering, trade-off analysis involves systematically balancing competing requirements and quality attributes to satisfy all stakeholder needs within project constraints.',
        },
        {
          title: 'Why Trade-offs Matter in RE',
          romanUrdu:
            'Koi bhi real-world project unlimited budget, time, ya resources ke sath nahi hota. Is liye har decision mein compromise (samjhauta) zaroori hota hai. Agar trade-offs ko properly analyze na kiya jaye, to project mein conflicts, delays, aur stakeholder dissatisfaction barh jati hai.',
          english:
            'No real-world project operates with unlimited budget, time, or resources. Every decision involves compromise. Without proper trade-off analysis, projects face unresolved conflicts, schedule delays, and stakeholder dissatisfaction.',
        },
        {
          title: 'Stakeholders in Trade-off Decisions',
          romanUrdu:
            'Trade-off decisions mein mukhtalif stakeholders ki alag alag priorities hoti hain. Client ko cost kam chahiye, user ko speed chahiye, aur security team ko data protection chahiye. Requirements Engineer in sab ko ek table par la kar consensus banata hai.',
          english:
            'Different stakeholders hold distinct priorities in trade-off decisions. Clients prioritize cost reduction, users demand speed, and security teams insist on data protection. The Requirements Engineer facilitates consensus by bringing all parties to a structured decision table.',
        },
      ],
    },
    {
      id: 'types-tradeoffs',
      title: '2. Types of Trade-offs in Requirements Engineering',
      sections: [
        {
          title: 'Functional vs. Non-Functional Trade-offs',
          romanUrdu:
            'Kabhi kabhi zyada features add karne se system slow ho jata hai. Maslan, agar aap har page par real-time analytics add karenge, to performance par asar par sakta hai. Is liye decide karna parta hai ke kaunse features zaroori hain aur kaunsi quality sacrifice ki ja sakti hai.',
          english:
            'Adding more functional features can degrade non-functional qualities. For example, embedding real-time analytics on every page may impact performance. Teams must decide which features are essential and which quality attributes can be adjusted.',
        },
        {
          title: 'Cost vs. Quality Trade-offs',
          romanUrdu:
            'High quality software banane mein zyada time aur paisa lagta hai. Agar budget limited ho, to team ko decide karna hota hai ke kaunsi quality attributes (jaise advanced security ya premium UI) ko defer kiya ja sakta hai.',
          english:
            'Achieving high quality software demands greater time and financial investment. With limited budgets, teams must decide which quality attributes—such as advanced security or premium UI—can be deferred to later releases.',
        },
        {
          title: 'Time vs. Scope Trade-offs',
          romanUrdu:
            'Agar deadline fix ho aur scope zyada ho, to team ko features kam karne padte hain. Is trade-off ko "Time-Scope-Cost Triangle" ke zariye samjha jata hai—teen mein se koi aik fix karo, baqi do adjust hote hain.',
          english:
            'When deadlines are fixed but scope exceeds capacity, teams must reduce features. This trade-off is explained through the Time-Scope-Cost Triangle—fix one dimension and the other two must adjust accordingly.',
        },
        {
          title: 'Security vs. Usability Trade-offs',
          romanUrdu:
            'Zyada security layers (multi-factor authentication, complex passwords) user experience ko mushkil bana deti hain. Banking apps mein security pehle aati hai, jabke social media apps mein usability zyada important hoti hai.',
          english:
            'Heavy security layers such as multi-factor authentication and complex password policies can hinder user experience. Banking applications prioritize security first, while social media platforms emphasize usability.',
        },
      ],
    },
    {
      id: 'tradeoff-process',
      title: '3. Trade-off Analysis Process',
      sections: [
        {
          title: 'Step 1: Identify Conflicting Requirements',
          romanUrdu:
            'Pehla qadam ye hai ke saari requirements ko list karo aur un mein contradictions (takrav) dhoondho. Maslan, aik jagah "offline mode" chahiye aur doosri jagah "real-time sync"—yeh dono saath mushkil ho sakte hain.',
          english:
            'The first step is to list all requirements and identify contradictions among them. For example, one requirement demands offline mode while another requires real-time synchronization—these may conflict architecturally.',
        },
        {
          title: 'Step 2: Evaluate Impact of Each Option',
          romanUrdu:
            'Har possible solution ka impact analyze karo—cost, time, risk, aur quality par kya asar hoga. Is ke liye impact analysis tables aur scoring models use kiye jate hain taake decision objective ho.',
          english:
            'Analyze the impact of each possible solution on cost, time, risk, and quality. Impact analysis tables and scoring models ensure decisions remain objective rather than based on personal preference.',
        },
        {
          title: 'Step 3: Rank Alternatives',
          romanUrdu:
            'Mukhtalif alternatives ko unki priority aur feasibility ke hisab se rank karo. Weighted scoring ya decision matrices use karke har option ko number diya jata hai taake best choice clear ho.',
          english:
            'Rank alternatives based on priority and feasibility. Weighted scoring or decision matrices assign numerical values to each option, making the optimal choice transparent to all stakeholders.',
        },
        {
          title: 'Step 4: Document and Communicate Decisions',
          romanUrdu:
            'Jo bhi trade-off decide ho, use formally document karo—kis requirement ko accept kiya, kis ko reject ya defer kiya, aur kyun. Yeh documentation future disputes se bachati hai aur traceability maintain karti hai.',
          english:
            'Formally document every trade-off decision—which requirement was accepted, rejected, or deferred, and why. This documentation prevents future disputes and maintains requirement traceability.',
        },
      ],
    },
    {
      id: 'decision-negotiation',
      title: '4. Decision Making and Negotiation',
      sections: [
        {
          title: 'Win-Win Negotiation Techniques',
          romanUrdu:
            'Achhi RE team sirf compromise nahi karti, balke creative solutions dhoondti hai. Maslan, agar full offline mode mushkil ho, to partial caching se user ko kuch benefit mil sakta hai bina real-time sync ko khatam kiye.',
          english:
            'Effective RE teams seek creative solutions beyond simple compromise. If full offline mode is impractical, partial caching can benefit users without eliminating real-time synchronization entirely.',
        },
        {
          title: 'Using Prototypes for Trade-off Validation',
          romanUrdu:
            'Kabhi kabhi stakeholders ko numbers samajh nahi aate, lekin prototype dekh kar wo trade-off samajh lete hain. Low-fidelity mockups se pehle hi decide ho jata hai ke kaunsa design acceptable hai.',
          english:
            'Stakeholders sometimes struggle to understand numerical trade-offs but grasp them when shown prototypes. Low-fidelity mockups enable early decisions about acceptable design directions.',
        },
        {
          title: 'Architecture Decision Records (ADRs)',
          romanUrdu:
            'Major trade-offs ko Architecture Decision Records mein likha jata hai jisme context, decision, aur consequences sab likhe hote hain. Yeh future teams ko samajhne mein madad karta hai ke koi decision kyun liya gaya tha.',
          english:
            'Major trade-offs are captured in Architecture Decision Records documenting context, decision, and consequences. This helps future teams understand why specific choices were made.',
        },
        {
          title: 'Revisiting Trade-offs Over Time',
          romanUrdu:
            'Trade-off decisions permanent nahi hotin. Jaise project evolve hota hai, pehle defer ki gayi requirements wapas table par aa sakti hain. Regular review meetings mein purane trade-offs ko dobara evaluate karna chahiye.',
          english:
            'Trade-off decisions are not permanent. As projects evolve, previously deferred requirements may return for reconsideration. Regular review meetings should re-evaluate past trade-offs in light of new constraints or opportunities.',
        },
      ],
    },
  ],
}
