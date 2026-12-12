/** First professional role, per scripts/seed-data/work-experience.json. */
const CAREER_START_YEAR = 2017

/** Evaluated when a page is rendered, so the count moves on without edits. */
export const yearsOfExperience = () => new Date().getFullYear() - CAREER_START_YEAR
