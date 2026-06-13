import { weekIntros } from './weekIntros'
import { week01 } from './weeks/week01'
import { week02 } from './weeks/week02'
import { week03 } from './weeks/week03'
import { week04 } from './weeks/week04'
import { week05 } from './weeks/week05'
import { week06 } from './weeks/week06'
import { week07 } from './weeks/week07'
import { week08 } from './weeks/week08'
import { week09 } from './weeks/week09'
import { week10 } from './weeks/week10'
import { week11 } from './weeks/week11'
import { week12 } from './weeks/week12'
import { week13 } from './weeks/week13'
import { week14 } from './weeks/week14'

const rawWeeks = [week01, week02, week03, week04, week05, week06, week07, week08, week09, week10, week11, week12, week13, week14]

export const courseWeeks = rawWeeks.map((week) => ({
  ...week,
  intro: weekIntros[week.id],
}))

export function getWeekById(weekId) {
  return courseWeeks.find((w) => w.id === weekId)
}
