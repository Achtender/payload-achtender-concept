'use client'

import { useRouter } from 'next/navigation'
import React, { useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'

import { ArrowIcon } from '@/components/ArrowLink'
import RichText from '@/components/RichText'
import { Checkbox } from '@/components/ui/checkbox'
import { fieldClassName, Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { Form } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { FORM_SUBMIT_ENDPOINT, HONEYPOT_FIELD } from './config'

type FormField = NonNullable<Form['fields']>[number]
type Values = Record<string, string | number | boolean | string[] | undefined>

type Props = {
  form: Form
  /** `compact` uses smaller gaps and label hints, e.g. for the newsletter form in the footer. */
  appearance?: 'default' | 'compact'
  className?: string
}

/** Form-builder widths are percentages, the form uses a 12 column grid. */
const fieldWidth = (width?: number | null): React.CSSProperties | undefined => {
  if (!width || width >= 100) return undefined
  const span = Math.max(1, Math.round((width / 100) * 12))
  return { gridColumn: `span ${span} / span ${span}` }
}

const defaultValues = (fields: FormField[] = []): Values =>
  Object.fromEntries(
    fields
      .filter((field) => 'name' in field)
      .map((field) => {
        const value = 'defaultValue' in field ? field.defaultValue : undefined
        return [
          (field as { name: string }).name,
          value ??
            (field.blockType === 'checkbox'
              ? false
              : field.blockType === 'checkboxGroup'
                ? []
                : ''),
        ]
      }),
  )

export function FormRenderer({ form, appearance = 'default', className }: Props) {
  const router = useRouter()
  const formId = useId()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const fields = form.fields ?? []

  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<Values>({ defaultValues: defaultValues(fields) })

  const onSubmit = async (values: Values) => {
    setStatus('loading')

    const { [HONEYPOT_FIELD]: honeypot, ...rest } = values
    const submissionData = Object.entries(rest).map(([field, value]) => ({
      field,
      value:
        typeof value === 'boolean'
          ? value
            ? 'Ja'
            : 'Nein'
          : Array.isArray(value)
            ? value.join(', ')
            : String(value ?? ''),
    }))

    try {
      const response = await fetch(FORM_SUBMIT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form: form.id, submissionData, [HONEYPOT_FIELD]: honeypot }),
      })

      if (!response.ok) throw new Error(`Status ${response.status}`)

      setStatus('success')

      if (form.confirmationType === 'redirect' && form.redirect?.url) {
        router.push(form.redirect.url)
      }
    } catch (error) {
      console.warn(error)
      setStatus('error')
    }
  }

  if (status === 'success' && form.confirmationType !== 'redirect') {
    return (
      <div role="status" className={cn('flex flex-col gap-2', className)}>
        {form.confirmationMessage ? (
          <RichText data={form.confirmationMessage} />
        ) : (
          <p className="text-base">Vielen Dank! Wir melden uns bei Ihnen.</p>
        )}
      </div>
    )
  }

  const errorText = (name: string) =>
    errors[name] ? (
      <p id={`${formId}-${name}-error`} className="text-sm text-destructive">
        Bitte füllen Sie dieses Feld aus.
      </p>
    ) : null

  const renderField = (field: FormField, index: number) => {
    if (field.blockType === 'message') {
      return field.message ? (
        <div key={field.id ?? index} className="col-span-12 text-sm">
          <RichText data={field.message} />
        </div>
      ) : null
    }

    const { name, label, required } = field
    const id = `${formId}-${name}`
    const describedBy = errors[name] ? `${id}-error` : undefined
    const labelText = (
      <>
        {label}
        {required ? <span aria-hidden> *</span> : null}
      </>
    )

    const wrapperClass = 'col-span-12 flex flex-col gap-2'

    switch (field.blockType) {
      case 'checkbox':
        return (
          <div key={field.id ?? index} className="col-span-12 flex flex-row items-start gap-3">
            <Controller
              control={control}
              name={name}
              rules={{ required: Boolean(required) }}
              render={({ field: { onChange, value } }) => (
                <Checkbox
                  id={id}
                  checked={Boolean(value)}
                  onCheckedChange={(checked) => onChange(checked === true)}
                  aria-invalid={Boolean(errors[name])}
                  aria-describedby={describedBy}
                  className="mt-0.5"
                />
              )}
            />
            <div className="flex flex-col gap-1">
              <label htmlFor={id} className="text-sm font-medium leading-snug">
                {labelText}
              </label>
              {errorText(name)}
            </div>
          </div>
        )

      case 'checkboxGroup':
        return (
          <fieldset
            key={field.id ?? index}
            className="col-span-12 flex flex-col gap-3"
            aria-describedby={describedBy}
          >
            <legend className="mb-3 text-sm font-semibold">{labelText}</legend>
            <Controller
              control={control}
              name={name}
              rules={{
                validate: (value) =>
                  !required || (Array.isArray(value) && value.length > 0) || 'required',
              }}
              render={({ field: { onChange, value } }) => {
                const selected = Array.isArray(value) ? value : []
                return (
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
                    {field.options?.map((option, optionIndex) => {
                      const optionId = `${id}-${optionIndex}`
                      return (
                        <div key={option.id ?? optionIndex} className="flex items-center gap-3">
                          <Checkbox
                            id={optionId}
                            checked={selected.includes(option.label)}
                            onCheckedChange={(checked) =>
                              onChange(
                                checked === true
                                  ? [...selected, option.label]
                                  : selected.filter((item) => item !== option.label),
                              )
                            }
                          />
                          <label htmlFor={optionId} className="text-base font-medium">
                            {option.label}
                          </label>
                        </div>
                      )
                    })}
                  </div>
                )
              }}
            />
            {errors[name] ? (
              <p id={`${id}-error`} className="text-sm text-destructive">
                Bitte wählen Sie mindestens eine Option.
              </p>
            ) : null}
          </fieldset>
        )

      case 'select':
        return (
          <div key={field.id ?? index} className={wrapperClass} style={fieldWidth(field.width)}>
            <label htmlFor={id} className="text-sm font-semibold">
              {labelText}
            </label>
            <select
              id={id}
              className={cn(fieldClassName, 'h-12 appearance-none bg-[length:12px] pr-10')}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={describedBy}
              {...register(name, { required: Boolean(required) })}
            >
              <option value="">{field.placeholder || 'Bitte auswählen'}</option>
              {field.options?.map((option) => (
                <option key={option.id ?? option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errorText(name)}
          </div>
        )

      case 'textarea':
        return (
          <div key={field.id ?? index} className={wrapperClass} style={fieldWidth(field.width)}>
            <label htmlFor={id} className="text-sm font-semibold">
              {labelText}
            </label>
            <Textarea
              id={id}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={describedBy}
              {...register(name, { required: Boolean(required) })}
            />
            {errorText(name)}
          </div>
        )

      default: {
        const type =
          field.blockType === 'email' ? 'email' : field.blockType === 'number' ? 'number' : 'text'
        const autoComplete =
          field.blockType === 'email'
            ? 'email'
            : /name/i.test(name)
              ? 'name'
              : /phone|telefon/i.test(name)
                ? 'tel'
                : undefined

        return (
          <div key={field.id ?? index} className={wrapperClass} style={fieldWidth(field.width)}>
            <label
              htmlFor={id}
              className={cn('text-sm font-semibold', appearance === 'compact' && 'text-base')}
            >
              {labelText}
            </label>
            <Input
              id={id}
              type={type}
              autoComplete={autoComplete}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={describedBy}
              {...register(name, {
                required: Boolean(required),
                pattern: type === 'email' ? /^\S+@\S+\.\S+$/ : undefined,
              })}
            />
            {errorText(name)}
          </div>
        )
      }
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        'relative grid grid-cols-12 gap-x-6',
        appearance === 'compact' ? 'gap-y-3' : 'gap-y-5',
        className,
      )}
    >
      {fields.map(renderField)}

      {/* Honeypot: hidden from people, often filled in by bots. */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-${HONEYPOT_FIELD}`}>Bitte leer lassen</label>
        <input
          id={`${formId}-${HONEYPOT_FIELD}`}
          tabIndex={-1}
          autoComplete="off"
          {...register(HONEYPOT_FIELD)}
        />
      </div>

      <div className="col-span-12 flex flex-col gap-3">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="group wp-link-button gap-2.5 transition-colors hover:text-primary focus-visible:text-primary disabled:opacity-50"
        >
          <span className="transition-transform duration-200 group-hover:rotate-45 group-focus-visible:rotate-45">
            <ArrowIcon />
          </span>
          {status === 'loading' ? 'Wird gesendet …' : form.submitButtonLabel || 'Absenden'}
        </button>

        {status === 'error' ? (
          <p role="alert" className="text-sm text-destructive">
            Das hat leider nicht geklappt. Bitte versuchen Sie es später erneut oder schreiben Sie
            uns direkt eine E-Mail.
          </p>
        ) : null}
      </div>
    </form>
  )
}
