import os; HERE=os.path.dirname(os.path.abspath(__file__))+"/"; exec(open(HERE+"lib.py").read())
import random; random.seed(4)
base=[mat("c%d"%i,c,.35,0,.3) for i,c in enumerate(("#39435a","#434e68","#4d5a78","#323b50"))]; red=mat("r","#ff2f36",.35,1.6); gold=mat("g","#b99a4c",.3); strip=mat("s","#1c2230",.4); lite=mat("l","#7c89a6",.5)
n=0
for i in range(17):
    for j in range(34):
        r=(i,j)==(5,17); n+=1; e=empty(((j-16.5)*1.12,(i-8)*1.05,.3+(.75 if r else 0)),(-52,0,0))
        slab("k",-.48,.3,.96,.6,.03,0,.06,red if r else base[random.randrange(4)],e); slab("chip",-.38,.1,.17,.13,.01,-.02,.02,gold,e); slab("b",-.38,-.13,.5,.045,.008,-.02,.02,mat("w","#ffffff",.5,.6) if r else lite,e)
print("cards",n); studio(-.1,None,"#0d1017"); l=bpy.data.lights.new("p",'POINT'); l.energy=120; l.color=(1,.08,.08); o=bpy.data.objects.new("p",l); o.location=(.56,-3.7,1.0); sc.collection.objects.link(o)
area((-9,-9,10),(0,0,0),1500,6); area((10,6,8),(0,0,0),900,6,"#8fa8ff")
shoot((.4,-2.6,.4),14,27,16,55,(.01,.012,.018))
