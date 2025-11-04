import type { Metadata } from 'next'
import ReduxProvider from '@/components/ReduxProvider'
import MuiThemeProvider from '@/components/MuiThemeProvider'

export const metadata: Metadata = {
  title: 'Dynamic Data Table Manager',
  description: 'A dynamic table manager built with Next.js, Redux, and MUI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <ReduxProvider>
          <MuiThemeProvider>
            {children}
          </MuiThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  )
}
