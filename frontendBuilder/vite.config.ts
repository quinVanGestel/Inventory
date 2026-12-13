import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from "vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectDirectory = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const rootEnv = loadEnv(mode, resolve(projectDirectory, ".."), "");
  const apiPort = rootEnv.API_PORT;

  if (!apiPort) {
    throw new Error("AI: API_PORT is missing from the repository-root .env file.");
  }

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] })
    ],
    define: {
      "import.meta.env.VITE_API_PORT": JSON.stringify(apiPort),
    },
    build: {
      outDir: resolve(projectDirectory, "../site"),
      emptyOutDir: true,
    },
  };
});
