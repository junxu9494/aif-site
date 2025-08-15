export const metadata = {
  title: 'Antalya Investment Fund',
  description: 'Private investment partnership. Not an offer. For qualified parties only.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
