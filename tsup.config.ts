import { defineConfig } from 'tsup';
import 'dotenv/config';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  minify: true,
  sourcemap: true,
  external: ['react', 'react-dom'],
  // We want to generate index.css as a separate file
  // so users can import it in their main app.
  // By importing styles.css in src/index.ts, tsup's esbuild CSS loader
  // will automatically generate a dist/index.css.
  injectStyle: false,
});
