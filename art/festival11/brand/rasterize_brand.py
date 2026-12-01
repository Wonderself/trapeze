#!/usr/bin/env python3
"""CPU librsvg/cairo raster export; no browser, WebGL or new dependency."""
import ctypes as C
import ctypes.util
from pathlib import Path
import sys

def render(source, target, width, height, view_width, view_height, background=None):
 rsvg=C.CDLL(ctypes.util.find_library('rsvg-2'))
 cairo=C.CDLL(ctypes.util.find_library('cairo'))
 gobject=C.CDLL(ctypes.util.find_library('gobject-2.0'))
 rsvg.rsvg_handle_new_from_data.argtypes=[C.c_void_p,C.c_size_t,C.c_void_p]
 rsvg.rsvg_handle_new_from_data.restype=C.c_void_p
 rsvg.rsvg_handle_render_cairo.argtypes=[C.c_void_p,C.c_void_p]
 rsvg.rsvg_handle_render_cairo.restype=C.c_int
 cairo.cairo_image_surface_create.argtypes=[C.c_int,C.c_int,C.c_int]
 cairo.cairo_image_surface_create.restype=C.c_void_p
 cairo.cairo_create.argtypes=[C.c_void_p];cairo.cairo_create.restype=C.c_void_p
 cairo.cairo_set_source_rgba.argtypes=[C.c_void_p,C.c_double,C.c_double,C.c_double,C.c_double]
 cairo.cairo_paint.argtypes=[C.c_void_p]
 cairo.cairo_scale.argtypes=[C.c_void_p,C.c_double,C.c_double]
 cairo.cairo_surface_write_to_png.argtypes=[C.c_void_p,C.c_char_p]
 cairo.cairo_surface_write_to_png.restype=C.c_int
 cairo.cairo_destroy.argtypes=[C.c_void_p]
 cairo.cairo_surface_destroy.argtypes=[C.c_void_p]
 gobject.g_object_unref.argtypes=[C.c_void_p]
 data=Path(source).read_bytes();buffer=C.create_string_buffer(data)
 handle=rsvg.rsvg_handle_new_from_data(buffer,len(data),None)
 if not handle:raise RuntimeError('Invalid SVG')
 surface=cairo.cairo_image_surface_create(0,width,height)
 context=cairo.cairo_create(surface)
 if background:
  rgb=tuple(int(background[i:i+2],16)/255 for i in (1,3,5))
  cairo.cairo_set_source_rgba(context,*rgb,1);cairo.cairo_paint(context)
 cairo.cairo_scale(context,width/view_width,height/view_height)
 if not rsvg.rsvg_handle_render_cairo(handle,context):raise RuntimeError('SVG render failed')
 Path(target).parent.mkdir(parents=True,exist_ok=True)
 status=cairo.cairo_surface_write_to_png(surface,str(target).encode())
 cairo.cairo_destroy(context);cairo.cairo_surface_destroy(surface);gobject.g_object_unref(handle)
 if status:raise RuntimeError('PNG export failed: '+str(status))

if __name__=='__main__':
 if len(sys.argv)<7:raise SystemExit('SVG PNG WIDTH HEIGHT VIEW_WIDTH VIEW_HEIGHT [#background]')
 render(sys.argv[1],sys.argv[2],*[int(x)for x in sys.argv[3:7]],sys.argv[7]if len(sys.argv)>7 else None)
