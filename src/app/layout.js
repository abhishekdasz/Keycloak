import "./globals.css";
import Providers from "./Providers";

export const metadata = {
  title: "NextAuth + Keycloak Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
