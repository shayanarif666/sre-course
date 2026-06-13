import { courseWeeks } from '../data/courseContent'

export default function Sidebar({ activeWeek, onWeekSelect, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-gray-200 bg-white transition-transform duration-300 dark:border-sre-border dark:bg-sre-bg ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="shrink-0 border-b border-gray-200 px-5 py-5 dark:border-sre-border">
          <h1 className="text-lg font-bold text-gray-900 dark:text-sre-primary">
            SRE Course
          </h1>
          <p className="mt-1 text-xs text-gray-500 dark:text-sre-muted">
            Software Requirement Engineering
          </p>
        </div>
        <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
          <ul className="space-y-1">
            {courseWeeks.map((week) => (
              <li key={week.id}>
                <button
                  type="button"
                  onClick={() => {
                    onWeekSelect(week.id)
                    onClose()
                  }}
                  className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    activeWeek === week.id
                      ? 'bg-yellow-400 font-medium text-black dark:bg-sre-primary dark:text-black'
                      : 'text-gray-700 hover:bg-gray-100 dark:text-sre-text dark:hover:bg-sre-card'
                  }`}
                >
                  <span className="block font-semibold">{week.label}</span>
                  <span
                    className={`mt-0.5 block text-xs leading-snug ${
                      activeWeek === week.id
                        ? 'text-black/70 dark:text-black/70'
                        : 'text-gray-500 dark:text-sre-muted'
                    }`}
                  >
                    {week.summary}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shrink-0 border-t border-gray-200 px-5 py-3 dark:border-sre-border">
          <p className="text-xs text-gray-400 dark:text-sre-muted">
            14 Weeks · Morning Session
          </p>
        </div>
      </aside>
    </>
  )
}
