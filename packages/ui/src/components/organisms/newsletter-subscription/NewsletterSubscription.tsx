'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import { EMAIL_PATTERN } from '@repo/core/constants/validation'
import { NewsletterSubscriptionProps } from '@repo/core/types'

import Alert from '@repo/ui/components/atoms/alert/Alert'
import Button from '@repo/ui/components/atoms/button/Button'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

enum SubmissionStatus {
  Initial = '',
  Success = 'success',
  Error = 'error',
}

interface FormValues {
  email: string
}

const NewsletterSubscription = ({
  title,
  description,
  emailInputPlaceholder,
  primaryButtonText,
  privacyPolicyText,
  privacyPolicyPageLink,
  successMessage,
  errorMessage,
  isFirstComponent,
  previewDetails,
}: NewsletterSubscriptionProps): JSX.Element => {
  const [submissionStatus, setSubmissionStatus] = useState(SubmissionStatus.Initial)
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<FormValues>()

  //TODO: API integration to submit newsletter subscription value
  const onSubmit = () => Promise.resolve()

  const formSubmit = () => {
    onSubmit().then(
      () => {
        setSubmissionStatus(SubmissionStatus.Success)
      },
      () => {
        setSubmissionStatus(SubmissionStatus.Error)
      },
    )
  }

  const formatMessage = useTranslations()
  const email = formatMessage('email')

  const alertMessage = submissionStatus === SubmissionStatus.Success ? successMessage : errorMessage
  return (
    <section className="text-grey-900 mx-auto max-w-2xl bg-white px-4 pt-6 pb-16 text-left md:pt-16 md:text-center">
      <Heading size="5xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'title')}>
        {title}
      </Heading>
      <p className="mb-8" {...getPreviewEditTags(previewDetails, 'description')}>
        {description}
      </p>
      {/* eslint-disable-next-line @typescript-eslint/no-misused-promises */}
      <form onSubmit={handleSubmit(formSubmit)}>
        {submissionStatus && (
          <Alert className="mx-auto mb-4 max-w-lg" message={alertMessage} intent={submissionStatus} />
        )}
        <div className="mx-auto flex max-w-lg flex-col md:flex-row">
          <div
            className={clsx(
              'border-grey-200 flex grow items-center rounded-lg border border-solid px-4 md:rounded-r-none',
              errors.email && 'border-red-500',
            )}
          >
            <EmailIcon />
            <input
              id="email"
              className="my-3 mx-4 w-full pl-2.5"
              placeholder={emailInputPlaceholder}
              {...getPreviewEditTags(previewDetails, 'emailInputPlaceholder')}
              {...register('email', {
                required: formatMessage('requiredValidationError', { field: email }),
                pattern: {
                  value: EMAIL_PATTERN,
                  message: formatMessage('patternValidationError', { field: email }),
                },
              })}
              onChange={() => setSubmissionStatus(SubmissionStatus.Initial)}
            />
          </div>
          {errors.email && <p className="mt-2 text-red-500 md:hidden">{errors.email.message as string}</p>}
          <Button
            className="my-4 md:my-0 md:rounded-l-none"
            type="submit"
            intent="form"
            {...getPreviewEditTags(previewDetails, 'primaryButtonText')}
          >
            {primaryButtonText}
          </Button>
        </div>
        {errors.email && (
          <p className="mx-auto mt-2 hidden max-w-lg text-left text-red-500 md:block">
            {errors.email.message as string}
          </p>
        )}
      </form>
      {privacyPolicyText && privacyPolicyPageLink && (
        <p className="mx-auto max-w-lg text-left md:mt-2">
          <span {...getPreviewEditTags(previewDetails, 'privacyPolicyText')}>{privacyPolicyText}</span>
          &nbsp;
          <Link
            openInNewPage={true}
            href={privacyPolicyPageLink.href}
            {...getPreviewEditTags(privacyPolicyPageLink.previewDetails, 'title')}
          >
            {privacyPolicyPageLink.title}
          </Link>
        </p>
      )}
    </section>
  )
}

const EmailIcon = () => {
  return (
    <svg width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M1 3.66666L7.575 8.04999C7.84888 8.23272 8.17075 8.33024 8.5 8.33024C8.82925 8.33024 9.15112 8.23272 9.425 8.04999L16 3.66666M2.66667 12.8333H14.3333C14.7754 12.8333 15.1993 12.6577 15.5118 12.3452C15.8244 12.0326 16 11.6087 16 11.1667V2.83332C16 2.3913 15.8244 1.96737 15.5118 1.65481C15.1993 1.34225 14.7754 1.16666 14.3333 1.16666H2.66667C2.22464 1.16666 1.80072 1.34225 1.48816 1.65481C1.17559 1.96737 1 2.3913 1 2.83332V11.1667C1 11.6087 1.17559 12.0326 1.48816 12.3452C1.80072 12.6577 2.22464 12.8333 2.66667 12.8333Z"
        stroke="#6B7280"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default NewsletterSubscription
