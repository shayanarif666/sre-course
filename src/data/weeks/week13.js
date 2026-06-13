export const week13 = {
  id: 'week-13',
  label: 'Week 13',
  summary: 'Requirements Engineering for Agile Methods',
  topics: [
    {
      id: 'agile-re-intro',
      title: '1. Introduction to Agile Requirements Engineering',
      sections: [
        {
          title: 'Agile vs. Traditional RE',
          romanUrdu:
            'Traditional (Waterfall) RE mein saari requirements shuru mein fix hoti hain. Agile mein requirements iterative hain—har sprint mein refine hoti hain. Agile RE zyada flexible hai lekin documentation kam detailed hoti hai.',
          english:
            'In traditional (Waterfall) RE, all requirements are fixed upfront. In Agile, requirements are iterative—refined each sprint. Agile RE is more flexible but documentation is less detailed.',
        },
        {
          title: 'The Agile Manifesto and RE',
          romanUrdu:
            'Agile Manifesto kehta hai: "Working software over comprehensive documentation." Is ka matlab documentation zero nahi—balke sirf utni documentation jo zaroori ho. RE Agile mein lightweight aur collaborative hai.',
          english:
            'The Agile Manifesto states: "Working software over comprehensive documentation." This does not mean zero documentation—only what is necessary. RE in Agile is lightweight and collaborative.',
        },
        {
          title: 'Just-in-Time Requirements',
          romanUrdu:
            'Agile mein requirements "just-in-time" likhi jati hain—matlab sirf agle sprint ke liye detail mein. Door ki future requirements high-level rehti hain. Is se waste kam hota hai kyunke requirements change ho sakti hain.',
          english:
            'In Agile, requirements are written "just-in-time"—detailed only for the next sprint. Distant future requirements remain high-level. This reduces waste since requirements may change.',
        },
      ],
    },
    {
      id: 'agile-artifacts',
      title: '2. Agile Requirements Artifacts',
      sections: [
        {
          title: 'User Stories',
          romanUrdu:
            'User Story format: "As a [role], I want [feature], so that [benefit]." Har story chhoti hoti hai (1 sprint mein complete ho sake). Acceptance criteria har story ke sath likhe jate hain.',
          english:
            'User Story format: "As a [role], I want [feature], so that [benefit]." Each story is small (completable in one sprint). Acceptance criteria are written with each story.',
        },
        {
          title: 'Product Backlog',
          romanUrdu:
            'Product Backlog prioritized list hai saari user stories ki. Product Owner is ko manage karta hai. Top items detailed hain, neeche wali items vague. Backlog kabhi "complete" nahi hoti.',
          english:
            'The Product Backlog is a prioritized list of all user stories. The Product Owner manages it. Top items are detailed; lower items are vague. The backlog is never "complete."',
        },
        {
          title: 'Epics and Themes',
          romanUrdu:
            'Bari features jo multiple sprints mein complete hon, unhe Epics kehte hain. Epics ko chhoti user stories mein toda jata hai. Themes high-level business goals hain jo epics ko group karte hain.',
          english:
            'Large features spanning multiple sprints are called Epics. Epics are broken into smaller user stories. Themes are high-level business goals grouping epics.',
        },
        {
          title: 'Definition of Done (DoD)',
          romanUrdu:
            'DoD batata hai ke story "complete" kab maani jayegi: code written, tested, reviewed, documented. Team collectively DoD define karti hai taake quality consistent rahe.',
          english:
            'DoD defines when a story is "complete": code written, tested, reviewed, documented. The team collectively defines DoD to maintain consistent quality.',
        },
      ],
    },
    {
      id: 'agile-techniques',
      title: '3. Agile RE Techniques',
      sections: [
        {
          title: 'Sprint Planning and Refinement',
          romanUrdu:
            'Sprint Planning mein team decide karti hai ke agle sprint mein kaunsi stories pick karni hain. Backlog Refinement (Grooming) mein future stories ko detail mein discuss kiya jata hai taake planning smooth ho.',
          english:
            'In Sprint Planning, the team decides which stories to pick for the next sprint. Backlog Refinement (Grooming) discusses future stories in detail for smooth planning.',
        },
        {
          title: 'Story Mapping',
          romanUrdu:
            'Story Mapping se user journey visually map hoti hai. Horizontal axis user activities hain, vertical axis priority/detail level. Is se MVP identify karna asan hota hai.',
          english:
            'Story Mapping visually maps the user journey. The horizontal axis shows user activities; the vertical axis shows priority/detail level. This makes MVP identification easier.',
        },
        {
          title: 'Behavior-Driven Development (BDD)',
          romanUrdu:
            'BDD mein requirements Gherkin format mein likhi jati hain: Given-When-Then. Example: "Given user is logged in, When they click checkout, Then order summary show ho." Yeh directly test cases ban jate hain.',
          english:
            'In BDD, requirements are written in Gherkin format: Given-When-Then. Example: "Given user is logged in, When they click checkout, Then order summary is shown." These become test cases directly.',
        },
        {
          title: 'Continuous Stakeholder Feedback',
          romanUrdu:
            'Har sprint end par demo hoti hai jahan stakeholders working software dekhte hain aur feedback dete hain. Is iterative feedback loop se requirements continuously improve hoti hain.',
          english:
            'Each sprint ends with a demo where stakeholders see working software and provide feedback. This iterative feedback loop continuously improves requirements.',
        },
      ],
    },
    {
      id: 'agile-challenges',
      title: '4. Agile RE Challenges and Best Practices',
      sections: [
        {
          title: 'Balancing Flexibility and Discipline',
          romanUrdu:
            'Agile mein flexibility ka matlab ye nahi ke koi process na ho. Traceability, change tracking, aur quality gates phir bhi zaroori hain—bas lightweight form mein.',
          english:
            'Agile flexibility does not mean no process. Traceability, change tracking, and quality gates remain essential—in lightweight form.',
        },
        {
          title: 'Documentation in Agile',
          romanUrdu:
            'Agile mein documentation kam hoti hai lekin zero nahi. Living documentation (wiki, tool-based) use hoti hai jo har sprint update hoti hai. Architecture decisions ADRs mein capture hote hain.',
          english:
            'Agile has less documentation but not zero. Living documentation (wiki, tool-based) updates each sprint. Architecture decisions are captured in ADRs.',
        },
        {
          title: 'Scaling Agile RE',
          romanUrdu:
            'Bari organizations mein SAFe (Scaled Agile Framework) use hota hai jisme multiple teams parallel kaam karti hain. Program Increment (PI) Planning se cross-team requirements align hoti hain.',
          english:
            'Large organizations use SAFe (Scaled Agile Framework) where multiple teams work in parallel. Program Increment (PI) Planning aligns cross-team requirements.',
        },
        {
          title: 'Best Practices Summary',
          romanUrdu:
            'Agile RE best practices: chhoti stories likho, acceptance criteria zaroor define karo, har sprint demo karo, backlog regularly refine karo, aur NFRs ko bhi stories mein include karo (performance, security).',
          english:
            'Agile RE best practices: write small stories, always define acceptance criteria, demo every sprint, regularly refine the backlog, and include NFRs in stories (performance, security).',
        },
      ],
    },
  ],
}
