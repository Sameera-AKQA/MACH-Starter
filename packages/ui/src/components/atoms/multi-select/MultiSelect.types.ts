import { Category } from '@repo/core/types'

export interface MultiSelectOption extends Pick<Category, 'id' | 'key' | 'title'> {
  checked?: boolean
  disabled?: boolean
}
