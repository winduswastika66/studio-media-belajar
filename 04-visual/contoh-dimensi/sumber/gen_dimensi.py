import re,sys
A='/home/user/studio-media-belajar/04-visual/aset-final/'
k=open(A+'kartu-langkah/KL-LMP-1.svg').read()
i=k.find('<g id="gambar"'); j=k.find('<g id="angka-langkah"')
gambar=k[i:j]
fig=re.search(r'<g class="figur">.*?</g>(?=<|$)',gambar,re.S)
# take whole gambar but drop yellow highlight ellipse (sorot) for video look
gambar_novid=re.sub(r'<ellipse class="sorot"[^>]*/>','',gambar)
gambar_novid=gambar_novid[:gambar_novid.find('<g class="penanda"')]+'</g>'
m=open(A+'movira/movira-ekspresi-penasaran.svg').read()
mi=m[m.find('>',m.find('<svg'))+1:m.rfind('</svg>')]
mi=re.sub(r'<title[^>]*>.*?</title>|<desc[^>]*>.*?</desc>','',mi,flags=re.S)
def figure(x,y,w,h):
    return f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="90 70 660 440" preserveAspectRatio="xMidYMax meet">{gambar_novid}</svg>'
def movir(x,y,w,h):
    return f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="-10 20 320 370">{mi}</svg>'
F='font-family="Nunito, system-ui, sans-serif"'
def feet(cx,cy,s,n,fill="#2b2233"):
    def fp(x,y):return f'<ellipse cx="{x}" cy="{y}" rx="{7*s}" ry="{12*s}" fill="{fill}"/>'+''.join(f'<circle cx="{x+d*s}" cy="{y-17*s-(2*s if d==0 else 0)}" r="{2.6*s}" fill="{fill}"/>' for d in (-5,0,5))
    return fp(cx,cy) if n==1 else fp(cx-10*s,cy)+fp(cx+10*s,cy)
def jejak(x,y,w,h,style):
    cy=y+h*0.42
    if style==1:
        card=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2.4}" fill="#fffdf6" stroke="#2b2233" stroke-width="4"/>'
    elif style==2:
        card=f'<rect x="{x+6}" y="{y+10}" width="{w}" height="{h}" rx="{h/2.4}" fill="#000" opacity=".18"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2.4}" fill="url(#cardg)" stroke="#2b2233" stroke-width="4"/>'
    else:
        card=f'<rect x="{x-8}" y="{y-8}" width="{w+16}" height="{h+16}" rx="{h/2.4+8}" fill="#7df3ff" opacity=".35" filter="url(#glow)"/><rect x="{x+6}" y="{y+10}" width="{w}" height="{h}" rx="{h/2.4}" fill="#000" opacity=".25"/><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{h/2.4}" fill="url(#cardg)" stroke="#ff7a1a" stroke-width="6"/>'
    return card+feet(x+w*0.22,cy,1.3,1)+f'<path d="M{x+w*0.38} {cy}h{w*0.18}m-14 -10l14 10-14 10" fill="none" stroke="#2b2233" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'+feet(x+w*0.75,cy,1.3,2)+f'<text x="{x+w/2}" y="{y+h-18}" text-anchor="middle" {F} font-weight="800" font-size="40" fill="#2b2233">1 → 2</text>'
defs='''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f2ff"/><stop offset="1" stop-color="#f7fbff"/></linearGradient>
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4e3ad"/><stop offset="1" stop-color="#9fcd88"/></linearGradient>
<linearGradient id="cardg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1ead8"/></linearGradient>
<linearGradient id="screen3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6ea"/><stop offset="1" stop-color="#ffe9d1"/></linearGradient>
<linearGradient id="btn3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a4a"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient>
<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></radialGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feOffset dy="10"/><feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="blur6"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="soft"><feGaussianBlur stdDeviation="1.6"/></filter>
</defs>'''
def tv(inner):
    return f'<svg viewBox="-24 -24 1328 768" role="img">{defs}<rect x="-24" y="-24" width="1328" height="768" rx="26" fill="#141019"/><rect x="0" y="0" width="1280" height="720" rx="6" fill="#ffffff"/>{inner}</svg>'
