export const week05 = {
  id: 'week-05',
  label: 'Week 05',
  summary: 'Risk Analysis, Impact Analysis & Requirement Management',
  topics: [
    {
      id: 'risk-impact-analysis',
      title: '1. Risk Analysis and Impact Analysis',
      sections: [
        {
          title: 'Understanding Requirements Risk',
          romanUrdu:
            'Requirements risk wo potential problems hain jo galat, incomplete, ya changing requirements ki wajah se project mein aa sakte hain. Agar risk ko pehle identify kar liya jaye, to us ka nuksan kam kiya ja sakta hai.',
          english:
            'Requirements risk encompasses potential problems arising from incorrect, incomplete, or volatile requirements. Early identification enables teams to mitigate damage before it escalates.',
        },
        {
          title: 'Types of Requirements Risks',
          romanUrdu:
            'Common risks mein shamil hain: ambiguous requirements, missing stakeholder input, unrealistic expectations, regulatory non-compliance, aur technology mismatch. Har risk ka alag probability aur impact hota hai.',
          english:
            'Common risks include ambiguous requirements, missing stakeholder input, unrealistic expectations, regulatory non-compliance, and technology mismatch. Each risk carries distinct probability and impact levels.',
        },
        {
          title: 'Risk Assessment Matrix',
          romanUrdu:
            'Risk ko evaluate karne ke liye Probability (kitna chance hai ke ye ho) aur Impact (agar ho gaya to kitna nuksan hoga) ke sath matrix banayi jati hai. High probability + high impact wale risks ko sab se pehle handle karna chahiye.',
          english:
            'Risks are evaluated using a matrix combining Probability (likelihood of occurrence) and Impact (severity if it occurs). High probability combined with high impact demands immediate attention.',
        },
        {
          title: 'Impact Analysis Process',
          romanUrdu:
            'Jab koi requirement change hoti hai ya risk realize hota hai, to impact analysis se dekha jata hai ke cost, schedule, architecture, aur doosri requirements par kya asar hoga. Is analysis ke baghair change approve nahi karna chahiye.',
          english:
            'When a requirement changes or a risk materializes, impact analysis examines effects on cost, schedule, architecture, and related requirements. Changes should not be approved without this analysis.',
        },
        {
          title: 'Risk Mitigation Strategies',
          romanUrdu:
            'Risks ko handle karne ke tareeqe: Avoid (risk wali cheez hi na karo), Mitigate (asar kam karo), Transfer (insurance ya outsourcing se), aur Accept (chhote risks ko acknowledge karke aage barho). Requirements reviews aur prototyping bhi mitigation hain.',
          english:
            'Risk handling strategies include Avoid (eliminate the risk source), Mitigate (reduce impact), Transfer (via insurance or outsourcing), and Accept (acknowledge minor risks and proceed). Requirements reviews and prototyping also serve as mitigation techniques.',
        },
      ],
    },
    {
      id: 'requirement-management',
      title: '2. Requirement Management',
      sections: [
        {
          title: 'Definition and Goals',
          romanUrdu:
            'Requirement Management wo process hai jo requirements ke poore lifecycle ko control karta hai—creation se le kar retirement tak. Iska goal hai ke requirements organized, traceable, aur up-to-date rahein taake team hamesha sahi direction mein kaam kare.',
          english:
            'Requirement Management is the process controlling the entire requirements lifecycle from creation to retirement. Its goal is keeping requirements organized, traceable, and current so teams always work in the correct direction.',
        },
        {
          title: 'Configuration Management',
          romanUrdu:
            'Har requirement document ki version control hoti hai taake pata ho ke kis waqt kya change hua. Baseline versions set kiye jate hain jin par team officially kaam karti hai, aur unauthorized changes se bacha jata hai.',
          english:
            'Requirement documents undergo version control to track when changes occurred. Baseline versions are established for official team work, preventing unauthorized modifications.',
        },
        {
          title: 'Change Control Process',
          romanUrdu:
            'Har change request ko formally submit, review, approve, ya reject kiya jata hai. Change Control Board (CCB) stakeholders ki representation ke sath decisions leti hai taake har change justified ho.',
          english:
            'Every change request is formally submitted, reviewed, approved, or rejected. The Change Control Board (CCB) with stakeholder representation ensures each change is justified.',
        },
        {
          title: 'Requirements Status Tracking',
          romanUrdu:
            'Har requirement ka status track hota hai: Proposed, Approved, Implemented, Verified, aur Retired. Is se pata chalta hai ke project mein kahan progress hai aur kya pending hai.',
          english:
            'Each requirement\'s status is tracked through states: Proposed, Approved, Implemented, Verified, and Retired. This reveals project progress and pending work.',
        },
        {
          title: 'Tools for Requirement Management',
          romanUrdu:
            'Modern teams Jira, IBM DOORS, ReqView, ya Azure DevOps jese tools use karti hain jo traceability, versioning, aur collaboration support karte hain. Tool selection project size aur methodology par depend karti hai.',
          english:
            'Modern teams use tools like Jira, IBM DOORS, ReqView, or Azure DevOps supporting traceability, versioning, and collaboration. Tool selection depends on project size and methodology.',
        },
      ],
    },
  ],
}
