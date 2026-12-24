import os; HERE=os.path.dirname(os.path.abspath(__file__))+"/"; exec(open(HERE+"lib.py").read())
import numpy as np
h=np.load(HERE+"assets/taxi.npy"); V,F,Cc=[],[],[]; top=np.percentile(h[h>0],99.7); n=0
ramp=((0,(.10,.035,.01)),(.35,(.55,.17,.015)),(.7,(1,.52,.05)),(1,(1,.86,.45)))
def colr(t):
    for (a,p),(b,q) in zip(ramp,ramp[1:]):
        if t<=b: f=(t-a)/(b-a); return [x+(y-x)*f for x,y in zip(p,q)]
    return ramp[-1][1]
for i,j in zip(*np.where(h>=3)):
    t=min(1,h[i,j]/top); H=.03+1.7*t; x,y=(j-h.shape[1]/2)*.1,(i-h.shape[0]/2)*.1; s=.044; k=len(V); n+=1
    V+=[(x-s,y-s,0),(x+s,y-s,0),(x+s,y+s,0),(x-s,y+s,0),(x-s,y-s,H),(x+s,y-s,H),(x+s,y+s,H),(x-s,y+s,H)]
    F+=[(k+4,k+5,k+6,k+7),(k,k+1,k+5,k+4),(k+1,k+2,k+6,k+5),(k+2,k+3,k+7,k+6),(k+3,k,k+4,k+7)]
    c=colr(t**.42); Cc+=[c]*8
me=bpy.data.meshes.new("m"); me.from_pydata(V,[],F); at=me.color_attributes.new("c",'FLOAT_COLOR','POINT')
for q,c in zip(at.data,Cc): q.color=(*c,1)
o=bpy.data.objects.new("m",me); sc.collection.objects.link(o); m=mat("t","#ffffff",.45); nt=m.node_tree; a=nt.nodes.new("ShaderNodeAttribute"); a.attribute_name="c"; b=nt.nodes["Principled BSDF"]; nt.links.new(a.outputs["Color"],b.inputs["Base Color"]); nt.links.new(a.outputs["Color"],b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value=.22; me.materials.append(m)
print("cells",n); studio(0,None,"#0c1018")
area((-10,-8,9),(0,0,0),260,6,"#ffe2b0"); area((9,6,8),(0,0,0),260,6,"#7f9cff")
shoot((.2,-1.3,.2),-62,47,23,60,(.008,.01,.016))
