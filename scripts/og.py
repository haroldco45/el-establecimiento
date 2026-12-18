# Imagen de vista previa 1200x630 con foto real + texto
from PIL import Image, ImageDraw, ImageFont, ImageOps
im = ImageOps.fit(Image.open('img/hero.jpg').convert('RGB'), (1200, 630))
ov = Image.new('RGBA', (1200, 630), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
for y in range(250, 630):
    d.line([(0, y), (1200, y)], fill=(7, 15, 34, int(235 * (y - 250) / 380)))
im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB'); d = ImageDraw.Draw(im)
B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; R = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
d.text((50, 410), '¿QUÉ ES EL ESTABLECIMIENTO?', font=ImageFont.truetype(B, 62), fill='#facc15')
d.text((52, 495), 'Y la realidad de Colombia en cifras', font=ImageFont.truetype(R, 40), fill='white')
d.text((52, 560), 'el-establecimiento.netlify.app', font=ImageFont.truetype(B, 28), fill='#fde68a')
im.save('img/og.jpg', quality=88)
