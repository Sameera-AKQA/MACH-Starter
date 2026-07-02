'use client'

import { cx } from 'class-variance-authority'
import { ContextObject, ElementObject, UniqueValidationRequestBody } from 'custom-element'
import debounce from 'lodash/debounce'
import React, { useEffect, useState } from 'react'

import StatusIcon from '@repo/ui/components/atoms/icons/status-icons/StatusIcon'

type Props = {
  element: ElementObject
  context: ContextObject
}

const displayMessageByStatusCodeMap: Record<number, string> = {
  200: 'URL is unique',
  400: 'URL is not unique - value is already used in another content item',
  500: 'Oops! Something went wrong. Please try again later.',
}

export default function Page(): React.JSX.Element {
  const [props, setProps] = useState<Props | undefined>(undefined)

  useEffect(() => {
    if (global.CustomElement) {
      global.CustomElement.init((element, context) => setProps({ element, context }))
      global.CustomElement.setHeight(78)
    }
  }, [])

  if (!props) {
    return <></>
  }

  return <UniqueUrl {...props} />
}

function UniqueUrl({ element, context }: Props) {
  const [slug, setSlug] = useState<string>('')
  const [statusCode, setStatusCode] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    onUrlUpdate()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onUrlUpdate = () =>
    CustomElement.getElementValue('slug', (newSlug) => {
      if (slug !== newSlug) setSlug(newSlug as string)
    })

  const debouncedOnUrlUpdate = debounce(onUrlUpdate, 1500, {
    leading: false,
    trailing: true,
  })

  CustomElement.observeElementChanges(['slug'], debouncedOnUrlUpdate)
  CustomElement.observeElementChanges(['slug'], () => setIsLoading(true))

  useEffect(() => {
    if (!slug) return
    setIsLoading(true)

    const setCustomElementValue = (value: string | null) => {
      if (element.disabled) return
      CustomElement.setValue(value)
    }

    fetch('/api/validate/unique-url', {
      method: 'POST',
      body: JSON.stringify({
        value: slug,
        contentTypes: element.config?.contentTypes ?? [],
        currentItemId: context.item.id,
        environmentId: context.projectId,
      } satisfies UniqueValidationRequestBody),
      headers: { 'content-type': 'application/json' },
    })
      .then((res) => {
        if (!res.ok) throw Error('/validate/unique-url returned bad response')

        return res.json() as Promise<{ isUnique: boolean }>
      })
      .then(({ isUnique }) => {
        if (isUnique) {
          setStatusCode(200)
          setCustomElementValue(slug)
        } else {
          setStatusCode(400)
          setCustomElementValue(null)
        }
        setIsLoading(false)
      })
      .catch((error) => {
        console.error(error)
        setStatusCode(500)
        setIsLoading(false)
      })
  }, [context.item.id, context.projectId, element.config?.contentTypes, element.disabled, slug])

  const isSuccess = statusCode === 200

  if (isLoading) {
    return <p>Validating...</p>
  }

  return (
    <p className="flex items-center gap-2">
      <StatusIcon
        type={isSuccess ? 'success' : 'error'}
        className={cx('w-6 h-6', isSuccess ? 'text-green-700' : 'text-red-500')}
      />
      {statusCode && displayMessageByStatusCodeMap[statusCode]}
    </p>
  )
}
