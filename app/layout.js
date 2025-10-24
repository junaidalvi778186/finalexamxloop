import "./globals.css";

export const metadata = { title: 'MyExam App' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', maxWidth: 880, margin: '0 auto', padding: 24 }}>
        {children}
      </body>
    </html>
  );
}
