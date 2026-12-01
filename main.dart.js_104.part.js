((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
aSZ(d,e,f,g,h,i,j,k){return new C.aa_(f,i,g,j,k,e,h,d,null)},
aa_:function aa_(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
bth(d){return new C.bti(!1,"invalid_phone")},
bti:function bti(d,e){this.a=d
this.b=e},
aw2(d,e,f){if(B.c.a0(d).length===0)return"first_name_required"
if(f&&B.c.a0(e).length===0)return"last_name_required"
return null}},D
A=c[0]
B=c[2]
C=a.updateHolder(c[62],C)
D=c[203]
C.aa_.prototype={
t(d){var x=this,w=null,v=A.c("first_name",w),u=x.x,t=A.uM("first_name_required"),s=x.y,r=s?D.abJ:w
t=A.eM(r,x.w,w,x.c,w,!1,w,x.e,w,B.aB,v,u,B.q,w,!1,w,w,w,w,D.Ps,B.d_,t)
v=A.c("last_name",w)
r=x.r?A.uM("last_name_required"):w
s=s?D.abB:w
return A.a9(A.a([t,A.eM(s,!1,w,x.d,w,!1,w,x.f,w,B.aB,v,u,B.q,w,!1,w,w,w,w,D.Ps,B.d_,r)],y.e),B.t,B.f,B.o,0,B.j)}}
var z=a.updateTypes([])
C.bti.prototype={
$1(d){var x,w=B.c.a0(d)
if(w.length===0)return null
x=$.bPB()
return x.b.test(w)?null:A.c(this.b,null)},
$S:41};(function inheritance(){var x=a.inherit
x(C.aa_,A.w)
x(C.bti,A.bP)})()
A.cd(b.typeUniverse,JSON.parse('{"aa_":{"w":[],"d":[]}}'))
var y={h:A.A("p<f>"),e:A.A("p<d>")};(function constants(){var x=a.makeConstList
D.abB=x(["familyName"],y.h)
D.abJ=x(["givenName"],y.h)
D.Ps=new A.ae6(0,"words")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"cg8","bPB",()=>A.bA("^\\+?[0-9\\-\\s]{7,15}$",!0,!1))})()};
(a=>{a["co7VaDOPm7Lczqb9ttqnLEn6xJw="]=a.current})($__dart_deferred_initializers__);