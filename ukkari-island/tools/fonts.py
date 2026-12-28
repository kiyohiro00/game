"""使っている文字だけのフォントを作る。
python3 tools/fonts.py <ZenMaruGothic-Black.ttf> <YujiBoku-Regular.ttf> <PottaOne-Regular.ttf>   （どれも SIL OFL 1.1）
maru = 本文（使っている文字＋かな＋名前やチャット用の常用的な漢字）、fude = お札の筆文字、potta = タイトル"""
import sys, glob, os, subprocess, tempfile
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rd = lambda p: open(os.path.join(root, p), encoding='utf8').read()
kana = {chr(c) for c in list(range(0x3041, 0x3097)) + list(range(0x30a1, 0x30fd))}
base = {chr(c) for c in range(32, 127)} | kana | set('　、。・「」『』（）！？ー〜…―▲▼◀▶●○×→←↑↓％☆★♪⇄＋−')
allc = base | {c for p in glob.glob(root + '/js/*.js') + [root + '/index.html'] for c in open(p, encoding='utf8').read()}
fude = base | set(rd('js/conds.js')) | set(rd('js/ui.js')) | set('呪昇天')
def jis1():  # JIS第1水準の漢字（チャットや名前で使われる字）
    o = set()
    for r in range(16, 48):
        for c in range(1, 95):
            try: o.add(bytes([r + 0xa0, c + 0xa0]).decode('euc_jp'))
            except UnicodeDecodeError: pass
    return o
for src, out, ch in ((sys.argv[1], 'maru.woff2', allc | jis1()), (sys.argv[2], 'fude.woff2', fude), (sys.argv[3], 'potta.woff2', base | set(rd('js/ui.js')) | set(rd('js/raid.js')) | set(rd('index.html')))):
    with tempfile.NamedTemporaryFile('w', suffix='.txt', encoding='utf8', delete=False) as f: f.write(''.join(sorted(c for c in ch if c >= ' ')))
    o = os.path.join(root, 'assets', out)
    subprocess.check_call([sys.executable, '-m', 'fontTools.subset', src, '--text-file=' + f.name, '--flavor=woff2', '--layout-features=vert', '--no-hinting', '--desubroutinize', '--output-file=' + o])
    os.unlink(f.name); print(out, os.path.getsize(o) // 1024, 'KB')
