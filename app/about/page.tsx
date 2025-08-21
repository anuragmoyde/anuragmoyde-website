import { SectionHeader } from '@/components/section-header'
import { education } from '@/data/education'
import { Chip } from '@/components/ui/chip'

export const metadata = {
  title: 'About',
  description: 'About Anurag Moyde: background, education, interests.',
}

const interests = ['AI/ML', 'Product', 'Consulting', 'Digital Public Goods', 'Sustainability', 'Blockchain']

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="About" />
      <div className="prose max-w-none text-muted-foreground">
        <p>
        I am a CS & Entrepreneurship student at Ashoka University (’26), passionate about building products at the intersection of AI and impact. I’ve worked with Dalberg, BCG, Invest India, and Swiggy, and founded Rentique and Mentor4All. I captained Ashoka’s squash team and lead 180DC Ashoka. I’m curious about agentic AI, product strategy, and systems that scale public good.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Education</h3>
        <ul className="grid gap-2 text-sm text-muted-foreground">
          {education
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((e) => (
              <li key={e.program}>
                <span className="text-foreground">{e.program}</span> — {e.institution} ({e.period})
                {e.details ? `, ${e.details}` : ''}
              </li>
            ))}
        </ul>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Interests</h3>
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => (
            <Chip key={i}>{i}</Chip>
          ))}
        </div>
      </div>
    </div>
  )
} 