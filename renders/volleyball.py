import os; HERE=os.path.dirname(os.path.abspath(__file__))+"/"; exec(open(HERE+"lib.py").read())

import numpy as np
P=[(0,480,235,557,392,'spiking'),(1,582,248,629,408,'blocking'),(2,593,244,644,411,'blocking'),(3,751,456,860,591,'standing'),(4,773,344,822,463,'standing'),(5,942,469,1031,613,'standing'),(6,1172,444,1237,593,'standing'),(7,444,352,497,507,'standing'),(8,395,395,455,522,'standing'),(9,386,432,460,575,'standing'),(10,328,334,383,468,'standing'),(11,195,379,244,520,'standing')]
# picture -> court metres, from four court-line points seen in the frame (approximate)
k=1000/1126; src=[(202,320),(945,320),(165,500),(612,500)]; dst=[(-3,9),(9,9),(-3,0),(3,0)]
A=[];b=[]
for (x,y),(X,Y) in zip(src,dst): A+=[[x,y,1,0,0,0,-X*x,-X*y],[0,0,0,x,y,1,-Y*x,-Y*y]]; b+=[X,Y]
H=np.append(np.linalg.solve(np.array(A,float),b),1).reshape(3,3)
def court(x,y): q=H@[(x-154)*k,(y-73)*k,1]; return q[0]/q[2],q[1]/q[2]
wood=mat("wood","#c9743a",.5); sea=mat("sea","#1f3a5f",.6); line=mat("line","#f5f5f0",.5); steel=mat("steel","#9aa3b2",.3); net=mat("net","#e9edf5",.6); tape=mat("tape","#ffffff",.5,.2)
def box(x,y,z,sx,sy,sz,m): bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z)); o=bpy.context.object; o.scale=(sx,sy,sz); o.data.materials.append(m); return o
box(0,4.5,-.03,26,17,.02,sea); box(0,4.5,-.015,18,9,.03,wood)
for x in(-9,-3,0,3,9): box(x,4.5,.004,.07,9.07,.006,line)
for y in(0,9): box(0,y,.004,18.07,.07,.006,line)
for y in(-.6,9.6): bpy.ops.mesh.primitive_cylinder_add(radius=.06,depth=2.55,location=(0,y,1.27)); bpy.context.object.data.materials.append(steel)
for i in range(11): box(0,4.5,1.43+i*.1,.012,10.2,.012,net)
for i in range(69): box(0,-.6+i*.15,1.93,.01,.01,1.0,net)
box(0,4.5,2.43,.03,10.2,.07,tape); box(0,4.5,1.43,.03,10.2,.04,tape)
def limb(a,b,r,m):
    a,b=Vector(a),Vector(b); d=b-a; bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d.length,location=(a+b)/2,vertices=20); o=bpy.context.object; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); o.data.materials.append(m)
    for p in(a,b): bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=p,segments=20,ring_count=12); bpy.context.object.data.materials.append(m)
def man(x,y,f,kind,m,sk,sh):
    def q(a,b,c): return (x+f*a,y+b,z+c)
    z=.55 if kind!='standing' else 0
    if kind=='standing': feet=[(-.1,-.28,.08),(.12,.28,.08)]; knee=[(.22,-.26,.48),(.32,.26,.48)]; hip=.86; ch=(.22,1.38)
    else: feet=[(-.3,-.14,.05),(-.22,.14,.0)]; knee=[(.02,-.13,.5),(.05,.13,.46)]; hip=.95; ch=(.05,1.5)
    for s,(a,c) in zip((-1,1),zip(feet,knee)): limb(q(*a),q(*c),.075,sk); limb(q(*c),q(0,s*.13,hip),.1,sh)
    limb(q(0,0,hip+.05),q(ch[0],0,ch[1]),.19,m)
    for s in(-1,1):
        S=(ch[0],s*.25,ch[1]+.08)
        if kind=='blocking': e,w=(ch[0]+.05,s*.24,ch[1]+.42),(ch[0]+.14,s*.17,ch[1]+.78)
        elif kind=='spiking': e,w=((-.12,.3,ch[1]+.42),(.18,.3,ch[1]+.8)) if s==1 else ((.3,-.3,ch[1]+.25),(.55,-.25,ch[1]+.5))
        else: e,w=(ch[0]+.16,s*.33,ch[1]-.22),(ch[0]+.46,s*.2,ch[1]-.16)
        limb(q(*S),q(*e),.062,m if kind=='standing' else sk); limb(q(*e),q(*w),.055,sk)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.15,location=q(ch[0]+.06,0,ch[1]+.4),segments=28,ring_count=16); bpy.context.object.data.materials.append(sk)
T={-1:(mat("a","#ffab1f",.45,.12),mat("as","#ffd58a",.5),mat("ash","#b86a00",.5)),1:(mat("b","#3f86ff",.45,.12),mat("bs","#a9caff",.5),mat("bsh","#174a9e",.5))}
for i,x1,y1,x2,y2,kd in P:
    X,Y=court((x1+x2)/2,y2)
    if kd=='spiking': X,Y=-1.0,6.7
    if kd=='blocking': X,Y=.5,(6.2 if i==1 else 7.2)
    t=-1 if i in(0,7,8,9,10,11) else 1; print(i,kd,round(X,1),round(Y,1)); man(X,Y,-t,kd,*T[t])
bpy.ops.mesh.primitive_uv_sphere_add(radius=.16,location=(-.62,6.95,3.02),segments=32,ring_count=20); bpy.context.object.data.materials.append(mat("ball","#fff2a8",.4,.35))
bpy.ops.object.shade_smooth()
for o in sc.objects:
    if o.type=='MESH' and len(o.data.vertices)>30: o.data.shade_smooth()
studio(-.05,None,"#0d1017")
e=empty((-8.3,9.9,4.5),(0,0,-6)); slab("tag",0,0,4.3,1.15,.1,0,.35,mat("tg","#ffab1f",.4,.35),e); text("Left spike",.5,-.78,-.09,.74,mat("tk","#1a1205",.6),BLD,e)
area((-8,-9,12),(0,4,0),1500,6); area((11,-3,9),(0,4,0),800,6,"#cfdcff"); area((2,16,9),(0,4,1),900,6,"#8fa8ff")
shoot((.35,4.6,1.2),-7,23,26.6,52,(.012,.014,.02))
