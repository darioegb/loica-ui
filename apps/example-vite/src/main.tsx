import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { LinkProvider } from "@loica-ui/react";
import "./styles.css";
import "./i18n";
import { App } from "./app";
import { RouterAnchor } from "./components/router-anchor";
import { Providers } from "./providers";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Providers>
      <BrowserRouter>
        <LinkProvider component={RouterAnchor}>
          <App />
        </LinkProvider>
      </BrowserRouter>
    </Providers>
  </StrictMode>,
);
