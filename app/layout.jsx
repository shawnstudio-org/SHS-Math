import './globals.css'

export const metadata = {
  title: 'NSW Selective – Maths Practice Test',
  description: 'Selective High School Mathematics Practice Test',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">{children}</body>
    </html>
  )
}
