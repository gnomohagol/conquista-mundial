#!/usr/bin/env python3 -I
"""Regenera tests/e2e.html después de modificar index.html."""
from pathlib import Path

root = Path(__file__).resolve().parent.parent
html = (root / 'index.html').read_text().replace('<head>', '<head><base href="../">', 1)
html = html.replace('<script src="js/i18n.js"></script>', """
<script>
if (location.protocol !== 'file:') { location.replace('index.html'); throw new Error('solo local'); }
const testLang = new URLSearchParams(location.search).get('lang');
localStorage.setItem('cm_lang', testLang === 'en' ? 'en' : 'es');
localStorage.removeItem('cm_save_v1');
localStorage.removeItem('cm_fast');
localStorage.removeItem('cm_mode');
sessionStorage.clear();
</script><script src="js/i18n.js"></script>""")
html = html.replace('<script src="js/ui.js"></script>',
                    '<script src="js/ui.js"></script><script src="tests/e2e.js"></script>')
(root / 'tests/e2e.html').write_text(html)
