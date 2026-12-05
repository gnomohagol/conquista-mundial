#!/usr/bin/env python3 -I
"""Regenera tests/e2e.html a partir de index.html (rutas ../js y e2e.js). Ejecutar tras tocar index.html."""
import os
h = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(h, '..', 'index.html')).read().replace('<head>', '<head><base href="../">', 1)
s = s.replace('<script src="js/ui.js"></script>', '<script src="js/ui.js"></script><script src="tests/e2e.js"></script>')
open(os.path.join(h, '..', 'tests', 'e2e.html'), 'w').write(s)
