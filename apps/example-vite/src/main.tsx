import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { LinkProvider } from "@loica-ui/react";
import "./styles.css";
import "@loica-ui/react/tokens.css";
import "@loica-ui/react/css/alert.css";
import "@loica-ui/react/css/autocomplete.css";
import "@loica-ui/react/css/avatar.css";
import "@loica-ui/react/css/badge.css";
import "@loica-ui/react/css/breadcrumb.css";
import "@loica-ui/react/css/button.css";
import "@loica-ui/react/css/card.css";
import "@loica-ui/react/css/carousel.css";
import "@loica-ui/react/css/code.css";
import "@loica-ui/react/css/collapse.css";
import "@loica-ui/react/css/colorpicker.css";
import "@loica-ui/react/css/commandpalette.css";
import "@loica-ui/react/css/datagrid.css";
import "@loica-ui/react/css/datepicker.css";
import "@loica-ui/react/css/descriptionlist.css";
import "@loica-ui/react/css/divider.css";
import "@loica-ui/react/css/drawer.css";
import "@loica-ui/react/css/dropdown.css";
import "@loica-ui/react/css/field.css";
import "@loica-ui/react/css/fileupload.css";
import "@loica-ui/react/css/heading.css";
import "@loica-ui/react/css/input.css";
import "@loica-ui/react/css/kbd.css";
import "@loica-ui/react/css/link.css";
import "@loica-ui/react/css/list.css";
import "@loica-ui/react/css/loader.css";
import "@loica-ui/react/css/modal.css";
import "@loica-ui/react/css/navbar.css";
import "@loica-ui/react/css/numberinput.css";
import "@loica-ui/react/css/pageheader.css";
import "@loica-ui/react/css/paginator.css";
import "@loica-ui/react/css/progressbar.css";
import "@loica-ui/react/css/radio.css";
import "@loica-ui/react/css/rating.css";
import "@loica-ui/react/css/segmentedcontrol.css";
import "@loica-ui/react/css/select.css";
import "@loica-ui/react/css/sidebar.css";
import "@loica-ui/react/css/skeleton.css";
import "@loica-ui/react/css/slider.css";
import "@loica-ui/react/css/splitter.css";
import "@loica-ui/react/css/stack.css";
import "@loica-ui/react/css/stat.css";
import "@loica-ui/react/css/table.css";
import "@loica-ui/react/css/tabs.css";
import "@loica-ui/react/css/text.css";
import "@loica-ui/react/css/textarea.css";
import "@loica-ui/react/css/timeline.css";
import "@loica-ui/react/css/toast.css";
import "@loica-ui/react/css/tour.css";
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