def scene_field(x,y,w,h,shadow=True):
    # perspective field inside video box
    hor=y+h*0.52
    s=f'<g filter="url(#soft)"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="url(#sky)"/>'
    s+=f'<path d="M{x} {hor}H{x+w}V{y+h}H{x}Z" fill="url(#floor)"/>'
    vx=x+w*0.5
    for t in [-1.2,-0.4,0.4,1.2]:
        s+=f'<line x1="{vx+t*w*0.08}" y1="{hor}" x2="{vx+t*w*0.6}" y2="{y+h}" stroke="#ffffff" stroke-opacity=".22" stroke-width="3"/>'
    for f in [0.45]:
        yy=hor+(y+h-hor)*f
        s+=f'<line x1="{x}" y1="{yy}" x2="{x+w}" y2="{yy}" stroke="#ffffff" stroke-opacity=".18" stroke-width="2"/>'
    s+=f'<rect x="{x}" y="{hor-46}" width="{w}" height="46" fill="#efe9dc"/><rect x="{x}" y="{hor-46}" width="{w}" height="6" fill="#e2d8c4"/></g>'
    return s
# ---- Level 1
L1='<rect width="1280" height="720" fill="#f6f2fb"/>'
L1+='<rect x="40" y="60" width="800" height="520" rx="10" fill="#eef4f8" stroke="#2b2233" stroke-width="4"/>'
L1+=figure(120,150,700,420)
L1+=f'<rect x="52" y="72" width="92" height="36" rx="6" fill="#17646b"/><text x="98" y="98" text-anchor="middle" {F} font-weight="800" font-size="24" fill="#fff">V-03</text>'
L1+=f'<text x="64" y="160" {F} font-weight="800" font-size="64" fill="#2b2233">Melompat</text>'
L1+=f'<rect x="900" y="16" width="360" height="52" rx="10" fill="#dcd5e6" stroke="#2b2233" stroke-width="3"/><text x="1080" y="50" text-anchor="middle" {F} font-weight="700" font-size="24" fill="#2b2233">Guru: Ulang · Lambat · Sudut</text>'
L1+=jejak(920,330,320,210,1)
L1+=f'<rect y="660" width="1280" height="60" fill="#2b2233"/><text x="640" y="700" text-anchor="middle" {F} font-weight="700" font-size="30" fill="#fff">Ini melompat.</text>'
# ---- Level 2
L2='<rect width="1280" height="720" fill="#f3eefb"/><rect width="1280" height="720" fill="url(#vig)" opacity=".5"/>'
L2+='<g filter="url(#sh)"><clipPath id="vb2"><rect x="40" y="60" width="800" height="520" rx="22"/></clipPath><g clip-path="url(#vb2)">'+scene_field(40,60,800,520)
L2+='<ellipse cx="420" cy="546" rx="120" ry="16" fill="#1b3a12" opacity=".35" filter="url(#blur6)"/>'+figure(120,150,700,420)+'<rect x="40" y="60" width="800" height="520" fill="url(#vig)"/></g><rect x="40" y="60" width="800" height="520" rx="22" fill="none" stroke="#2b2233" stroke-width="4"/></g>'
L2+=f'<rect x="62" y="80" width="250" height="64" rx="32" fill="#ffffff" opacity=".92"/><text x="187" y="124" text-anchor="middle" {F} font-weight="800" font-size="40" fill="#1d2433">Melompat</text>'
L2+=''.join(f'<g filter="url(#sh)"><rect x="{x}" y="16" width="112" height="52" rx="26" fill="#ffffff" stroke="#2b2233" stroke-width="3"/><text x="{x+56}" y="50" text-anchor="middle" {F} font-weight="800" font-size="22" fill="#2b2233">{t}</text></g>' for x,t in [(900,'Ulang'),(1024,'Lambat'),(1148,'Sudut')])
L2+=jejak(920,330,320,210,2)
L2+=f'<rect x="200" y="606" width="880" height="64" rx="32" fill="#2b2233" opacity=".88"/><text x="640" y="649" text-anchor="middle" {F} font-weight="700" font-size="32" fill="#fff">Ini melompat.</text>'
# ---- Level 3
L3='<rect width="1280" height="720" fill="url(#screen3)"/>'
L3+=f'<rect width="1280" height="80" fill="#1d2433"/><text x="34" y="52" {F} font-weight="800" font-size="30" fill="#ffffff">PJOK Gerak Ceria</text><text x="300" y="52" {F} font-weight="700" font-size="22" fill="#ffc928">Misi 2 · Pertemuan 2</text>'
for n in range(6):
    cx=820+n*62; lit=n<2; blink=n==2
    pts=' '.join(f'{cx+ (22 if i%2==0 else 17)*__import__("math").cos(i*3.14159/8):.1f},{40+(22 if i%2==0 else 17)*__import__("math").sin(i*3.14159/8):.1f}' for i in range(16))
    L3+=f'<polygon points="{pts}" fill="{"#ffc928" if lit else "#3a4357"}" stroke="{"#ff7a1a" if blink else "#0d1119"}" stroke-width="{4 if blink else 2}"/>'
