'use client'

import { useRef, useState, type ChangeEvent } from 'react'

const wordLimit = 50
const inputClass = 'mt-2 w-full rounded-control border border-forest/25 bg-white px-3 py-2.5 text-ink'
const labelClass = 'block min-w-0 text-sm font-semibold text-heading-accent'

function updateMinimumDate(input: HTMLInputElement | null) {
  if (!input) return
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  input.min = `${today.getFullYear()}-${month}-${day}`
}

export function ContactInquiryForm() {
  const [description, setDescription] = useState('')
  const [attachmentError, setAttachmentError] = useState('')
  const [hasAttachment, setHasAttachment] = useState(false)
  const attachmentRef = useRef<HTMLInputElement>(null)
  const wordCount = description.match(/\S+/g)?.length ?? 0

  function changeDescription(value: string) {
    const extraWord = Array.from(value.matchAll(/\S+/g))[wordLimit]
    setDescription(extraWord ? value.slice(0, extraWord.index) : value)
  }

  function checkAttachment(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    setAttachmentError('')
    setHasAttachment(false)
    if (!file) return

    const accepted = file.type
      ? file.type === 'application/pdf' || file.type.startsWith('image/')
      : /\.(pdf|avif|gif|heic|heif|jpe?g|png|webp)$/i.test(file.name)
    if (!accepted) {
      event.currentTarget.value = ''
      setAttachmentError('Choose a PDF or image file.')
      return
    }
    setHasAttachment(true)
  }

  function removeAttachment() {
    const input = attachmentRef.current
    if (!input) return
    input.value = ''
    setHasAttachment(false)
    input.focus()
  }

  return (
    <form
      aria-labelledby="contact-form-title"
      aria-describedby="contact-form-note"
      onSubmit={(event) => event.preventDefault()}
      className="mt-5 grid gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Name
          <input name="name" autoComplete="name" className={inputClass} />
        </label>
        <label className={labelClass}>
          Email
          <input name="email" type="email" autoComplete="email" className={inputClass} />
        </label>
      </div>
      <div className="grid grid-cols-[minmax(6.5rem,1fr)_minmax(0,2fr)] gap-3">
        <label className={labelClass}>
          Country code
          <input name="countryCode" type="tel" autoComplete="tel-country-code" placeholder="+91" pattern="[+][1-9][0-9]{0,2}" className={inputClass} />
        </label>
        <label className={labelClass}>
          Phone number
          <input name="phone" type="tel" autoComplete="tel-national" className={inputClass} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Source
          <select name="source" defaultValue="" className={inputClass}>
            <option value="" disabled>Select a source</option>
            <option value="search">Search engine</option>
            <option value="social">Social media</option>
            <option value="referral">Referral</option>
            <option value="ngo">NGO</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className={labelClass}>
          Preferred appointment date
          <input
            ref={updateMinimumDate}
            name="preferredDate"
            type="date"
            onFocus={(event) => updateMinimumDate(event.currentTarget)}
            aria-describedby="contact-date-note"
            className={`${inputClass} min-w-0 max-w-full`}
          />
          <span id="contact-date-note" className="mt-1 block text-xs font-normal text-ink">Choose today or a future date.</span>
        </label>
      </div>
      <div>
        <label className={labelClass}>
          Description
          <textarea
            name="description"
            rows={4}
            value={description}
            onChange={(event) => changeDescription(event.currentTarget.value)}
            aria-describedby="contact-description-limit"
            className={inputClass}
          />
        </label>
        <p id="contact-description-limit" className="mt-1 text-right text-xs text-ink">
          {wordCount}/{wordLimit} words
        </p>
      </div>
      <div>
        <label className={labelClass}>
          Attachment (optional)
          <input
            ref={attachmentRef}
            name="attachment"
            type="file"
            accept="application/pdf,image/*,.pdf"
            onChange={checkAttachment}
            aria-describedby="contact-attachment-types"
            aria-invalid={attachmentError ? true : undefined}
            className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-beige file:px-3 file:py-1 file:text-forest`}
          />
        </label>
        <div className="mt-1 flex items-center justify-between gap-3">
          <p id="contact-attachment-types" className="text-xs text-ink">PDF or image.</p>
          {hasAttachment && (
            <button
              type="button"
              onClick={removeAttachment}
              className="min-h-8 rounded-sm px-1 text-sm font-semibold text-heading-accent underline underline-offset-4"
            >
              Remove attachment
            </button>
          )}
        </div>
        {attachmentError && <p role="alert" className="mt-1 text-sm text-red-800">{attachmentError}</p>}
      </div>
      <button type="submit" disabled className="site-button w-full border-sage bg-sage text-forest">Send inquiry</button>
    </form>
  )
}
