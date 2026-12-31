import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { site } from "./src/data/site";

export default defineConfig({
  site: site.url,
  vite: {
    plugins: [tailwindcss()],
    // Names this computer is opened by, besides localhost and IP addresses.
    preview: { allowedHosts: [".ts.net", "testing.alterbytelabs.com"] },
  },
  fonts: [
    {
      name: "Inter Tight",
      cssVariable: "--font-text",
      provider: fontProviders.google(),
      fallbacks: ["system-ui", "sans-serif"],
      weights: [300, 400, 500, 700],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2"],
    },
    {
      name: "Cascadia Code",
      cssVariable: "--font-code",
      provider: fontProviders.google(),
      fallbacks: ["monospace"],
      weights: ["200 700"],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2"],
    },
  ],
});
