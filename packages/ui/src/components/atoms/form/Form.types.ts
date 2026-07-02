export type InputType = 'text' | 'email' | 'tel' | 'checkbox' | 'number' | 'radio'

export interface InputField {
  id: string
  name: string
  label: string
  type?: InputType
  placeholder: string
  value?: string
  className?: string
}
