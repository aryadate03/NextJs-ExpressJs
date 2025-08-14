export const metadata = {
  title: 'Expense Tracker',
  description: 'Next.js + Express (no DB)',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-8">
          {children}
        </div>
      </body>
    </html>
  );
}
