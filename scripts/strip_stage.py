#!/usr/bin/env python3
"""
Aşama işaretlerini işler.
  // @stage:<etiket> ... // @stage:end        (TS)
  {/* @stage:<etiket> */} ... {/* @stage:end */}   (JSX)
Kullanım: strip_stage.py <kaldırılacak etiket>...  — verilen etiketlerin içeriği silinir,
diğer işaretlerin yalnızca işaret satırları silinir (içerik kalır).
"""
import pathlib, re, sys

remove = set(sys.argv[1:])
START = re.compile(r'^\s*(?://\s*@stage:(\w+)|\{/\*\s*@stage:(\w+)\s*\*/\})\s*$')
root = pathlib.Path(__file__).resolve().parent.parent / 'app'

for path in list(root.glob('src/**/*.ts')) + list(root.glob('src/**/*.tsx')) + list(root.glob('server/**/*.ts')):
    text = path.read_text()
    if '@stage:' not in text:
        continue
    out, stack = [], []
    for line in text.splitlines(keepends=True):
        m = START.match(line)
        if m:
            tag = m.group(1) or m.group(2)
            if tag == 'end':
                stack.pop()
            else:
                stack.append(tag)
            continue
        if any(t in remove for t in stack):
            continue
        out.append(line)
    path.write_text(''.join(out))
