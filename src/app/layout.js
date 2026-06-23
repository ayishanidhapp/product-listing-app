import './globals.css';

export const metadata = {
  title: 'ShopVault — Product Listing',
  description: 'Browse our curated product collection from FakeStore API',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
