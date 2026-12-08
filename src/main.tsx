import { ViteReactSSG } from "vite-react-ssg";
import { routes } from "./routes";
import { initErrorTracking } from "./lib/errorTracking";
import { initWhatsAppTracking } from "./lib/whatsappTracking";
import "./index.css";

export const createRoot = ViteReactSSG({ routes }, ({ isClient }) => {
  if (isClient) {
    initErrorTracking();
    initWhatsAppTracking();
  }
});
