"""scene.py out.png samples [az el]: contract page with a highlighted clause, risk card in front."""
import bpy,sys,math
from mathutils import Vector
a=sys.argv[sys.argv.index("--")+1:]; out=a[0]; samples=int(a[1]); az=float(a[2]) if len(a)>2 else 14; el=float(a[3]) if len(a)>3 else 8; W=int(a[4]) if len(a)>4 else 1000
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
paper=mat("paper","#f4f1e8",.75); bar=mat("bar","#c9c5b8",.8); ink=mat("ink","#1a1a1a",.7); hl=mat("hl","#ffcf24",.5,.25)
card=mat("card","#1b2130",.35,0,.4); red=mat("red","#e5343a",.4,.5); white=mat("white","#ffffff",.5,.7); grey=mat("grey","#aeb8cc",.5,.45); green=mat("green","#3fd08a",.4,.7)
# contract page
pg=bpy.data.objects.new("pg",None); sc.collection.objects.link(pg)
slab("page",0,5.6,4.3,6.2,.05,0,.06,paper,pg)
def bars(z,ws):
    for w in ws: slab("b",.42,z,3.46*w,.1,.012,-.034,.045,bar,pg); z-=.225
    return z
bars(5.16,(.5,1,.94,.72))
lines=["The Distributor shall not order","or purchase Products from any","source other than the Company."]
z=4.0
for i,l in enumerate(lines):
    t=text(l,.42,z-.02,-.052,.272,ink,SER,pg); bpy.context.view_layer.update(); w=t.dimensions.x
    slab("h",.34,z+.235,w+.18,.335,.012,-.034,.03,hl,pg); z-=.36
bars(z+.05,(1,.96,.88,.6)); bars(z-1.05,(1,.92,.97,.5))
# risk card
cd=bpy.data.objects.new("cd",None); sc.collection.objects.link(cd); cd.location=(3.55,-1.0,4.12); cd.rotation_euler=(0,0,math.radians(-6))
slab("rim",-.025,.025,4.62,2.87,.1,.03,.18,mat("rim","#5d6b8c",.4,.25),cd); slab("card",0,0,4.57,2.82,.12,0,.16,card,cd)
slab("pill",.3,-.28,.92,.36,.05,-.075,.18,red,cd); text("High",.53,-.555,-.135,.25,white,BLD,cd)
text("Exclusivity and competition",1.4,-.54,-.075,.24,grey,SAN,cd)
text("The Distributor is prohibited from\nordering or purchasing Products\nfrom any source other than\nthe Company.",.3,-1.0,-.075,.29,white,BLD,cd,1.08)
k=bpy.data.curves.new("tick",'CURVE'); k.dimensions='3D'; k.bevel_depth=.032; k.bevel_resolution=4; s=k.splines.new('POLY'); s.points.add(2)
for i,p in enumerate(((0,0),(.09,-.1),(.27,.14))): s.points[i].co=(p[0],0,p[1],1)
o=bpy.data.objects.new("tick",k); k.materials.append(green); sc.collection.objects.link(o); o.parent=cd; o.location=(.32,-.1,-2.44)
text("Quote found in the contract, page 6",.74,-2.53,-.075,.225,green,SAN,cd)
# floor+backdrop, lights
dark=mat("dark","#101218",.55)
bpy.ops.mesh.primitive_plane_add(size=60,location=(3,0,-.62)); bpy.context.object.data.materials.append(dark)
bpy.ops.mesh.primitive_plane_add(size=60,location=(3,9,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(dark)
def area(loc,to,p,size,col="#ffffff"):
    l=bpy.data.lights.new("a",'AREA'); l.energy=p; l.size=size; l.color=lin(col)[:3]; o=bpy.data.objects.new("a",l); sc.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
C=Vector((4.15,-.4,3.42))
area((-3,-9,8),C,1500,4); area((11,-5,6),C,260,3,"#cfdcff"); area((4,6,9),(4,9,3),500,5,"#8fa8ff")
w=bpy.data.worlds.new("w"); sc.world=w; w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.02,.022,.03,1)
cam=bpy.data.objects.new("cam",bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera=cam; cam.data.lens=70
d=18.4; A,E=math.radians(az),math.radians(el); cam.location=C+Vector((d*math.sin(A)*math.cos(E),-d*math.cos(A)*math.cos(E),d*math.sin(E))); cam.rotation_euler=(C-cam.location).to_track_quat('-Z','Y').to_euler()
r=sc.render; r.engine='CYCLES'; r.resolution_x=W; r.resolution_y=round(W*.562); r.filepath=out; sc.cycles.samples=samples; sc.cycles.use_denoising=True; sc.view_settings.view_transform='Standard'
pr=bpy.context.preferences.addons['cycles'].preferences
for t in ('OPTIX','CUDA'):
    try:
        pr.compute_device_type=t; pr.get_devices(); [setattr(x,'use',x.type!='CPU') for x in pr.devices]; sc.cycles.device='GPU'; break
    except Exception as e: print(e)
bpy.ops.render.render(write_still=True)