L3+='<g filter="url(#sh)"><clipPath id="vb3"><rect x="40" y="104" width="820" height="480" rx="28"/></clipPath><g clip-path="url(#vb3)">'+scene_field(40,104,820,480)
L3+='<ellipse cx="430" cy="562" rx="120" ry="16" fill="#1b3a12" opacity=".35" filter="url(#blur6)"/>'+figure(130,200,700,370)+'<rect x="40" y="104" width="820" height="480" fill="url(#vig)"/></g><rect x="40" y="104" width="820" height="480" rx="28" fill="none" stroke="#ff7a1a" stroke-width="6"/></g>'
L3+=f'<rect x="64" y="124" width="250" height="64" rx="32" fill="#ffffff" opacity=".92"/><text x="189" y="168" text-anchor="middle" {F} font-weight="800" font-size="40" fill="#1d2433">Melompat</text>'
L3+=''.join(f'<g filter="url(#sh)"><rect x="{x}" y="604" width="150" height="70" rx="35" fill="url(#btn3)" stroke="#c9560a" stroke-width="3"/><text x="{x+75}" y="649" text-anchor="middle" {F} font-weight="800" font-size="26" fill="#fff">{t}</text></g>' for x,t in [(70,'↺ Ulang'),(236,'🐢 Lambat'),(402,'↔ Sudut')])
L3+=jejak(904,200,330,215,3)
L3+=f'<text x="1069" y="182" text-anchor="middle" {F} font-weight="800" font-size="24" fill="#c9560a">Jejak melompat</text>'
L3+=movir(1040,420,230,265)
L3+=f'<g filter="url(#sh)"><path d="M890 470h170q18 0 18 18v58q0 18-18 18h-120l-24 22 4-22h-30q-18 0-18-18v-58q0-18 18-18z" fill="#ffffff" stroke="#1d2433" stroke-width="3"/><text x="975" y="518" text-anchor="middle" {F} font-weight="800" font-size="22" fill="#1d2433">Lihat</text><text x="975" y="546" text-anchor="middle" {F} font-weight="800" font-size="22" fill="#1d2433">jejaknya!</text></g>'
L3+=f'<rect x="580" y="610" width="280" height="58" rx="29" fill="#1d2433" opacity=".9"/><text x="720" y="648" text-anchor="middle" {F} font-weight="700" font-size="28" fill="#fff">Ini melompat.</text>'
html=open('/tmp/claude-0/-home-user-studio-media-belajar/fc1f607f-4ba9-50f7-89ef-2f597f43bb57/scratchpad/dimensi_tpl.html').read()
html=html.replace('%%L1%%',tv(L1)).replace('%%L2%%',tv(L2)).replace('%%L3%%',tv(L3))
open('/home/user/studio-media-belajar/04-visual/contoh-dimensi/contoh-dimensi.html','w').write(html)
print(len(html))
