((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,D,A={
bF8(){var x=$.lY()
return new A.aMW(x,x,x)},
aMW:function aMW(d,e,f){this.S0$=d
this.aUQ$=e
this.aUR$=f},
aMX:function aMX(){},
aMY:function aMY(){},
aMZ:function aMZ(){},
am6:function am6(){},
am7:function am7(){},
am8:function am8(){},
aC8:function aC8(d,e){this.S_$=d
this.a8r$=e},
aC_:function aC_(){},
aC0:function aC0(d){this.a=d},
aC5:function aC5(){},
aC6:function aC6(d){this.a=d},
aC7:function aC7(){},
aiP:function aiP(){},
aiQ:function aiQ(){},
bV4(d){return D.b.h7(C.abE,new A.aMU(d),new A.aMV())},
qj:function qj(d,e,f){this.c=d
this.a=e
this.b=f},
aMU:function aMU(d){this.a=d},
aMV:function aMV(){},
bUa(d){var x,w,v,u=J.ay(d),t=y.d,s=t.a(u.i(d,"codes"))
if(s==null)s=[]
x=y.B
s=J.eJ(s,x)
w=y.e
s=B.dv(s,new A.aHK(),s.$ti.h("y.E"),w)
s=B.Q(s,B.v(s).h("y.E"))
v=t.a(u.i(d,"skipped_student_ids"))
if(v==null)v=[]
v=J.lZ(v,new A.aHL(),y.w)
v=B.Q(v,v.$ti.h("aT.E"))
u=t.a(u.i(d,"skipped_codes"))
u=J.eJ(u==null?[]:u,x)
w=B.dv(u,new A.aHM(),u.$ti.h("y.E"),w)
u=B.Q(w,B.v(w).h("y.E"))
return new A.t7(s,v,u)},
t7:function t7(d,e,f){this.a=d
this.b=e
this.c=f},
aHK:function aHK(){},
aHL:function aHL(){},
aHM:function aHM(){},
bxF(d){var x,w,v,u,t,s,r,q=null,p=d.i(0,"id")
p=p==null?q:J.an(p)
if(p==null)p=""
x=d.i(0,"school_id")
if(x!=null)J.an(x)
x=d.i(0,"class_id")
if(x!=null)J.an(x)
x=d.i(0,"student_id")
x=x==null?q:J.an(x)
if(x==null)x=""
w=d.i(0,"code")
w=w==null?q:J.an(w)
if(w==null)w=""
v=A.bV4(d.i(0,"status"))
u=B.eu(d.i(0,"expires_at"))
t=B.eu(d.i(0,"used_at"))
s=d.i(0,"used_device_id")
s=s==null?q:J.an(s)
r=d.i(0,"created_by")
if(r!=null)J.an(r)
return new A.d5(p,x,w,v,u,t,s,B.eu(d.i(0,"created_at")))},
d5:function d5(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.z=k}},C
J=c[1]
B=c[0]
D=c[2]
A=a.updateHolder(c[92],A)
C=c[133]
A.aMW.prototype={}
A.aMX.prototype={}
A.aMY.prototype={}
A.aMZ.prototype={}
A.am6.prototype={}
A.am7.prototype={}
A.am8.prototype={}
A.aC8.prototype={}
A.aC_.prototype={
KB(d,e,f){return this.S_$.yd(d,e,f,null)},
UM(d){return this.KB(null,null,d)},
ady(d){return this.KB(d,null,null)},
adz(d){return this.KB(null,d,null)}}
A.aC0.prototype={
yd(d,e,f,g){return this.adA(d,e,f,g)},
adA(d,e,f,g){var x=0,w=B.n(y.p),v,u=this,t,s,r
var $async$yd=B.o(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:t=y.b
t=B.E(t,t)
if(f!=null)t.n(0,"student_ids",f)
if(d!=null)t.n(0,"class_id",d)
if(e!=null)t.n(0,"group_id",e)
s=A
r=B
x=3
return B.e(u.a.S0$.cC(t,"/login-codes/generate"),$async$yd)
case 3:v=s.bUa(r.d2(i))
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$yd,w)},
K2(d){return this.aSg(d)},
aSg(d){var x=0,w=B.n(y.C),v,u=this,t,s
var $async$K2=B.o(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:t=y.b
s=B
x=3
return B.e(u.a.S0$.cC(B.ak(["code_id",d],t,t),"/login-codes/revoke"),$async$K2)
case 3:s.iq(f)
v=!0
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$K2,w)}}
A.aC5.prototype={
KD(d){return this.a8r$.yf(null,d)},
KC(){return this.KD(null)}}
A.aC6.prototype={
yf(d,e){return this.adH(d,e)},
adH(d,e){var x=0,w=B.n(y.A),v,u=this,t,s,r,q
var $async$yf=B.o(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:t=B.E(y.w,y.b)
if(e!=null)t.n(0,"student_id",e)
s=y.d
r=J
q=B
x=3
return B.e(u.a.S0$.f2(0,"/login-codes/get-all",t),$async$yf)
case 3:t=s.a(r.aR(q.d2(g),"login_codes"))
if(t==null)t=[]
t=J.eJ(t,y.B)
t=B.dv(t,new A.aC7(),t.$ti.h("y.E"),y.e)
t=B.Q(t,B.v(t).h("y.E"))
v=t
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$yf,w)}}
A.aiP.prototype={}
A.aiQ.prototype={}
A.qj.prototype={
L(){return"LoginCodeStatus."+this.b}}
A.t7.prototype={}
A.d5.prototype={}
var z=a.updateTypes(["x(qj)","qj()"])
A.aC7.prototype={
$1(d){return A.bxF(B.d9(d,y.w,y.b))},
$S:158}
A.aMU.prototype={
$1(d){var x=this.a
x=x==null?null:J.an(x)
return d.c===x},
$S:z+0}
A.aMV.prototype={
$0(){return C.nH},
$S:z+1}
A.aHK.prototype={
$1(d){return A.bxF(B.d9(d,y.w,y.b))},
$S:158}
A.aHL.prototype={
$1(d){return J.an(d)},
$S:76}
A.aHM.prototype={
$1(d){return A.bxF(B.d9(d,y.w,y.b))},
$S:158};(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(B.F,[A.am6,A.aMX,A.aMY,A.aMZ,A.aiP,A.aC_,A.aC0,A.aC5,A.aC6,A.t7,A.d5])
v(A.am7,A.am6)
v(A.am8,A.am7)
v(A.aMW,A.am8)
v(A.aiQ,A.aiP)
v(A.aC8,A.aiQ)
w(B.bP,[A.aC7,A.aMU,A.aHK,A.aHL,A.aHM])
v(A.qj,B.iR)
v(A.aMV,B.cK)
x(A.am6,A.aMX)
x(A.am7,A.aMZ)
x(A.am8,A.aMY)
x(A.aiP,A.aC5)
x(A.aiQ,A.aC_)})()
var y={p:B.A("t7"),A:B.A("q<d5>"),e:B.A("d5"),B:B.A("ac<@,@>"),w:B.A("f"),C:B.A("x"),b:B.A("@"),d:B.A("q<@>?")};(function constants(){var x=a.makeConstList
C.abl=x([],B.A("p<d5>"))
C.nH=new A.qj("active",0,"active")
C.Jp=new A.qj("used",1,"used")
C.Jo=new A.qj("revoked",2,"revoked")
C.abE=x([C.nH,C.Jp,C.Jo],B.A("p<qj>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"caw","pA",()=>new A.aC8(new A.aC0(A.bF8()),new A.aC6(A.bF8())))})()};
(a=>{a["46ZcPpX0Zm4nvdyAP+IRE0ujGvY="]=a.current})($__dart_deferred_initializers__);