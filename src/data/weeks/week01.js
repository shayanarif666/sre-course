export const week01 = {
  id: 'week-01',
  label: 'Week 01',
  summary: 'Introduction to RE, Software Requirements & Classification',
  topics: [
    {
      id: 'intro-re',
      title: '1. Introduction to Requirements Engineering (RE)',
      sections: [
        {
          title: 'Definition and Scope',
          romanUrdu:
            'Requirements Engineering (RE) software engineering ka aik ahem marhala (phase) hai jahan system ki banaye janay wali khoobiyan, constraints, aur maqsad ko wazay taur par daryaft, analyze, aur document kiya jata hai. Iska scope sirf shuruat tak mehdood nahi hota, balke ye poore Software Development Life Cycle (SDLC) mein chalta hai taake software bilkul client ki zaroorat ke mutabiq banay.',
          english:
            'Requirements Engineering (RE) is a systematic process of discovering, analyzing, documenting, and maintaining the requirements for a software system. Its scope spans across the entire Software Development Life Cycle (SDLC) to ensure that the final software aligns perfectly with the client\'s expectations and business goals.',
        },
        {
          title: 'The Importance of RE',
          romanUrdu:
            'Aksar software projects is liye fail ho jate hain kyunke unki requirements sahi tarah samajhi nahi jatin. RE ki wajah se development cost kam hoti hai, redo (dobara kaam karna) kam hota hai, aur project schedule ke mutabiq deliver hota hai. Agar foundation (bunyaad) mazboot hogi, to software bhi stable banega.',
          english:
            'A large percentage of software project failures are tied to poor requirements. RE minimizes development costs, reduces the need for expensive rework, and ensures projects are delivered on time. A strong requirements foundation guarantees a stable and high-quality software product.',
        },
        {
          title: 'RE Process Overview',
          romanUrdu:
            'RE ka aik makhsoos cycle hota hai: Elicitation (requirements jama karna), Analysis (unko samajhna aur conflicts hal karna), Specification (unhe formal document ya SRS mein likhna), aur Validation (check karna ke jo likha hai wo sahi hai ya nahi).',
          english:
            'The RE process consists of a structured cycle: Elicitation (gathering needs), Analysis (understanding and resolving conflicts), Specification (documenting requirements formally in an SRS), and Validation (verifying that the documented requirements are correct).',
        },
        {
          title: 'Role of a Requirements Engineer',
          romanUrdu:
            'Aik Requirements Engineer technical team (developers) aur non-technical team (clients/users) ke darmiyan aik bridge (pula) ka kaam karta hai. Iska kaam business ki zaroorat ko technical language mein convert karna hota hai taake developer samajh sakein.',
          english:
            'A Requirements Engineer acts as a bridge between non-technical stakeholders (clients/users) and the technical team (developers). Their primary role is to translate high-level business needs into detailed technical specifications that developers can execute.',
        },
      ],
    },
    {
      id: 'software-req-fundamentals',
      title: '2. Software Requirements Fundamentals',
      sections: [
        {
          title: 'What is a Requirement?',
          romanUrdu:
            'Requirement kisi bhi system ki wo capability, condition, ya feature hota hai jo user ki kisi real-world problem ko hal karne ke liye zaroor majood hona chahiye. Ye aik high-level statement bhi ho sakti hai aur aik detailed mathematical formula bhi.',
          english:
            'A requirement is a capability, condition, or characteristic that a system must possess to solve a real-world problem or satisfy a contract, standard, or specification. It can range from a high-level abstract statement to a detailed mathematical description.',
        },
        {
          title: 'The Problem Space vs. The Solution Space',
          romanUrdu:
            'RE ka focus hamesha Problem Space par hota hai—yaani "System ne kya karna hai?" (What the system should do). Jabke Solution Space ka taluq design aur coding se hota hai—yaani "System kaise kaam karega?" (How it will do it). RE mein hum \'What\' par dhyan dete hain, \'How\' par nahi.',
          english:
            'RE focuses strictly on the Problem Space—understanding "What" the system needs to do. Conversely, the Solution Space deals with architecture, design, and coding—addressing "How" the system will implement it. RE prioritizes the \'What\' over the \'How\'.',
        },
        {
          title: 'Stakeholders Identification',
          romanUrdu:
            'Stakeholder har us shakhs, group, ya organization ko kehte hain jo is software se directly ya indirectly mutasir hota hai. Is mein end-users, clients, system architects, developers, aur yahan tak ke regulatory authorities bhi shamil hoti hain.',
          english:
            'A stakeholder is any individual, group, or organization who has a direct or indirect interest in the system. This includes end-users, business clients, system architects, developers, and even regulatory bodies.',
        },
      ],
    },
    {
      id: 'classification-req',
      title: '3. Classification of Requirements',
      sections: [
        {
          title: 'Functional Requirements (FRs)',
          romanUrdu:
            'Functional Requirements un services aur functions ko define karti hain jo system ko har haal mein perform karni hain. Maslan, "User account create kar sake," "System payment process kare," ya "Admin report generate kar sake." Ye system ka direct action dikhati hain.',
          english:
            'Functional Requirements define the specific behaviors, services, and functions that the system must execute. Examples include "The user must be able to create an account," "The system shall process online payments," or "The admin can generate monthly reports."',
        },
        {
          title: 'Non-Functional Requirements (NFRs) / Quality Attributes',
          romanUrdu:
            'NFRs ye define karti hain ke system kaam kitni achhi tarah karega. Ye system ki quality, constraints, aur performance ko zahir karti hain, na ke direct kisi feature ko. Niche iski ahem sub-types hain:',
          english:
            'Non-Functional Requirements specify how well the system performs its functions. They define quality attributes, constraints, and system characteristics rather than specific behaviors. Key sub-types include:',
          subsections: [
            {
              title: 'Usability',
              romanUrdu:
                'System ka interface kitna easy aur user-friendly hai taake naye users asani se samajh sakein.',
              english:
                'The ease of use and learnability of the system\'s user interface for its target audience.',
            },
            {
              title: 'Reliability',
              romanUrdu:
                'System bina kisi crash ya failure ke kitni dair tak musalsal chal sakta hai (uptime).',
              english:
                'The ability of the system to perform its intended functions without failure over a specified period.',
            },
            {
              title: 'Performance',
              romanUrdu:
                'System ka response time kya hai aur wo kitne load par kitna fast kaam karta hai.',
              english:
                'The system\'s responsiveness, speed, and throughput under specific workload conditions.',
            },
            {
              title: 'Security',
              romanUrdu:
                'System data ko unauthorized access aur cyber attacks se kitna mehfooz rakhta hai.',
              english:
                'The protection of system data and resources against unauthorized access, breaches, and malicious attacks.',
            },
            {
              title: 'Maintainability',
              romanUrdu:
                'Codebase kitna clean hai ke future mein bugs fix karna ya naye features add karna asan ho.',
              english:
                'The ease with which a software system can be modified, bugs fixed, or new features integrated.',
            },
          ],
        },
        {
          title: 'Domain Requirements',
          romanUrdu:
            'Ye wo requirements hoti hain jo kisi makhsoos industry ya domain ke rules aur regulations ki wajah se aati hain. Maslan, aik banking software ko state bank ke interest rate aur security laws ko follow karna lazmi hoga.',
          english:
            'Domain requirements are derived from the specific operating domain of the application. For instance, a banking application must strictly comply with national banking regulations and financial compliance laws.',
        },
        {
          title: 'Business Requirements',
          romanUrdu:
            'High-level goals jo koi company ya organization is software ko banwa kar hasil karna chahti hai. Maslan, "Company apni sales ko 20% barhana chahti hai."',
          english:
            'High-level statements of goals, objectives, and needs of the organization commissioning the project. For example, "To increase online sales conversions by 20%."',
        },
        {
          title: 'User Requirements',
          romanUrdu:
            'End-user ki bhasha (language) mein likhi gayi statements jo unki aam zarooriyat ko bayan karti hain, is mein technical jargon nahi hota.',
          english:
            'Statements in natural language describing what services the system is expected to provide from the end-user\'s perspective, free from technical jargon.',
        },
        {
          title: 'System Requirements',
          romanUrdu:
            'Aik detailed document jo software ke functions, operational constraints, aur technical specs ko mukammal taur par define karta hai taake developers code likh sakein.',
          english:
            'A detailed blueprint that sets out the system\'s functional and non-functional services in precise technical detail, serving as a contract for developers.',
        },
      ],
    },
    {
      id: 're-challenges',
      title: '4. Requirements Engineering Challenges',
      sections: [
        {
          title: 'Communication Gaps',
          romanUrdu:
            'Sab se bada masla tab ata hai jab client apni baat sahi tarah samjha nahi pata aur developer us baat ka koi aur matlab nikal leta hai. Language aur technical knowledge ka farq is gap ko barhata hai.',
          english:
            'Misunderstandings frequently arise because clients lack technical expertise and developers lack domain knowledge, leading to a gap between what is requested and what is understood.',
        },
        {
          title: 'Ambiguity',
          romanUrdu:
            'Jab requirements wazay (clear) na hon aur unke aik se zyada matlab nikalte hon. Agar requirement mein likha ho "System fast hona chahiye," to ye ambiguous hai kyunke "fast" ki koi exact value nahi di gayi.',
          english:
            'Ambiguity occurs when a requirement can be interpreted in multiple ways. Stating "The system should be fast" is ambiguous because it lacks a measurable metric to define what "fast" means.',
        },
        {
          title: 'Changing Requirements (Volatility)',
          romanUrdu:
            'Market trends, business goals, ya technology ke badalne se clients baar baar requirements change karte hain. Is tabdeeli ko manage karna aur scope creep se bachna aik bohot bada challenge hai.',
          english:
            'Requirements change over time due to evolving market trends, shifting business goals, or technological advancements. Managing this volatility without derailing the project timeline is a major challenge.',
        },
      ],
    },
  ],
}
