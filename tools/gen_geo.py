#!/usr/bin/env python3 -I
"""Genera js/geo.js (mapas) desde tools/countries-50m.json (world-atlas / Natural Earth, dominio público).
Uso: python3 -I tools/gen_geo.py
Las vistas (viewport) deben coincidir con DATA.<campaña>.vista de js/data.js."""
import json, os, math
HERE = os.path.dirname(os.path.abspath(__file__))
topo = json.load(open(os.path.join(HERE, 'countries-50m.json')))
W = 1000; K = 0.7

# ---- decodificar topojson ----
sc, tr = topo['transform']['scale'], topo['transform']['translate']
arcs = []
for a in topo['arcs']:
    x = y = 0; pts = []
    for dx, dy in a:
        x += dx; y += dy; pts.append((x * sc[0] + tr[0], y * sc[1] + tr[1]))
    arcs.append(pts)
def arc(i): return arcs[i] if i >= 0 else arcs[~i][::-1]
def ring(idx):
    pts = []
    for i in idx:
        p = arc(i); pts += p if not pts else p[1:]
    return pts
countries = {}
arc_owner = {}  # arco -> países que lo usan (frontera compartida)
for g in topo['objects']['countries']['geometries']:
    polys = [g['arcs']] if g['type'] == 'Polygon' else g['arcs']
    nm = g['properties']['name']
    countries[nm] = [[ring(r) for r in poly] for poly in polys]
    for poly in polys:
        for r in poly:
            for i in r: arc_owner.setdefault(i if i >= 0 else ~i, set()).add(nm)
def borders(a, b): return any(a in o and b in o for o in arc_owner.values())

# ---- recorte a la vista y simplificación ----
def clip(pts, lo0, lo1, la0, la1):
    def edge(pts, inside, inter):
        out = []
        for i in range(len(pts)):
            a, b = pts[i - 1], pts[i]
            if inside(b):
                if not inside(a): out.append(inter(a, b))
                out.append(b)
            elif inside(a): out.append(inter(a, b))
        return out
    def ix(v):  return lambda a, b: (v, a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]))
    def iy(v):  return lambda a, b: (a[0] + (b[0] - a[0]) * (v - a[1]) / (b[1] - a[1]), v)
    for ins, it in [(lambda p: p[0] >= lo0, ix(lo0)), (lambda p: p[0] <= lo1, ix(lo1)),
                    (lambda p: p[1] >= la0, iy(la0)), (lambda p: p[1] <= la1, iy(la1))]:
        if not pts: return []
        pts = edge(pts, ins, it)
    return pts
def dp(pts, tol):
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; dmax = 0; k = 0
    for i in range(1, len(pts) - 1):
        p = pts[i]; num = abs((b[0]-a[0])*(a[1]-p[1]) - (a[0]-p[0])*(b[1]-a[1])); den = math.hypot(b[0]-a[0], b[1]-a[1]) or 1e-9
        d = num / den
        if d > dmax: dmax, k = d, i
    if dmax > tol: return dp(pts[:k+1], tol)[:-1] + dp(pts[k:], tol)
    return [a, b]
def unwrap(r):
    out = [r[0]]
    for x, y in r[1:]:
        px_ = out[-1][0]
        while x - px_ > 180: x -= 360
        while x - px_ < -180: x += 360
        out.append((x, y))
    return out
def path(polys, view, tol):
    lo0, lo1 = view['lon']; la0, la1 = view['lat']; H = W * ((la1 - la0) / ((lo1 - lo0) * K))
    m = 0.5
    d = ''
    for poly in polys:
        for r in poly:
            c = clip(unwrap(r), lo0 - m, lo1 + m, la0 - m, la1 + m)
            if len(c) < 3: continue
            h = len(c) // 2; c = dp(c[:h + 1], tol)[:-1] + dp(c[h:] + [c[0]], tol)[:-1]
            if len(c) < 3: continue
            pr = [(30 + (x - lo0) / (lo1 - lo0) * (W - 60), 30 + (la1 - y) / (la1 - la0) * (H - 60)) for x, y in c]
            d += 'M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in pr) + 'Z'
    return d

