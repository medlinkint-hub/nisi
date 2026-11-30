# House-style pictures for the app (same look as img/w/*.v2.svg): 200x200, navy outline,
# flat colours with the d3 shade/shine filter and a soft ground shadow.
# usage: python3 tools/pics/draw.py [name ...]   writes img/w/<name>.v2.svg and img/w3/<name>.webp
import os, sys, subprocess, io
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
O = '#241F45'
DEFS = '''<defs><filter id="d3" x="-10%" y="-10%" width="120%" height="120%">
<feMorphology in="SourceAlpha" operator="erode" radius="3.2" result="in"/>
<feOffset in="in" dx="-9" dy="-10" result="o1"/><feComposite in="in" in2="o1" operator="out" result="sh"/>
<feFlood flood-color="#1B1640" flood-opacity=".2"/><feComposite in2="sh" operator="in" result="shc"/>
<feOffset in="in" dx="5" dy="6" result="o2"/><feComposite in="in" in2="o2" operator="out" result="hl"/>
<feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="hl" operator="in" result="hlc"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shc"/><feMergeNode in="hlc"/></feMerge></filter></defs>'''

# palette taken from the existing pictures
OR, CR, PK, BL = '#FFAB57', '#FFF1DE', '#FE778C', '#FFA5BA'
RED, GRN, DGR, BLU, YEL, PUR, BRN, DBR, GRY, WHT = ('#FF6B6B', '#7ED17C', '#4FA85A', '#6EB6FF', '#FFD54F',
                                                   '#B79CFF', '#C98A55', '#8A5A36', '#CFCBE0', '#FFFFFF')


def P(d, fill, sw=None, extra=''):
    s = f' stroke-width="{sw}"' if sw else ''
    return f'<path d="{d}" fill="{fill}"{s} filter="url(#d3)" {extra}/>'


