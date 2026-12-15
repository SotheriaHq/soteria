import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
export default defineConfig([...nextVitals, globalIgnores(['.next/**','out/**','src/content/generated.js','playwright-report/**','test-results/**'])]);
