export const week11 = {
  id: 'week-11',
  label: 'Week 11',
  summary: 'RE Management Problems & Acquisition Organization Management',
  topics: [
    {
      id: 're-management-problems',
      title: '1. Requirements Management Problems',
      sections: [
        {
          title: 'Scope Creep',
          romanUrdu:
            'Scope creep tab hota hai jab bina formal approval ke naye features add hote jate hain. Is se timeline aur budget dono exceed hote hain. Solution: strict change control aur clear scope boundaries.',
          english:
            'Scope creep occurs when new features are added without formal approval. Both timeline and budget exceed limits. Solution: strict change control and clear scope boundaries.',
        },
        {
          title: 'Gold Plating',
          romanUrdu:
            'Gold plating tab hoti hai jab developers ya designers apni marzi se extra features add kar dete hain jo kisi requirement mein nahi hain. Is se cost barhti hai aur focus khota hai. Traceability se is se bacha ja sakta hai.',
          english:
            'Gold plating occurs when developers or designers add extra features not in any requirement. This increases cost and loses focus. Traceability prevents this problem.',
        },
        {
          title: 'Requirements Volatility Without Control',
          romanUrdu:
            'Requirements change hona normal hai lekin bina process ke change hona destructive hai. Jab har stakeholder directly developer ko change bata de, to chaos hota hai. Formal change control zaroori hai.',
          english:
            'Requirements changing is normal but uncontrolled change is destructive. When every stakeholder tells developers directly, chaos ensues. Formal change control is essential.',
        },
        {
          title: 'Poor Traceability',
          romanUrdu:
            'Jab traceability na ho, to pata nahi chalta ke kaunsi requirement implement hui aur kaunsi miss. Testing incomplete rehti hai aur regression bugs barhte hain.',
          english:
            'Without traceability, it is unclear which requirements are implemented and which are missed. Testing remains incomplete and regression bugs increase.',
        },
        {
          title: 'Stakeholder Conflicts',
          romanUrdu:
            'Mukhtalif stakeholders ki conflicting priorities se requirements contradict ho sakti hain. Bina facilitated negotiation ke team confused rehti hai aur wrong decisions hote hain.',
          english:
            'Conflicting stakeholder priorities can produce contradictory requirements. Without facilitated negotiation, teams remain confused and make wrong decisions.',
        },
        {
          title: 'Tool and Process Mismatch',
          romanUrdu:
            'Galat tools ya overly complex processes team ko slow kar dete hain. Chhote projects mein enterprise tools overkill hain; bade projects mein spreadsheets insufficient hain.',
          english:
            'Wrong tools or overly complex processes slow teams down. Enterprise tools are overkill for small projects; spreadsheets are insufficient for large projects.',
        },
      ],
    },
    {
      id: 'acquisition-organization',
      title: '2. Managing Requirements in an Acquisition Organization',
      sections: [
        {
          title: 'What is an Acquisition Organization?',
          romanUrdu:
            'Acquisition organization wo entity hai jo software khud nahi banati balke supplier/vendor se khareedti ya develop karwati hai. Government departments, large enterprises, aur outsourcing companies is category mein aati hain.',
          english:
            'An acquisition organization does not build software itself but procures or commissions it from suppliers/vendors. Government departments, large enterprises, and outsourcing companies fall in this category.',
        },
        {
          title: 'The Customer-Supplier Relationship',
          romanUrdu:
            'Acquisition mein clear customer-supplier boundary hoti hai. Customer requirements define karta hai, supplier implement karta hai. Contract, SLA, aur acceptance criteria is relationship ko govern karte hain.',
          english:
            'Acquisition involves a clear customer-supplier boundary. The customer defines requirements; the supplier implements them. Contracts, SLAs, and acceptance criteria govern this relationship.',
        },
        {
          title: 'Contractual Requirements',
          romanUrdu:
            'Acquisition mein requirements legally binding hoti hain. Contract mein functional requirements, NFRs, delivery milestones, aur penalty clauses shamil hote hain. Har word carefully likha jata hai.',
          english:
            'In acquisition, requirements are legally binding. Contracts include functional requirements, NFRs, delivery milestones, and penalty clauses. Every word is carefully crafted.',
        },
        {
          title: 'Request for Proposal (RFP) Process',
          romanUrdu:
            'Customer RFP publish karta hai jisme requirements, evaluation criteria, aur timeline hoti hai. Suppliers apni proposals submit karte hain. RE ka kaam RFP mein clear, unambiguous requirements likhna hai.',
          english:
            'The customer publishes an RFP containing requirements, evaluation criteria, and timeline. Suppliers submit proposals. RE work involves writing clear, unambiguous requirements in the RFP.',
        },
        {
          title: 'Acceptance and Verification in Acquisition',
          romanUrdu:
            'Delivery par customer supplier ke kaam ko acceptance tests se verify karta hai. Jo requirements contract mein thi unke against check hota hai. Failed acceptance se payment withhold ya penalty ho sakti hai.',
          english:
            'Upon delivery, the customer verifies supplier work through acceptance tests. Checks are made against contracted requirements. Failed acceptance may withhold payment or trigger penalties.',
        },
        {
          title: 'Managing Changes in Acquisition Contracts',
          romanUrdu:
            'Contract ke baad changes expensive hain. Change Request (CR) process formal hota hai jisme additional cost aur time negotiate hota hai. Acquisition mein initial requirements accuracy bohot critical hai.',
          english:
            'Post-contract changes are expensive. The Change Request (CR) process is formal, negotiating additional cost and time. Initial requirements accuracy is critically important in acquisition.',
        },
      ],
    },
  ],
}
