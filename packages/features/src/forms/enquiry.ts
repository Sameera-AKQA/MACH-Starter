import { EMAIL_PATTERN, INPUT_MAXLENGTH, TEXTAREA_MAXLENGTH } from '@repo/core/constants/validation'
import { EnquiryFormSchema } from '@repo/core/types/forms'

export const validateEnquiry = (data: Partial<EnquiryFormSchema> | undefined): data is EnquiryFormSchema => {
  return !!data && validateName(data.name) && validateEmail(data.email) && validateMessage(data.message)
}

const validateName = (name: string | undefined): name is string => {
  if (!name || name.trim().length === 0 || name.length >= INPUT_MAXLENGTH) {
    return false
  }
  return true
}

const validateEmail = (email: string | undefined): email is string => {
  if (!email || email.trim().length === 0 || email.length >= INPUT_MAXLENGTH || !EMAIL_PATTERN.test(email)) {
    return false
  }
  return true
}

const validateMessage = (message: string | undefined): message is string => {
  if (!message || message.trim().length === 0 || message.length >= TEXTAREA_MAXLENGTH) {
    return false
  }
  return true
}
