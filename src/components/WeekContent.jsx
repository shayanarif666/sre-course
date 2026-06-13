function ParagraphPair({ romanUrdu, english }) {
  return (
    <div className="mb-5 space-y-4">
      <div>
        <h5 className="heading-tertiary mb-2">Roman Urdu</h5>
        <p className="text-[15px] leading-7 text-gray-700 dark:text-sre-text">{romanUrdu}</p>
      </div>
      <div>
        <h5 className="heading-tertiary mb-2">English</h5>
        <p className="border-l-2 border-gray-300 pl-4 text-[15px] leading-7 text-gray-500 dark:border-sre-border dark:text-sre-text">
          {english}
        </p>
      </div>
    </div>
  )
}

export default function WeekIntro({ week }) {
  if (!week.intro) return null

  return (
    <article className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-4 lg:p-6 dark:border-sre-border dark:bg-black">
      <header className="mb-5">
        <h1 className="heading-primary-lg">{week.label}</h1>
        <p className="mt-2 text-base text-gray-600 dark:text-sre-text">{week.summary}</p>
      </header>

      <section className="mb-6">
        <h2 className="heading-primary-md mb-4">{week.intro.heading}</h2>
        <ParagraphPair romanUrdu={week.intro.romanUrdu} english={week.intro.english} />
      </section>

      <section>
        <h3 className="heading-primary-md mb-5">Topics Covered This Week</h3>
        <div className="space-y-6">
          {week.intro.topics.map((topic) => (
            <div
              key={topic.title}
              className="border-t border-gray-200 pt-5 first:border-t-0 first:pt-0 dark:border-sre-border"
            >
              <h4 className="heading-secondary mb-2">{topic.title}</h4>
              <ParagraphPair romanUrdu={topic.romanUrdu} english={topic.english} />
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}

function SubsectionBlock({ subsection }) {
  return (
    <div className="mb-5 ml-3 border-l-2 border-gray-200 pl-4 dark:border-sre-border">
      <h4 className="heading-secondary-sm mb-3">{subsection.title}</h4>
      <ParagraphPair romanUrdu={subsection.romanUrdu} english={subsection.english} />
    </div>
  )
}

function SectionBlock({ section }) {
  return (
    <section className="mb-7">
      <h3 className="heading-secondary-sm mb-3">{section.title}</h3>
      <ParagraphPair romanUrdu={section.romanUrdu} english={section.english} />
      {section.subsections?.map((sub) => (
        <SubsectionBlock key={sub.title} subsection={sub} />
      ))}
    </section>
  )
}

export function TopicContent({ topic }) {
  return (
    <article className="mb-10 last:mb-0">
      <h2 className="heading-secondary mb-6 border-b border-gray-200 pb-3 dark:border-sre-border">
        {topic.title}
      </h2>
      {topic.sections.map((section) => (
        <SectionBlock key={section.title} section={section} />
      ))}
    </article>
  )
}
