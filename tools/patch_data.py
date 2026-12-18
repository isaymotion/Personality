"""Patch a data/chNN.js that stores typographic characters as \\uXXXX escapes.
Usage: patch_data.py <file> <json file with [[old, new], ...]>   (plain UTF-8 strings; each old must occur exactly once)"""
import sys,json
p,j=sys.argv[1:3];s=open(p,encoding='utf-8').read()
esc=lambda t:''.join(c if ord(c)<128 else '\\u%04x'%ord(c) for c in t)
bad=0
for a,b in json.load(open(j,encoding='utf-8')):
    ea,eb=esc(a),esc(b);n=s.count(ea)
    if n!=1: print('NOT APPLIED (%d matches):'%n,a[:70]);bad+=1;continue
    s=s.replace(ea,eb)
open(p,'w',encoding='utf-8').write(s);print('done, failures:',bad)
