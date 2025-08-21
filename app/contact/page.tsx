import ContactForm from '@/components/contact-form'
import { SectionHeader } from '@/components/section-header'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SITE } from '@/site.config'

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with Anurag — form and direct options.',
}

export default function ContactPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Contact" />
      <div className="grid gap-8 md:grid-cols-2">
        <ContactForm />
        <div className="space-y-3">
          <div className="text-sm text-muted-foreground">Prefer email or call?</div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={`mailto:${SITE.email}`}>Email</a>
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:${SITE.phone}`}>Phone</a>
            </Button>
            <Button asChild variant="outline">
              <Link href={SITE.socials.linkedin}>LinkedIn</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={SITE.socials.github}>GitHub</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link href="/resume">Resume</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">I usually respond within 48 hours.</p>
        </div>
      </div>
    </div>
  )
} 