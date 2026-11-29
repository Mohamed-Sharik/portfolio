/**
 * Project filter predicate.
 * Extracted as a pure function so it can be unit-tested independently of React.
 *
 * @param {string} selectedFilter
 * @param {{ category: string, title: string }} project
 * @returns {boolean}
 */
export function filterMatches(selectedFilter, project) {
  if (selectedFilter === 'All Systems') return true
  if (selectedFilter === 'POS & Retail')
    return project.category.includes('Operations') || project.title.includes('POS')
  if (selectedFilter === 'Cloud & Middleware')
    return project.category.includes('Middleware') || project.category.includes('Windows')
  if (selectedFilter === 'Full-Stack Web')
    return project.category.includes('Full-Stack') || project.category.includes('Freelance')
  return true
}
