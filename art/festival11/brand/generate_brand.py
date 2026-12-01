#!/usr/bin/env python3
"""Original Festival11 vector identity. All lettering is project-authored paths.

No fonts, raster references, external images, filters or scripts are required.
Re-running this authoring tool writes only the named new brand asset directory.
"""
from pathlib import Path
import json
import hashlib

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / 'game3d/src/assets/brand/festival11'
INK = '#103247'
DEEP = '#0b2638'
CREAM = '#fffdf1'
GOLD = '#ffdc52'
CORAL = '#ff796c'
CYAN = '#43e4df'

# Hand-built broad, cut-corner sport lettering, not converted font outlines.
GLYPHS = {
 'T': 'M4 0H60V18H40V90H20V18H0V4Z',
 'R': 'M0 0H35Q60 0 60 27Q60 43 43 49L65 90H41L23 53H20V90H0ZM20 17V36H33Q40 36 40 26Q40 17 33 17Z',
 'A': 'M22 0H45L67 90H45L40 68H22L17 90H-3ZM26 50H36L31 25Z',
 'P': 'M0 0H34Q60 0 60 29Q60 58 34 58H20V90H0ZM20 17V40H32Q40 40 40 29Q40 17 32 17Z',
 'E': 'M0 0H57V18H21V34H49V51H21V72H58V90H0Z',
 'Z': 'M0 0H61V17L26 71H61V90H-2V73L34 19H0Z',
 'S': 'M57 4V24Q42 14 28 18Q20 18 20 25Q20 30 34 34L44 38Q62 45 62 62Q62 91 31 92Q13 92-1 84V63Q15 75 29 74Q41 74 41 67Q41 62 27 58L16 54Q-2 48-2 29Q-2 0 29-1Q45-1 57 4Z',
}

def header(view, title):
 return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{view}" role="img" aria-labelledby="brand-title"><title id="brand-title">{title}</title>'

def glyph_defs():
 return ''.join(f'<path id="glyph-{key}" d="{value}"/>' for key, value in GLYPHS.items())

def word(text, name):
 return f'<g id="{name}">' + ''.join(f'<use xlink:href="#glyph-{letter}" x="{i*72}"/>' for i,letter in enumerate(text)) + '</g>'

def star_path(cx=128, cy=121, scale=1):
 pts=[(0,-48),(14,-16),(49,-13),(23,10),(31,45),(0,27),(-31,45),(-23,10),(-49,-13),(-14,-16)]
 return 'M'+' '.join(f'{cx+x*scale:g},{cy+y*scale:g}' for x,y in pts)+'Z'

def mark(include_background=False):
 parts=[]
 if include_background:
  # Full opaque bleed is intentional: the OS supplies the app-icon mask.
  parts.append(f'<rect width="256" height="256" fill="{DEEP}"/>')
  parts.append(f'<path d="M0 218C66 180 166 211 256 165V256H0Z" fill="{INK}"/>')
 parts.append(f'<path d="M43 151C49 218 167 228 215 145" fill="none" stroke="{CORAL}" stroke-width="16" stroke-linecap="round"/>')
 parts.append(f'<g transform="rotate(-11 128 128)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M78 64H181M84 66V180M175 66V180" stroke="{DEEP}" stroke-width="17"/><path d="M78 64H181M84 66V180M175 66V180" stroke="{CREAM}" stroke-width="9"/><path d="M67 181H192" stroke="{DEEP}" stroke-width="26"/><path d="M67 181H192" stroke="{CYAN}" stroke-width="15"/></g>')
 parts.append(f'<path d="{star_path()}" transform="rotate(8 128 121)" fill="{GOLD}" stroke="{DEEP}" stroke-width="9" stroke-linejoin="round"/>')
 parts.append(f'<path d="M101 108L115 104" fill="none" stroke="{CREAM}" stroke-width="7" stroke-linecap="round"/>')
 # Two small highlights live outside the star; no facial details needed at16px.
 parts.append(f'<path d="M49 72L52 80L60 83L52 86L49 94L46 86L38 83L46 80Z" fill="{CREAM}"/><circle cx="211" cy="105" r="5" fill="{CYAN}"/>')
 return ''.join(parts)

