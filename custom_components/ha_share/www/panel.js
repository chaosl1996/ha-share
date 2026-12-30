var St=Object.defineProperty;var zt=(n,t,e)=>t in n?St(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var F=(n,t,e)=>zt(n,typeof t!="symbol"?t+"":t,e);var L=globalThis,H=L.ShadowRoot&&(L.ShadyCSS===void 0||L.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,V=Symbol(),at=new WeakMap,C=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==V)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(H&&t===void 0){let s=e!==void 0&&e.length===1;s&&(t=at.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&at.set(e,t))}return t}toString(){return this.cssText}},rt=n=>new C(typeof n=="string"?n:n+"",void 0,V),K=(n,...t)=>{let e=n.length===1?n[0]:t.reduce((s,i,a)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[a+1],n[0]);return new C(e,n,V)},nt=(n,t)=>{if(H)n.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let s=document.createElement("style"),i=L.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=e.cssText,n.appendChild(s)}},Q=H?n=>n:n=>n instanceof CSSStyleSheet?(t=>{let e="";for(let s of t.cssRules)e+=s.cssText;return rt(e)})(n):n;var{is:Et,defineProperty:Ct,getOwnPropertyDescriptor:Pt,getOwnPropertyNames:Ut,getOwnPropertySymbols:Tt,getPrototypeOf:Nt}=Object,_=globalThis,ot=_.trustedTypes,qt=ot?ot.emptyScript:"",Dt=_.reactiveElementPolyfillSupport,P=(n,t)=>n,X={toAttribute(n,t){switch(t){case Boolean:n=n?qt:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,t){let e=n;switch(t){case Boolean:e=n!==null;break;case Number:e=n===null?null:Number(n);break;case Object:case Array:try{e=JSON.parse(n)}catch{e=null}}return e}},pt=(n,t)=>!Et(n,t),lt={attribute:!0,type:String,converter:X,reflect:!1,useDefault:!1,hasChanged:pt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),_.litPropertyMetadata??(_.litPropertyMetadata=new WeakMap);var f=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=lt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(t,s,e);i!==void 0&&Ct(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){let{get:i,set:a}=Pt(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:i,set(r){let l=i?.call(this);a?.call(this,r),this.requestUpdate(t,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??lt}static _$Ei(){if(this.hasOwnProperty(P("elementProperties")))return;let t=Nt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(P("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(P("properties"))){let e=this.properties,s=[...Ut(e),...Tt(e)];for(let i of s)this.createProperty(i,e[i])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[s,i]of e)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[e,s]of this.elementProperties){let i=this._$Eu(e,s);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let s=new Set(t.flat(1/0).reverse());for(let i of s)e.unshift(Q(i))}else t!==void 0&&e.push(Q(t));return e}static _$Eu(t,e){let s=e.attribute;return s===!1?void 0:typeof s=="string"?s:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return nt(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){let s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(i!==void 0&&s.reflect===!0){let a=(s.converter?.toAttribute!==void 0?s.converter:X).toAttribute(e,s.type);this._$Em=t,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,e){let s=this.constructor,i=s._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let a=s.getPropertyOptions(i),r=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:X;this._$Em=i;let l=r.fromAttribute(e,a.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(t,e,s,i=!1,a){if(t!==void 0){let r=this.constructor;if(i===!1&&(a=this[t]),s??(s=r.getPropertyOptions(t)),!((s.hasChanged??pt)(a,e)||s.useDefault&&s.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:a},r){s&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,r??e??this[t]),a!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),i===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,a]of s){let{wrapped:r}=a,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,a,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};f.elementStyles=[],f.shadowRootOptions={mode:"open"},f[P("elementProperties")]=new Map,f[P("finalized")]=new Map,Dt?.({ReactiveElement:f}),(_.reactiveElementVersions??(_.reactiveElementVersions=[])).push("2.1.2");var T=globalThis,dt=n=>n,R=T.trustedTypes,ct=R?R.createPolicy("lit-html",{createHTML:n=>n}):void 0,gt="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,ft="?"+x,Mt=`<${ft}>`,k=document,N=()=>k.createComment(""),q=n=>n===null||typeof n!="object"&&typeof n!="function",st=Array.isArray,Ot=n=>st(n)||typeof n?.[Symbol.iterator]=="function",J=`[ 	
\f\r]`,U=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ht=/-->/g,ut=/>/g,w=RegExp(`>|${J}(?:([^\\s"'>=/]+)(${J}*=${J}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),vt=/'/g,bt=/"/g,_t=/^(?:script|style|textarea|title)$/i,it=n=>(t,...e)=>({_$litType$:n,strings:t,values:e}),o=it(1),Gt=it(2),Zt=it(3),A=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),mt=new WeakMap,y=k.createTreeWalker(k,129);function xt(n,t){if(!st(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return ct!==void 0?ct.createHTML(t):t}var jt=(n,t)=>{let e=n.length-1,s=[],i,a=t===2?"<svg>":t===3?"<math>":"",r=U;for(let l=0;l<e;l++){let c=n[l],d,p,h=-1,u=0;for(;u<c.length&&(r.lastIndex=u,p=r.exec(c),p!==null);)u=r.lastIndex,r===U?p[1]==="!--"?r=ht:p[1]!==void 0?r=ut:p[2]!==void 0?(_t.test(p[2])&&(i=RegExp("</"+p[2],"g")),r=w):p[3]!==void 0&&(r=w):r===w?p[0]===">"?(r=i??U,h=-1):p[1]===void 0?h=-2:(h=r.lastIndex-p[2].length,d=p[1],r=p[3]===void 0?w:p[3]==='"'?bt:vt):r===bt||r===vt?r=w:r===ht||r===ut?r=U:(r=w,i=void 0);let b=r===w&&n[l+1].startsWith("/>")?" ":"";a+=r===U?c+Mt:h>=0?(s.push(d),c.slice(0,h)+gt+c.slice(h)+x+b):c+x+(h===-2?l:b)}return[xt(n,a+(n[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),s]},D=class n{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let a=0,r=0,l=t.length-1,c=this.parts,[d,p]=jt(t,e);if(this.el=n.createElement(d,s),y.currentNode=this.el.content,e===2||e===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=y.nextNode())!==null&&c.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(gt)){let u=p[r++],b=i.getAttribute(h).split(x),m=/([.?@])?(.*)/.exec(u);c.push({type:1,index:a,name:m[2],strings:b,ctor:m[1]==="."?G:m[1]==="?"?Z:m[1]==="@"?tt:z}),i.removeAttribute(h)}else h.startsWith(x)&&(c.push({type:6,index:a}),i.removeAttribute(h));if(_t.test(i.tagName)){let h=i.textContent.split(x),u=h.length-1;if(u>0){i.textContent=R?R.emptyScript:"";for(let b=0;b<u;b++)i.append(h[b],N()),y.nextNode(),c.push({type:2,index:++a});i.append(h[u],N())}}}else if(i.nodeType===8)if(i.data===ft)c.push({type:2,index:a});else{let h=-1;for(;(h=i.data.indexOf(x,h+1))!==-1;)c.push({type:7,index:a}),h+=x.length-1}a++}}static createElement(t,e){let s=k.createElement("template");return s.innerHTML=t,s}};function S(n,t,e=n,s){if(t===A)return t;let i=s!==void 0?e._$Co?.[s]:e._$Cl,a=q(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(n),i._$AT(n,e,s)),s!==void 0?(e._$Co??(e._$Co=[]))[s]=i:e._$Cl=i),i!==void 0&&(t=S(n,i._$AS(n,t.values),i,s)),t}var Y=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??k).importNode(e,!0);y.currentNode=i;let a=y.nextNode(),r=0,l=0,c=s[0];for(;c!==void 0;){if(r===c.index){let d;c.type===2?d=new M(a,a.nextSibling,this,t):c.type===1?d=new c.ctor(a,c.name,c.strings,this,t):c.type===6&&(d=new et(a,this,t)),this._$AV.push(d),c=s[++l]}r!==c?.index&&(a=y.nextNode(),r++)}return y.currentNode=k,i}p(t){let e=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}},M=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=S(this,t,e),q(t)?t===v||t==null||t===""?(this._$AH!==v&&this._$AR(),this._$AH=v):t!==this._$AH&&t!==A&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ot(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==v&&q(this._$AH)?this._$AA.nextSibling.data=t:this.T(k.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:s}=t,i=typeof s=="number"?this._$AC(t):(s.el===void 0&&(s.el=D.createElement(xt(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{let a=new Y(i,this),r=a.u(this.options);a.p(e),this.T(r),this._$AH=a}}_$AC(t){let e=mt.get(t.strings);return e===void 0&&mt.set(t.strings,e=new D(t)),e}k(t){st(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,s,i=0;for(let a of t)i===e.length?e.push(s=new n(this.O(N()),this.O(N()),this,this.options)):s=e[i],s._$AI(a),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let s=dt(t).nextSibling;dt(t).remove(),t=s}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},z=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,a){this.type=1,this._$AH=v,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=a,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=v}_$AI(t,e=this,s,i){let a=this.strings,r=!1;if(a===void 0)t=S(this,t,e,0),r=!q(t)||t!==this._$AH&&t!==A,r&&(this._$AH=t);else{let l=t,c,d;for(t=a[0],c=0;c<a.length-1;c++)d=S(this,l[s+c],e,c),d===A&&(d=this._$AH[c]),r||(r=!q(d)||d!==this._$AH[c]),d===v?t=v:t!==v&&(t+=(d??"")+a[c+1]),this._$AH[c]=d}r&&!i&&this.j(t)}j(t){t===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},G=class extends z{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===v?void 0:t}},Z=class extends z{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==v)}},tt=class extends z{constructor(t,e,s,i,a){super(t,e,s,i,a),this.type=5}_$AI(t,e=this){if((t=S(this,t,e,0)??v)===A)return;let s=this._$AH,i=t===v&&s!==v||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,a=t!==v&&(s===v||i);i&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},et=class{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t)}};var Lt=T.litHtmlPolyfillSupport;Lt?.(D,M),(T.litHtmlVersions??(T.litHtmlVersions=[])).push("3.3.3");var $t=(n,t,e)=>{let s=e?.renderBefore??t,i=s._$litPart$;if(i===void 0){let a=e?.renderBefore??null;s._$litPart$=i=new M(t.insertBefore(N(),a),a,void 0,e??{})}return i._$AI(n),i};var O=globalThis,$=class extends f{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=$t(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return A}};$._$litElement$=!0,$.finalized=!0,O.litElementHydrateSupport?.({LitElement:$});var Ht=O.litElementPolyfillSupport;Ht?.({LitElement:$});(O.litElementVersions??(O.litElementVersions=[])).push("4.2.2");var Rt={light:"\u{1F4A1}",switch:"\u{1F50C}",lock:"\u{1F512}",cover:"\u{1FA9F}",climate:"\u{1F321}\uFE0F",media_player:"\u{1F50A}",fan:"\u{1F300}",sensor:"\u{1F4DF}",binary_sensor:"\u{1F50E}",humidifier:"\u{1F4A8}",water_heater:"\u{1F6BF}",vacuum:"\u{1F916}",button:"\u{1F518}",scene:"\u{1F3AC}",script:"\u{1F4DC}",automation:"\u2699\uFE0F",input_boolean:"\u{1F532}",input_button:"\u{1F518}",input_number:"\u{1F522}",input_select:"\u{1F4CB}",input_text:"\u270D\uFE0F",number:"\u{1F522}",select:"\u{1F4CB}",text:"\u270D\uFE0F",siren:"\u{1F4E2}",valve:"\u{1F527}",alarm_control_panel:"\u{1F6E1}\uFE0F",camera:"\u{1F4F7}",weather:"\u26C5",person:"\u{1F464}",device_tracker:"\u{1F4CD}",update:"\u2B06\uFE0F",todo:"\u{1F4DD}",calendar:"\u{1F4C5}",air_quality:"\u{1F32B}\uFE0F"},B=n=>n.split(".",1)[0],wt=n=>Rt[B(n)]||"\u26A1",yt={page_view:"\u8BBF\u95EE\u9875\u9762",password_ok:"\u5BC6\u7801\u6B63\u786E",password_fail:"\u5BC6\u7801\u9519\u8BEF",call_ok:"\u63A7\u5236\u6210\u529F",call_fail:"\u63A7\u5236\u5931\u8D25",blocked:"\u88AB\u62E6\u622A"},It=new Set(["button","input_button","scene","event"]),Bt=new Set(["light","switch","input_boolean","siren","water_heater","fan","humidifier","lock","cover","valve","climate","media_player","vacuum","button","input_button","scene","script","automation","input_number","number","input_select","select","input_text","text","alarm_control_panel"]),Wt=["\u{1F4A1}","\u{1F50C}","\u{1F512}","\u{1FA9F}","\u{1F321}\uFE0F","\u{1F50A}","\u{1F300}","\u{1F4DF}","\u{1F6AA}","\u{1F6CF}\uFE0F","\u{1F6BF}","\u{1F916}","\u26C5","\u{1F4F7}"],Ft={on:"\u5DF2\u5F00\u542F",off:"\u5DF2\u5173\u95ED",open:"\u5DF2\u6253\u5F00",opening:"\u6253\u5F00\u4E2D",closed:"\u5DF2\u5173\u95ED",closing:"\u5173\u95ED\u4E2D",locked:"\u5DF2\u4E0A\u9501",unlocked:"\u5DF2\u89E3\u9501",locking:"\u4E0A\u9501\u4E2D",unlocking:"\u89E3\u9501\u4E2D",playing:"\u64AD\u653E\u4E2D",paused:"\u5DF2\u6682\u505C",idle:"\u7A7A\u95F2",unavailable:"\u4E0D\u53EF\u7528",unknown:"\u672A\u77E5",heat:"\u5236\u70ED",cool:"\u5236\u51B7",auto:"\u81EA\u52A8",dry:"\u9664\u6E7F",fan_only:"\u9001\u98CE",home:"\u5728\u5BB6",not_home:"\u79BB\u5BB6",cleaning:"\u6E05\u626B\u4E2D",docked:"\u5DF2\u56DE\u5145",returning:"\u56DE\u5145\u4E2D"},Vt=(n,t)=>{let e=/^#([0-9a-f]{6})$/i.exec(String(n||"").trim());if(!e)return n;let s=parseInt(e[1],16);return`rgba(${s>>16&255},${s>>8&255},${s&255},${t})`},I=n=>{if(!n)return"\u2014";let t=new Date(n);return isNaN(t)?n:t.toLocaleString("zh-CN",{hour12:!1})},kt=n=>{if(!n)return"";let t=new Date(n);if(isNaN(t))return"";let e=s=>String(s).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}T${e(t.getHours())}:${e(t.getMinutes())}`},g=n=>String(n??""),At=new Set(["friendly_name","icon","entity_picture","assumed_state","restored","supported_features","device_class","state_class","editable","code_format","changed_by","entity_id"]),j=class extends ${constructor(){super(),this.narrow=!1,this._view="list",this._shares=[],this._settings=null,this._effBase="",this._draft=null,this._pickerQuery="",this._qrData=null,this._confirm=null,this._toastMsg=null,this._busy=!1,this._settingsDraft=null,this._logs=[],this._pwVisible=!1,this._logTotal=0,this._logFilter={share_id:"",start:"",end:""},this._toastTimer=null,this._dragIdx=-1,this._sel=-1,this._dznTab="global",this._pvWide=!1}firstUpdated(){this._loadAll()}async _loadAll(){if(this.hass)try{let[t,e]=await Promise.all([this.hass.callWS({type:"ha_share/settings/get"}),this.hass.callWS({type:"ha_share/shares/list"})]);this._settings=t.settings,this._effBase=t.effective_base_url||"",this._shares=e.shares}catch(t){this._toast("\u52A0\u8F7D\u5931\u8D25\uFF1A"+g(t),"error")}}_toast(t,e){this._toastMsg={text:t,type:e||""},clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this._toastMsg=null},2600)}async _copy(t){if(t)try{await navigator.clipboard.writeText(t),this._toast("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","ok")}catch{let s=document.createElement("textarea");s.value=t,document.body.appendChild(s),s.select();try{document.execCommand("copy"),this._toast("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","ok")}catch{this._toast("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236","error")}s.remove()}}_askConfirm(t,e,s,i){this._confirm={title:t,text:e,okLabel:s,onOk:i}}_statusOf(t){if(!t.enabled)return{text:"\u5DF2\u505C\u7528",cls:"st-gray"};let e=new Date;return t.start_time&&new Date(t.start_time)>e?{text:"\u672A\u5F00\u59CB",cls:"st-warn"}:t.end_time&&new Date(t.end_time)<e?{text:"\u5DF2\u8FC7\u671F",cls:"st-err"}:{text:"\u8FDB\u884C\u4E2D",cls:"st-ok"}}async _toggleShare(t){try{let e=await this.hass.callWS({type:"ha_share/shares/toggle",share_id:t.id,enabled:!t.enabled});this._replaceShare(e.share),this._toast(t.enabled?"\u5DF2\u505C\u7528\u8BE5\u5206\u4EAB":"\u5DF2\u542F\u7528\u8BE5\u5206\u4EAB","ok")}catch(e){this._toast("\u64CD\u4F5C\u5931\u8D25\uFF1A"+g(e),"error")}}async _deleteShare(t){this._askConfirm("\u5220\u9664\u5206\u4EAB",`\u786E\u5B9A\u5220\u9664\u300C${t.name}\u300D\uFF1F\u8BE5\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\uFF0C\u94FE\u63A5\u7ACB\u5373\u5931\u6548\u3002`,"\u5220\u9664",async()=>{try{await this.hass.callWS({type:"ha_share/shares/delete",share_id:t.id}),this._shares=this._shares.filter(e=>e.id!==t.id),this._toast("\u5DF2\u5220\u9664","ok")}catch(e){this._toast("\u5220\u9664\u5931\u8D25\uFF1A"+g(e),"error")}})}async _resetCounters(t){this._askConfirm("\u91CD\u7F6E\u64CD\u4F5C\u6B21\u6570",`\u5C06\u300C${t.name}\u300D\u5185\u6240\u6709\u53EF\u63A7\u5B9E\u4F53\u7684\u5269\u4F59\u6B21\u6570\u6062\u590D\u4E3A\u4E0A\u9650\u3002`,"\u91CD\u7F6E",async()=>{try{let e=await this.hass.callWS({type:"ha_share/shares/reset_counters",share_id:t.id});this._replaceShare(e.share),this._toast("\u5DF2\u91CD\u7F6E\u5168\u90E8\u8BA1\u6570","ok")}catch(e){this._toast("\u64CD\u4F5C\u5931\u8D25\uFF1A"+g(e),"error")}})}_replaceShare(t){let e=this._shares.findIndex(s=>s.id===t.id);e>=0?this._shares[e]=t:this._shares.push(t),this._shares=[...this._shares]}async _showQr(t){try{let e=await this.hass.callWS({type:"ha_share/qr",share_id:t.id});this._qrData={name:t.name,url:e.url,png:e.png}}catch(e){this._qrData={name:t.name,url:t.url||null,png:null,error:String(e)}}}_newDraft(){return{id:null,name:"",description:"",start:"",end:"",poll:"",entities:[],hasPassword:!1,newPassword:"",clearPassword:!1,ui:{theme:"light",layout:"grid",show_ids:!0,card_size:"m",card_radius:20,card_style:"solid",page_bg:"",card_bg:"",text_color:"",accent:"",columns:"auto",columns_desktop:"auto",title:"",footer:""}}}_draftFromShare(t){return{id:t.id,name:t.name||"",description:t.description||"",start:kt(t.start_time),end:kt(t.end_time),poll:t.poll_interval!=null?String(t.poll_interval):"",entities:(t.entities||[]).map(e=>({entity_id:e.entity_id,name:e.name&&e.name!==e.entity_id?e.name:this._friendlyName(e.entity_id),icon:e.icon||"",mode:e.mode||"read",limitMode:e.limit==null?"unlimited":e.limit===1?"once":"n",limit:e.limit!=null?String(e.limit):"3",showAttrs:e.attrs?"custom":e.show_attrs!==!1?"all":"none",attrs:[...e.attrs||[]],attrNames:{...e.attr_names||{}},remaining:e.remaining,section:e.section||"",span:e.span||1})),hasPassword:!!t.has_password,newPassword:"",clearPassword:!1,ui:{theme:t.ui&&t.ui.theme||"light",layout:t.ui&&t.ui.layout||"grid",show_ids:t.ui?t.ui.show_ids!==!1:!0,card_size:t.ui&&t.ui.card_size||"m",card_radius:t.ui&&t.ui.card_radius!=null?t.ui.card_radius:20,card_style:t.ui&&t.ui.card_style||"solid",page_bg:t.ui&&t.ui.page_bg||"",card_bg:t.ui&&t.ui.card_bg||"",text_color:t.ui&&t.ui.text_color||"",accent:t.ui&&t.ui.accent||"",columns:t.ui&&t.ui.columns||"auto",columns_desktop:t.ui&&t.ui.columns_desktop||"auto",title:t.ui&&t.ui.title||"",footer:t.ui&&t.ui.footer||""}}}_friendlyName(t){let e=this.hass&&this.hass.states&&this.hass.states[t];return e&&e.attributes&&e.attributes.friendly_name||t}_dispName(t){let e=String(t.name||"").trim();return e&&e!==t.entity_id?e:this._friendlyName(t.entity_id)}_entityAttrKeys(t){let e=this.hass&&this.hass.states&&this.hass.states[t];return!e||!e.attributes?[]:Object.keys(e.attributes).filter(s=>!At.has(s))}_pickerResults(){if(!this.hass||!this.hass.states)return[];let t=this._pickerQuery.trim().toLowerCase(),e=Object.keys(this.hass.states),s=t?e.filter(i=>i.toLowerCase().includes(t)||String(this.hass.states[i].attributes?.friendly_name||"").toLowerCase().includes(t)):e;return s.sort(),s.slice(0,80)}_iconTpl(t,e){let s=String(e||"").trim(),i=this.hass&&this.hass.states&&this.hass.states[t],a=s||i&&i.attributes&&i.attributes.icon||"";return a.startsWith("mdi:")?o`<ha-icon class="ic" .icon=${a}></ha-icon>`:s?o`<span class="ic">${s}</span>`:o`<span class="ic">${wt(t)}</span>`}_dragStart(t,e){if(!this._draft)return;t.preventDefault(),this._dragIdx=e,this.requestUpdate();let s=a=>{let r=this.renderRoot,l=r&&r.elementFromPoint?r.elementFromPoint(a.clientX,a.clientY):document.elementFromPoint(a.clientX,a.clientY),c=l&&l.closest?l.closest("[data-idx]"):null;if(!c)return;let d=Number(c.getAttribute("data-idx"));if(Number.isNaN(d)||d===this._dragIdx)return;let p=this._draft.entities,[h]=p.splice(this._dragIdx,1);p.splice(d,0,h),this._dragIdx=d,this.requestUpdate()},i=()=>{window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",i),window.removeEventListener("pointercancel",i),document.body.style.userSelect="",this._dragIdx=-1,this.requestUpdate()};window.addEventListener("pointermove",s),window.addEventListener("pointerup",i),window.addEventListener("pointercancel",i),document.body.style.userSelect="none"}_togglePick(t){let e=this._draft,s=e.entities.findIndex(i=>i.entity_id===t);if(s>=0)e.entities.splice(s,1);else{let i=this.hass.states[t];e.entities.push({entity_id:t,name:this._friendlyName(t),icon:"",mode:"read",limitMode:"unlimited",limit:"3",showAttrs:"all",attrs:[],attrNames:{},remaining:null,section:"",span:1})}this.requestUpdate()}async _saveShare(){let t=this._draft;if(!t.name.trim()){this._toast("\u8BF7\u586B\u5199\u5206\u4EAB\u540D\u79F0","error");return}if(!t.entities.length){this._toast("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5B9E\u4F53","error");return}if(t.start&&t.end&&new Date(t.start)>new Date(t.end)){this._toast("\u5F00\u59CB\u65F6\u95F4\u4E0D\u80FD\u665A\u4E8E\u7ED3\u675F\u65F6\u95F4","error");return}let e=t.entities.map(i=>({entity_id:i.entity_id,name:this._dispName(i),mode:i.mode,limit:i.limitMode==="unlimited"?null:i.limitMode==="once"?1:Math.max(1,parseInt(i.limit,10)||1),icon:i.icon||null,show_attrs:i.showAttrs!=="none",attrs:i.showAttrs==="custom"?[...i.attrs||[]]:null,attr_names:i.attrNames&&Object.keys(i.attrNames).length?{...i.attrNames}:null,section:i.section||"",span:Number(i.span)||1})),s={name:t.name.trim(),description:t.description.trim(),start_time:t.start||null,end_time:t.end||null,poll_interval:t.poll?Math.max(2,Math.min(10,parseInt(t.poll,10)||5)):null,entities:e,ui:t.ui};t.id&&(s.id=t.id),t.newPassword&&(s.password=t.newPassword),t.clearPassword&&(s.clear_password=!0),this._busy=!0;try{let i=await this.hass.callWS({type:"ha_share/shares/save",share:s});this._replaceShare(i.share),this._toast("\u5DF2\u4FDD\u5B58","ok");let a={url:i.share.url,png:null};try{a=await this.hass.callWS({type:"ha_share/qr",share_id:i.share.id})}catch{}this._draft=null,this._view="list",this._sel=-1,this._qrData={name:i.share.name,url:a.url||i.share.url,png:a.png}}catch(i){this._toast("\u4FDD\u5B58\u5931\u8D25\uFF1A"+g(i),"error")}finally{this._busy=!1}}_notifyOptions(){let t=this.hass&&this.hass.services&&this.hass.services.notify||{};return Object.keys(t).filter(e=>e!=="reload").map(e=>"notify."+e).sort()}_startEditSettings(){this._settingsDraft={...this._settings}}async _saveSettings(){let t=this._settingsDraft;this._busy=!0;try{let e=await this.hass.callWS({type:"ha_share/settings/save",settings:t});this._settings=e.settings,this._effBase=e.effective_base_url||"",this._toast("\u8BBE\u7F6E\u5DF2\u4FDD\u5B58","ok")}catch(e){this._toast("\u4FDD\u5B58\u5931\u8D25\uFF1A"+g(e),"error")}finally{this._busy=!1}}async _checkUrl(){let t=(this._settingsDraft.base_url||this._effBase||"").trim();if(!t){this._toast("\u8BF7\u5148\u586B\u5199\u5916\u7F51\u57FA\u7840\u5730\u5740","error");return}this._busy=!0;try{let e=await this.hass.callWS({type:"ha_share/check_url",url:t});e.ok?this._toast(`\u8FDE\u901A\u6B63\u5E38\uFF08HTTP ${e.status}\uFF09`,"ok"):this._toast("\u81EA\u68C0\u5931\u8D25\uFF1A"+g(e.error),"error")}catch(e){this._toast("\u81EA\u68C0\u5931\u8D25\uFF1A"+g(e),"error")}finally{this._busy=!1}}async _queryLogs(){let t=this._logFilter;this._busy=!0;try{let e=await this.hass.callWS({type:"ha_share/logs/query",share_id:t.share_id||void 0,start:t.start?t.start+"T00:00:00":void 0,end:t.end?t.end+"T23:59:59":void 0,limit:500});this._logs=e.logs,this._logTotal=e.total}catch(e){this._toast("\u67E5\u8BE2\u5931\u8D25\uFF1A"+g(e),"error")}finally{this._busy=!1}}_exportCsv(){if(!this._logs.length){this._toast("\u5F53\u524D\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u65E5\u5FD7","error");return}let t=["\u65F6\u95F4","IP","\u5206\u4EAB","\u4E8B\u4EF6","\u5B9E\u4F53","\u52A8\u4F5C","\u64CD\u4F5C\u524D\u5269\u4F59\u6B21\u6570","\u8BE6\u60C5"],e=this._logs.map(r=>[r.t||"",r.ip||"",r.share_name||"",yt[r.event]||r.event||"",r.entity_id||"",r.action||"",r.remaining_before!=null?String(r.remaining_before):"",r.detail||""]),s=[t,...e].map(r=>r.map(l=>`"${String(l).replace(/"/g,'""')}"`).join(",")).join(`\r
`),i=new Blob(["\uFEFF"+s],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(i),a.download="ha_share_logs.csv",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),3e3)}render(){return this.hass?o`
      <div class="wrap">
        ${this._view==="edit"?this._renderEdit():this._view==="design"?this._renderDesign():this._renderTabs()}
        ${this._view==="list"?this._renderList():""}
        ${this._view==="logs"?this._renderLogs():""}
        ${this._view==="settings"?this._renderSettings():""}
      </div>
      ${this._qrData?this._renderQrDialog():""}
      ${this._confirm?this._renderConfirm():""}
      ${this._toastMsg?this._renderToast():""}
    `:o`<div class="wrap"><div class="empty">正在加载…</div></div>`}_renderTabs(){let t=[["list","\u5206\u4EAB\u7BA1\u7406"],["logs","\u5BA1\u8BA1\u65E5\u5FD7"],["settings","\u5168\u5C40\u8BBE\u7F6E"]];return o`
      <h1>🔗 HA Share</h1>
      <p class="sub">实体临时分享网关 · 外网基础地址：${this._effBase||"\u672A\u914D\u7F6E\uFF08\u5728\u5168\u5C40\u8BBE\u7F6E\u4E2D\u586B\u5199\uFF09"}</p>
      <div class="tabs">
        ${t.map(([e,s])=>o`
          <button class="tab ${this._view===e?"active":""}" @click=${()=>{this._view=e,e==="settings"&&!this._settingsDraft&&this._startEditSettings()}}>
            ${s}
          </button>`)}
      </div>
    `}_renderList(){return o`
      <div class="row" style="justify-content:flex-end;margin-bottom:12px">
        <button class="btn primary" @click=${()=>{this._draft=this._newDraft(),this._view="edit"}}>＋ 新建分享</button>
      </div>
      ${this._shares.length===0?o`<div class="card"><div class="empty">还没有分享任务，点击右上角「新建分享」创建</div></div>`:""}
      ${this._shares.map(t=>this._renderShareCard(t))}
    `}_renderShareCard(t){let e=this._statusOf(t),s=(t.entities||[]).filter(r=>r.mode==="control"),i=s.map(r=>r.limit==null?"\u221E":`${r.remaining??r.limit}/${r.limit}`).join(" \xB7 "),a=t.start_time||t.end_time?`${t.start_time?I(t.start_time):"\u4E0D\u9650"} ~ ${t.end_time?I(t.end_time):"\u4E0D\u9650"}`:"\u6C38\u4E45\u6709\u6548";return o`
      <div class="card">
        <div class="share-head">
          <p class="share-name">${t.name}</p>
          <span class="st ${e.cls}">${e.text}</span>
        </div>
        <div class="share-meta">
          <div>${t.entities.length} 个实体（${s.length} 个可控制）</div>
          <div>创建于 <span class="nw">${I(t.created_at)}</span></div>
          <div>有效期：${a}${t.has_password?" \xB7 \u{1F510} \u5BC6\u7801\u4FDD\u62A4":""}</div>
          ${i?o`<div>剩余次数：${i}</div>`:""}
        </div>
        ${t.url?o`
          <div class="url-row">
            <span class="mono" title=${t.url}>${t.url}</span>
            <button class="btn small" @click=${()=>this._copy(t.url)}>复制</button>
          </div>`:o`<div class="hint">⚠️ 未配置外网基础地址，暂无法生成链接</div>`}
        <div class="share-actions">
          <button class="btn small" @click=${()=>{this._draft=this._draftFromShare(t),this._view="edit"}}>编辑</button>
          <button class="btn small" @click=${()=>this._showQr(t)}>二维码</button>
          ${t.url?o`<button class="btn small" @click=${()=>window.open(t.url,"_blank")}>预览</button>`:""}
          <button class="btn small" @click=${()=>this._toggleShare(t)}>${t.enabled?"\u505C\u7528":"\u542F\u7528"}</button>
          ${s.length?o`<button class="btn small" @click=${()=>this._resetCounters(t)}>重置计数</button>`:""}
          <button class="btn small danger" @click=${()=>this._deleteShare(t)}>删除</button>
        </div>
      </div>
    `}_renderFormHeader(t){return o`
      <div class="back"><button class="btn small"
        @click=${()=>{this._draft=null,this._view="list"}}>← 返回列表</button></div>
      <h1>${t}</h1>
      <div class="tabs">
        <button class="tab ${this._view==="edit"?"active":""}"
          @click=${()=>{this._view="edit"}}>分享编辑</button>
        <button class="tab ${this._view==="design"?"active":""}"
          @click=${()=>this._openDesign()}>UI 编辑</button>
      </div>
    `}_renderEdit(){let t=this._draft;return t?o`
      ${this._renderFormHeader(t.id?"\u7F16\u8F91\u5206\u4EAB":"\u65B0\u5EFA\u5206\u4EAB")}

      <div class="card">
        <label class="f">分享名称 *</label>
        <input type="text" placeholder="例如：给保洁的临时门锁权限" .value=${t.name}
          @input=${e=>{t.name=e.target.value}} />
        <label class="f">分享描述（展示在访客页面顶部）</label>
        <textarea .value=${t.description} @input=${e=>{t.description=e.target.value}}
          placeholder="例如：周一上门清洁期间可开灯与门锁，用完即止"></textarea>
      </div>

      <div class="card">
        <label class="f">选择实体（支持全部 HA 实体）</label>
        <input type="text" placeholder="搜索实体名称或 ID…" .value=${this._pickerQuery}
          @input=${e=>{this._pickerQuery=e.target.value}} />
        <div class="picker-list">
          ${this._pickerResults().map(e=>{let s=this.hass.states[e],i=t.entities.some(a=>a.entity_id===e);return o`
              <div class="pick-row" @click=${()=>this._togglePick(e)}>
                <input type="checkbox" class="cb" .checked=${i} @click=${a=>a.stopPropagation()} @change=${()=>this._togglePick(e)} />
                ${this._iconTpl(e)}
                <span class="grow">${s?.attributes?.friendly_name||e}</span>
                <span class="eid mono">${e}</span>
              </div>`})}
          ${this._pickerResults().length===0?o`<div class="pick-row" style="color:var(--hs-muted)">没有匹配的实体</div>`:""}
        </div>

        ${t.entities.length?o`
          <label class="f">已选实体（拖动左侧 ⠿ 可调整访客页显示顺序）</label>
          <div class="etab-wrap">
            <datalist id="hs-sections">
              ${[...new Set(t.entities.map(e=>e.section).filter(Boolean))].map(e=>o`<option value=${e}></option>`)}
            </datalist>
            <table class="etab">
              <thead><tr>
                <th class="drag-th" title="拖动调整顺序">⇅</th>
                <th>实体</th><th>权限</th><th>次数上限</th><th>分区</th><th>宽度</th><th title="访客页卡片左侧图标：可填 emoji（如 💡）或 mdi 图标名，留空自动使用实体自身图标">图标</th><th>属性</th><th></th>
              </tr></thead>
              <tbody>
                ${t.entities.map((e,s)=>o`
                  <tr data-idx=${s} class=${this._dragIdx===s?"dragging":""}>
                    <td class="drag-cell">
                      <span class="drag-handle" title="拖动排序" @pointerdown=${i=>this._dragStart(i,s)}>⠿</span>
                    </td>
                    <td class="ent-cell">
                      <div class="ent-name">${this._iconTpl(e.entity_id,e.icon)}<span>${this._dispName(e)}</span></div>
                      <div class="ent-eid mono">${e.entity_id}</div>
                      ${e.remaining!=null?o`<div class="rem">剩余 ${e.remaining} 次</div>`:""}
                    </td>
                    <td data-l="权限">
                      <select .value=${e.mode} @change=${i=>{e.mode=i.target.value,this.requestUpdate()}}>
                        <option value="read">只读</option>
                        <option value="control">允许控制</option>
                      </select>
                    </td>
                    <td data-l="次数上限">
                      ${e.mode==="control"?o`
                        <div class="etab-ctl">
                          <select .value=${e.limitMode} @change=${i=>{e.limitMode=i.target.value,this.requestUpdate()}}>
                            <option value="unlimited">不限次数</option>
                            <option value="once">仅 1 次</option>
                            <option value="n">限定 N 次</option>
                          </select>
                          ${e.limitMode==="n"?o`
                            <input type="number" min="1" max="999" .value=${e.limit}
                              @input=${i=>{e.limit=i.target.value}} />`:""}
                        </div>`:o`<span class="etab-ctl">—</span>`}
                    </td>
                    <td data-l="分区">
                      <input type="text" list="hs-sections" placeholder="留空不分组" .value=${e.section||""}
                        @input=${i=>{e.section=i.target.value}} />
                    </td>
                    <td data-l="宽度">
                      <select .value=${String(e.span||1)}
                        @change=${i=>{e.span=parseInt(i.target.value,10)||1,this.requestUpdate()}}>
                        <option value="1">1 列</option>
                        <option value="2">2 列</option>
                        <option value="3">整行</option>
                      </select>
                    </td>
                    <td data-l="图标"><input type="text" placeholder="留空用默认" .value=${e.icon}
                      @input=${i=>{e.icon=i.target.value}} /></td>
                    <td data-l="属性">
                      <select .value=${e.showAttrs}
                        @change=${i=>{e.showAttrs=i.target.value,e.showAttrs==="custom"&&!(e.attrs||[]).length&&(e.attrs=this._entityAttrKeys(e.entity_id)),this.requestUpdate()}}>
                        <option value="all">展示全部</option>
                        <option value="custom">自定义选择</option>
                        <option value="none">不展示</option>
                      </select>
                    </td>
                    <td class="row-end"><button class="btn small danger" @click=${()=>this._togglePick(e.entity_id)}>✕</button></td>
                  </tr>
                  ${e.showAttrs==="custom"?o`
                  <tr class="attr-cfg"><td colspan="9">
                    <div class="attr-cfg-box">
                      <div class="hint">勾选要在访客页展示的属性；右侧输入框可自定义属性显示名称。</div>
                      ${this._entityAttrKeys(e.entity_id).map(i=>o`
                        <label class="attr-cfg-row">
                          <input type="checkbox" class="cb" .checked=${(e.attrs||[]).includes(i)}
                            @change=${a=>{a.target.checked?(e.attrs=e.attrs||[]).push(i):e.attrs=(e.attrs||[]).filter(r=>r!==i),this.requestUpdate()}} />
                          <span class="mono" title=${i}>${i}</span>
                          <input type="text" placeholder="显示名称（可选）" .value=${(e.attrNames||{})[i]||""}
                            @input=${a=>{e.attrNames=e.attrNames||{},a.target.value?e.attrNames[i]=a.target.value:delete e.attrNames[i]}} />
                        </label>`)}
                      ${this._entityAttrKeys(e.entity_id).length?"":o`<div class="hint">该实体当前没有可配置的属性</div>`}
                    </div>
                  </td></tr>`:""}`)}
              </tbody>
            </table>
          </div>
          <div class="hint">仅成功执行控制动作才扣减对应实体自身的次数；查看与刷新不计。</div>`:""}
      </div>

      <div class="card">
        <label class="f">全局策略（作用于整条链接）</label>
        <div class="grid2">
          <div>
            <label class="f">开始时间（留空 = 立即生效）</label>
            <input type="datetime-local" .value=${t.start}
              @input=${e=>{t.start=e.target.value}} />
          </div>
          <div>
            <label class="f">结束时间（留空 = 永久有效）</label>
            <input type="datetime-local" .value=${t.end}
              @input=${e=>{t.end=e.target.value}} />
          </div>
        </div>
        <label class="f">访问密码 ${t.id&&t.hasPassword&&!t.clearPassword?"\uFF08\u5DF2\u8BBE\u7F6E\uFF1B\u7559\u7A7A\u4FDD\u6301\u4E0D\u53D8\uFF09":""}</label>
        <div class="row">
          <input type="${this._pwVisible?"text":"password"}" class="row-input"
            autocomplete="new-password"
            placeholder="${t.clearPassword?"\u4FDD\u5B58\u540E\u6E05\u9664\u5BC6\u7801":t.id&&t.hasPassword?"\u7559\u7A7A\u4FDD\u6301\u73B0\u6709\u5BC6\u7801":"\u53EF\u9009\uFF0C\u7559\u7A7A\u5219\u65E0\u9700\u5BC6\u7801"}"
            .value=${t.clearPassword?"":t.newPassword}
            ?disabled=${t.clearPassword}
            @input=${e=>{t.newPassword=e.target.value}} />
          <button class="btn" title="显示/隐藏明文" @click=${()=>{this._pwVisible=!this._pwVisible,this.requestUpdate()}}>${this._pwVisible?"\u{1F648} \u9690\u85CF":"\u{1F441} \u663E\u793A"}</button>
          <button class="btn" @click=${async()=>{try{let e=await this.hass.callWS({type:"ha_share/generate_password"});t.clearPassword=!1,t.newPassword=e.password,this._pwVisible=!0,this.requestUpdate()}catch{this._toast("\u751F\u6210\u5931\u8D25","error")}}}>🎲 随机</button>
          ${t.id&&t.hasPassword&&!t.clearPassword?o`
            <button class="btn danger" @click=${()=>{t.clearPassword=!0,t.newPassword="",this.requestUpdate()}}>清除密码</button>`:""}
          ${t.clearPassword?o`
            <button class="btn" @click=${()=>{t.clearPassword=!1,this.requestUpdate()}}>撤销清除</button>`:""}
        </div>
        ${t.clearPassword?o`<div class="hint">保存后该分享将不再需要密码即可访问。</div>`:""}
        <label class="f">状态轮询间隔（秒，留空用全局默认）</label>
        <input type="number" min="2" max="10" .value=${t.poll}
          @input=${e=>{t.poll=e.target.value}} />
      </div>

      <div class="row save-bar">
        <button class="btn" @click=${()=>{this._draft=null,this._view="list"}}>取消</button>
        <button class="btn primary" ?disabled=${this._busy} @click=${()=>this._saveShare()}>
          ${this._busy?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u751F\u6210\u94FE\u63A5"}
        </button>
      </div>
    `:o``}_openDesign(){let t=this._draft;if(t){if(!t.entities.length){this._toast("\u8BF7\u5148\u9009\u62E9\u81F3\u5C11\u4E00\u4E2A\u5B9E\u4F53","error");return}(this._sel<0||this._sel>=t.entities.length)&&(this._sel=0),this._view="design"}}_draftGroups(){let t=[],e=new Map;return(this._draft.entities||[]).forEach((s,i)=>{let a=String(s.section||"").trim(),r=e.get(a);r||(r={title:a,items:[]},e.set(a,r),t.push(r)),r.items.push({e:s,i})}),t}_pvTheme(){let t=this._draft.ui,e=t.theme==="dark",s=t.accent||(e?"#7b9bff":"#3f6bf5");return{dark:e,accent:s,page:t.page_bg||(e?"#0c1117":"#f4f6fb"),card:t.card_bg||(e?"#151c25":"#ffffff"),text:t.text_color||(e?"#e9edf4":"#101828"),muted:e?"#8e9aab":"#667085",line:e?"#232d3a":"#e7ebf2",chip:e?"#1d2631":"#f1f4f9"}}_pvIcon(t){let e=String(t.icon||"").trim(),s=this.hass&&this.hass.states&&this.hass.states[t.entity_id],i=e||s&&s.attributes&&s.attributes.icon||"";return i.startsWith("mdi:")?o`<ha-icon .icon=${i} style="--mdc-icon-size:20px;color:var(--pv-accent)"></ha-icon>`:i||wt(t.entity_id)}_pvAttrs(t){if(t.showAttrs==="none")return[];let e=this.hass&&this.hass.states&&this.hass.states[t.entity_id];return!e||!e.attributes?[]:(t.showAttrs==="custom"?t.attrs||[]:Object.keys(e.attributes).filter(i=>!At.has(i))).slice(0,4).map(i=>{let a=e.attributes[i];return a!=null&&typeof a=="object"&&(a=JSON.stringify(a)),a=String(a??"\u2014"),a.length>20&&(a=a.slice(0,20)+"\u2026"),[(t.attrNames||{})[i]||i,a]})}_renderPreview(){let t=this._draft,e=t.ui,s=this._pvTheme(),i=e.card_size||"m",a=e.card_radius!=null?Number(e.card_radius):20,r=i==="s"?"11px 13px":i==="l"?"19px 21px":"15px 17px",l=i==="s"?38:i==="l"?54:46,c=i==="s"?"13.5px":i==="l"?"17px":"15.5px",d=[`--pv-page:${s.page}`,`--pv-card:${s.card}`,`--pv-text:${s.text}`,`--pv-muted:${s.muted}`,`--pv-line:${s.line}`,`--pv-chip:${s.chip}`,`--pv-accent:${s.accent}`,`--pv-accent-weak:${Vt(s.accent,.15)}`,`--pv-radius:${a}px`,`--pv-pad:${r}`,`--pv-icon:${l}px`,`--pv-name:${c}`,`--pv-ok:${s.dark?"#3ddc9a":"#12946b"}`,`--pv-ok-weak:${s.dark?"rgba(61,220,154,.16)":"rgba(18,148,107,.13)"}`].join(";"),p=this._draftGroups(),h=p.length>1||!!(p[0]&&p[0].title),u=this._pvWide?e.columns_desktop||"auto":e.columns||"auto",b=["pv",`pv-style-${e.card_style||"solid"}`,`pv-layout-${e.layout||"grid"}`,this._pvWide?"wide":"narrow",`pv-cols-${u}`,e.show_ids===!1?"hide-ids":""].filter(Boolean).join(" ");return o`
      <div class=${b} style=${d}>
        <div class="pv-head">
          <h2 class="pv-h1">${e.title||t.name||"\u5206\u4EAB\u9875\u9762"}</h2>
          ${t.description?o`<p class="pv-desc">${t.description}</p>`:""}
        </div>
        ${p.map(m=>o`
          <section class="pv-sec">
            ${h?o`<div class="pv-sec-head">
              <span>${m.title||"\u5176\u4ED6"}</span><b>${m.items.length}</b></div>`:""}
            <div class="pv-grid">${m.items.map(({e:E,i:W})=>this._renderPvCard(E,W))}</div>
          </section>`)}
        <div class="pv-foot">${e.footer||""}</div>
      </div>
    `}_renderPvCard(t,e){let s=this.hass&&this.hass.states&&this.hass.states[t.entity_id],i=B(t.entity_id),a=It.has(i),r=!s||s.state!=="unavailable",l=s?s.state:"",c=s?Ft[l]||g(l):"\u2014",d=r?["locked","closed","docked"].includes(l)?"ok":["on","open","playing","home","unlocked"].includes(l)?"on":"":"bad",p=Number(t.span)||1,h=p>=3?" spfull":p===2?" sp2":"",u=a?[]:this._pvAttrs(t),b=r&&t.mode==="control"&&Bt.has(i),m=t.limitMode==="unlimited"?"":t.remaining!=null?`\u5269 ${t.remaining} \u6B21`:t.limitMode==="once"?"1 \u6B21":`${t.limit||"?"} \u6B21`;return o`
      <article class="pv-card${h}${this._sel===e?" sel":""}" data-idx=${e}
        @click=${()=>{this._sel=e,this._dznTab="card"}}>
        <div class="pv-card-head">
          <span class="pv-icon">${this._pvIcon(t)}</span>
          <div class="pv-titles">
            <div class="pv-name">${this._dispName(t)}</div>
            <div class="pv-sub">${t.entity_id}</div>
          </div>
          <div class="pv-right">
            ${a?"":o`<span class="pv-chip ${d}">${c}</span>`}
            ${m&&b?o`<span class="pv-badge">${m}</span>`:""}
          </div>
        </div>
        ${b?this._pvControls(t):""}
        ${u.length?o`
          <div class="pv-attrs">${u.map(([E,W])=>o`<span class="pv-attr">${E} <b>${W}</b></span>`)}</div>`:""}
        <span class="pv-grip" title="拖动排序" @pointerdown=${E=>this._dragStart(E,e)}>⠿</span>
      </article>
    `}_svc(t,e){let s=this.hass&&this.hass.services&&this.hass.services[t];return!!(s&&s[e])}_availableServices(t){let e=this.hass&&this.hass.states&&this.hass.states[t];if(!e||e.state==="unavailable")return[];let s=this.hass.services&&this.hass.services[B(t)];return s?Object.keys(s).filter(i=>i!=="reload"):[]}_pvControls(t){let e=t.entity_id,s=B(e),i=this.hass&&this.hass.states&&this.hass.states[e],a=i?i.state:"",r=i&&i.attributes||{},l=h=>this._svc(s,h),c=a==="on",d=(h,u)=>o`<span class="pv-btn ${u||""}">${h}</span>`,p=[];switch(s){case"button":case"input_button":l("press")&&(p=[d("\u6267\u884C","act")]);break;case"scene":l("turn_on")&&(p=[d("\u5E94\u7528\u573A\u666F","act")]);break;case"script":l("turn_on")&&(p=[d("\u8FD0\u884C","act")]);break;case"automation":l("trigger")?p=[d("\u89E6\u53D1","act")]:l("turn_on")&&(p=[d(c?"\u5173\u95ED":"\u5F00\u542F","act")]);break;case"lock":{let h=a==="locked";l("lock")&&p.push(d("\u4E0A\u9501",h?"":"act")),l("unlock")&&p.push(d("\u89E3\u9501",h?"act":"")),l("open")&&!h&&p.push(d("\u5F00\u95E8"));break}case"cover":{let h=a==="open"||a==="opening",u=a==="closed"||a==="closing";l("open_cover")&&p.push(d("\u6253\u5F00",u?"act":"")),l("stop_cover")&&p.push(d("\u505C\u6B62")),l("close_cover")&&p.push(d("\u5173\u95ED",h?"act":""));break}case"valve":{let h=a==="open"||a==="opening",u=a==="closed"||a==="closing";l("open_valve")&&p.push(d("\u6253\u5F00",u?"act":"")),l("stop_valve")&&p.push(d("\u505C\u6B62")),l("close_valve")&&p.push(d("\u5173\u95ED",h?"act":""));break}case"media_player":{l("media_previous")&&p.push(d("\u23EE")),l("media_play_pause")&&p.push(d(a==="playing"?"\u23F8":"\u25B6","act")),l("media_next")&&p.push(d("\u23ED"));break}case"vacuum":l("start")&&p.push(d("\u542F\u52A8","act")),l("pause")&&p.push(d("\u6682\u505C")),l("return_to_base")&&p.push(d("\u56DE\u5145"));break;case"climate":l("set_hvac_mode")&&Array.isArray(r.hvac_modes)&&r.hvac_modes.length&&p.push(d("\u6A21\u5F0F")),l("set_temperature")&&r.temperature!=null&&p.push(d("\u6E29\u5EA6","act"));break;case"fan":l("turn_on")&&p.push(d("\u5F00",c?"act":"")),l("turn_off")&&p.push(d("\u5173",c?"":"act")),l("set_percentage")&&r.percentage!=null&&p.push(d("\u98CE\u901F"));break;case"humidifier":l("turn_on")&&p.push(d("\u5F00",c?"act":"")),l("turn_off")&&p.push(d("\u5173",c?"":"act")),l("set_humidity")&&r.humidity!=null&&p.push(d("\u6E7F\u5EA6"));break;case"light":{l("turn_on")&&p.push(d("\u5F00",c?"act":"")),l("turn_off")&&p.push(d("\u5173",c?"":"act")),((Array.isArray(r.supported_color_modes)?r.supported_color_modes:[]).some(b=>b!=="onoff")||r.brightness!=null||r.color_temp_kelvin!=null)&&p.push(d("\u8C03\u8282"));break}case"switch":case"input_boolean":case"siren":case"water_heater":l("turn_on")&&p.push(d("\u5F00",c?"act":"")),l("turn_off")&&p.push(d("\u5173",c?"":"act"));break;case"number":case"input_number":l("set_value")&&p.push(d("\u8BBE\u7F6E\u6570\u503C","act"));break;case"select":case"input_select":l("select_option")&&p.push(d("\u9009\u62E9","act"));break;case"text":case"input_text":l("set_value")&&p.push(d("\u4FEE\u6539","act"));break;default:break}return p.length?o`<div class="pv-ctl">${p.slice(0,3)}</div>`:null}_renderDesign(){let t=this._draft;return t?o`
      ${this._renderFormHeader("\u9875\u9762\u8BBE\u8BA1")}
      <p class="sub">左侧是访客页实时预览：点击卡片在右侧编辑，拖动卡片右上角 ⠿ 调整顺序。</p>
      <datalist id="hs-sections">
        ${[...new Set(t.entities.map(e=>e.section).filter(Boolean))].map(e=>o`<option value=${e}></option>`)}
      </datalist>
      <div class="dzn">
        <div class="dzn-preview">
          <div class="pv-bar">
            <span class="lbl">实时预览 · ${this._pvWide?"\u5BBD\u5C4F":"\u624B\u673A"}</span>
            <button class="btn small" @click=${()=>{this._pvWide=!1}}>📱</button>
            <button class="btn small" @click=${()=>{this._pvWide=!0}}>💻</button>
          </div>
          <div class="pv-frame ${this._pvWide?"wide":""}">${this._renderPreview()}</div>
        </div>
        <div class="dzn-side">
          <div class="side-card">
            <div class="seg" style="margin-bottom:14px">
              <button class=${this._dznTab==="global"?"on":""}
                @click=${()=>{this._dznTab="global"}}>全局样式</button>
              <button class=${this._dznTab==="card"?"on":""}
                @click=${()=>{this._dznTab="card"}}>卡片 · ${this._sel>=0?this._sel+1:"\u2014"}</button>
            </div>
            ${this._dznTab==="global"?this._renderDznGlobal():this._renderDznCard()}
          </div>
        </div>
      </div>
      <div class="row save-bar">
        <button class="btn" @click=${()=>{this._draft=null,this._view="list"}}>取消</button>
        <button class="btn primary" ?disabled=${this._busy} @click=${()=>this._saveShare()}>
          ${this._busy?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u751F\u6210\u94FE\u63A5"}
        </button>
      </div>
    `:o``}_seg(t,e,s){return o`
      <div class="seg">
        ${e.map(([i,a])=>o`
          <button class=${String(t)===String(i)?"on":""} @click=${()=>s(i)}>${a}</button>`)}
      </div>`}_dznColor(t,e,s,i){return o`
      <div class="dzn-color">
        <span class="dzn-color-lbl">${s}</span>
        <input type="color" .value=${t[e]||i}
          @input=${a=>{t[e]=a.target.value,this.requestUpdate()}} />
        <span class="mono">${t[e]||"\u9ED8\u8BA4"}</span>
        ${t[e]?o`<button class="btn small ghost"
          @click=${()=>{t[e]="",this.requestUpdate()}}>重置</button>`:""}
      </div>`}_renderDznGlobal(){let t=this._draft.ui,e=this._pvTheme();return o`
      <label class="f" style="margin-top:0">主题</label>
      ${this._seg(t.theme||"light",[["light","\u2600\uFE0F \u6D45\u8272"],["dark","\u{1F319} \u6DF1\u8272"]],s=>{t.theme=s,this.requestUpdate()})}

      <label class="f">布局</label>
      ${this._seg(t.layout||"grid",[["grid","\u5206\u533A\u7F51\u683C"],["cards","\u5355\u5217\u5927\u5361"],["compact","\u7D27\u51D1"]],s=>{t.layout=s,this.requestUpdate()})}

      <label class="f">手机列数（≤759px 宽）</label>
      ${this._seg(t.columns||"auto",[["auto","\u81EA\u9002\u5E94"],["1","1 \u5217"],["2","2 \u5217"]],s=>{t.columns=s,this.requestUpdate()})}

      <label class="f">桌面列数（≥760px 宽）</label>
      ${this._seg(t.columns_desktop||"auto",[["auto","\u81EA\u9002\u5E94"],["2","2 \u5217"],["3","3 \u5217"],["4","4 \u5217"]],s=>{t.columns_desktop=s,this.requestUpdate()})}
      <div class="hint" style="margin-top:6px">
        手机与桌面可各配一套。卡片宽度（1 列 / 2 列 / 整行）叠加在列数之上，可混排出「两列 + 单张整行」。
      </div>

      <label class="f">卡片尺寸</label>
      ${this._seg(t.card_size||"m",[["s","\u5C0F"],["m","\u4E2D"],["l","\u5927"]],s=>{t.card_size=s,this.requestUpdate()})}

      <label class="f">卡片风格</label>
      ${this._seg(t.card_style||"solid",[["solid","\u5B9E\u5FC3"],["outline","\u63CF\u8FB9"],["glass","\u6BDB\u73BB\u7483"]],s=>{t.card_style=s,this.requestUpdate()})}

      <label class="f">卡片圆角 · ${t.card_radius!=null?t.card_radius:20}px</label>
      <input type="range" class="dzn-range" min="0" max="32"
        .value=${String(t.card_radius!=null?t.card_radius:20)}
        @input=${s=>{t.card_radius=parseInt(s.target.value,10)||0,this.requestUpdate()}} />

      <div class="opt-row" style="margin-top:14px">
        <div class="opt-txt">
          <b>显示实体 ID</b>
          <div class="hint" style="margin-top:2px">卡片副标题显示 button.xxx 之类的实体 ID</div>
        </div>
        <label class="switch">
          <input type="checkbox" .checked=${t.show_ids!==!1}
            @change=${s=>{t.show_ids=s.target.checked,this.requestUpdate()}} />
          <span class="knob"></span>
        </label>
      </div>

      <label class="f">配色</label>
      ${this._dznColor(t,"page_bg","\u9875\u9762\u80CC\u666F",e.dark?"#0c1117":"#f4f6fb")}
      ${this._dznColor(t,"card_bg","\u5361\u7247\u80CC\u666F",e.dark?"#151c25":"#ffffff")}
      ${this._dznColor(t,"text_color","\u6B63\u6587\u6587\u5B57",e.dark?"#e9edf4":"#101828")}
      ${this._dznColor(t,"accent","\u5F3A\u8C03\u8272",e.dark?"#7b9bff":"#3f6bf5")}

      <label class="f">页面标题（留空用分享名称）</label>
      <input type="text" .value=${t.title||""}
        @input=${s=>{t.title=s.target.value,this.requestUpdate()}} />

      <label class="f">底部备注文字</label>
      <input type="text" .value=${t.footer||""}
        @input=${s=>{t.footer=s.target.value,this.requestUpdate()}} />

      <div class="hint">分区名在「卡片」面板里填写；同名实体自动归入同一分区，宽度可选 1 列 / 2 列 / 整行。</div>
    `}_renderDznCard(){let t=this._draft,e=this._sel,s=e>=0?t.entities[e]:null;return s?o`
      <div class="dzn-card-head">
        <span class="ic">${this._pvIcon(s)}</span>
        <b>${this._dispName(s)}</b>
        <span class="mono">${e+1}/${t.entities.length}</span>
      </div>
      <div class="mono" style="font-size:11px;color:var(--hs-muted);word-break:break-all">${s.entity_id}</div>

      <label class="f">显示名称</label>
      <input type="text" .value=${this._dispName(s)}
        @input=${i=>{s.name=i.target.value,this.requestUpdate()}} />

      <label class="f">图标（emoji 或 mdi:xxx，留空用实体默认）</label>
      <input type="text" .value=${s.icon||""} placeholder="例如 💡 / mdi:lightbulb"
        @input=${i=>{s.icon=i.target.value,this.requestUpdate()}} />
      <div class="emoji-row">
        ${Wt.map(i=>o`
          <button class="emoji-btn" title="使用 ${i}"
            @click=${()=>{s.icon=i,this.requestUpdate()}}>${i}</button>`)}
      </div>

      ${(()=>{let i=this._availableServices(s.entity_id);return i.length?o`
          <label class="f">权限</label>
          ${this._seg(s.mode||"read",[["read","\u53EA\u8BFB"],["control","\u53EF\u63A7\u5236"]],a=>{s.mode=a,this.requestUpdate()})}
          <div class="hint">可用服务：${i.slice(0,6).join(" / ")}${i.length>6?" \u2026":""}</div>
          ${s.mode==="control"?o`
            <label class="f">操作次数上限</label>
            <div class="row">
              <select .value=${s.limitMode}
                @change=${a=>{s.limitMode=a.target.value,this.requestUpdate()}}>
                <option value="unlimited">不限次数</option>
                <option value="once">仅 1 次</option>
                <option value="n">限定 N 次</option>
              </select>
              ${s.limitMode==="n"?o`
                <input type="number" min="1" max="999" style="width:96px" .value=${s.limit}
                  @input=${a=>{s.limit=a.target.value}} />`:""}
            </div>`:""}`:o`<label class="f">权限</label>
            <div class="hint">该实体在 HA 里没有可调用的服务，访客页只展示状态，不显示任何按钮。</div>`})()}

      <label class="f">分区（留空不分组）</label>
      <input type="text" list="hs-sections" .value=${s.section||""} placeholder="例如 客厅"
        @input=${i=>{s.section=i.target.value,this.requestUpdate()}} />

      <label class="f">卡片宽度</label>
      ${this._seg(String(s.span||1),[["1","1 \u5217"],["2","2 \u5217"],["3","\u6574\u884C"]],i=>{s.span=parseInt(i,10)||1,this.requestUpdate()})}
      <div class="hint">「整行」跨满当前所有列；列为 2 时选「2 列」也是整行。</div>

      <label class="f">展示属性</label>
      <select .value=${s.showAttrs}
        @change=${i=>{s.showAttrs=i.target.value,s.showAttrs==="custom"&&!(s.attrs||[]).length&&(s.attrs=this._entityAttrKeys(s.entity_id)),this.requestUpdate()}}>
        <option value="all">展示全部</option>
        <option value="custom">自定义选择</option>
        <option value="none">不展示</option>
      </select>
      ${s.showAttrs==="custom"?o`
        <div class="attr-cfg-box" style="margin-top:8px">
          ${this._entityAttrKeys(s.entity_id).map(i=>o`
            <label class="attr-cfg-row">
              <input type="checkbox" class="cb" .checked=${(s.attrs||[]).includes(i)}
                @change=${a=>{a.target.checked?(s.attrs=s.attrs||[]).push(i):s.attrs=(s.attrs||[]).filter(r=>r!==i),this.requestUpdate()}} />
              <span class="mono" title=${i}>${i}</span>
              <input type="text" placeholder="显示名称（可选）" .value=${(s.attrNames||{})[i]||""}
                @input=${a=>{s.attrNames=s.attrNames||{},a.target.value?s.attrNames[i]=a.target.value:delete s.attrNames[i]}} />
            </label>`)}
          ${this._entityAttrKeys(s.entity_id).length?"":o`<div class="hint">该实体当前没有可配置的属性</div>`}
        </div>`:""}

      <div class="row" style="margin-top:16px">
        <button class="btn small" ?disabled=${e<=0} @click=${()=>this._moveEntity(e,-1)}>↑ 上移</button>
        <button class="btn small" ?disabled=${e>=t.entities.length-1}
          @click=${()=>this._moveEntity(e,1)}>↓ 下移</button>
        <button class="btn small danger" @click=${()=>this._removeEntity(e)}>移除</button>
      </div>
      <div class="row" style="margin-top:10px">
        <button class="btn small ghost" style="width:100%"
          @click=${()=>{this._view="edit"}}>＋ 添加 / 删除实体（返回表单）</button>
      </div>
    `:o`
        <div class="hint">点击左侧预览中的任意卡片开始编辑，也可以从下面选择：</div>
        <div class="dzn-pick">
          ${t.entities.map((i,a)=>o`
            <button class="dzn-pick-row ${this._sel===a?"on":""}"
              @click=${()=>{this._sel=a}}>
              <span class="ic">${this._pvIcon(i)}</span>
              <span>${this._dispName(i)}</span>
            </button>`)}
        </div>`}_moveEntity(t,e){let s=this._draft.entities,i=t+e;i<0||i>=s.length||([s[t],s[i]]=[s[i],s[t]],this._sel=i,this.requestUpdate())}_removeEntity(t){let e=this._draft;e.entities.splice(t,1),e.entities.length?this._sel>=e.entities.length&&(this._sel=e.entities.length-1):(this._sel=-1,this._view="edit",this._toast("\u5DF2\u79FB\u9664\uFF0C\u8BF7\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u5B9E\u4F53","error")),this.requestUpdate()}_renderSettings(){let t=this._settingsDraft;return t?o`
      <h1>全局设置</h1>
      <div class="card">
        <label class="f">外网基础地址（生成分享链接时拼接，如 https://ha.example.com）</label>
        <div class="row">
          <input type="text" class="row-input" placeholder="https://你的HA外网域名" .value=${t.base_url||""}
            @input=${e=>{t.base_url=e.target.value}} />
          <button class="btn" ?disabled=${this._busy} @click=${()=>this._checkUrl()}>自检</button>
        </div>
        ${this._effBase&&!t.base_url?o`<div class="hint">当前回退使用 HA 外部地址：${this._effBase}</div>`:""}
        <div class="grid2">
          <div>
            <label class="f">默认状态轮询间隔（2-10 秒）</label>
            <input type="number" min="2" max="10" .value=${t.poll_interval}
              @input=${e=>{t.poll_interval=parseInt(e.target.value,10)||5}} />
          </div>
          <div>
            <label class="f">日志保留天数</label>
            <input type="number" min="1" max="3650" .value=${t.log_retention_days}
              @input=${e=>{t.log_retention_days=parseInt(e.target.value,10)||90}} />
          </div>
        </div>
        <div class="grid2">
          <div>
            <label class="f">密码错误最大重试次数</label>
            <input type="number" min="1" max="100" .value=${t.max_password_retries}
              @input=${e=>{t.max_password_retries=parseInt(e.target.value,10)||5}} />
          </div>
          <div>
            <label class="f">达到上限后锁定时长（分钟）</label>
            <input type="number" min="1" max="1440" .value=${t.lockout_minutes}
              @input=${e=>{t.lockout_minutes=parseInt(e.target.value,10)||10}} />
          </div>
        </div>
        <label class="f">操作通知（可多选；访客每次控制成功后推送到所选设备）</label>
        ${(()=>{let e=String(t.notify_service||"").split(",").map(i=>i.trim()).filter(Boolean),s=this._notifyOptions();return o`
            <div class="notify-list">
              ${s.length?s.map(i=>o`
                <label class="attr-cfg-row">
                  <input type="checkbox" class="cb" .checked=${e.includes(i)}
                    @change=${a=>{let r=new Set(String(t.notify_service||"").split(",").map(l=>l.trim()).filter(Boolean));a.target.checked?r.add(i):r.delete(i),t.notify_service=[...r].join(","),this.requestUpdate()}} />
                  <span class="mono">${i}</span>
                </label>`):o`<div class="hint">没有检测到 notify 服务，请先在 HA 中配置「移动应用」集成。</div>`}
            </div>
            <input type="text" placeholder="也可手动填写，多个用英文逗号分隔"
              .value=${t.notify_service||""}
              @input=${i=>{t.notify_service=i.target.value}} />
            <div class="hint">手机推送依赖 HA 的「移动应用」集成；勾选多个时每台设备都会收到。</div>`})()}
        <div class="row" style="justify-content:flex-end;margin-top:14px">
          <button class="btn primary" ?disabled=${this._busy} @click=${()=>this._saveSettings()}>
            ${this._busy?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u8BBE\u7F6E"}
          </button>
        </div>
      </div>
    `:o`<div class="card"><div class="empty">加载中…</div></div>`}_renderLogs(){let t=this._logFilter;return o`
      <h1>审计日志</h1>
      <div class="card">
        <div class="row">
          <select style="width:auto" .value=${t.share_id}
            @change=${e=>{t.share_id=e.target.value,this.requestUpdate()}}>
            <option value="">全部分享</option>
            ${this._shares.map(e=>o`<option value=${e.id}>${e.name}</option>`)}
          </select>
          <input type="date" .value=${t.start} @input=${e=>{t.start=e.target.value}} />
          <span style="color:var(--hs-muted)">至</span>
          <input type="date" .value=${t.end} @input=${e=>{t.end=e.target.value}} />
          <button class="btn primary" ?disabled=${this._busy} @click=${()=>this._queryLogs()}>查询</button>
          <button class="btn" @click=${()=>this._exportCsv()}>导出 CSV</button>
        </div>
        <div class="hint">共 ${this._logTotal} 条记录${this._logTotal>500?"\uFF08\u4EC5\u663E\u793A\u6700\u8FD1 500 \u6761\uFF09":""}</div>
      </div>
      <div class="card">
        ${this._logs.length===0?o`<div class="empty">暂无日志，点击「查询」加载</div>`:o`
          <div class="etab-wrap">
            <table class="ltab">
              <thead><tr>
                <th>时间</th><th>IP</th><th>分享</th><th>事件</th><th>实体</th><th>动作</th><th>剩余</th><th>详情</th>
              </tr></thead>
              <tbody>
                ${this._logs.map(e=>o`
                  <tr>
                    <td class="mono">${I(e.t)}</td>
                    <td class="mono">${e.ip||"\u2014"}</td>
                    <td>${e.share_name||"\u2014"}</td>
                    <td class=${e.event==="call_ok"||e.event==="password_ok"?"ev-ok":e.event==="blocked"||e.event==="call_fail"||e.event==="password_fail"?"ev-err":"ev-mut"}>
                      ${yt[e.event]||e.event}</td>
                    <td class="mono">${e.entity_id||"\u2014"}</td>
                    <td class="mono">${e.action||"\u2014"}</td>
                    <td>${e.remaining_before!=null?e.remaining_before:"\u2014"}</td>
                    <td>${e.detail||"\u2014"}</td>
                  </tr>`)}
              </tbody>
            </table>
          </div>`}
      </div>
    `}_renderQrDialog(){let t=this._qrData;return o`
      <div class="mask" @click=${()=>{this._qrData=null}}>
        <div class="dlg" @click=${e=>e.stopPropagation()}>
          <h3>${t.name||"\u5206\u4EAB\u94FE\u63A5"}</h3>
          ${t.png?o`<img class="qr-img" alt="二维码" src=${t.png} />`:o`<p>${t.error?"\u4E8C\u7EF4\u7801\u751F\u6210\u5931\u8D25\uFF1A"+g(t.error):"\u4E8C\u7EF4\u7801\u751F\u6210\u5931\u8D25"}</p>`}
          ${t.url?o`
            <p class="mono" style="word-break:break-all">${t.url}</p>
            <div class="row">
              <button class="btn grow" @click=${()=>this._copy(t.url)}>复制链接</button>
              ${t.png?o`
                <a class="btn grow" style="text-decoration:none;text-align:center" download="ha_share_qr.png" href=${t.png}>下载二维码</a>`:""}
              <button class="btn grow" @click=${()=>window.open(t.url,"_blank")}>预览</button>
            </div>`:o`<p>未配置外网基础地址，请到「全局设置」填写后重试。</p>`}
          <div class="row"><button class="btn grow" @click=${()=>{this._qrData=null}}>关闭</button></div>
        </div>
      </div>
    `}_renderConfirm(){let t=this._confirm;return o`
      <div class="mask" @click=${()=>{this._confirm=null}}>
        <div class="dlg" @click=${e=>e.stopPropagation()}>
          <h3>${t.title}</h3>
          <p>${t.text}</p>
          <div class="row">
            <button class="btn grow" @click=${()=>{this._confirm=null}}>取消</button>
            <button class="btn grow danger" @click=${()=>{let e=t.onOk;this._confirm=null,e&&e()}}>${t.okLabel||"\u786E\u8BA4"}</button>
          </div>
        </div>
      </div>
    `}_renderToast(){let t=this._toastMsg;return o`<div class="toast show ${t.type}">${t.text}</div>`}};F(j,"properties",{hass:{attribute:!1},narrow:{type:Boolean,reflect:!1},_view:{state:!0},_shares:{state:!0},_settings:{state:!0},_effBase:{state:!0},_draft:{state:!0},_pickerQuery:{state:!0},_qrData:{state:!0},_confirm:{state:!0},_toastMsg:{state:!0},_busy:{state:!0},_settingsDraft:{state:!0},_logs:{state:!0},_pwVisible:{state:!0},_logTotal:{state:!0},_logFilter:{state:!0},_sel:{state:!0},_dznTab:{state:!0},_pvWide:{state:!0}}),F(j,"styles",K`
    :host {
      --hs-primary: var(--primary-color, #3f6bf5);
      --hs-text: var(--primary-text-color, #101828);
      --hs-muted: var(--secondary-text-color, #667085);
      --hs-card: var(--card-background-color, #fff);
      --hs-bg: var(--primary-background-color, #f4f6fb);
      --hs-line: var(--divider-color, #e7ebf2);
      --hs-err: var(--error-color, #dc2f3b);
      --hs-radius: 16px;
      --hs-shadow: 0 1px 2px rgba(16,24,40,.05), 0 12px 30px -22px rgba(16,24,40,.35);
      display: block;
      color: var(--hs-text);
      -webkit-font-smoothing: antialiased;
      font-size: 14px;
    }
    .wrap { max-width: 1000px; margin: 0 auto; padding: 18px 18px 48px; }
    h1 { font-size: 23px; font-weight: 700; letter-spacing: -.02em; margin: 10px 0 6px;
      display: flex; align-items: center; gap: 10px; }
    .sub { color: var(--hs-muted); font-size: 13px; margin: 0 0 14px; word-break: break-all; }

    /* ---------- 顶部页签：胶囊样式 ---------- */
    .tabs { display: flex; gap: 6px; margin-bottom: 18px; padding: 5px;
      background: var(--hs-bg); border: 1px solid var(--hs-line); border-radius: 13px; }
    .tab {
      appearance: none; background: none; border: none; border-radius: 9px;
      padding: 9px 18px; font-size: 13.5px; font-weight: 600; color: var(--hs-muted);
      cursor: pointer; transition: background .15s, color .15s;
    }
    .tab:hover { color: var(--hs-text); }
    .tab.active { color: #fff; background: var(--hs-primary);
      box-shadow: 0 6px 14px -8px var(--hs-primary); }

    /* ---------- 卡片 ---------- */
    .card {
      background: var(--hs-card); border-radius: var(--hs-radius);
      box-shadow: var(--hs-shadow);
      border: 1px solid var(--hs-line);
      padding: 18px; margin-bottom: 16px;
    }
    .row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .row > .row-input { flex: 1; min-width: 0; }
    .grow { flex: 1; }
    .save-bar { position: sticky; bottom: 0; z-index: 5; justify-content: flex-end;
      margin: 4px -18px -6px; padding: 14px 18px calc(14px + env(safe-area-inset-bottom));
      background: var(--hs-bg); border-top: 1px solid var(--hs-line); }

    /* ---------- 按钮 ---------- */
    button.btn {
      appearance: none; border: 1px solid var(--hs-line); background: var(--hs-bg); color: var(--hs-text);
      border-radius: 11px; min-height: 38px; padding: 8px 15px; font-size: 13.5px; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: filter .15s, transform .06s, opacity .15s;
      font-family: inherit;
    }
    button.btn:active { transform: scale(.98); }
    button.btn:hover { filter: brightness(1.03); }
    button.btn:disabled { opacity: .5; cursor: default; }
    button.btn.primary { background-color: var(--hs-primary); border-color: transparent; color: #fff;
      background-image: linear-gradient(135deg, var(--hs-primary), color-mix(in srgb, var(--hs-primary), #fff 22%));
      box-shadow: 0 8px 18px -12px var(--hs-primary); }
    button.btn.danger { color: var(--hs-err); border-color: color-mix(in srgb, var(--hs-err) 35%, transparent);
      background: color-mix(in srgb, var(--hs-err) 8%, transparent); }
    button.btn.small { min-height: 30px; padding: 4px 10px; font-size: 12px; border-radius: 9px; }
    button.btn.ghost { background: transparent; border-color: transparent; color: var(--hs-muted); }

    /* ---------- 表单 ---------- */
    label.f { display: block; font-size: 12px; font-weight: 600; color: var(--hs-muted); margin: 14px 0 6px; }
    label.f:first-child { margin-top: 0; }
    input[type=text], input[type=number], input[type=password], input[type=datetime-local], select, textarea {
      width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--hs-line);
      background: var(--hs-bg); color: var(--hs-text); font-size: 14px; box-sizing: border-box;
      font-family: inherit; transition: border-color .15s, box-shadow .15s;
    }
    textarea { resize: vertical; min-height: 60px; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--hs-primary);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--hs-primary) 16%, transparent); }
    input[type=color] { width: 42px; height: 36px; padding: 2px; border: 1px solid var(--hs-line);
      border-radius: 9px; background: var(--hs-card); cursor: pointer; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
    .hint { font-size: 12px; color: var(--hs-muted); margin-top: 6px; line-height: 1.55; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; }
    .notify-list { display: flex; flex-direction: column; gap: 6px; max-height: 200px; overflow: auto;
      border: 1px dashed var(--hs-line); border-radius: 10px; padding: 8px 10px; margin-bottom: 8px; }

    /* ---------- 状态徽标 ---------- */
    .st { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px;
      font-weight: 600; white-space: nowrap; flex: none; }
    .st-ok { background: rgba(48,145,80,.14); color: #2e9e5b; }
    .st-warn { background: rgba(240,160,20,.16); color: #c07a0a; }
    .st-err { background: rgba(219,68,55,.13); color: var(--hs-err); }
    .st-gray { background: rgba(128,128,128,.15); color: var(--hs-muted); }

    /* ---------- 分享列表 ---------- */
    .share-head { display: flex; align-items: center; gap: 10px; }
    .share-name { flex: 1; min-width: 0; font-size: 16.5px; font-weight: 650; margin: 0;
      word-break: break-all; letter-spacing: -.01em; }
    .share-meta { font-size: 12px; color: var(--hs-muted); margin-top: 6px; line-height: 1.75; }
    .share-meta .nw { white-space: nowrap; }
    .share-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
    .url-row { display: flex; align-items: center; gap: 8px; margin-top: 10px;
      background: var(--hs-bg); border: 1px solid var(--hs-line); border-radius: 11px; padding: 4px 4px 4px 12px; }
    .url-row .mono { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .url-row .btn { flex: none; }

    /* ---------- 实体图标 ---------- */
    .ic { width: 22px; height: 22px; flex: none; display: inline-flex; align-items: center;
      justify-content: center; font-size: 16px; line-height: 1; color: var(--hs-muted); }
    ha-icon.ic { --mdc-icon-size: 20px; color: var(--hs-primary); }

    /* ---------- 实体选择器 ---------- */
    .picker-list {
      max-height: 300px; overflow-y: auto; border: 1px solid var(--hs-line);
      border-radius: 12px; margin-top: 10px; background: var(--hs-card);
    }
    .pick-row {
      display: flex; align-items: center; gap: 10px; padding: 9px 12px; cursor: pointer;
      border-bottom: 1px solid var(--hs-line); font-size: 14px; transition: background .12s;
    }
    .pick-row:last-child { border-bottom: none; }
    .pick-row:hover { background: color-mix(in srgb, var(--hs-primary) 7%, transparent); }
    .pick-row .eid { color: var(--hs-muted); font-size: 12px; flex: none; max-width: 44%;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pick-row .grow { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    input.cb { width: 16px; height: 16px; flex: none; accent-color: var(--hs-primary); }

    /* ---------- 已选实体配置表 ---------- */
    .etab-wrap { overflow-x: auto; border: 1px solid var(--hs-line); border-radius: 12px; }
    table.etab { width: 100%; border-collapse: collapse; font-size: 13px; }
    table.etab th {
      text-align: left; font-size: 12px; color: var(--hs-muted); font-weight: 600;
      padding: 9px 10px; border-bottom: 1px solid var(--hs-line); white-space: nowrap;
      background: var(--hs-bg); position: sticky; top: 0; z-index: 1;
    }
    table.etab td { padding: 10px; border-bottom: 1px solid var(--hs-line); vertical-align: middle; }
    table.etab tbody tr:last-child td { border-bottom: none; }
    table.etab tbody tr { transition: background .12s; }
    table.etab tbody tr:hover { background: color-mix(in srgb, var(--hs-primary) 5%, transparent); }
    .ent-name { font-weight: 600; white-space: nowrap; display: flex; align-items: center; gap: 8px; }
    .ent-name > span { overflow: hidden; text-overflow: ellipsis; }
    .ent-eid { color: var(--hs-muted); font-size: 11px; word-break: break-all; margin-top: 3px; }
    .rem { font-size: 11px; color: var(--hs-muted); white-space: nowrap; margin-top: 3px; }
    .etab-ctl { display: flex; align-items: center; gap: 6px; }
    .row-end { text-align: right; }

    /* 拖拽排序 */
    th.drag-th { width: 34px; text-align: center; color: var(--hs-muted); }
    td.drag-cell { width: 34px; padding: 6px 4px !important; text-align: center; }
    .drag-handle {
      display: inline-flex; align-items: center; justify-content: center;
      width: 26px; height: 34px; border-radius: 8px; color: var(--hs-muted);
      cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none;
      font-size: 15px; letter-spacing: -1px; transition: background .12s, color .12s;
    }
    .drag-handle:hover { background: color-mix(in srgb, var(--hs-primary) 10%, transparent);
      color: var(--hs-primary); }
    .drag-handle:active { cursor: grabbing; }
    tr.dragging { opacity: .55; }
    tr.dragging td { background: color-mix(in srgb, var(--hs-primary) 7%, transparent) !important; }

    /* 自定义属性配置展开行 */
    tr.attr-cfg > td { padding: 4px 10px 14px; border-bottom: 1px solid var(--hs-line); }
    .attr-cfg-box { display: flex; flex-direction: column; gap: 7px; max-height: 280px; overflow-y: auto;
      border: 1px dashed var(--hs-line); border-radius: 12px; padding: 10px 12px; }
    .attr-cfg-row { display: flex; align-items: center; gap: 8px; font-size: 12px; }
    .attr-cfg-row .mono { flex: 0 0 auto; max-width: 44%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .attr-cfg-row input[type=text] { flex: 1; min-width: 0; width: auto; padding: 6px 9px; font-size: 12px; }
    .etab input[type=text] { width: 92px; padding: 6px 8px; font-size: 12px; }
    .etab td[data-l="分区"] input[type=text] { width: 108px; }
    .etab input[type=number] { width: 72px; padding: 6px 8px; font-size: 12px; }
    .etab select { width: auto; padding: 6px 8px; font-size: 12px; }

    /* ---------- 日志表 ---------- */
    table.ltab { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    table.ltab th { text-align: left; color: var(--hs-muted); font-weight: 600; padding: 8px;
      border-bottom: 1px solid var(--hs-line); white-space: nowrap; background: var(--hs-bg); }
    table.ltab td { padding: 8px; border-bottom: 1px solid var(--hs-line); word-break: break-all; }
    .ev-ok { color: #2e9e5b; font-weight: 600; }
    .ev-err { color: var(--hs-err); font-weight: 600; }
    .ev-mut { color: var(--hs-muted); }

    /* ---------- 弹层 ---------- */
    .mask { position: fixed; inset: 0; background: rgba(8,12,18,.5); z-index: 100;
      display: flex; align-items: center; justify-content: center; padding: 20px;
      -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
    .dlg { background: var(--hs-card); border-radius: 20px; padding: 22px; width: 100%;
      max-width: 400px; box-shadow: 0 24px 60px rgba(0,0,0,.32); }
    .dlg h3 { margin: 0 0 10px; font-size: 16.5px; }
    .dlg p { margin: 0 0 14px; font-size: 13px; color: var(--hs-muted); line-height: 1.65; }
    .dlg .row { margin-top: 12px; }
    .qr-img { display: block; margin: 8px auto; max-width: 240px; width: 100%; }

    .toast { position: fixed; left: 50%; bottom: calc(34px + env(safe-area-inset-bottom));
      transform: translateX(-50%) translateY(12px);
      background: rgba(18,24,33,.94); color: #fff; padding: 11px 20px; border-radius: 999px;
      font-size: 13px; opacity: 0; pointer-events: none; transition: all .2s; z-index: 120;
      max-width: 84vw; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .toast.ok { background: rgba(38,132,84,.96); }
    .toast.error { background: rgba(186,48,44,.96); }

    .empty { text-align: center; color: var(--hs-muted); padding: 40px 0; font-size: 14px; }
    .back { margin-bottom: 6px; }

    /* ---------- 输入体验 / 可访问性 ---------- */
    button.btn, .tab { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
    button.btn:focus-visible, .tab:focus-visible, input:focus-visible,
    select:focus-visible, textarea:focus-visible {
      outline: 2px solid var(--hs-primary); outline-offset: 2px;
    }
    @media (hover:hover) {
      table.ltab tbody tr:hover { background: rgba(127,127,127,.08); }
    }
    /* 触屏：输入 ≥16px 防 iOS 聚焦自动放大，控件加大到舒适触控尺寸 */
    @media (pointer:coarse) {
      input[type=text], input[type=number], input[type=password],
      input[type=datetime-local], select, textarea { font-size: 16px; }
      button.btn { min-height: 44px; padding: 10px 16px; }
      button.btn.small { min-height: 34px; padding: 8px 12px; font-size: 13px; }
      .tab { padding: 12px 18px; }
      .pick-row { padding: 12px; }
      input.cb { width: 18px; height: 18px; }
      .drag-handle { width: 34px; height: 44px; font-size: 17px; }
    }
    @media (prefers-reduced-motion:reduce) {
      *, *::before, *::after { transition: none !important; animation: none !important; }
    }

    /* ---------- 移动端适配：实体配置表卡片化 ---------- */
    @media (max-width: 640px) {
      .wrap { padding: 12px 12px 40px; }
      h1 { font-size: 20px; }
      .sub { font-size: 12px; }
      .tabs { overflow-x: auto; }
      .tab { padding: 9px 14px; font-size: 13px; flex: none; white-space: nowrap; }
      .grid2 { grid-template-columns: 1fr; }

      .row > .row-input { flex: 1 1 100%; }
      .row > .btn { flex: 1 1 auto; }
      .save-bar { margin: 4px -12px -6px; padding: 12px 12px calc(12px + env(safe-area-inset-bottom)); }
      .etab-ctl { flex-wrap: wrap; }
      .url-row { flex-wrap: nowrap; }
      .url-row .mono { min-width: 0; }
      .share-actions { display: grid; grid-template-columns: repeat(3, 1fr); }
      .share-actions button.btn { width: 100%; box-sizing: border-box; padding: 7px 4px; }
      table.etab tr { max-width: 100%; box-sizing: border-box; }
      table.etab td[data-l] { flex-wrap: wrap; }
      .etab-ctl select { max-width: 100%; }
      .etab select option { white-space: normal; }

      table.etab thead { display: none; }
      table.etab, table.etab tbody, table.etab tr { display: block; width: 100%; }
      .etab-wrap { border: none; overflow: visible; }
      table.etab tr {
        border: 1px solid var(--hs-line); border-radius: 14px;
        padding: 8px 12px 10px; margin: 0 0 12px; position: relative;
        box-shadow: var(--hs-shadow);
      }
      table.etab td {
        display: flex; align-items: center; justify-content: space-between;
        gap: 12px; padding: 7px 0; border-bottom: none;
      }
      table.etab td.ent-cell { display: block; padding: 2px 34px 6px 0; }
      table.etab td.drag-cell {
        position: absolute; top: 6px; right: 6px; width: auto; padding: 0 !important;
      }
      tr.attr-cfg > td { display: block; padding: 4px 0 10px; }
      table.etab td.ent-cell .ent-name { white-space: normal; }
      table.etab td[data-l]::before {
        content: attr(data-l); font-size: 12px; color: var(--hs-muted); flex: none;
      }
      table.etab td[data-l] > select,
      table.etab td[data-l] > input[type=text] { flex: 1; width: auto; }
      .etab-ctl { flex: 1; display: flex; justify-content: flex-end; gap: 8px; }
      .etab-ctl select { flex: 0 0 auto; }
      .etab-ctl input[type=number] { width: 76px; flex: none; }
      table.etab td.row-end { justify-content: flex-end; padding-top: 0; }
      .etab input[type=text] { width: 100%; }
      .etab select { max-width: 62%; }

      table.ltab th, table.ltab td { white-space: nowrap; }
    }

    /* ---------- 可视化设计器：左预览 + 右属性面板 ---------- */
    .dzn { display: grid; grid-template-columns: minmax(0, 1fr) 372px; gap: 16px; align-items: start; }
    .dzn-preview { background: var(--hs-bg); border: 1px solid var(--hs-line);
      border-radius: var(--hs-radius); padding: 12px; }
    .pv-bar { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; }
    .pv-bar .lbl { flex: 1; font-size: 12px; font-weight: 600; color: var(--hs-muted); }
    .pv-frame { margin: 0 auto; width: 100%; max-width: 372px; border-radius: 22px; overflow: hidden;
      border: 1px solid var(--hs-line); box-shadow: 0 18px 40px -30px rgba(16, 24, 40, .7); }
    .pv-frame.wide { max-width: 100%; }

    .pv { padding: 14px 13px 22px; min-height: 340px; font-size: 13px;
      background: var(--pv-page, #f4f6fb); color: var(--pv-text, #101828); }
    .pv-head { margin: 0 2px 12px; }
    .pv-h1 { margin: 0; font-size: 17px; font-weight: 700; letter-spacing: -.02em;
      line-height: 1.3; word-break: break-word; }
    .pv-desc { margin: 5px 0 0; font-size: 11.5px; color: var(--pv-muted);
      line-height: 1.6; white-space: pre-wrap; }
    .pv-sec { margin-bottom: 14px; }
    .pv-sec-head { display: flex; align-items: baseline; gap: 8px; margin: 0 2px 8px; }
    .pv-sec-head span { font-size: 12px; font-weight: 700; letter-spacing: .02em; color: var(--pv-muted); }
    .pv-sec-head b { font-size: 11px; font-weight: 600; color: var(--pv-muted); opacity: .7; }
    .pv-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    /* 宽屏预览模拟桌面：自适应时 3 列 */
    .pv.wide.pv-cols-auto .pv-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .pv-card { position: relative; background: var(--pv-card, #fff); border: 1px solid var(--pv-line);
      border-radius: var(--pv-radius, 20px); padding: var(--pv-pad, 15px 17px); cursor: pointer;
      transition: box-shadow .15s, outline-color .15s; }
    .pv-card:hover { box-shadow: 0 6px 18px -12px rgba(16, 24, 40, .5); }
    .pv-card.sel { outline: 2px solid var(--hs-primary); outline-offset: 1px; }
    .pv-card.sp2 { grid-column: span 2; }
    .pv-card.spfull { grid-column: 1 / -1; }
    /* 与访客页保持一致：仅在“自适应列数”下，带控制按钮的卡片独占整行 */
    .pv.narrow.pv-cols-auto .pv-card:has(.pv-ctl) { grid-column: 1 / -1; }
    .pv-card-head { display: flex; align-items: center; gap: 9px; }
    .pv-icon { flex: none; width: var(--pv-icon, 46px); height: var(--pv-icon, 46px); border-radius: 13px;
      display: flex; align-items: center; justify-content: center; font-size: 19px; line-height: 1;
      background: var(--pv-chip); overflow: hidden; }
    .pv-titles { flex: 1; min-width: 0; }
    .pv-name { font-weight: 650; font-size: var(--pv-name, 15.5px); letter-spacing: -.01em;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pv-sub { margin-top: 2px; font-size: 10.5px; color: var(--pv-muted); overflow: hidden;
      text-overflow: ellipsis; white-space: nowrap; }
    .pv.hide-ids .pv-sub { display: none; }
    .pv-right { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex: none; }
    .pv-chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px;
      border-radius: 999px; font-size: 11px; font-weight: 600; background: var(--pv-chip);
      color: var(--pv-muted); max-width: 118px; overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; }
    .pv-chip.on { background: var(--pv-accent-weak); color: var(--pv-accent); }
    .pv-chip.ok { background: var(--pv-ok-weak); color: var(--pv-ok); }
    .pv-chip.bad { background: rgba(220, 47, 59, .12); color: #dc2f3b; }
    .pv-badge { font-size: 10px; padding: 2px 7px; border-radius: 999px;
      border: 1px solid var(--pv-line); color: var(--pv-muted); white-space: nowrap; }
    .pv-attrs { display: flex; flex-wrap: wrap; gap: 5px 6px; margin-top: 9px; padding-top: 9px;
      border-top: 1px solid var(--pv-line); font-size: 10.5px; color: var(--pv-muted); }
    .pv-attr { background: var(--pv-chip); border-radius: 7px; padding: 3px 7px; max-width: 100%;
      white-space: normal; overflow-wrap: anywhere; }
    .pv-attr b { color: var(--pv-text); font-weight: 600; }
    .pv-ctl { display: flex; gap: 6px; margin-top: 9px; }
    .pv-btn { flex: 1; min-width: 0; text-align: center; font-size: 11.5px; font-weight: 600;
      padding: 5px 2px; border-radius: 9px; background: var(--pv-chip); color: var(--pv-text);
      border: 1px solid var(--pv-line);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pv-btn.act { background: var(--pv-accent); color: #fff; border-color: transparent; }
    .pv-btn.current { font-weight: 700; }
    .pv-foot { margin-top: 16px; text-align: center; font-size: 11px;
      color: var(--pv-muted); line-height: 1.6; }
    .pv-grip { position: absolute; top: -9px; right: -9px; width: 24px; height: 24px;
      border-radius: 8px; display: flex; align-items: center; justify-content: center;
      font-size: 12px; color: var(--pv-muted); background: var(--pv-card);
      border: 1px solid var(--pv-line); box-shadow: 0 2px 6px rgba(16, 24, 40, .18);
      opacity: 0; cursor: grab; touch-action: none; user-select: none;
      -webkit-user-select: none; transition: opacity .12s; }
    .pv-card:hover .pv-grip, .pv-card.sel .pv-grip { opacity: 1; }
    .pv-style-outline .pv-card { background: transparent; box-shadow: none;
      border-color: color-mix(in srgb, var(--pv-text) 18%, transparent); }
    .pv-style-glass .pv-card { background: color-mix(in srgb, var(--pv-card) 68%, transparent);
      -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
    .pv-layout-cards .pv-grid { grid-template-columns: 1fr; }
    .pv-layout-cards .pv-card.sp2, .pv-layout-cards .pv-card.spfull { grid-column: auto; }
    .pv-layout-compact .pv-card { padding: 10px 11px; }
    .pv-layout-compact .pv-icon { width: 34px; height: 34px; border-radius: 11px; font-size: 16px; }
    .pv-layout-compact .pv-name { font-size: 13px; }
    .pv-layout-compact .pv-sub, .pv-layout-compact .pv-attrs { display: none; }
    .pv-layout-compact.pv-cols-auto .pv-card.sp2,
    .pv-layout-compact.pv-cols-auto .pv-card.spfull,
    .pv-layout-compact.pv-cols-auto .pv-card:has(.pv-ctl) { grid-column: 1 / -1; }

    /* 每行列数：管理员明确指定时，优先于布局的自适应列数 */
    .pv.pv-cols-1 .pv-grid { grid-template-columns: 1fr; }
    .pv.pv-cols-1 .pv-card.sp2, .pv.pv-cols-1 .pv-card.spfull { grid-column: auto; }
    .pv.pv-cols-2 .pv-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .pv.pv-cols-2 .pv-card { padding: 12px; }
    .pv.pv-cols-2 .pv-icon { width: 36px; height: 36px; border-radius: 11px; font-size: 17px; }
    .pv.pv-cols-2 .pv-name { font-size: 14px; }
    .pv.pv-cols-2 .pv-sub, .pv.pv-cols-2 .pv-attrs { display: none; }
    /* 两列时卡片很窄：图标与状态一行，名称独占一行，避免名称被截断 */
    .pv.pv-cols-2 .pv-card-head { flex-wrap: wrap; row-gap: 6px; }
    .pv.pv-cols-2 .pv-icon { order: 1; }
    .pv.pv-cols-2 .pv-right { order: 2; flex-direction: row; align-items: center; margin-left: auto; }
    .pv.pv-cols-2 .pv-titles { order: 3; flex: 1 1 100%; }
    .pv.pv-cols-2 .pv-name { white-space: normal; overflow: hidden; text-overflow: clip;
      display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
      overflow-wrap: anywhere; line-height: 1.35; }

    .dzn-side { position: sticky; top: 12px; }
    .side-card { background: var(--hs-card); border: 1px solid var(--hs-line);
      border-radius: var(--hs-radius); box-shadow: var(--hs-shadow); padding: 16px; }
    .seg { display: flex; gap: 4px; padding: 4px; background: var(--hs-bg);
      border: 1px solid var(--hs-line); border-radius: 11px; }
    .seg button { flex: 1; appearance: none; border: none; background: none; border-radius: 8px;
      padding: 7px 4px; font-size: 12.5px; font-weight: 600; color: var(--hs-muted);
      cursor: pointer; font-family: inherit; white-space: nowrap; }
    .seg button.on { background: var(--hs-card); color: var(--hs-text);
      box-shadow: 0 1px 3px rgba(16, 24, 40, .14); }
    .opt-row { display: flex; align-items: center; gap: 12px; padding: 10px 12px;
      border: 1px solid var(--hs-line); border-radius: 12px; background: var(--hs-bg); }
    .opt-txt { flex: 1; min-width: 0; font-size: 13px; }
    .switch { position: relative; width: 46px; height: 28px; flex: none; cursor: pointer; }
    .switch input { position: absolute; opacity: 0; width: 0; height: 0; }
    .switch .knob { position: absolute; inset: 0; border-radius: 999px; background: var(--hs-bg);
      border: 1px solid var(--hs-line); transition: background .18s, border-color .18s; }
    .switch .knob::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px;
      height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
      transition: transform .18s; }
    .switch input:checked + .knob { background: var(--hs-primary); border-color: transparent; }
    .switch input:checked + .knob::after { transform: translateX(18px); }
    .dzn-color { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
    .dzn-color-lbl { flex: 1; font-size: 12.5px; color: var(--hs-muted); }
    .dzn-color .mono { font-size: 11px; color: var(--hs-muted); min-width: 52px; text-align: right; }
    .dzn-card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 14px; }
    .dzn-card-head b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; }
    .dzn-card-head .mono { font-size: 11px; color: var(--hs-muted); }
    .emoji-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
    .emoji-btn { width: 32px; height: 32px; border-radius: 9px; border: 1px solid var(--hs-line);
      background: var(--hs-bg); font-size: 16px; cursor: pointer; padding: 0; line-height: 1; }
    .emoji-btn:hover { border-color: var(--hs-primary); }
    .dzn-pick { display: flex; flex-direction: column; gap: 6px; margin-top: 10px;
      max-height: 420px; overflow: auto; }
    .dzn-pick-row { display: flex; align-items: center; gap: 8px; padding: 8px 10px;
      border-radius: 10px; border: 1px solid var(--hs-line); background: var(--hs-bg);
      cursor: pointer; font-size: 13px; text-align: left; font-family: inherit; color: var(--hs-text); }
    .dzn-pick-row.on { border-color: var(--hs-primary); }
    .dzn-pick-row span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    input[type=range].dzn-range { width: 100%; accent-color: var(--hs-primary); }

    @media (max-width: 920px) {
      .dzn { grid-template-columns: 1fr; }
      .dzn-side { position: static; }
      .pv-frame { max-width: 100%; }
    }
    @media (pointer: coarse) {
      .emoji-btn { width: 38px; height: 38px; font-size: 18px; }
      .seg button { padding: 10px 4px; }
    }
  `);customElements.define("ha-share-panel",j);
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
