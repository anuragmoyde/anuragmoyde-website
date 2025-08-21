import { NextResponse } from 'next/server'
import { SITE } from '@/site.config'
import { experiences } from '@/data/experience'
import { projects } from '@/data/projects'
import { education } from '@/data/education'
import React from 'react'
import { Document, Page, Text, View, StyleSheet, pdf } from '@react-pdf/renderer'

const styles = StyleSheet.create({
  page: { padding: 28, fontSize: 11, fontFamily: 'Helvetica' },
  h1: { fontSize: 16, fontWeight: 700, marginBottom: 4 },
  h2: { fontSize: 13, fontWeight: 700, marginTop: 12, marginBottom: 6 },
  meta: { color: '#334155', marginBottom: 8 },
  item: { marginBottom: 6 },
  title: { fontWeight: 700 },
  light: { color: '#334155' },
  ul: { marginTop: 2, marginLeft: 10 },
})

function ResumePdf() {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.h1}>{SITE.name}</Text>
        <Text style={styles.meta}>{SITE.email} • {SITE.phone} • {SITE.location}</Text>

        <Text style={styles.h2}>Experience</Text>
        {experiences.map((e) => (
          <View key={e.org} style={styles.item}>
            <Text><Text style={styles.title}>{e.org}</Text> — <Text style={styles.light}>{e.role}</Text></Text>
            <Text style={styles.light}>{e.start} – {e.end}{e.location ? ` • ${e.location}` : ''}</Text>
            <View style={styles.ul}>
              {e.highlights.map((h, i) => (
                <Text key={i}>• {h}</Text>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.h2}>Projects</Text>
        {projects.map((p) => (
          <View key={p.name} style={styles.item}>
            <Text><Text style={styles.title}>{p.name}</Text>{p.role ? ` — ${p.role}` : ''}</Text>
            <Text style={styles.light}>{p.start} – {p.end}</Text>
            <View style={styles.ul}>
              {p.highlights.map((h, i) => (
                <Text key={i}>• {h}</Text>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.h2}>Education</Text>
        {education.map((ed) => (
          <View key={ed.program} style={styles.item}>
            <Text><Text style={styles.title}>{ed.program}</Text> — {ed.institution}</Text>
            <Text style={styles.light}>{ed.period}{ed.details ? ` • ${ed.details}` : ''}</Text>
          </View>
        ))}
      </Page>
    </Document>
  )
}

export async function GET() {
  const yyyymm = new Date().toISOString().slice(0, 7).replace('-', '')
  const blob = await pdf(<ResumePdf />).toBlob()
  const arrayBuffer = await blob.arrayBuffer()
  return new NextResponse(Buffer.from(arrayBuffer), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=Anurag_Moyde_Resume_${yyyymm}.pdf`,
    },
  })
} 