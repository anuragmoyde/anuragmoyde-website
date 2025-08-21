'use client'

import * as React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Enter a valid email'),
  subject: z.string().min(3, 'Subject is too short'),
  message: z.string().min(10, 'Message is too short'),
  company: z.string().optional(), // honeypot
})

type FormData = z.infer<typeof schema>

export default function ContactForm() {
  const [status, setStatus] = React.useState<'idle' | 'success' | 'error' | 'loading'>('idle')
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormData) => {
    if (values.company) return // bot
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = await res.json()
      
      if (!res.ok) {
        if (res.status === 429) {
          throw new Error('Too many requests. Please try again later.')
        }
        throw new Error(data.error || 'Request failed')
      }
      
      setStatus('success')
      reset()
    } catch (e) {
      setStatus('error')
      console.error('Contact form error:', e)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Name</label>
          <input className="w-full rounded-xl border bg-transparent p-2" {...register('name')} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input className="w-full rounded-xl border bg-transparent p-2" {...register('email')} />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Subject</label>
        <input className="w-full rounded-xl border bg-transparent p-2" {...register('subject')} />
        {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject.message}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Message</label>
        <textarea rows={6} className="w-full rounded-xl border bg-transparent p-2" {...register('message')} />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>
      <div className="hidden">
        <label>Company</label>
        <input tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Send Message'}
        </Button>
        {status === 'success' && <span className="text-sm text-green-600">Sent! Thanks.</span>}
        {status === 'error' && <span className="text-sm text-red-600">Something went wrong.</span>}
      </div>
    </form>
  )
}