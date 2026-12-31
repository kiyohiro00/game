"""使っている文字だけのフォントを作る。
python3 tools/fonts.py <klee-one-japanese-600-normal.woff2> <kaisei-tokumin-japanese-800-normal.woff2>   （どちらも SIL OFL 1.1）
klee = 本文、kaisei = 題字と見出し。せりふを書きかえたら、もう一度実行する"""
import sys, glob, os, subprocess, tempfile
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ch = {chr(c) for c in range(32, 127)} | {chr(c) for c in [*range(0x3041, 0x3097), *range(0x30a1, 0x30fd)]} | set('　、。・「」『』（）！？ー〜…―×→←↑↓％０１２３４５６７８９＋−〇一二三四五六七八九十百千')
for p in glob.glob(root + '/js/*.js') + [root + '/index.html']: ch |= set(open(p, encoding='utf8').read())
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
need = {ord(c) for c in ch if c > ' '} | {32}
for src, out in ((sys.argv[1], 'klee.woff2'), (sys.argv[2], 'kaisei.woff2')):
    # 英数字と記号は、同じ書体の分割ファイル（-0〜-120）から補う
    d = tempfile.mkdtemp(); got = set(); parts = []
    for f in [src] + sorted(glob.glob(src.replace('.woff2', '-*.woff2')), key=len):
        have = set(TTFont(f).getBestCmap()) & need - got
        if not have: continue
        o = f'{d}/{len(parts)}.ttf'; subprocess.check_call([sys.executable, '-m', 'fontTools.subset', f, '--unicodes=' + ','.join(f'{c:x}' for c in have), '--layout-features=', '--no-hinting', '--desubroutinize', '--output-file=' + o]); parts.append(o); got |= have
    m = Merger().merge(parts); m.flavor = 'woff2'; o = os.path.join(root, 'assets', out); m.save(o); print(out, os.path.getsize(o) // 1024, 'KB', 'ない文字:', ''.join(chr(c) for c in sorted(need - got)))
