import sys, base64, io, segno
from PIL import Image, ImageDraw
url, logo_path, out = sys.argv[1], sys.argv[2], sys.argv[3]
COLOR='#14259B'; QUIET=4; FRAC=0.30
qr=segno.make(url, error='h', boost_error=False)
m=[list(r) for r in qr.matrix]; n=len(m)
logo=Image.open(logo_path).convert('RGBA'); ar=logo.width/logo.height
w=round(n*0.44); w+=(n-w)%2; bx=(n-w)//2
hgt=round((w-1.2)/ar+1.2); hgt+=(n-hgt)%2; by=(n-hgt)//2
total=n+2*QUIET
pad=0.6; lw=w-2*pad; lh=lw/ar
def dark(r,c): return m[r][c] and not (by<=r<by+hgt and bx<=c<bx+w)
# PNG
S=4096//total; px=S*total
img=Image.new('RGB',(px,px),'white'); d=ImageDraw.Draw(img)
for r in range(n):
  for c in range(n):
    if dark(r,c): d.rectangle([(c+QUIET)*S,(r+QUIET)*S,(c+QUIET+1)*S-1,(r+QUIET+1)*S-1],fill=COLOR)
L=logo.resize((round(lw*S),round(lh*S)),Image.LANCZOS)
img.paste(L,(round((bx+QUIET+pad)*S),round((by+QUIET+(hgt-lh)/2)*S)),L)
img.save(out+'.png',dpi=(600,600))
# SVG
p=''.join(f'M{c+QUIET} {r+QUIET}h1v1h-1z' for r in range(n) for c in range(n) if dark(r,c))
buf=io.BytesIO(); logo.save(buf,'PNG'); b64='data:image/png;base64,'+base64.b64encode(buf.getvalue()).decode()
svg=(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {total} {total}" width="1024" height="1024" shape-rendering="crispEdges">'
 f'<rect width="100%" height="100%" fill="#fff"/><path fill="{COLOR}" d="{p}"/>'
 f'<image x="{bx+QUIET+pad}" y="{by+QUIET+(hgt-lh)/2:.3f}" width="{lw}" height="{lh:.3f}" xlink:href="{b64}" href="{b64}"/></svg>')
open(out+'.svg','w').write(svg)
print('version',qr.version,'modules',n,'png px',px)
