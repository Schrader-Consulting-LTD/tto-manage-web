((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,L,M,N,A={
awq(){var x,w,v,u=$.bs(),t=u.b.a
if(t==null)t=C.aq
x=u.a.a
x=R.px(x==null?C.by:x,C.aU)
w=B.Y(x).h("ad<1,f>")
v=B.Q(new B.ad(x,new A.buE(),w),w.h("aT.E"))
x=J.cy(t,new A.buF())
x=B.Q(x,x.$ti.h("y.E"))
C.b.c2(x,new A.buG(new A.buH(v)))
return x},
bAI(d){var x=$.bs().a.a,w=O.mK(x,d==null?null:d.e)
return(w==null?null:w.c)===C.aU?w:null},
bAG(d){var x=B.c("setup_plans_class_label",null),w=d.c,v=B.a3(x,"{name}",w),u=A.bAI(d)
if(u==null||C.c.p(w,u.d))return v
return v+" \xb7 "+B.c("grade",null)+" "+u.d},
bAJ(d){var x,w,v=H.hm($.bs().b.a,d),u=A.bAI(v)
if(v==null||u==null)return C.aq
x=A.awq()
w=B.Y(x).h("a6<1>")
x=B.Q(new B.a6(x,new A.buD(u,v),w),w.h("y.E"))
return x},
r3(d){var x=$.bh().k1.a
if(x==null)x=K.ff
x=J.cy(x,new A.bnu(d))
x=B.Q(x,x.$ti.h("y.E"))
return x},
buy(d){var x=$.bs().b.a,w=$.bh().k1.a
if(w==null)w=K.ff
w=J.cy(w,new A.buA(d))
w=B.Q(w,w.$ti.h("y.E"))
C.b.c2(w,new A.buB(new A.buz(x)))
return w},
c92(){var x,w=$.bh()
switch(w.k3.a){case C.o0:x=!1
break
case C.hm:x=!0
break
case C.o1:x=A.buy(w.k2.a).length!==0
break
default:x=null}return x},
c9z(d){var x,w,v=E.ZQ(d)
for(x=0;x<3;++x){w=I.iw[x]
if(B.ec(E.ZQ(w.Kx()),v))return w}return null},
c68(d,e){return d!=null&&e.length!==0&&C.b.dq(e,new A.bqX(d))},
awp(d){var x,w,v,u,t=d==null?null:F.mG(A.r3(d)),s=B.a([],y.m)
for(x=A.bAJ(d),w=x.length,v=0;v<x.length;x.length===w||(0,B.C)(x),++v){u=F.mG(A.r3(x[v].a))
s.push(u)}return A.c68(t,s)},
bAK(){var x=$.d7().r.a,w=$.bh(),v=w.p1.a
w=A.awp(w.k2.a)
if(!x)x=v&&!w
else x=!0
return x},
bLk(d){var x,w,v,u=$.bh()
u.p1.sl(0,!1)
u.ok.sl(0,null)
x=d==null?A.awq():d
if(x.length===0){u.k2.sl(0,null)
w=$.d7()
w.a=""
w.b=null
w.d.c3(0,C.a4)
w.f.sl(0,C.fe)
w.e.sl(0,!0)
w.p9()
return}v=B.dm(new B.a6(x,new A.brF(),B.Y(x).h("a6<1>")))
A.bJJ((v==null?C.b.gR(x):v).a)},
bJJ(d){var x,w,v,u,t=$.bh(),s=$.d7(),r=F.mG(A.r3(d))
t.k2.sl(0,d)
t.ok.sl(0,null)
s.a=d
s.b=r
s.e.sl(0,!0)
if(r!=null){x=r.f
w=A.c9z(x)
v=w==null
u=v?C.o0:C.hm
t.k3.sl(0,u)
v=v?C.b.gR(I.iw):w
t.k4.sl(0,v)
t.p1.sl(0,A.awp(d))
s.d.scG(0,r.d)
s.f.sl(0,E.CV(x))
s.p9()
return}w=C.b.gR(I.iw)
t.k3.sl(0,C.hm)
t.k4.sl(0,w)
t.p1.sl(0,!1)
s.d.scG(0,B.c("setup_plans_default_name",null))
s.f.sl(0,E.CV(w.Kx()))
s.p9()},
ZB(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q,p,o
var $async$ZB=B.o(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.bh().k2.a
if(e===p){x=1
break}x=A.bAK()?3:4
break
case 3:u=H.hm($.bs().b.a,p)
t=u==null?null:u.c
if(t==null)t=""
u=B.c("setup_plans_unsaved_title",null)
s=B.c("setup_plans_unsaved_message",null)
r=y.B
x=5
return B.e(B.bMf(d,B.a3(s,"{name}",t),B.a([new B.bb(D.QQ,B.c("setup_plans_unsaved_save",null),null,D.a2b,!1,r),new B.bb(D.aAG,B.c("setup_plans_unsaved_discard",null),null,C.dE,!0,r)],y.w),null,u,y.b),$async$ZB)
case 5:q=g
if(q==null||d.e==null){x=1
break}o=q===D.QQ
if(o){x=6
break}else g=o
x=7
break
case 6:x=8
return B.e(A.uN(d),$async$ZB)
case 8:g=!g
case 7:if(g){x=1
break}case 4:A.bJJ(e)
case 1:return B.l(v,w)}})
return B.m($async$ZB,w)},
c7T(d){var x,w,v,u,t=$.bh()
t.k3.sl(0,d)
switch(d.a){case 0:x=t.k4.a
A.bLL(x==null?C.b.gR(I.iw):x)
break
case 1:A.bnB(C.fe)
break
case 2:w=A.buy(t.k2.a)
v=B.dm(new B.a6(w,new A.btm(t),B.Y(w).h("a6<1>")))
u=v==null?B.dm(w):v
if(u==null){t.ok.sl(0,null)
A.bnB(C.fe)}else A.bLK(u.a)
break}},
bLL(d){$.bh().k4.sl(0,d)
A.bnB(d.Kx())},
bLK(d){var x,w,v=$.bh(),u=v.k1.a
if(u==null)u=K.ff
x=B.dm(J.cy(u,new A.btl(d)))
if(x==null)return
v.ok.sl(0,x.a)
$.d7().d.scG(0,x.d)
v=B.a([],y.l)
for(u=J.ag(x.f);u.q();){w=u.gG(u)
v.push(new B.dw("","",w.c,w.d,w.e,w.f))}A.bnB(v)},
c9P(d){$.bh().p1.sl(0,d)
return d},
bnB(d){var x=$.d7()
x.f.sl(0,E.CV(d))
x.at.sl(0,null)
x.r.sl(0,!0)},
uN(d){var x=0,w=B.n(y.y),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$uN=B.o(function(a0,a1){if(a0===1)return B.k(a1,w)
for(;;)switch(x){case 0:g=$.bh()
f=$.d7()
e=g.k2.a
if(e==null){v=!0
x=1
break}u=f.d
t=C.c.a0(u.a.a)
s=f.f
r=s.a
if(t.length===0)q="plan_name_required"
else{p=J.cs(r)
if(p.dm(r,new A.bue()))q="invalid_window_times"
else{p=p.ga7(r)?"setup_plans_windows_required":null
q=p}}x=q!=null?3:4
break
case 3:x=5
return B.e(B.c6(d,B.c(q,null),null),$async$uN)
case 5:v=!1
x=1
break
case 4:p=g.p1
o=p.a?A.bAJ(e):C.aq
n=o.length!==0&&!A.awp(e)
if(!f.r.a){m=F.mG(A.r3(e))
m=m!=null&&!n}else m=!1
if(m){v=!0
x=1
break}B.iU(null)
if(n){m=B.a([],y.s)
for(l=o.length,k=0;k<o.length;o.length===l||(0,B.C)(o),++k)m.push(o[k].a)
j=m}else j=C.aS
x=6
return B.e(new B.a_(d,A.Ct(e,t,j,r),null,y.x).ap(),$async$uN)
case 6:i=a1
if(i==null){v=!1
x=1
break}g.k1.sl(0,i)
h=F.mG(A.r3(e))
f.b=h
if(h!=null){u.scG(0,h.d)
s.sl(0,E.CV(h.f))}f.p9()
p.sl(0,A.awp(e))
B.fZ(C.iW)
x=7
return B.e(B.fK(),$async$uN)
case 7:v=!0
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$uN,w)},
Ct(d,e,f,g){var x=0,w=B.n(y.X),v,u,t,s,r,q,p
var $async$Ct=B.o(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:p=$.d7().b
x=p==null?3:5
break
case 3:u=$.jL()
x=6
return B.e(u.Bt$.Af(new B.ci("","",d,e,!0,g,null)),$async$Ct)
case 6:x=4
break
case 5:u=$.jL()
x=7
return B.e(u.o2(!0,e,p.a,g),$async$Ct)
case 7:case 4:t=u.kc$
x=8
return B.e(t.hU(null),$async$Ct)
case 8:s=i
if(f.length===0){v=s
x=1
break}r=J.cy(s,new A.bnJ(d))
r=B.Q(r,r.$ti.h("y.E"))
q=F.mG(r)
if(q==null){v=s
x=1
break}x=9
return B.e(u.QN(q.a,f),$async$Ct)
case 9:x=10
return B.e(t.hU(null),$async$Ct)
case 10:v=i
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$Ct,w)},
buE:function buE(){},
buH:function buH(d){this.a=d},
buF:function buF(){},
buG:function buG(d){this.a=d},
buD:function buD(d,e){this.a=d
this.b=e},
bnu:function bnu(d){this.a=d},
buz:function buz(d){this.a=d},
buA:function buA(d){this.a=d},
buB:function buB(d){this.a=d},
bqX:function bqX(d){this.a=d},
brF:function brF(){},
Cj:function Cj(d,e){this.a=d
this.b=e},
btm:function btm(d){this.a=d},
btl:function btl(d){this.a=d},
bue:function bue(){},
bnJ:function bnJ(d){this.a=d},
aad:function aad(d){this.a=d},
aTA:function aTA(d){this.a=d},
OS:function OS(d,e){this.c=d
this.a=e},
aTE:function aTE(d){this.a=d},
aaf:function aaf(d){this.a=d},
aah:function aah(d){this.a=d},
aTV:function aTV(){},
aTW:function aTW(d){this.a=d},
aai:function aai(d){this.a=d},
aTX:function aTX(d){this.a=d},
aaj:function aaj(d){this.a=d},
aTY:function aTY(d){this.a=d},
aak:function aak(d){this.a=d},
aTZ:function aTZ(){}},D,F,K,E,I,H,O,P,Q,R
J=c[1]
B=c[0]
C=c[2]
G=c[104]
L=c[101]
M=c[98]
N=c[163]
A=a.updateHolder(c[55],A)
D=c[186]
F=c[87]
K=c[131]
E=c[91]
I=c[145]
H=c[115]
O=c[110]
P=c[180]
Q=c[153]
R=c[106]
A.Cj.prototype={
L(){return"_UnsavedPlanChoice."+this.b}}
A.aad.prototype={
t(d){var x=$.bh()
return new B.eC(new A.aTA(x),null,new B.f9(B.a([x.k2,x.p1],y.U)),null)}}
A.OS.prototype={
t(d){var x=$.bh()
return new B.eC(new A.aTE(this),null,new B.f9(B.a([x.k3,x.k2,x.k1],y.U)),null)},
aBB(d,e,f){var x,w,v,u,t
if(f===1)return d[e]
x=y.p
w=B.a([],x)
for(v=e+f,u=e;u<v;++u){t=B.a([],x)
if(u>e)t.push(C.cW)
t.push(new B.j_(1,C.cl,u<d.length?d[u]:C.M,null))
C.b.F(w,t)}return B.aS(w,C.H,C.f,C.p,0,null,null)}}
A.aaf.prototype={
t(d){var x=null,w=$.d7(),v=B.c("plan_name",x)
return B.eM(x,!1,x,w.d,x,!1,x,x,x,C.aB,v,!0,C.T,x,!1,x,x,x,B.dJ(C.fZ,B.G(d).ax.a===C.m?C.w:C.x,x,20),C.aQ,C.bX,x)}}
A.aah.prototype={
t(d){var x,w,v,u=null,t=y.n,s=B.cB(B.aa(d,C.X,t).w.a.a)!==C.a8
t=B.cB(B.aa(d,C.X,t).w.a.a)
x=B.pZ(B.G(d).ax.a===C.m?C.aV:C.aW,1,u)
w=s?16:0
t=t===C.eT?new A.aTV():u
v=s?new A.aTW(d):u
return B.cL(u,16,B.a9(B.a([D.akR,x,new B.aq(new B.bJ(w,16,w,16),new E.OR(t,v,u),u)],y.p),C.t,C.f,C.o,0,C.j),u,Q.ec,u,C.T)}}
A.aai.prototype={
t(d){var x=$.bh()
return new B.eC(new A.aTX(x),null,new B.f9(B.a([x.k2,x.k3,x.k1,$.d7().d],y.U)),null)}}
A.aaj.prototype={
t(d){var x=$.bh()
return new B.eC(new A.aTY(x),null,new B.f9(B.a([x.k3,x.k4,x.ok,x.k2,x.k1],y.U)),null)}}
A.aak.prototype={
t(d){return new B.a1($.bh().k3,new A.aTZ(),null,null,y.q)}}
var z=a.updateTypes(["tA(t,d?)","js<jA>(t,jA,d?)","~(jA?)","~(kD?)","~(f?)","~(x)"])
A.buE.prototype={
$1(d){return d.a},
$S:169}
A.buH.prototype={
$1(d){var x=this.a,w=d.e,v=C.b.d4(x,w==null?"":w)
return v<0?x.length:v},
$S:881}
A.buF.prototype={
$1(d){return d.f===C.bi},
$S:16}
A.buG.prototype={
$2(d,e){var x=this.a,w=J.o0(x.$1(d),x.$1(e))
return w!==0?w:L.IT(d.c,e.c)},
$S:44}
A.buD.prototype={
$1(d){return d.e===this.a.a&&d.a!==this.b.a},
$S:16}
A.bnu.prototype={
$1(d){return d.c===this.a},
$S:27}
A.buz.prototype={
$1(d){var x=H.hm(this.a,d.c)
x=x==null?null:x.c
return x==null?"":x},
$S:307}
A.buA.prototype={
$1(d){return d.c!==this.a},
$S:27}
A.buB.prototype={
$2(d,e){var x=this.a,w=J.o0(x.$1(d),x.$1(e))
return w!==0?w:C.c.b3(d.d,e.d)},
$S:309}
A.bqX.prototype={
$1(d){var x=this.a
return d!=null&&C.c.a0(d.d)===C.c.a0(x.d)&&B.ec(E.ZQ(d.f),E.ZQ(x.f))},
$S:882}
A.brF.prototype={
$1(d){var x=F.mG(A.r3(d.a))
return x==null},
$S:16}
A.btm.prototype={
$1(d){return d.a===this.a.ok.a},
$S:27}
A.btl.prototype={
$1(d){return d.a===this.a},
$S:27}
A.bue.prototype={
$1(d){return d.e<=d.d},
$S:56}
A.bnJ.prototype={
$1(d){return d.c===this.a},
$S:27}
A.aTA.prototype={
$2(d,e){var x,w,v,u=null,t=this.a,s=t.k2.a,r=A.bAJ(s),q=A.bAI(H.hm($.bs().b.a,s))
if(r.length===0||q==null)return C.M
x=B.c("setup_plans_apply_to_grade",u)
w=B.de("setup_plans_apply_to_grade_subtitle",r.length,"n")
v=q.d
return B.ch(B.a([M.aD7(N.r7,A.c9a(),B.a3(w,"{grade}",v),x,t.p1.a)],y.p),u,C.q,u,!0,u,u,u)},
$S:33}
A.aTE.prototype={
$2(d,e){var x,w,v,u,t,s=this.a,r=y.p,q=B.a([s.c,D.akS],r)
if(A.c92())q.push(D.Nv)
q.push(D.akP)
x=B.pw(d,1,q.length,2)
w=B.a([],r)
for(v=0;v<q.length;v+=x){u=B.a([],r)
if(v>0)u.push(C.G)
u.push(s.aBB(q,v,x))
C.b.F(w,u)}t=$.bh()
if(t.k3.a===C.o1&&A.buy(t.k2.a).length===0)C.b.F(w,B.a([C.G,D.Nv],r))
return B.a9(w,C.t,C.f,C.o,0,C.j)},
$S:270}
A.aTV.prototype={
$1(d){return B.c("weekday_"+d,null)},
$S:28}
A.aTW.prototype={
$1(d){return E.CJ(this.a,null,480,d,null)},
$S:25}
A.aTX.prototype={
$2(d,e){var x,w,v=null,u=this.a,t=u.k2.a,s=H.hm($.bs().b.a,t),r=s==null?v:s.c,q=C.c.a0($.d7().d.a.a)
s=B.a([],y.s)
if(q.length!==0)s.push(q)
if(r!=null){x=B.c("setup_plans_class_label",v)
s.push(B.a3(x,"{name}",r))}s.push(B.c("setup_plan_source_"+u.k3.a.b,v))
w=C.b.b6(s," \u2022 ")
u=t==null?v:F.mG(A.r3(t))
return new E.tA(B.c("setup_plans_schedule_title",v),w,u!=null,P.jS,v)},
$S:z+0}
A.aTY.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=this.a
switch(k.k3.a){case C.o0:return C.M
case C.hm:x=B.c("setup_plans_template",l)
k=k.k4.a
w=B.a([],y.W)
for(v=y.V,u=0;u<3;++u){t=I.iw[u]
s=t.a
r=$.cg().a
r=$.c7.i(0,r)
r=r==null?l:r.i(0,s)
w.push(new G.e5(t,r==null?s:r,C.cm,v))}return G.pX(!0,l,w,x,C.T,A.c99(),k,y.Q)
case C.o1:q=A.buy(k.k2.a)
if(q.length===0)return B.eB(l,l,l,l,C.q,B.c("no_plans_to_copy",l),l,l,!1,l,C.cw,l)
x=B.c("setup_plans_copy_source",l)
w=B.c("pick_source_plan",l)
k=k.ok.a
v=B.a([],y.c)
for(s=q.length,r=y.J,u=0;u<q.length;q.length===s||(0,B.C)(q),++u){p=q[u]
o=H.hm($.bs().b.a,p.c)
n=o==null?l:o.c
o=n==null||n.length===0
m=p.d
o=o?m:m+" \xb7 "+n
v.push(new G.e5(p.a,o,C.eG,r))}return G.pX(!0,w,v,x,C.T,A.c97(),k,y.N)}},
$S:33}
A.aTZ.prototype={
$3(d,e,f){var x,w,v,u,t,s=B.c("setup_plans_source",null),r=B.a([],y.T)
for(x=y.D,w=0;w<3;++w){v=D.aek[w]
u="setup_plan_source_"+v.b
t=$.cg().a
t=$.c7.i(0,t)
t=t==null?null:t.i(0,u)
u=t==null?u:t
r.push(new G.e5(v,u,v.gBL(0),x))}return G.pX(!0,null,r,s,C.T,A.c98(),e,y.i)},
$S:z+1};(function installTearOffs(){var x=a._static_1
x(A,"c98","c7T",2)
x(A,"c99","bLL",3)
x(A,"c97","bLK",4)
x(A,"c9a","c9P",5)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bP,[A.buE,A.buH,A.buF,A.buD,A.bnu,A.buz,A.buA,A.bqX,A.brF,A.btm,A.btl,A.bue,A.bnJ,A.aTV,A.aTW,A.aTZ])
x(B.dT,[A.buG,A.buB,A.aTA,A.aTE,A.aTX,A.aTY])
w(A.Cj,B.iR)
x(B.w,[A.aad,A.OS,A.aaf,A.aah,A.aai,A.aaj,A.aak])})()
B.cd(b.typeUniverse,JSON.parse('{"aad":{"w":[],"d":[]},"OS":{"w":[],"d":[]},"aaf":{"w":[],"d":[]},"aah":{"w":[],"d":[]},"aai":{"w":[],"d":[]},"aaj":{"w":[],"d":[]},"aak":{"w":[],"d":[]}}'))
var y=(function rtii(){var x=B.A
return{B:x("bb<Cj>"),D:x("e5<jA>"),V:x("e5<kD>"),J:x("e5<f>"),w:x("p<bb<Cj>>"),T:x("p<e5<jA>>"),W:x("p<e5<kD>>"),c:x("p<e5<f>>"),l:x("p<dw>"),s:x("p<f>"),p:x("p<d>"),U:x("p<ae?>"),m:x("p<ci?>"),X:x("q<ci>"),x:x("a_<q<ci>>"),n:x("f5"),i:x("jA"),Q:x("kD"),N:x("f"),q:x("a1<jA>"),b:x("Cj"),y:x("x"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Nu=new A.aah(null)
D.Nt=new A.aad(null)
D.a2b=new B.am(62260,"MaterialIcons",null,!1)
D.aek=x([C.hm,C.o0,C.o1],B.A("p<jA>"))
D.akP=new A.aaf(null)
D.akR=new A.aai(null)
D.Nv=new A.aaj(null)
D.akS=new A.aak(null)
D.QQ=new A.Cj(0,"save")
D.aAG=new A.Cj(1,"discard")})()};
(a=>{a["CSkW7/6AWY/pXTJ5UN8el3/yobA="]=a.current})($__dart_deferred_initializers__);