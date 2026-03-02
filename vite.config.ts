import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [tailwindcss()],
    define: {
      __EMAIL__: JSON.stringify(env.EMAIL || "hello@mrkaluzny.com"),
      __LANGUAGE__: JSON.stringify(env.LANGUAGE || "en"),
    },
  };
});
