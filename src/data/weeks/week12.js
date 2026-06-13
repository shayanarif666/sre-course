export const week12 = {
  id: 'week-12',
  label: 'Week 12',
  summary: 'Supplier Organizations & Product Organizations',
  topics: [
    {
      id: 'supplier-organizations',
      title: '1. Supplier Organizations',
      sections: [
        {
          title: 'Role of Supplier in RE',
          romanUrdu:
            'Supplier organization wo company hai jo customer ki requirements ke mutabiq software develop karti hai. Supplier ka RE kaam customer ki requirements samajhna, clarify karna, propose karna, aur implement karte waqt traceability maintain karna hai.',
          english:
            'A supplier organization develops software according to customer requirements. The supplier\'s RE work involves understanding, clarifying, and proposing requirements while maintaining traceability during implementation.',
        },
        {
          title: 'Requirements Analysis from Supplier Perspective',
          romanUrdu:
            'Supplier customer ki requirements ko analyze karke dekhta hai ke technically feasible hain ya nahi, kya missing hai, aur kya assumptions hain. Supplier apni analysis report mein gaps aur risks highlight karta hai.',
          english:
            'The supplier analyzes customer requirements for technical feasibility, gaps, and assumptions. The supplier highlights gaps and risks in their analysis report.',
        },
        {
          title: 'Bid and Proposal Requirements',
          romanUrdu:
            'Tender/bid ke waqt supplier apni proposed solution, timeline, aur cost deta hai. Is ke liye customer requirements ko deeply samajhna zaroori hai—galat estimate se project loss ho sakta hai.',
          english:
            'During tender/bid, the supplier provides proposed solution, timeline, and cost. Deep understanding of customer requirements is essential—incorrect estimates can cause project losses.',
        },
        {
          title: 'Managing Customer Expectations',
          romanUrdu:
            'Supplier ko customer expectations realistically manage karni chahiye. Over-promising se bad reputation milti hai. Regular demos, status reports, aur prototype reviews se alignment maintain hoti hai.',
          english:
            'Suppliers must manage customer expectations realistically. Over-promising damages reputation. Regular demos, status reports, and prototype reviews maintain alignment.',
        },
        {
          title: 'Subcontracting and Multi-tier Supply Chains',
          romanUrdu:
            'Bade suppliers kaam subcontract karte hain. Requirements ko sub-contractors tak clearly pass karna zaroori hai taake integration issues na hon. Interface requirements alag se define hoti hain.',
          english:
            'Large suppliers subcontract work. Requirements must be clearly passed to sub-contractors to avoid integration issues. Interface requirements are defined separately.',
        },
        {
          title: 'Quality Assurance from Supplier Side',
          romanUrdu:
            'Supplier apni taraf se requirements verification aur validation karta hai before delivery. Internal reviews, testing against requirements, aur documentation supplier ki responsibility hai.',
          english:
            'The supplier performs requirements verification and validation before delivery. Internal reviews, testing against requirements, and documentation are supplier responsibilities.',
        },
      ],
    },
    {
      id: 'product-organizations',
      title: '2. Product Organizations',
      sections: [
        {
          title: 'Product vs. Project Mindset',
          romanUrdu:
            'Product organization aisa software banati hai jo multiple customers ke liye hota hai (jaise Microsoft Office, WhatsApp). Project organization aik specific customer ke liye custom software banati hai. RE dono mein alag approach demand karti hai.',
          english:
            'Product organizations build software for multiple customers (like Microsoft Office, WhatsApp). Project organizations build custom software for a specific customer. RE demands different approaches in each.',
        },
        {
          title: 'Market-Driven Requirements',
          romanUrdu:
            'Product companies market research, user analytics, competitor analysis, aur customer feedback se requirements derive karti hain. Koi aik client nahi hota—hazaron users ki needs balance karni parti hain.',
          english:
            'Product companies derive requirements from market research, user analytics, competitor analysis, and customer feedback. There is no single client—thousands of user needs must be balanced.',
        },
        {
          title: 'Product Roadmap and Backlog',
          romanUrdu:
            'Product requirements roadmap mein organize hoti hain jo batati hai ke kaunse features kab aayenge. Backlog prioritized list hai jise Product Owner manage karta hai. Releases planned hoti hain (v1.0, v2.0).',
          english:
            'Product requirements are organized in a roadmap showing when features will arrive. The backlog is a prioritized list managed by the Product Owner. Releases are planned (v1.0, v2.0).',
        },
        {
          title: 'Feature Prioritization in Products',
          romanUrdu:
            'Product mein prioritization market impact par based hoti hai: kaunsa feature zyada users ko attract karega, revenue barhayega, ya retention improve karega. A/B testing se decisions validate hote hain.',
          english:
            'Product prioritization is based on market impact: which feature attracts more users, increases revenue, or improves retention. A/B testing validates decisions.',
        },
        {
          title: 'Continuous Discovery',
          romanUrdu:
            'Product organizations mein RE kabhi khatam nahi hoti. Continuous discovery se naye user needs samne aate rehte hain. Beta programs, user interviews, aur analytics ongoing hain.',
          english:
            'In product organizations, RE never ends. Continuous discovery reveals new user needs. Beta programs, user interviews, and analytics are ongoing.',
        },
        {
          title: 'Platform and Ecosystem Requirements',
          romanUrdu:
            'Product companies platforms banati hain (jaise app stores, APIs). Platform requirements mein third-party developers, integrations, aur scalability shamil hoti hain jo project-based RE mein kam common hain.',
          english:
            'Product companies build platforms (like app stores, APIs). Platform requirements include third-party developers, integrations, and scalability—less common in project-based RE.',
        },
      ],
    },
  ],
}
