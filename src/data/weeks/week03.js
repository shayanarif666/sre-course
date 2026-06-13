export const week03 = {
  id: 'week-03',
  label: 'Week 03',
  summary: 'Systems Engineering Context, Evolution, Traceability & Prioritization',
  topics: [
    {
      id: 'systems-engineering',
      title: '1. Software Requirements in the Context of Systems Engineering',
      sections: [
        {
          title: 'Introduction to Systems Engineering',
          romanUrdu:
            'Systems Engineering aik aisi broad field hai jo poore system ke design, integration, aur management par focus karti hai. Software Engineering darasall Systems Engineering ka aik hissa (sub-set) hai; systems engineering poore project (jis mein hardware, software, aur legal aspects sab shamil hain) ko control karti hai.',
          english:
            'Systems Engineering is an interdisciplinary field focused on how to design, integrate, and manage complex systems over their life cycles. Software Engineering is a subset of systems engineering; while software focuses on code-driven solutions, systems engineering encompasses the entire product ecosystem, including hardware and infrastructure.',
        },
        {
          title: 'System of Systems (SoS)',
          romanUrdu:
            'Jab bohot se azaad aur bari capability wale alag alag systems mil kar aik bohot bara aur complex system banate hain, to use System of Systems (SoS) kehte hain. Maslan, aik modern airport ka system jis mein air traffic control, baggage handling, aur ticketing systems sab aapas mein juday hote hain.',
          english:
            'A System of Systems (SoS) is a collection of task-oriented or dedicated systems that pool their resources and capabilities together to create a new, more complex meta-system. An example is a smart city grid or an airport ecosystem combining independent ticketing, security, and air traffic control systems.',
        },
        {
          title: 'Hardware, Software, and Human Components',
          romanUrdu:
            'Kisi bhi bare system ke teen ahem pillars hote hain: Hardware (physical machinery/servers), Software (programs jo hardware ko chalate hain), aur Human Components (end-users aur operators jo system ko chalate hain). RE mein in teeno ke darmiyan interfaces ko define karna zaroori hota hai.',
          english:
            'Any complete system relies on three primary pillars: Hardware (physical infrastructure/devices), Software (logic and programs guiding the hardware), and Human Components (the operators and end-users). Defining the boundaries and interfaces between these three components is a core task in systems engineering.',
        },
        {
          title: 'Subsystem Requirements Allocation',
          romanUrdu:
            'Jab high-level system requirements mil jati hain, to unhe tor kar alag alag components mein divide kiya jata hai. Is allocation process mein tay kiya jata hai ke requirement ka kaunsa hissa hardware handle karega, kaunsa software code karega, aur kaunsa human operational procedure se hal hoga.',
          english:
            'Subsystem Requirements Allocation is the process of decomposing top-level system requirements and assigning them to specific subsystems, whether they be hardware modules, software applications, or manual operational workflows.',
        },
      ],
    },
    {
      id: 'requirement-evolution',
      title: '2. Requirement Evolution',
      sections: [
        {
          title: 'The Dynamic Nature of Requirements',
          romanUrdu:
            'Requirements kabhi bhi static (ek jagah ruki hui) nahi hotin. Jaise jaise project agay barhta hai, client ka business environment badalta hai aur unki samajh behtar hoti hai, jiski wajah se requirements lagatar badalti aur evolve hoti hain.',
          english:
            'Requirements are inherently dynamic and rarely remain static throughout a project\'s lifecycle. As business environments shift, market competition introduces new trends, and stakeholders better understand their needs, requirements continuously evolve.',
        },
        {
          title: 'Types of Evolving Requirements',
          romanUrdu:
            'Evolving requirements ki teen ahem types hain: Mutable (jo business badalne se khud badal jati hain), Emergent (jo system design ke dauran khud b khud samnay aati hain), aur Consequential (jo kisi naye feature ko lagane ke asar ke taur par paida hoti hain).',
          english:
            'Evolving requirements are categorized into three main types: Mutable requirements (change due to shifts in the external business environment), Emergent requirements (surface as stakeholders develop a deeper understanding of system design), and Consequential requirements (arise as a direct consequence of implementing another system feature).',
        },
        {
          title: 'Requirements Change Management Process',
          romanUrdu:
            'Baar baar badalne wali requirements ko control karne ke liye aik formal process hota hai. Jab bhi koi change request aati hai, to pehle us ka impact aur cost analyze kiya jata hai, phir Change Control Board (CCB) use approve ya reject karti hai taake project out of control na ho.',
          english:
            'To handle continuous modifications, a formal Change Management Process is established. When a change request is submitted, its impact on cost, timeline, and architecture is evaluated, and it must be formally approved or rejected by a Change Control Board (CCB) to prevent scope creep.',
        },
      ],
    },
    {
      id: 'requirement-traceability',
      title: '3. Requirement Traceability',
      sections: [
        {
          title: 'Definition of Traceability',
          romanUrdu:
            'Traceability ka matlab hai kisi requirement ke poore safar (lifecycle) ko track karne ki salahiyat. Yeh dekhna ke yeh requirement kahan se aayi, design mein kahan use hui, code mein kahan likhi gayi, aur kis test case se verify hui.',
          english:
            'Requirement Traceability refers to the ability to describe and follow the life of a requirement in both a forward and backward direction, tracking its origin, development, and ultimate verification.',
        },
        {
          title: 'Types of Traceability',
          romanUrdu:
            'Yeh do tarah ki hoti hai: Forward Traceability (requirement se agay ki taraf jana—design, code, aur test cases tak) aur Backward Traceability (kisi code block ya test case se wapas peeche ki taraf jana yeh dekhne ke liye ke iska asli source kya tha).',
          english:
            'Traceability is divided into two dimensions: Forward Traceability (tracking a requirement forward into design modules, source code, and test cases) and Backward Traceability (tracing a specific test case or line of code backward to identify its original sourcing requirement).',
        },
        {
          title: 'Requirements Traceability Matrix (RTM)',
          romanUrdu:
            'RTM aik ahem document ya table hota hai jo requirements ko design artifacts, code modules, aur test cases ke sath map karta hai. Yeh is baat ki guarantee hota hai ke har requirement test ho chuki hai aur koi fazool code (gold-plating) nahi kiya gaya.',
          english:
            'A Requirements Traceability Matrix (RTM) is a high-level tracking sheet or table that cross-references requirements with design components, source code modules, and automated test cases. It ensures complete test coverage and verifies that no undocumented features have been built.',
        },
      ],
    },
    {
      id: 'requirement-prioritization',
      title: '4. Requirement Prioritization',
      sections: [
        {
          title: 'Need for Prioritization',
          romanUrdu:
            'Kyunke har project mein time, budget, aur resources limited hote hain, is liye sab kuch aik sath nahi banaya ja sakta. Prioritization ke zariye hum un features ko select karte hain jo business ko sab se pehle aur sab se zyada faida pohnchayein.',
          english:
            'Software projects are bounded by constraints of time, budget, and human capital. Prioritization is necessary to determine which features deliver the highest business value early on, allowing teams to deliver minimum viable products (MVPs) efficiently.',
        },
        {
          title: 'Prioritization Factors',
          romanUrdu:
            'Prioritize karte waqt mukhtalif factors ko dekha jata hai: Value (business ko kitna faida hoga), Cost (banane mein kitna kharcha aayega), Risk (na banane se kya nuksan ho sakta hai), aur Technical Difficulty (code karne mein kitna time lagega).',
          english:
            'Multiple dimensions influence prioritization metrics: Value (the financial or operational benefit to stakeholders), Cost (the developmental budget needed), Risk (the architectural or regulatory implications of delaying implementation), and Technical Feasibility (the complexity of coding the feature).',
        },
        {
          title: 'Prioritization Techniques & Models',
          romanUrdu:
            'Requirements ko arrange karne ke liye mukhtalif models use hote hain:',
          english:
            'Several analytical models are deployed to balance stakeholder priorities:',
          subsections: [
            {
              title: 'MoSCoW Method',
              romanUrdu:
                'Requirements ko char categories mein baanta jata hai: Must have (lazmi), Should have (ahem par lazmi nahi), Could have (mil jaye to behtar), aur Won\'t have (is dafa nahi banega).',
              english:
                'Categorizes items into Must have (critical for release), Should have (high priority but not vital), Could have (nice to have adjustments), and Won\'t have (deferred for future phases).',
            },
            {
              title: 'Kano Model',
              romanUrdu:
                'Requirements ko user satisfaction ke mutabiq categorise karta hai: Basic needs (jo lazmi hain), Performance needs (jo system ko tez banati hain), aur Excitement needs (jo user ko surprise kartin hain).',
              english:
                'Maps attributes based on user perception into threshold/basic needs, linear/performance characteristics, and excitement generators that surprise consumers.',
            },
            {
              title: 'Value vs. Effort Matrix',
              romanUrdu:
                'Aik graph hota hai jahan dekha jata hai ke kis feature mein Effort (mehnat) kam hai aur Value (faida) zyada hai, aur unhe sab se pehle pick kiya jata hai.',
              english:
                'A quadrant chart evaluating tasks based on user value against developmental overhead, identifying "quick wins" (high value, low effort) to streamline immediate development sprint pipelines.',
            },
          ],
        },
      ],
    },
  ],
}
