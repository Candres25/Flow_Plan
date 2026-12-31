from pathlib import Path
import shutil

# La aplicación vigente vive en desktop-app/app/index.html y ya usa las bibliotecas locales
# y la API de escritorio. Este paso solo copia las bibliotecas a desktop-app/app/vendor
# y comprueba que el HTML no dependa de internet.
ROOT = Path(__file__).resolve().parent
APP = ROOT / 'desktop-app' / 'app'
VENDOR = APP / 'vendor'
INDEX = APP / 'index.html'

if not INDEX.is_file():
    raise SystemExit(f'No se encontró la aplicación vigente: {INDEX}')

html = INDEX.read_text(encoding='utf-8')
for local in ('./vendor/chart.umd.js', './vendor/chartjs-plugin-annotation.min.js',
              './vendor/jspdf.umd.min.js', './vendor/xlsx.full.min.js'):
    if local not in html:
        raise SystemExit(f'La aplicación no referencia la biblioteca local esperada: {local}')
code = html + (APP / 'app.js').read_text(encoding='utf-8') + (APP / 'styles.css').read_text(encoding='utf-8')
if 'https://cdn.' in code or 'cdnjs.cloudflare.com' in code:
    raise SystemExit('Quedaron llamadas a CDN en el HTML de la aplicación.')

VENDOR.mkdir(parents=True, exist_ok=True)
node_modules = ROOT / 'node_modules'
assets = {
    node_modules / 'chart.js' / 'dist' / 'chart.umd.js': VENDOR / 'chart.umd.js',
    node_modules / 'chartjs-plugin-annotation' / 'dist' / 'chartjs-plugin-annotation.min.js': VENDOR / 'chartjs-plugin-annotation.min.js',
    node_modules / 'jspdf' / 'dist' / 'jspdf.umd.min.js': VENDOR / 'jspdf.umd.min.js',
    ROOT / 'vendor-cache' / 'xlsx.full.min.js': VENDOR / 'xlsx.full.min.js',
}
for src, dst in assets.items():
    if not src.is_file() or src.stat().st_size < 5000:
        raise SystemExit(f'No se encontró una dependencia válida: {src}')
    shutil.copy2(src, dst)

print(f'HTML verificado: {INDEX} ({INDEX.stat().st_size} bytes)')
for asset in assets.values():
    print(f'Incluida: {asset.name} ({asset.stat().st_size} bytes)')
