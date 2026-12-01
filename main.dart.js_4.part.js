((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
byp(){var x=$.lY()
return new A.b2F(x,x,x,x,x)},
b2G:function b2G(){},
b2H:function b2H(){},
b2I:function b2I(){},
b2J:function b2J(){},
b2K:function b2K(){},
b2F:function b2F(d,e,f,g,h){var _=this
_.Br$=d
_.aUS$=e
_.aUT$=f
_.aUU$=g
_.aUV$=h},
aqM:function aqM(){},
aqN:function aqN(){},
aqO:function aqO(){},
aqP:function aqP(){},
aqQ:function aqQ(){},
b2v:function b2v(){},
b2w:function b2w(){},
b2x:function b2x(d){this.a=d},
b2y:function b2y(){},
b2E:function b2E(){},
beK:function beK(d){this.a=d},
b2P:function b2P(){},
bj3:function bj3(d){this.a=d},
b2z:function b2z(d,e,f){this.a8s$=d
this.S1$=e
this.aLI$=f},
aqJ:function aqJ(){},
aqK:function aqK(){},
aqL:function aqL(){},
bYg(d){var x,w,v,u="group_class_ids",t=B.uc(d),s=d.i(0,"home_class_id")
s=s==null?null:J.an(s)
x=d.i(0,"home_class_name")
x=x==null?null:J.an(x)
w=y.j
if(w.b(d.i(0,u))){w=J.cy(w.a(d.i(0,u)),new A.b2s())
v=w.$ti.h("fG<1,f>")
w=B.Q(new B.fG(w,new A.b2t(),v),v.h("y.E"))}else w=C.aS
return new A.c2(t,s,x,w)},
c2:function c2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b2s:function b2s(){},
b2t:function b2t(){},
bYf(d){var x,w,v,u=J.ay(d),t=u.i(d,"student_id")
if(t!=null)J.an(t)
t=B.h4(u.i(d,"strike_count"))
if(t==null)t=0
x=B.eu(u.i(d,"tamper_locked_at"))
w=y.j
if(w.b(u.i(d,"strikes"))){w=J.eJ(w.a(u.i(d,"strikes")),y.f)
w=B.dv(w,new A.b2p(),w.$ti.h("y.E"),y.y)
w=B.Q(w,B.v(w).h("y.E"))}else w=D.abj
v=B.eu(u.i(d,"paused_until"))
B.eu(u.i(d,"server_time"))
return new A.p3(t,x,w,v,B.bFc(u.i(d,"manual_status")))},
Be:function Be(d,e,f){this.c=d
this.d=e
this.e=f},
p3:function p3(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.r=h},
b2p:function b2p(){}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[103],A)
D=c[210]
A.b2G.prototype={}
A.b2H.prototype={}
A.b2I.prototype={}
A.b2J.prototype={}
A.b2K.prototype={}
A.b2F.prototype={}
A.aqM.prototype={}
A.aqN.prototype={}
A.aqO.prototype={}
A.aqP.prototype={}
A.aqQ.prototype={}
A.b2v.prototype={
ig(){var x=0,w=B.n(y.s),v,u=this,t,s
var $async$ig=B.o(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:s=B
x=3
return B.e(u.aLI$.D7(null),$async$ig)
case 3:t=s.Q(e,y._)
C.b.c2(t,new A.b2w())
v=t
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$ig,w)}}
A.b2x.prototype={
D7(d){return this.adJ(d)},
adJ(d){var x=0,w=B.n(y.s),v,u=this,t,s,r,q
var $async$D7=B.o(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:s=y.g
r=J
q=B
x=3
return B.e(u.a.Br$.f2(0,"/students/get-all",B.E(y.N,y.z)),$async$D7)
case 3:t=s.a(r.aR(q.d2(f),"students"))
if(t==null)t=[]
t=J.eJ(t,y.f)
t=B.dv(t,new A.b2y(),t.$ti.h("y.E"),y._)
t=B.Q(t,B.v(t).h("y.E"))
v=t
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$D7,w)}}
A.b2E.prototype={}
A.beK.prototype={
Kq(d,e,f,g,h){return this.aT2(d,e,f,g,h)},
aT2(d,e,f,g,h){var x=0,w=B.n(y.S),v,u=this,t,s,r,q,p,o,n,m,l,k,j
var $async$Kq=B.o(function(i,a0){if(i===1)return B.k(a0,w)
for(;;)switch(x){case 0:t=C.c.a0(g)
s=f==null?null:C.c.a0(f)
r=B.eH(d,e)
q=t.length===0?null:t
p=s==null||s.length===0?null:s
o=y.z
n=B
m=B
l=y.f
k=J
j=B
x=3
return B.e(u.a.Br$.cC(B.ak(["student_id",h,"first_name",d,"last_name",e,"name",r,"phone",q,"national_id",p],o,o),"/students/update"),$async$Kq)
case 3:v=n.uc(m.d9(l.a(k.aR(j.d2(a0),"student")),y.N,o))
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$Kq,w)},
Hn(d){return this.aKa(d)},
aKa(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$Hn=B.o(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:u=y.z
t=B
x=2
return B.e(v.a.Br$.cC(B.ak(["student_id",d],u,u),"/students/delete"),$async$Hn)
case 2:t.d2(f)
return B.l(null,w)}})
return B.m($async$Hn,w)}}
A.b2P.prototype={}
A.bj3.prototype={
v8(d){return this.aea(d)},
aea(d){var x=0,w=B.n(y.K),v,u=this,t,s,r
var $async$v8=B.o(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:t=B.E(y.N,y.z)
t.n(0,"student_id",d)
s=A
r=B
x=3
return B.e(u.a.Br$.f2(0,"/students/get-strikes",t),$async$v8)
case 3:v=s.bYf(r.d2(f))
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$v8,w)},
K0(d){return this.aS8(d)},
aS8(d){var x=0,w=B.n(y.K),v,u=this,t
var $async$K0=B.o(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:t=y.z
t=B.E(t,t)
t.n(0,"student_id",d)
x=3
return B.e(u.a.Br$.cC(t,"/students/reset-strikes"),$async$K0)
case 3:v=u.v8(d)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$K0,w)}}
A.b2z.prototype={}
A.aqJ.prototype={}
A.aqK.prototype={}
A.aqL.prototype={}
A.c2.prototype={
dL(){var x=this,w=B.id(x.a.dL(),y.N,y.z)
w.n(0,"home_class_id",x.b)
w.n(0,"home_class_name",x.c)
w.n(0,"group_class_ids",x.d)
return w}}
A.Be.prototype={}
A.p3.prototype={}
var z=a.updateTypes(["Be(ac<@,@>)"])
A.b2w.prototype={
$2(d,e){return B.ud(d.a,e.a)},
$S:159}
A.b2y.prototype={
$1(d){return A.bYg(B.d9(d,y.N,y.z))},
$S:764}
A.b2s.prototype={
$1(d){return d!=null},
$S:118}
A.b2t.prototype={
$1(d){return J.an(d)},
$S:76}
A.b2p.prototype={
$1(d){var x,w,v=y.N,u=B.d9(d,v,y.z),t=u.i(0,"id")
if(t!=null)J.an(t)
t=u.i(0,"device_id")
if(t!=null)J.an(t)
t=B.eu(u.i(0,"at"))
x=B.h4(u.i(0,"strike_no"))
if(x==null)x=1
w=y.j
if(w.b(u.i(0,"flags"))){v=J.eJ(w.a(u.i(0,"flags")),v)
v=B.Q(v,v.$ti.h("y.E"))}else v=C.aS
w=u.i(0,"trigger")
if(w!=null)J.an(w)
w=u.i(0,"day_key")
if(w!=null)J.an(w)
u=u.i(0,"source")
if(u!=null)J.an(u)
return new A.Be(t,x,v)},
$S:z+0};(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(B.F,[A.b2G,A.b2H,A.b2I,A.b2J,A.b2K,A.aqM,A.b2v,A.b2x,A.b2E,A.beK,A.b2P,A.bj3,A.aqJ,A.c2,A.Be,A.p3])
v(A.aqN,A.aqM)
v(A.aqO,A.aqN)
v(A.aqP,A.aqO)
v(A.aqQ,A.aqP)
v(A.b2F,A.aqQ)
v(A.b2w,B.dT)
w(B.bP,[A.b2y,A.b2s,A.b2t,A.b2p])
v(A.aqK,A.aqJ)
v(A.aqL,A.aqK)
v(A.b2z,A.aqL)
x(A.aqM,A.b2H)
x(A.aqN,A.b2I)
x(A.aqO,A.b2J)
x(A.aqP,A.b2K)
x(A.aqQ,A.b2G)
x(A.aqJ,A.b2v)
x(A.aqK,A.b2P)
x(A.aqL,A.b2E)})()
var y=(function rtii(){var x=B.A
return{s:x("q<c2>"),j:x("q<@>"),f:x("ac<@,@>"),N:x("f"),K:x("p3"),_:x("c2"),y:x("Be"),S:x("cA"),z:x("@"),g:x("q<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.abj=x([],B.A("p<Be>"))})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cdu","iX",()=>new A.b2z(new A.beK(A.byp()),new A.bj3(A.byp()),new A.b2x(A.byp())))})()};
(a=>{a["RnKBsvhbKwp5aoXPdFfWyr7fda8="]=a.current})($__dart_deferred_initializers__);