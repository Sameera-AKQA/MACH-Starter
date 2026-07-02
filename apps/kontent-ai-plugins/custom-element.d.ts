export interface ContextObject {
  projectId: string
  item: {
    id: string
    codename: string
    collection: { id: string }
    name: string
  }
  variant: {
    id: string
    codename: string
  }
}

export type ValidationRegex = {
  regex: string
  validationMessage: string
}

export interface ElementObject {
  value: string | null
  disabled: boolean
  config: {
    allowedValues?: string[]
    contentTypes?: string[]
    validationRegex?: ValidationRegex
  } | null
}

type ValueObject = { value: string | null; searchableValue?: string | null }

declare global {
  var CustomElement: {
    init(callback: (element: ElementObject, context: ContextObject) => void): void
    setValue(value: string | null | ValueObject): void
    onDisabledChanged(callback: (disabled: boolean) => void): void
    setHeight(height: number): void
    /**
     * Get the value of an element
     * @param elementCodename - The codename of the element to get the value of
     * @param callback - A callback function after the value is retrieved. props will be the value of the element.
     * Type of the props is dependent on the element type.
     * See https://kontent.ai/learn/docs/apis/custom-elements-js-api#a-data-type-of-content-elements for more details.
     */
    getElementValue(elementCodename: string, callback: (props: unknown) => unknown): void
    observeElementChanges(elementCodenames: string[], callback: (changedElementCodenames: string[]) => unknown): void
  }
}

type UniqueValidationRequestBody = {
  value: string
  contentTypes: string[]
  currentItemId: string
  environmentId: string
}
