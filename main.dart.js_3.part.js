((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A={
bHR(){var x=$.lY()
return new A.b7B(x,x,x,x,x)},
b7C:function b7C(){},
b7D:function b7D(){},
b7E:function b7E(){},
b7F:function b7F(){},
b7G:function b7G(){},
b7B:function b7B(d,e,f,g,h){var _=this
_.HV$=d
_.aUW$=e
_.aUX$=f
_.aUY$=g
_.aUZ$=h},
ate:function ate(){},
atf:function atf(){},
atg:function atg(){},
ath:function ath(){},
ati:function ati(){},
b7o:function b7o(){},
b7p:function b7p(d){this.a=d},
b7r:function b7r(){},
b7s:function b7s(d){this.a=d},
b7t:function b7t(){},
b7u:function b7u(d,e){this.Bv$=d
this.u0$=e},
atc:function atc(){},
atd:function atd(){},
hZ:function hZ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
awo(d){if(d==null)return null
if(typeof d=="number")return d
if(B.mF(d))return d
return B.tH(J.an(d))}}
J=c[1]
B=c[0]
A=a.updateHolder(c[81],A)
A.b7C.prototype={}
A.b7D.prototype={}
A.b7E.prototype={}
A.b7F.prototype={}
A.b7G.prototype={}
A.b7B.prototype={}
A.ate.prototype={}
A.atf.prototype={}
A.atg.prototype={}
A.ath.prototype={}
A.ati.prototype={}
A.b7o.prototype={}
A.b7p.prototype={
Ak(d){return this.aGf(d)},
aGf(d){var x=0,w=B.n(y.e),v,u=this,t,s
var $async$Ak=B.o(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:t=y.b
t=B.id(d.pm(),t,t)
s=B
x=3
return B.e(u.a.HV$.cC(t,"/zones/add"),$async$Ak)
case 3:s.iq(f)
v=!0
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$Ak,w)},
D0(d,e){return this.aT6(d,e)},
aT6(d,e){var x=0,w=B.n(y.e),v,u=this,t,s
var $async$D0=B.o(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:t=y.b
t=B.E(t,t)
t.n(0,"zone_id",e)
t.F(0,d)
s=B
x=3
return B.e(u.a.HV$.cC(t,"/zones/update"),$async$D0)
case 3:s.iq(g)
v=!0
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$D0,w)},
Hp(d){return this.aKc(d)},
aKc(d){var x=0,w=B.n(y.e),v,u=this,t,s
var $async$Hp=B.o(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:t=y.b
s=B
x=3
return B.e(u.a.HV$.cC(B.ak(["zone_id",d],t,t),"/zones/delete"),$async$Hp)
case 3:s.iq(f)
v=!0
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$Hp,w)}}
A.b7r.prototype={}
A.b7s.prototype={
mO(){var x=0,w=B.n(y.c),v,u=this,t,s,r,q
var $async$mO=B.o(function(d,e){if(d===1)return B.k(e,w)
for(;;)switch(x){case 0:s=y.d
r=J
q=B
x=3
return B.e(u.a.HV$.f2(0,"/zones/get-all",B.E(y.w,y.b)),$async$mO)
case 3:t=s.a(r.aR(q.d2(e),"zones"))
if(t==null)t=[]
t=J.eJ(t,y.B)
t=B.dv(t,new A.b7t(),t.$ti.h("y.E"),y.x)
t=B.Q(t,B.v(t).h("y.E"))
v=t
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$mO,w)}}
A.b7u.prototype={}
A.atc.prototype={}
A.atd.prototype={}
A.hZ.prototype={
pm(){var x,w=this,v=B.E(y.w,y.b)
v.n(0,"name",w.c)
v.n(0,"center_lat",w.d)
v.n(0,"center_lng",w.e)
v.n(0,"radius_m",w.f)
x=w.r
if(x!=null)v.n(0,"geometry_json",x)
x=w.w
if(x!=null)v.n(0,"address",x)
return v},
dL(){var x,w=this,v=B.id(w.pm(),y.w,y.b)
v.n(0,"id",w.a)
v.n(0,"school_id",w.b)
x=w.x
if(x!=null)v.n(0,"created_at",x.mL())
return v}}
var z=a.updateTypes([])
A.b7t.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=B.d9(d,y.w,y.b),o=p.i(0,"id")
o=o==null?q:J.an(o)
if(o==null)o=""
x=p.i(0,"school_id")
x=x==null?q:J.an(x)
if(x==null)x=""
w=p.i(0,"name")
w=w==null?q:J.an(w)
if(w==null)w=""
v=A.awo(p.i(0,"center_lat"))
if(v==null)v=0
u=A.awo(p.i(0,"center_lng"))
if(u==null)u=0
t=A.awo(p.i(0,"radius_m"))
if(t==null)t=0
s=p.i(0,"geometry_json")
s=s==null?q:J.an(s)
r=p.i(0,"address")
r=r==null?q:J.an(r)
return new A.hZ(o,x,w,v,u,t,s,r,B.eu(p.i(0,"created_at")))},
$S:765};(function inheritance(){var x=a.mixin,w=a.inheritMany,v=a.inherit
w(B.F,[A.b7C,A.b7D,A.b7E,A.b7F,A.b7G,A.ate,A.b7o,A.b7p,A.b7r,A.b7s,A.atc,A.hZ])
v(A.atf,A.ate)
v(A.atg,A.atf)
v(A.ath,A.atg)
v(A.ati,A.ath)
v(A.b7B,A.ati)
v(A.b7t,B.bP)
v(A.atd,A.atc)
v(A.b7u,A.atd)
x(A.ate,A.b7C)
x(A.atf,A.b7G)
x(A.atg,A.b7D)
x(A.ath,A.b7E)
x(A.ati,A.b7F)
x(A.atc,A.b7r)
x(A.atd,A.b7o)})()
var y={c:B.A("q<hZ>"),B:B.A("ac<@,@>"),w:B.A("f"),x:B.A("hZ"),e:B.A("x"),b:B.A("@"),d:B.A("q<@>?")};(function lazyInitializers(){var x=a.lazyFinal
x($,"ce9","uV",()=>new A.b7u(new A.b7p(A.bHR()),new A.b7s(A.bHR())))})()};
(a=>{a["sydc3bb9t3jQbsiqL5f7FRAb4iA="]=a.current})($__dart_deferred_initializers__);