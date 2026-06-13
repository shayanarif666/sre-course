export const week09 = {
  id: 'week-09',
  label: 'Week 09',
  summary: 'Specification Sources & Techniques, Validation & Techniques',
  topics: [
    {
      id: 'specification-sources',
      title: '1. Specification Sources and Techniques',
      sections: [
        {
          title: 'Sources of Specification Content',
          romanUrdu:
            'Specification content elicitation ke baad milta hai lekin sources alag alag hain: stakeholder interviews ka output, business process models, regulatory documents, existing system documentation, aur market standards (ISO, IEEE).',
          english:
            'Specification content comes after elicitation but draws from diverse sources: stakeholder interview outputs, business process models, regulatory documents, existing system documentation, and market standards (ISO, IEEE).',
        },
        {
          title: 'Natural Language vs. Structured Notations',
          romanUrdu:
            'Natural language (simple English/Urdu) sab ko samajh aati hai lekin ambiguity ka risk hai. Structured notations jaise UML, BPMN, ya formal logic zyada precise hain lekin learning curve zyada hai. Project ke hisab se mix use hota hai.',
          english:
            'Natural language is universally understood but risks ambiguity. Structured notations like UML, BPMN, or formal logic are more precise but have a steeper learning curve. Projects typically use a mix based on context.',
        },
        {
          title: 'Model-Based Specification',
          romanUrdu:
            'Models jaise data flow diagrams, state machines, aur entity-relationship diagrams requirements ko visually express karte hain. Model-based specification se gaps jaldi nazar aate hain aur team alignment behtar hoti hai.',
          english:
            'Models such as data flow diagrams, state machines, and entity-relationship diagrams visually express requirements. Model-based specification reveals gaps quickly and improves team alignment.',
        },
        {
          title: 'Scenario-Based Specification',
          romanUrdu:
            'Scenarios real-world situations describe karte hain: "Agar user payment fail ho jaye to kya hoga?" Use case scenarios, user journey maps, aur exception flows is category mein aate hain.',
          english:
            'Scenarios describe real-world situations: "What happens if a user\'s payment fails?" Use case scenarios, user journey maps, and exception flows fall in this category.',
        },
        {
          title: 'Reusing Specification Patterns',
          romanUrdu:
            'Domain-specific templates aur requirement patterns (jaise security checklist, accessibility standards) reuse karke time bachaya ja sakta hai. Patterns proven solutions hain jo har project mein scratch se nahi likhne padte.',
          english:
            'Domain-specific templates and requirement patterns (such as security checklists, accessibility standards) save time when reused. Patterns are proven solutions that need not be written from scratch for every project.',
        },
      ],
    },
    {
      id: 'validation-techniques',
      title: '2. Requirements Validation and Techniques',
      sections: [
        {
          title: 'What is Requirements Validation?',
          romanUrdu:
            'Validation ye check karta hai ke jo requirements likhi gayi hain wo sahi hain—yaani sahi problem ko address karti hain, stakeholders ki needs match karti hain, aur implement karne layak hain. Verification "sahi likhi hain" check karta hai; Validation "sahi cheez likhi hai" check karta hai.',
          english:
            'Validation checks whether documented requirements are correct—addressing the right problem, matching stakeholder needs, and being implementable. Verification checks "built correctly"; Validation checks "built the right thing."',
        },
        {
          title: 'Reviews and Inspections',
          romanUrdu:
            'Formal reviews mein team SRS line-by-line check karti hai. Inspections structured hain jisme moderator, author, aur reviewers roles define hote hain. Defects log kiye jate hain aur fix karke re-review hoti hai.',
          english:
            'In formal reviews, teams check the SRS line-by-line. Inspections are structured with defined roles for moderator, author, and reviewers. Defects are logged, fixed, and re-reviewed.',
        },
        {
          title: 'Prototyping for Validation',
          romanUrdu:
            'Stakeholders ko prototype dikha kar poocha jata hai: "Kya yeh wahi hai jo aap chahte hain?" Paper prototypes se le kar interactive mockups tak—sab validation ke liye use hote hain.',
          english:
            'Stakeholders are shown prototypes and asked: "Is this what you want?" From paper prototypes to interactive mockups—all serve validation purposes.',
        },
        {
          title: 'Test Case Generation',
          romanUrdu:
            'Agar requirement se test case nahi bana, to wo requirement incomplete ya ambiguous hai. Early test case writing se validation hoti hai ke har requirement verifiable hai.',
          english:
            'If a test case cannot be derived from a requirement, that requirement is incomplete or ambiguous. Early test case writing validates that every requirement is verifiable.',
        },
        {
          title: 'Acceptance Criteria Validation',
          romanUrdu:
            'Har requirement ke sath acceptance criteria define karo taake delivery par clear ho ke "done" ka matlab kya hai. User Acceptance Testing (UAT) in criteria par based hoti hai.',
          english:
            'Define acceptance criteria with each requirement so delivery clearly defines "done." User Acceptance Testing (UAT) is based on these criteria.',
        },
        {
          title: 'Validation Checklists',
          romanUrdu:
            'Standard checklists use karo: kya har stakeholder review kiya? Kya traceability complete hai? Kya conflicts resolve hue? Kya feasibility confirm hui? Checklists kuch miss na hone deti hain.',
          english:
            'Use standard checklists: Has every stakeholder reviewed? Is traceability complete? Are conflicts resolved? Is feasibility confirmed? Checklists prevent oversights.',
        },
      ],
    },
  ],
}
