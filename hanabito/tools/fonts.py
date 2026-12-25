"""使っている文字だけのフォントを作る。 python3 tools/fonts.py <DelaGothicOne-Regular.ttf> <MPLUSRounded1c-ExtraBold.ttf>  （どちらも SIL OFL 1.1）"""
import sys, glob, os, subprocess
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
ch = set(chr(c) for c in range(32, 127)) | set('　、。・「」『』（）！？ー〜…―▲▼◀▶●○×→←↑↓％℃°☆★♪')
for p in glob.glob(root + '/js/*.js') + [root + '/index.html']: ch |= set(open(p, encoding='utf8').read())
kana = ''.join(chr(c) for c in list(range(0x3041, 0x3097)) + list(range(0x30a1, 0x30fd)))
txt = ''.join(sorted(c for c in ch if c >= ' ')) + kana
open('/tmp/hanabito_chars.txt', 'w', encoding='utf8').write(txt)
for src, out in ((sys.argv[1], 'dela.woff2'), (sys.argv[2], 'round.woff2')):
    subprocess.check_call(['pyftsubset', src, '--text-file=/tmp/hanabito_chars.txt', '--flavor=woff2', '--layout-features=', '--no-hinting', '--desubroutinize', '--output-file=' + os.path.join(root, 'assets', out)])
    print(out, os.path.getsize(os.path.join(root, 'assets', out)) // 1024, 'KB')
