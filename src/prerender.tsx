import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes, Providers } from "./App";

// Used only while building (see prerenderPages in vite.config.ts).
export const render = (url: string) =>
  renderToString(
    <Providers>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </Providers>,
  );
