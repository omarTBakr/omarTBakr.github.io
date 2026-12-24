"""Shared helpers: colours, slabs, text, lights, camera. Every scene but legal.py runs this file first."""
import bpy,sys,math
from mathutils import Vector
a=sys.argv[sys.argv.index("--")+1:]; out=a[0]; samples=int(a[1]); W=int(a[2]) if len(a)>2 else 1000
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
def lin(h): 
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
def mat(n,h,rough=.6,emit=0,coat=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value=lin(h); b.inputs["Roughness"].default_value=rough
    if emit: b.inputs["Emission Color"].default_value=lin(h); b.inputs["Emission Strength"].default_value=emit
    if coat: b.inputs["Coat Weight"].default_value=coat; b.inputs["Coat Roughness"].default_value=.15
    return m
def slab(n,x,z,w,h,d,y,r,m,par=None):
    """rounded slab, front face at -y; x,z is the top-left corner"""
    c=bpy.data.curves.new(n,'CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; s=c.splines.new('POLY'); P=[]
    for cx,cy,t in ((w-r,-r,0),(r,-r,90),(r,-h+r,180),(w-r,-h+r,270)):
        for k in range(9):
            q=math.radians(t+k*90/8); P.append((cx+r*math.cos(q),cy+r*math.sin(q)))
    s.points.add(len(P)-1)
    for i,p in enumerate(P): s.points[i].co=(*p,0,1)
    s.use_cyclic_u=True; c.extrude=d/2; c.bevel_depth=min(.012,d*.3); c.bevel_resolution=3
    o=bpy.data.objects.new(n,c); o.data.materials.append(m); sc.collection.objects.link(o); o.rotation_euler=(math.pi/2,0,0); o.location=(x,y,z); o.parent=par; return o
F={}
def font(p): 
    F.setdefault(p,bpy.data.fonts.load(p)); return F[p]
SER="/usr/share/fonts/liberation-serif-fonts/LiberationSerif-Regular.ttf"
import glob
def pick(*g):
    for x in g:
        r=glob.glob(x,recursive=True)
        if r: return r[0]
SER=pick("/usr/share/fonts/**/LiberationSerif-Regular.ttf","/usr/share/fonts/**/*Serif*Regular*.ttf"); SAN=pick("/usr/share/fonts/**/LiberationSans-Regular.ttf","/usr/share/fonts/**/DejaVuSans.ttf"); BLD=pick("/usr/share/fonts/**/LiberationSans-Bold.ttf","/usr/share/fonts/**/DejaVuSans-Bold.ttf")
def text(t,x,z,y,size,m,f,par=None,lead=1.25):
    c=bpy.data.curves.new("t",'FONT'); c.body=t; c.size=size; c.font=font(f); c.space_line=lead; c.extrude=.002
    o=bpy.data.objects.new("t",c); c.materials.append(m); sc.collection.objects.link(o); o.rotation_euler=(math.pi/2,0,0); o.location=(x,y,z); o.parent=par; return o

def empty(loc=(0,0,0),rot=(0,0,0)):
    o=bpy.data.objects.new("e",None); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=[math.radians(x) for x in rot]; return o
def area(loc,to,p,size,col="#ffffff"):
    l=bpy.data.lights.new("a",'AREA'); l.energy=p; l.size=size; l.color=lin(col)[:3]; o=bpy.data.objects.new("a",l); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()

def studio(z=0,back=9,col="#101218"):
    m=mat("dark",col,.55)
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,z)); bpy.context.object.data.materials.append(m)
    if back: bpy.ops.mesh.primitive_plane_add(size=200,location=(0,back,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(m)
def shoot(C,az,el,d,lens=70,bg=(.02,.022,.03),aspect=.562):
    w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(*bg,1)
    C=Vector(C); cam=bpy.data.objects.new("cam",bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera=cam; cam.data.lens=lens; cam.data.clip_end=1000
    A,E=math.radians(az),math.radians(el); cam.location=C+Vector((d*math.sin(A)*math.cos(E),-d*math.cos(A)*math.cos(E),d*math.sin(E))); cam.rotation_euler=(C-cam.location).to_track_quat('-Z','Y').to_euler()
    r=sc.render; r.engine='CYCLES'; r.resolution_x=W; r.resolution_y=round(W*aspect); r.filepath=out; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.view_settings.view_transform='Standard'
    pr=bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX','CUDA'):
        try: pr.compute_device_type=t; pr.get_devices(); [setattr(x,'use',x.type!='CPU') for x in pr.devices]; sc.cycles.device='GPU'; break
        except Exception as e: print(e)
    bpy.ops.render.render(write_still=True)