# ---- campañas: territorio -> países (nombres de Natural Earth) ----
EU = {'ES':['Spain'],'FR':['France'],'PT':['Portugal'],'IT':['Italy'],'DE':['Germany'],'GB':['United Kingdom'],'IE':['Ireland'],
 'NL':['Netherlands'],'BE':['Belgium'],'LU':['Luxembourg'],'CH':['Switzerland'],'AT':['Austria'],'PL':['Poland'],'CZ':['Czechia'],
 'SK':['Slovakia'],'HU':['Hungary'],'RO':['Romania'],'BG':['Bulgaria'],'GR':['Greece'],'DK':['Denmark'],'SE':['Sweden'],'NO':['Norway'],
 'FI':['Finland'],'IS':['Iceland'],'EE':['Estonia'],'LV':['Latvia'],'LT':['Lithuania'],'HR':['Croatia'],'SI':['Slovenia'],'RS':['Serbia'],
 'BA':['Bosnia and Herz.'],'ME':['Montenegro'],'MK':['Macedonia'],'AL':['Albania'],'UA':['Ukraine'],'BY':['Belarus'],'MD':['Moldova'],
 'RU':['Russia'],'MT':['Malta'],'CY':['Cyprus'],'AD':['Andorra']}
CAMP = {
 'europa': ({'lon':[-26,46],'lat':[33,68]}, 0.06, EU),
 'roma': ({'lon':[-12,46],'lat':[27,57]}, 0.05, {'Italia':['Italy'],'Hispania':['Spain','Portugal'],'Galia':['France','Belgium','Luxembourg','Switzerland'],
   'Britania':['United Kingdom'],'Germania':['Germany','Netherlands'],'Dacia':['Romania','Moldova'],'Acaya (Grecia)':['Greece','Macedonia'],
   'Egipto':['Egypt'],'Siria':['Syria','Lebanon','Israel','Palestine'],'África':['Tunisia']}),
 'britanico': ({'lon':[-130,180],'lat':[-50,75]}, 0.25, {'Reino Unido':['United Kingdom'],'India':['India'],'Canadá':['Canada'],'Australia':['Australia'],
   'Sudáfrica':['South Africa'],'Nueva Zelanda':['New Zealand'],'Jamaica':['Jamaica'],'Hong Kong':['Hong Kong'],'Kenia':['Kenya'],'Gibraltar':[]}),
 'espanol': ({'lon':[-110,130],'lat':[-57,57]}, 0.2, {'España':['Spain'],'México':['Mexico'],'Perú':['Peru'],'Colombia':['Colombia'],'Chile':['Chile'],
   'Argentina':['Argentina'],'Cuba':['Cuba'],'Filipinas':['Philippines'],'Flandes (Bélgica)':['Belgium'],'Portugal':['Portugal']}),
}
out = {}
for cid, (view, tol, terr) in CAMP.items():
    used = {n for ns in terr.values() for n in ns}
    land = path([q for n, p in countries.items() if n not in used and n != 'Antarctica' for q in p], view, tol)
    regs = {}
    for tid, ns in terr.items():
        for n in ns: assert n in countries, n
        regs[tid] = path([q for n in ns for q in countries[n]], view, tol)
    ids = list(terr)
    lb = [[ids[i], ids[j]] for i in range(len(ids)) for j in range(i + 1, len(ids))
          if any(borders(x, y) for x in terr[ids[i]] for y in terr[ids[j]])]
    out[cid] = {'land': land, 'regs': regs, 'borders': lb}
js = '// Generado por tools/gen_geo.py (Natural Earth vía world-atlas, dominio público). No editar a mano.\nconst GEO = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(HERE, '..', 'js', 'geo.js'), 'w').write(js)
print({k: round(len(json.dumps(v)) / 1024) for k, v in out.items()}, 'KB')
