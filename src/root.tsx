import { StrictMode } from "react";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { ThemeProvider } from "./hooks/use-theme";
import "./index.css";
import "./App.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="color-scheme" content="light dark" />
        <link rel="icon" type="image/svg+xml" href="/julio-logo.png" />
        <title>julios-domain</title>
        <Meta />
        <Links />
        {/* Blocking on purpose: sets the .dark class before first paint. */}
        <script src="/theme-init.js" />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return (
    <StrictMode>
      <ThemeProvider>
        <Outlet />
      </ThemeProvider>
    </StrictMode>
  );
}