def C(cx, cy, r, fill, sw=None):
    s = f' stroke-width="{sw}"' if sw else ''
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"{s} filter="url(#d3)"/>'


def E(cx, cy, rx, ry, fill, sw=None):
    s = f' stroke-width="{sw}"' if sw else ''
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}"{s} filter="url(#d3)"/>'


def R(x, y, w, h, rx, fill, sw=None):
    s = f' stroke-width="{sw}"' if sw else ''
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{s} filter="url(#d3)"/>'


def L(d, sw=5, col=O):
    return f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{sw}"/>'


def eyes(x1, x2, y, r=7.5):
    return (f'<g stroke="none"><circle cx="{x1}" cy="{y}" r="{r}" fill="{O}"/><circle cx="{x2}" cy="{y}" r="{r}" fill="{O}"/>'
            f'<circle cx="{x1+2.6}" cy="{y-3}" r="{r*.38}" fill="#fff"/><circle cx="{x2+2.6}" cy="{y-3}" r="{r*.38}" fill="#fff"/></g>')


def cheeks(x1, x2, y):
    return f'<g stroke="none" fill="{BL}" opacity=".85"><ellipse cx="{x1}" cy="{y}" rx="7" ry="4.5"/><ellipse cx="{x2}" cy="{y}" rx="7" ry="4.5"/></g>'


def smile(cx, y, w=10):
    return L(f'M{cx-w} {y} Q{cx} {y+w*.9} {cx+w} {y}', 4)


PICS = {}

PICS['gamepad'] = (
    P('M44 78 Q48 56 74 56 H126 Q152 56 156 78 L172 130 Q176 158 152 158 Q138 158 128 136 H72 Q62 158 48 158 Q24 158 28 130 Z', PUR)
    + R(56, 86, 15, 42, 3, O, 0) + R(42, 100, 42, 15, 3, O, 0)
    + C(130, 88, 10, RED, 4) + C(148, 106, 10, YEL, 4) + C(112, 106, 10, GRN, 4) + C(130, 124, 10, BLU, 4))

PICS['hardpairs'] = (
    R(18, 52, 78, 92, 18, YEL) + R(104, 52, 78, 92, 18, BLU)
    + '<ellipse cx="57" cy="100" rx="20" ry="22" fill="none" stroke-width="10"/>'
    + L('M118 86 Q114 124 130 124 Q143 124 143 104 Q143 124 156 124 Q172 124 168 86', 10))



PICS['ox'] = (
    P('M56 70 Q22 66 20 36 Q40 52 64 56 Z', CR) + P('M144 70 Q178 66 180 36 Q160 52 136 56 Z', CR)
    + P('M48 82 Q30 80 30 96 Q42 104 56 98 Z', BRN) + P('M152 82 Q170 80 170 96 Q158 104 144 98 Z', BRN)
    + E(100, 104, 50, 54, BRN) + E(100, 140, 36, 24, '#F7B7A0')
    + E(88, 140, 5, 7, O, 0) + E(112, 140, 5, 7, O, 0) + L('M84 66 Q100 58 116 66', 4, DBR) + eyes(80, 120, 100))

PICS['hatch'] = (
    C(100, 90, 44, YEL) + eyes(84, 116, 82, 6.5) + cheeks(72, 128, 98)
    + P('M90 94 L110 94 L100 106 Z', OR, 3.5) + L('M88 48 Q96 40 100 50 Q104 40 112 48', 4)
    + P('M44 112 L58 98 L72 114 L86 98 L100 114 L114 98 L128 114 L142 98 L156 112 Q160 170 100 172 Q40 170 44 112 Z', WHT)
    + L('M60 140 L70 132 L78 142', 3.5, '#D7D2E6'))

PICS['cookie'] = (
    P('M100 30 A70 70 0 1 0 170 104 Q150 112 142 92 Q122 92 124 70 Q102 64 108 34 Q104 30 100 30 Z', '#E9B872')
    + E(70, 74, 9, 7, DBR, 0) + E(104, 102, 10, 8, DBR, 0) + E(66, 124, 9, 7, DBR, 0) + E(124, 142, 9, 7, DBR, 0)
    + E(92, 152, 7, 6, DBR, 0) + E(140, 116, 6, 5, DBR, 0))

PICS['eggplant'] = (
    P('M118 52 Q160 64 158 112 Q154 166 104 172 Q40 176 40 122 Q42 88 82 70 Q100 50 118 52 Z', '#9B6BD6')
    + P('M100 64 Q112 40 140 46 Q132 70 112 72 Q104 78 100 64 Z', GRN, 4) + L('M126 46 Q130 30 140 24', 6)
    + L('M64 110 Q60 130 70 146', 4, '#fff'))

PICS['drumstick'] = (
    P('M60 40 Q120 30 140 90 Q148 118 120 130 Q90 142 64 120 Q30 90 60 40 Z', '#C9733F')
    + P('M120 124 L150 154 Q148 140 162 138 Q176 136 176 152 Q176 166 160 166 Q172 178 160 186 Q146 190 142 174 L112 140 Z', CR)
    + L('M70 62 Q90 54 106 66', 4, '#fff'))

PICS['chestnut'] = (
    P('M100 34 Q150 70 156 116 Q160 160 100 164 Q40 160 44 116 Q50 70 100 34 Z', '#A0623A')
    + P('M48 128 Q100 112 152 128 Q156 162 100 164 Q44 162 48 128 Z', '#E8C79C')
    + L('M100 34 V22', 6) + L('M74 70 Q84 58 96 54', 4, '#fff'))

PICS['clover'] = (
    L('M100 112 Q108 150 132 178', 9, O) + L('M100 112 Q108 150 132 178', 4, DGR)
    + P('M100 104 Q70 108 62 84 Q56 62 76 58 Q96 56 100 78 Z', GRN) + P('M100 104 Q130 108 138 84 Q144 62 124 58 Q104 56 100 78 Z', GRN)
    + P('M96 100 Q70 82 82 60 Q92 44 106 54 Q122 66 100 98 Z', DGR) + P('M100 108 Q86 132 104 142 Q122 148 126 128 Q128 112 100 108 Z', GRN)
    + P('M98 106 Q66 120 68 138 Q72 154 90 146 Q104 138 98 106 Z', GRN))

PICS['chocolate'] = (
    R(50, 30, 100, 140, 10, '#7A4A2C')
    + ''.join(R(60 + 44 * (i % 2), 40 + 32 * (i // 2), 36, 26, 5, '#93603C', 3.5) for i in range(6))
    + P('M46 128 H154 V164 Q154 176 142 176 H58 Q46 176 46 164 Z', RED) + L('M46 128 L68 140 L90 128 L112 140 L134 128 L154 140', 4))

PICS['basketball'] = (
    C(100, 100, 66, '#FF9447') + L('M34 100 H166 M100 34 V166', 5)
    + L('M56 50 Q84 100 56 150 M144 50 Q116 100 144 150', 5))

PICS['backpack'] = (
    L('M74 54 Q74 24 100 24 Q126 24 126 54', 8) + L('M74 54 Q74 24 100 24 Q126 24 126 54', 3, '#C94A4A')
    + P('M44 76 Q44 50 70 50 H130 Q156 50 156 76 V160 Q156 176 140 176 H60 Q44 176 44 160 Z', RED)
    + P('M64 112 H136 V152 Q136 162 126 162 H74 Q64 162 64 152 Z', '#FF8F8F', 4) + L('M64 128 H136', 4)
    + R(92, 120, 16, 14, 3, YEL, 3.5) + L('M60 72 Q100 64 140 72', 4, '#fff'))

PICS['school'] = (
    R(30, 92, 140, 80, 6, '#FFE3B3') + P('M22 96 L100 46 L178 96 Z', RED) + C(100, 80, 15, WHT, 4)
    + L('M100 72 V80 L106 84', 3.5) + L('M100 46 V20', 4) + P('M100 20 L126 27 L100 34 Z', BLU, 3.5)
    + R(84, 128, 32, 44, 4, '#C98A55') + ''.join(R(x, 110, 24, 22, 3, '#9ED3FF', 3.5) for x in (42, 134))
    + ''.join(R(x, 144, 24, 22, 3, '#9ED3FF', 3.5) for x in (42, 134)))

PICS['teddy'] = (
    C(56, 58, 18, BRN) + C(144, 58, 18, BRN) + C(56, 58, 8, '#E8B68A', 3) + C(144, 58, 8, '#E8B68A', 3)
    + E(100, 150, 46, 34, BRN) + E(100, 154, 24, 18, '#E8B68A', 3.5)
    + C(100, 92, 48, BRN) + E(100, 110, 22, 16, '#E8B68A') + E(100, 104, 8, 6, O, 0) + smile(100, 114, 7)
    + eyes(82, 118, 86, 6.5) + P('M86 136 L100 144 L114 136 L114 152 L100 146 L86 152 Z', RED, 3.5))

PICS['bricks'] = ''.join(
    R(x, y, w, 30, 4, c, 4.5) for (x, y, w, c) in [
        (26, 40, 70, RED), (104, 40, 70, '#E85D5D'), (26, 78, 32, '#E85D5D'), (66, 78, 70, RED), (144, 78, 30, RED),
        (26, 116, 70, RED), (104, 116, 70, '#E85D5D'), (26, 154, 32, RED), (66, 154, 70, '#E85D5D'), (144, 154, 30, '#E85D5D')])

PICS['suitcase'] = (
    L('M78 52 V36 Q78 28 86 28 H114 Q122 28 122 36 V52', 8)
    + R(30, 52, 140, 112, 14, '#C98A55') + R(54, 52, 14, 112, 0, DBR, 4) + R(132, 52, 14, 112, 0, DBR, 4)
    + C(92, 104, 14, YEL, 3.5) + R(100, 120, 24, 16, 4, BLU, 3.5) + C(52, 172, 7, O, 0) + C(148, 172, 7, O, 0))

PICS['jeans'] = (
    P('M56 30 H144 L158 170 H112 L100 84 L88 170 H42 Z', '#5B8FD9') + R(56, 30, 88, 18, 3, '#4A7BC4', 4)
    + L('M100 48 V84', 4) + L('M66 60 Q76 72 90 62 M134 60 Q124 72 110 62', 3.5) + L('M48 156 H86 M114 156 H152', 3.5, '#9DC2F2'))


PICS['gem'] = (
    P('M56 44 H144 L176 82 L100 168 L24 82 Z', '#7FD3F7') + L('M24 82 H176 M56 44 L76 82 L100 44 L124 82 L144 44 M76 82 L100 168 L124 82', 4)
    + P('M60 50 L72 76 L36 78 Z', '#C7EEFF', 0))



def build(name):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">{DEFS}'
           f'<ellipse cx="100" cy="188" rx="58" ry="7" fill="#1B1640" opacity=".10"/>'
           f'<g stroke="{O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">{PICS[name]}</g></svg>')
    open(os.path.join(ROOT, 'img', 'w', name + '.v2.svg'), 'w').write(svg)
    png = subprocess.run(['rsvg-convert', '-w', '384', '-h', '384', '-'], input=svg.encode(), capture_output=True, check=True).stdout
    Image.open(io.BytesIO(png)).save(os.path.join(ROOT, 'img', 'w3', name + '.webp'), 'WEBP', quality=90, method=6)


if __name__ == '__main__':
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import batch2
    PICS.update(batch2.B)
    for n in (sys.argv[1:] or PICS):
        if os.path.exists(os.path.join(ROOT, 'img', 'w', n + '.v1.svg')):
            sys.exit(f'{n}: an older picture already has this name')
        build(n)
    print('built', len(sys.argv[1:] or PICS))
