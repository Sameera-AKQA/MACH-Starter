'use client'

import { ContextObject, ElementObject, UniqueValidationRequestBody } from 'custom-element'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import { FormSchema, SmartInput } from '@app/components/SmartInput'

type Props = {
  element: ElementObject
  context: ContextObject
}

export default function Page(): React.JSX.Element {
  const [props, setProps] = useState<Props | undefined>(undefined)

  useEffect(() => {
    if (global.CustomElement) {
      global.CustomElement.init((element, context) => setProps({ element, context }))
      global.CustomElement.setHeight(84)
    }
  }, [])

  if (!props) {
    return <></>
  }

  return <UniqueTitle {...props} />
}

const MAX_TITLE_LENGTH = 256

function UniqueTitle({ element, context }: Props) {
  const allowedValues = element?.config?.allowedValues ?? undefined
  const validationRegex = element?.config?.validationRegex ?? undefined

  const {
    register,
    formState: { errors },
    setError,
    trigger,
    watch,
  } = useForm<FormSchema>({
    mode: 'onSubmit',
    defaultValues: {
      uniqueField: element.value ?? undefined,
    },
  })

  const value = watch('uniqueField')

  useEffect(() => {
    // Don't bother checking uniqueness if we don't have a value yet
    if (!value) {
      void trigger()
      return
    }

    fetch('/api/validate/unique-title', {
      method: 'POST',
      body: JSON.stringify({
        value: value,
        contentTypes: element.config?.contentTypes ?? [],
        currentItemId: context.item.id,
        environmentId: context.projectId,
      } satisfies UniqueValidationRequestBody),
      headers: { 'content-type': 'application/json' },
    })
      .then((res) => {
        if (!res.ok) throw Error('/validate/unique-title returned bad response')

        return res.json() as Promise<{ isUnique: boolean }>
      })
      .then(async ({ isUnique }) => {
        const isValid = await trigger()

        if (!isUnique) {
          setError('uniqueField', { message: 'Not unique - value is already used in another content item' })
        }

        if (isValid && isUnique) {
          CustomElement.setValue(value)
        } else {
          CustomElement.setValue(null)
        }
      })
      .catch((error) => {
        console.error(error)
        setError('uniqueField', { message: 'Oops! Something went wrong' })
      })
  }, [context.item.id, context.projectId, element.config?.contentTypes, setError, trigger, value])

  return (
    <SmartInput
      allowedValues={allowedValues}
      maxLength={MAX_TITLE_LENGTH}
      validationRegex={validationRegex}
      register={register}
      errors={errors}
      isDisabled={element.disabled}
    />
  )
}
