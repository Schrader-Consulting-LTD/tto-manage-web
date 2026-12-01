((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
bq9(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=A.dm(J.cy(f,new B.bqa())),k=A.a([],y.o),j=l==null,i=j?m:l.f
i=J.ag(i==null?C.fe:i)
while(i.q()){x=i.gG(i)
if(x.f!==C.pv)k.push(x)}if(e!=null&&e.xi(d))return new B.pV(D.pG,e,m,d)
if(j||k.length===0)return new B.pV(D.lu,m,m,d)
w=A.he(d)*60+A.j9(d)
j=y.n
v=A.Q(new A.a6(k,new B.bqb(d,w),j),j.h("y.E"))
C.b.c2(v,new B.bqc())
u=A.a3n(A.iI(d),A.fh(d),A.iH(d),0,0,0,0)
if(v.length!==0){t=C.b.gR(v)
return new B.pV(D.jA,u.mX(A.eZ(0,0,0,0,t.e,0).a),t.f,d)}for(j=y.b,s=0;s<=7;++s){r=u.mX(864e8*s)
i=A.a([],j)
for(x=k.length,q=s<=0,p=0;p<k.length;k.length===x||(0,A.C)(k),++p){o=k[p]
if(o.c===A.Aq(r))n=!q||o.d>w
else n=!1
if(n)i.push(o.d)}C.b.iO(i)
if(i.length!==0)return new B.pV(D.lt,r.mX(6e7*C.b.gR(i)),m,d)}return new B.pV(D.lt,m,m,d)},
DE:function DE(d,e){this.a=d
this.b=e},
pV:function pV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAT:function aAT(){},
bqa:function bqa(){},
bqb:function bqb(d,e){this.a=d
this.b=e},
bqc:function bqc(){},
axI(d){var x
switch(d.a){case 5:x=C.aL
break
case 4:x=C.b7
break
case 2:x=C.am
break
case 3:x=C.d4
break
case 7:x=C.jL
break
case 6:x=C.cb
break
case 1:x=C.cb
break
case 0:x=C.cb
break
default:x=null}return x}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[64],B)
D=c[151]
B.DE.prototype={
L(){return"ClassNowKind."+this.b}}
B.pV.prototype={
gdY(d){var x
switch(this.a.a){case 0:x=B.axI(C.lg)
break
case 1:x=B.axI(C.fB)
break
case 2:x=B.axI(C.js)
break
case 3:x=C.cb
break
default:x=null}return x},
gBL(d){var x
switch(this.a.a){case 0:x=D.a2_
break
case 1:x=D.a1x
break
case 2:x=D.a1y
break
case 3:x=D.xX
break
default:x=null}return x},
giG(d){var x,w=null
switch(this.a.a){case 0:x=A.c("class_now_temporarily_open",w)
break
case 1:x=this.c===C.hK?A.c("class_now_blocked_calls",w):A.c("class_now_blocked",w)
break
case 2:x=A.c("class_now_open",w)
break
case 3:x=A.c("class_now_no_plan",w)
break
default:x=w}return x},
gHr(d){var x,w,v,u=null,t="{time}",s=this.b,r=new B.aAT(),q=this.a
$label0$0:{if(D.pG===q||D.jA===q){if(s==null)x=""
else{x=A.c("class_now_until",u)
w=r.$1(s)
x=A.a3(x,t,w)}break $label0$0}if(D.lt===q){if(s==null)x=A.c("class_now_no_more_blocks",u)
else{v=this.gaJO()
$label1$1:{if(0===v){x=A.c("class_now_next_block_today",u)
w=r.$1(s)
x=A.a3(x,t,w)
break $label1$1}if(1===v){x=A.c("class_now_next_block_tomorrow",u)
w=r.$1(s)
x=A.a3(x,t,w)
break $label1$1}x=A.c("class_now_next_block",u)
w=A.c("weekday_short_"+A.Aq(s),u)
x=A.a3(x,"{day}",w)
x=A.a3(x,"{date}","\u200e"+A.iH(s)+"."+A.fh(s))
w=r.$1(s)
x=A.a3(x,t,w)
break $label1$1}}break $label0$0}if(D.lu===q){x=A.c("class_now_no_plan_hint",u)
break $label0$0}x=u}return x},
gaJO(){var x,w=this.b
if(w==null)return null
x=this.d
return C.e.dc(A.a3n(A.iI(w),A.fh(w),A.iH(w),0,0,0,0).eV(A.a3n(A.iI(x),A.fh(x),A.iH(x),0,0,0,0)).a,864e8)}}
var z=a.updateTypes([])
B.aAT.prototype={
$1(d){return A.jK(A.he(d)*60+A.j9(d))},
$S:310}
B.bqa.prototype={
$1(d){return d.e},
$S:27}
B.bqb.prototype={
$1(d){var x
if(d.c===A.Aq(this.a)){x=this.b
x=d.d<=x&&x<d.e}else x=!1
return x},
$S:56}
B.bqc.prototype={
$2(d,e){var x=e.f===C.lf?1:0,w=x-(d.f===C.lf?1:0)
return w!==0?w:C.e.b3(e.e,d.e)},
$S:293};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.DE,A.iR)
x(B.pV,A.F)
w(A.bP,[B.aAT,B.bqa,B.bqb])
x(B.bqc,A.dT)})()
var y={o:A.A("p<dw>"),b:A.A("p<r>"),n:A.A("a6<dw>")};(function constants(){D.pG=new B.DE(0,"temporarilyOpen")
D.jA=new B.DE(1,"blocked")
D.lt=new B.DE(2,"open")
D.lu=new B.DE(3,"noPlan")
D.a1x=new A.am(58286,"MaterialIcons",null,!1)
D.a1y=new A.am(58288,"MaterialIcons",null,!1)
D.xX=new A.am(61485,"MaterialIcons",null,!1)
D.a2_=new A.am(61845,"MaterialIcons",null,!1)})()};
(a=>{a["ahzDA9mv0QnmktBqe60+TlyaFVY="]=a.current})($__dart_deferred_initializers__);