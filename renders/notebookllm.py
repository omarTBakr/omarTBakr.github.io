import os; HERE=os.path.dirname(os.path.abspath(__file__))+"/"; exec(open(HERE+"lib.py").read())
D=HERE+"assets/"
AZ=float(a[3]); EL=float(a[4])
def pic(f,x,z,w,h,y,par,e=.95,alpha=False):
    im=bpy.data.images.load(D+f); me=bpy.data.meshes.new("p"); me.from_pydata([(x,y,z-h),(x+w,y,z-h),(x+w,y,z),(x,y,z)],[],[(0,1,2,3)]); uv=me.uv_layers.new()
    for q,c in zip(uv.data,((0,0),(1,0),(1,1),(0,1))): q.uv=c
    m=bpy.data.materials.new("pm"); m.use_nodes=True; nt=m.node_tree; t=nt.nodes.new("ShaderNodeTexImage"); t.image=im; b=nt.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value=(0,0,0,1); b.inputs["Roughness"].default_value=.9; b.inputs["Specular IOR Level"].default_value=0
    nt.links.new(t.outputs[0],b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value=e
    if alpha: nt.links.new(t.outputs[1],b.inputs["Alpha"])
    me.materials.append(m); o=bpy.data.objects.new("p",me); sc.collection.objects.link(o); o.parent=par
white=mat("w","#ffffff",.5,.7); ink=mat("i","#14161c",.6); grey=mat("g","#667085",.6); blue=mat("bl","#3b5bdb",.4,.4); paper=mat("p","#fcfcfd",.55,.1); dk=mat("d","#1a2030",.35,0,.4); rim=mat("rm","#7089f5",.35,.5); hl=mat("hl","#ffd43b",.5,.4)
cols={"PDF":"#d8332f","XLSX":"#13855c","PPT":"#c8431b","IMG":"#7a45c9","VIDEO":"#d8332f","WEB":"#2f6fb5"}
def glow(pts,c,r=.03,e=3):
    k=bpy.data.curves.new("k",'CURVE'); k.dimensions='3D'; k.bevel_depth=r; k.bevel_resolution=4; s=k.splines.new('BEZIER'); s.bezier_points.add(1); A,B=map(Vector,pts); s.bezier_points[0].co=A; s.bezier_points[1].co=B; dx=(B.x-A.x)*.5
    for p in s.bezier_points: p.handle_right=p.co+Vector((dx,0,0)); p.handle_left=p.co-Vector((dx,0,0))
    k.materials.append(mat("gl",c,.4,e)); o=bpy.data.objects.new("k",k); sc.collection.objects.link(o)
# sources
N=Vector((-1.15,.4,4.7))
S=[("PDF","northwind_report.pdf"),("XLSX","sales.xlsx"),("PPT","strategy.pptx"),("IMG","revenue_chart.png"),("VIDEO","Me at the zoo"),("WEB","Arabic article")]
for i,(t,n) in enumerate(S):
    r,c=divmod(i,2); x=-8.35+c*2.42; y=-.2-.5*c; z=8.75-r*2.35
    e=empty((x,y,z),(0,0,14)); slab("t",0,0,2.12,2.02,.12,0,.18,paper,e)
    slab("b",.16,-.16,.24+.19*len(t),.42,.05,-.075,.09,mat("c"+t,cols[t],.45,.3),e); text(t,.27,-.46,-.12,.25,white,BLD,e)
    line=mat("lb","#c4cad6",.7)
    if t=="IMG": pic("a_chart.png",.3,-.68,1.5,.8,-.08,e,.95)
    elif t=="VIDEO":
        slab("v",.36,-.68,1.4,.82,.02,-.075,.12,dk,e); m=bpy.data.meshes.new("tr"); m.from_pydata([(.92,-.1,-.88),(.92,-.1,-1.3),(1.28,-.1,-1.09)],[],[(0,1,2)]); m.materials.append(white); o=bpy.data.objects.new("tr",m); sc.collection.objects.link(o); o.parent=e
    elif t=="WEB":
        pic("a_ar.png",.14,-.72,1.84,.54,-.075,e,1,True)
        for k in range(2): slab("l",.3,-1.28-.16*k,(1.5,1.1)[k],.07,.01,-.07,.03,line,e)
    elif t=="XLSX":
        for k in range(3):
            for q in range(3): slab("ce",.3+q*.52,-.72-k*.27,.48,.22,.01,-.07,.02,mat("cc","#bfe3d2" if k else "#13855c",.6),e)
    elif t=="PPT":
        slab("sl",.36,-.7,1.4,.8,.02,-.07,.06,mat("sm","#f6d5c8",.6),e); slab("s2",.5,-.86,.8,.12,.02,-.09,.03,mat("sn","#c8431b",.5),e)
        for k in range(2): slab("s3",.5,-1.1-.15*k,(1.05,.9)[k],.07,.02,-.09,.03,mat("so","#d99a83",.5),e)
    else:
        for k,wd in enumerate((1.5,1.35,1.5,1.0)): slab("l",.3,-.74-.2*k,wd,.09,.01,-.07,.04,hl if k==1 else line,e)
    text(n,.16,-1.85,-.075,.19,ink,SAN,e)
    glow(((x+1.1,y+.35,z-1),(N.x-1.0,N.y+.25,N.z-.6+.12*(2-r))),cols[t],.022,2.5)
# notebook: two pages in a V
b=empty((N.x,.6,3.1),(-38,0,0))
for sg in (-1,1):
    h=empty((0,0,0),(0,0,sg*14)); h.parent=b
    slab("cov",0 if sg>0 else -2.05,3.0,2.05,3.1,.1,.09,.1,blue,h)
    for k in range(3): slab("pg",.03 if sg>0 else -1.93,2.93,1.9-.03*k,2.94,.05,-.05*k,.06,paper,h)
    for k in range(6): slab("ln",(.25 if sg>0 else -1.72),2.55-k*.4,(1.5,1.3,1.45,1.1,1.5,.9)[k],.1,.012,-.135,.04,hl if (sg<0 and k==2) else mat("lb","#cdd3df",.7),h)
pic("a_logo.png",-1.15,1.15,2.3,2.3,0,empty((N.x,-.2,7.55)),1.5,True)
l=bpy.data.lights.new("p",'POINT'); l.energy=260; l.color=(.35,.5,1); l.shadow_soft_size=.6; o=bpy.data.objects.new("p",l); o.location=(N.x,-.9,5.6); sc.collection.objects.link(o)
# outputs
def frame(f,x,z,w,h,y,rz,rc=rim):
    e=empty((x,y,z),(0,0,rz)); slab("r",-.06,.06,w+.12,h+.12,.1,0,.12,rc,e); pic(f,0,0,w,h,-.075,e)
soft=mat("r2","#c4cad6",.5)
frame("a_slide.png",1.55,9.35,4.0,2.245,.6,-8); frame("a_info.png",6.0,9.0,1.75,3.7,.1,-12); frame("a_map.png",1.35,6.65,1.42,2.6,.9,-8,soft); frame("a_quiz.png",3.15,6.65,2.45,2.45*300/276,.5,-9,soft)
for tx,tz,c in ((1.5,8.4,"#8da2f4"),(1.3,5.6,"#8da2f4"),(1.0,3.6,"#ffd43b")): glow(((N.x+1.0,N.y+.2,N.z-.3),(tx,.75 if tz>4 else -1.6,tz)),c,.03,3)
# voice
bpy.ops.mesh.primitive_uv_sphere_add(radius=.62,location=(-3.6,-2.6,1.7),segments=48,ring_count=32); o=bpy.context.object; o.data.shade_smooth(); o.data.materials.append(mat("orb","#a24bf0",.2,.9,.6))
for i,h in enumerate((.25,.5,.85,.45,1.05,.6,.9,.4,.6,.25)): slab("wv",-2.75+i*.22,1.7+h/2,.11,h,.08,-2.6,.05,mat("wm","#c78bff",.4,1.2))
# answer
q=empty((.95,-2.9,4.5),(0,0,-6)); slab("q",0,0,6.0,.92,.1,0,.32,blue,q); text("What were the company's returns this year?",.34,-.57,-.075,.286,white,BLD,q)
c=empty((.55,-3.1,3.3),(0,0,-6)); slab("r",-.05,.05,6.7,2.8,.1,.03,.25,rim,c); slab("c",0,0,6.6,2.7,.14,0,.22,paper,c); text("Returns fell to 3.1 percent of\norders this year, down from\n4.6 percent the year before",.36,-.68,-.085,.4,ink,BLD,c,1.2)
slab("ch",5.62,-1.38,.56,.46,.05,-.085,.12,blue,c); text("1",5.81,-1.73,-.14,.32,white,BLD,c)
slab("pd",.36,-1.98,.72,.42,.04,-.085,.08,mat("rd","#d8332f",.45,.3),c); text("PDF",.46,-2.28,-.13,.22,white,BLD,c); text("northwind_report.pdf",1.22,-2.29,-.085,.25,grey,SAN,c)
studio(0,8); area((-5,-12,11),(0,0,5),1500,6); area((7,-14,7),(3.5,-3,2.5),1300,4); area((0,5,12),(0,8,5),1100,7,"#6f8cff")
shoot((-.3 if AZ>-5 else -.55,-.6,4.8),AZ,EL,35.5 if AZ>-5 else 36.5,70,(.012,.015,.026),.625)
