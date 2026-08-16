'use client'

import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { services, site } from '@/lib/site'

export function InquiryForm({ defaultTopic }: { defaultTopic?: string }) {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '')
    const topic = String(data.get('topic') || '')
    const message = String(data.get('message') || '')
    const email = String(data.get('email') || '')
    const phone = String(data.get('phone') || '')

    const body = [
      `Name: ${name}`,
      `E-Mail: ${email}`,
      `Telefon: ${phone}`,
      `Leistung: ${topic}`,
      '',
      message,
    ].join('\n')

    // Open the visitor's mail client as a reliable no-backend fallback.
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Anfrage: ${topic || 'Allgemein'}`,
    )}&body=${encodeURIComponent(body)}`

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
        <h3 className="font-serif text-xl font-semibold text-foreground">
          Vielen Dank für Ihre Anfrage
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          Ihr E-Mail-Programm wurde geöffnet, um die Anfrage zu senden. Wir
          melden uns schnellstmöglich bei Ihnen zurück.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none ring-ring/50 focus-visible:ring-2"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-medium text-foreground">
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none ring-ring/50 focus-visible:ring-2"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            E-Mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none ring-ring/50 focus-visible:ring-2"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="topic" className="text-sm font-medium text-foreground">
            Leistung
          </label>
          <select
            id="topic"
            name="topic"
            defaultValue={defaultTopic || ''}
            className="rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none ring-ring/50 focus-visible:ring-2"
          >
            <option value="">Bitte wählen</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Sonstiges">Sonstiges</option>
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium text-foreground">
          Ihr Anliegen
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Beschreiben Sie kurz Ihr Anliegen – wir melden uns schnellstmöglich bei Ihnen zurück."
          className="rounded-md border border-input bg-background px-3 py-2.5 text-sm outline-none ring-ring/50 focus-visible:ring-2"
        />
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Jetzt Anfrage senden
      </button>
    </form>
  )
}
