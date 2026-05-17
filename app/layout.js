import './globals.css'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  title: 'Careers at Biglyp — Build Careers That Shape Futures',
  description: 'Join Biglyp and help students make life-changing career and education decisions. Explore open roles in engineering, marketing, content, and counseling.',
  keywords: ['Biglyp Careers', 'EdTech Jobs', 'Career Counselor Jobs', 'Frontend Developer', 'Full Stack Developer', 'Digital Marketing', 'Customer Success'],
  openGraph: {
    title: 'Careers at Biglyp — Build Careers That Shape Futures',
    description: 'Join a team that values clarity, consistency, and meaningful impact in education.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  )
}
