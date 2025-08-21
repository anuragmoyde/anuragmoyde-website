'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/section-header'
import { Card } from '@/components/ui/card'

export default function ResumePage() {
  return (
    <div className="space-y-8">
      <SectionHeader title="Resume" />
      
      <Card className="p-6 bg-card/50 backdrop-blur-xl">
        <div className="space-y-6">
          <div className="prose dark:prose-invert">
            <h2 className="text-2xl font-bold tracking-tight">Professional Journey</h2>
            <p className="text-muted-foreground">
              Explore my professional experience and achievements.
              Download or view my complete resume to learn more about my journey. I update my resume very often!
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 print:hidden">
            <Button asChild size="lg" className="bg-primary/90 hover:bg-primary">
              <a 
                href="/Anurag_Moyde_resume_aug21.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-1"
                >
                  <path d="M12 3v13" />
                  <path d="m6 13 6 6 6-6" />
                  <path d="M3 17v4h18v-4" />
                </svg>
                Download Resume
              </a>
            </Button>
            
            <Button asChild variant="outline" size="lg">
              <a 
                href="/Anurag_Moyde_resume_aug21.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mr-1"
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                </svg>
                View Online
              </a>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}