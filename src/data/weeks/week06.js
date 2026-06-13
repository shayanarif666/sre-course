export const week06 = {
  id: 'week-06',
  label: 'Week 06',
  summary: 'Requirements & Architecture Interaction, Requirement Elicitation',
  topics: [
    {
      id: 'req-architecture',
      title: '1. Interaction Between Requirement and Architecture',
      sections: [
        {
          title: 'Requirements Drive Architecture',
          romanUrdu:
            'Architecture software ka structural blueprint hoti hai, aur ye requirements se directly influence hoti hai. Agar requirement ho ke "10,000 users simultaneously login kar saken," to architecture scalable honi chahiye. Requirements bina architecture decide nahi hoti, aur architecture bina requirements meaningless hai.',
          english:
            'Architecture is the structural blueprint of software, directly influenced by requirements. If a requirement states "10,000 users must log in simultaneously," the architecture must be scalable. Requirements cannot exist without architectural implications, and architecture is meaningless without requirements.',
        },
        {
          title: 'Architecturally Significant Requirements (ASRs)',
          romanUrdu:
            'Kuch requirements architecture ko deeply affect karti hain—inhe Architecturally Significant Requirements (ASRs) kehte hain. Maslan, high availability, real-time processing, ya multi-tenancy. In ASRs ko pehle identify karna zaroori hai.',
          english:
            'Some requirements deeply affect architecture—these are Architecturally Significant Requirements (ASRs). Examples include high availability, real-time processing, or multi-tenancy. Identifying ASRs early is critical.',
        },
        {
          title: 'Feedback Loop: Architecture to Requirements',
          romanUrdu:
            'Architecture sirf one-way nahi hoti. Jab architects design karte hain, to wo requirements engineer ko batate hain ke kuch features technically mushkil ya expensive hain. Is feedback se requirements refine hoti hain.',
          english:
            'Architecture is not one-directional. When architects design, they inform requirements engineers that certain features are technically difficult or expensive. This feedback refines requirements.',
        },
        {
          title: 'Quality Attributes and Architectural Patterns',
          romanUrdu:
            'Har quality attribute specific architectural pattern demand karti hai. Performance ke liye caching, Security ke liye layered defense, aur Scalability ke liye microservices. Requirements engineer ko in patterns ki basic samajh honi chahiye.',
          english:
            'Each quality attribute demands specific architectural patterns. Performance requires caching, security demands layered defense, and scalability needs microservices. Requirements engineers should understand these basic patterns.',
        },
        {
          title: 'Documenting Architectural Constraints',
          romanUrdu:
            'Jo requirements architecture ko constrain karti hain, unhe alag se document karna chahiye taake designers aur developers dono ko pata ho ke kin boundaries ke andar design karna hai.',
          english:
            'Requirements that constrain architecture should be documented separately so both designers and developers understand the boundaries within which they must design.',
        },
      ],
    },
    {
      id: 'requirement-elicitation',
      title: '2. Requirement Elicitation',
      sections: [
        {
          title: 'What is Elicitation?',
          romanUrdu:
            'Elicitation wo process hai jisme stakeholders se unki zaroorat, expectations, aur constraints nikal kar samne laye jate hain. Ye sirf "sawal poochna" nahi hai—ye un cheezon ko discover karna hai jo stakeholders khud clearly express nahi kar pate.',
          english:
            'Elicitation is the process of drawing out stakeholder needs, expectations, and constraints. It is not merely asking questions—it involves discovering what stakeholders cannot clearly articulate themselves.',
        },
        {
          title: 'The Elicitation Process',
          romanUrdu:
            'Elicitation ke steps: (1) Stakeholders identify karo, (2) Unke goals samjho, (3) Techniques apply karo (interviews, workshops), (4) Raw data collect karo, (5) Analyze karke structured requirements banao.',
          english:
            'Elicitation steps: (1) Identify stakeholders, (2) Understand their goals, (3) Apply techniques (interviews, workshops), (4) Collect raw data, (5) Analyze and produce structured requirements.',
        },
        {
          title: 'Challenges in Elicitation',
          romanUrdu:
            'Common challenges: stakeholders ko apni needs pata nahi hoti, woh future imagine nahi kar pate, political agendas hoti hain, aur language barriers. Requirements engineer ko patience aur active listening chahiye.',
          english:
            'Common challenges include stakeholders unaware of their own needs, inability to envision the future, political agendas, and language barriers. Requirements engineers need patience and active listening skills.',
        },
        {
          title: 'Elicitation vs. Collection',
          romanUrdu:
            'Collection matlab existing documents ya data lena (jaise purani manuals). Elicitation matlab nayi information ko actively nikalna. Dono alag hain lekin aksar saath use hote hain.',
          english:
            'Collection means gathering existing documents or data (such as legacy manuals). Elicitation means actively extracting new information. Both differ but are often used together.',
        },
        {
          title: 'Preparing for Elicitation Sessions',
          romanUrdu:
            'Session se pehle agenda banao, stakeholders ko inform karo, relevant domain research karo, aur recording/note-taking ka plan banao. Tayyari se session productive hoti hai aur stakeholder trust banta hai.',
          english:
            'Before sessions, prepare an agenda, inform stakeholders, conduct relevant domain research, and plan recording/note-taking. Preparation makes sessions productive and builds stakeholder trust.',
        },
      ],
    },
  ],
}