def layered_word(name, transform, color, width=11):
 return f'<g transform="{transform}" fill-rule="evenodd" stroke-linejoin="round"><use xlink:href="#{name}" transform="translate(3 7)" fill="{DEEP}" stroke="{DEEP}" stroke-width="{width+4}"/><use xlink:href="#{name}" fill="{color}" stroke="{INK}" stroke-width="{width}" paint-order="stroke fill"/></g>'

def stacked():
 svg=header('0 0 742 332', 'Trapeze Stars')
 svg+='<defs>'+glyph_defs()+word('TRAPEZE','trapeze-word')+word('STARS','stars-word')+'</defs>'
 svg+=f'<path d="M30 295C208 326 444 323 597 260" fill="none" stroke="{INK}" stroke-width="24" stroke-linecap="round"/>'
 svg+=f'<path d="M30 291C208 322 444 319 597 256" fill="none" stroke="{CORAL}" stroke-width="14" stroke-linecap="round"/>'
 svg+='<g transform="translate(526 0) scale(.82)">'+mark()+'</g>'
 svg+=layered_word('trapeze-word','translate(46 53) rotate(-3) skewX(-7)',CREAM,11)
 svg+=layered_word('stars-word','translate(43 173) rotate(-3) skewX(-7) scale(1.4)',GOLD,8)
 return svg+'</svg>\n'

def horizontal():
 svg=header('0 0 1190 255','Trapeze Stars')
 svg+='<defs>'+glyph_defs()+word('TRAPEZE','trapeze-word')+word('STARS','stars-word')+'</defs>'
 svg+='<g transform="translate(0 -1)">'+mark()+'</g>'
 svg+=layered_word('trapeze-word','translate(278 72) rotate(-2) skewX(-7)',CREAM,11)
 svg+=layered_word('stars-word','translate(803 72) rotate(-2) skewX(-7)',GOLD,11)
 svg+=f'<path d="M283 187C555 213 898 212 1152 177" fill="none" stroke="{INK}" stroke-width="21" stroke-linecap="round"/><path d="M283 183C555 209 898 208 1152 173" fill="none" stroke="{CORAL}" stroke-width="12" stroke-linecap="round"/>'
 return svg+'</svg>\n'

def icon():
 return header('0 0 256 256','Trapeze Stars — flying star')+mark(True)+'</svg>\n'

def compact():
 return header('0 0 256 256','Trapeze Stars — flying star')+mark()+'</svg>\n'

def favicon():
 # Deliberately reduce detail; three broad forms still read at16px.
 svg=header('0 0 64 64','Trapeze Stars')
 svg+=f'<rect width="64" height="64" rx="14" fill="{DEEP}"/>'
 svg+=f'<path d="M13 37C17 57 45 55 54 35" fill="none" stroke="{CORAL}" stroke-width="5" stroke-linecap="round"/>'
 svg+=f'<g transform="rotate(-11 32 32)" fill="none" stroke="{CREAM}" stroke-width="2.5" stroke-linecap="round"><path d="M21 16H44M22 17V45M43 17V45"/></g>'
 svg+=f'<path d="M19 46L48 40" stroke="{CYAN}" stroke-width="5" stroke-linecap="round"/>'
 svg+=f'<path d="{star_path(32,30,.25)}" transform="rotate(8 32 30)" fill="{GOLD}" stroke="{DEEP}" stroke-width="2" stroke-linejoin="round"/>'
 return svg+'</svg>\n'

def main():
 OUT.mkdir(parents=True,exist_ok=True)
 files={'wordmark-stacked.svg':stacked(),'wordmark-horizontal.svg':horizontal(),'mark.svg':compact(),'icon-master.svg':icon(),'favicon.svg':favicon()}
 manifest={'schema':1,'kind':'original-project-vector-brand','name':'Trapeze Stars — Flying Star','copyright':'Original project artwork; CC0-1.0','fontDependency':False,'externalResources':False,'filters':False,'palette':{'ink':INK,'deep':DEEP,'cream':CREAM,'gold':GOLD,'coral':CORAL,'cyan':CYAN},'files':{}}
 for name, text in files.items():
  data=text.encode();(OUT/name).write_bytes(data);manifest['files'][name]={'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()}
 (Path(__file__).parent/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
 print(json.dumps({'out':str(OUT),'bytes':sum(v['bytes']for v in manifest['files'].values()),'files':manifest['files']}))

if __name__=='__main__':main()
