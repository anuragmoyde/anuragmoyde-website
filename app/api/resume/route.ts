import { NextResponse } from 'next/server'
import puppeteer from 'puppeteer'

export const runtime = 'edge'

export async function GET(request: Request) {
    try {
        const browser = await puppeteer.connect({
            browserWSEndpoint: `wss://chrome.browserless.io?token=${process.env.BROWSERLESS_TOKEN}`,
        })
        const page = await browser.newPage()
        await page.goto(`${process.env.NEXT_PUBLIC_APP_URL}/resume`, {
            waitUntil: 'networkidle0',
        })
        const pdf = await page.pdf({
            format: 'A4',
            printBackground: true,
            margin: { top: '1cm', right: '1cm', bottom: '1cm', left: '1cm' },
        })
        await browser.close()

        return new NextResponse(pdf, {
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment; filename=resume.pdf',
            },
        })
    } catch (error) {
        return NextResponse.json({ error: 'PDF generation failed' }, { status: 500 })
    }
}