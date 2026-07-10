const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'www');
const copyDirs = ['assets', 'css', 'js'];
const copyFiles = ['manifest.json', 'sw.js'];

function removeDir(target) {
  if (!fs.existsSync(target)) return;
  fs.rmSync(target, { recursive: true, force: true });
}

function copyDir(name) {
  fs.cpSync(path.join(root, name), path.join(outDir, name), { recursive: true });
}

function writeIndex() {
  const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const withCapacitor = source.replace(
    '  <!-- Scripts -->',
    '  <!-- Capacitor runtime, available only inside native builds -->\n  <script src="capacitor.js"></script>\n\n  <!-- Scripts -->'
  );
  fs.writeFileSync(path.join(outDir, 'index.html'), withCapacitor);
}

function copyCapacitorRuntime() {
  const runtime = path.join(root, 'node_modules', '@capacitor', 'core', 'dist', 'capacitor.js');
  const runtimeMap = path.join(root, 'node_modules', '@capacitor', 'core', 'dist', 'capacitor.js.map');
  if (fs.existsSync(runtime)) {
    fs.copyFileSync(runtime, path.join(outDir, 'capacitor.js'));
  }
  if (fs.existsSync(runtimeMap)) {
    fs.copyFileSync(runtimeMap, path.join(outDir, 'capacitor.js.map'));
  }
}

removeDir(outDir);
fs.mkdirSync(outDir, { recursive: true });
copyDirs.forEach(copyDir);
copyFiles.forEach((file) => {
  fs.copyFileSync(path.join(root, file), path.join(outDir, file));
});
copyCapacitorRuntime();
writeIndex();

console.log(`Built static app into ${outDir}`);
