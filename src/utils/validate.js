/**
 * Contact form field validators.
 * Extracted as a pure function so it can be unit-tested independently of React.
 *
 * @param {{ name: string, email: string, message: string }} form
 * @returns {{ [field: string]: string }}  — empty object means valid
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_RE  = /^[a-zA-Z\s'-]{2,50}$/

export function validate(form) {
  const errors = {}

  if (!form.name.trim())
    errors.name = 'Full name is required.'
  else if (!NAME_RE.test(form.name.trim()))
    errors.name = 'Please enter a valid name (2–50 characters).'

  if (!form.email.trim())
    errors.email = 'Email address is required.'
  else if (!EMAIL_RE.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.'

  if (!form.message.trim())
    errors.message = 'Project or opportunity details required.'
  else if (form.message.trim().length < 10)
    errors.message = 'Message must be at least 10 characters.'

  return errors
}
