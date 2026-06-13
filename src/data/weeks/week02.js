export const week02 = {
  id: 'week-02',
  label: 'Week 02',
  summary: 'Requirements Process, Levels/Layers & Quality Analysis',
  topics: [
    {
      id: 'requirements-process',
      title: '1. The Requirements Process',
      sections: [
        {
          title: 'The Process Framework',
          romanUrdu:
            'Requirements process aik structured framework hai jo raw user ideas ko aik formal technical specification mein tabdeel karta hai. Is mein requirements ko daryaft karna (elicitation), analyze karna, design specifications mein convert karna, aur verify karna shamil hai taake developmental errors se bacha ja sake.',
          english:
            'The requirements process framework is a structured lifecycle that transforms abstract user ideas into formal, technical specifications. It encompasses elicitation, analysis, specification, and verification to systematically mitigate development errors and align system behavior with user intent.',
        },
        {
          title: 'Process Inputs and Outputs',
          romanUrdu:
            'Is process ke Inputs mein stakeholders ki domain knowledge, purane systems ka data, aur business goals shamil hote hain. Jabke iska main Output aik signed-off SRS (Software Requirements Specification) document, use cases, aur validation checklists hoti hain.',
          english:
            'The Inputs to this process include stakeholder domain knowledge, legacy system data, and high-level business goals. The primary Outputs are a formalized Software Requirements Specification (SRS) document, validated use cases, and acceptance criteria checklists.',
        },
        {
          title: 'Process Variability',
          romanUrdu:
            'Requirements process har project ke liye aik jaisa nahi hota. Waterfall model mein ye process shuruat mein bohot rigid aur detailed hota hai, jabke Agile methodology mein ye iterative hota hai jahan har sprint ke sath requirements evolve aur update hoti rehti hain.',
          english:
            'The requirements process is highly variable depending on the methodology. In a Waterfall model, the process is front-loaded, rigid, and deeply detailed, whereas in Agile frameworks, it is highly iterative, allowing requirements to evolve continuously with each sprint cycle.',
        },
        {
          title: 'Requirements Support Activities',
          romanUrdu:
            'Ye wo parallel activities hain jo requirements ko background mein support karti hain, jaise configuration management (changes ko track karna), traceability maps banana, aur quality assurance processes ko track karna taake scope creep na ho.',
          english:
            'These are parallel, continuous activities that sustain the core process, such as configuration management (tracking changes), creating traceability matrices, and quality control checks to prevent uncontrolled scope creep.',
        },
      ],
    },
    {
      id: 'levels-layers',
      title: '2. Levels and Layers of Requirements',
      sections: [
        {
          title: 'Business Requirements (High Level)',
          romanUrdu:
            'Ye requirements hierarchy ka sab se oopri level hota hai jo organization ke vision, business objectives, aur software banane ki asli wajah (ROI - Return on Investment) ko bayan karta hai. Is mein koi technical implementation details nahi hotin.',
          english:
            'Positioned at the highest tier of the hierarchy, business requirements describe the organization\'s overarching vision, strategic objectives, and the economic rationale (ROI) for building the system, entirely independent of technical execution.',
        },
        {
          title: 'User Requirements (User Level)',
          romanUrdu:
            'Ye layer end-user ke point of view se likhi jati hai. Yeh un tasks, goals, aur user journeys ko define karti hai jo users is software ke zariye perform karna chahte hain (jaise Use Cases ya User Stories).',
          english:
            'This layer captures the perspective of the target end-users. It defines the goals, operational tasks, and user journeys that the software must support, typically documented through formal Use Cases or User Stories.',
        },
        {
          title: 'System Requirements (Technical Level)',
          romanUrdu:
            'Yeh sab se detailed aur technical layer hoti hai jo developers ke liye banti hai. Isko mazeed do hisson mein divide kiya jata hai: Functional Requirements (system kya karega) aur Non-Functional Requirements (system par kya constraints hain).',
          english:
            'This is the highly granular, technical layer targeted directly at engineers. It breaks down into Functional Requirements (what behaviors and operations the system must execute) and Non-Functional Requirements (the constraints and quality properties governing those behaviors).',
        },
        {
          title: 'The Requirements Hierarchy / Traceability Link',
          romanUrdu:
            'Iska matlab yeh hai ke har system requirement ka peeche kisi user requirement se aur har user requirement ka kisi business goal se link hona lazmi hai. Agar in layers ki mapping sahi hogi, to product sahi direction mein banegi.',
          english:
            'This concepts mandates that every technical system requirement must map back to a user requirement, which in turn maps to a core business goal. Maintaining this structural hierarchy ensures alignment and prevents gold-plating.',
        },
      ],
    },
    {
      id: 'requirement-characteristics',
      title: '3. Requirement Characteristics (Quality Gateways)',
      sections: [
        {
          title: 'Correctness & Completeness',
          romanUrdu:
            'Correctness ka matlab hai ke requirement bilkul sachhi ho aur actual user need ko accurately represent kare. Completeness ka matlab hai ke requirement mein koi adhuri baat na ho, uske saare scenarios, edge-cases, aur details likhi hui hon.',
          english:
            'Correctness ensures that a requirement accurately states a real stakeholder need without factual errors. Completeness dictates that the requirement contains all necessary detail, covering all expected scenarios, constraints, and edge-cases.',
        },
        {
          title: 'Unambiguous (Clarity)',
          romanUrdu:
            'Aik clear requirement ka hamesha sirf aik hi matlab nikalta hai. Agar developers, testers, aur clients sab aik hi line ka alag alag matlab nikal rahe hon, to wo requirement ambiguous hai aur use theek karna zaroori hai.',
          english:
            'An unambiguous requirement possesses exactly one logical interpretation. If a requirement statement can be interpreted differently by developers, testers, and clients, it lacks clarity and must be refined.',
        },
        {
          title: 'Verifiable / Testable',
          romanUrdu:
            'Requirement aisi honi chahiye jise check ya measure kiya ja sake. Agar aap likhenge "System interface suhana hona chahiye," to yeh test nahi ho sakta. Iski jagah measurable standards (e.g., UI compliance checklists) dene hotay hain.',
          english:
            'A requirement must be written such that a deterministic test case can verify its compliance. Vague descriptors like "The UI should be beautiful" are untestable; they must be translated into objective, measurable parameters.',
        },
        {
          title: 'Consistent & Feasible',
          romanUrdu:
            'Consistency ka matlab hai ke do requirements aapas mein larr na rahi hon (e.g., aik jagah likha ho "Red theme" aur doosri jagah "Blue theme"). Feasibility ka matlab hai ke requirement mojooda budget, time, aur technical stack ke andar banana mumkin ho.',
          english:
            'Consistency guarantees that requirements do not contradict one another (e.g., conflicting UI color palettes). Feasibility evaluates whether the requirement can realistically be implemented within the constraints of budget, timeline, and available technical stacks.',
        },
        {
          title: 'Modifiable & Traceable',
          romanUrdu:
            'Requirements ka structure aisa hona chahiye ke future mein kisi aik requirement ko tabdeel karne se poora document kharab na ho (Modifiable), aur har requirement ki aik unique ID honi chahiye taake code aur test cases tak track kiya ja sake (Traceable).',
          english:
            'Requirements must be organized cleanly so that individual changes can be made without cascading errors (Modifiable). Each requirement must possess a unique identifier to trace its lifecycle down to code blocks and test suites (Traceable).',
        },
      ],
    },
    {
      id: 'analyzing-quality-req',
      title: '4. Analyzing Quality Requirements (NFRs)',
      sections: [
        {
          title: 'Quantifying Quality Attributes',
          romanUrdu:
            'Non-functional requirements (jaise performance ya scalability) aksar bohot abstract hoti hain. Unhe analyze karne ke liye hum unhe quantifiable metrics mein badalte hain, maslan: "System standard load par 2 seconds mein response de."',
          english:
            'Non-functional requirements are inherently abstract. Quantifying quality attributes involves converting ambiguous quality expectations into strict numerical, verifiable metrics, such as defining response latency as "under 2 seconds under peak load."',
        },
        {
          title: 'Quality Attribute Scenarios',
          romanUrdu:
            'Quality ko test karne ke liye aik concrete scenario banaya jata hai jis ke 6 components hote hain: Source (kis ne trigger kiya), Stimulus (kya action hua), Artifact (kis component par asar para), Environment (system kis state mein tha), Response (kya reaction aya), aur Response Measure (use kaise napa gaya).',
          english:
            'To evaluate quality attributes objectively, engineers construct rigorous Quality Attribute Scenarios comprising six distinct parts: Source of stimulus, Stimulus, Artifact impacted, Environment state, System response, and Response measure (the metric used to judge success).',
        },
        {
          title: 'Analyzing Conflicts and Trade-offs',
          romanUrdu:
            'Aksar do quality attributes aapas mein takrate hain. Agar aap system ki Security barhayenge (encryption aur multi-step authentication laga kar), to uski Performance par asar par sakta hai. RE ka kaam in trade-offs ko analyze karna aur aik balance point dhoondna hota hai.',
          english:
            'Quality attributes frequently exhibit inverse relationships. For instance, tightening architectural Security via multi-layered encryption can degrade system Performance (latency). The engineer must analyze these conflicts and negotiate an optimal architectural trade-off.',
        },
        {
          title: 'Prioritization of Quality Requirements',
          romanUrdu:
            'Har system ki priority alag hoti hai. Aik banking app ke liye Security aur Accuracy sab se upar hogi, jabke aik streaming app ke liye Low Latency aur Availability pehle aayegi. In qualities ko prioritize karna analysis ka ahem hissa hai.',
          english:
            'System priorities vary wildly based on context. A financial ledger app prioritizes Security and Data Integrity above all, while a video streaming platform prioritizes Low Latency and High Availability. Prioritizing these attributes is vital for guiding design choices.',
        },
      ],
    },
  ],
}
