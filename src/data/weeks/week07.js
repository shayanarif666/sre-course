export const week07 = {
  id: 'week-07',
  label: 'Week 07',
  summary: 'Elicitation Sources & Techniques, Specification & Documentation',
  topics: [
    {
      id: 'elicitation-sources-techniques',
      title: '1. Elicitation Sources and Techniques',
      sections: [
        {
          title: 'Elicitation Sources',
          romanUrdu:
            'Requirements kahan se aati hain: End-users, business documents, existing systems, market research, competitors, regulations, aur domain experts. Har source alag type ki information deta hai aur alag technique demand karta hai.',
          english:
            'Requirements come from end-users, business documents, existing systems, market research, competitors, regulations, and domain experts. Each source provides different information types and requires different techniques.',
        },
        {
          title: 'Interviews',
          romanUrdu:
            'One-on-one ya group interviews sab se common technique hain. Structured interviews mein fixed questions hote hain, jabke unstructured mein open discussion hoti hai. Active listening aur follow-up questions zaroori hain.',
          english:
            'One-on-one or group interviews are the most common technique. Structured interviews use fixed questions, while unstructured interviews allow open discussion. Active listening and follow-up questions are essential.',
        },
        {
          title: 'Workshops and Brainstorming',
          romanUrdu:
            'Jab multiple stakeholders hon, to facilitated workshops use hoti hain. Brainstorming se creative ideas nikalte hain, jabke JAD (Joint Application Development) sessions se fast consensus milta hai.',
          english:
            'When multiple stakeholders are involved, facilitated workshops are used. Brainstorming generates creative ideas, while JAD (Joint Application Development) sessions achieve rapid consensus.',
        },
        {
          title: 'Observation and Ethnography',
          romanUrdu:
            'Kabhi users khud nahi bata pate ke wo kya karte hain. Unhe observe karke (contextual inquiry) actual workflow samajh aati hai. Yeh technique healthcare aur manufacturing domains mein bohot useful hai.',
          english:
            'Sometimes users cannot articulate what they do. Observing them through contextual inquiry reveals actual workflows. This technique is highly useful in healthcare and manufacturing domains.',
        },
        {
          title: 'Prototyping and Storyboarding',
          romanUrdu:
            'Low-fidelity prototypes aur user storyboards stakeholders ko visualize karwate hain ke final product kaisa hoga. Early feedback se galat assumptions jaldi pakre jate hain.',
          english:
            'Low-fidelity prototypes and user storyboards help stakeholders visualize the final product. Early feedback catches wrong assumptions quickly.',
        },
        {
          title: 'Document Analysis and Surveys',
          romanUrdu:
            'Existing manuals, policies, aur business plans analyze karke requirements nikal sakte hain. Surveys zyada users se data collect karne ke liye use hoti hain jab face-to-face possible na ho.',
          english:
            'Existing manuals, policies, and business plans can be analyzed to extract requirements. Surveys collect data from many users when face-to-face interaction is not feasible.',
        },
      ],
    },
    {
      id: 'specification-documentation',
      title: '2. Requirement Specification and Documentation',
      sections: [
        {
          title: 'Purpose of Specification',
          romanUrdu:
            'Specification ka maqsad requirements ko clear, complete, aur unambiguous tareeqe se likhna hai taake developers, testers, aur stakeholders sab aik hi cheez samjhein. Yeh aik formal contract ki tarah kaam karta hai.',
          english:
            'The purpose of specification is writing requirements clearly, completely, and unambiguously so developers, testers, and stakeholders share a common understanding. It serves as a formal contract.',
        },
        {
          title: 'Software Requirements Specification (SRS)',
          romanUrdu:
            'SRS aik standard document hai jo IEEE 830 jaise templates follow karta hai. Is mein introduction, overall description, specific requirements (functional + non-functional), aur appendices shamil hoti hain.',
          english:
            'The SRS is a standard document following templates like IEEE 830. It includes introduction, overall description, specific requirements (functional and non-functional), and appendices.',
        },
        {
          title: 'Use Cases and User Stories',
          romanUrdu:
            'Use Cases actor aur system ke darmiyan interaction describe karte hain (main flow, alternate flows). User Stories Agile mein use hoti hain: "As a [role], I want [feature], so that [benefit]."',
          english:
            'Use Cases describe interactions between actors and the system (main flow, alternate flows). User Stories in Agile follow: "As a [role], I want [feature], so that [benefit]."',
        },
        {
          title: 'Writing Good Requirement Statements',
          romanUrdu:
            'Achhi requirements "shall" ya "must" use karti hain, aik hi cheez describe karti hain, aur measurable hoti hain. Bad example: "System user-friendly ho." Good example: "System 3 clicks mein order complete kare."',
          english:
            'Good requirements use "shall" or "must," describe one thing each, and are measurable. Bad example: "System should be user-friendly." Good example: "System shall complete an order within 3 clicks."',
        },
        {
          title: 'Document Structure and Templates',
          romanUrdu:
            'Consistent structure se readability barhti hai. Unique IDs, priority labels, aur traceability links har requirement ke sath hone chahiye. Templates team ko time bachate hain aur quality standard rakhte hain.',
          english:
            'Consistent structure improves readability. Unique IDs, priority labels, and traceability links should accompany each requirement. Templates save time and maintain quality standards.',
        },
        {
          title: 'Managing Document Versions',
          romanUrdu:
            'Har update par version number badhao, change log maintain karo, aur approved baselines clearly mark karo. Purani versions archive karo taake history available rahe.',
          english:
            'Increment version numbers with each update, maintain a change log, and clearly mark approved baselines. Archive old versions to preserve history.',
        },
      ],
    },
  ],
}
