// Bundles the Rawq site into one page for publishing as an Artifact.
// The Artifact wraps the page in its own <!doctype>/<html>/<head>/<body>, and its CSP blocks
// external styles/scripts, so styles.css and app.js are inlined; images stay separate files.
// Usage: node build-artifact.mjs <projectDir> <outDir>
// Writes <outDir>/index.html (to publish) and <projectDir>/_artifact-test.html (local check
// in a wrapper like the Artifact's; delete after checking).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const [project, out] = process.argv.slice(2);
const html = readFileSync(join(project, 'index.html'), 'utf8');
const css = readFileSync(join(project, 'styles.css'), 'utf8');
const js = readFileSync(join(project, 'app.js'), 'utf8');

const between = (s, a, b) => {
  const i = s.indexOf(a);
  const j = s.indexOf(b, i + a.length);
  if (i < 0 || j < 0) throw new Error(`markers not found: ${a} … ${b}`);
  return s.slice(i + a.length, j);
};
const title = between(html, '<title>', '</title>');
const fonts = html.match(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/)[0];
// Everything inside <body …> … </body>.
const bodyOpen = html.indexOf('<body');
const bodyInner = html.slice(html.indexOf('>', bodyOpen) + 1, html.lastIndexOf('</body>'));
if (js.includes('</script')) throw new Error('app.js contains </script');

const page = `<title>${title}</title>
<meta name="darkreader-lock">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts}
<script>
  // The Artifact supplies the <html> element: set the language, direction and JS flag on it.
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
  document.documentElement.classList.add('js');
</script>
<style>
${css}
</style>
<div id="top" class="page" lang="ar" dir="rtl">
${bodyInner.trim()}
</div>
<script>
${js}
</script>
`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), page);

// Local check: the same page inside a wrapper like the Artifact's skeleton.
const test = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}body{margin:0;font:14px system-ui}img{max-width:100%}[hidden]{display:none!important}</style>
</head>
<body>
${page}
</body>
</html>
`;
writeFileSync(join(project, '_artifact-test.html'), test);
console.log('page bytes', Buffer.byteLength(page), '| title', title);
