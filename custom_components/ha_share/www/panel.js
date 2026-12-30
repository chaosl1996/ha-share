var $t=Object.defineProperty;var wt=(a,t,e)=>t in a?$t(a,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[t]=e;var I=(a,t,e)=>wt(a,typeof t!="symbol"?t+"":t,e);var L=globalThis,R=L.ShadowRoot&&(L.ShadyCSS===void 0||L.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,B=Symbol(),et=new WeakMap,E=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==B)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(R&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=et.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&et.set(e,t))}return t}toString(){return this.cssText}},st=a=>new E(typeof a=="string"?a:a+"",void 0,B),W=(a,...t)=>{let e=a.length===1?a[0]:t.reduce((i,s,r)=>i+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[r+1],a[0]);return new E(e,a,B)},it=(a,t)=>{if(R)a.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),s=L.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,a.appendChild(i)}},V=R?a=>a:a=>a instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return st(e)})(a):a;var{is:yt,defineProperty:kt,getOwnPropertyDescriptor:At,getOwnPropertyNames:St,getOwnPropertySymbols:Et,getPrototypeOf:Ct}=Object,f=globalThis,at=f.trustedTypes,Pt=at?at.emptyScript:"",Ut=f.reactiveElementPolyfillSupport,C=(a,t)=>a,F={toAttribute(a,t){switch(t){case Boolean:a=a?Pt:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,t){let e=a;switch(t){case Boolean:e=a!==null;break;case Number:e=a===null?null:Number(a);break;case Object:case Array:try{e=JSON.parse(a)}catch{e=null}}return e}},nt=(a,t)=>!yt(a,t),rt={attribute:!0,type:String,converter:F,reflect:!1,useDefault:!1,hasChanged:nt};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),f.litPropertyMetadata??(f.litPropertyMetadata=new WeakMap);var m=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=rt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&kt(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:r}=At(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:s,set(n){let d=s?.call(this);r?.call(this,n),this.requestUpdate(t,d,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??rt}static _$Ei(){if(this.hasOwnProperty(C("elementProperties")))return;let t=Ct(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(C("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(C("properties"))){let e=this.properties,i=[...St(e),...Et(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(V(s))}else t!==void 0&&e.push(V(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return it(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:F).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:F;this._$Em=s;let d=n.fromAttribute(e,r.type);this[s]=d??this._$Ej?.get(s)??d,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){let n=this.constructor;if(s===!1&&(r=this[t]),i??(i=n.getPropertyOptions(t)),!((i.hasChanged??nt)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,n??e??this[t]),r!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:n}=r,d=this[s];n!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,r,d)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};m.elementStyles=[],m.shadowRootOptions={mode:"open"},m[C("elementProperties")]=new Map,m[C("finalized")]=new Map,Ut?.({ReactiveElement:m}),(f.reactiveElementVersions??(f.reactiveElementVersions=[])).push("2.1.2");var U=globalThis,ot=a=>a,H=U.trustedTypes,lt=H?H.createPolicy("lit-html",{createHTML:a=>a}):void 0,bt="$lit$",v=`lit$${Math.random().toFixed(9).slice(2)}$`,gt="?"+v,zt=`<${gt}>`,y=document,z=()=>y.createComment(""),T=a=>a===null||typeof a!="object"&&typeof a!="function",G=Array.isArray,Tt=a=>G(a)||typeof a?.[Symbol.iterator]=="function",Q=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,dt=/-->/g,ct=/>/g,$=RegExp(`>|${Q}(?:([^\\s"'>=/]+)(${Q}*=${Q}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),pt=/'/g,ht=/"/g,mt=/^(?:script|style|textarea|title)$/i,tt=a=>(t,...e)=>({_$litType$:a,strings:t,values:e}),o=tt(1),Vt=tt(2),Ft=tt(3),k=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),ut=new WeakMap,w=y.createTreeWalker(y,129);function _t(a,t){if(!G(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return lt!==void 0?lt.createHTML(t):t}var Nt=(a,t)=>{let e=a.length-1,i=[],s,r=t===2?"<svg>":t===3?"<math>":"",n=P;for(let d=0;d<e;d++){let l=a[d],p,h,c=-1,g=0;for(;g<l.length&&(n.lastIndex=g,h=n.exec(l),h!==null);)g=n.lastIndex,n===P?h[1]==="!--"?n=dt:h[1]!==void 0?n=ct:h[2]!==void 0?(mt.test(h[2])&&(s=RegExp("</"+h[2],"g")),n=$):h[3]!==void 0&&(n=$):n===$?h[0]===">"?(n=s??P,c=-1):h[1]===void 0?c=-2:(c=n.lastIndex-h[2].length,p=h[1],n=h[3]===void 0?$:h[3]==='"'?ht:pt):n===ht||n===pt?n=$:n===dt||n===ct?n=P:(n=$,s=void 0);let _=n===$&&a[d+1].startsWith("/>")?" ":"";r+=n===P?l+zt:c>=0?(i.push(p),l.slice(0,c)+bt+l.slice(c)+v+_):l+v+(c===-2?d:_)}return[_t(a,r+(a[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},N=class a{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,n=0,d=t.length-1,l=this.parts,[p,h]=Nt(t,e);if(this.el=a.createElement(p,i),w.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(s=w.nextNode())!==null&&l.length<d;){if(s.nodeType===1){if(s.hasAttributes())for(let c of s.getAttributeNames())if(c.endsWith(bt)){let g=h[n++],_=s.getAttribute(c).split(v),q=/([.?@])?(.*)/.exec(g);l.push({type:1,index:r,name:q[2],strings:_,ctor:q[1]==="."?X:q[1]==="?"?Y:q[1]==="@"?J:S}),s.removeAttribute(c)}else c.startsWith(v)&&(l.push({type:6,index:r}),s.removeAttribute(c));if(mt.test(s.tagName)){let c=s.textContent.split(v),g=c.length-1;if(g>0){s.textContent=H?H.emptyScript:"";for(let _=0;_<g;_++)s.append(c[_],z()),w.nextNode(),l.push({type:2,index:++r});s.append(c[g],z())}}}else if(s.nodeType===8)if(s.data===gt)l.push({type:2,index:r});else{let c=-1;for(;(c=s.data.indexOf(v,c+1))!==-1;)l.push({type:7,index:r}),c+=v.length-1}r++}}static createElement(t,e){let i=y.createElement("template");return i.innerHTML=t,i}};function A(a,t,e=a,i){if(t===k)return t;let s=i!==void 0?e._$Co?.[i]:e._$Cl,r=T(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(a),s._$AT(a,e,i)),i!==void 0?(e._$Co??(e._$Co=[]))[i]=s:e._$Cl=s),s!==void 0&&(t=A(a,s._$AS(a,t.values),s,i)),t}var K=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??y).importNode(e,!0);w.currentNode=s;let r=w.nextNode(),n=0,d=0,l=i[0];for(;l!==void 0;){if(n===l.index){let p;l.type===2?p=new M(r,r.nextSibling,this,t):l.type===1?p=new l.ctor(r,l.name,l.strings,this,t):l.type===6&&(p=new Z(r,this,t)),this._$AV.push(p),l=i[++d]}n!==l?.index&&(r=w.nextNode(),n++)}return w.currentNode=y,s}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},M=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=A(this,t,e),T(t)?t===u||t==null||t===""?(this._$AH!==u&&this._$AR(),this._$AH=u):t!==this._$AH&&t!==k&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Tt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==u&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(y.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=N.createElement(_t(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new K(s,this),n=r.u(this.options);r.p(e),this.T(n),this._$AH=r}}_$AC(t){let e=ut.get(t.strings);return e===void 0&&ut.set(t.strings,e=new N(t)),e}k(t){G(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let r of t)s===e.length?e.push(i=new a(this.O(z()),this.O(z()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=ot(t).nextSibling;ot(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},S=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=u,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=u}_$AI(t,e=this,i,s){let r=this.strings,n=!1;if(r===void 0)t=A(this,t,e,0),n=!T(t)||t!==this._$AH&&t!==k,n&&(this._$AH=t);else{let d=t,l,p;for(t=r[0],l=0;l<r.length-1;l++)p=A(this,d[i+l],e,l),p===k&&(p=this._$AH[l]),n||(n=!T(p)||p!==this._$AH[l]),p===u?t=u:t!==u&&(t+=(p??"")+r[l+1]),this._$AH[l]=p}n&&!s&&this.j(t)}j(t){t===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},X=class extends S{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===u?void 0:t}},Y=class extends S{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==u)}},J=class extends S{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=A(this,t,e,0)??u)===k)return;let i=this._$AH,s=t===u&&i!==u||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==u&&(i===u||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Z=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){A(this,t)}};var Mt=U.litHtmlPolyfillSupport;Mt?.(N,M),(U.litHtmlVersions??(U.litHtmlVersions=[])).push("3.3.3");var ft=(a,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let r=e?.renderBefore??null;i._$litPart$=s=new M(t.insertBefore(z(),r),r,void 0,e??{})}return s._$AI(a),s};var O=globalThis,x=class extends m{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;let t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ft(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};x._$litElement$=!0,x.finalized=!0,O.litElementHydrateSupport?.({LitElement:x});var Ot=O.litElementPolyfillSupport;Ot?.({LitElement:x});(O.litElementVersions??(O.litElementVersions=[])).push("4.2.2");var Dt={light:"\u{1F4A1}",switch:"\u{1F50C}",lock:"\u{1F512}",cover:"\u{1FA9F}",climate:"\u{1F321}\uFE0F",media_player:"\u{1F50A}",fan:"\u{1F300}",sensor:"\u{1F4DF}",binary_sensor:"\u{1F50E}",humidifier:"\u{1F4A8}",water_heater:"\u{1F6BF}",vacuum:"\u{1F916}",button:"\u{1F518}",scene:"\u{1F3AC}",script:"\u{1F4DC}",automation:"\u2699\uFE0F",input_boolean:"\u{1F532}",input_button:"\u{1F518}",input_number:"\u{1F522}",input_select:"\u{1F4CB}",input_text:"\u270D\uFE0F",number:"\u{1F522}",select:"\u{1F4CB}",text:"\u270D\uFE0F",siren:"\u{1F4E2}",valve:"\u{1F527}",alarm_control_panel:"\u{1F6E1}\uFE0F",camera:"\u{1F4F7}",weather:"\u26C5",person:"\u{1F464}",device_tracker:"\u{1F4CD}",update:"\u2B06\uFE0F",todo:"\u{1F4DD}",calendar:"\u{1F4C5}",air_quality:"\u{1F32B}\uFE0F"},qt=a=>a.split(".",1)[0],Lt=a=>Dt[qt(a)]||"\u26A1",vt={page_view:"\u8BBF\u95EE\u9875\u9762",password_ok:"\u5BC6\u7801\u6B63\u786E",password_fail:"\u5BC6\u7801\u9519\u8BEF",call_ok:"\u63A7\u5236\u6210\u529F",call_fail:"\u63A7\u5236\u5931\u8D25",blocked:"\u88AB\u62E6\u622A"},j=a=>{if(!a)return"\u2014";let t=new Date(a);return isNaN(t)?a:t.toLocaleString("zh-CN",{hour12:!1})},xt=a=>{if(!a)return"";let t=new Date(a);if(isNaN(t))return"";let e=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}T${e(t.getHours())}:${e(t.getMinutes())}`},b=a=>String(a??""),Rt=new Set(["friendly_name","icon","entity_picture","assumed_state","restored","supported_features","device_class","state_class","editable","code_format","changed_by","entity_id"]),D=class extends x{constructor(){super(),this.narrow=!1,this._view="list",this._shares=[],this._settings=null,this._effBase="",this._draft=null,this._pickerQuery="",this._qrData=null,this._confirm=null,this._toastMsg=null,this._busy=!1,this._settingsDraft=null,this._logs=[],this._pwVisible=!1,this._logTotal=0,this._logFilter={share_id:"",start:"",end:""},this._toastTimer=null,this._dragIdx=-1}firstUpdated(){this._loadAll()}async _loadAll(){if(this.hass)try{let[t,e]=await Promise.all([this.hass.callWS({type:"ha_share/settings/get"}),this.hass.callWS({type:"ha_share/shares/list"})]);this._settings=t.settings,this._effBase=t.effective_base_url||"",this._shares=e.shares}catch(t){this._toast("\u52A0\u8F7D\u5931\u8D25\uFF1A"+b(t),"error")}}_toast(t,e){this._toastMsg={text:t,type:e||""},clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>{this._toastMsg=null},2600)}async _copy(t){if(t)try{await navigator.clipboard.writeText(t),this._toast("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","ok")}catch{let i=document.createElement("textarea");i.value=t,document.body.appendChild(i),i.select();try{document.execCommand("copy"),this._toast("\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F","ok")}catch{this._toast("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236","error")}i.remove()}}_askConfirm(t,e,i,s){this._confirm={title:t,text:e,okLabel:i,onOk:s}}_statusOf(t){if(!t.enabled)return{text:"\u5DF2\u505C\u7528",cls:"st-gray"};let e=new Date;return t.start_time&&new Date(t.start_time)>e?{text:"\u672A\u5F00\u59CB",cls:"st-warn"}:t.end_time&&new Date(t.end_time)<e?{text:"\u5DF2\u8FC7\u671F",cls:"st-err"}:{text:"\u8FDB\u884C\u4E2D",cls:"st-ok"}}async _toggleShare(t){try{let e=await this.hass.callWS({type:"ha_share/shares/toggle",share_id:t.id,enabled:!t.enabled});this._replaceShare(e.share),this._toast(t.enabled?"\u5DF2\u505C\u7528\u8BE5\u5206\u4EAB":"\u5DF2\u542F\u7528\u8BE5\u5206\u4EAB","ok")}catch(e){this._toast("\u64CD\u4F5C\u5931\u8D25\uFF1A"+b(e),"error")}}async _deleteShare(t){this._askConfirm("\u5220\u9664\u5206\u4EAB",`\u786E\u5B9A\u5220\u9664\u300C${t.name}\u300D\uFF1F\u8BE5\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\uFF0C\u94FE\u63A5\u7ACB\u5373\u5931\u6548\u3002`,"\u5220\u9664",async()=>{try{await this.hass.callWS({type:"ha_share/shares/delete",share_id:t.id}),this._shares=this._shares.filter(e=>e.id!==t.id),this._toast("\u5DF2\u5220\u9664","ok")}catch(e){this._toast("\u5220\u9664\u5931\u8D25\uFF1A"+b(e),"error")}})}async _resetCounters(t){this._askConfirm("\u91CD\u7F6E\u64CD\u4F5C\u6B21\u6570",`\u5C06\u300C${t.name}\u300D\u5185\u6240\u6709\u53EF\u63A7\u5B9E\u4F53\u7684\u5269\u4F59\u6B21\u6570\u6062\u590D\u4E3A\u4E0A\u9650\u3002`,"\u91CD\u7F6E",async()=>{try{let e=await this.hass.callWS({type:"ha_share/shares/reset_counters",share_id:t.id});this._replaceShare(e.share),this._toast("\u5DF2\u91CD\u7F6E\u5168\u90E8\u8BA1\u6570","ok")}catch(e){this._toast("\u64CD\u4F5C\u5931\u8D25\uFF1A"+b(e),"error")}})}_replaceShare(t){let e=this._shares.findIndex(i=>i.id===t.id);e>=0?this._shares[e]=t:this._shares.push(t),this._shares=[...this._shares]}async _showQr(t){try{let e=await this.hass.callWS({type:"ha_share/qr",share_id:t.id});this._qrData={name:t.name,url:e.url,png:e.png}}catch(e){this._qrData={name:t.name,url:t.url||null,png:null,error:String(e)}}}_newDraft(){return{id:null,name:"",description:"",start:"",end:"",poll:"",entities:[],hasPassword:!1,newPassword:"",clearPassword:!1,ui:{theme:"light",layout:"grid",show_ids:!0,card_size:"m",card_radius:20,card_style:"solid",page_bg:"",card_bg:"",text_color:"",accent:"",title:"",footer:""}}}_draftFromShare(t){return{id:t.id,name:t.name||"",description:t.description||"",start:xt(t.start_time),end:xt(t.end_time),poll:t.poll_interval!=null?String(t.poll_interval):"",entities:(t.entities||[]).map(e=>({entity_id:e.entity_id,name:e.name||e.entity_id,icon:e.icon||"",mode:e.mode||"read",limitMode:e.limit==null?"unlimited":e.limit===1?"once":"n",limit:e.limit!=null?String(e.limit):"3",showAttrs:e.attrs?"custom":e.show_attrs!==!1?"all":"none",attrs:[...e.attrs||[]],attrNames:{...e.attr_names||{}},remaining:e.remaining,section:e.section||"",span:e.span||1})),hasPassword:!!t.has_password,newPassword:"",clearPassword:!1,ui:{theme:t.ui&&t.ui.theme||"light",layout:t.ui&&t.ui.layout||"grid",show_ids:t.ui?t.ui.show_ids!==!1:!0,card_size:t.ui&&t.ui.card_size||"m",card_radius:t.ui&&t.ui.card_radius!=null?t.ui.card_radius:20,card_style:t.ui&&t.ui.card_style||"solid",page_bg:t.ui&&t.ui.page_bg||"",card_bg:t.ui&&t.ui.card_bg||"",text_color:t.ui&&t.ui.text_color||"",accent:t.ui&&t.ui.accent||"",title:t.ui&&t.ui.title||"",footer:t.ui&&t.ui.footer||""}}}_entityAttrKeys(t){let e=this.hass&&this.hass.states&&this.hass.states[t];return!e||!e.attributes?[]:Object.keys(e.attributes).filter(i=>!Rt.has(i))}_pickerResults(){if(!this.hass||!this.hass.states)return[];let t=this._pickerQuery.trim().toLowerCase(),e=Object.keys(this.hass.states),i=t?e.filter(s=>s.toLowerCase().includes(t)||String(this.hass.states[s].attributes?.friendly_name||"").toLowerCase().includes(t)):e;return i.sort(),i.slice(0,80)}_iconTpl(t,e){let i=String(e||"").trim(),s=this.hass&&this.hass.states&&this.hass.states[t],r=i||s&&s.attributes&&s.attributes.icon||"";return r.startsWith("mdi:")?o`<ha-icon class="ic" .icon=${r}></ha-icon>`:i?o`<span class="ic">${i}</span>`:o`<span class="ic">${Lt(t)}</span>`}_dragStart(t,e){if(!this._draft)return;t.preventDefault(),this._dragIdx=e,this.requestUpdate();let i=r=>{let n=this.renderRoot,d=n&&n.elementFromPoint?n.elementFromPoint(r.clientX,r.clientY):document.elementFromPoint(r.clientX,r.clientY),l=d&&d.closest?d.closest("tr[data-idx]"):null;if(!l)return;let p=Number(l.getAttribute("data-idx"));if(Number.isNaN(p)||p===this._dragIdx)return;let h=this._draft.entities,[c]=h.splice(this._dragIdx,1);h.splice(p,0,c),this._dragIdx=p,this.requestUpdate()},s=()=>{window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",s),document.body.style.userSelect="",this._dragIdx=-1,this.requestUpdate()};window.addEventListener("pointermove",i),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",s),document.body.style.userSelect="none"}_togglePick(t){let e=this._draft,i=e.entities.findIndex(s=>s.entity_id===t);if(i>=0)e.entities.splice(i,1);else{let s=this.hass.states[t];e.entities.push({entity_id:t,name:s?.attributes?.friendly_name||t,icon:"",mode:"read",limitMode:"unlimited",limit:"3",showAttrs:"all",attrs:[],attrNames:{},remaining:null,section:"",span:1})}this.requestUpdate()}async _saveShare(){let t=this._draft;if(!t.name.trim()){this._toast("\u8BF7\u586B\u5199\u5206\u4EAB\u540D\u79F0","error");return}if(!t.entities.length){this._toast("\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5B9E\u4F53","error");return}if(t.start&&t.end&&new Date(t.start)>new Date(t.end)){this._toast("\u5F00\u59CB\u65F6\u95F4\u4E0D\u80FD\u665A\u4E8E\u7ED3\u675F\u65F6\u95F4","error");return}let e=t.entities.map(s=>({entity_id:s.entity_id,mode:s.mode,limit:s.limitMode==="unlimited"?null:s.limitMode==="once"?1:Math.max(1,parseInt(s.limit,10)||1),icon:s.icon||null,show_attrs:s.showAttrs!=="none",attrs:s.showAttrs==="custom"?[...s.attrs||[]]:null,attr_names:s.attrNames&&Object.keys(s.attrNames).length?{...s.attrNames}:null,section:s.section||"",span:Number(s.span)||1})),i={name:t.name.trim(),description:t.description.trim(),start_time:t.start||null,end_time:t.end||null,poll_interval:t.poll?Math.max(2,Math.min(10,parseInt(t.poll,10)||5)):null,entities:e,ui:t.ui};t.id&&(i.id=t.id),t.newPassword&&(i.password=t.newPassword),t.clearPassword&&(i.clear_password=!0),this._busy=!0;try{let s=await this.hass.callWS({type:"ha_share/shares/save",share:i});this._replaceShare(s.share),this._toast("\u5DF2\u4FDD\u5B58","ok");let r={url:s.share.url,png:null};try{r=await this.hass.callWS({type:"ha_share/qr",share_id:s.share.id})}catch{}this._draft=null,this._view="list",this._qrData={name:s.share.name,url:r.url||s.share.url,png:r.png}}catch(s){this._toast("\u4FDD\u5B58\u5931\u8D25\uFF1A"+b(s),"error")}finally{this._busy=!1}}_notifyOptions(){let t=this.hass&&this.hass.services&&this.hass.services.notify||{};return Object.keys(t).filter(e=>e!=="reload").map(e=>"notify."+e).sort()}_startEditSettings(){this._settingsDraft={...this._settings}}async _saveSettings(){let t=this._settingsDraft;this._busy=!0;try{let e=await this.hass.callWS({type:"ha_share/settings/save",settings:t});this._settings=e.settings,this._effBase=e.effective_base_url||"",this._toast("\u8BBE\u7F6E\u5DF2\u4FDD\u5B58","ok")}catch(e){this._toast("\u4FDD\u5B58\u5931\u8D25\uFF1A"+b(e),"error")}finally{this._busy=!1}}async _checkUrl(){let t=(this._settingsDraft.base_url||this._effBase||"").trim();if(!t){this._toast("\u8BF7\u5148\u586B\u5199\u5916\u7F51\u57FA\u7840\u5730\u5740","error");return}this._busy=!0;try{let e=await this.hass.callWS({type:"ha_share/check_url",url:t});e.ok?this._toast(`\u8FDE\u901A\u6B63\u5E38\uFF08HTTP ${e.status}\uFF09`,"ok"):this._toast("\u81EA\u68C0\u5931\u8D25\uFF1A"+b(e.error),"error")}catch(e){this._toast("\u81EA\u68C0\u5931\u8D25\uFF1A"+b(e),"error")}finally{this._busy=!1}}async _queryLogs(){let t=this._logFilter;this._busy=!0;try{let e=await this.hass.callWS({type:"ha_share/logs/query",share_id:t.share_id||void 0,start:t.start?t.start+"T00:00:00":void 0,end:t.end?t.end+"T23:59:59":void 0,limit:500});this._logs=e.logs,this._logTotal=e.total}catch(e){this._toast("\u67E5\u8BE2\u5931\u8D25\uFF1A"+b(e),"error")}finally{this._busy=!1}}_exportCsv(){if(!this._logs.length){this._toast("\u5F53\u524D\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u65E5\u5FD7","error");return}let t=["\u65F6\u95F4","IP","\u5206\u4EAB","\u4E8B\u4EF6","\u5B9E\u4F53","\u52A8\u4F5C","\u64CD\u4F5C\u524D\u5269\u4F59\u6B21\u6570","\u8BE6\u60C5"],e=this._logs.map(n=>[n.t||"",n.ip||"",n.share_name||"",vt[n.event]||n.event||"",n.entity_id||"",n.action||"",n.remaining_before!=null?String(n.remaining_before):"",n.detail||""]),i=[t,...e].map(n=>n.map(d=>`"${String(d).replace(/"/g,'""')}"`).join(",")).join(`\r
`),s=new Blob(["\uFEFF"+i],{type:"text/csv;charset=utf-8"}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download="ha_share_logs.csv",r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),3e3)}render(){return this.hass?o`
      <div class="wrap">
        ${this._view==="edit"?this._renderEdit():this._renderTabs()}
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
        ${t.map(([e,i])=>o`
          <button class="tab ${this._view===e?"active":""}" @click=${()=>{this._view=e,e==="settings"&&!this._settingsDraft&&this._startEditSettings()}}>
            ${i}
          </button>`)}
      </div>
    `}_renderList(){return o`
      <div class="row" style="justify-content:flex-end;margin-bottom:12px">
        <button class="btn primary" @click=${()=>{this._draft=this._newDraft(),this._view="edit"}}>＋ 新建分享</button>
      </div>
      ${this._shares.length===0?o`<div class="card"><div class="empty">还没有分享任务，点击右上角「新建分享」创建</div></div>`:""}
      ${this._shares.map(t=>this._renderShareCard(t))}
    `}_renderShareCard(t){let e=this._statusOf(t),i=(t.entities||[]).filter(n=>n.mode==="control"),s=i.map(n=>n.limit==null?"\u221E":`${n.remaining??n.limit}/${n.limit}`).join(" \xB7 "),r=t.start_time||t.end_time?`${t.start_time?j(t.start_time):"\u4E0D\u9650"} ~ ${t.end_time?j(t.end_time):"\u4E0D\u9650"}`:"\u6C38\u4E45\u6709\u6548";return o`
      <div class="card">
        <div class="share-head">
          <p class="share-name">${t.name}</p>
          <span class="st ${e.cls}">${e.text}</span>
        </div>
        <div class="share-meta">
          <div>${t.entities.length} 个实体（${i.length} 个可控制）</div>
          <div>创建于 <span class="nw">${j(t.created_at)}</span></div>
          <div>有效期：${r}${t.has_password?" \xB7 \u{1F510} \u5BC6\u7801\u4FDD\u62A4":""}</div>
          ${s?o`<div>剩余次数：${s}</div>`:""}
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
          ${i.length?o`<button class="btn small" @click=${()=>this._resetCounters(t)}>重置计数</button>`:""}
          <button class="btn small danger" @click=${()=>this._deleteShare(t)}>删除</button>
        </div>
      </div>
    `}_renderEdit(){let t=this._draft;return t?o`
      <div class="back"><button class="btn small" @click=${()=>{this._draft=null,this._view="list"}}>← 返回列表</button></div>
      <h1>${t.id?"\u7F16\u8F91\u5206\u4EAB":"\u65B0\u5EFA\u5206\u4EAB"}</h1>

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
          ${this._pickerResults().map(e=>{let i=this.hass.states[e],s=t.entities.some(r=>r.entity_id===e);return o`
              <div class="pick-row" @click=${()=>this._togglePick(e)}>
                <input type="checkbox" class="cb" .checked=${s} @click=${r=>r.stopPropagation()} @change=${()=>this._togglePick(e)} />
                ${this._iconTpl(e)}
                <span class="grow">${i?.attributes?.friendly_name||e}</span>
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
                ${t.entities.map((e,i)=>o`
                  <tr data-idx=${i} class=${this._dragIdx===i?"dragging":""}>
                    <td class="drag-cell">
                      <span class="drag-handle" title="拖动排序" @pointerdown=${s=>this._dragStart(s,i)}>⠿</span>
                    </td>
                    <td class="ent-cell">
                      <div class="ent-name">${this._iconTpl(e.entity_id,e.icon)}<span>${e.name}</span></div>
                      <div class="ent-eid mono">${e.entity_id}</div>
                      ${e.remaining!=null?o`<div class="rem">剩余 ${e.remaining} 次</div>`:""}
                    </td>
                    <td data-l="权限">
                      <select .value=${e.mode} @change=${s=>{e.mode=s.target.value,this.requestUpdate()}}>
                        <option value="read">只读</option>
                        <option value="control">允许控制</option>
                      </select>
                    </td>
                    <td data-l="次数上限">
                      ${e.mode==="control"?o`
                        <div class="etab-ctl">
                          <select .value=${e.limitMode} @change=${s=>{e.limitMode=s.target.value,this.requestUpdate()}}>
                            <option value="unlimited">不限次数</option>
                            <option value="once">仅 1 次</option>
                            <option value="n">限定 N 次</option>
                          </select>
                          ${e.limitMode==="n"?o`
                            <input type="number" min="1" max="999" .value=${e.limit}
                              @input=${s=>{e.limit=s.target.value}} />`:""}
                        </div>`:o`<span class="etab-ctl">—</span>`}
                    </td>
                    <td data-l="分区">
                      <input type="text" list="hs-sections" placeholder="留空不分组" .value=${e.section||""}
                        @input=${s=>{e.section=s.target.value}} />
                    </td>
                    <td data-l="宽度">
                      <select .value=${String(e.span||1)}
                        @change=${s=>{e.span=parseInt(s.target.value,10)||1,this.requestUpdate()}}>
                        <option value="1">1 列</option>
                        <option value="2">2 列</option>
                        <option value="3">整行</option>
                      </select>
                    </td>
                    <td data-l="图标"><input type="text" placeholder="留空用默认" .value=${e.icon}
                      @input=${s=>{e.icon=s.target.value}} /></td>
                    <td data-l="属性">
                      <select .value=${e.showAttrs}
                        @change=${s=>{e.showAttrs=s.target.value,e.showAttrs==="custom"&&!(e.attrs||[]).length&&(e.attrs=this._entityAttrKeys(e.entity_id)),this.requestUpdate()}}>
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
                      ${this._entityAttrKeys(e.entity_id).map(s=>o`
                        <label class="attr-cfg-row">
                          <input type="checkbox" class="cb" .checked=${(e.attrs||[]).includes(s)}
                            @change=${r=>{r.target.checked?(e.attrs=e.attrs||[]).push(s):e.attrs=(e.attrs||[]).filter(n=>n!==s),this.requestUpdate()}} />
                          <span class="mono" title=${s}>${s}</span>
                          <input type="text" placeholder="显示名称（可选）" .value=${(e.attrNames||{})[s]||""}
                            @input=${r=>{e.attrNames=e.attrNames||{},r.target.value?e.attrNames[s]=r.target.value:delete e.attrNames[s]}} />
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

      <div class="card">
        <label class="f">访客页面 UI 自定义</label>
        <div class="grid2">
          <div>
            <label class="f">主题</label>
            <select .value=${t.ui.theme} @change=${e=>{t.ui.theme=e.target.value,this.requestUpdate()}}>
              <option value="light">浅色</option>
              <option value="dark">深色</option>
            </select>
          </div>
          <div>
            <label class="f">页面标题（留空用分享名称）</label>
            <input type="text" .value=${t.ui.title} @input=${e=>{t.ui.title=e.target.value}} />
          </div>
        </div>
        <label class="f">卡片布局</label>
        <select .value=${t.ui.layout||"grid"} @change=${e=>{t.ui.layout=e.target.value,this.requestUpdate()}}>
          <option value="grid">分区网格（类 Lovelace，按分区 + 列宽排列）</option>
          <option value="cards">单列大卡片</option>
          <option value="compact">紧凑模式（隐藏次要信息）</option>
        </select>
        <div class="hint">分区名在下方实体表格的「分区」列填写，同名实体归入同一分区；宽度可选 1 列 / 2 列 / 整行。</div>
        <div class="grid2">
          <div>
            <label class="f">卡片尺寸</label>
            <select .value=${t.ui.card_size||"m"} @change=${e=>{t.ui.card_size=e.target.value,this.requestUpdate()}}>
              <option value="s">小 · 信息紧凑</option>
              <option value="m">中 · 默认</option>
              <option value="l">大 · 易点按</option>
            </select>
          </div>
          <div>
            <label class="f">卡片风格</label>
            <select .value=${t.ui.card_style||"solid"} @change=${e=>{t.ui.card_style=e.target.value,this.requestUpdate()}}>
              <option value="solid">实心卡片</option>
              <option value="outline">描边卡片</option>
              <option value="glass">毛玻璃</option>
            </select>
          </div>
        </div>
        <div class="grid2">
          <div>
            <label class="f">卡片圆角（0-32 px）</label>
            <input type="number" min="0" max="32" .value=${t.ui.card_radius!=null?t.ui.card_radius:20}
              @input=${e=>{t.ui.card_radius=parseInt(e.target.value,10)||0}} />
          </div>
          <div>
            <label class="f">页面背景色</label>
            ${this._renderColor(t.ui,"page_bg")}
          </div>
        </div>
        <label class="attr-cfg-row" style="margin-top:6px">
          <input type="checkbox" class="cb" .checked=${t.ui.show_ids!==!1}
            @change=${e=>{t.ui.show_ids=e.target.checked}} />
          <span>在卡片副标题显示实体 ID（如 button.tan_ke_300_xxx）</span>
        </label>
        <div class="grid2">
          <div>
            <label class="f">卡片背景色</label>
            ${this._renderColor(t.ui,"card_bg")}
          </div>
          <div>
            <label class="f">正文文字颜色</label>
            ${this._renderColor(t.ui,"text_color")}
          </div>
        </div>
        <label class="f">操作按钮强调色</label>
        ${this._renderColor(t.ui,"accent")}
        <label class="f">底部备注文字</label>
        <input type="text" .value=${t.ui.footer} @input=${e=>{t.ui.footer=e.target.value}} />
      </div>

      <div class="row save-bar">
        <button class="btn" @click=${()=>{this._draft=null,this._view="list"}}>取消</button>
        <button class="btn primary" ?disabled=${this._busy} @click=${()=>this._saveShare()}>
          ${this._busy?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58\u5E76\u751F\u6210\u94FE\u63A5"}
        </button>
      </div>
    `:o``}_renderColor(t,e){return o`
      <div class="color-row">
        <input type="color" .value=${t[e]||"#4f6ef7"}
          @input=${i=>{t[e]=i.target.value,this.requestUpdate()}} />
        <span class="mono">${t[e]||"\u4E3B\u9898\u9ED8\u8BA4"}</span>
        ${t[e]?o`<button class="btn small" @click=${()=>{t[e]="",this.requestUpdate()}}>清除</button>`:""}
      </div>
    `}_renderSettings(){let t=this._settingsDraft;return t?o`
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
        ${(()=>{let e=String(t.notify_service||"").split(",").map(s=>s.trim()).filter(Boolean),i=this._notifyOptions();return o`
            <div class="notify-list">
              ${i.length?i.map(s=>o`
                <label class="attr-cfg-row">
                  <input type="checkbox" class="cb" .checked=${e.includes(s)}
                    @change=${r=>{let n=new Set(String(t.notify_service||"").split(",").map(d=>d.trim()).filter(Boolean));r.target.checked?n.add(s):n.delete(s),t.notify_service=[...n].join(","),this.requestUpdate()}} />
                  <span class="mono">${s}</span>
                </label>`):o`<div class="hint">没有检测到 notify 服务，请先在 HA 中配置「移动应用」集成。</div>`}
            </div>
            <input type="text" placeholder="也可手动填写，多个用英文逗号分隔"
              .value=${t.notify_service||""}
              @input=${s=>{t.notify_service=s.target.value}} />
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
                    <td class="mono">${j(e.t)}</td>
                    <td class="mono">${e.ip||"\u2014"}</td>
                    <td>${e.share_name||"\u2014"}</td>
                    <td class=${e.event==="call_ok"||e.event==="password_ok"?"ev-ok":e.event==="blocked"||e.event==="call_fail"||e.event==="password_fail"?"ev-err":"ev-mut"}>
                      ${vt[e.event]||e.event}</td>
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
          ${t.png?o`<img class="qr-img" alt="二维码" src=${t.png} />`:o`<p>${t.error?"\u4E8C\u7EF4\u7801\u751F\u6210\u5931\u8D25\uFF1A"+b(t.error):"\u4E8C\u7EF4\u7801\u751F\u6210\u5931\u8D25"}</p>`}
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
    `}_renderToast(){let t=this._toastMsg;return o`<div class="toast show ${t.type}">${t.text}</div>`}};I(D,"properties",{hass:{attribute:!1},narrow:{type:Boolean,reflect:!1},_view:{state:!0},_shares:{state:!0},_settings:{state:!0},_effBase:{state:!0},_draft:{state:!0},_pickerQuery:{state:!0},_qrData:{state:!0},_confirm:{state:!0},_toastMsg:{state:!0},_busy:{state:!0},_settingsDraft:{state:!0},_logs:{state:!0},_pwVisible:{state:!0},_logTotal:{state:!0},_logFilter:{state:!0}}),I(D,"styles",W`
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
    .color-row { display: flex; align-items: center; gap: 10px; }
    .color-row .mono { flex: 1; }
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
  `);customElements.define("ha-share-panel",D);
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
