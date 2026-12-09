from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
import os
os.makedirs('../logo',exist_ok=True)
RED,BULB,INK,CREAM,FACE,BACK='#c8102e','#ffc629','#1b1114','#fbf6ee','#fffaf0','#f0e2cc'
f=TTFont('node_modules/@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2')
gs=f.getGlyphSet();cmap=f.getBestCmap();upm=f['head'].unitsPerEm;hmtx=f['hmtx']
fa=TTFont('node_modules/@fontsource/archivo/files/archivo-latin-800-normal.woff2')
def aword(text,size,x0,base,track=0):
    g2=fa.getGlyphSet();cm=fa.getBestCmap();u=fa['head'].unitsPerEm;hm=fa['hmtx'];sc=size/u;x=x0;out=[]
    for ch in text:
        g=cm[ord(ch)];pen=SVGPathPen(g2);g2[g].draw(TransformPen(pen,(sc,0,0,-sc,x,base)));out.append(pen.getCommands());x+=hm[g][0]*sc+track
    return ' '.join(out),x
def word(text,size,x0,base,track=0):
    sc=size/upm;x=x0;out=[];pos={}
    for ch in text:
        g=cmap.get(ord(ch)) if ch!='ı' else ('dotlessi' if 'dotlessi' in gs else cmap[ord('ı')] if ord('ı') in cmap else None)
        pen=SVGPathPen(gs);tp=TransformPen(pen,(sc,0,0,-sc,x,base));gs[g].draw(tp)
        pos.setdefault(ch,[]).append((x,hmtx[g][0]*sc))
        out.append(pen.getCommands());x+=hmtx[g][0]*sc+track
    return ' '.join(out),x,pos
def tear(cx,top,w):  # gota/lamparita apuntando arriba
    r=w/2;by=top+w*1.15
    return f'M{cx} {top} C{cx+r*0.35} {top+w*0.45} {cx+r} {by-r*0.55} {cx+r} {by} A{r} {r} 0 0 1 {cx-r} {by} C{cx-r} {by-r*0.55} {cx-r*0.35} {top+w*0.45} {cx} {top}Z'
def face(fill_face=FACE,ink=INK,ruff=FACE,ruffline=INK,outline=False):
    s=[]
    # gola
    # gola: nube ancha de 5 bollos, sin pliegues, con pompón negro
    bumps=[(118,420,50),(184,446,52),(256,456,54),(328,446,52),(394,420,50)]
    s.append(f'<g fill="{ruff}" stroke="{ruffline}" stroke-width="7">'+''.join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x,y,r in bumps)+'</g>')
    s.append(f'<g fill="{ruff}">'+''.join(f'<circle cx="{x}" cy="{y}" r="{r-3.5}"/>' for x,y,r in bumps)+f'<ellipse cx="256" cy="410" rx="150" ry="40"/></g>')
    s.append(f'<clipPath id="fc"><ellipse cx="256" cy="246" rx="132" ry="156"/></clipPath>')
    s.append(f'<ellipse cx="256" cy="246" rx="132" ry="156" fill="{fill_face}"'+(f' stroke="{ink}" stroke-width="7"' if outline else '')+'/>')
    s.append(f'<path clip-path="url(#fc)" d="M90 60H422V168Q256 128 90 168Z" fill="{ink}"/>')
    s.append(f'<g fill="none" stroke="{ink}" stroke-width="9" stroke-linecap="round"><path d="M180 214L228 196"/><path d="M284 196L332 214"/><path d="M184 240Q206 258 228 240"/><path d="M284 240Q306 258 328 240"/></g>')
    s.append(f'<path d="{tear(318,266,34)}" fill="{BULB}"/>')
    s.append(f'<path d="M238 322Q256 312 274 322Q256 338 238 322Z" fill="{RED}"/>')
    s.append(f'<circle cx="256" cy="452" r="22" fill="{ink}"/>')
    return ''.join(s)
def icon(bg=RED,rounded=True,sc=.9):
    rx=' rx="112"' if rounded else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512"{rx} fill="{bg}"/><g transform="translate(256 262) scale({sc}) translate(-256 -300)">{face()}</g></svg>'
open('../logo/pierrot-icon.svg','w').write(icon())
open('../logo/pierrot-icon-square.svg','w').write(icon(rounded=False))
open('../logo/pierrot-icon-android-fg.svg','w').write(icon(rounded=False,sc=.6).replace(f'<rect width="512" height="512" fill="{RED}"/>',''))
# marca sola (sin fondo), para fondos claros
open('../logo/pierrot-mark.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="58 84 396 432">{face(outline=True)}</svg>')
# wordmark
def wm(color=INK,dot=BULB):
    d,w,pos=word('pıerrot',200,0,250)
    ix,iw=pos['ı'][0]
    from fontTools.pens.boundsPen import BoundsPen
    bp=BoundsPen(gs);gs['dotlessi' if 'dotlessi' in gs else cmap[ord('ı')]].draw(bp);x0,y0,x1,y1=bp.bounds;sc=200/upm
    sx=ix+(x0+x1)/2*sc;sw=(x1-x0)*sc;top=250-y1*sc
    tw=sw*0.95;th=tw*1.15+tw/2
    return d,w,f'<path d="{tear(sx,top-th-14,tw)}" fill="{dot}"/>'
d,w,dt=wm()
open('../logo/pierrot-wordmark.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 0 {w+12:.0f} 300"><path d="{d}" fill="{INK}"/>{dt}</svg>')
d2,w2,dt2=wm(color='#fff')
open('../logo/pierrot-wordmark-white.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 0 {w2+12:.0f} 300"><path d="{d2}" fill="#fff"/>{dt2}</svg>')
# lockup horizontal sobre rojo
lock=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {560+w*0.62+60:.0f} 560"><rect width="100%" height="100%" fill="{RED}"/><g transform="translate(30,40) scale(.9)">{face()}</g><g transform="translate(560,190) scale(.62)"><path d="{d2}" fill="#fff"/>{dt2}</g></svg>'
open('../logo/pierrot-lockup.svg','w').write(lock)
print('ok',w)
