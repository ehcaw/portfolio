import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import css from "../styles.css?url";

// Runs before first paint so a saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Ryan Nguyen (wache)" },
      { name: "description", content: "Software engineer at Mintlify." },
    ],
    links: [
      { rel: "stylesheet", href: css },
      { rel: "preload", href: "/fonts/GeneralSans-Variable.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  component: Root,
  notFoundComponent: () => (
    <main className="missing">
      <h1>Nothing here</h1>
      <p>
        This page doesn't exist. <a href="/">Go to the front page</a>
      </p>
    </main>
  ),
});

function Root() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
        <noscript>
          <style>{".fold{grid-template-rows:1fr!important}.fold>div{visibility:visible!important}.theme{display:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
