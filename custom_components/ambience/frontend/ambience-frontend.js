/* Ambience — bundled output. Do not edit by hand. */
var hd=Object.defineProperty;var pd=Object.getOwnPropertyDescriptor;var h=(r,n,e,t)=>{for(var i=t>1?void 0:t?pd(n,e):n,s=r.length-1,a;s>=0;s--)(a=r[s])&&(i=(t?a(n,e,i):a(i))||i);return t&&i&&hd(n,e,i),i};var an=globalThis,ln=an.ShadowRoot&&(an.ShadyCSS===void 0||an.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Lr=Symbol(),Bs=new WeakMap,mi=class{constructor(n,e,t){if(this._$cssResult$=!0,t!==Lr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=n,this.t=e}get styleSheet(){let n=this.o,e=this.t;if(ln&&n===void 0){let t=e!==void 0&&e.length===1;t&&(n=Bs.get(e)),n===void 0&&((this.o=n=new CSSStyleSheet).replaceSync(this.cssText),t&&Bs.set(e,n))}return n}toString(){return this.cssText}},Vs=r=>new mi(typeof r=="string"?r:r+"",void 0,Lr),C=(r,...n)=>{let e=r.length===1?r[0]:n.reduce((t,i,s)=>t+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[s+1],r[0]);return new mi(e,r,Lr)},Ks=(r,n)=>{if(ln)r.adoptedStyleSheets=n.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of n){let t=document.createElement("style"),i=an.litNonce;i!==void 0&&t.setAttribute("nonce",i),t.textContent=e.cssText,r.appendChild(t)}},Tr=ln?r=>r:r=>r instanceof CSSStyleSheet?(n=>{let e="";for(let t of n.cssRules)e+=t.cssText;return Vs(e)})(r):r;var{is:md,defineProperty:_d,getOwnPropertyDescriptor:gd,getOwnPropertyNames:fd,getOwnPropertySymbols:vd,getPrototypeOf:yd}=Object,dn=globalThis,Gs=dn.trustedTypes,bd=Gs?Gs.emptyScript:"",wd=dn.reactiveElementPolyfillSupport,_i=(r,n)=>r,gi={toAttribute(r,n){switch(n){case Boolean:r=r?bd:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,n){let e=r;switch(n){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},cn=(r,n)=>!md(r,n),Ys={attribute:!0,type:String,converter:gi,reflect:!1,useDefault:!1,hasChanged:cn};Symbol.metadata??=Symbol("metadata"),dn.litPropertyMetadata??=new WeakMap;var We=class extends HTMLElement{static addInitializer(n){this._$Ei(),(this.l??=[]).push(n)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(n,e=Ys){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(n)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(n,e),!e.noAccessor){let t=Symbol(),i=this.getPropertyDescriptor(n,t,e);i!==void 0&&_d(this.prototype,n,i)}}static getPropertyDescriptor(n,e,t){let{get:i,set:s}=gd(this.prototype,n)??{get(){return this[e]},set(a){this[e]=a}};return{get:i,set(a){let c=i?.call(this);s?.call(this,a),this.requestUpdate(n,c,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(n){return this.elementProperties.get(n)??Ys}static _$Ei(){if(this.hasOwnProperty(_i("elementProperties")))return;let n=yd(this);n.finalize(),n.l!==void 0&&(this.l=[...n.l]),this.elementProperties=new Map(n.elementProperties)}static finalize(){if(this.hasOwnProperty(_i("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_i("properties"))){let e=this.properties,t=[...fd(e),...vd(e)];for(let i of t)this.createProperty(i,e[i])}let n=this[Symbol.metadata];if(n!==null){let e=litPropertyMetadata.get(n);if(e!==void 0)for(let[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let i=this._$Eu(e,t);i!==void 0&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(n){let e=[];if(Array.isArray(n)){let t=new Set(n.flat(1/0).reverse());for(let i of t)e.unshift(Tr(i))}else n!==void 0&&e.push(Tr(n));return e}static _$Eu(n,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof n=="string"?n.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(n=>this.enableUpdating=n),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(n=>n(this))}addController(n){(this._$EO??=new Set).add(n),this.renderRoot!==void 0&&this.isConnected&&n.hostConnected?.()}removeController(n){this._$EO?.delete(n)}_$E_(){let n=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(n.set(t,this[t]),delete this[t]);n.size>0&&(this._$Ep=n)}createRenderRoot(){let n=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ks(n,this.constructor.elementStyles),n}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(n=>n.hostConnected?.())}enableUpdating(n){}disconnectedCallback(){this._$EO?.forEach(n=>n.hostDisconnected?.())}attributeChangedCallback(n,e,t){this._$AK(n,t)}_$ET(n,e){let t=this.constructor.elementProperties.get(n),i=this.constructor._$Eu(n,t);if(i!==void 0&&t.reflect===!0){let s=(t.converter?.toAttribute!==void 0?t.converter:gi).toAttribute(e,t.type);this._$Em=n,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(n,e){let t=this.constructor,i=t._$Eh.get(n);if(i!==void 0&&this._$Em!==i){let s=t.getPropertyOptions(i),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:gi;this._$Em=i;let c=a.fromAttribute(e,s.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(n,e,t,i=!1,s){if(n!==void 0){let a=this.constructor;if(i===!1&&(s=this[n]),t??=a.getPropertyOptions(n),!((t.hasChanged??cn)(s,e)||t.useDefault&&t.reflect&&s===this._$Ej?.get(n)&&!this.hasAttribute(a._$Eu(n,t))))return;this.C(n,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(n,e,{useDefault:t,reflect:i,wrapped:s},a){t&&!(this._$Ej??=new Map).has(n)&&(this._$Ej.set(n,a??e??this[n]),s!==!0||a!==void 0)||(this._$AL.has(n)||(this.hasUpdated||t||(e=void 0),this._$AL.set(n,e)),i===!0&&this._$Em!==n&&(this._$Eq??=new Set).add(n))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let n=this.scheduleUpdate();return n!=null&&await n,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[i,s]of t){let{wrapped:a}=s,c=this[i];a!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,s,c)}}let n=!1,e=this._$AL;try{n=this.shouldUpdate(e),n?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw n=!1,this._$EM(),t}n&&this._$AE(e)}willUpdate(n){}_$AE(n){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(n)),this.updated(n)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(n){return!0}update(n){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(n){}firstUpdated(n){}};We.elementStyles=[],We.shadowRootOptions={mode:"open"},We[_i("elementProperties")]=new Map,We[_i("finalized")]=new Map,wd?.({ReactiveElement:We}),(dn.reactiveElementVersions??=[]).push("2.1.2");var Rr=globalThis,Qs=r=>r,un=Rr.trustedTypes,Js=un?un.createPolicy("lit-html",{createHTML:r=>r}):void 0,Dr="$lit$",Be=`lit$${Math.random().toFixed(9).slice(2)}$`,Ir="?"+Be,xd=`<${Ir}>`,Et=document,vi=()=>Et.createComment(""),yi=r=>r===null||typeof r!="object"&&typeof r!="function",Nr=Array.isArray,no=r=>Nr(r)||typeof r?.[Symbol.iterator]=="function",Pr=`[ 	
\f\r]`,fi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zs=/-->/g,Xs=/>/g,St=RegExp(`>|${Pr}(?:([^\\s"'>=/]+)(${Pr}*=${Pr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),eo=/'/g,to=/"/g,ro=/^(?:script|style|textarea|title)$/i,Hr=r=>(n,...e)=>({_$litType$:r,strings:n,values:e}),d=Hr(1),Su=Hr(2),Cu=Hr(3),_e=Symbol.for("lit-noChange"),I=Symbol.for("lit-nothing"),io=new WeakMap,Ct=Et.createTreeWalker(Et,129);function so(r,n){if(!Nr(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Js!==void 0?Js.createHTML(n):n}var oo=(r,n)=>{let e=r.length-1,t=[],i,s=n===2?"<svg>":n===3?"<math>":"",a=fi;for(let c=0;c<e;c++){let p=r[c],m,_,y=-1,k=0;for(;k<p.length&&(a.lastIndex=k,_=a.exec(p),_!==null);)k=a.lastIndex,a===fi?_[1]==="!--"?a=Zs:_[1]!==void 0?a=Xs:_[2]!==void 0?(ro.test(_[2])&&(i=RegExp("</"+_[2],"g")),a=St):_[3]!==void 0&&(a=St):a===St?_[0]===">"?(a=i??fi,y=-1):_[1]===void 0?y=-2:(y=a.lastIndex-_[2].length,m=_[1],a=_[3]===void 0?St:_[3]==='"'?to:eo):a===to||a===eo?a=St:a===Zs||a===Xs?a=fi:(a=St,i=void 0);let E=a===St&&r[c+1].startsWith("/>")?" ":"";s+=a===fi?p+xd:y>=0?(t.push(m),p.slice(0,y)+Dr+p.slice(y)+Be+E):p+Be+(y===-2?c:E)}return[so(r,s+(r[e]||"<?>")+(n===2?"</svg>":n===3?"</math>":"")),t]},bi=class r{constructor({strings:n,_$litType$:e},t){let i;this.parts=[];let s=0,a=0,c=n.length-1,p=this.parts,[m,_]=oo(n,e);if(this.el=r.createElement(m,t),Ct.currentNode=this.el.content,e===2||e===3){let y=this.el.content.firstChild;y.replaceWith(...y.childNodes)}for(;(i=Ct.nextNode())!==null&&p.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let y of i.getAttributeNames())if(y.endsWith(Dr)){let k=_[a++],E=i.getAttribute(y).split(Be),H=/([.?@])?(.*)/.exec(k);p.push({type:1,index:s,name:H[2],strings:E,ctor:H[1]==="."?pn:H[1]==="?"?mn:H[1]==="@"?_n:Lt}),i.removeAttribute(y)}else y.startsWith(Be)&&(p.push({type:6,index:s}),i.removeAttribute(y));if(ro.test(i.tagName)){let y=i.textContent.split(Be),k=y.length-1;if(k>0){i.textContent=un?un.emptyScript:"";for(let E=0;E<k;E++)i.append(y[E],vi()),Ct.nextNode(),p.push({type:2,index:++s});i.append(y[k],vi())}}}else if(i.nodeType===8)if(i.data===Ir)p.push({type:2,index:s});else{let y=-1;for(;(y=i.data.indexOf(Be,y+1))!==-1;)p.push({type:7,index:s}),y+=Be.length-1}s++}}static createElement(n,e){let t=Et.createElement("template");return t.innerHTML=n,t}};function At(r,n,e=r,t){if(n===_e)return n;let i=t!==void 0?e._$Co?.[t]:e._$Cl,s=yi(n)?void 0:n._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(r),i._$AT(r,e,t)),t!==void 0?(e._$Co??=[])[t]=i:e._$Cl=i),i!==void 0&&(n=At(r,i._$AS(r,n.values),i,t)),n}var hn=class{constructor(n,e){this._$AV=[],this._$AN=void 0,this._$AD=n,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(n){let{el:{content:e},parts:t}=this._$AD,i=(n?.creationScope??Et).importNode(e,!0);Ct.currentNode=i;let s=Ct.nextNode(),a=0,c=0,p=t[0];for(;p!==void 0;){if(a===p.index){let m;p.type===2?m=new Wt(s,s.nextSibling,this,n):p.type===1?m=new p.ctor(s,p.name,p.strings,this,n):p.type===6&&(m=new gn(s,this,n)),this._$AV.push(m),p=t[++c]}a!==p?.index&&(s=Ct.nextNode(),a++)}return Ct.currentNode=Et,i}p(n){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(n,t,e),e+=t.strings.length-2):t._$AI(n[e])),e++}},Wt=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(n,e,t,i){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=n,this._$AB=e,this._$AM=t,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let n=this._$AA.parentNode,e=this._$AM;return e!==void 0&&n?.nodeType===11&&(n=e.parentNode),n}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(n,e=this){n=At(this,n,e),yi(n)?n===I||n==null||n===""?(this._$AH!==I&&this._$AR(),this._$AH=I):n!==this._$AH&&n!==_e&&this._(n):n._$litType$!==void 0?this.$(n):n.nodeType!==void 0?this.T(n):no(n)?this.k(n):this._(n)}O(n){return this._$AA.parentNode.insertBefore(n,this._$AB)}T(n){this._$AH!==n&&(this._$AR(),this._$AH=this.O(n))}_(n){this._$AH!==I&&yi(this._$AH)?this._$AA.nextSibling.data=n:this.T(Et.createTextNode(n)),this._$AH=n}$(n){let{values:e,_$litType$:t}=n,i=typeof t=="number"?this._$AC(n):(t.el===void 0&&(t.el=bi.createElement(so(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===i)this._$AH.p(e);else{let s=new hn(i,this),a=s.u(this.options);s.p(e),this.T(a),this._$AH=s}}_$AC(n){let e=io.get(n.strings);return e===void 0&&io.set(n.strings,e=new bi(n)),e}k(n){Nr(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,i=0;for(let s of n)i===e.length?e.push(t=new r(this.O(vi()),this.O(vi()),this,this.options)):t=e[i],t._$AI(s),i++;i<e.length&&(this._$AR(t&&t._$AB.nextSibling,i),e.length=i)}_$AR(n=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);n!==this._$AB;){let t=Qs(n).nextSibling;Qs(n).remove(),n=t}}setConnected(n){this._$AM===void 0&&(this._$Cv=n,this._$AP?.(n))}},Lt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(n,e,t,i,s){this.type=1,this._$AH=I,this._$AN=void 0,this.element=n,this.name=e,this._$AM=i,this.options=s,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=I}_$AI(n,e=this,t,i){let s=this.strings,a=!1;if(s===void 0)n=At(this,n,e,0),a=!yi(n)||n!==this._$AH&&n!==_e,a&&(this._$AH=n);else{let c=n,p,m;for(n=s[0],p=0;p<s.length-1;p++)m=At(this,c[t+p],e,p),m===_e&&(m=this._$AH[p]),a||=!yi(m)||m!==this._$AH[p],m===I?n=I:n!==I&&(n+=(m??"")+s[p+1]),this._$AH[p]=m}a&&!i&&this.j(n)}j(n){n===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,n??"")}},pn=class extends Lt{constructor(){super(...arguments),this.type=3}j(n){this.element[this.name]=n===I?void 0:n}},mn=class extends Lt{constructor(){super(...arguments),this.type=4}j(n){this.element.toggleAttribute(this.name,!!n&&n!==I)}},_n=class extends Lt{constructor(n,e,t,i,s){super(n,e,t,i,s),this.type=5}_$AI(n,e=this){if((n=At(this,n,e,0)??I)===_e)return;let t=this._$AH,i=n===I&&t!==I||n.capture!==t.capture||n.once!==t.once||n.passive!==t.passive,s=n!==I&&(t===I||i);i&&this.element.removeEventListener(this.name,this,t),s&&this.element.addEventListener(this.name,this,n),this._$AH=n}handleEvent(n){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,n):this._$AH.handleEvent(n)}},gn=class{constructor(n,e,t){this.element=n,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(n){At(this,n)}},ao={M:Dr,P:Be,A:Ir,C:1,L:oo,R:hn,D:no,V:At,I:Wt,H:Lt,N:mn,U:_n,B:pn,F:gn},kd=Rr.litHtmlPolyfillSupport;kd?.(bi,Wt),(Rr.litHtmlVersions??=[]).push("3.3.2");var lo=(r,n,e)=>{let t=e?.renderBefore??n,i=t._$litPart$;if(i===void 0){let s=e?.renderBefore??null;t._$litPart$=i=new Wt(n.insertBefore(vi(),s),s,void 0,e??{})}return i._$AI(r),i};var Mr=globalThis,L=class extends We{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let n=super.createRenderRoot();return this.renderOptions.renderBefore??=n.firstChild,n}update(n){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(n),this._$Do=lo(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return _e}};L._$litElement$=!0,L.finalized=!0,Mr.litElementHydrateSupport?.({LitElement:L});var $d=Mr.litElementPolyfillSupport;$d?.({LitElement:L});(Mr.litElementVersions??=[]).push("4.2.2");var P=r=>(n,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(r,n)}):customElements.define(r,n)};var Sd={attribute:!0,type:String,converter:gi,reflect:!1,hasChanged:cn},Cd=(r=Sd,n,e)=>{let{kind:t,metadata:i}=e,s=globalThis.litPropertyMetadata.get(i);if(s===void 0&&globalThis.litPropertyMetadata.set(i,s=new Map),t==="setter"&&((r=Object.create(r)).wrapped=!0),s.set(e.name,r),t==="accessor"){let{name:a}=e;return{set(c){let p=n.get.call(this);n.set.call(this,c),this.requestUpdate(a,p,r,!0,c)},init(c){return c!==void 0&&this.C(a,void 0,r,c),c}}}if(t==="setter"){let{name:a}=e;return function(c){let p=this[a];n.call(this,c),this.requestUpdate(a,p,r,!0,c)}}throw Error("Unsupported decorator location: "+t)};function f(r){return(n,e)=>typeof e=="object"?Cd(r,n,e):((t,i,s)=>{let a=i.hasOwnProperty(s);return i.constructor.createProperty(s,t),a?Object.getOwnPropertyDescriptor(i,s):void 0})(r,n,e)}function x(r){return f({...r,state:!0,attribute:!1})}function vn(r,n){try{customElements.define(r,n)}catch{}}var Ed=["ha-input","ha-textfield","ha-form"],Ad=["ha-input","ha-textfield"];function co(){for(let r of Ad)if(customElements.get(r))return r;return null}function be(r){let n=new WeakRef(r);for(let e of Ed)customElements.get(e)||customElements.whenDefined(e).then(()=>n.deref()?.requestUpdate())}var Bt={en:{time_of_day_period:{dawn:"Dawn",morning:"Morning",afternoon:"Afternoon",evening:"Evening",nighttime:"Nighttime",daytime:"Daytime"},weekday:{mon:"Mon",tue:"Tue",wed:"Wed",thu:"Thu",fri:"Fri",sat:"Sat",sun:"Sun"},day_item:{weekday:"Day of week",day_of_month:"Day of month",date:"Date (annual)",date_range:"Date range (annual)",last_day:"Last day of month",workday:"Workday",holiday:"Holiday",first_workday:"First workday of month",last_workday:"Last workday of month"},lux_range:{dark:"Dark",dim:"Dim",normal:"Normal",bright:"Bright",very_bright:"Very bright"},category_color:{red:"Red",pink:"Pink",purple:"Purple","deep-purple":"Deep purple",indigo:"Indigo",blue:"Blue","light-blue":"Light blue",cyan:"Cyan",teal:"Teal",green:"Green","light-green":"Light green",lime:"Lime",yellow:"Yellow",amber:"Amber",orange:"Orange","deep-orange":"Deep orange",brown:"Brown",grey:"Grey","blue-grey":"Blue grey"},condition:{time_of_day:"Time of day",state:"Entity state",script:"Script",sun:"Sun",template:"Template",lux:"Lux",unavailable:"Unavailable"},action:{},anchor:{dawn:"Dawn",sunrise:"Sunrise",noon:"Noon",sunset:"Sunset",dusk:"Dusk",midnight:"Midnight"},ui:{language_request:{message:"Your Home Assistant language is {language}, but {product} isn't translated into it yet.",action:"Request a translation \u2192",dismiss:"Dismiss"},panel_title:"Ambience",card_load_failed:"Ambience card failed to load \u2014 check the connection and refresh.",tab_settings:"Settings",settings_tab_ambience:"Advanced",settings_tab_conditions:"Conditions",settings_tab_actions:"Actions",settings_ambience_pause_card:"Scope-level pause switch",help_pause_switch:"Ambience creates a switch entity for every enabled area, floor, and house scope. Turning a scope's switch off pauses Ambience for that scope.",settings_tab_import:"AI",import_title:"Author & fix scenes with AI",import_beta:"Beta",import_mcp_title:"Author live with the MCP server",import_mcp_desc:"Install the MCP server for the fastest authoring and editing experience with Claude Code or Claude Desktop.",import_mcp_link:"Set up the MCP server",import_mcp_recommended:"Recommended",import_paste_title:"Alternatively, download and paste into any AI",import_help_link:"Install & usage guide",import_step1:"Install the skill or plugin once",import_step1_desc:"Add the Ambience AI pack to your AI to teach it about Ambience.",import_step2:"Download your AI bundle",import_step2_desc:"The bundle contains a snapshot of your areas, entities and exposed actions (location data redacted) for the AI to author against. Upload it to the AI with your request.",import_step3:"Upload the result",import_step3_desc:"Upload the YAML or JSON file the AI gives you. It will show you a preview before any changes are made, and you can always revert them with the Undo button.",import_download_bundle:"Download AI bundle",import_target:"Target",import_new_category:"New category to create",import_unknown_categories:"Unknown categories (create them first)",import_adds:"Add",import_updates:"Update",import_removes:"Remove",import_confirm:"Import",import_done:"Imported successfully.",import_feedback_title:"Can you do better than the AI?",import_feedback_body:"If the AI gives you bad advice, share its suggestion, your corrected version, and a short note on what was wrong \u2014 it's used to improve the cookbook the AI learns from.",import_feedback_link:"Report it on GitHub",settings_ambience_field_name:"Switch name",settings_ambience_field_pause:"Pause for",settings_reapply_enable_label:"Re-run all scenes after inactivity",settings_reapply_interval_label:"Re-run after",apply_on_every_match:"Apply on every match",help_apply_on_every_match:"When on, Ambience re-applies this scene's actions every time it wins its scope/category, not just the first time it becomes the active scene.",unit_minutes:"minutes",help:"Help",open_documentation:"Open documentation",read_documentation:"Read more",help_switch_name:"The name used for the per-scope pause switch entities.",help_pause_for:"When a scope's switch is turned off, auto-resume after this many minutes. 0 = stays paused until turned back on.",help_reapply_toggle:"Re-run the scenes for a scope/category after inactivity and re-apply the winning scene, in case any action had previously failed, such as a light not turning off.",help_reapply_after:"Re-run scenes that haven't been updated for this many minutes.",settings_expose_group:"Expose to voice assistants",settings_expose_assist:"Assist",settings_expose_google:"Google Assistant",settings_expose_alexa:"Alexa",help_expose:"Expose the per-scope pause switches to the selected voice assistants so you can pause/resume Ambience by voice. Google Assistant and Alexa require Home Assistant Cloud or a manual setup.",help_actions_tab:"Actions are the service calls a scene runs. Define them here so scenes can reuse them.",help_show_in_scene_editor:"Show this field in the scene editor so each scene can set it. Leave off to send a fixed default instead.",help_set_default:"A value sent automatically when the action runs. Scenes can override it if the field is also shown in the editor.",help_conditions_tab:"Conditions are the inputs scenes match on (time of day, presence, weather, \u2026). A scene wins when all its conditions pass.",help_categories_tab:"Categories let one scope have several independent winners at once \u2014 one scene wins per category.",no_areas:"No areas found in Home Assistant.",not_configured:"not configured",scene_singular:"scene",scene_plural:"scenes",all_categories:"All categories",add_category:"Add category\u2026",loading:"Loading\u2026",any_placeholder:"(any)",include:"Include",exclude:"Exclude",empty_all_days:"(empty \u2192 all days)",add_include_item:"+ Add include item",add_exclude_item:"+ Add exclude item",from:"from",to:"to",remove:"Remove",day_of_month_placeholder:"e.g. 1-10, 15",workday_sensor:"Workday sensor",workday_calendar:"Workday calendar",periods_heading:"Periods",badge_builtin:"builtin",badge_custom:"custom",add_custom_period:"+ Add custom period",lux_heading:"Lux ranges",add_custom_lux_range:"+ Add custom lux range",lux_modal_add_title:"Add custom lux range",lux_modal_edit_title:'Edit "{name}"',lux_min_label:"Min (lx)",lux_max_label:"Max (lx)",lux_min_placeholder:"0",lux_max_placeholder:"\u221E",occupancy_is:"is",occupancy_is_not:"is not",lux_any:"Any of",lux_all:"All of",lux_is:"is",lux_is_not:"is not",title_edit:"Edit",title_delete:"Delete",new_scene:"New scene",new_scene_default:"New scene",name_optional:"Name (optional)",category:"Category",scope:"Scope",when_heading:"When",actions_heading:"Actions",target:"Target",remove_action:"Remove action",add_action:"+ Add action\u2026",remove_condition:"Remove condition",add_condition:"+ Add condition\u2026",add_description:"+ Add description",description:"Description",add_action_button:"Add action",cancel:"Cancel",save:"Save",save_scene:"Save scene",at_least_one_target:"At least one target is required.",condition_error:"Fix the error in this condition before continuing",no_scenes_yet:"No scenes yet.",add_scene:"+ Add scene",summary_any:"any",summary_any_paren:"(any)",summary_always:"Always",no_targets:"(no targets)",action_singular:"action",action_plural:"actions",scene_n:"Scene {n}",drag_to_reorder:"Drag to reorder",unpin:"Unpin (return to automatic order)",enable_scene:"Enable scene",disable_scene:"Disable scene",shadowed:"Never fires \u2014 shadowed by an earlier scene.",problem_missing:"Missing or disabled in Home Assistant:",problem_overlap:"Controlled by multiple groups:",problem_config:"Configuration problems:",problems_count:"{n} scene(s) have problems",badge_needs_workday_sensor:"needs a workday sensor",badge_needs_workday_calendar:"needs a workday calendar",badge_needs_weather_entity:"needs a weather entity",badge_missing_weather_group:"missing weather group {id}",badge_missing_period:"missing period {id}",badge_missing_lux_range:"missing lux range {id}",badge_unexposed_action:"action {id} not exposed",edit:"Edit",duplicate:"Duplicate",run_actions:"Run actions",run:"Run",auto_triggers_section:"Auto-triggers",auto_triggers_none:"No automatic triggers.",auto_triggers_opaque_note:"A script scene is opaque \u2014 some watches may be missing. Declare them in the scene's Triggers field.",auto_trigger_group_time:"Time",auto_trigger_group_sun:"Sun",auto_trigger_group_domain:"People list",auto_trigger_domain_membership:"{domains} added or removed",auto_trigger_date_rollover:"Local midnight (date rollover)",auto_trigger_periodic:"periodic re-check",more_actions:"More actions",scene_actions:"Scene actions",error_enter_name:"Please enter a name.",error_start_letter:"Name must start with a letter.",error_name_exists:"An entry with this name already exists. Choose a different name.",period_modal_add_title:"Add custom period",period_modal_edit_title:'Edit "{name}"',name:"Name",name_placeholder:"e.g. Wind down",lux_name_placeholder:"e.g. Gloomy",lux_error_need_bound:"Enter a min, a max, or both.",lux_error_negative:"Bounds must be 0 or greater.",lux_error_order:"Min must be less than max.",lux_error_not_integer:"Bounds must be whole numbers.",from_label:"From",to_label:"To",any_time:"Any time",custom_range:"Custom range",custom_suffix:" (custom)",add_time_range:"+ add another time range",endpoint_time:"Time",endpoint_sun:"Sun",offset_placeholder:"Offset",clamp_none:"\u2014",clamp_not_before:"not before",clamp_not_after:"not after",unit_hour:"hour",unit_hours:"hours",unit_min:"min",unit_hour_abbr:"h",unit_min_abbr:"m",no_matching_entities:"No matching entities in this area.",field_kind:"Kind",field_days_of_month:"Days of month",field_month:"Month",field_day:"Day",field_from_month:"From month",field_from_day:"From day",field_to_month:"To month",field_to_day:"To day",day_spec_error:"Use days 1\u201331 and ranges like 1-10, separated by commas",title_override:"Override",thresholds:"Thresholds",add_threshold:"+ Add threshold",weather_entity:"Weather entity",groups:"Groups",add_group:"+ Add group",sun:{elevation:"Elevation",azimuth:"Azimuth",any:"Any",above:"Above",below:"Below",between:"Between",custom_range:"Custom range"},arguments:"Arguments",form:"Form",script:"Script",yaml:"YAML",settings_tab_categories:"Categories",category_add:"+ Add category",category_name_placeholder:"Category name",category_icon:"Icon",category_color:"Colour",category_name_blank_error:"Category names can't be empty.",category_name_duplicate_error:"Two categories can't have the same name.",category_delete_blocked_last:"You can't delete the last category.",category_delete_blocked_in_use:"This category still has scenes \u2014 move or delete them first.",category_edit_title:"Edit category",category_add_title:"Add category",category_color_none:"No colour",category_save:"Save",view_traces:"View traces",pause_scope:"Pause this scope",resume_scope:"Resume now",close:"Close",pick_service:"Pick a service",retry:"Retry",action_label_placeholder:"Label (optional)",action_no_parameters:"This action has no configurable fields.",actions_field_help_show:"Tick a checkbox to make a field editable per scene.",actions_field_help_default:"Set a default to pre-fill it.",clear_default:"Clear default",set_default:"Set default",default_prefix:"Default: ",editing:"Editing\u2026",show_in_scene_editor:"Show in scene editor",extra_fields_prefix:"Extra fields:",extra_fields_hint:"These fields aren't currently exposed but will still be sent.",service_has_no_fields:"This service has no fields.",service_unavailable:"Service not available in this HA instance.",action_unavailable:"Action no longer available; configure it in Settings \u2192 Actions or remove this action.",raw_config_action:"Action",raw_config_targets:"Targets",raw_config_params:"Parameters",occupancy_any:"Any of",occupancy_all:"All of",occupancy_detected:"Detected",occupancy_clear:"Clear",occupancy_for:"for",day_pick_weekday:"Pick at least one day of the week.",state_sentinel:"State",invalid_datetime:"Enter a valid date and time.",simulate_title:"Simulate",simulate_when_hint:"drives sun, time-of-day, weekday & workday",simulate_sun_resolved:"\u2192 {time}",simulate_sun_undefined:"no {anchor} on this date",simulate_sun_unresolved:"This sun time can't be resolved for the selected date.",simulate_inputs_heading:"Inputs this category depends on",simulate_button:"Simulate",reset_to_now:"Reset to now",reset_to_live:"Reset to live",true_label:"True",false_label:"False",for_at_least:"at least",for_less_than:"less than",for_label:"For",duration_held_hint:"How long it has held this state (h:m:s)",away:"Away",home:"Home",refresh:"Refresh",new_traces_refresh:"New traces \u2014 refresh",clear_traces:"Clear",download_diagnostics:"Download diagnostics",no_traces_yet:"No traces for this category yet.",yaml_expect_object:"Expected an object",yaml_script_string:"`script` must be a 'script.<name>' string",yaml_args_object:"`args` must be an object if present",yaml_triggers_list:"`triggers` must be a list of entity_id strings if present",template_result:"Result",template_truthy:"true \u2014 matches",template_falsy:"false \u2014 no match",conditions_hint_body:"Configure Workday and Weather in Conditions to use them in your scene conditions.",conditions_hint_body_weather:"Configure Weather in Conditions to use it in your scene conditions.",conditions_hint_body_workday:"Configure Workday in Conditions to use it in your scene conditions.",conditions_hint_cta:"Configure conditions",conditions_hint_title:"Optional: set up Workday & Weather",conditions_hint_title_weather:"Optional: set up Weather",conditions_hint_title_workday:"Optional: set up Workday",dismiss:"Dismiss",fado_notice_title:"Recommended: install Fado Light Fader",fado_notice_body:"Fado adds smooth light fading for brightness, color, and color temperature \u2014 with automatic brightness restoration, UI autoconfiguration, and native transitions. It's in the Home Assistant Marketplace, and in HACS on older versions.",fado_notice_cta:"Install Fado",for_prefix:"for",name_duplicate:"A scene with this name already exists in this category.",no_exposed_actions:"Add services in Settings \u2192 Actions.",people_for:"for",people_is_at:"Is at",people_is_at_static:"is at",people_is_not_at:"Is not at",people_mode_all:"All of:",people_mode_any:"Any of:",people_mode_anybody:"Anybody",people_mode_everybody:"Everybody",people_mode_nobody:"Nobody",people_mode_none:"None of:",people_none_tracked:"No people tracked",people_select_one:"Select at least one person",unavailable_select_one:"Select at least one entity",people_where_home:"Home",scope_house:"House",history_nothing_to_undo:"Nothing to undo",history_nothing_to_redo:"Nothing to redo",history_undo_tooltip:"Undo: {change}",history_redo_tooltip:"Redo: {change}",history_untitled:"Untitled",history_action_add:'Added scene "{scene}" in {scope}',history_action_edit:'Edited scene "{scene}" in {scope}',history_action_delete:'Deleted scene "{scene}" in {scope}',history_action_reorder:"Reordered scenes in {scope}",history_action_unpin:'Unpinned scene "{scene}" in {scope}',history_action_toggle:'Toggled scene "{scene}" in {scope}',history_conflict_body:"Another tab changed the scenes in this scope while you were editing.",history_conflict_overwrite:"Overwrite theirs",history_conflict_load:"Load theirs",script_triggers:"Triggers",script_triggers_help:"Re-evaluate this scene when these entities change. A script is opaque, so templated references may be missed \u2014 add any it depends on.",script_triggers_none:"No triggers",simulate:"Simulate",state_add_condition:"Add clause",state_add_first:"Add clause",state_add_value:"+ Add state",state_attribute_placeholder:"leave blank to compare state",state_entity:"Entity",state_err_entity:"Entity is required",state_err_incomplete:"This condition is incomplete",state_err_numeric:"Value must be a number",state_err_state:"State is required",state_err_value:"Value is required",state_for:"For (optional)",state_new_condition:"(new condition)",state_not_toggle:"Negate (NOT)",state_op_header:"Comparison",state_unwrap_group:"Remove these parens (promote children to parent)",state_value_label:"Value",state_where:"Where",state_wrap:"Wrap in group",state_wrap_group:"Wrap these clauses in parentheses",show_more_info:"Show more info",cause_has_time:"Periodic time check",cause_switch:"Switch turned on",cause_manual:"Manual apply",cause_startup:"Startup",cause_reloaded:"Reloaded",cause_simulated:"Simulation",cause_clock:"Time of day",cause_sun:"Sun position",cause_reapply:"Re-run",cause_duration_for:"for",outcome_label_acted:"applied",outcome_label_no_op:"blocked",outcome_label_debounced:"unchanged",outcome_label_no_match:"no match",outcome_label_skipped:"skipped",count_action_one:"{n} action",count_action_other:"{n} actions",count_entity_one:"{n} entity",count_entity_other:"{n} entities",count_target_one:"{n} target",count_target_other:"{n} targets",count_domain_target_one:"{n} {domain}",count_domain_target_other:"{n} {domain}s",winner_default:"The matching scene",outcome_summary_acted_all_skipped:"{winner} matched \u2014 {skipped_phrase} skipped (not exposed); nothing applied.",outcome_summary_acted_entities:"Applied {winner} \u2014 {acts} on {entities}.{tail}",outcome_summary_acted:"Applied {winner} \u2014 {acts}.{tail}",outcome_summary_skipped_tail:" ({skipped} skipped \u2014 not exposed)",outcome_summary_no_op:"{winner} matched but has no actions \u2014 it blocks lower scenes from applying. Nothing changed.",outcome_summary_debounced:"{winner} matched, but it's already applied \u2014 nothing was re-sent.",outcome_summary_no_match:"No scene matched \u2014 nothing applied.",outcome_summary_skipped_switch_off:"Skipped \u2014 the scope's pause switch is off.",outcome_summary_skipped_scope_disabled:"Skipped \u2014 the scope is disabled.",outcome_summary_skipped_unavailable:"Skipped \u2014 the triggering entity went unavailable; devices left as they are.",section_scene_evaluation:"Scene evaluation",section_actions_taken:"Actions taken",trigger_prefix:"Trigger: ",trace_won_prefix:"Won: ",skipped_not_exposed:" \u2014 skipped (not exposed)",trace_scene_prefix:"Scene #",trace_scene_disabled:"disabled",trace_scene_not_reached:"not reached",trace_scene_matched:"\u2713 matched",trace_scene_no_match:"\u2717 no match",scene_live:"Live now \u2014 this scene currently matches and is applied",scene_applied_stale:"Still applied \u2014 this scene's actions are in effect but it no longer matches",version_update:{message:"Ambience {version} has been installed \u2014 reload to update.",reload:"Reload"}},blocker_summary:{block:"Block",block_mid:"block",until:"until",while:"while",while_lead:"While",or:"or",and:"and",always:"always"},day_summary:{any:"any",any_day:"any day",except:"except",day_prefix:"day",last_day:"last day",workday:"workday",holiday:"holiday",first_workday:"first workday",last_workday:"last workday",date:"{month} {day}"},people_summary:{home:"Home",is_at:"is at",is_not_at:"is not at",everyone_at:"is at",everyone_not_at:"is not at",all_of_at:"is at",all_of_not_at:"is not at"},occupancy_summary:{clear:"clear",clear_all:"clear",detected:"detected",detected_all:"detected"},unavailable_summary:{unavailable:"unavailable"},condition_summary:{is:"is",are:"are",is_not:"is not",are_not:"are not",any_of:"Any of",all_of:"All of"},compass:{N:"N",NE:"NE",E:"E",SE:"SE",S:"S",SW:"SW",W:"W",NW:"NW"},month:{1:"January",2:"February",3:"March",4:"April",5:"May",6:"June",7:"July",8:"August",9:"September",10:"October",11:"November",12:"December"},weather_condition:{"clear-night":"Clear (night)",cloudy:"Cloudy",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning-rainy",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rainy",snowy:"Snowy","snowy-rainy":"Snowy-rainy",sunny:"Sunny",windy:"Windy","windy-variant":"Windy (variant)",exceptional:"Exceptional"},weather_attr:{temperature:"Temperature",apparent_temperature:"Apparent temperature",humidity:"Humidity",wind_speed:"Wind speed",pressure:"Pressure"},state_op:{is:"is",is_not:"is not",is_negated:"is NOT",">":">",">=":"\u2265","<":"<","<=":"\u2264",and:"AND",or:"OR",and_not:"AND NOT",or_not:"OR NOT",not:"NOT"},trace_reason:{day_workday_sensor_unconfigured:"workday sensor not configured",day_workday_calendar_unconfigured:"workday calendar not configured",lux_range_missing:"lux range {range} no longer exists",lux_sensor_not_numeric:"{name} ({value}) does not report a number",period_missing:"time-of-day period {period} no longer exists",sun_not_configured:"the sun integration is not set up",sun_anchor_undefined:"{anchor} is undefined at this location today",weather_entity_unconfigured:"weather entity not configured",weather_group_missing:"weather group {group} no longer exists"},trace_detail:{not_found:"not found",unavailable:"unavailable",all_of:"all of:",any_of:"any of:",negate:"not",any_sensor:"any sensor (no constraint)",for_hold:"for {rel}{dur}",held:"held {dur}",not_held:"not held",no_people_tracked:"no people tracked",summary_home:"{n} of {total} home ({names})",summary_home_zero:"0 of {total} home",want:"want",quant_anyone:"anyone",quant_everyone:"everyone",quant_nobody:"nobody",where_home:"home",where_not_home:"not home",where_in:"in {zone}",where_not_in:"not in {zone}",loc_home:"home",loc_away:"away",loc_in:"in {zone}",loc_not_in:"not in {zone}",no_occupancy_sensors:"no occupancy sensors",summary_active:"{n} of {total} active ({names})",summary_active_zero:"0 of {total} active",no_lux_sensors:"no lux sensors",no_lux_readings:"no lux readings",unknown_range:"unknown lux range: {range}",want_band:"want {band}",is:"is {values}",is_not:"is not {values}",no_entities:"no entities",unavailable_any:"any unavailable",summary_unavailable:"{n} of {total} unavailable ({names})",summary_unavailable_zero:"0 of {total} unavailable",sun_prefix:"Sun",sun_elevation:"{deg}\xB0 elevation",sun_azimuth:"{deg}\xB0 azimuth ({sector})"}},es:{time_of_day_period:{dawn:"Amanecer",morning:"Ma\xF1ana",afternoon:"Tarde",evening:"Atardecer",nighttime:"Noche",daytime:"D\xEDa"},weekday:{mon:"Lun",tue:"Mar",wed:"Mi\xE9",thu:"Jue",fri:"Vie",sat:"S\xE1b",sun:"Dom"},day_item:{weekday:"D\xEDa de la semana",day_of_month:"D\xEDa del mes",date:"Fecha (anual)",date_range:"Rango de fechas (anual)",last_day:"\xDAltimo d\xEDa del mes",workday:"D\xEDa laborable",holiday:"Festivo",first_workday:"Primer d\xEDa laborable del mes",last_workday:"\xDAltimo d\xEDa laborable del mes"},lux_range:{dark:"Oscuro",dim:"Tenue",normal:"Normal",bright:"Brillante",very_bright:"Muy brillante"},category_color:{red:"Rojo",pink:"Rosa",purple:"Morado","deep-purple":"Morado oscuro",indigo:"\xCDndigo",blue:"Azul","light-blue":"Azul claro",cyan:"Cian",teal:"Verde azulado",green:"Verde","light-green":"Verde claro",lime:"Lima",yellow:"Amarillo",amber:"\xC1mbar",orange:"Naranja","deep-orange":"Naranja oscuro",brown:"Marr\xF3n",grey:"Gris","blue-grey":"Gris azulado"},condition:{time_of_day:"Hora del d\xEDa",state:"Estado de entidad",script:"Script",sun:"Sol",template:"Plantilla",lux:"Lux",unavailable:"No disponible"},action:{},anchor:{dawn:"Amanecer",sunrise:"Salida del sol",noon:"Mediod\xEDa",sunset:"Puesta del sol",dusk:"Crep\xFAsculo",midnight:"Medianoche"},ui:{language_request:{message:"El idioma de tu Home Assistant es {language}, pero {product} a\xFAn no est\xE1 traducido a ese idioma.",action:"Solicitar una traducci\xF3n \u2192",dismiss:"Descartar"},panel_title:"Ambience",card_load_failed:"No se pudo cargar la tarjeta Ambience \u2014 comprueba la conexi\xF3n y actualiza.",tab_settings:"Ajustes",settings_tab_ambience:"Avanzado",settings_tab_conditions:"Condiciones",settings_tab_actions:"Acciones",settings_ambience_pause_card:"Interruptor de pausa por \xE1mbito",help_pause_switch:"Ambience crea una entidad de interruptor para cada \xE1mbito de \xE1rea, planta y casa habilitado. Apagar el interruptor de un \xE1mbito pausa Ambience para ese \xE1mbito.",settings_tab_import:"IA",import_title:"Crea y arregla escenas con IA",import_beta:"Beta",import_mcp_title:"Crea escenas en vivo con el servidor MCP",import_mcp_desc:"Instala el servidor MCP para la forma m\xE1s r\xE1pida de crear y editar escenas, con Claude Code o Claude Desktop.",import_mcp_link:"Configura el servidor MCP",import_mcp_recommended:"Recomendado",import_paste_title:"Como alternativa, descarga y pega en cualquier IA",import_help_link:"Gu\xEDa de instalaci\xF3n y uso",import_step1:"Instala la skill o el plugin una vez",import_step1_desc:"A\xF1ade el paquete de IA de Ambience a tu IA para ense\xF1arle sobre Ambience.",import_step2:"Descarga tu paquete de IA",import_step2_desc:"El paquete contiene una instant\xE1nea de tus \xE1reas, entidades y acciones expuestas (datos de ubicaci\xF3n redactados) para que la IA cree sobre ellos. S\xFAbelo a la IA junto con tu petici\xF3n.",import_step3:"Sube el resultado",import_step3_desc:"Sube el archivo YAML o JSON que te d\xE9 la IA. Te mostrar\xE1 una vista previa antes de hacer cambios, y siempre puedes revertirlos con el bot\xF3n Deshacer.",import_download_bundle:"Descargar paquete de IA",import_target:"Destino",import_new_category:"Nueva categor\xEDa a crear",import_unknown_categories:"Categor\xEDas desconocidas (cr\xE9alas primero)",import_adds:"A\xF1adir",import_updates:"Actualizar",import_removes:"Eliminar",import_confirm:"Importar",import_done:"Importado correctamente.",import_feedback_title:"\xBFPuedes hacerlo mejor que la IA?",import_feedback_body:"Si la IA te da malos consejos, comparte su sugerencia, tu versi\xF3n corregida y una nota breve sobre qu\xE9 estaba mal \u2014 se usa para mejorar el recetario del que aprende la IA.",import_feedback_link:"Rep\xF3rtalo en GitHub",settings_ambience_field_name:"Nombre del interruptor",settings_ambience_field_pause:"Pausar durante",settings_reapply_enable_label:"Volver a ejecutar todas las escenas tras inactividad",settings_reapply_interval_label:"Volver a ejecutar despu\xE9s de",apply_on_every_match:"Aplicar en cada coincidencia",help_apply_on_every_match:"Cuando est\xE1 activado, Ambience vuelve a aplicar las acciones de esta escena cada vez que gana su \xE1mbito/categor\xEDa, no solo la primera vez que se activa.",unit_minutes:"minutos",help:"Ayuda",open_documentation:"Abrir documentaci\xF3n",read_documentation:"M\xE1s informaci\xF3n",help_switch_name:"El nombre utilizado para las entidades de interruptor de pausa por \xE1mbito.",help_pause_for:"Cuando se apaga el interruptor de un \xE1mbito, se reanuda autom\xE1ticamente tras este n\xFAmero de minutos. 0 = permanece pausado hasta que se vuelva a encender.",help_reapply_toggle:"Vuelve a ejecutar las escenas de un \xE1mbito/categor\xEDa tras la inactividad y vuelve a aplicar la escena ganadora, por si alguna acci\xF3n hab\xEDa fallado anteriormente, como una luz que no se apag\xF3.",help_reapply_after:"Volver a ejecutar escenas que no se han actualizado durante este n\xFAmero de minutos.",settings_expose_group:"Exponer a asistentes de voz",settings_expose_assist:"Assist",settings_expose_google:"Google Assistant",settings_expose_alexa:"Alexa",help_expose:"Expone los interruptores de pausa por \xE1mbito a los asistentes de voz seleccionados para poder pausar/reanudar Ambience por voz. Google Assistant y Alexa requieren Home Assistant Cloud o una configuraci\xF3n manual.",help_actions_tab:"Las acciones son las llamadas de servicio que ejecuta una escena. Def\xEDnelas aqu\xED para que las escenas puedan reutilizarlas.",help_show_in_scene_editor:"Muestra este campo en el editor de escenas para que cada escena pueda configurarlo. Desact\xEDvalo para enviar un valor predeterminado fijo.",help_set_default:"Un valor enviado autom\xE1ticamente cuando se ejecuta la acci\xF3n. Las escenas pueden anularlo si el campo tambi\xE9n se muestra en el editor.",help_conditions_tab:"Las condiciones son las entradas con las que coinciden las escenas (hora del d\xEDa, presencia, tiempo, \u2026). Una escena gana cuando todas sus condiciones se cumplen.",help_categories_tab:"Las categor\xEDas permiten que un \xE1mbito tenga varios ganadores independientes a la vez: una escena gana por categor\xEDa.",no_areas:"No se encontraron \xE1reas en Home Assistant.",not_configured:"no configurado",scene_singular:"escena",scene_plural:"escenas",all_categories:"Todas las categor\xEDas",add_category:"A\xF1adir categor\xEDa\u2026",loading:"Cargando\u2026",any_placeholder:"(cualquiera)",include:"Incluir",exclude:"Excluir",empty_all_days:"(vac\xEDo \u2192 todos los d\xEDas)",add_include_item:"+ A\xF1adir elemento incluido",add_exclude_item:"+ A\xF1adir elemento excluido",from:"desde",to:"hasta",remove:"Eliminar",day_of_month_placeholder:"p. ej. 1-10, 15",workday_sensor:"Sensor de d\xEDas laborables",workday_calendar:"Calendario de d\xEDas laborables",periods_heading:"Per\xEDodos",badge_builtin:"integrado",badge_custom:"personalizado",add_custom_period:"+ A\xF1adir per\xEDodo personalizado",lux_heading:"Rangos de lux",add_custom_lux_range:"+ A\xF1adir rango de lux personalizado",lux_modal_add_title:"A\xF1adir rango de lux personalizado",lux_modal_edit_title:'Editar "{name}"',lux_min_label:"M\xEDn (lx)",lux_max_label:"M\xE1x (lx)",lux_min_placeholder:"0",lux_max_placeholder:"\u221E",occupancy_is:"es",occupancy_is_not:"no es",lux_any:"Cualquiera de",lux_all:"Todos de",lux_is:"es",lux_is_not:"no es",title_edit:"Editar",title_delete:"Eliminar",new_scene:"Nueva escena",new_scene_default:"Nueva escena",name_optional:"Nombre (opcional)",category:"Categor\xEDa",scope:"\xC1mbito",when_heading:"Cu\xE1ndo",actions_heading:"Acciones",target:"Objetivo",remove_action:"Eliminar acci\xF3n",add_action:"+ A\xF1adir acci\xF3n\u2026",remove_condition:"Eliminar condici\xF3n",add_condition:"+ A\xF1adir condici\xF3n\u2026",add_description:"+ A\xF1adir descripci\xF3n",description:"Descripci\xF3n",add_action_button:"A\xF1adir acci\xF3n",cancel:"Cancelar",save:"Guardar",save_scene:"Guardar escena",at_least_one_target:"Se requiere al menos un objetivo.",condition_error:"Corrige el error en esta condici\xF3n antes de continuar",no_scenes_yet:"A\xFAn no hay escenas.",add_scene:"+ A\xF1adir escena",summary_any:"cualquiera",summary_any_paren:"(cualquiera)",summary_always:"Siempre",no_targets:"(sin objetivos)",action_singular:"acci\xF3n",action_plural:"acciones",scene_n:"Escena {n}",drag_to_reorder:"Arrastrar para reordenar",unpin:"Desanclar (volver al orden autom\xE1tico)",enable_scene:"Activar escena",disable_scene:"Desactivar escena",shadowed:"Nunca se activa \u2014 eclipsada por una escena anterior.",problem_missing:"Faltante o deshabilitada en Home Assistant:",problem_overlap:"Controlado por varios grupos:",problem_config:"Problemas de configuraci\xF3n:",problems_count:"{n} escena(s) tienen problemas",badge_needs_workday_sensor:"necesita un sensor de d\xEDas laborables",badge_needs_workday_calendar:"necesita un calendario de d\xEDas laborables",badge_needs_weather_entity:"necesita una entidad meteorol\xF3gica",badge_missing_weather_group:"falta el grupo meteorol\xF3gico {id}",badge_missing_period:"falta el per\xEDodo {id}",badge_missing_lux_range:"falta el rango de lux {id}",badge_unexposed_action:"acci\xF3n {id} no expuesta",edit:"Editar",duplicate:"Duplicar",run_actions:"Ejecutar acciones",run:"Ejecutar",auto_triggers_section:"Disparadores autom\xE1ticos",auto_triggers_none:"Sin disparadores autom\xE1ticos.",auto_triggers_opaque_note:"Una escena de script es opaca \u2014 puede que falten algunas observaciones. Declara las que sean necesarias en el campo Disparadores de la escena.",auto_trigger_group_time:"Hora",auto_trigger_group_sun:"Sol",auto_trigger_group_domain:"Lista de personas",auto_trigger_domain_membership:"{domains} a\xF1adido o eliminado",auto_trigger_date_rollover:"Medianoche local (cambio de fecha)",auto_trigger_periodic:"revisi\xF3n peri\xF3dica",more_actions:"M\xE1s acciones",scene_actions:"Acciones de la escena",error_enter_name:"Por favor, introduce un nombre.",error_start_letter:"El nombre debe comenzar con una letra.",error_name_exists:"Ya existe una entrada con este nombre. Elige un nombre diferente.",period_modal_add_title:"A\xF1adir per\xEDodo personalizado",period_modal_edit_title:'Editar "{name}"',name:"Nombre",name_placeholder:"p. ej. Descanso nocturno",lux_name_placeholder:"p. ej. Sombr\xEDo",lux_error_need_bound:"Introduce un m\xEDnimo, un m\xE1ximo o ambos.",lux_error_negative:"Los l\xEDmites deben ser 0 o mayores.",lux_error_order:"El m\xEDnimo debe ser menor que el m\xE1ximo.",lux_error_not_integer:"Los l\xEDmites deben ser n\xFAmeros enteros.",from_label:"Desde",to_label:"Hasta",any_time:"Cualquier hora",custom_range:"Rango personalizado",custom_suffix:" (personalizado)",add_time_range:"+ a\xF1adir otro rango de tiempo",endpoint_time:"Hora",endpoint_sun:"Sol",offset_placeholder:"Desplazamiento",clamp_none:"\u2014",clamp_not_before:"no antes de",clamp_not_after:"no despu\xE9s de",unit_hour:"hora",unit_hours:"horas",unit_min:"min",unit_hour_abbr:"h",unit_min_abbr:"m",no_matching_entities:"No hay entidades coincidentes en esta \xE1rea.",field_kind:"Tipo",field_days_of_month:"D\xEDas del mes",field_month:"Mes",field_day:"D\xEDa",field_from_month:"Mes de inicio",field_from_day:"D\xEDa de inicio",field_to_month:"Mes de fin",field_to_day:"D\xEDa de fin",day_spec_error:"Usa d\xEDas del 1 al 31 y rangos como 1-10, separados por comas",title_override:"Anular",thresholds:"Umbrales",add_threshold:"+ A\xF1adir umbral",weather_entity:"Entidad meteorol\xF3gica",groups:"Grupos",add_group:"+ A\xF1adir grupo",sun:{elevation:"Elevaci\xF3n",azimuth:"Acimut",any:"Cualquiera",above:"Por encima",below:"Por debajo",between:"Entre",custom_range:"Rango personalizado"},arguments:"Argumentos",form:"Formulario",script:"Script",yaml:"YAML",settings_tab_categories:"Categor\xEDas",category_add:"+ A\xF1adir categor\xEDa",category_name_placeholder:"Nombre de categor\xEDa",category_icon:"Icono",category_color:"Color",category_name_blank_error:"Los nombres de categor\xEDa no pueden estar vac\xEDos.",category_name_duplicate_error:"Dos categor\xEDas no pueden tener el mismo nombre.",category_delete_blocked_last:"No puedes eliminar la \xFAltima categor\xEDa.",category_delete_blocked_in_use:"Esta categor\xEDa a\xFAn tiene escenas \u2014 mu\xE9velas o elim\xEDnalas primero.",category_edit_title:"Editar categor\xEDa",category_add_title:"A\xF1adir categor\xEDa",category_color_none:"Sin color",category_save:"Guardar",view_traces:"Ver trazas",pause_scope:"Pausar este \xE1mbito",resume_scope:"Reanudar ahora",close:"Cerrar",pick_service:"Seleccionar un servicio",retry:"Reintentar",action_label_placeholder:"Etiqueta (opcional)",action_no_parameters:"Esta acci\xF3n no tiene campos configurables.",actions_field_help_show:"Marca una casilla para hacer que un campo sea editable por escena.",actions_field_help_default:"Establece un valor predeterminado para rellenarlo previamente.",clear_default:"Borrar predeterminado",set_default:"Establecer predeterminado",default_prefix:"Predeterminado: ",editing:"Editando\u2026",show_in_scene_editor:"Mostrar en el editor de escenas",extra_fields_prefix:"Campos adicionales:",extra_fields_hint:"Estos campos no est\xE1n expuestos actualmente pero se enviar\xE1n igualmente.",service_has_no_fields:"Este servicio no tiene campos.",service_unavailable:"Servicio no disponible en esta instancia de HA.",action_unavailable:"La acci\xF3n ya no est\xE1 disponible; config\xFArala en Ajustes \u2192 Acciones o elimina esta acci\xF3n.",raw_config_action:"Acci\xF3n",raw_config_targets:"Objetivos",raw_config_params:"Par\xE1metros",occupancy_any:"Cualquiera de",occupancy_all:"Todos de",occupancy_detected:"Detectado",occupancy_clear:"Libre",occupancy_for:"durante",day_pick_weekday:"Selecciona al menos un d\xEDa de la semana.",state_sentinel:"Estado",invalid_datetime:"Introduce una fecha y hora v\xE1lidas.",simulate_title:"Simular",simulate_when_hint:"controla el sol, la hora del d\xEDa, el d\xEDa de la semana y los d\xEDas laborables",simulate_sun_resolved:"\u2192 {time}",simulate_sun_undefined:"sin {anchor} en esta fecha",simulate_sun_unresolved:"Esta hora solar no se puede resolver para la fecha seleccionada.",simulate_inputs_heading:"Entradas de las que depende esta categor\xEDa",simulate_button:"Simular",reset_to_now:"Restablecer a ahora",reset_to_live:"Restablecer a en vivo",true_label:"Verdadero",false_label:"Falso",for_at_least:"al menos",for_less_than:"menos de",for_label:"Durante",duration_held_hint:"Cu\xE1nto tiempo ha mantenido este estado (h:m:s)",away:"Fuera",home:"Casa",refresh:"Actualizar",new_traces_refresh:"Nuevas trazas \u2014 actualizar",clear_traces:"Borrar",download_diagnostics:"Descargar diagn\xF3sticos",no_traces_yet:"A\xFAn no hay trazas para esta categor\xEDa.",yaml_expect_object:"Se esperaba un objeto",yaml_script_string:"`script` debe ser una cadena 'script.<nombre>'",yaml_args_object:"`args` debe ser un objeto si est\xE1 presente",yaml_triggers_list:"`triggers` debe ser una lista de cadenas entity_id si est\xE1 presente",template_result:"Resultado",template_truthy:"verdadero \u2014 coincide",template_falsy:"falso \u2014 no coincide",conditions_hint_body:"Configura D\xEDas laborables y Tiempo en Condiciones para usarlos en las condiciones de tus escenas.",conditions_hint_body_weather:"Configura Tiempo en Condiciones para usarlo en las condiciones de tus escenas.",conditions_hint_body_workday:"Configura D\xEDas laborables en Condiciones para usarlos en las condiciones de tus escenas.",conditions_hint_cta:"Configurar condiciones",conditions_hint_title:"Opcional: configurar D\xEDas laborables y Tiempo",conditions_hint_title_weather:"Opcional: configurar Tiempo",conditions_hint_title_workday:"Opcional: configurar D\xEDas laborables",dismiss:"Descartar",fado_notice_title:"Recomendado: instalar Fado Light Fader",fado_notice_body:"Fado a\xF1ade atenuaci\xF3n suave de luces para brillo, color y temperatura de color, con restauraci\xF3n autom\xE1tica del brillo, autoconfiguraci\xF3n por interfaz y transiciones nativas. Est\xE1 en el Marketplace de Home Assistant y, en versiones anteriores, en HACS.",fado_notice_cta:"Instalar Fado",for_prefix:"durante",name_duplicate:"Ya existe una escena con este nombre en esta categor\xEDa.",no_exposed_actions:"A\xF1ade servicios en Ajustes \u2192 Acciones.",people_for:"durante",people_is_at:"Est\xE1 en",people_is_at_static:"est\xE1 en",people_is_not_at:"No est\xE1 en",people_mode_all:"Todos:",people_mode_any:"Cualquiera de:",people_mode_anybody:"Cualquiera",people_mode_everybody:"Todos",people_mode_nobody:"Nadie",people_mode_none:"Ninguno de:",people_none_tracked:"No hay personas rastreadas",people_select_one:"Selecciona al menos una persona",unavailable_select_one:"Selecciona al menos una entidad",people_where_home:"Casa",scope_house:"Casa",history_nothing_to_undo:"Nada que deshacer",history_nothing_to_redo:"Nada que rehacer",history_undo_tooltip:"Deshacer: {change}",history_redo_tooltip:"Rehacer: {change}",history_untitled:"Sin t\xEDtulo",history_action_add:'Escena "{scene}" a\xF1adida en {scope}',history_action_edit:'Escena "{scene}" editada en {scope}',history_action_delete:'Escena "{scene}" eliminada en {scope}',history_action_reorder:"Escenas reordenadas en {scope}",history_action_unpin:'Escena "{scene}" desfijada en {scope}',history_action_toggle:'Escena "{scene}" activada/desactivada en {scope}',history_conflict_body:"Otra pesta\xF1a cambi\xF3 las escenas de este \xE1mbito mientras editabas.",history_conflict_overwrite:"Sobrescribir las suyas",history_conflict_load:"Cargar las suyas",script_triggers:"Disparadores",script_triggers_help:"Reeval\xFAa esta escena cuando cambien estas entidades. Un script es opaco, por lo que pueden perderse referencias en plantillas \u2014 a\xF1ade las que dependan de \xE9l.",script_triggers_none:"Sin disparadores",simulate:"Simular",state_add_condition:"A\xF1adir cl\xE1usula",state_add_first:"A\xF1adir cl\xE1usula",state_add_value:"+ A\xF1adir estado",state_attribute_placeholder:"dejar en blanco para comparar el estado",state_entity:"Entidad",state_err_entity:"La entidad es obligatoria",state_err_incomplete:"Esta condici\xF3n est\xE1 incompleta",state_err_numeric:"El valor debe ser un n\xFAmero",state_err_state:"El estado es obligatorio",state_err_value:"El valor es obligatorio",state_for:"Durante (opcional)",state_new_condition:"(nueva condici\xF3n)",state_not_toggle:"Negar (NO)",state_op_header:"Comparaci\xF3n",state_unwrap_group:"Eliminar estos par\xE9ntesis (promover hijos al padre)",state_value_label:"Valor",state_where:"Donde",state_wrap:"Envolver en grupo",state_wrap_group:"Envolver estas cl\xE1usulas entre par\xE9ntesis",show_more_info:"Mostrar m\xE1s informaci\xF3n",cause_has_time:"Comprobaci\xF3n peri\xF3dica de hora",cause_switch:"Interruptor activado",cause_manual:"Aplicaci\xF3n manual",cause_startup:"Inicio",cause_reloaded:"Recargado",cause_simulated:"Simulaci\xF3n",cause_clock:"Hora del d\xEDa",cause_sun:"Posici\xF3n del sol",cause_reapply:"Volver a ejecutar",cause_duration_for:"durante",outcome_label_acted:"aplicado",outcome_label_no_op:"bloqueado",outcome_label_debounced:"sin cambios",outcome_label_no_match:"sin coincidencia",outcome_label_skipped:"omitido",count_action_one:"{n} acci\xF3n",count_action_other:"{n} acciones",count_entity_one:"{n} entidad",count_entity_other:"{n} entidades",count_target_one:"{n} objetivo",count_target_other:"{n} objetivos",count_domain_target_one:"{n} objetivo ({domain})",count_domain_target_other:"{n} objetivos ({domain})",winner_default:"La escena coincidente",outcome_summary_acted_all_skipped:"{winner} coincidi\xF3 \u2014 {skipped_phrase} omitido (no expuesto); nada aplicado.",outcome_summary_acted_entities:"Aplicado {winner} \u2014 {acts} en {entities}.{tail}",outcome_summary_acted:"Aplicado {winner} \u2014 {acts}.{tail}",outcome_summary_skipped_tail:" ({skipped} omitidos \u2014 no expuestos)",outcome_summary_no_op:"{winner} coincidi\xF3 pero no tiene acciones \u2014 bloquea que se apliquen escenas inferiores. Nada cambi\xF3.",outcome_summary_debounced:"{winner} coincidi\xF3, pero ya est\xE1 aplicado \u2014 no se reenvi\xF3 nada.",outcome_summary_no_match:"Ninguna escena coincidi\xF3 \u2014 nada aplicado.",outcome_summary_skipped_switch_off:"Omitido \u2014 el interruptor de pausa del \xE1mbito est\xE1 apagado.",outcome_summary_skipped_scope_disabled:"Omitido \u2014 el \xE1mbito est\xE1 desactivado.",outcome_summary_skipped_unavailable:"Omitido \u2014 la entidad que dispar\xF3 qued\xF3 no disponible; los dispositivos se dejaron como estaban.",section_scene_evaluation:"Evaluaci\xF3n de escenas",section_actions_taken:"Acciones realizadas",trigger_prefix:"Disparador: ",trace_won_prefix:"Gan\xF3: ",skipped_not_exposed:" \u2014 omitido (no expuesto)",trace_scene_prefix:"Escena n.\xBA ",trace_scene_disabled:"desactivada",trace_scene_not_reached:"no alcanzada",trace_scene_matched:"\u2713 coincide",trace_scene_no_match:"\u2717 sin coincidencia",scene_live:"Activa ahora \u2014 esta escena coincide y est\xE1 aplicada",scene_applied_stale:"Sigue aplicada \u2014 las acciones de esta escena est\xE1n en efecto pero ya no coincide",version_update:{message:"Se ha instalado Ambience {version}: recarga para actualizar.",reload:"Recargar"}},blocker_summary:{block:"Bloquear",block_mid:"bloquear",until:"hasta",while:"mientras",while_lead:"Mientras",or:"o",and:"y",always:"siempre"},day_summary:{any:"cualquiera",any_day:"cualquier d\xEDa",except:"excepto",day_prefix:"d\xEDa",last_day:"\xFAltimo d\xEDa",workday:"d\xEDa laborable",holiday:"festivo",first_workday:"primer d\xEDa laborable",last_workday:"\xFAltimo d\xEDa laborable",date:"{day} de {month}"},people_summary:{home:"casa",is_at:"est\xE1 en",is_not_at:"no est\xE1 en",everyone_at:"est\xE1n en",everyone_not_at:"no est\xE1n en",all_of_at:"est\xE1n en",all_of_not_at:"no est\xE1n en"},occupancy_summary:{clear:"libre",clear_all:"libres",detected:"detectado",detected_all:"detectados"},unavailable_summary:{unavailable:"no disponible"},condition_summary:{is:"est\xE1",are:"est\xE1n",is_not:"no est\xE1",are_not:"no est\xE1n",any_of:"Cualquiera de",all_of:"Todos de"},compass:{N:"N",NE:"NE",E:"E",SE:"SE",S:"S",SW:"SO",W:"O",NW:"NO"},month:{1:"Enero",2:"Febrero",3:"Marzo",4:"Abril",5:"Mayo",6:"Junio",7:"Julio",8:"Agosto",9:"Septiembre",10:"Octubre",11:"Noviembre",12:"Diciembre"},weather_condition:{"clear-night":"Despejado (noche)",cloudy:"Nublado",fog:"Niebla",hail:"Granizo",lightning:"Tormenta el\xE9ctrica","lightning-rainy":"Tormenta con lluvia",partlycloudy:"Parcialmente nublado",pouring:"Lluvia intensa",rainy:"Lluvioso",snowy:"Nevado","snowy-rainy":"Nieve con lluvia",sunny:"Soleado",windy:"Ventoso","windy-variant":"Ventoso (variante)",exceptional:"Excepcional"},weather_attr:{temperature:"Temperatura",apparent_temperature:"Temperatura aparente",humidity:"Humedad",wind_speed:"Velocidad del viento",pressure:"Presi\xF3n"},state_op:{is:"es",is_not:"no es",is_negated:"NO es",">":">",">=":"\u2265","<":"<","<=":"\u2264",and:"Y",or:"O",and_not:"Y NO",or_not:"O NO",not:"NO"},trace_reason:{day_workday_sensor_unconfigured:"sensor de d\xEDa laborable no configurado",day_workday_calendar_unconfigured:"calendario de d\xEDas laborables no configurado",lux_range_missing:"el rango de lux {range} ya no existe",lux_sensor_not_numeric:"{name} ({value}) no informa un n\xFAmero",period_missing:"el periodo del d\xEDa {period} ya no existe",sun_not_configured:"la integraci\xF3n sun no est\xE1 configurada",sun_anchor_undefined:"{anchor} no est\xE1 definido hoy en esta ubicaci\xF3n",weather_entity_unconfigured:"entidad meteorol\xF3gica no configurada",weather_group_missing:"el grupo meteorol\xF3gico {group} ya no existe"},trace_detail:{not_found:"no encontrado",unavailable:"no disponible",all_of:"todos de:",any_of:"alguno de:",negate:"no",any_sensor:"cualquier sensor (sin restricci\xF3n)",for_hold:"durante {rel}{dur}",held:"mantenido {dur}",not_held:"no mantenido",no_people_tracked:"sin personas rastreadas",summary_home:"{n} de {total} en casa ({names})",summary_home_zero:"0 de {total} en casa",want:"requiere",quant_anyone:"cualquiera",quant_everyone:"todos",quant_nobody:"nadie",where_home:"en casa",where_not_home:"fuera de casa",where_in:"en {zone}",where_not_in:"fuera de {zone}",loc_home:"en casa",loc_away:"fuera",loc_in:"en {zone}",loc_not_in:"fuera de {zone}",no_occupancy_sensors:"sin sensores de ocupaci\xF3n",summary_active:"{n} de {total} activos ({names})",summary_active_zero:"0 de {total} activos",no_lux_sensors:"sin sensores de lux",no_lux_readings:"sin lecturas de lux",unknown_range:"rango de lux desconocido: {range}",want_band:"requiere {band}",is:"es {values}",is_not:"no es {values}",no_entities:"sin entidades",unavailable_any:"alguna no disponible",summary_unavailable:"{n} de {total} no disponibles ({names})",summary_unavailable_zero:"0 de {total} no disponibles",sun_prefix:"Sol",sun_elevation:"{deg}\xB0 de elevaci\xF3n",sun_azimuth:"{deg}\xB0 de azimut ({sector})"}},pt:{time_of_day_period:{dawn:"Madrugada",morning:"Manh\xE3",afternoon:"Tarde",evening:"Fim de tarde",nighttime:"Noite",daytime:"Dia"},weekday:{mon:"Seg",tue:"Ter",wed:"Qua",thu:"Qui",fri:"Sex",sat:"S\xE1b",sun:"Dom"},day_item:{weekday:"Dia da semana",day_of_month:"Dia do m\xEAs",date:"Data (anual)",date_range:"Intervalo de datas (anual)",last_day:"\xDAltimo dia do m\xEAs",workday:"Dia \xFAtil",holiday:"Feriado",first_workday:"Primeiro dia \xFAtil do m\xEAs",last_workday:"\xDAltimo dia \xFAtil do m\xEAs"},lux_range:{dark:"Escuro",dim:"Pouca luz",normal:"Normal",bright:"Claro",very_bright:"Muito claro"},category_color:{red:"Vermelho",pink:"Rosa",purple:"Roxo","deep-purple":"Roxo escuro",indigo:"\xCDndigo",blue:"Azul","light-blue":"Azul claro",cyan:"Ciano",teal:"Verde-azulado",green:"Verde","light-green":"Verde claro",lime:"Lima",yellow:"Amarelo",amber:"\xC2mbar",orange:"Laranja","deep-orange":"Laranja escuro",brown:"Castanho",grey:"Cinzento","blue-grey":"Cinzento azulado"},condition:{time_of_day:"Hora do dia",state:"Estado da entidade",script:"Script",sun:"Sol",template:"Template",lux:"Lux",unavailable:"Indispon\xEDvel"},action:{},anchor:{dawn:"Madrugada",sunrise:"Nascer do sol",noon:"Meio-dia",sunset:"P\xF4r do sol",dusk:"Anoitecer",midnight:"Meia-noite"},ui:{language_request:{message:"O idioma do seu Home Assistant \xE9 {language}, mas o {product} ainda n\xE3o est\xE1 traduzido para esse idioma.",action:"Pedir uma tradu\xE7\xE3o \u2192",dismiss:"Dispensar"},panel_title:"Ambience",card_load_failed:"N\xE3o foi poss\xEDvel carregar o cart\xE3o do Ambience \u2014 verifique a liga\xE7\xE3o e atualize.",tab_settings:"Defini\xE7\xF5es",settings_tab_ambience:"Avan\xE7ado",settings_tab_conditions:"Condi\xE7\xF5es",settings_tab_actions:"A\xE7\xF5es",settings_ambience_pause_card:"Interruptor de pausa ao n\xEDvel do \xE2mbito",help_pause_switch:"O Ambience cria uma entidade de interruptor para cada \xE2mbito de \xE1rea, piso e casa ativado. Desligar o interruptor de um \xE2mbito pausa o Ambience para esse \xE2mbito.",settings_tab_import:"IA",import_title:"Criar e corrigir cenas com IA",import_beta:"Beta",import_mcp_title:"Criar cenas ao vivo com o servidor MCP",import_mcp_desc:"Instale o servidor MCP para a forma mais r\xE1pida de criar e editar cenas, com o Claude Code ou o Claude Desktop.",import_mcp_link:"Configurar o servidor MCP",import_mcp_recommended:"Recomendado",import_paste_title:"Em alternativa, descarregue e cole em qualquer IA",import_help_link:"Guia de instala\xE7\xE3o e utiliza\xE7\xE3o",import_step1:"Instale a skill ou plugin",import_step1_desc:"Adicione o pacote de IA do Ambience \xE0 sua IA \u2014 um plugin do Claude Code, uma skill do claude.ai, ou um guia para colar em qualquer IA.",import_step2:"Transfira o seu pacote de IA",import_step2_desc:"Um instant\xE2neo das suas \xE1reas, entidades e a\xE7\xF5es expostas (dados de localiza\xE7\xE3o ocultados) para a IA usar como base. Forne\xE7a-o \xE0 IA juntamente com o seu pedido.",import_step3:"Carregue o resultado",import_step3_desc:"Carregue o ficheiro YAML ou JSON que a IA lhe der. \xC9 pr\xE9-visualizado antes de algo ser guardado.",import_download_bundle:"Transferir pacote de IA",import_target:"Alvo",import_new_category:"Nova categoria a criar",import_unknown_categories:"Categorias desconhecidas (crie-as primeiro)",import_adds:"Adicionar",import_updates:"Atualizar",import_removes:"Remover",import_confirm:"Importar",import_done:"Importado com sucesso.",import_feedback_title:"Consegue fazer melhor do que a IA?",import_feedback_body:"Se a IA lhe der maus conselhos, partilhe a sugest\xE3o dela, a sua vers\xE3o corrigida, e uma breve nota sobre o que estava errado \u2014 \xE9 usado para melhorar o livro de receitas com que a IA aprende.",import_feedback_link:"Comunicar no GitHub",settings_ambience_field_name:"Nome do interruptor",settings_ambience_field_pause:"Pausar durante",settings_reapply_enable_label:"Reexecutar todas as cenas ap\xF3s inatividade",settings_reapply_interval_label:"Reexecutar ap\xF3s",apply_on_every_match:"Aplicar em cada correspond\xEAncia",help_apply_on_every_match:"Quando ativado, o Ambience reaplica as a\xE7\xF5es desta cena sempre que ela vence o seu \xE2mbito/categoria, e n\xE3o apenas na primeira vez que se torna a cena ativa.",unit_minutes:"minutos",help:"Ajuda",open_documentation:"Abrir documenta\xE7\xE3o",read_documentation:"Ler mais",help_switch_name:"O nome usado para as entidades de interruptor de pausa de cada \xE2mbito.",help_pause_for:"Quando o interruptor de um \xE2mbito \xE9 desligado, retomar automaticamente ap\xF3s este n\xFAmero de minutos. 0 = permanece em pausa at\xE9 ser ligado novamente.",help_reapply_toggle:"Reexecutar as cenas de um \xE2mbito/categoria ap\xF3s inatividade e reaplicar a cena vencedora, caso alguma a\xE7\xE3o tenha falhado anteriormente, como uma luz que n\xE3o se desligou.",help_reapply_after:"Reexecutar cenas que n\xE3o s\xE3o atualizadas h\xE1 este n\xFAmero de minutos.",settings_expose_group:"Expor a assistentes de voz",settings_expose_assist:"Assist",settings_expose_google:"Google Assistant",settings_expose_alexa:"Alexa",help_expose:"Expor os interruptores de pausa de cada \xE2mbito aos assistentes de voz selecionados para poder pausar/retomar o Ambience por voz. O Google Assistant e a Alexa requerem o Home Assistant Cloud ou uma configura\xE7\xE3o manual.",help_actions_tab:"As a\xE7\xF5es s\xE3o as chamadas de servi\xE7o que uma cena executa. Defina-as aqui para que as cenas as possam reutilizar.",help_show_in_scene_editor:"Mostrar este campo no editor de cenas para que cada cena o possa definir. Deixe desativado para enviar antes um valor predefinido fixo.",help_set_default:"Um valor enviado automaticamente quando a a\xE7\xE3o \xE9 executada. As cenas podem substitu\xED-lo se o campo tamb\xE9m for mostrado no editor.",help_conditions_tab:"As condi\xE7\xF5es s\xE3o os dados de entrada com que as cenas correspondem (hora do dia, presen\xE7a, meteorologia, \u2026). Uma cena vence quando todas as suas condi\xE7\xF5es s\xE3o satisfeitas.",help_categories_tab:"As categorias permitem que um \xE2mbito tenha v\xE1rios vencedores independentes em simult\xE2neo \u2014 uma cena vence por categoria.",no_areas:"N\xE3o foram encontradas \xE1reas no Home Assistant.",not_configured:"n\xE3o configurado",scene_singular:"cena",scene_plural:"cenas",all_categories:"Todas as categorias",add_category:"Adicionar categoria\u2026",loading:"A carregar\u2026",any_placeholder:"(qualquer)",include:"Incluir",exclude:"Excluir",empty_all_days:"(vazio \u2192 todos os dias)",add_include_item:"+ Adicionar item a incluir",add_exclude_item:"+ Adicionar item a excluir",from:"de",to:"a",remove:"Remover",day_of_month_placeholder:"ex.: 1-10, 15",workday_sensor:"Sensor de dia \xFAtil",workday_calendar:"Calend\xE1rio de dias \xFAteis",periods_heading:"Per\xEDodos",badge_builtin:"incorporado",badge_custom:"personalizado",add_custom_period:"+ Adicionar per\xEDodo personalizado",lux_heading:"Intervalos de lux",add_custom_lux_range:"+ Adicionar intervalo de lux personalizado",lux_modal_add_title:"Adicionar intervalo de lux personalizado",lux_modal_edit_title:'Editar "{name}"',lux_min_label:"M\xEDn. (lx)",lux_max_label:"M\xE1x. (lx)",lux_min_placeholder:"0",lux_max_placeholder:"\u221E",occupancy_is:"\xE9",occupancy_is_not:"n\xE3o \xE9",lux_any:"Qualquer um de",lux_all:"Todos de",lux_is:"\xE9",lux_is_not:"n\xE3o \xE9",title_edit:"Editar",title_delete:"Eliminar",new_scene:"Nova cena",new_scene_default:"Nova cena",name_optional:"Nome (opcional)",category:"Categoria",scope:"\xC2mbito",when_heading:"Quando",actions_heading:"A\xE7\xF5es",target:"Alvo",remove_action:"Remover a\xE7\xE3o",add_action:"+ Adicionar a\xE7\xE3o\u2026",remove_condition:"Remover condi\xE7\xE3o",add_condition:"+ Adicionar condi\xE7\xE3o\u2026",add_description:"+ Adicionar descri\xE7\xE3o",description:"Descri\xE7\xE3o",add_action_button:"Adicionar a\xE7\xE3o",cancel:"Cancelar",save:"Guardar",save_scene:"Guardar cena",at_least_one_target:"\xC9 necess\xE1rio pelo menos um alvo.",condition_error:"Corrija o erro nesta condi\xE7\xE3o antes de continuar",no_scenes_yet:"Ainda n\xE3o h\xE1 cenas.",add_scene:"+ Adicionar cena",summary_any:"qualquer",summary_any_paren:"(qualquer)",summary_always:"Sempre",no_targets:"(sem alvos)",action_singular:"a\xE7\xE3o",action_plural:"a\xE7\xF5es",scene_n:"Cena {n}",drag_to_reorder:"Arraste para reordenar",unpin:"Desafixar (voltar \xE0 ordem autom\xE1tica)",enable_scene:"Ativar cena",disable_scene:"Desativar cena",shadowed:"Nunca dispara \u2014 encoberta por uma cena anterior.",problem_missing:"Em falta ou desativada no Home Assistant:",problem_overlap:"Controlada por v\xE1rios grupos:",problem_config:"Problemas de configura\xE7\xE3o:",problems_count:"{n} cena(s) com problemas",badge_needs_workday_sensor:"precisa de um sensor de dia \xFAtil",badge_needs_workday_calendar:"precisa de um calend\xE1rio de dias \xFAteis",badge_needs_weather_entity:"precisa de uma entidade meteorol\xF3gica",badge_missing_weather_group:"grupo meteorol\xF3gico {id} em falta",badge_missing_period:"per\xEDodo {id} em falta",badge_missing_lux_range:"intervalo de lux {id} em falta",badge_unexposed_action:"a\xE7\xE3o {id} n\xE3o exposta",edit:"Editar",duplicate:"Duplicar",run_actions:"Executar a\xE7\xF5es",run:"Executar",auto_triggers_section:"Acionadores autom\xE1ticos",auto_triggers_none:"Sem acionadores autom\xE1ticos.",auto_triggers_opaque_note:"Uma cena de script \xE9 opaca \u2014 alguns acompanhamentos podem estar em falta. Declare-os no campo Acionadores da cena.",auto_trigger_group_time:"Hora",auto_trigger_group_sun:"Sol",auto_trigger_group_domain:"Lista de pessoas",auto_trigger_domain_membership:"{domains} adicionado ou removido",auto_trigger_date_rollover:"Meia-noite local (mudan\xE7a de data)",auto_trigger_periodic:"reverifica\xE7\xE3o peri\xF3dica",more_actions:"Mais a\xE7\xF5es",scene_actions:"A\xE7\xF5es da cena",error_enter_name:"Introduza um nome.",error_start_letter:"O nome tem de come\xE7ar por uma letra.",error_name_exists:"J\xE1 existe uma entrada com este nome. Escolha um nome diferente.",period_modal_add_title:"Adicionar per\xEDodo personalizado",period_modal_edit_title:'Editar "{name}"',name:"Nome",name_placeholder:"ex.: Relaxar",lux_name_placeholder:"ex.: Sombrio",lux_error_need_bound:"Introduza um m\xEDnimo, um m\xE1ximo, ou ambos.",lux_error_negative:"Os limites t\xEAm de ser 0 ou superiores.",lux_error_order:"O m\xEDnimo tem de ser inferior ao m\xE1ximo.",lux_error_not_integer:"Os limites t\xEAm de ser n\xFAmeros inteiros.",from_label:"De",to_label:"At\xE9",any_time:"Qualquer hora",custom_range:"Intervalo personalizado",custom_suffix:" (personalizado)",add_time_range:"+ adicionar outro intervalo de tempo",endpoint_time:"Hora",endpoint_sun:"Sol",offset_placeholder:"Desvio",clamp_none:"\u2014",clamp_not_before:"n\xE3o antes de",clamp_not_after:"n\xE3o depois de",unit_hour:"hora",unit_hours:"horas",unit_min:"min",unit_hour_abbr:"h",unit_min_abbr:"m",no_matching_entities:"N\xE3o h\xE1 entidades correspondentes nesta \xE1rea.",field_kind:"Tipo",field_days_of_month:"Dias do m\xEAs",field_month:"M\xEAs",field_day:"Dia",field_from_month:"Do m\xEAs",field_from_day:"Do dia",field_to_month:"Ao m\xEAs",field_to_day:"Ao dia",day_spec_error:"Use dias 1\u201331 e intervalos como 1-10, separados por v\xEDrgulas",title_override:"Substituir",thresholds:"Limiares",add_threshold:"+ Adicionar limiar",weather_entity:"Entidade meteorol\xF3gica",groups:"Grupos",add_group:"+ Adicionar grupo",sun:{elevation:"Eleva\xE7\xE3o",azimuth:"Azimute",any:"Qualquer",above:"Acima",below:"Abaixo",between:"Entre",custom_range:"Intervalo personalizado"},arguments:"Argumentos",form:"Formul\xE1rio",script:"Script",yaml:"YAML",settings_tab_categories:"Categorias",category_add:"+ Adicionar categoria",category_name_placeholder:"Nome da categoria",category_icon:"\xCDcone",category_color:"Cor",category_name_blank_error:"Os nomes das categorias n\xE3o podem estar vazios.",category_name_duplicate_error:"Duas categorias n\xE3o podem ter o mesmo nome.",category_delete_blocked_last:"N\xE3o pode eliminar a \xFAltima categoria.",category_delete_blocked_in_use:"Esta categoria ainda tem cenas \u2014 mova-as ou elimine-as primeiro.",category_edit_title:"Editar categoria",category_add_title:"Adicionar categoria",category_color_none:"Sem cor",category_save:"Guardar",view_traces:"Ver rastreios",pause_scope:"Pausar este \xE2mbito",resume_scope:"Retomar agora",close:"Fechar",pick_service:"Escolher um servi\xE7o",retry:"Tentar novamente",action_label_placeholder:"R\xF3tulo (opcional)",action_no_parameters:"Esta a\xE7\xE3o n\xE3o tem campos configur\xE1veis.",actions_field_help_show:"Marque uma caixa para tornar um campo edit\xE1vel por cena.",actions_field_help_default:"Defina um valor predefinido para o preencher previamente.",clear_default:"Limpar predefini\xE7\xE3o",set_default:"Definir predefini\xE7\xE3o",default_prefix:"Predefini\xE7\xE3o: ",editing:"A editar\u2026",show_in_scene_editor:"Mostrar no editor de cenas",extra_fields_prefix:"Campos extra:",extra_fields_hint:"Estes campos n\xE3o est\xE3o atualmente expostos mas ser\xE3o enviados na mesma.",service_has_no_fields:"Este servi\xE7o n\xE3o tem campos.",service_unavailable:"Servi\xE7o n\xE3o dispon\xEDvel nesta inst\xE2ncia do HA.",action_unavailable:"A\xE7\xE3o j\xE1 n\xE3o dispon\xEDvel; configure-a em Defini\xE7\xF5es \u2192 A\xE7\xF5es ou remova esta a\xE7\xE3o.",raw_config_action:"A\xE7\xE3o",raw_config_targets:"Alvos",raw_config_params:"Par\xE2metros",occupancy_any:"Qualquer um de",occupancy_all:"Todos de",occupancy_detected:"Detetado",occupancy_clear:"Livre",occupancy_for:"durante",day_pick_weekday:"Escolha pelo menos um dia da semana.",state_sentinel:"Estado",invalid_datetime:"Introduza uma data e hora v\xE1lidas.",simulate_title:"Simular",simulate_when_hint:"controla o sol, a hora do dia, o dia da semana e o dia \xFAtil",simulate_sun_resolved:"\u2192 {time}",simulate_sun_undefined:"sem {anchor} nesta data",simulate_sun_unresolved:"N\xE3o \xE9 poss\xEDvel resolver esta hora solar para a data selecionada.",simulate_inputs_heading:"Entradas de que esta categoria depende",simulate_button:"Simular",reset_to_now:"Repor para agora",reset_to_live:"Repor para o estado atual",true_label:"Verdadeiro",false_label:"Falso",for_at_least:"pelo menos",for_less_than:"menos de",for_label:"Durante",duration_held_hint:"H\xE1 quanto tempo mant\xE9m este estado (h:m:s)",away:"Fora",home:"Casa",refresh:"Atualizar",new_traces_refresh:"Novos rastreios \u2014 atualizar",clear_traces:"Limpar",download_diagnostics:"Transferir diagn\xF3sticos",no_traces_yet:"Ainda n\xE3o h\xE1 rastreios para esta categoria.",yaml_expect_object:"Esperava-se um objeto",yaml_script_string:"`script` tem de ser uma cadeia 'script.<name>'",yaml_args_object:"`args` tem de ser um objeto, se presente",yaml_triggers_list:"`triggers` tem de ser uma lista de cadeias entity_id, se presente",template_result:"Resultado",template_truthy:"verdadeiro \u2014 corresponde",template_falsy:"falso \u2014 sem correspond\xEAncia",conditions_hint_body:"Configure Dia \xFAtil e Meteorologia em Condi\xE7\xF5es para os usar nas condi\xE7\xF5es das suas cenas.",conditions_hint_body_weather:"Configure Meteorologia em Condi\xE7\xF5es para a usar nas condi\xE7\xF5es das suas cenas.",conditions_hint_body_workday:"Configure Dia \xFAtil em Condi\xE7\xF5es para o usar nas condi\xE7\xF5es das suas cenas.",conditions_hint_cta:"Configurar condi\xE7\xF5es",conditions_hint_title:"Opcional: configurar Dia \xFAtil e Meteorologia",conditions_hint_title_weather:"Opcional: configurar Meteorologia",conditions_hint_title_workday:"Opcional: configurar Dia \xFAtil",dismiss:"Dispensar",fado_notice_title:"Recomendado: instalar o Fado Light Fader",fado_notice_body:"O Fado adiciona transi\xE7\xF5es suaves de luz para brilho, cor e temperatura de cor \u2014 com restauro autom\xE1tico de brilho, autoconfigura\xE7\xE3o da interface, e transi\xE7\xF5es nativas. Est\xE1 no Marketplace do Home Assistant e, em vers\xF5es mais antigas, no HACS.",fado_notice_cta:"Instalar Fado",for_prefix:"durante",name_duplicate:"J\xE1 existe uma cena com este nome nesta categoria.",no_exposed_actions:"Adicione servi\xE7os em Defini\xE7\xF5es \u2192 A\xE7\xF5es.",people_for:"durante",people_is_at:"Est\xE1 em",people_is_at_static:"est\xE1 em",people_is_not_at:"N\xE3o est\xE1 em",people_mode_all:"Todos de:",people_mode_any:"Qualquer um de:",people_mode_anybody:"Qualquer pessoa",people_mode_everybody:"Todos",people_mode_nobody:"Ningu\xE9m",people_mode_none:"Nenhum de:",people_none_tracked:"N\xE3o h\xE1 pessoas monitorizadas",people_select_one:"Selecione pelo menos uma pessoa",unavailable_select_one:"Selecione pelo menos uma entidade",people_where_home:"Casa",scope_house:"Casa",history_nothing_to_undo:"Nada para anular",history_nothing_to_redo:"Nada para refazer",history_undo_tooltip:"Anular: {change}",history_redo_tooltip:"Refazer: {change}",history_untitled:"Sem t\xEDtulo",history_action_add:'Cena "{scene}" adicionada em {scope}',history_action_edit:'Cena "{scene}" editada em {scope}',history_action_delete:'Cena "{scene}" eliminada em {scope}',history_action_reorder:"Cenas reordenadas em {scope}",history_action_unpin:'Cena "{scene}" desafixada em {scope}',history_action_toggle:'Cena "{scene}" alternada em {scope}',history_conflict_body:"Outro separador alterou as cenas neste \xE2mbito enquanto estava a editar.",history_conflict_overwrite:"Substituir as deles",history_conflict_load:"Carregar as deles",script_triggers:"Acionadores",script_triggers_help:"Reavaliar esta cena quando estas entidades mudarem. Um script \xE9 opaco, pelo que refer\xEAncias em template podem passar despercebidas \u2014 adicione todas de que ele depende.",script_triggers_none:"Sem acionadores",simulate:"Simular",state_add_condition:"Adicionar cl\xE1usula",state_add_first:"Adicionar cl\xE1usula",state_add_value:"+ Adicionar estado",state_attribute_placeholder:"deixe em branco para comparar o estado",state_entity:"Entidade",state_err_entity:"A entidade \xE9 obrigat\xF3ria",state_err_incomplete:"Esta condi\xE7\xE3o est\xE1 incompleta",state_err_numeric:"O valor tem de ser um n\xFAmero",state_err_state:"O estado \xE9 obrigat\xF3rio",state_err_value:"O valor \xE9 obrigat\xF3rio",state_for:"Durante (opcional)",state_new_condition:"(nova condi\xE7\xE3o)",state_not_toggle:"Negar (N\xC3O)",state_op_header:"Compara\xE7\xE3o",state_unwrap_group:"Remover estes par\xEAnteses (promover os filhos ao n\xEDvel superior)",state_value_label:"Valor",state_where:"Onde",state_wrap:"Agrupar",state_wrap_group:"Envolver estas cl\xE1usulas em par\xEAnteses",show_more_info:"Mostrar mais informa\xE7\xE3o",cause_has_time:"Verifica\xE7\xE3o peri\xF3dica de tempo",cause_switch:"Interruptor ligado",cause_manual:"Aplica\xE7\xE3o manual",cause_startup:"Arranque",cause_reloaded:"Recarregado",cause_simulated:"Simula\xE7\xE3o",cause_clock:"Hora do dia",cause_sun:"Posi\xE7\xE3o do sol",cause_reapply:"Reexecu\xE7\xE3o",cause_duration_for:"durante",outcome_label_acted:"aplicada",outcome_label_no_op:"bloqueada",outcome_label_debounced:"inalterada",outcome_label_no_match:"sem correspond\xEAncia",outcome_label_skipped:"ignorada",count_action_one:"{n} a\xE7\xE3o",count_action_other:"{n} a\xE7\xF5es",count_entity_one:"{n} entidade",count_entity_other:"{n} entidades",count_target_one:"{n} alvo",count_target_other:"{n} alvos",count_domain_target_one:"{n} alvo ({domain})",count_domain_target_other:"{n} alvos ({domain})",winner_default:"A cena correspondente",outcome_summary_acted_all_skipped:"{winner} correspondeu \u2014 {skipped_phrase} ignorada(s) (n\xE3o expostas); nada foi aplicado.",outcome_summary_acted_entities:"{winner} aplicada \u2014 {acts} em {entities}.{tail}",outcome_summary_acted:"{winner} aplicada \u2014 {acts}.{tail}",outcome_summary_skipped_tail:" ({skipped} ignorada(s) \u2014 n\xE3o expostas)",outcome_summary_no_op:"{winner} correspondeu mas n\xE3o tem a\xE7\xF5es \u2014 impede a aplica\xE7\xE3o de cenas inferiores. Nada mudou.",outcome_summary_debounced:"{winner} correspondeu, mas j\xE1 est\xE1 aplicada \u2014 nada foi reenviado.",outcome_summary_no_match:"Nenhuma cena correspondeu \u2014 nada foi aplicado.",outcome_summary_skipped_switch_off:"Ignorado \u2014 o interruptor de pausa do \xE2mbito est\xE1 desligado.",outcome_summary_skipped_scope_disabled:"Ignorado \u2014 o \xE2mbito est\xE1 desativado.",outcome_summary_skipped_unavailable:"Ignorado \u2014 a entidade que acionou ficou indispon\xEDvel; os dispositivos foram deixados como est\xE3o.",section_scene_evaluation:"Avalia\xE7\xE3o da cena",section_actions_taken:"A\xE7\xF5es executadas",trigger_prefix:"Acionador: ",trace_won_prefix:"Vencedora: ",skipped_not_exposed:" \u2014 ignorada (n\xE3o exposta)",trace_scene_prefix:"Cena #",trace_scene_disabled:"desativada",trace_scene_not_reached:"n\xE3o alcan\xE7ada",trace_scene_matched:"\u2713 correspondeu",trace_scene_no_match:"\u2717 sem correspond\xEAncia",scene_live:"Ativa agora \u2014 esta cena corresponde atualmente e est\xE1 aplicada",scene_applied_stale:"Ainda aplicada \u2014 as a\xE7\xF5es desta cena est\xE3o em vigor mas j\xE1 n\xE3o corresponde",version_update:{message:"O Ambience {version} foi instalado \u2014 recarregue para atualizar.",reload:"Recarregar"}},blocker_summary:{block:"Bloquear",block_mid:"bloquear",until:"at\xE9",while:"enquanto",while_lead:"Enquanto",or:"ou",and:"e",always:"sempre"},day_summary:{any:"qualquer",any_day:"qualquer dia",except:"exceto",day_prefix:"dia",last_day:"\xFAltimo dia",workday:"dia \xFAtil",holiday:"feriado",first_workday:"primeiro dia \xFAtil",last_workday:"\xFAltimo dia \xFAtil",date:"{day} de {month}"},people_summary:{home:"casa",is_at:"est\xE1 em",is_not_at:"n\xE3o est\xE1 em",everyone_at:"est\xE3o em",everyone_not_at:"n\xE3o est\xE3o em",all_of_at:"est\xE3o em",all_of_not_at:"n\xE3o est\xE3o em"},occupancy_summary:{clear:"livre",clear_all:"livres",detected:"detetado",detected_all:"detetados"},unavailable_summary:{unavailable:"indispon\xEDvel"},condition_summary:{is:"est\xE1",are:"est\xE3o",is_not:"n\xE3o est\xE1",are_not:"n\xE3o est\xE3o",any_of:"Qualquer um de",all_of:"Todos de"},compass:{N:"N",NE:"NE",E:"E",SE:"SE",S:"S",SW:"SO",W:"O",NW:"NO"},month:{1:"Janeiro",2:"Fevereiro",3:"Mar\xE7o",4:"Abril",5:"Maio",6:"Junho",7:"Julho",8:"Agosto",9:"Setembro",10:"Outubro",11:"Novembro",12:"Dezembro"},weather_condition:{"clear-night":"C\xE9u limpo (noite)",cloudy:"Nublado",fog:"Nevoeiro",hail:"Granizo",lightning:"Trovoada","lightning-rainy":"Trovoada com chuva",partlycloudy:"Parcialmente nublado",pouring:"Chuva forte",rainy:"Chuvoso",snowy:"Neve","snowy-rainy":"Neve com chuva",sunny:"Sol",windy:"Vento","windy-variant":"Vento (variante)",exceptional:"Excecional"},weather_attr:{temperature:"Temperatura",apparent_temperature:"Temperatura aparente",humidity:"Humidade",wind_speed:"Velocidade do vento",pressure:"Press\xE3o"},state_op:{is:"\xE9",is_not:"n\xE3o \xE9",is_negated:"N\xC3O \xE9",">":">",">=":"\u2265","<":"<","<=":"\u2264",and:"E",or:"OU",and_not:"E N\xC3O",or_not:"OU N\xC3O",not:"N\xC3O"},trace_reason:{day_workday_sensor_unconfigured:"sensor de dia \xFAtil n\xE3o configurado",day_workday_calendar_unconfigured:"calend\xE1rio de dias \xFAteis n\xE3o configurado",lux_range_missing:"o intervalo de lux {range} j\xE1 n\xE3o existe",lux_sensor_not_numeric:"{name} ({value}) n\xE3o reporta um n\xFAmero",period_missing:"o per\xEDodo do dia {period} j\xE1 n\xE3o existe",sun_not_configured:"a integra\xE7\xE3o sun n\xE3o est\xE1 configurada",sun_anchor_undefined:"{anchor} n\xE3o est\xE1 definido hoje nesta localiza\xE7\xE3o",weather_entity_unconfigured:"entidade meteorol\xF3gica n\xE3o configurada",weather_group_missing:"o grupo meteorol\xF3gico {group} j\xE1 n\xE3o existe"},trace_detail:{not_found:"n\xE3o encontrado",unavailable:"indispon\xEDvel",all_of:"todos de:",any_of:"algum de:",negate:"n\xE3o",any_sensor:"qualquer sensor (sem restri\xE7\xE3o)",for_hold:"durante {rel}{dur}",held:"mantido {dur}",not_held:"n\xE3o mantido",no_people_tracked:"sem pessoas seguidas",summary_home:"{n} de {total} em casa ({names})",summary_home_zero:"0 de {total} em casa",want:"requer",quant_anyone:"algu\xE9m",quant_everyone:"todos",quant_nobody:"ningu\xE9m",where_home:"em casa",where_not_home:"fora de casa",where_in:"em {zone}",where_not_in:"fora de {zone}",loc_home:"em casa",loc_away:"fora",loc_in:"em {zone}",loc_not_in:"fora de {zone}",no_occupancy_sensors:"sem sensores de ocupa\xE7\xE3o",summary_active:"{n} de {total} ativos ({names})",summary_active_zero:"0 de {total} ativos",no_lux_sensors:"sem sensores de lux",no_lux_readings:"sem leituras de lux",unknown_range:"intervalo de lux desconhecido: {range}",want_band:"requer {band}",is:"\xE9 {values}",is_not:"n\xE3o \xE9 {values}",no_entities:"sem entidades",unavailable_any:"alguma indispon\xEDvel",summary_unavailable:"{n} de {total} indispon\xEDveis ({names})",summary_unavailable_zero:"0 de {total} indispon\xEDveis",sun_prefix:"Sol",sun_elevation:"{deg}\xB0 de eleva\xE7\xE3o",sun_azimuth:"{deg}\xB0 de azimute ({sector})"}},fr:{time_of_day_period:{dawn:"Aube",morning:"Matin",afternoon:"Apr\xE8s-midi",evening:"Soir",nighttime:"Nuit",daytime:"Journ\xE9e"},weekday:{mon:"Lun",tue:"Mar",wed:"Mer",thu:"Jeu",fri:"Ven",sat:"Sam",sun:"Dim"},day_item:{weekday:"Jour de la semaine",day_of_month:"Jour du mois",date:"Date (annuelle)",date_range:"Plage de dates (annuelle)",last_day:"Dernier jour du mois",workday:"Jour ouvr\xE9",holiday:"Jour f\xE9ri\xE9",first_workday:"Premier jour ouvr\xE9 du mois",last_workday:"Dernier jour ouvr\xE9 du mois"},lux_range:{dark:"Sombre",dim:"Faible",normal:"Normal",bright:"Lumineux",very_bright:"Tr\xE8s lumineux"},category_color:{red:"Rouge",pink:"Rose",purple:"Violet","deep-purple":"Violet fonc\xE9",indigo:"Indigo",blue:"Bleu","light-blue":"Bleu clair",cyan:"Cyan",teal:"Sarcelle",green:"Vert","light-green":"Vert clair",lime:"Citron vert",yellow:"Jaune",amber:"Ambre",orange:"Orange","deep-orange":"Orange fonc\xE9",brown:"Marron",grey:"Gris","blue-grey":"Gris bleut\xE9"},condition:{time_of_day:"Moment de la journ\xE9e",state:"\xC9tat de l'entit\xE9",script:"Script",sun:"Soleil",template:"Mod\xE8le",lux:"Lux",unavailable:"Indisponible"},action:{},anchor:{dawn:"Aube",sunrise:"Lever du soleil",noon:"Midi",sunset:"Coucher du soleil",dusk:"Cr\xE9puscule",midnight:"Minuit"},ui:{language_request:{message:"La langue de votre Home Assistant est {language}, mais {product} n'est pas encore traduit dans cette langue.",action:"Demander une traduction \u2192",dismiss:"Ignorer"},panel_title:"Ambience",card_load_failed:"Le chargement de la carte Ambience a \xE9chou\xE9 \u2014 v\xE9rifiez la connexion et actualisez.",tab_settings:"Param\xE8tres",settings_tab_ambience:"Avanc\xE9",settings_tab_conditions:"Conditions",settings_tab_actions:"Actions",settings_ambience_pause_card:"Interrupteur de pause au niveau de la port\xE9e",help_pause_switch:"Ambience cr\xE9e une entit\xE9 interrupteur pour chaque port\xE9e zone, \xE9tage et maison activ\xE9e. \xC9teindre l'interrupteur d'une port\xE9e met Ambience en pause pour cette port\xE9e.",settings_tab_import:"IA",import_title:"Cr\xE9er et corriger des sc\xE8nes avec l'IA",import_beta:"B\xEAta",import_mcp_title:"Cr\xE9er en direct avec le serveur MCP",import_mcp_desc:"Installez le serveur MCP pour l'exp\xE9rience de cr\xE9ation et d'\xE9dition la plus rapide avec Claude Code ou Claude Desktop.",import_mcp_link:"Configurer le serveur MCP",import_mcp_recommended:"Recommand\xE9",import_paste_title:"Ou t\xE9l\xE9chargez et collez dans n'importe quelle IA",import_help_link:"Guide d'installation et d'utilisation",import_step1:"Installez la comp\xE9tence ou le plugin une fois",import_step1_desc:"Ajoutez le pack IA Ambience \xE0 votre IA pour lui apprendre Ambience.",import_step2:"T\xE9l\xE9chargez votre lot IA",import_step2_desc:"Le lot contient un instantan\xE9 de vos zones, entit\xE9s et actions expos\xE9es (donn\xE9es de localisation masqu\xE9es) que l'IA utilisera pour cr\xE9er. Envoyez-le \xE0 l'IA avec votre demande.",import_step3:"Envoyez le r\xE9sultat",import_step3_desc:"Envoyez le fichier YAML ou JSON fourni par l'IA. Un aper\xE7u s'affiche avant toute modification, et vous pouvez toujours les annuler avec le bouton Annuler.",import_download_bundle:"T\xE9l\xE9charger le lot IA",import_target:"Cible",import_new_category:"Nouvelle cat\xE9gorie \xE0 cr\xE9er",import_unknown_categories:"Cat\xE9gories inconnues (cr\xE9ez-les d'abord)",import_adds:"Ajouter",import_updates:"Mettre \xE0 jour",import_removes:"Supprimer",import_confirm:"Importer",import_done:"Import\xE9 avec succ\xE8s.",import_feedback_title:"Pouvez-vous faire mieux que l'IA ?",import_feedback_body:"Si l'IA vous donne un mauvais conseil, partagez sa suggestion, votre version corrig\xE9e et une br\xE8ve note sur ce qui n'allait pas \u2014 c'est utilis\xE9 pour am\xE9liorer le recueil dont l'IA s'inspire.",import_feedback_link:"Signalez-le sur GitHub",settings_ambience_field_name:"Nom de l'interrupteur",settings_ambience_field_pause:"Mettre en pause pendant",settings_reapply_enable_label:"R\xE9-ex\xE9cuter toutes les sc\xE8nes apr\xE8s inactivit\xE9",settings_reapply_interval_label:"R\xE9-ex\xE9cuter apr\xE8s",apply_on_every_match:"Appliquer \xE0 chaque correspondance",help_apply_on_every_match:"Lorsque cette option est activ\xE9e, Ambience r\xE9applique les actions de cette sc\xE8ne chaque fois qu'elle l'emporte dans sa port\xE9e/cat\xE9gorie, et pas seulement la premi\xE8re fois qu'elle devient la sc\xE8ne active.",unit_minutes:"minutes",help:"Aide",open_documentation:"Ouvrir la documentation",read_documentation:"En savoir plus",help_switch_name:"Le nom utilis\xE9 pour les entit\xE9s interrupteur de pause par port\xE9e.",help_pause_for:"Lorsque l'interrupteur d'une port\xE9e est \xE9teint, reprendre automatiquement apr\xE8s ce nombre de minutes. 0 = reste en pause jusqu'\xE0 ce qu'il soit rallum\xE9.",help_reapply_toggle:"R\xE9-ex\xE9cuter les sc\xE8nes d'une port\xE9e/cat\xE9gorie apr\xE8s inactivit\xE9 et r\xE9appliquer la sc\xE8ne gagnante, au cas o\xF9 une action aurait pr\xE9c\xE9demment \xE9chou\xE9, comme une lumi\xE8re qui ne s'est pas \xE9teinte.",help_reapply_after:"R\xE9-ex\xE9cuter les sc\xE8nes qui n'ont pas \xE9t\xE9 mises \xE0 jour depuis ce nombre de minutes.",settings_expose_group:"Exposer aux assistants vocaux",settings_expose_assist:"Assist",settings_expose_google:"Google Assistant",settings_expose_alexa:"Alexa",help_expose:"Exposer les interrupteurs de pause par port\xE9e aux assistants vocaux s\xE9lectionn\xE9s pour pouvoir mettre Ambience en pause/reprendre par la voix. Google Assistant et Alexa n\xE9cessitent Home Assistant Cloud ou une configuration manuelle.",help_actions_tab:"Les actions sont les appels de service qu'une sc\xE8ne ex\xE9cute. D\xE9finissez-les ici pour que les sc\xE8nes puissent les r\xE9utiliser.",help_show_in_scene_editor:"Afficher ce champ dans l'\xE9diteur de sc\xE8ne pour que chaque sc\xE8ne puisse le d\xE9finir. Laissez d\xE9sactiv\xE9 pour envoyer une valeur par d\xE9faut fixe \xE0 la place.",help_set_default:"Une valeur envoy\xE9e automatiquement lorsque l'action s'ex\xE9cute. Les sc\xE8nes peuvent la remplacer si le champ est aussi affich\xE9 dans l'\xE9diteur.",help_conditions_tab:"Les conditions sont les entr\xE9es sur lesquelles les sc\xE8nes correspondent (moment de la journ\xE9e, pr\xE9sence, m\xE9t\xE9o, \u2026). Une sc\xE8ne l'emporte lorsque toutes ses conditions sont satisfaites.",help_categories_tab:"Les cat\xE9gories permettent \xE0 une port\xE9e d'avoir plusieurs gagnants ind\xE9pendants \xE0 la fois \u2014 une sc\xE8ne l'emporte par cat\xE9gorie.",no_areas:"Aucune zone trouv\xE9e dans Home Assistant.",not_configured:"non configur\xE9",scene_singular:"sc\xE8ne",scene_plural:"sc\xE8nes",all_categories:"Toutes les cat\xE9gories",add_category:"Ajouter une cat\xE9gorie\u2026",loading:"Chargement\u2026",any_placeholder:"(indiff\xE9rent)",include:"Inclure",exclude:"Exclure",empty_all_days:"(vide \u2192 tous les jours)",add_include_item:"+ Ajouter un \xE9l\xE9ment \xE0 inclure",add_exclude_item:"+ Ajouter un \xE9l\xE9ment \xE0 exclure",from:"de",to:"\xE0",remove:"Supprimer",day_of_month_placeholder:"ex. 1-10, 15",workday_sensor:"Capteur de jour ouvr\xE9",workday_calendar:"Calendrier de jours ouvr\xE9s",periods_heading:"P\xE9riodes",badge_builtin:"int\xE9gr\xE9",badge_custom:"personnalis\xE9",add_custom_period:"+ Ajouter une p\xE9riode personnalis\xE9e",lux_heading:"Plages de lux",add_custom_lux_range:"+ Ajouter une plage de lux personnalis\xE9e",lux_modal_add_title:"Ajouter une plage de lux personnalis\xE9e",lux_modal_edit_title:"Modifier \xAB {name} \xBB",lux_min_label:"Min (lx)",lux_max_label:"Max (lx)",lux_min_placeholder:"0",lux_max_placeholder:"\u221E",occupancy_is:"est",occupancy_is_not:"n'est pas",lux_any:"L'un de",lux_all:"Tous parmi",lux_is:"est",lux_is_not:"n'est pas",title_edit:"Modifier",title_delete:"Supprimer",new_scene:"Nouvelle sc\xE8ne",new_scene_default:"Nouvelle sc\xE8ne",name_optional:"Nom (facultatif)",category:"Cat\xE9gorie",scope:"Port\xE9e",when_heading:"Quand",actions_heading:"Actions",target:"Cible",remove_action:"Supprimer l'action",add_action:"+ Ajouter une action\u2026",remove_condition:"Supprimer la condition",add_condition:"+ Ajouter une condition\u2026",add_description:"+ Ajouter une description",description:"Description",add_action_button:"Ajouter une action",cancel:"Annuler",save:"Enregistrer",save_scene:"Enregistrer la sc\xE8ne",at_least_one_target:"Au moins une cible est requise.",condition_error:"Corrigez l'erreur dans cette condition avant de continuer",no_scenes_yet:"Aucune sc\xE8ne pour l'instant.",add_scene:"+ Ajouter une sc\xE8ne",summary_any:"indiff\xE9rent",summary_any_paren:"(indiff\xE9rent)",summary_always:"Toujours",no_targets:"(aucune cible)",action_singular:"action",action_plural:"actions",scene_n:"Sc\xE8ne {n}",drag_to_reorder:"Glisser pour r\xE9organiser",unpin:"D\xE9tacher (revenir \xE0 l'ordre automatique)",enable_scene:"Activer la sc\xE8ne",disable_scene:"D\xE9sactiver la sc\xE8ne",shadowed:"Ne se d\xE9clenche jamais \u2014 masqu\xE9e par une sc\xE8ne pr\xE9c\xE9dente.",problem_missing:"Manquante ou d\xE9sactiv\xE9e dans Home Assistant :",problem_overlap:"Contr\xF4l\xE9e par plusieurs groupes :",problem_config:"Probl\xE8mes de configuration :",problems_count:"{n} sc\xE8ne(s) pr\xE9sentent des probl\xE8mes",badge_needs_workday_sensor:"n\xE9cessite un capteur de jour ouvr\xE9",badge_needs_workday_calendar:"n\xE9cessite un calendrier de jours ouvr\xE9s",badge_needs_weather_entity:"n\xE9cessite une entit\xE9 m\xE9t\xE9o",badge_missing_weather_group:"groupe m\xE9t\xE9o {id} manquant",badge_missing_period:"p\xE9riode {id} manquante",badge_missing_lux_range:"plage de lux {id} manquante",badge_unexposed_action:"action {id} non expos\xE9e",edit:"Modifier",duplicate:"Dupliquer",run_actions:"Ex\xE9cuter les actions",run:"Ex\xE9cuter",auto_triggers_section:"D\xE9clencheurs automatiques",auto_triggers_none:"Aucun d\xE9clencheur automatique.",auto_triggers_opaque_note:"Une sc\xE8ne script est opaque \u2014 certaines surveillances peuvent manquer. D\xE9clarez-les dans le champ D\xE9clencheurs de la sc\xE8ne.",auto_trigger_group_time:"Heure",auto_trigger_group_sun:"Soleil",auto_trigger_group_domain:"Liste des personnes",auto_trigger_domain_membership:"{domains} ajout\xE9 ou supprim\xE9",auto_trigger_date_rollover:"Minuit local (changement de date)",auto_trigger_periodic:"re-v\xE9rification p\xE9riodique",more_actions:"Plus d'actions",scene_actions:"Actions de la sc\xE8ne",error_enter_name:"Veuillez saisir un nom.",error_start_letter:"Le nom doit commencer par une lettre.",error_name_exists:"Une entr\xE9e portant ce nom existe d\xE9j\xE0. Choisissez un autre nom.",period_modal_add_title:"Ajouter une p\xE9riode personnalis\xE9e",period_modal_edit_title:"Modifier \xAB {name} \xBB",name:"Nom",name_placeholder:"ex. D\xE9tente",lux_name_placeholder:"ex. Maussade",lux_error_need_bound:"Saisissez un min, un max, ou les deux.",lux_error_negative:"Les bornes doivent \xEAtre sup\xE9rieures ou \xE9gales \xE0 0.",lux_error_order:"Le min doit \xEAtre inf\xE9rieur au max.",lux_error_not_integer:"Les bornes doivent \xEAtre des nombres entiers.",from_label:"De",to_label:"\xC0",any_time:"N'importe quand",custom_range:"Plage personnalis\xE9e",custom_suffix:" (personnalis\xE9)",add_time_range:"+ ajouter une autre plage horaire",endpoint_time:"Heure",endpoint_sun:"Soleil",offset_placeholder:"D\xE9calage",clamp_none:"\u2014",clamp_not_before:"pas avant",clamp_not_after:"pas apr\xE8s",unit_hour:"heure",unit_hours:"heures",unit_min:"min",unit_hour_abbr:"h",unit_min_abbr:"m",no_matching_entities:"Aucune entit\xE9 correspondante dans cette zone.",field_kind:"Type",field_days_of_month:"Jours du mois",field_month:"Mois",field_day:"Jour",field_from_month:"Du mois",field_from_day:"Du jour",field_to_month:"Au mois",field_to_day:"Au jour",day_spec_error:"Utilisez les jours 1\u201331 et des plages comme 1-10, s\xE9par\xE9s par des virgules",title_override:"Remplacer",thresholds:"Seuils",add_threshold:"+ Ajouter un seuil",weather_entity:"Entit\xE9 m\xE9t\xE9o",groups:"Groupes",add_group:"+ Ajouter un groupe",sun:{elevation:"\xC9l\xE9vation",azimuth:"Azimut",any:"Indiff\xE9rent",above:"Au-dessus de",below:"En dessous de",between:"Entre",custom_range:"Plage personnalis\xE9e"},arguments:"Arguments",form:"Formulaire",script:"Script",yaml:"YAML",settings_tab_categories:"Cat\xE9gories",category_add:"+ Ajouter une cat\xE9gorie",category_name_placeholder:"Nom de la cat\xE9gorie",category_icon:"Ic\xF4ne",category_color:"Couleur",category_name_blank_error:"Les noms de cat\xE9gorie ne peuvent pas \xEAtre vides.",category_name_duplicate_error:"Deux cat\xE9gories ne peuvent pas avoir le m\xEAme nom.",category_delete_blocked_last:"Vous ne pouvez pas supprimer la derni\xE8re cat\xE9gorie.",category_delete_blocked_in_use:"Cette cat\xE9gorie contient encore des sc\xE8nes \u2014 d\xE9placez-les ou supprimez-les d'abord.",category_edit_title:"Modifier la cat\xE9gorie",category_add_title:"Ajouter une cat\xE9gorie",category_color_none:"Aucune couleur",category_save:"Enregistrer",view_traces:"Voir les traces",pause_scope:"Mettre cette port\xE9e en pause",resume_scope:"Reprendre maintenant",close:"Fermer",pick_service:"Choisir un service",retry:"R\xE9essayer",action_label_placeholder:"Libell\xE9 (facultatif)",action_no_parameters:"Cette action n'a aucun champ configurable.",actions_field_help_show:"Cochez une case pour rendre un champ modifiable par sc\xE8ne.",actions_field_help_default:"D\xE9finissez une valeur par d\xE9faut pour le pr\xE9remplir.",clear_default:"Effacer la valeur par d\xE9faut",set_default:"D\xE9finir la valeur par d\xE9faut",default_prefix:"Par d\xE9faut : ",editing:"Modification\u2026",show_in_scene_editor:"Afficher dans l'\xE9diteur de sc\xE8ne",extra_fields_prefix:"Champs suppl\xE9mentaires :",extra_fields_hint:"Ces champs ne sont pas expos\xE9s actuellement mais seront tout de m\xEAme envoy\xE9s.",service_has_no_fields:"Ce service n'a aucun champ.",service_unavailable:"Service non disponible dans cette instance HA.",action_unavailable:"Action non disponible ; configurez-la dans Param\xE8tres \u2192 Actions ou supprimez cette action.",raw_config_action:"Action",raw_config_targets:"Cibles",raw_config_params:"Param\xE8tres",occupancy_any:"L'un de",occupancy_all:"Tous parmi",occupancy_detected:"D\xE9tect\xE9",occupancy_clear:"Libre",occupancy_for:"pendant",day_pick_weekday:"Choisissez au moins un jour de la semaine.",state_sentinel:"\xC9tat",invalid_datetime:"Saisissez une date et une heure valides.",simulate_title:"Simuler",simulate_when_hint:"pilote le soleil, le moment de la journ\xE9e, le jour de la semaine et le jour ouvr\xE9",simulate_sun_resolved:"\u2192 {time}",simulate_sun_undefined:"pas de {anchor} \xE0 cette date",simulate_sun_unresolved:"Cette heure solaire ne peut pas \xEAtre r\xE9solue pour la date s\xE9lectionn\xE9e.",simulate_inputs_heading:"Entr\xE9es dont d\xE9pend cette cat\xE9gorie",simulate_button:"Simuler",reset_to_now:"R\xE9initialiser \xE0 maintenant",reset_to_live:"R\xE9initialiser au direct",true_label:"Vrai",false_label:"Faux",for_at_least:"au moins",for_less_than:"moins de",for_label:"Pendant",duration_held_hint:"Depuis combien de temps cet \xE9tat est maintenu (h:m:s)",away:"Absent",home:"\xC0 la maison",refresh:"Actualiser",new_traces_refresh:"Nouvelles traces \u2014 actualiser",clear_traces:"Effacer",download_diagnostics:"T\xE9l\xE9charger les diagnostics",no_traces_yet:"Aucune trace pour cette cat\xE9gorie pour l'instant.",yaml_expect_object:"Objet attendu",yaml_script_string:"`script` doit \xEAtre une cha\xEEne 'script.<name>'",yaml_args_object:"`args` doit \xEAtre un objet s'il est pr\xE9sent",yaml_triggers_list:"`triggers` doit \xEAtre une liste de cha\xEEnes entity_id s'il est pr\xE9sent",template_result:"R\xE9sultat",template_truthy:"true \u2014 correspond",template_falsy:"false \u2014 aucune correspondance",conditions_hint_body:"Configurez Jour ouvr\xE9 et M\xE9t\xE9o dans Conditions pour les utiliser dans les conditions de vos sc\xE8nes.",conditions_hint_body_weather:"Configurez M\xE9t\xE9o dans Conditions pour l'utiliser dans les conditions de vos sc\xE8nes.",conditions_hint_body_workday:"Configurez Jour ouvr\xE9 dans Conditions pour l'utiliser dans les conditions de vos sc\xE8nes.",conditions_hint_cta:"Configurer les conditions",conditions_hint_title:"Facultatif : configurer Jour ouvr\xE9 et M\xE9t\xE9o",conditions_hint_title_weather:"Facultatif : configurer M\xE9t\xE9o",conditions_hint_title_workday:"Facultatif : configurer Jour ouvr\xE9",dismiss:"Ignorer",fado_notice_title:"Recommand\xE9 : installer Fado Light Fader",fado_notice_body:"Fado ajoute un fondu de lumi\xE8re fluide pour la luminosit\xE9, la couleur et la temp\xE9rature de couleur \u2014 avec restauration automatique de la luminosit\xE9, autoconfiguration de l'interface et transitions natives. Fado se trouve dans le Marketplace de Home Assistant et, sur les versions plus anciennes, dans HACS.",fado_notice_cta:"Installer Fado",for_prefix:"pendant",name_duplicate:"Une sc\xE8ne portant ce nom existe d\xE9j\xE0 dans cette cat\xE9gorie.",no_exposed_actions:"Ajoutez des services dans Param\xE8tres \u2192 Actions.",people_for:"pendant",people_is_at:"Est \xE0",people_is_at_static:"est \xE0",people_is_not_at:"N'est pas \xE0",people_mode_all:"Tous parmi :",people_mode_any:"L'un de :",people_mode_anybody:"N'importe qui",people_mode_everybody:"Tout le monde",people_mode_nobody:"Personne",people_mode_none:"Aucun parmi :",people_none_tracked:"Aucune personne suivie",people_select_one:"S\xE9lectionnez au moins une personne",unavailable_select_one:"S\xE9lectionnez au moins une entit\xE9",people_where_home:"\xC0 la maison",scope_house:"Maison",history_nothing_to_undo:"Rien \xE0 annuler",history_nothing_to_redo:"Rien \xE0 r\xE9tablir",history_undo_tooltip:"Annuler : {change}",history_redo_tooltip:"R\xE9tablir : {change}",history_untitled:"Sans titre",history_action_add:"Sc\xE8ne \xAB {scene} \xBB ajout\xE9e dans {scope}",history_action_edit:"Sc\xE8ne \xAB {scene} \xBB modifi\xE9e dans {scope}",history_action_delete:"Sc\xE8ne \xAB {scene} \xBB supprim\xE9e dans {scope}",history_action_reorder:"Sc\xE8nes r\xE9organis\xE9es dans {scope}",history_action_unpin:"Sc\xE8ne \xAB {scene} \xBB d\xE9tach\xE9e dans {scope}",history_action_toggle:"Sc\xE8ne \xAB {scene} \xBB bascul\xE9e dans {scope}",history_conflict_body:"Un autre onglet a modifi\xE9 les sc\xE8nes de cette port\xE9e pendant que vous \xE9ditiez.",history_conflict_overwrite:"\xC9craser les leurs",history_conflict_load:"Charger les leurs",script_triggers:"D\xE9clencheurs",script_triggers_help:"R\xE9\xE9valuer cette sc\xE8ne lorsque ces entit\xE9s changent. Un script est opaque, donc les r\xE9f\xE9rences par mod\xE8le peuvent \xEAtre manqu\xE9es \u2014 ajoutez celles dont il d\xE9pend.",script_triggers_none:"Aucun d\xE9clencheur",simulate:"Simuler",state_add_condition:"Ajouter une clause",state_add_first:"Ajouter une clause",state_add_value:"+ Ajouter un \xE9tat",state_attribute_placeholder:"laisser vide pour comparer l'\xE9tat",state_entity:"Entit\xE9",state_err_entity:"L'entit\xE9 est requise",state_err_incomplete:"Cette condition est incompl\xE8te",state_err_numeric:"La valeur doit \xEAtre un nombre",state_err_state:"L'\xE9tat est requis",state_err_value:"La valeur est requise",state_for:"Pendant (facultatif)",state_new_condition:"(nouvelle condition)",state_not_toggle:"N\xE9gation (NON)",state_op_header:"Comparaison",state_unwrap_group:"Supprimer ces parenth\xE8ses (remonter les enfants au parent)",state_value_label:"Valeur",state_where:"O\xF9",state_wrap:"Regrouper",state_wrap_group:"Entourer ces clauses de parenth\xE8ses",show_more_info:"Afficher plus d'infos",cause_has_time:"V\xE9rification p\xE9riodique de l'heure",cause_switch:"Interrupteur allum\xE9",cause_manual:"Application manuelle",cause_startup:"D\xE9marrage",cause_reloaded:"Recharg\xE9",cause_simulated:"Simulation",cause_clock:"Moment de la journ\xE9e",cause_sun:"Position du soleil",cause_reapply:"R\xE9-ex\xE9cution",cause_duration_for:"pendant",outcome_label_acted:"appliqu\xE9",outcome_label_no_op:"bloqu\xE9",outcome_label_debounced:"inchang\xE9",outcome_label_no_match:"aucune correspondance",outcome_label_skipped:"ignor\xE9",count_action_one:"{n} action",count_action_other:"{n} actions",count_entity_one:"{n} entit\xE9",count_entity_other:"{n} entit\xE9s",count_target_one:"{n} cible",count_target_other:"{n} cibles",count_domain_target_one:"{n} cible ({domain})",count_domain_target_other:"{n} cibles ({domain})",winner_default:"La sc\xE8ne correspondante",outcome_summary_acted_all_skipped:"{winner} a correspondu \u2014 {skipped_phrase} ignor\xE9e(s) (non expos\xE9e(s)) ; rien appliqu\xE9.",outcome_summary_acted_entities:"{winner} appliqu\xE9 \u2014 {acts} sur {entities}.{tail}",outcome_summary_acted:"{winner} appliqu\xE9 \u2014 {acts}.{tail}",outcome_summary_skipped_tail:" ({skipped} ignor\xE9e(s) \u2014 non expos\xE9e(s))",outcome_summary_no_op:"{winner} a correspondu mais n'a aucune action \u2014 elle emp\xEAche les sc\xE8nes inf\xE9rieures de s'appliquer. Rien n'a chang\xE9.",outcome_summary_debounced:"{winner} a correspondu, mais elle est d\xE9j\xE0 appliqu\xE9e \u2014 rien n'a \xE9t\xE9 renvoy\xE9.",outcome_summary_no_match:"Aucune sc\xE8ne n'a correspondu \u2014 rien appliqu\xE9.",outcome_summary_skipped_switch_off:"Ignor\xE9 \u2014 l'interrupteur de pause de la port\xE9e est \xE9teint.",outcome_summary_skipped_scope_disabled:"Ignor\xE9 \u2014 la port\xE9e est d\xE9sactiv\xE9e.",outcome_summary_skipped_unavailable:"Ignor\xE9 \u2014 l'entit\xE9 d\xE9clencheuse est devenue indisponible ; les appareils restent en l'\xE9tat.",section_scene_evaluation:"\xC9valuation des sc\xE8nes",section_actions_taken:"Actions effectu\xE9es",trigger_prefix:"D\xE9clencheur : ",trace_won_prefix:"Gagnante : ",skipped_not_exposed:" \u2014 ignor\xE9e (non expos\xE9e)",trace_scene_prefix:"Sc\xE8ne n\xBA",trace_scene_disabled:"d\xE9sactiv\xE9e",trace_scene_not_reached:"non atteinte",trace_scene_matched:"\u2713 correspond",trace_scene_no_match:"\u2717 aucune correspondance",scene_live:"En direct \u2014 cette sc\xE8ne correspond actuellement et est appliqu\xE9e",scene_applied_stale:"Toujours appliqu\xE9e \u2014 les actions de cette sc\xE8ne sont en vigueur mais elle ne correspond plus",version_update:{message:"Ambience {version} a \xE9t\xE9 install\xE9 \u2014 actualisez pour mettre \xE0 jour.",reload:"Actualiser"}},blocker_summary:{block:"Bloquer",block_mid:"bloque",until:"jusqu'\xE0",while:"tant que",while_lead:"Tant que",or:"ou",and:"et",always:"toujours"},day_summary:{any:"indiff\xE9rent",any_day:"tous les jours",except:"sauf",day_prefix:"jour",last_day:"dernier jour",workday:"jour ouvr\xE9",holiday:"jour f\xE9ri\xE9",first_workday:"premier jour ouvr\xE9",last_workday:"dernier jour ouvr\xE9",date:"{day} {month}"},people_summary:{home:"la maison",is_at:"est \xE0",is_not_at:"n'est pas \xE0",everyone_at:"est \xE0",everyone_not_at:"est hors de",all_of_at:"sont \xE0",all_of_not_at:"sont hors de"},occupancy_summary:{clear:"libre",clear_all:"libres",detected:"d\xE9tect\xE9",detected_all:"d\xE9tect\xE9s"},unavailable_summary:{unavailable:"indisponible"},condition_summary:{is:"est",are:"sont",is_not:"n'est pas",are_not:"ne sont pas",any_of:"L'un de",all_of:"Tous parmi"},compass:{N:"N",NE:"NE",E:"E",SE:"SE",S:"S",SW:"SO",W:"O",NW:"NO"},month:{1:"Janvier",2:"F\xE9vrier",3:"Mars",4:"Avril",5:"Mai",6:"Juin",7:"Juillet",8:"Ao\xFBt",9:"Septembre",10:"Octobre",11:"Novembre",12:"D\xE9cembre"},weather_condition:{"clear-night":"D\xE9gag\xE9 (nuit)",cloudy:"Nuageux",fog:"Brouillard",hail:"Gr\xEAle",lightning:"Orage","lightning-rainy":"Orage pluvieux",partlycloudy:"Partiellement nuageux",pouring:"Pluie battante",rainy:"Pluvieux",snowy:"Neigeux","snowy-rainy":"Neige et pluie",sunny:"Ensoleill\xE9",windy:"Venteux","windy-variant":"Venteux (variante)",exceptional:"Exceptionnel"},weather_attr:{temperature:"Temp\xE9rature",apparent_temperature:"Temp\xE9rature ressentie",humidity:"Humidit\xE9",wind_speed:"Vitesse du vent",pressure:"Pression"},state_op:{is:"est",is_not:"n'est pas",is_negated:"n'est PAS",">":">",">=":"\u2265","<":"<","<=":"\u2264",and:"ET",or:"OU",and_not:"ET NON",or_not:"OU NON",not:"NON"},trace_reason:{day_workday_sensor_unconfigured:"capteur de jour ouvr\xE9 non configur\xE9",day_workday_calendar_unconfigured:"calendrier des jours ouvr\xE9s non configur\xE9",lux_range_missing:"la plage de lux {range} n'existe plus",lux_sensor_not_numeric:"{name} ({value}) ne rapporte pas un nombre",period_missing:"la p\xE9riode de la journ\xE9e {period} n'existe plus",sun_not_configured:"l'int\xE9gration sun n'est pas configur\xE9e",sun_anchor_undefined:"{anchor} n'est pas d\xE9fini aujourd'hui \xE0 cet emplacement",weather_entity_unconfigured:"entit\xE9 m\xE9t\xE9o non configur\xE9e",weather_group_missing:"le groupe m\xE9t\xE9o {group} n'existe plus"},trace_detail:{not_found:"introuvable",unavailable:"indisponible",all_of:"tous parmi :",any_of:"l'un parmi :",negate:"non",any_sensor:"n'importe quel capteur (sans contrainte)",for_hold:"pendant {rel}{dur}",held:"maintenu {dur}",not_held:"non maintenu",no_people_tracked:"aucune personne suivie",summary_home:"{n} sur {total} \xE0 la maison ({names})",summary_home_zero:"0 sur {total} \xE0 la maison",want:"exige",quant_anyone:"quiconque",quant_everyone:"tout le monde",quant_nobody:"personne",where_home:"\xE0 la maison",where_not_home:"hors de la maison",where_in:"dans {zone}",where_not_in:"hors de {zone}",loc_home:"\xE0 la maison",loc_away:"absent",loc_in:"dans {zone}",loc_not_in:"hors de {zone}",no_occupancy_sensors:"aucun capteur de pr\xE9sence",summary_active:"{n} sur {total} actifs ({names})",summary_active_zero:"0 sur {total} actifs",no_lux_sensors:"aucun capteur de lux",no_lux_readings:"aucune mesure de lux",unknown_range:"plage de lux inconnue : {range}",want_band:"exige {band}",is:"est {values}",is_not:"n'est pas {values}",no_entities:"aucune entit\xE9",unavailable_any:"au moins une indisponible",summary_unavailable:"{n} sur {total} indisponibles ({names})",summary_unavailable_zero:"0 sur {total} indisponibles",sun_prefix:"Soleil",sun_elevation:"{deg}\xB0 d'\xE9l\xE9vation",sun_azimuth:"{deg}\xB0 d'azimut ({sector})"}},de:{time_of_day_period:{dawn:"Morgend\xE4mmerung",morning:"Morgen",afternoon:"Nachmittag",evening:"Abend",nighttime:"Nacht",daytime:"Tag"},weekday:{mon:"Mo",tue:"Di",wed:"Mi",thu:"Do",fri:"Fr",sat:"Sa",sun:"So"},day_item:{weekday:"Wochentag",day_of_month:"Tag im Monat",date:"Datum (j\xE4hrlich)",date_range:"Datumsbereich (j\xE4hrlich)",last_day:"Letzter Tag des Monats",workday:"Arbeitstag",holiday:"Feiertag",first_workday:"Erster Arbeitstag des Monats",last_workday:"Letzter Arbeitstag des Monats"},lux_range:{dark:"Dunkel",dim:"Gedimmt",normal:"Normal",bright:"Hell",very_bright:"Sehr hell"},category_color:{red:"Rot",pink:"Pink",purple:"Lila","deep-purple":"Dunkellila",indigo:"Indigo",blue:"Blau","light-blue":"Hellblau",cyan:"Cyan",teal:"Blaugr\xFCn",green:"Gr\xFCn","light-green":"Hellgr\xFCn",lime:"Limette",yellow:"Gelb",amber:"Bernstein",orange:"Orange","deep-orange":"Dunkelorange",brown:"Braun",grey:"Grau","blue-grey":"Blaugrau"},condition:{time_of_day:"Tageszeit",state:"Entit\xE4tszustand",script:"Skript",sun:"Sonne",template:"Template",lux:"Lux",unavailable:"Nicht verf\xFCgbar"},action:{},anchor:{dawn:"Morgend\xE4mmerung",sunrise:"Sonnenaufgang",noon:"Mittag",sunset:"Sonnenuntergang",dusk:"Abendd\xE4mmerung",midnight:"Mitternacht"},ui:{language_request:{message:"Die Sprache deines Home Assistant ist {language}, aber {product} ist darin noch nicht \xFCbersetzt.",action:"\xDCbersetzung anfragen \u2192",dismiss:"Ausblenden"},panel_title:"Ambience",card_load_failed:"Die Ambience-Karte konnte nicht geladen werden \u2014 pr\xFCfe die Verbindung und lade die Seite neu.",tab_settings:"Einstellungen",settings_tab_ambience:"Erweitert",settings_tab_conditions:"Bedingungen",settings_tab_actions:"Aktionen",settings_ambience_pause_card:"Pausenschalter pro Geltungsbereich",help_pause_switch:"Ambience erstellt f\xFCr jeden aktivierten Bereich, jede Etage und das Haus einen Schalter. Wird der Schalter eines Geltungsbereichs ausgeschaltet, pausiert Ambience f\xFCr diesen Geltungsbereich.",settings_tab_import:"KI",import_title:"Szenen mit KI erstellen & korrigieren",import_beta:"Beta",import_mcp_title:"Live mit dem MCP-Server erstellen",import_mcp_desc:"Installiere den MCP-Server f\xFCr das schnellste Erstellen und Bearbeiten mit Claude Code oder Claude Desktop.",import_mcp_link:"MCP-Server einrichten",import_mcp_recommended:"Empfohlen",import_paste_title:"Alternativ herunterladen und in eine beliebige KI einf\xFCgen",import_help_link:"Installations- & Nutzungsanleitung",import_step1:"Skill oder Plugin einmal installieren",import_step1_desc:"F\xFCge das Ambience-KI-Paket deiner KI hinzu, damit sie Ambience kennenlernt.",import_step2:"KI-Paket herunterladen",import_step2_desc:"Das Paket enth\xE4lt einen Schnappschuss deiner Bereiche, Entit\xE4ten und freigegebenen Aktionen (Standortdaten entfernt), auf dessen Basis die KI arbeitet. Lade es zusammen mit deiner Anfrage bei der KI hoch.",import_step3:"Ergebnis hochladen",import_step3_desc:"Lade die YAML- oder JSON-Datei hoch, die die KI dir gibt. Vor jeder \xC4nderung wird dir eine Vorschau angezeigt, und du kannst \xC4nderungen jederzeit mit \u201ER\xFCckg\xE4ngig\u201C zur\xFCcknehmen.",import_download_bundle:"KI-Paket herunterladen",import_target:"Ziel",import_new_category:"Neue Kategorie zum Anlegen",import_unknown_categories:"Unbekannte Kategorien (zuerst anlegen)",import_adds:"Hinzuf\xFCgen",import_updates:"Aktualisieren",import_removes:"Entfernen",import_confirm:"Importieren",import_done:"Erfolgreich importiert.",import_feedback_title:"Kannst du es besser als die KI?",import_feedback_body:"Wenn die KI dir schlechte Ratschl\xE4ge gibt, teile ihren Vorschlag, deine korrigierte Version und eine kurze Notiz, was falsch war \u2014 damit verbessern wir das Kochbuch, aus dem die KI lernt.",import_feedback_link:"Auf GitHub melden",settings_ambience_field_name:"Name des Schalters",settings_ambience_field_pause:"Pausieren f\xFCr",settings_reapply_enable_label:"Alle Szenen nach Inaktivit\xE4t erneut ausf\xFChren",settings_reapply_interval_label:"Erneut ausf\xFChren nach",apply_on_every_match:"Bei jedem Treffer anwenden",help_apply_on_every_match:"Wenn aktiviert, wendet Ambience die Aktionen dieser Szene jedes Mal erneut an, wenn sie in ihrem Geltungsbereich bzw. ihrer Kategorie gewinnt \u2014 nicht nur, wenn sie zum ersten Mal aktiv wird.",unit_minutes:"Minuten",help:"Hilfe",open_documentation:"Dokumentation \xF6ffnen",read_documentation:"Mehr erfahren",help_switch_name:"Der Name der Pausenschalter-Entit\xE4ten pro Geltungsbereich.",help_pause_for:"Wenn der Schalter eines Geltungsbereichs ausgeschaltet wird, wird er nach so vielen Minuten automatisch wieder aktiviert. 0 = bleibt pausiert, bis er wieder eingeschaltet wird.",help_reapply_toggle:"F\xFChrt die Szenen eines Geltungsbereichs bzw. einer Kategorie nach Inaktivit\xE4t erneut aus und wendet die gewinnende Szene erneut an, falls zuvor eine Aktion fehlgeschlagen ist, etwa wenn ein Licht nicht ausging.",help_reapply_after:"Szenen erneut ausf\xFChren, die seit so vielen Minuten nicht aktualisiert wurden.",settings_expose_group:"F\xFCr Sprachassistenten freigeben",settings_expose_assist:"Assist",settings_expose_google:"Google Assistant",settings_expose_alexa:"Alexa",help_expose:"Gibt die Pausenschalter pro Geltungsbereich f\xFCr die ausgew\xE4hlten Sprachassistenten frei, damit du Ambience per Sprache pausieren und fortsetzen kannst. Google Assistant und Alexa erfordern Home Assistant Cloud oder eine manuelle Einrichtung.",help_actions_tab:"Aktionen sind die Dienstaufrufe, die eine Szene ausf\xFChrt. Lege sie hier an, damit Szenen sie wiederverwenden k\xF6nnen.",help_show_in_scene_editor:"Zeigt dieses Feld im Szenen-Editor, damit jede Szene es setzen kann. Ausgeschaltet lassen, um stattdessen einen festen Standardwert zu senden.",help_set_default:"Ein Wert, der beim Ausf\xFChren der Aktion automatisch gesendet wird. Szenen k\xF6nnen ihn \xFCberschreiben, wenn das Feld auch im Editor angezeigt wird.",help_conditions_tab:"Bedingungen sind die Eingaben, auf die Szenen reagieren (Tageszeit, Anwesenheit, Wetter \u2026). Eine Szene gewinnt, wenn alle ihre Bedingungen erf\xFCllt sind.",help_categories_tab:"Kategorien erm\xF6glichen, dass ein Geltungsbereich mehrere unabh\xE4ngige Gewinner gleichzeitig hat \u2014 pro Kategorie gewinnt eine Szene.",no_areas:"In Home Assistant wurden keine Bereiche gefunden.",not_configured:"nicht konfiguriert",scene_singular:"Szene",scene_plural:"Szenen",all_categories:"Alle Kategorien",add_category:"Kategorie hinzuf\xFCgen\u2026",loading:"L\xE4dt\u2026",any_placeholder:"(beliebig)",include:"Einschlie\xDFen",exclude:"Ausschlie\xDFen",empty_all_days:"(leer \u2192 alle Tage)",add_include_item:"+ Einschluss hinzuf\xFCgen",add_exclude_item:"+ Ausschluss hinzuf\xFCgen",from:"von",to:"bis",remove:"Entfernen",day_of_month_placeholder:"z. B. 1-10, 15",workday_sensor:"Arbeitstag-Sensor",workday_calendar:"Arbeitstag-Kalender",periods_heading:"Zeitr\xE4ume",badge_builtin:"integriert",badge_custom:"benutzerdefiniert",add_custom_period:"+ Benutzerdefinierten Zeitraum hinzuf\xFCgen",lux_heading:"Lux-Bereiche",add_custom_lux_range:"+ Benutzerdefinierten Lux-Bereich hinzuf\xFCgen",lux_modal_add_title:"Benutzerdefinierten Lux-Bereich hinzuf\xFCgen",lux_modal_edit_title:"\u201E{name}\u201C bearbeiten",lux_min_label:"Min (lx)",lux_max_label:"Max (lx)",lux_min_placeholder:"0",lux_max_placeholder:"\u221E",occupancy_is:"ist",occupancy_is_not:"ist nicht",lux_any:"Mindestens eines von",lux_all:"Alle von",lux_is:"ist",lux_is_not:"ist nicht",title_edit:"Bearbeiten",title_delete:"L\xF6schen",new_scene:"Neue Szene",new_scene_default:"Neue Szene",name_optional:"Name (optional)",category:"Kategorie",scope:"Geltungsbereich",when_heading:"Wann",actions_heading:"Aktionen",target:"Ziel",remove_action:"Aktion entfernen",add_action:"+ Aktion hinzuf\xFCgen\u2026",remove_condition:"Bedingung entfernen",add_condition:"+ Bedingung hinzuf\xFCgen\u2026",add_description:"+ Beschreibung hinzuf\xFCgen",description:"Beschreibung",add_action_button:"Aktion hinzuf\xFCgen",cancel:"Abbrechen",save:"Speichern",save_scene:"Szene speichern",at_least_one_target:"Mindestens ein Ziel ist erforderlich.",condition_error:"Behebe den Fehler in dieser Bedingung, bevor du fortf\xE4hrst",no_scenes_yet:"Noch keine Szenen.",add_scene:"+ Szene hinzuf\xFCgen",summary_any:"beliebig",summary_any_paren:"(beliebig)",summary_always:"Immer",no_targets:"(keine Ziele)",action_singular:"Aktion",action_plural:"Aktionen",scene_n:"Szene {n}",drag_to_reorder:"Zum Sortieren ziehen",unpin:"L\xF6sen (zur\xFCck zur automatischen Reihenfolge)",enable_scene:"Szene aktivieren",disable_scene:"Szene deaktivieren",shadowed:"Wird nie ausgel\xF6st \u2014 von einer fr\xFCheren Szene verdeckt.",problem_missing:"Fehlt oder ist in Home Assistant deaktiviert:",problem_overlap:"Von mehreren Gruppen gesteuert:",problem_config:"Konfigurationsprobleme:",problems_count:"{n} Szene(n) mit Problemen",badge_needs_workday_sensor:"ben\xF6tigt einen Arbeitstag-Sensor",badge_needs_workday_calendar:"ben\xF6tigt einen Arbeitstag-Kalender",badge_needs_weather_entity:"ben\xF6tigt eine Wetter-Entit\xE4t",badge_missing_weather_group:"Wettergruppe {id} fehlt",badge_missing_period:"Zeitraum {id} fehlt",badge_missing_lux_range:"Lux-Bereich {id} fehlt",badge_unexposed_action:"Aktion {id} nicht freigegeben",edit:"Bearbeiten",duplicate:"Duplizieren",run_actions:"Aktionen ausf\xFChren",run:"Ausf\xFChren",auto_triggers_section:"Automatische Ausl\xF6ser",auto_triggers_none:"Keine automatischen Ausl\xF6ser.",auto_triggers_opaque_note:"Eine Skript-Szene ist undurchsichtig \u2014 manche Beobachtungen fehlen eventuell. Deklariere sie im Feld \u201EAusl\xF6ser\u201C der Szene.",auto_trigger_group_time:"Zeit",auto_trigger_group_sun:"Sonne",auto_trigger_group_domain:"Personenliste",auto_trigger_domain_membership:"{domains} hinzugef\xFCgt oder entfernt",auto_trigger_date_rollover:"Lokale Mitternacht (Datumswechsel)",auto_trigger_periodic:"regelm\xE4\xDFige Pr\xFCfung",more_actions:"Weitere Aktionen",scene_actions:"Szenenaktionen",error_enter_name:"Bitte gib einen Namen ein.",error_start_letter:"Der Name muss mit einem Buchstaben beginnen.",error_name_exists:"Es gibt bereits einen Eintrag mit diesem Namen. W\xE4hle einen anderen Namen.",period_modal_add_title:"Benutzerdefinierten Zeitraum hinzuf\xFCgen",period_modal_edit_title:"\u201E{name}\u201C bearbeiten",name:"Name",name_placeholder:"z. B. Feierabend",lux_name_placeholder:"z. B. Tr\xFCb",lux_error_need_bound:"Gib ein Minimum, ein Maximum oder beides ein.",lux_error_negative:"Grenzwerte m\xFCssen 0 oder gr\xF6\xDFer sein.",lux_error_order:"Das Minimum muss kleiner als das Maximum sein.",lux_error_not_integer:"Grenzwerte m\xFCssen ganze Zahlen sein.",from_label:"Von",to_label:"Bis",any_time:"Jederzeit",custom_range:"Benutzerdefinierter Bereich",custom_suffix:" (benutzerdefiniert)",add_time_range:"+ weiteren Zeitbereich hinzuf\xFCgen",endpoint_time:"Uhrzeit",endpoint_sun:"Sonne",offset_placeholder:"Versatz",clamp_none:"\u2014",clamp_not_before:"nicht vor",clamp_not_after:"nicht nach",unit_hour:"Stunde",unit_hours:"Stunden",unit_min:"Min",unit_hour_abbr:"h",unit_min_abbr:"m",no_matching_entities:"In diesem Bereich gibt es keine passenden Entit\xE4ten.",field_kind:"Art",field_days_of_month:"Tage des Monats",field_month:"Monat",field_day:"Tag",field_from_month:"Von Monat",field_from_day:"Von Tag",field_to_month:"Bis Monat",field_to_day:"Bis Tag",day_spec_error:"Verwende Tage von 1 bis 31 und Bereiche wie 1-10, durch Kommas getrennt",title_override:"\xDCberschreiben",thresholds:"Schwellenwerte",add_threshold:"+ Schwellenwert hinzuf\xFCgen",weather_entity:"Wetter-Entit\xE4t",groups:"Gruppen",add_group:"+ Gruppe hinzuf\xFCgen",sun:{elevation:"H\xF6he",azimuth:"Azimut",any:"Beliebig",above:"\xDCber",below:"Unter",between:"Zwischen",custom_range:"Benutzerdefiniert"},arguments:"Argumente",form:"Formular",script:"Skript",yaml:"YAML",settings_tab_categories:"Kategorien",category_add:"+ Kategorie hinzuf\xFCgen",category_name_placeholder:"Kategoriename",category_icon:"Symbol",category_color:"Farbe",category_name_blank_error:"Kategorienamen d\xFCrfen nicht leer sein.",category_name_duplicate_error:"Zwei Kategorien d\xFCrfen nicht denselben Namen haben.",category_delete_blocked_last:"Die letzte Kategorie kann nicht gel\xF6scht werden.",category_delete_blocked_in_use:"In dieser Kategorie gibt es noch Szenen \u2014 verschiebe oder l\xF6sche sie zuerst.",category_edit_title:"Kategorie bearbeiten",category_add_title:"Kategorie hinzuf\xFCgen",category_color_none:"Keine Farbe",category_save:"Speichern",view_traces:"Traces anzeigen",pause_scope:"Diesen Geltungsbereich pausieren",resume_scope:"Jetzt fortsetzen",close:"Schlie\xDFen",pick_service:"Dienst ausw\xE4hlen",retry:"Erneut versuchen",action_label_placeholder:"Bezeichnung (optional)",action_no_parameters:"Diese Aktion hat keine konfigurierbaren Felder.",actions_field_help_show:"Aktiviere das Kontrollk\xE4stchen, damit das Feld pro Szene bearbeitbar ist.",actions_field_help_default:"Lege einen Standardwert fest, um das Feld vorzubef\xFCllen.",clear_default:"Standardwert l\xF6schen",set_default:"Standardwert festlegen",default_prefix:"Standard: ",editing:"Wird bearbeitet\u2026",show_in_scene_editor:"Im Szenen-Editor anzeigen",extra_fields_prefix:"Zus\xE4tzliche Felder:",extra_fields_hint:"Diese Felder sind derzeit nicht freigegeben, werden aber trotzdem gesendet.",service_has_no_fields:"Dieser Dienst hat keine Felder.",service_unavailable:"Dienst ist in dieser Home-Assistant-Instanz nicht verf\xFCgbar.",action_unavailable:"Aktion nicht mehr verf\xFCgbar; konfiguriere sie unter Einstellungen \u2192 Aktionen oder entferne diese Aktion.",raw_config_action:"Aktion",raw_config_targets:"Ziele",raw_config_params:"Parameter",occupancy_any:"Mindestens eines von",occupancy_all:"Alle von",occupancy_detected:"Erkannt",occupancy_clear:"Frei",occupancy_for:"seit",day_pick_weekday:"W\xE4hle mindestens einen Wochentag.",state_sentinel:"Zustand",invalid_datetime:"Gib ein g\xFCltiges Datum und eine g\xFCltige Uhrzeit ein.",simulate_title:"Simulieren",simulate_when_hint:"steuert Sonne, Tageszeit, Wochentag & Arbeitstag",simulate_sun_resolved:"\u2192 {time}",simulate_sun_undefined:"{anchor} an diesem Datum nicht verf\xFCgbar",simulate_sun_unresolved:"Diese Sonnenzeit kann f\xFCr das gew\xE4hlte Datum nicht ermittelt werden.",simulate_inputs_heading:"Eingaben, von denen diese Kategorie abh\xE4ngt",simulate_button:"Simulieren",reset_to_now:"Auf jetzt zur\xFCcksetzen",reset_to_live:"Auf Live zur\xFCcksetzen",true_label:"Wahr",false_label:"Falsch",for_at_least:"mindestens",for_less_than:"weniger als",for_label:"Seit",duration_held_hint:"Wie lange dieser Zustand schon anh\xE4lt (h:m:s)",away:"Abwesend",home:"Zu Hause",refresh:"Aktualisieren",new_traces_refresh:"Neue Traces \u2014 aktualisieren",clear_traces:"Leeren",download_diagnostics:"Diagnose herunterladen",no_traces_yet:"F\xFCr diese Kategorie gibt es noch keine Traces.",yaml_expect_object:"Ein Objekt wurde erwartet",yaml_script_string:"`script` muss eine Zeichenkette 'script.<name>' sein",yaml_args_object:"`args` muss ein Objekt sein, falls vorhanden",yaml_triggers_list:"`triggers` muss eine Liste von entity_id-Zeichenketten sein, falls vorhanden",template_result:"Ergebnis",template_truthy:"wahr \u2014 trifft zu",template_falsy:"falsch \u2014 trifft nicht zu",conditions_hint_body:"Richte Arbeitstag und Wetter unter Bedingungen ein, um sie in den Szenenbedingungen zu verwenden.",conditions_hint_body_weather:"Richte Wetter unter Bedingungen ein, um es in den Szenenbedingungen zu verwenden.",conditions_hint_body_workday:"Richte Arbeitstag unter Bedingungen ein, um ihn in den Szenenbedingungen zu verwenden.",conditions_hint_cta:"Bedingungen einrichten",conditions_hint_title:"Optional: Arbeitstag & Wetter einrichten",conditions_hint_title_weather:"Optional: Wetter einrichten",conditions_hint_title_workday:"Optional: Arbeitstag einrichten",dismiss:"Ausblenden",fado_notice_title:"Empfohlen: Fado Light Fader installieren",fado_notice_body:"Fado erg\xE4nzt sanftes Dimmen f\xFCr Helligkeit, Farbe und Farbtemperatur \u2014 mit automatischer Helligkeitswiederherstellung, automatischer UI-Konfiguration und nativen \xDCberg\xE4ngen. Es ist im Home Assistant Marketplace verf\xFCgbar, in \xE4lteren Versionen in HACS.",fado_notice_cta:"Fado installieren",for_prefix:"seit",name_duplicate:"In dieser Kategorie gibt es bereits eine Szene mit diesem Namen.",no_exposed_actions:"F\xFCge Dienste unter Einstellungen \u2192 Aktionen hinzu.",people_for:"seit",people_is_at:"Ist:",people_is_at_static:"ist:",people_is_not_at:"Ist nicht:",people_mode_all:"Alle von:",people_mode_any:"Mindestens eine von:",people_mode_anybody:"Irgendjemand",people_mode_everybody:"Alle",people_mode_nobody:"Niemand",people_mode_none:"Keine von:",people_none_tracked:"Keine Personen erfasst",people_select_one:"W\xE4hle mindestens eine Person",unavailable_select_one:"W\xE4hle mindestens eine Entit\xE4t",people_where_home:"Zu Hause",scope_house:"Haus",history_nothing_to_undo:"Nichts zum R\xFCckg\xE4ngigmachen",history_nothing_to_redo:"Nichts zum Wiederholen",history_undo_tooltip:"R\xFCckg\xE4ngig: {change}",history_redo_tooltip:"Wiederholen: {change}",history_untitled:"Ohne Titel",history_action_add:"Szene \u201E{scene}\u201C in {scope} hinzugef\xFCgt",history_action_edit:"Szene \u201E{scene}\u201C in {scope} bearbeitet",history_action_delete:"Szene \u201E{scene}\u201C in {scope} gel\xF6scht",history_action_reorder:"Szenen in {scope} neu sortiert",history_action_unpin:"Szene \u201E{scene}\u201C in {scope} gel\xF6st",history_action_toggle:"Szene \u201E{scene}\u201C in {scope} umgeschaltet",history_conflict_body:"Ein anderer Tab hat die Szenen in diesem Geltungsbereich ge\xE4ndert, w\xE4hrend du bearbeitet hast.",history_conflict_overwrite:"Andere Version \xFCberschreiben",history_conflict_load:"Andere Version laden",script_triggers:"Ausl\xF6ser",script_triggers_help:"Diese Szene neu auswerten, wenn sich diese Entit\xE4ten \xE4ndern. Ein Skript ist undurchsichtig, daher k\xF6nnen Template-Verweise \xFCbersehen werden \u2014 f\xFCge alle hinzu, von denen es abh\xE4ngt.",script_triggers_none:"Keine Ausl\xF6ser",simulate:"Simulieren",state_add_condition:"Klausel hinzuf\xFCgen",state_add_first:"Klausel hinzuf\xFCgen",state_add_value:"+ Zustand hinzuf\xFCgen",state_attribute_placeholder:"leer lassen, um den Zustand zu vergleichen",state_entity:"Entit\xE4t",state_err_entity:"Entit\xE4t ist erforderlich",state_err_incomplete:"Diese Bedingung ist unvollst\xE4ndig",state_err_numeric:"Der Wert muss eine Zahl sein",state_err_state:"Zustand ist erforderlich",state_err_value:"Wert ist erforderlich",state_for:"Seit (optional)",state_new_condition:"(neue Bedingung)",state_not_toggle:"Negieren (NICHT)",state_op_header:"Vergleich",state_unwrap_group:"Diese Klammern entfernen (Kinder eine Ebene nach oben verschieben)",state_value_label:"Wert",state_where:"Wo",state_wrap:"In Gruppe fassen",state_wrap_group:"Diese Klauseln in Klammern setzen",show_more_info:"Mehr Infos anzeigen",cause_has_time:"Periodische Zeitpr\xFCfung",cause_switch:"Schalter eingeschaltet",cause_manual:"Manuell angewendet",cause_startup:"Start",cause_reloaded:"Neu geladen",cause_simulated:"Simulation",cause_clock:"Tageszeit",cause_sun:"Sonnenstand",cause_reapply:"Erneut ausgef\xFChrt",cause_duration_for:"seit",outcome_label_acted:"angewendet",outcome_label_no_op:"blockiert",outcome_label_debounced:"unver\xE4ndert",outcome_label_no_match:"kein Treffer",outcome_label_skipped:"\xFCbersprungen",count_action_one:"{n} Aktion",count_action_other:"{n} Aktionen",count_entity_one:"{n} Entit\xE4t",count_entity_other:"{n} Entit\xE4ten",count_target_one:"{n} Ziel",count_target_other:"{n} Ziele",count_domain_target_one:"{n} Ziel ({domain})",count_domain_target_other:"{n} Ziele ({domain})",winner_default:"Die passende Szene",outcome_summary_acted_all_skipped:"{winner} traf zu \u2014 {skipped_phrase} \xFCbersprungen (nicht freigegeben); nichts angewendet.",outcome_summary_acted_entities:"{winner} angewendet \u2014 {acts} auf {entities}.{tail}",outcome_summary_acted:"{winner} angewendet \u2014 {acts}.{tail}",outcome_summary_skipped_tail:" ({skipped} \xFCbersprungen \u2014 nicht freigegeben)",outcome_summary_no_op:"{winner} traf zu, hat aber keine Aktionen und blockiert damit niedrigere Szenen. Nichts ge\xE4ndert.",outcome_summary_debounced:"{winner} traf zu, ist aber bereits angewendet \u2014 nichts wurde erneut gesendet.",outcome_summary_no_match:"Keine Szene traf zu \u2014 nichts angewendet.",outcome_summary_skipped_switch_off:"\xDCbersprungen \u2014 der Pausenschalter des Geltungsbereichs ist aus.",outcome_summary_skipped_scope_disabled:"\xDCbersprungen \u2014 der Geltungsbereich ist deaktiviert.",outcome_summary_skipped_unavailable:"\xDCbersprungen \u2014 die ausl\xF6sende Entit\xE4t ist nicht verf\xFCgbar; Ger\xE4te bleiben, wie sie sind.",section_scene_evaluation:"Szenenauswertung",section_actions_taken:"Ausgef\xFChrte Aktionen",trigger_prefix:"Ausl\xF6ser: ",trace_won_prefix:"Gewonnen: ",skipped_not_exposed:" \u2014 \xFCbersprungen (nicht freigegeben)",trace_scene_prefix:"Szene #",trace_scene_disabled:"deaktiviert",trace_scene_not_reached:"nicht erreicht",trace_scene_matched:"\u2713 trifft zu",trace_scene_no_match:"\u2717 trifft nicht zu",scene_live:"Jetzt aktiv \u2014 diese Szene trifft zu und wird angewendet",scene_applied_stale:"Noch angewendet \u2014 die Aktionen dieser Szene sind wirksam, sie trifft aber nicht mehr zu",version_update:{message:"Ambience {version} wurde installiert \u2014 lade neu, um zu aktualisieren.",reload:"Neu laden"}},blocker_summary:{block:"Blockiert",block_mid:"blockiert",until:"bis",while:"w\xE4hrend",while_lead:"W\xE4hrend",or:"oder",and:"und",always:"immer"},day_summary:{any:"beliebig",any_day:"beliebiger Tag",except:"au\xDFer",day_prefix:"Tag",last_day:"letzter Tag",workday:"Arbeitstag",holiday:"Feiertag",first_workday:"erster Arbeitstag",last_workday:"letzter Arbeitstag",date:"{day}. {month}"},people_summary:{home:"zu Hause",is_at:"ist:",is_not_at:"ist nicht:",everyone_at:"sind:",everyone_not_at:"sind nicht:",all_of_at:"sind:",all_of_not_at:"sind nicht:"},occupancy_summary:{clear:"frei",clear_all:"frei",detected:"erkannt",detected_all:"erkannt"},unavailable_summary:{unavailable:"nicht verf\xFCgbar"},condition_summary:{is:"ist",are:"sind",is_not:"ist nicht",are_not:"sind nicht",any_of:"Mindestens eines von",all_of:"Alle von"},compass:{N:"N",NE:"NO",E:"O",SE:"SO",S:"S",SW:"SW",W:"W",NW:"NW"},month:{1:"Januar",2:"Februar",3:"M\xE4rz",4:"April",5:"Mai",6:"Juni",7:"Juli",8:"August",9:"September",10:"Oktober",11:"November",12:"Dezember"},weather_condition:{"clear-night":"Klar (Nacht)",cloudy:"Bew\xF6lkt",fog:"Nebel",hail:"Hagel",lightning:"Gewitter","lightning-rainy":"Gewitter mit Regen",partlycloudy:"Teilweise bew\xF6lkt",pouring:"Starkregen",rainy:"Regen",snowy:"Schnee","snowy-rainy":"Schneeregen",sunny:"Sonnig",windy:"Windig","windy-variant":"Windig (Variante)",exceptional:"Au\xDFergew\xF6hnlich"},weather_attr:{temperature:"Temperatur",apparent_temperature:"Gef\xFChlte Temperatur",humidity:"Luftfeuchtigkeit",wind_speed:"Windgeschwindigkeit",pressure:"Luftdruck"},state_op:{is:"ist",is_not:"ist nicht",is_negated:"ist NICHT",">":">",">=":"\u2265","<":"<","<=":"\u2264",and:"UND",or:"ODER",and_not:"UND NICHT",or_not:"ODER NICHT",not:"NICHT"},trace_reason:{day_workday_sensor_unconfigured:"Arbeitstag-Sensor nicht konfiguriert",day_workday_calendar_unconfigured:"Arbeitstag-Kalender nicht konfiguriert",lux_range_missing:"Lux-Bereich {range} existiert nicht mehr",lux_sensor_not_numeric:"{name} ({value}) liefert keine Zahl",period_missing:"Tageszeit-Zeitraum {period} existiert nicht mehr",sun_not_configured:"die Integration Sonne ist nicht eingerichtet",sun_anchor_undefined:"{anchor} ist an diesem Standort heute nicht definiert",weather_entity_unconfigured:"Wetter-Entit\xE4t nicht konfiguriert",weather_group_missing:"Wettergruppe {group} existiert nicht mehr"},trace_detail:{not_found:"nicht gefunden",unavailable:"nicht verf\xFCgbar",all_of:"alle von:",any_of:"mindestens eine von:",negate:"nicht",any_sensor:"beliebiger Sensor (keine Einschr\xE4nkung)",for_hold:"seit {rel}{dur}",held:"{dur} gehalten",not_held:"nicht gehalten",no_people_tracked:"keine Personen erfasst",summary_home:"{n} von {total} zu Hause ({names})",summary_home_zero:"0 von {total} zu Hause",want:"erwartet",quant_anyone:"irgendjemand",quant_everyone:"alle",quant_nobody:"niemand",where_home:"zu Hause",where_not_home:"nicht zu Hause",where_in:"in {zone}",where_not_in:"nicht in {zone}",loc_home:"zu Hause",loc_away:"abwesend",loc_in:"in {zone}",loc_not_in:"nicht in {zone}",no_occupancy_sensors:"keine Anwesenheitssensoren",summary_active:"{n} von {total} aktiv ({names})",summary_active_zero:"0 von {total} aktiv",no_lux_sensors:"keine Lux-Sensoren",no_lux_readings:"keine Lux-Messwerte",unknown_range:"unbekannter Lux-Bereich: {range}",want_band:"erwartet {band}",is:"ist {values}",is_not:"ist nicht {values}",no_entities:"keine Entit\xE4ten",unavailable_any:"mindestens eine nicht verf\xFCgbar",summary_unavailable:"{n} von {total} nicht verf\xFCgbar ({names})",summary_unavailable_zero:"0 von {total} nicht verf\xFCgbar",sun_prefix:"Sonne",sun_elevation:"{deg}\xB0 H\xF6he",sun_azimuth:"{deg}\xB0 Azimut ({sector})"}}};function Ld(r){return r.toLowerCase().split(/[-_]/)[0]}function uo(r){let n=r.replace(/_/g,"-");return{code:n,base:Ld(n)}}function Td(r){let n=r?.language,e=[];if(n){let{code:t,base:i}=uo(n);t in Bt&&e.push(t),i!==t&&i in Bt&&e.push(i)}return e.includes("en")||e.push("en"),e}var Pd=new Set(["pt-BR"]);function ho(r){let n=r?.language;if(!n)return{available:!0,code:"",baseCode:""};let{code:e,base:t}=uo(n);return{available:e in Bt||!Pd.has(e)&&t in Bt,code:e,baseCode:t}}function po(r){if(!r)return r;try{let n=new Intl.DisplayNames([r],{type:"language"}).of(r);if(n&&n!==r)return n}catch{}try{let n=new Intl.DisplayNames(["en"],{type:"language"}).of(r);if(n&&n!==r)return n}catch{}return r}function mo(r,n){return n?r.replace(/\{(\w+)\}/g,(e,t)=>t in n?n[t]:e):r}function Rd(r,n){let e=r;for(let t of n){if(e===null||typeof e!="object")return;e=e[t]}return typeof e=="string"?e:void 0}function Dd(r,n){let e="component.ambience.";if(!n.startsWith(e))return;let t=n.slice(e.length).split(".");for(let i of Td(r)){let s=Bt[i];if(!s)continue;let a=Rd(s,t);if(a!==void 0)return a}}function _o(r,n,e){let t=e?Object.entries(e).flat():[],i=r?.localize?.(n,...t);if(i&&i!==n)return i;let s=Dd(r,n);if(s!==void 0)return mo(s,e)}function ce(r,n,e,t){return _o(r,n,t)??mo(e,t)}function re(r){let n=r.replaceAll("_"," ").toLowerCase();return n.charAt(0).toUpperCase()+n.slice(1)}function zr(r){return re(r)}function yn(r){let n=r.indexOf("."),e=n===-1?"":r.slice(0,n),i=(n===-1?r:r.slice(n+1)).replaceAll("_"," ").trim().toLowerCase(),s=e.replaceAll("_"," ").trim().toLowerCase(),a=i?i.split(" "):[],c=s?s.split(" "):[],p=c.length>0&&c.every(_=>a.includes(_)),m=!s||p?i:`${i} ${s}`;return m.charAt(0).toUpperCase()+m.slice(1)}function Vt(r,n,e){let t=n?.find(i=>i.id===r);return t?.label?.trim()?t.label:e()}function Id(r){return r.replace(/_/g," ").replace(/\bid\b/g,"ID").replace(/\bip\b/g,"IP").replace(/\bmac\b/g,"MAC").replace(/\bgps\b/g,"GPS").replace(/^\w/,n=>n.toUpperCase())}function bn(r,n,e){let t=r?.formatEntityAttributeName;if(t&&n){let i=t(n,e);if(i)return i}return Id(e)}function nt(r,n,e,t){if(!n)return t;let i=r;if(e){let s=i?.formatEntityAttributeValue;if(s){let a=s(n,e,t);if(a)return a}}else{let s=i?.formatEntityState;if(s){let a=s(n,t);if(a)return a}}return t}function ue(r,n){return ce(r,`component.ambience.condition.${n}`,zr(n))}function wn(r,n){return ce(r,`component.ambience.action.${n}`,zr(n))}function we(r,n){return ce(r,`component.ambience.anchor.${n}`,zr(n))}function Ie(r,n,e){let t=e[n]?.label;return t||ce(r,`component.ambience.time_of_day_period.${n}`,re(n))}function rt(r,n,e){let t=e[n]?.label;return t||ce(r,`component.ambience.lux_range.${n}`,re(n))}function go(r,n,e){return ce(r,`component.ambience.category_color.${n}`,e)}function l(r,n,e,t){return ce(r,`component.ambience.${n}`,e,t)}function fo(r,n,e,t){return _o(r,`component.ambience.${n}`,t)??e}var Nd=["mon","tue","wed","thu","fri","sat","sun"];function xn(r,n){let e=Nd[n];return ce(r,`component.ambience.weekday.${e}`,e??String(n))}function kn(r,n){return ce(r,`component.ambience.day_item.${n}`,re(n))}function $n(r,n){return ce(r,`component.ambience.month.${n}`,String(n))}function Kt(r,n){return ce(r,`component.ambience.compass.${n}`,n)}function Gt(r,n){return ce(r,`component.ambience.weather_condition.${n}`,re(n))}function wi(r,n){return ce(r,`component.ambience.weather_attr.${n}`,re(n))}var Hd={temperature:"\xB0C",apparent_temperature:"\xB0C",humidity:"%",wind_speed:"m/s",pressure:"hPa"},Md={temperature:"temperature",apparent_temperature:"temperature",wind_speed:"wind_speed",pressure:"pressure"},zd={temperature:"temperature_unit",apparent_temperature:"temperature_unit",wind_speed:"wind_speed_unit",pressure:"pressure_unit"};function Or(r,n,e){if(n==="humidity")return"%";let t=zd[n];if(t){let a=e?.attributes?.[t];if(typeof a=="string"&&a)return a}let i=Md[n],s=r?.config?.unit_system;return i&&s&&typeof s[i]=="string"?s[i]:Hd[n]??""}function z(r,n){let e=n,t=e?.translation_key;if(t){let i=e?.translation_placeholders??{},s=ce(r,`component.ambience.exceptions.${t}`,"",i);if(s)return s}return e?.message?e.message:n instanceof Error?n.message:String(n)}function ae(r,n){return ce(r,`component.ambience.state_op.${n}`,n)}var Od=import.meta.url.slice(0,import.meta.url.lastIndexOf("/")+1);function vo(r){return Od+r}function yo(r,n,e){let t=e.title??"Ambience",i=e.dark?`dark_${r}`:r,s=vo(`${i}.png`),a=vo(`${i}@2x.png`);return d`<img
    class=${n}
    src=${s}
    srcset="${s} 1x, ${a} 2x"
    alt=${t}
  />`}function bo(r={}){return yo("logo","ambience-logo",r)}function wo(r={}){return yo("icon","ambience-icon",r)}var xo="ambience-filter-category",ko="ambience-expanded-scopes",$o="ambience-collapsed-categories",So="ambience-conditions-hint-dismissed",Co="ambience-fado-notice-dismissed";function Sn(){try{return window.localStorage.getItem(xo)??""}catch{return""}}function Eo(r){try{window.localStorage.setItem(xo,r)}catch{}}function Fr(r){try{let n=window.localStorage.getItem(r);if(!n)return[];let e=JSON.parse(n);return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}catch{return[]}}function Ao(){return Fr(ko)}function Lo(r){try{window.localStorage.setItem(ko,JSON.stringify(r))}catch{}}function To(){return Fr($o)}function Po(r){try{window.localStorage.setItem($o,JSON.stringify(r))}catch{}}function Ro(r,n){if(!n)return!1;try{return window.localStorage.getItem(r)===n}catch{return!1}}function Do(r,n){if(n)try{window.localStorage.setItem(r,n)}catch{}}function Io(r){return Ro(So,r)}function No(r){Do(So,r)}function Ho(r){return Ro(Co,r)}function Mo(r){Do(Co,r)}var zo="ambience-lang-request-dismissed";function Oo(){return Fr(zo)}function Fo(r){return Oo().includes(r)}function jo(r){try{let n=Oo();if(n.includes(r))return;window.localStorage.setItem(zo,JSON.stringify([...n,r]))}catch{}}async function qo(r){return r.callWS({type:"ambience/areas/list"})}async function xi(r,n){return r.callWS({type:"ambience/area/get",area_id:n})}function Cn(r){return{scenes:r.scenes??[]}}async function jr(r,n,e,t,i){return r.callWS({type:"ambience/area/save",area_id:n,config:Cn(e),...t?{change:t}:{},...i?.minimisePins?{minimise_pins:!0}:{}})}async function Uo(r){return r.callWS({type:"ambience/floors/list"})}async function ki(r,n){return r.callWS({type:"ambience/floor/get",floor_id:n})}async function qr(r,n,e,t,i){return r.callWS({type:"ambience/floor/save",floor_id:n,config:Cn(e),...t?{change:t}:{},...i?.minimisePins?{minimise_pins:!0}:{}})}async function $i(r){return r.callWS({type:"ambience/house/get"})}async function Ur(r,n,e,t){return r.callWS({type:"ambience/house/save",config:Cn(n),...e?{change:e}:{},...t?.minimisePins?{minimise_pins:!0}:{}})}async function En(r){return r.callWS({type:"ambience/conditions/list"})}async function An(r){return(await r.callWS({type:"ambience/install_id"})).install_id}async function Wo(r){return r.callWS({type:"ambience/frontend_version"})}async function Bo(r,n,e,t){let i={type:"ambience/auto_triggers/list",scope_kind:n};return e!=null&&(i.scope_id=e),t!=null&&(i.category=t),r.callWS(i)}async function Si(r){return r.callWS({type:"ambience/exposed_actions/list"})}async function Vo(r,n){return r.callWS({type:"ambience/exposed_actions/save",actions:n})}async function Ko(r){return r.callWS({type:"ambience/services/list"})}async function st(r,n){return r.callWS({type:"ambience/services/get_schema",service:n})}function Wr(r){return r.kind==="area"?{area_id:r.id}:r.kind==="floor"?{floor_id:r.id}:{house:!0}}async function Go(r,n,e){let t={type:"ambience/apply",...Wr(n)};return e!==void 0&&(t.category_id=e),r.callWS(t)}async function Yo(r,n,e){return r.callWS({type:"ambience/scene/run_actions",scene_index:e,...Wr(n)})}async function Ln(r){return r.callWS({type:"ambience/time_of_day_periods/list"})}async function Qo(r,n,e){return r.callWS({type:"ambience/time_of_day_periods/save",custom:n,hidden:e})}async function Tn(r){return r.callWS({type:"ambience/lux_ranges/list"})}async function Jo(r,n,e){return r.callWS({type:"ambience/lux_ranges/save",custom:n,hidden:e})}async function Ci(r){return r.callWS({type:"ambience/conditions/day/config/list"})}async function Zo(r,n,e){return r.callWS({type:"ambience/conditions/day/config/save",workday_sensor:n,workday_calendar:e})}async function Ei(r){return r.callWS({type:"ambience/conditions/weather/config/list"})}async function Xo(r,n,e){return r.callWS({type:"ambience/conditions/weather/config/save",entity:n,groups:e})}async function Br(r,n){return r.callWS({type:"ambience/state/known_states",entity_id:n})}async function Vr(r,n,e){return r.callWS({type:"ambience/state/known_attribute_values",entity_id:n,attribute:e})}async function ea(r){return r.callWS({type:"ambience/switch_defaults/list"})}async function ta(r){return r.callWS({type:"ambience/switches/list"})}async function ia(r,n,e){return r.callWS({type:"ambience/set_scope_enabled",...Wr(n),enabled:e})}async function na(r,n,e){return r.callWS({type:"ambience/switch_defaults/save",name:n,auto_on_delay_seconds:e})}async function ra(r){return r.callWS({type:"ambience/reapply/list"})}async function sa(r,n,e){return r.callWS({type:"ambience/reapply/save",enabled:n,interval_seconds:e})}async function oa(r){return r.callWS({type:"ambience/exposed_assistants/list"})}async function aa(r,n,e,t){return r.callWS({type:"ambience/exposed_assistants/save",expose_assist:n,expose_google:e,expose_alexa:t})}async function Ve(r){return(await r.callWS({type:"ambience/categories/list"})).categories}async function Pn(r,n){await r.callWS({type:"ambience/categories/save",categories:n})}async function la(r,n){await r.callWS({type:"ambience/categories/delete",category_id:n})}async function Kr(r){return(await r.callWS({type:"ambience/traces/list"})).traces}async function da(r){await r.callWS({type:"ambience/traces/clear"})}async function ca(r,n){let e=r.connection;if(!e.subscribeMessage)return()=>{};try{return await e.subscribeMessage(n,{type:"ambience/live/subscribe"})}catch{return()=>{}}}async function ua(r,n){let e=r.connection;if(!e.subscribeMessage)return()=>{};try{return await e.subscribeMessage(n,{type:"ambience/history/subscribe"})}catch{return()=>{}}}async function ha(r){return r.callWS({type:"ambience/history/undo"})}async function pa(r){return r.callWS({type:"ambience/history/redo"})}function ma(r,n){let e=new Blob([JSON.stringify(r,null,2)],{type:"application/json"}),t=URL.createObjectURL(e),i=document.createElement("a");i.href=t,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),1e4)}function Fd(r){return r.normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}async function _a(r,n,e,t){let i=await r.callWS({type:"ambience/diagnostics/scope",scope_kind:n.scope_kind,scope_id:n.scope_id,category:e}),s=Fd(t??"")||e;ma(i,`ambience-${n.scope_kind}-${n.scope_id??"house"}-${s}.json`)}async function jd(r){return r.callWS({type:"ambience/ai_bundle"})}async function ga(r){ma(await jd(r),"ambience-ai-bundle.json")}async function fa(r,n){await r.callWS({type:"ambience/validate",config:Cn(n)})}async function va(r,n){return n.kind==="area"?xi(r,n.id):n.kind==="floor"?ki(r,n.id):$i(r)}async function ya(r,n,e,t,i){return n.kind==="area"?jr(r,n.id,e,t,i):n.kind==="floor"?qr(r,n.id,e,t,i):Ur(r,e,t,i)}async function ba(r,n,e){return r.callWS({type:"ambience/simulate/inputs",scope_kind:n.scope_kind,scope_id:n.scope_id,category:e})}async function wa(r,n){return(await r.callWS({type:"ambience/simulate/sun_anchors",date:n})).anchors}async function xa(r,n,e,t,i,s,a){return r.callWS({type:"ambience/simulate",scope_kind:n.scope_kind,scope_id:n.scope_id,category:e,now:t,overrides:i,verdicts:s,prev_applied:a})}var Gr=[{id:"red",label:"Red",hex:"#f44336"},{id:"pink",label:"Pink",hex:"#e91e63"},{id:"purple",label:"Purple",hex:"#9c27b0"},{id:"deep-purple",label:"Deep purple",hex:"#673ab7"},{id:"indigo",label:"Indigo",hex:"#3f51b5"},{id:"blue",label:"Blue",hex:"#2196f3"},{id:"light-blue",label:"Light blue",hex:"#03a9f4"},{id:"cyan",label:"Cyan",hex:"#00bcd4"},{id:"teal",label:"Teal",hex:"#009688"},{id:"green",label:"Green",hex:"#4caf50"},{id:"light-green",label:"Light green",hex:"#8bc34a"},{id:"lime",label:"Lime",hex:"#cddc39"},{id:"yellow",label:"Yellow",hex:"#ffeb3b"},{id:"amber",label:"Amber",hex:"#ffc107"},{id:"orange",label:"Orange",hex:"#ff9800"},{id:"deep-orange",label:"Deep orange",hex:"#ff5722"},{id:"brown",label:"Brown",hex:"#795548"},{id:"grey",label:"Grey",hex:"#9e9e9e"},{id:"blue-grey",label:"Blue grey",hex:"#607d8b"}];function Yr(r){if(r)return Gr.find(n=>n.id===r)?.hex}function qd(r){let n=r.replace("#",""),e=parseInt(n.slice(0,2),16)/255,t=parseInt(n.slice(2,4),16)/255,i=parseInt(n.slice(4,6),16)/255,s=c=>c<=.03928?c/12.92:((c+.055)/1.055)**2.4;return .2126*s(e)+.7152*s(t)+.0722*s(i)>.5?"#000000":"#ffffff"}function Rn(r){let n=Yr(r);return n?`background:${n};color:${qd(n)}`:""}var Dn=C`
  .category-swatch {
    flex: 0 0 auto;
    width: var(--category-swatch-size, 2rem);
    height: var(--category-swatch-size, 2rem);
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--secondary-background-color, #e0e0e0);
    color: var(--secondary-text-color, #555);
  }
  .category-swatch ha-icon {
    --mdc-icon-size: var(--category-swatch-icon-size, 20px);
  }
`;function Yt(r,n){return d`<span class="category-swatch" style=${Rn(r)}>
    ${n?d`<ha-icon icon=${n}></ha-icon>`:""}
  </span>`}var Ne=class extends L{constructor(){super(...arguments);this._categories=[];this._sortedCategories=[];this._filterCategory=Sn();this._open=!1;this._loaded=!1;this._onCategoriesChanged=async()=>{try{await this._fetchCategories()}catch{}};this._onDocClick=e=>{this._open&&!e.composedPath().includes(this)&&(this._open=!1)}}async _fetchCategories(){let e=await Ve(this.hass);this.isConnected&&(this._categories=e,this._filterCategory&&!e.some(t=>t.id===this._filterCategory)&&this._select(""))}async connectedCallback(){super.connectedCallback(),window.addEventListener("ambience-categories-changed",this._onCategoriesChanged),window.addEventListener("click",this._onDocClick);try{await this._fetchCategories()}catch{}finally{this.isConnected&&(this._loaded=!0)}}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("ambience-categories-changed",this._onCategoriesChanged),window.removeEventListener("click",this._onDocClick)}willUpdate(e){e.has("_categories")&&(this._sortedCategories=[...this._categories].sort((t,i)=>t.name.localeCompare(i.name)))}_select(e){this._filterCategory=e,Eo(e),this._open=!1,this.dispatchEvent(new CustomEvent("ambience-filter-changed",{detail:{category:e},bubbles:!0,composed:!0}))}_openSettings(){this._open=!1,this.dispatchEvent(new CustomEvent("ambience-open-settings",{detail:{tab:"categories"},bubbles:!0,composed:!0}))}_renderEntry(e){return e===null?d`
        ${Yt(void 0,"mdi:filter-variant")}
        <span class="category-name"
          >${l(this.hass,"ui.all_categories","All categories")}</span
        >
      `:d`
      ${Yt(e.color,e.icon)}
      <span class="category-name">${e.name}</span>
    `}_renderAddCategory(e){return d`
      <button
        class="category-filter-add${e?" category-filter-add--footer":""}"
        @click=${()=>this._openSettings()}
      >
        <ha-icon icon="mdi:plus"></ha-icon>
        <span class="category-name"
          >${l(this.hass,"ui.add_category","Add category\u2026")}</span
        >
      </button>
    `}render(){if(!this._loaded)return d``;if(this._categories.length<=1)return this._renderAddCategory(!1);let e=this._sortedCategories,t=this._categories.find(i=>i.id===this._filterCategory)??null;return d`
      <div class="category-filter">
        <button
          class="category-filter-trigger"
          aria-haspopup="listbox"
          aria-expanded=${this._open}
          @click=${()=>{this._open=!this._open}}
        >
          ${this._renderEntry(t)}
          <ha-icon class="caret" icon="mdi:menu-down"></ha-icon>
        </button>
        ${this._open?d`
              <div class="category-filter-menu">
                <div class="category-filter-options" role="listbox">
                  <button
                    class="category-filter-option"
                    role="option"
                    aria-selected=${this._filterCategory===""}
                    @click=${()=>this._select("")}
                  >
                    ${this._renderEntry(null)}
                  </button>
                  ${e.map(i=>d`<button
                        class="category-filter-option"
                        role="option"
                        aria-selected=${this._filterCategory===i.id}
                        @click=${()=>this._select(i.id)}
                      >
                        ${this._renderEntry(i)}
                      </button>`)}
                </div>
                ${this._renderAddCategory(!0)}
              </div>
            `:I}
      </div>
    `}};Ne.styles=[Dn,C`
      :host {
        display: block;
      }
      .category-filter {
        position: relative;
        min-width: 18rem;
      }
      /* Trigger keeps a stable height regardless of the selection (the swatch is
       always present), so picking a category never resizes the control. */
      .category-filter-trigger {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        width: 100%;
        min-height: 48px;
        box-sizing: border-box;
        padding: 0.4rem 0.6rem 0.4rem 0.5rem;
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #212121);
        cursor: pointer;
        font: inherit;
        font-size: 1rem;
      }
      .category-filter-trigger:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }
      .category-filter-trigger .category-name {
        flex: 1;
        text-align: left;
      }
      .category-filter-trigger .caret {
        color: var(--secondary-text-color, #888);
        flex: 0 0 auto;
      }
      .category-filter-menu {
        position: absolute;
        top: calc(100% + 4px);
        left: 0;
        right: 0;
        z-index: 11;
        max-height: 60vh;
        overflow-y: auto;
        background: var(--card-background-color, #fff);
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 8px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
        padding: 0.35rem;
      }
      /* Shared row layout for the filter options and the add-category action. */
      .category-filter-option,
      .category-filter-add {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        width: 100%;
        min-height: 44px;
        box-sizing: border-box;
        padding: 0.4rem 0.6rem;
        border: 0;
        border-radius: 6px;
        background: none;
        cursor: pointer;
        font: inherit;
        font-size: 1rem;
        text-align: left;
      }
      .category-filter-option:hover,
      .category-filter-add:hover {
        background: var(--secondary-background-color, #f5f5f5);
      }
      .category-filter-option {
        color: var(--primary-text-color, #212121);
      }
      .category-filter-option[aria-selected="true"] {
        background: var(--secondary-background-color, #eee);
        font-weight: 600;
      }
      /* The add-category action uses the accent colour so it reads as an action,
       not a filter. The footer variant (inside the dropdown) adds a divider
       separating it from the options above. */
      .category-filter-add {
        color: var(--primary-color, #03a9f4);
      }
      .category-filter-add--footer {
        margin-top: 0.35rem;
        border-top: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 0 0 6px 6px;
      }
      .category-name {
        flex: 1;
      }
    `],h([f({attribute:!1})],Ne.prototype,"hass",2),h([x()],Ne.prototype,"_categories",2),h([x()],Ne.prototype,"_filterCategory",2),h([x()],Ne.prototype,"_open",2),h([x()],Ne.prototype,"_loaded",2),Ne=h([P("ambience-category-filter")],Ne);var Ke={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},In=r=>(...n)=>({_$litDirective$:r,values:n}),Qt=class{constructor(n){}get _$AU(){return this._$AM._$AU}_$AT(n,e,t){this._$Ct=n,this._$AM=e,this._$Ci=t}_$AS(n,e){return this.update(n,e)}update(n,e){return this.render(...e)}};var{I:Ud}=ao,ka=r=>r;var Sa=r=>r.strings===void 0,$a=()=>document.createComment(""),Jt=(r,n,e)=>{let t=r._$AA.parentNode,i=n===void 0?r._$AB:n._$AA;if(e===void 0){let s=t.insertBefore($a(),i),a=t.insertBefore($a(),i);e=new Ud(s,a,r,r.options)}else{let s=e._$AB.nextSibling,a=e._$AM,c=a!==r;if(c){let p;e._$AQ?.(r),e._$AM=r,e._$AP!==void 0&&(p=r._$AU)!==a._$AU&&e._$AP(p)}if(s!==i||c){let p=e._$AA;for(;p!==s;){let m=ka(p).nextSibling;ka(t).insertBefore(p,i),p=m}}}return e},ot=(r,n,e=r)=>(r._$AI(n,e),r),Wd={},Nn=(r,n=Wd)=>r._$AH=n,Ca=r=>r._$AH,Hn=r=>{r._$AR(),r._$AA.remove()};var Ea=(r,n,e)=>{let t=new Map;for(let i=n;i<=e;i++)t.set(r[i],i);return t},Mn=In(class extends Qt{constructor(r){if(super(r),r.type!==Ke.CHILD)throw Error("repeat() can only be used in text expressions")}dt(r,n,e){let t;e===void 0?e=n:n!==void 0&&(t=n);let i=[],s=[],a=0;for(let c of r)i[a]=t?t(c,a):a,s[a]=e(c,a),a++;return{values:s,keys:i}}render(r,n,e){return this.dt(r,n,e).values}update(r,[n,e,t]){let i=Ca(r),{values:s,keys:a}=this.dt(n,e,t);if(!Array.isArray(i))return this.ut=a,s;let c=this.ut??=[],p=[],m,_,y=0,k=i.length-1,E=0,H=s.length-1;for(;y<=k&&E<=H;)if(i[y]===null)y++;else if(i[k]===null)k--;else if(c[y]===a[E])p[E]=ot(i[y],s[E]),y++,E++;else if(c[k]===a[H])p[H]=ot(i[k],s[H]),k--,H--;else if(c[y]===a[H])p[H]=ot(i[y],s[H]),Jt(r,p[H+1],i[y]),y++,H--;else if(c[k]===a[E])p[E]=ot(i[k],s[E]),Jt(r,i[y],i[k]),k--,E++;else if(m===void 0&&(m=Ea(a,E,H),_=Ea(c,y,k)),m.has(c[y]))if(m.has(c[k])){let O=_.get(a[E]),te=O!==void 0?i[O]:null;if(te===null){let De=Jt(r,i[y]);ot(De,s[E]),p[E]=De}else p[E]=ot(te,s[E]),Jt(r,i[y],te),i[O]=null;E++}else Hn(i[k]),k--;else Hn(i[y]),y++;for(;E<=H;){let O=Jt(r,p[H+1]);ot(O,s[E]),p[E++]=O}for(;y<=k;){let O=i[y++];O!==null&&Hn(O)}return this.ut=a,Nn(r,p),_e}});function zn(r,n){let e=r.entities?.[n];return e?e.area_id!=null?e.area_id:e.device_id?r.devices?.[e.device_id]?.area_id??null:null:null}function q(r){return r.kind==="house"?"house":`${r.kind}:${r.id}`}function On(r,n){return n==null?{kind:"house"}:{kind:r,id:n}}function Aa(r,n){return`${q(r)}\0${n}`}function Ge(r,n){return Aa(r,n)}function Fn(r,n){return Aa(r,n)}function La(r,n){if(!n||n.entity==null)return[...r];let e=Array.isArray(n.entity)?n.entity:[n.entity];if(e.length===0)return[...r];let t=new Set,i=!1;for(let s of e){if(!s||typeof s!="object")continue;let a=s.domain;if(a==null){i=!0;continue}if(Array.isArray(a))for(let c of a)typeof c=="string"&&t.add(c);else typeof a=="string"&&t.add(a)}return i||t.size===0?[...r]:r.filter(s=>{let a=s.indexOf(".");return a<0?!1:t.has(s.slice(0,a))})}function jn(r,n,e=[]){let t=r;if(!t?.entities)return[];let i=t.entities,s=t.areas??{},a=n.kind==="area"?new Set([n.id]):n.kind==="floor"?new Set(Object.values(s).filter(p=>p.floor_id===n.id).map(p=>p.area_id)):null,c=p=>{let m=zn(t,p.entity_id);return m==null?!1:a===null?!0:a.has(m)};return Object.values(i).filter(c).filter(p=>p.platform!=="ambience").filter(p=>e.length===0||e.includes(p.entity_id.split(".")[0])).map(p=>p.entity_id).sort()}var Qr=In(class extends Qt{constructor(r){if(super(r),r.type!==Ke.PROPERTY&&r.type!==Ke.ATTRIBUTE&&r.type!==Ke.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Sa(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[n]){if(n===_e||n===I)return n;let e=r.element,t=r.name;if(r.type===Ke.PROPERTY){if(n===e[t])return _e}else if(r.type===Ke.BOOLEAN_ATTRIBUTE){if(!!n===e.hasAttribute(t))return _e}else if(r.type===Ke.ATTRIBUTE&&e.getAttribute(t)===n+"")return _e;return Nn(r),n}});function Zt(r){let{checked:n,dataTest:e,onChange:t,className:i,onClick:s,disabled:a}=r;return customElements.get("ha-switch")?d`<ha-switch
      class=${i??I}
      data-test=${e}
      ?disabled=${a??!1}
      .checked=${Qr(n)}
      @click=${s}
      @change=${t}
    ></ha-switch>`:d`<input
    class=${i??I}
    data-test=${e}
    type="checkbox"
    ?disabled=${a??!1}
    .checked=${Qr(n)}
    @click=${s}
    @change=${t}
  />`}function Ai(r){let{priority:n,pinned:e,shadowed_by:t,...i}=r;return i}function Ta(r,n){if(n<0||n>=r.length)return[];let e=new Set(r[n].entity_ids??[]),t=new Set;return r.forEach((i,s)=>{if(s!==n)for(let a of i.entity_ids??[])e.has(a)||t.add(a)}),[...t]}var Jr={house:"mdi:home",floor:"mdi:layers",area:"mdi:texture-box"};function Li(r,n){return r.kind==="house"?Jr.house:r.kind==="floor"?n?.floors?.[r.id]?.icon||Jr.floor:n?.areas?.[r.id]?.icon||Jr.area}var Pa=C`
  .banner {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.85rem 1rem;
    margin: 0 0 1rem 0;
    border: 1px solid var(--divider-color, #e0e0e0);
    border-radius: 8px;
    background: var(--card-background-color, #fff);
  }
  .banner-icon {
    flex: 0 0 auto;
    margin-top: 0.1rem;
    --mdc-icon-size: 22px;
  }
  .banner-hint .banner-icon {
    color: var(--primary-color, #03a9f4);
  }
  .banner-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }
  .banner-cta {
    flex: 0 0 auto;
    align-self: center;
    background: var(--primary-color, #03a9f4);
    border: 1px solid var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
    border-radius: 4px;
    padding: 0.45rem 0.9rem;
    font: inherit;
    font-size: 0.9rem;
    cursor: pointer;
    white-space: nowrap;
    text-decoration: none;
  }
  .banner-dismiss {
    flex: 0 0 auto;
    align-self: flex-start;
    background: transparent;
    border: none;
    color: var(--secondary-text-color, #888);
    cursor: pointer;
    padding: 0.15rem 0.3rem;
  }
  .banner-dismiss:hover {
    color: var(--primary-text-color, inherit);
  }
`;var Le=class extends L{constructor(){super(...arguments);this.icon="";this.ctaLabel="";this.ctaHref="";this.dismissLabel="";this.hint=!1;this.dismissible=!0}_onDismiss(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent("banner-dismiss",{bubbles:!0,composed:!0}))}_onCta(){this.dispatchEvent(new CustomEvent("banner-cta",{bubbles:!0,composed:!0}))}_renderCta(){return this.ctaLabel?this.ctaHref?d`<a
        class="banner-cta"
        data-test="banner-cta"
        href=${this.ctaHref}
        target="_blank"
        rel="noopener noreferrer"
      >${this.ctaLabel}</a>`:d`<button class="banner-cta" data-test="banner-cta" @click=${this._onCta}>
      ${this.ctaLabel}
    </button>`:I}render(){return d`
      <div class="banner ${this.hint?"banner-hint":""}">
        <ha-icon class="banner-icon" icon=${this.icon}></ha-icon>
        <div class="banner-text"><slot></slot></div>
        ${this._renderCta()}
        ${this.dismissible?d`<button
              class="banner-dismiss"
              data-test="banner-dismiss"
              title=${this.dismissLabel}
              aria-label=${this.dismissLabel}
              @click=${this._onDismiss}
            ><ha-icon icon="mdi:close"></ha-icon></button>`:I}
      </div>
    `}};Le.styles=[Pa,C`
      :host {
        display: block;
      }
      ::slotted(strong) {
        font-weight: 600;
      }
      ::slotted(span) {
        font-size: 0.9rem;
        color: var(--secondary-text-color, #888);
      }
      .banner-dismiss ha-icon {
        --mdc-icon-size: 20px;
      }
    `],h([f()],Le.prototype,"icon",2),h([f()],Le.prototype,"ctaLabel",2),h([f()],Le.prototype,"ctaHref",2),h([f()],Le.prototype,"dismissLabel",2),h([f({type:Boolean})],Le.prototype,"hint",2),h([f({type:Boolean})],Le.prototype,"dismissible",2),Le=h([P("ambience-banner")],Le);var Zr="https://github.com/clintongormley/ambience";function Ra(r,n){let e=new URLSearchParams({labels:"translation",title:`Translation request: ${n} (${r})`,body:[`I'd like Ambience to be translated into: **${n}** (\`${r}\`).`,"","- [ ] I'm happy to review the translations"].join(`
`)});return`${Zr}/issues/new?${e.toString()}`}var Bd="Ambience",Tt=class extends L{constructor(){super(...arguments);this._visible=!1;this._href="";this._message="";this._actionLabel="";this._dismissLabel="";this._code="";this._dismissedCodes=new Set}willUpdate(e){if(!e.has("hass"))return;let t=ho(this.hass);if(t.available||this._dismissedCodes.has(t.code)||Fo(t.code)){this._visible=!1;return}this._code=t.code;let i=po(t.code);this._href=Ra(t.code,i),this._message=this._buildMessage(i),this._actionLabel=l(this.hass,"ui.language_request.action","Request a translation \u2192"),this._dismissLabel=l(this.hass,"ui.language_request.dismiss","Dismiss"),this._visible=!0}_dismiss(){this._dismissedCodes.add(this._code),jo(this._code),this._visible=!1}_buildMessage(e){let i=l(this.hass,"ui.language_request.message","Your Home Assistant language is {language}, but {product} isn't translated into it yet.").split(/\{(language|product)\}/).map((s,a)=>a%2===0?s:d`<strong>${s==="language"?e:Bd}</strong>`);return d`<span class="message">${i}</span>`}render(){return this._visible?d`
      <ambience-banner
        data-test="language-banner"
        icon="mdi:translate"
        hint
        .ctaLabel=${this._actionLabel}
        .ctaHref=${this._href}
        .dismissLabel=${this._dismissLabel}
        @banner-dismiss=${this._dismiss}
      >${this._message}</ambience-banner>
    `:I}};Tt.styles=C`
    :host {
      display: block;
    }
    /* The nudge is a single flowing sentence, slotted as ONE block so it wraps
       inline rather than stacking as separate items in the banner's column text
       area. Rendered at primary colour (overriding the banner's muted
       ::slotted(span) body style) since it is the banner's main message. */
    .message {
      font-size: 1rem;
      line-height: 1.4;
      color: var(--primary-text-color, #212121);
    }
  `,h([f({attribute:!1})],Tt.prototype,"hass",2),h([x()],Tt.prototype,"_visible",2),Tt=h([P("ambience-language-banner")],Tt);function qn(r){if(r.enabled===!1)return{severity:null,missing:[],overlap:[],shadowed:!1,configIssues:[]};let n=r.missing_entities??[],e=r.overlap_entities??[],t=r.config_issues??[],i=r.shadowed_by!=null;return{severity:n.length>0||t.length>0?"error":e.length>0||i?"warning":null,missing:n,overlap:e,shadowed:i,configIssues:t}}function Da(r){let n=null;for(let e of r){let t=qn(e).severity;if(t==="error")return"error";t==="warning"&&(n="warning")}return n}function Ia(r){return r.filter(n=>qn(n).severity!=null).length}var Vd={missing_workday_sensor:["ui.badge_needs_workday_sensor","needs a workday sensor"],missing_workday_calendar:["ui.badge_needs_workday_calendar","needs a workday calendar"],missing_weather_entity:["ui.badge_needs_weather_entity","needs a weather entity"],missing_weather_group:["ui.badge_missing_weather_group","missing weather group {id}"],missing_period:["ui.badge_missing_period","missing period {id}"],missing_lux_range:["ui.badge_missing_lux_range","missing lux range {id}"],unexposed_action:["ui.badge_unexposed_action","action {id} not exposed"]};function Na(r,n){let e=Vd[n.kind];return(e?l(r,e[0],e[1]):n.kind).replace("{id}",n.ref)}var Xt=null;function Un(r,n){let e=Da(n);if(!e)return"";let t=Ia(n),i=l(r,"ui.problems_count","{n} scene(s) have problems").replace("{n}",String(t));return d`<ambience-problem-flag
    .severity=${e}
    .details=${[i]}
    .summary=${i}
  ></ambience-problem-flag>`}var Ye=class extends L{constructor(){super(...arguments);this.severity="warning";this.details=[];this.summary="";this._open=!1;this._onDocClick=e=>{this._open&&!e.composedPath().includes(this)&&this._setOpen(!1)}}disconnectedCallback(){this._open&&this._setOpen(!1),super.disconnectedCallback()}_setOpen(e){e?(Xt&&Xt!==this&&Xt._setOpen(!1),Xt=this,document.addEventListener("click",this._onDocClick,!0)):(Xt===this&&(Xt=null),document.removeEventListener("click",this._onDocClick,!0)),this._open=e}_toggle(e){e.stopPropagation(),this._setOpen(!this._open)}render(){return d`
      <button
        type="button"
        class="problem-flag ${this.severity}"
        data-severity=${this.severity}
        title=${this.summary}
        aria-label=${this.summary.replace(/\s+/g," ").trim()}
        aria-expanded=${this._open}
        @click=${this._toggle}
      >
        <ha-icon icon="mdi:exclamation-thick"></ha-icon>
      </button>
      ${this._open?d`<div
            class="details"
            role="tooltip"
            @click=${e=>e.stopPropagation()}
          >
            ${this.details.map(e=>d`<div>${e}</div>`)}
          </div>`:""}
    `}};Ye.styles=C`
    :host {
      position: relative;
      display: inline-flex;
    }
    .problem-flag {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      width: 18px;
      height: 18px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      cursor: pointer;
      line-height: 1;
      /* The nested mark inherits this as its fill — white reads on both the red
         error disc and the amber warning disc. */
      color: #fff;
      --mdc-icon-size: 13px;
    }
    .problem-flag.error {
      background: var(--error-color, #db4437);
    }
    .problem-flag.warning {
      background: var(--warning-color, #ffa600);
    }
    /* Hover/click land on the badge button, not the icon's shadow DOM. */
    .problem-flag ha-icon {
      pointer-events: none;
    }
    .details {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      z-index: 20;
      /* Grow to fit the content, but cap and wrap long entity ids (which have no
         natural break points) instead of overflowing the box. */
      width: max-content;
      max-width: min(22rem, 80vw);
      overflow-wrap: anywhere;
      padding: 0.4rem 0.6rem;
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border: 1px solid var(--divider-color, #e0e0e0);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      font-size: 0.8rem;
      font-weight: 400;
      text-align: left;
      cursor: auto;
    }
    .details > div {
      padding: 0.1rem 0;
    }
  `,h([f()],Ye.prototype,"severity",2),h([f({attribute:!1})],Ye.prototype,"details",2),h([f()],Ye.prototype,"summary",2),h([x()],Ye.prototype,"_open",2),Ye=h([P("ambience-problem-flag")],Ye);function Te(r){return r.enabled===!1?{scenes:r.scenes??[],enabled:!1}:{scenes:r.scenes??[]}}function Xr(r){return(r?.scenes??[]).flatMap(n=>(n.actions??[]).flatMap(e=>e.entity_ids??[]))}function Q(){return(r,n)=>{let e=Symbol(String(n));Object.defineProperty(r,n,{get(){return this[e]},set(t){Object.is(this[e],t)||(this[e]=t,this._host?.requestUpdate())},configurable:!0,enumerable:!0})}}var G=class{constructor(n){this._host=n;this.areas=[];this.floors=[];this.areaConfigs=new Map;this.floorConfigs=new Map;this.house={scenes:[]};this.switchEntityIds=new Map;this.live=new Map;this.areasLoaded=!1;this.conditions=[];this.actions=[];this.categories=[];this.schemas={};this.installId=null;this.staticLoaded=!1;this.error="";this.canUndo=!1;this.canRedo=!1;this.undoAction=null;this.redoAction=null;this.staleScopes=[];this._heldBackSharers=new Map;this._savesInFlight=new Map;this._rereadAfterSave=new Map;this._configGen=new Map;this._genSeq=0;this._onExposedActionsChanged=async()=>{try{let n=await Si(this._hass);if(!this._host.isConnected)return;this.actions=n,await this._refreshSchemas(n),await this.reloadConfigs()}catch{}};this._onConfigImported=async()=>{try{await this.reloadConfigs()}catch{}};this._onCategoriesChanged=async()=>{try{let n=await Ve(this._hass);if(!this._host.isConnected)return;this.categories=n}catch{}};this._onConditionsChanged=async()=>{try{let[n,e]=await Promise.all([Ci(this._hass),Ei(this._hass)]);if(!this._host.isConnected)return;this.dayConfig=n,this.weatherConfig=e}catch{}};n.addController(this)}get _hass(){return this._host.hass}hostConnected(){window.addEventListener("ambience-exposed-actions-changed",this._onExposedActionsChanged),window.addEventListener("ambience-categories-changed",this._onCategoriesChanged),window.addEventListener("ambience-conditions-changed",this._onConditionsChanged),window.addEventListener("ambience-config-imported",this._onConfigImported),this._tick=setInterval(()=>{for(let n of this.switchEntityIds.values())if(this._hass.states?.[n]?.state==="off"){this._host.requestUpdate();return}},1e3)}hostDisconnected(){window.removeEventListener("ambience-exposed-actions-changed",this._onExposedActionsChanged),window.removeEventListener("ambience-categories-changed",this._onCategoriesChanged),window.removeEventListener("ambience-conditions-changed",this._onConditionsChanged),window.removeEventListener("ambience-config-imported",this._onConfigImported),this._tick&&clearInterval(this._tick),this._tick=void 0,this._unsubArea?.(),this._unsubArea=void 0,this._unsubFloor?.(),this._unsubFloor=void 0,this._unsubEntity?.(),this._unsubEntity=void 0,this._unsubLive?.(),this._unsubLive=void 0,this._unsubHistory?.(),this._unsubHistory=void 0}async subscribe(n,e){this._isScopeLocked=e;let t=this._hass.connection.subscribeEvents(E=>{E.data.action==="remove"&&n({kind:"area",id:E.data.area_id}),this.refreshAreas(),E.data.action!=="update"&&this.refreshSwitches()},"area_registry_updated"),i=this._hass.connection.subscribeEvents(E=>{E.data.action==="remove"&&n({kind:"floor",id:E.data.floor_id}),this.refreshFloors(),E.data.action!=="update"&&this.refreshSwitches()},"floor_registry_updated"),s=this._hass.connection.subscribeEvents(E=>{E.data.action!=="update"&&E.data.entity_id.startsWith("switch.")&&this.refreshSwitches()},"entity_registry_updated"),a=ca(this._hass,E=>this._onLive(E)),c=ua(this._hass,E=>this._onHistory(E)),[p,m,_,y,k]=await Promise.all([t,i,s,a,c]);this._host.isConnected?(this._unsubArea=p,this._unsubFloor=m,this._unsubEntity=_,this._unsubLive=y,this._unsubHistory=k):(p(),m(),_(),y(),k())}_onLive(n){let e=(t,i)=>{let s=Ge(On(i.scope_kind,i.scope_id),i.category);t.set(s,{matched:i.matched,applied:i.applied})};if(n.type==="snapshot"){let t=new Map;for(let i of n.units)e(t,i);this.live=t}else{let t=new Map(this.live);e(t,n),this.live=t}}async loadStatic(){try{let[n,e,t,i,s,a,c,p]=await Promise.all([En(this._hass),Si(this._hass),Ln(this._hass),Tn(this._hass),Ci(this._hass),Ei(this._hass),Ve(this._hass),An(this._hass)]);if(!this._host.isConnected)return;this.installId=p,this.conditions=n,this.actions=e,this.periods=t,this.luxRanges=i,this.dayConfig=s,this.weatherConfig=a,this.categories=c,this.staticLoaded=!0,await this._refreshSchemas(e)}catch(n){this.error=z(this._hass,n)}}async _refreshSchemas(n){let e=await Promise.all(n.map(async i=>{try{let s=await st(this._hass,i.id);return[i.id,s]}catch{return[i.id,null]}}));if(!this._host.isConnected)return;let t={};for(let[i,s]of e)s&&(t[i]=s);this.schemas=t}async refreshAreas(){try{let n=await qo(this._hass),e=this.areaConfigs,t=new Map;if(await Promise.all(n.map(async i=>{let s=e.get(i.area_id);if(s){t.set(i.area_id,s);return}t.set(i.area_id,Te(await xi(this._hass,i.area_id)))})),!this._host.isConnected)return;this.areas=n,this.areaConfigs=t}catch(n){this.error=z(this._hass,n)}finally{this._host.isConnected&&(this.areasLoaded=!0)}}async refreshFloors(){try{let n=(await Uo(this._hass)).slice().sort((i,s)=>i.name.localeCompare(s.name)),e=this.floorConfigs,t=new Map;if(await Promise.all(n.map(async i=>{let s=e.get(i.floor_id);if(s){t.set(i.floor_id,s);return}t.set(i.floor_id,Te(await ki(this._hass,i.floor_id)))})),!this._host.isConnected)return;this.floors=n,this.floorConfigs=t}catch(n){this.error=z(this._hass,n)}}async refreshHouse(){try{let n=Te(await $i(this._hass));if(!this._host.isConnected)return;this.house=n}catch(n){this.error=z(this._hass,n)}}async reloadConfigs(){let[n,e,t]=await Promise.all([Promise.all(this.areas.map(async i=>[i.area_id,Te(await xi(this._hass,i.area_id))])),Promise.all(this.floors.map(async i=>[i.floor_id,Te(await ki(this._hass,i.floor_id))])),$i(this._hass)]);this._host.isConnected&&(this.areaConfigs=new Map(n),this.floorConfigs=new Map(e),this.house=Te(t))}async refreshSwitches(){try{let n=await ta(this._hass);if(!this._host.isConnected)return;this.switchEntityIds=new Map(n.map(e=>{let t=e.scope_kind==="house"?{kind:"house"}:{kind:e.scope_kind,id:e.scope_id};return[q(t),e.entity_id]}))}catch(n){this.error=z(this._hass,n)}}getConfig(n){return n.kind==="house"?this.house:n.kind==="area"?this.areaConfigs.get(n.id):this.floorConfigs.get(n.id)}setConfig(n,e){if(n.kind==="house")this.house=e;else if(n.kind==="area"){let t=new Map(this.areaConfigs);t.set(n.id,e),this.areaConfigs=t}else{let t=new Map(this.floorConfigs);t.set(n.id,e),this.floorConfigs=t}}async mutate(n,e,t){let i=q(n),s=this.getConfig(n);this.setConfig(n,e);let a=this._heldBackSharers.delete(i);this._savesInFlight.set(i,(this._savesInFlight.get(i)??0)+1),this.error="";let c;try{let p;n.kind==="house"?p=await Ur(this._hass,e,t):n.kind==="area"?p=await jr(this._hass,n.id,e,t):p=await qr(this._hass,n.id,e,t),this._bumpGen(i),this.setConfig(n,Te(p.config)),c=p.config}catch(p){return s&&this.setConfig(n,s),a&&this._rereadAfterSave.set(i,n),this.error=z(this._hass,p),this._saveSettled(n),!1}return await Promise.all([this._saveSettled(n),this._refreshSharers(n,s,c)]),!0}async _saveSettled(n){let e=q(n),t=(this._savesInFlight.get(e)??1)-1;if(t>0){this._savesInFlight.set(e,t);return}this._savesInFlight.delete(e),this._rereadAfterSave.delete(e)&&await this._refreshSharer(n)}_bumpGen(n){let e=++this._genSeq;return this._configGen.set(n,e),e}async reloadScope(n){let e=q(n);try{let t=this._bumpGen(e),i=await this._fetchScope(n);if(!this._host.isConnected||this._configGen.get(e)!==t)return;this.setConfig(n,i)}catch(t){this.error=z(this._hass,t)}}async _fetchScope(n){return n.kind==="house"?Te(await $i(this._hass)):n.kind==="area"?Te(await xi(this._hass,n.id)):Te(await ki(this._hass,n.id))}async _applyHistoryResult(n){if(!n.ok||!n.config||n.scope_kind===void 0)return;let e=On(n.scope_kind,n.scope_id??null),t=this.getConfig(e),i=q(e);this._bumpGen(i),this.setConfig(e,Te(n.config)),this._heldBackSharers.delete(i),await this._refreshSharers(e,t,n.config)}async _refreshSharers(n,e,t){let i=e===void 0?null:new Set([...Xr(e),...Xr(t)]);if(i?.size===0)return;let s=q(n),c=[[{kind:"house"},this.house],...[...this.areaConfigs].map(([p,m])=>[{kind:"area",id:p},m]),...[...this.floorConfigs].map(([p,m])=>[{kind:"floor",id:p},m])].filter(([p])=>q(p)!==s).filter(([,p])=>!i||Xr(p).some(m=>i.has(m))).map(([p])=>p);await Promise.all(c.map(p=>this._refreshSharer(p)))}async _refreshSharer(n){let e=q(n);try{if(this._savesInFlight.has(e)){this._rereadAfterSave.set(e,n);return}if(this._isScopeLocked?.(n)){this._heldBackSharers.set(e,n);return}let t=this._bumpGen(e),i=await this._fetchScope(n);if(!this._host.isConnected)return;if(this._savesInFlight.has(e)){this._rereadAfterSave.set(e,n);return}if(this._configGen.get(e)!==t)return;if(this._isScopeLocked?.(n)){this._heldBackSharers.set(e,n);return}this.setConfig(n,i)}catch{}}async _reloadChanged(n){let e=this.getConfig(n);await this.reloadScope(n),await this._refreshSharers(n,e,this.getConfig(n))}async undo(){this.error="";try{await this._applyHistoryResult(await ha(this._hass))}catch(n){this.error=z(this._hass,n)}}async redo(){this.error="";try{await this._applyHistoryResult(await pa(this._hass))}catch(n){this.error=z(this._hass,n)}}_onHistory(n){if(this.canUndo=n.can_undo,this.canRedo=n.can_redo,this.undoAction=n.undo,this.redoAction=n.redo,!n.changed_scope)return;let e=On(n.changed_scope.scope_kind,n.changed_scope.scope_id);if(n.is_self){this.clearStale(e);return}this._isScopeLocked?.(e)?this._markStale(e):this._reloadChanged(e)}isScopeStale(n){let e=q(n);return this.staleScopes.some(t=>q(t)===e)}_markStale(n){this.isScopeStale(n)||(this.staleScopes=[...this.staleScopes,n])}clearStale(n){if(!this.isScopeStale(n))return;let e=q(n);this.staleScopes=this.staleScopes.filter(t=>q(t)!==e)}forgetScope(n){let e=q(n);this.clearStale(n),this._heldBackSharers.delete(e),this._rereadAfterSave.delete(e),this._configGen.delete(e)}async refreshStaleScope(n){this.clearStale(n),await this._reloadChanged(n)}async editorClosed(n){let e=this._heldBackSharers.delete(q(n));this.isScopeStale(n)?await this.refreshStaleScope(n):e&&await this._refreshSharer(n)}};h([Q()],G.prototype,"areas",2),h([Q()],G.prototype,"floors",2),h([Q()],G.prototype,"areaConfigs",2),h([Q()],G.prototype,"floorConfigs",2),h([Q()],G.prototype,"house",2),h([Q()],G.prototype,"switchEntityIds",2),h([Q()],G.prototype,"live",2),h([Q()],G.prototype,"areasLoaded",2),h([Q()],G.prototype,"conditions",2),h([Q()],G.prototype,"actions",2),h([Q()],G.prototype,"categories",2),h([Q()],G.prototype,"schemas",2),h([Q()],G.prototype,"periods",2),h([Q()],G.prototype,"luxRanges",2),h([Q()],G.prototype,"dayConfig",2),h([Q()],G.prototype,"weatherConfig",2),h([Q()],G.prototype,"installId",2),h([Q()],G.prototype,"staticLoaded",2),h([Q()],G.prototype,"error",2),h([Q()],G.prototype,"canUndo",2),h([Q()],G.prototype,"canRedo",2),h([Q()],G.prototype,"undoAction",2),h([Q()],G.prototype,"redoAction",2),h([Q()],G.prototype,"staleScopes",2);var Ha="https://clintongormley.github.io/ambience";function ei(r){let n=r.replace(/^\/+|\/+$/g,"");return n?`${Ha}/${n}/`:`${Ha}/`}var Kd={day:"day",state:"entity-state",lux:"lux",occupancy:"occupancy",people:"people",script:"script",sun:"sun",template:"template",time_of_day:"time-of-day",unavailable:"unavailable",weather:"weather"};function Wn(r){let n=Kd[r];return n?`reference/conditions/${n}`:void 0}var Ma=d`<svg viewBox="0 0 24 24" aria-hidden="true">
  <path
    d="M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z"
  ></path>
</svg>`,Pe=class extends L{constructor(){super(...arguments);this.text="";this.multiline=!1;this.docPath="";this._open=!1;this._popStyle="";this._onDocClick=e=>{e.composedPath().includes(this)||this._close()};this._onKeydown=e=>{e.key==="Escape"&&this._close()};this._onViewportChange=()=>this._close()}_toggle(e){e.stopPropagation(),this._open?this._close():this._openPopover()}_positionPopover(){let e=this.renderRoot.querySelector(".trigger");if(!e)return;let t=e.getBoundingClientRect(),i=260,s=window.innerWidth||1024,a=window.innerHeight||768,c=Math.max(8,Math.min(t.left,s-i-8)),p=a-t.bottom,m=t.top,_=p<220&&m>p;this._popStyle=_?`top:${Math.round(t.top-6)}px;left:${Math.round(c)}px;transform:translateY(-100%);`:`top:${Math.round(t.bottom+6)}px;left:${Math.round(c)}px;`}_openPopover(){this._positionPopover(),this._open=!0,this._bindGlobals(!0)}_close(){this._open&&(this._open=!1,this._bindGlobals(!1),this.renderRoot.querySelector(".trigger")?.focus())}disconnectedCallback(){super.disconnectedCallback(),this._bindGlobals(!1)}_bindGlobals(e){e?(document.addEventListener("click",this._onDocClick,!0),document.addEventListener("keydown",this._onKeydown),window.addEventListener("scroll",this._onViewportChange,{capture:!0,passive:!0}),window.addEventListener("resize",this._onViewportChange)):(document.removeEventListener("click",this._onDocClick,!0),document.removeEventListener("keydown",this._onKeydown),window.removeEventListener("scroll",this._onViewportChange,{capture:!0}),window.removeEventListener("resize",this._onViewportChange))}render(){if(!this.text&&!this.docPath)return I;if(!this.text){let t=l(this.hass,"ui.open_documentation","Open documentation");return d`
        <a
          class="trigger"
          data-test="help-doc-link"
          href=${ei(this.docPath)}
          target="_blank"
          rel="noopener noreferrer"
          title=${t}
          aria-label=${t}
          @click=${i=>i.stopPropagation()}
        >${Ma}</a>
      `}let e=this.docPath?d`<a
          class="doc-link"
          data-test="help-doc-link"
          href=${ei(this.docPath)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label=${l(this.hass,"ui.open_documentation","Open documentation")}
        >${l(this.hass,"ui.read_documentation","Read more")} →</a>`:"";return d`
      <button
        class="trigger"
        data-test="help-trigger"
        aria-label=${l(this.hass,"ui.help","Help")}
        aria-expanded=${this._open}
        @click=${t=>this._toggle(t)}
      >${Ma}</button>
      ${this._open?d`<div
              class="popover${this.multiline?" multiline":""}"
              role="dialog"
              data-test="help-popover"
              style=${this._popStyle}
            ><slot>${this.text}</slot>${e}</div>`:""}
    `}};Pe.styles=C`
    :host {
      position: relative;
      display: inline-flex;
      vertical-align: middle;
    }
    /* The trigger is HA's standard help glyph (mdi:help-circle-outline). Size is
       overridable via --ambience-help-size (defaults to a text-relative size for
       inline use; the panel header bumps it to 24px to match HA's toolbar icons),
       colour via --ambience-help-trigger-color (defaults to the muted grey). */
    .trigger {
      all: unset;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--ambience-help-size, 1.25em);
      height: var(--ambience-help-size, 1.25em);
      color: var(--ambience-help-trigger-color, var(--secondary-text-color, #888));
    }
    .trigger:hover {
      color: var(--primary-color, #03a9f4);
    }
    .trigger svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
      display: block;
    }
    .trigger:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
      border-radius: 50%;
    }
    /* Block so it sits on its own line below the help text (not jammed against
       the last word), with a divider rule for separation. */
    a.doc-link {
      display: block;
      margin-top: 0.55rem;
      padding-top: 0.5rem;
      border-top: 1px solid var(--divider-color, #e0e0e0);
      line-height: 1.3;
      color: var(--primary-color, #03a9f4);
      text-decoration: none;
      font-weight: 500;
    }
    a.doc-link:hover {
      text-decoration: underline;
    }
    /* position: fixed (coordinates set in JS from the trigger's rect) so the
       popover escapes the settings modal's overflow:hidden instead of being
       clipped at its edge. */
    .popover {
      position: fixed;
      z-index: 1000;
      width: max-content;
      max-width: 260px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
      padding: 0.6rem 0.7rem;
      font-size: 0.85rem;
      font-weight: 400;
      line-height: 1.45;
      white-space: normal;
      text-align: left;
    }
    .popover.multiline {
      white-space: pre-wrap;
    }
  `,h([f({attribute:!1})],Pe.prototype,"hass",2),h([f()],Pe.prototype,"text",2),h([f({type:Boolean})],Pe.prototype,"multiline",2),h([f()],Pe.prototype,"docPath",2),h([x()],Pe.prototype,"_open",2),h([x()],Pe.prototype,"_popStyle",2),Pe=h([P("ambience-help")],Pe);var He=class extends L{constructor(){super(...arguments);this.items=[];this.muted=!1;this._open=!1;this._onKeydown=e=>{e.key==="Escape"&&this._open&&(this._open=!1)}}_triggerLabel(){return this.label??l(this.hass,"ui.more_actions","More actions")}_select(e,t){t.stopPropagation(),this._open=!1,this.dispatchEvent(new CustomEvent("menu-action",{detail:{id:e},bubbles:!0,composed:!0}))}_renderItems(){return this.items.map(e=>d`
        ${e.dividerBefore?d`<div class="kebab-divider" role="separator"></div>`:I}
        <button
          class="kebab-item ${e.danger?"danger":""}"
          role="menuitem"
          data-action=${e.id}
          @click=${t=>this._select(e.id,t)}
        >
          <ha-icon icon=${e.icon}></ha-icon>
          <span class="kebab-label">${e.label}</span>
        </button>
      `)}_renderTrigger(e){return d`
      <button
        class="kebab-trigger"
        aria-label=${this._triggerLabel()}
        aria-haspopup="menu"
        aria-expanded=${e}
        @click=${t=>{t.stopPropagation(),this._open=!this._open}}
      >
        <ha-icon icon="mdi:dots-vertical"></ha-icon>
      </button>
    `}_renderMenu(){return d`
      ${this._renderTrigger(this._open)}
      ${this._open?d`
            <div
              class="kebab-backdrop"
              @click=${e=>{e.stopPropagation(),this._open=!1}}
            ></div>
            <div class="kebab-menu" role="menu">${this._renderItems()}</div>
          `:I}
    `}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._onKeydown)}disconnectedCallback(){this.removeEventListener("keydown",this._onKeydown),super.disconnectedCallback()}render(){return this._renderMenu()}};He.styles=C`
    :host { position: relative; display: inline-flex; flex: 0 0 auto; }
    .kebab-trigger {
      display: inline-flex; align-items: center; justify-content: center;
      width: 32px; height: 32px; padding: 0;
      border: 0; border-radius: 50%; background: none;
      color: var(--kebab-trigger-color, var(--secondary-text-color, #888));
      cursor: pointer; font: inherit;
    }
    .kebab-trigger:hover { background: var(--secondary-background-color, #f5f5f5); }
    /* Muted: dim the trigger glyph only. The popup keeps full opacity so an
       open menu stays legible even on a disabled/off owner. */
    :host([muted]) .kebab-trigger { opacity: 0.4; }
    .kebab-backdrop { position: fixed; inset: 0; z-index: 10; }
    .kebab-menu {
      position: absolute; top: calc(100% + 4px); right: 0; z-index: 11;
      min-width: 12rem; max-height: 60vh; overflow-y: auto;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #e0e0e0); border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
      padding: 0.35rem;
    }
    .kebab-item {
      display: flex; align-items: center; gap: 0.75rem; width: 100%;
      min-height: 44px; box-sizing: border-box;
      padding: 0.4rem 0.75rem; border: 0; border-radius: 6px;
      background: none; color: var(--primary-text-color, #212121);
      cursor: pointer; font: inherit; font-size: 1rem; text-align: left;
    }
    .kebab-item:hover { background: var(--secondary-background-color, #f5f5f5); }
    .kebab-item.danger { color: var(--error-color, #db4437); }
    .kebab-item ha-icon { color: inherit; flex: 0 0 auto; }
    .kebab-divider {
      height: 1px; margin: 0.35rem 0;
      background: var(--divider-color, #e0e0e0);
    }
  `,h([f({attribute:!1})],He.prototype,"items",2),h([f({attribute:!1})],He.prototype,"hass",2),h([f()],He.prototype,"label",2),h([f({type:Boolean,reflect:!0})],He.prototype,"muted",2),h([x()],He.prototype,"_open",2),He=h([P("ambience-kebab-menu")],He);var at=class extends L{constructor(){super(...arguments);this.kind="matched";this.label="";this._open=!1;this._onDocClick=e=>{e.composedPath().includes(this)||this._close()};this._onKeydown=e=>{e.key==="Escape"&&this._close()}}_toggle(e){e.stopPropagation(),this._open?this._close():this._openPopover()}_openPopover(){this._open=!0,document.addEventListener("click",this._onDocClick,!0),document.addEventListener("keydown",this._onKeydown)}_close(){this._open&&(this._open=!1,document.removeEventListener("click",this._onDocClick,!0),document.removeEventListener("keydown",this._onKeydown))}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this._onDocClick,!0),document.removeEventListener("keydown",this._onKeydown)}render(){return d`
      <button
        type="button"
        class="dot ${this.kind}"
        aria-label=${this.label}
        aria-expanded=${this._open}
        @click=${e=>this._toggle(e)}
      ></button>
      ${this._open?d`<div class="popover" role="tooltip" @click=${e=>e.stopPropagation()}>
            ${this.label}
          </div>`:""}
    `}};at.styles=C`
    :host {
      position: relative;
      display: inline-flex;
    }
    button.dot {
      all: unset;
      display: inline-block;
      box-sizing: border-box;
      cursor: pointer;
      width: 0.55em;
      height: 0.55em;
      border-radius: 50%;
    }
    button.dot:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    button.dot.matched {
      background: var(--success-color, #4caf50);
    }
    button.dot.stale {
      background: transparent;
      border: 1.5px solid var(--secondary-text-color, #888);
    }
    .popover {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      z-index: 30;
      width: max-content;
      max-width: 260px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, #212121);
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
      padding: 0.6rem 0.7rem;
      font-size: 0.85rem;
      font-weight: 400;
      line-height: 1.45;
      white-space: normal;
      text-align: left;
    }
  `,h([f()],at.prototype,"kind",2),h([f()],at.prototype,"label",2),h([x()],at.prototype,"_open",2),at=h([P("ambience-live-dot")],at);function Gd(r){return r.style.pointerEvents="none",r.style.willChange="transform",()=>{r.style.pointerEvents="",r.style.willChange="",r.style.transform=""}}function Bn(r,n,e={}){let t=r.pointerId;try{r.target?.setPointerCapture?.(t)}catch{}let i=e.follow??null,s=r.clientX,a=r.clientY,c=i?Gd(i):null,p=k=>{k.pointerId===t&&(n.onMove(k.clientX,k.clientY),i&&(i.style.transform=`translate(${k.clientX-s}px, ${k.clientY-a}px)`))},m=k=>{k.pointerId===t&&(y(),n.onEnd(k.clientX,k.clientY))},_=k=>{k.pointerId===t&&(y(),n.onCancel())},y=()=>{window.removeEventListener("pointermove",p,!0),window.removeEventListener("pointerup",m,!0),window.removeEventListener("pointercancel",_,!0),c?.()};return window.addEventListener("pointermove",p,!0),window.addEventListener("pointerup",m,!0),window.addEventListener("pointercancel",_,!0),y}function Vn(r,n){let e=document.elementFromPoint?.(r,n)??null;if(!e)return null;for(;e.shadowRoot;){let t=e.shadowRoot.elementFromPoint?.(r,n);if(!t||t===e)break;e=t}return e}var ti=class{constructor(n,e,t={}){this.host=n;this.onReorder=e;this.from=null;this.over=null;this.moved=!1;this._cancelDrag=null;this._locate=t.locate??((i,s)=>this._domLocate(i,s)),n.addController(this)}hostDisconnected(){this._reset()}start(n,e){if(!e.isPrimary||e.button>0)return;this._reset(),this.from=n,this.moved=!1,this.host.requestUpdate();let t=e.target?.closest("[data-drag-index]");this._cancelDrag=Bn(e,{onMove:(i,s)=>this._hover(this._locate(i,s)),onEnd:(i,s)=>this.drop(this._locate(i,s)),onCancel:()=>this.end()},{follow:t})}_hover(n){if(this.from===null)return;let e=n===null||n===this.from?null:n;e!==null&&(this.moved=!0),this.over!==e&&(this.over=e,this.host.requestUpdate())}drop(n){let e=this.from;this._reset(),!(e===null||n===null||e===n)&&this.onReorder(e,n)}end(){this._reset()}_domLocate(n,e){let t=this.host.renderRoot,s=(t?.elementFromPoint?t.elementFromPoint(n,e):Vn(n,e))?.closest?.("[data-drag-index]");if(!s)return null;let a=Number(s.getAttribute("data-drag-index"));return Number.isNaN(a)?null:a}_reset(){this._cancelDrag?.(),this._cancelDrag=null;let n=this.from!==null||this.over!==null;this.from=null,this.over=null,n&&this.host.requestUpdate()}};function za(r){return r.normalize("NFC").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)}function Yd(r,n){let e=za(r),t=za(n);if(t.length===0)return!0;for(let i=0;i+t.length<=e.length;i++)if(t.every((s,a)=>e[i+a]===s))return!0;return!1}function Pt(r,n){let e=r?.states?.[n]?.attributes?.friendly_name;if(typeof e=="string"&&e)return e;let t=r?.entities?.[n];if(typeof t?.name=="string"&&t.name)return t.name;if(typeof t?.original_name=="string"&&t.original_name)return t.original_name;let i=t?.device_id?r?.devices?.[t.device_id]:void 0;return typeof i?.name_by_user=="string"&&i.name_by_user?i.name_by_user:typeof i?.name=="string"&&i.name?i.name:n}function Oa(r,n){let e=Pt(r,n);if(!r)return e;let t=zn(r,n),i=t?r.areas?.[t]?.name??"":"";return!i||Yd(e,i)?e:`${i} \xB7 ${e}`}function W(r,n){r.dispatchEvent(new CustomEvent("value-changed",{detail:{value:n},bubbles:!0,composed:!0}))}function Rt(r,n){r.dispatchEvent(new CustomEvent("render-invalid-changed",{detail:{error:n},bubbles:!0,composed:!0}))}var Qd=[{name:"duration",selector:{duration:{enable_day:!1}}}];function Ti(r){return!!r&&(r.h!==0||r.m!==0||r.s!==0)}function ii(r,n){return Ti(r)&&n==="less_than"?"less_than":void 0}function Pi(r){return r==="less_than"?"<":"\u2265"}var lt=class extends L{constructor(){super(...arguments);this.value=null;this.mode="at_least"}willUpdate(e){(e.has("hass")||this._modeSchema===void 0)&&(this._modeSchema=[{name:"for_mode",required:!0,selector:{select:{mode:"dropdown",options:this._modeOptions()}}}])}get _d(){return this.value??{h:0,m:0,s:0}}_emit(e,t){this.value=e,this.mode=t,W(this,{...e,mode:t})}_setDuration(e){this._emit(e,this.mode)}_setMode(e){this._emit(this._d,e)}_modeOptions(){return[{value:"at_least",label:l(this.hass,"ui.for_at_least","at least")},{value:"less_than",label:l(this.hass,"ui.for_less_than","less than")}]}_renderMode(){if(customElements.get("ha-form"))return d`<ha-form
        class="for-mode"
        .hass=${this.hass}
        .schema=${this._modeSchema}
        .data=${{for_mode:this.mode}}
        .computeLabel=${()=>""}
        @value-changed=${t=>{t.stopPropagation(),t.detail.value.for_mode&&this._setMode(t.detail.value.for_mode)}}
      ></ha-form>`;let e=this._modeOptions();return d`<select
      class="for-mode"
      @change=${t=>this._setMode(t.target.value)}
    >
      ${e.map(t=>d`<option value=${t.value} ?selected=${t.value===this.mode}>${t.label}</option>`)}
    </select>`}render(){if(customElements.get("ha-form")){let i=this._d;return d`${this._renderMode()}<ha-form
        data-field="for"
        .hass=${this.hass}
        .schema=${Qd}
        .data=${{duration:{hours:i.h,minutes:i.m,seconds:i.s}}}
        .computeLabel=${()=>""}
        @value-changed=${s=>{s.stopPropagation();let a=s.detail.value.duration;this._setDuration({h:a?.hours??0,m:a?.minutes??0,s:a?.seconds??0})}}
      ></ha-form>`}let e=this._d,t=i=>d`<input type="number" min="0" step="1"
      .value=${String(e[i])}
      @change=${s=>this._setDuration({...e,[i]:Math.max(0,Math.trunc(Number(s.target.value)||0))})} />`;return d`${this._renderMode()}<div class="for-row" data-field="for">
      ${t("h")}<span>:</span>${t("m")}<span>:</span>${t("s")}
    </div>`}};lt.styles=C`
    /* flex-wrap lets the mode dropdown + the h:m:s duration widget stack
       onto a second line on a narrow (mobile) column instead of spilling
       past the form's right edge; on a wide column they stay side-by-side. */
    :host { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem; }
    .for-row { display: flex; gap: 0.25rem; align-items: center; }
    .for-row input[type='number'] { width: 3.5rem; }
    select.for-mode {
      padding: 0.25rem; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; background: var(--card-background-color, #fff);
      color: inherit;
    }
  `,h([f({attribute:!1})],lt.prototype,"hass",2),h([f({attribute:!1})],lt.prototype,"value",2),h([f({attribute:!1})],lt.prototype,"mode",2),lt=h([P("ambience-for-duration")],lt);function Ni(r,n,e){if(n&&e){let t=e[n]?.fields?.[r];if(t&&typeof t=="object"){let i=t.name;if(typeof i=="string"&&i)return i}}return re(r)}function Jn(r,n,e){return r.name?.trim()?r.name:n??l(e,"ui.new_scene_default","New scene")}function ri(r,n,e){return n==null?l(e.hass,"ui.summary_any_paren","(any)"):r==="time_of_day"?er(n,e):r==="day"?ec(n,e):r==="weather"?rc(n,e):r==="sun"?sc(n,e):r==="state"?ls(n,e):r==="script"?Zd(n,e):r==="people"?Xd(n,e):r==="occupancy"?oc(n,e):r==="unavailable"?hc(n,e):r==="lux"?pc(n,e):r==="template"?Jd(n,e):String(n)}function Jd(r,n={}){return r===null?l(n.hass,"ui.summary_any_paren","(any)"):typeof r!="object"||typeof r.template!="string"?String(r):r.template}function Zd(r,n={}){if(r===null)return l(n.hass,"ui.summary_any_paren","(any)");if(typeof r!="object"||typeof r.script!="string")return String(r);let e=Di(n,r.script),t=r.args??{},i=Object.keys(t).sort();if(i.length===0)return e;let s=i.map(a=>`${rs(n.hass,r.script,a)}: ${dt(n.hass,t[a])}`).join(", ");return`${e} (${s})`}function rs(r,n,e){let t=n.replace(/^script\./,""),s=r?.services?.script?.[t]?.fields?.[e]?.name;return typeof s=="string"&&s?s:re(e)}function Di(r,n){let t=r.hass?.states?.[n]?.attributes?.friendly_name;if(typeof t=="string"&&t)return t;let i=n.indexOf("."),s=i>=0?n.slice(i+1):n;return s.charAt(0).toUpperCase()+s.slice(1)}function Fa(r,n){return r==="home"?l(n.hass,"people_summary.home","Home"):Di(n,r)}function Xd(r,n={}){if(r==null)return l(n.hass,"ui.summary_any","any");let e=r.where??"home";if(Array.isArray(r.who)&&r.who.length===1){let a=Di(n,r.who[0]),p=r.quant==="nobody"!=!!r.negate?l(n.hass,"people_summary.is_not_at","is not at"):l(n.hass,"people_summary.is_at","is at"),m=`${a} ${p} ${Fa(e,n)}`;return r.for&&Ii(r.for)?`${m} ${l(n.hass,"ui.for_prefix","for")} ${Pi(r.for_mode)}${Qn(r.for)}`:m}let t,i=r.negate?l(n.hass,"people_summary.is_not_at","is not at"):l(n.hass,"people_summary.is_at","is at");if(Array.isArray(r.who)){let a=r.quant??"any",c=a==="any"?l(n.hass,"ui.people_mode_any","Any of:"):a==="everyone"?l(n.hass,"ui.people_mode_all","All of:"):l(n.hass,"ui.people_mode_none","None of:"),p=r.who.map(m=>Di(n,m)).join(", ");t=`${c} (${p})`,a==="everyone"&&(i=r.negate?l(n.hass,"people_summary.all_of_not_at","is not at"):l(n.hass,"people_summary.all_of_at","is at"))}else{let a=r.quant??"any";a==="nobody"?t=l(n.hass,"ui.people_mode_nobody","Nobody"):a==="any"?t=l(n.hass,"ui.people_mode_anybody","Anybody"):(t=l(n.hass,"ui.people_mode_everybody","Everybody"),i=r.negate?l(n.hass,"people_summary.everyone_not_at","is not at"):l(n.hass,"people_summary.everyone_at","is at"))}let s=`${t} ${i} ${Fa(e,n)}`;return r.for&&Ii(r.for)?`${s} ${l(n.hass,"ui.for_prefix","for")} ${Pi(r.for_mode)}${Qn(r.for)}`:s}function ec(r,n={}){if(r===null)return l(n.hass,"day_summary.any","any");let e=r.include??[],t=r.exclude??[],i=e.length===0?l(n.hass,"day_summary.any_day","any day"):e.map(a=>ja(a,n)).join(", ");if(t.length===0)return i;let s=l(n.hass,"day_summary.except","except");return`${i} (${s} ${t.map(a=>ja(a,n)).join(", ")})`}function es(r,n,e){return l(r,"day_summary.date","{month} {day}",{month:$n(r,n),day:String(e)})}function ja(r,n){switch(r.kind){case"weekday":return r.days.map(e=>xn(n.hass,e)).join("/");case"day_of_month":return`${l(n.hass,"day_summary.day_prefix","day")} ${r.days}`;case"date":return es(n.hass,r.month,r.day);case"date_range":return`${es(n.hass,r.from.month,r.from.day)} \u2192 ${es(n.hass,r.to.month,r.to.day)}`;case"last_day":return l(n.hass,"day_summary.last_day","last day");case"workday":return l(n.hass,"day_summary.workday","workday");case"holiday":return l(n.hass,"day_summary.holiday","holiday");case"first_workday":return l(n.hass,"day_summary.first_workday","first workday");case"last_workday":return l(n.hass,"day_summary.last_workday","last workday")}}function ss(r){return typeof r=="string"?r:typeof r=="number"||typeof r=="boolean"?String(r):JSON.stringify(r)}var tc=["entity_id","device_id","area_id","label_id","floor_id"],qa=2;function ic(r){if(!r||typeof r!="object"||Array.isArray(r))return null;let n=r;if(!Object.keys(n).every(i=>tc.includes(i)))return null;let e=n.entity_id,t=typeof e=="string"?[e]:Array.isArray(e)?e.filter(i=>typeof i=="string"):[];return t.length?t:null}function dt(r,n){let e=ic(n);if(!e)return ss(n);let t=e.slice(0,qa).map(a=>Di({hass:r},a)),i=e.length-qa;return`[${i>0?`${t.join(", ")} +${i} more`:t.join(", ")}]`}function Zn(r){if(!(!r||typeof r!="object")){for(let n of Object.values(r))if(n&&typeof n=="object"){let e=n.unit_of_measurement;if(typeof e=="string"&&e)return e}}}function nc(r){return r.split(/[\s_-]+/).filter(n=>n!=="").map(n=>n.charAt(0).toUpperCase()+n.slice(1).toLowerCase()).join(" ")}function rc(r,n={}){if(r===null)return l(n.hass,"ui.summary_any","any");let e=new Map((n.weatherGroups??[]).map(a=>[a.id,a.label])),t=(r.groups??[]).map(a=>e.get(a)??nc(a)).join("/"),i=(r.thresholds??[]).map(a=>`${wi(n.hass,a.attribute)} ${ae(n.hass,a.op)} ${a.value}`).join(", "),s=[t,i].filter(a=>a!=="");return s.length===0?l(n.hass,"ui.summary_any","any"):s.join(", ")}function sc(r,n={}){if(r===null)return l(n.hass,"ui.summary_any","any");let e=[],t=r.elevation;t&&(t.min!=null&&t.max!=null?e.push(`${t.min}\xB0\u2013${t.max}\xB0`):t.min!=null?e.push(`\u2265${t.min}\xB0`):t.max!=null&&e.push(`\u2264${t.max}\xB0`));let i=r.azimuth;if(i){i.sectors?.length&&e.push(i.sectors.map(s=>Kt(n.hass,s)).join("/"));for(let s of i.ranges??[])e.push(`${s.from}\xB0\u2013${s.to}\xB0`)}return e.length===0?l(n.hass,"ui.summary_any","any"):e.join(", ")}function Xn(r,n){return Oa(r.hass,n)}function os(r,n,e,t={}){let i=t.negate?l(r.hass,"condition_summary.is_not","is not"):l(r.hass,"condition_summary.is","is");if(n.length===1)return`${n[0]} ${i} ${e}`;let s=t.all===!0,a=s?l(r.hass,"condition_summary.all_of","All of"):l(r.hass,"condition_summary.any_of","Any of"),c=t.negate?l(r.hass,"condition_summary.are_not","are not"):l(r.hass,"condition_summary.are","are");return`${a} (${n.join(", ")}) ${s?c:i} ${e}`}function oc(r,n={}){if(r==null||!r.sensors?.length)return l(n.hass,"ui.summary_any","any");let e=r.sensors.map(m=>Xn(n,m)),t=r.quant==="all",i=t&&e.length>1,s=i?l(n.hass,"occupancy_summary.clear_all","clear"):l(n.hass,"occupancy_summary.clear","clear"),a=i?l(n.hass,"occupancy_summary.detected_all","detected"):l(n.hass,"occupancy_summary.detected","detected"),c=r.occupied===!1?s:a,p=os(n,e,c,{all:t,negate:r.negate});return r.for&&Ii(r.for)?`${p} ${l(n.hass,"ui.for_prefix","for")} ${Pi(r.for_mode)}${Qn(r.for)}`:p}function ac(r,n){if(n==null||typeof n!="object")return!1;if(r==="occupancy"||r==="lux")return!!n.negate;if(r==="people"){let e=n;return!!e.negate&&Array.isArray(e.who)&&e.who.length===1}return!1}function lc(r){return{...r,negate:!1}}function ts(r){if(r.kind==="and"||r.kind==="or"){let n=r.items.map(ts);return n.length===1?n[0]:{...r,items:n}}return r.kind==="not"?{...r,item:ts(r.item)}:r}function Ri(r){if(r.kind==="is_not")return r.for&&Ii(r.for)?null:{...r,kind:"is"};if(r.kind==="not"){let n=r.item.kind;return n==="is"||n===">"||n===">="||n==="<"||n==="<="||n==="and"||n==="or"?r.item:null}if(r.kind==="or"){let n=[];for(let e of r.items){let t=Ri(e);if(!t)return null;n.push(t)}return n.length===1?n[0]:{kind:"and",items:n}}return null}function dc(r,n){let e=ni("state",r,n);return(r.kind==="and"||r.kind==="or")&&r.items.length>1?`(${e})`:e}function Kn(r,n,e){let t=[],i=[];for(let _ of r.items){let y=Ri(_);y?i.push(y):t.push(_)}let s=` ${ae(n.hass,"or")} `,a=t.map(_=>is(_,n)).join(s),c="";if(i.length){let _=i.length===1?i[0]:{kind:"and",items:i};c=`${l(n.hass,"blocker_summary.until","until")} ${dc(_,n)}`}let p=[a,c].filter(_=>_!=="").join(s),m=t.length+(i.length?1:0);return e&&m>1?`(${p})`:p}function Gn(r,n){if(r.kind==="is"||r.kind==="is_not"||r.kind===">"||r.kind===">="||r.kind==="<"||r.kind==="<=")return Yn(r,n,!1);if(r.kind==="and"){let e=` ${ae(n.hass,"and")} `;return r.items.map(t=>is(t,n)).join(e)}if(r.kind==="or")return Kn(r,n,!1);if(r.kind==="not"){let e=r.item;return e.kind==="is"?Yn(e,n,!0):`${ae(n.hass,"not")} ${is(e,n)}`}return""}function is(r,n){return r.kind==="or"?Kn(r,n,!0):r.kind==="and"?`(${Gn(r,n)})`:Gn(r,n)}function cc(r,n,e){let t=ts(r);if(t.kind==="and"){let s=[],a=[];for(let m of t.items){let _=Ri(m);_?a.push(_):s.push(m)}let c=[];if(s.length>0){let m=s.length===1?s[0]:{kind:"and",items:s};c=[m.kind==="or"?Kn(m,n,!e):Gn(m,n)]}let p=a.map(m=>ni("state",m,n));return{guards:c,releases:p}}if(t.kind==="or"){let s=Ri(t);return s?{guards:[],releases:[ni("state",s,n)]}:{guards:[Kn(t,n,!e)],releases:[]}}let i=Ri(t);return i?{guards:[],releases:[ni("state",i,n)]}:{guards:[Gn(t,n)],releases:[]}}var uc=new Set(["occupancy","people","state","lux","unavailable","script","template","day","time_of_day","weather"]);function ni(r,n,e){let t=ri(r,n,e);return uc.has(r)?t:`${ue(e.hass,r)}: ${t}`}function Ba(r,n={}){let e=l(n.hass,"blocker_summary.block","Block"),t=Object.keys(r.when).filter(y=>r.when[y]!=null);if(n.priorities){let y=n.priorities;t=t.sort((k,E)=>{let H=y.get(k),O=y.get(E);return H===void 0&&O===void 0?0:(O??-1/0)-(H??-1/0)})}let i=[],s=[];for(let y of t){let k=r.when[y];if(y==="state"){let E=cc(k,n,t.length===1);s.push(...E.guards),i.push(...E.releases);continue}ac(y,k)?i.push(ni(y,lc(k),n)):s.push(ni(y,k,n))}let a=l(n.hass,"blocker_summary.until","until"),c=` ${l(n.hass,"blocker_summary.or","or")} `,p=` ${l(n.hass,"blocker_summary.and","and")} `,m=i.join(c),_=s.join(p);if(i.length&&s.length){let y=l(n.hass,"blocker_summary.while_lead","While"),k=l(n.hass,"blocker_summary.block_mid","block");return`${y} ${_}, ${k} ${a} ${m}`}if(i.length)return`${e} ${a} ${m}`;if(s.length){let y=l(n.hass,"blocker_summary.while","while");return`${e} ${y} ${_}`}return`${e} ${l(n.hass,"blocker_summary.always","always")}`}function hc(r,n={}){if(r==null||!r.entities?.length)return l(n.hass,"ui.summary_any","any");let e=r.entities.map(i=>Xn(n,i)),t=l(n.hass,"unavailable_summary.unavailable","unavailable");return os(n,e,t)}function as(r,n,e="any lux"){return r!=null&&n!=null?`${r}\u2013${n} lx`:n!=null?`<${n} lx`:r!=null?`\u2265${r} lx`:e}function pc(r,n={}){if(r==null||!r.sensors?.length)return l(n.hass,"ui.summary_any","any");let e=r.sensors.map(i=>Xn(n,i)),t=r.range!=null?rt(n.hass,r.range,n.luxRanges?.custom??{}):as(r.min,r.max);return os(n,e,t,{all:r.quant==="all",negate:r.negate})}function ls(r,n={}){return r==null?l(n.hass,"ui.summary_any","any"):ns(r,n)}function Yn(r,n,e){let t=ae(n.hass,e?"is_negated":r.kind),i=Xn(n,r.entity_id),s=n.hass?.states?.[r.entity_id],c=r.kind!=="is"&&r.kind!=="is_not"?r.states[0]??"":r.states.map(_=>nt(n.hass,s,r.attribute,_)).join("/"),m=`${r.attribute?`${i}.${bn(n.hass,s,r.attribute)}`:i} ${t} ${c}`;return r.for&&Ii(r.for)?`${m} ${l(n.hass,"ui.for_prefix","for")} ${Pi(r.for_mode)}${Qn(r.for)}`:m}function ns(r,n){if(r.kind==="is"||r.kind==="is_not"||r.kind===">"||r.kind===">="||r.kind==="<"||r.kind==="<=")return Yn(r,n,!1);if(r.kind==="and"||r.kind==="or"){let e=` ${ae(n.hass,r.kind)} `;return r.items.map(t=>Ua(t,n)).join(e)}if(r.kind==="not"){let e=r.item;return e.kind==="is"?Yn(e,n,!0):`${ae(n.hass,"not")} ${Ua(e,n)}`}return""}function Ua(r,n){return r.kind==="and"||r.kind==="or"?`(${ns(r,n)})`:ns(r,n)}function Ii(r){return r.h>0||r.m>0||r.s>0}function Qn(r){let n=[];return r.h&&n.push(`${r.h}h`),r.m&&n.push(`${r.m}m`),r.s&&n.push(`${r.s}s`),n.length?n.join(" "):"0s"}function er(r,n){if(r===null)return l(n.hass,"ui.summary_any","any");let e=Array.isArray(r)?r:[r],t=n.periods?.custom??{};return e.map(i=>"period"in i?Ie(n.hass,i.period,t):`${Wa(i.from,n)} \u2192 ${Wa(i.to,n)}`).join(", ")}function Wa(r,n){if(r.kind==="time")return`${String(r.hh).padStart(2,"0")}:${String(r.mm).padStart(2,"0")}`;let e=we(n.hass,r.anchor),t=e;if(r.offset_min!==0){let i=Math.abs(r.offset_min),s=i%60===0?`${i/60}${l(n.hass,"ui.unit_hour_abbr","h")}`:`${i}${l(n.hass,"ui.unit_min_abbr","m")}`;t=`${e}${r.offset_min<0?"-":"+"}${s}`}if(r.clamp){let i=r.clamp.dir==="not_before"?l(n.hass,"ui.clamp_not_before","not before"):l(n.hass,"ui.clamp_not_after","not after"),s=`${String(r.clamp.hh).padStart(2,"0")}:${String(r.clamp.mm).padStart(2,"0")}`;t=`${t} (${i} ${s})`}return t}function mc(r,n){return Vt(r.service,n.exposedActions,()=>n.schemas?.[r.service]?.name?.trim()||wn(n.hass,r.service))}function _c(r,n){let e=r.entity_ids.length;if(e===0)return l(n.hass,"ui.no_targets","(no targets)");let t=new Set;for(let s of r.entity_ids){let a=s.indexOf(".");a>0&&t.add(s.slice(0,a))}let i=String(e);if(t.size===1){let s=[...t][0];return e===1?l(n.hass,"ui.count_domain_target_one","{n} {domain}",{n:i,domain:s}):l(n.hass,"ui.count_domain_target_other","{n} {domain}s",{n:i,domain:s})}return e===1?l(n.hass,"ui.count_target_one","{n} target",{n:i}):l(n.hass,"ui.count_target_other","{n} targets",{n:i})}function Va(r,n){let e=mc(r,n),t=_c(r,n),i=Object.entries(r.params).filter(([,s])=>s!=null&&s!=="").map(([s,a])=>`${Ni(s,r.service,n.schemas)}: ${dt(n.hass,a)}`).join(", ");return i?`${e}: ${t}, ${i}`:`${e}: ${t}`}var X=class extends L{constructor(){super(...arguments);this.scenes=[];this.availableActions=[];this.schemas={};this.categories=[];this.filterCategory="";this.collapsedCategories=[];this.liveSuppressed=!1;this._drag=new ti(this,(e,t)=>this._emit("reorder-scenes",{from:e,to:t}));this._expanded=new Set}willUpdate(e){e.has("scenes")&&(this._expanded=new Set)}_renderSectionHeader(e,t,i){return d`<div
      class="category-section-header"
      style=${Rn(e.color)}
      @click=${()=>this._emit("toggle-category-collapse",{categoryId:e.id})}
    >
      <span class="category-chevron ${t?"open":""}" aria-hidden="true">▶</span>
      ${e.icon?d`<ha-icon icon=${e.icon}></ha-icon>`:""}
      <span>${e.name}</span>
      ${Un(this.hass,i.map(([,s])=>s))}
      <ambience-kebab-menu
        class="category-kebab"
        .hass=${this.hass}
        @click=${s=>s.stopPropagation()}
        .items=${[{id:"run",label:l(this.hass,"ui.run","Run"),icon:"mdi:play"},{id:"traces",label:l(this.hass,"ui.view_traces","View traces"),icon:"mdi:transit-connection-variant"},{id:"simulate",label:l(this.hass,"ui.simulate","Simulate"),icon:"mdi:flask-outline"},{id:"auto",label:l(this.hass,"ui.auto_triggers_section","Auto-triggers"),icon:"mdi:flash-auto"},{id:"download",label:l(this.hass,"ui.download_diagnostics","Download diagnostics"),icon:"mdi:download"}]}
        @menu-action=${s=>this._onCategoryMenu(e,s.detail.id)}
      ></ambience-kebab-menu>
    </div>`}_sections(){let e=this.scenes.map((i,s)=>[s,i]);if(this.filterCategory!=="")return[{category:this.categories.find(i=>i.id===this.filterCategory),rows:e.filter(([,i])=>i.category===this.filterCategory)}];let t=new Map;for(let[i,s]of e){let a=t.get(s.category)??[];a.push([i,s]),t.set(s.category,a)}return[...t.entries()].map(([i,s])=>({category:this.categories.find(a=>a.id===i),rows:s})).sort((i,s)=>(i.category?.name??"").localeCompare(s.category?.name??""))}_emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}_priorityMap(){let e=this.conditions;return(!this._priorityOfCache||this._priorityOfCache.src!==e)&&(this._priorityOfCache={src:e,map:new Map((e??[]).map(t=>[t.name,t.priority]))}),this._priorityOfCache.map}_whenKeys(e){let t=this._priorityMap();return Object.keys(e.when).filter(i=>e.when[i]!=null).sort((i,s)=>(t.get(s)??-1/0)-(t.get(i)??-1/0))}_whenSummary(e){let t=this._whenKeys(e);return t.length===0?l(this.hass,"ui.summary_always","Always"):t.map((i,s)=>{let a=ue(this.hass,i),c=ri(i,e.when[i],{hass:this.hass,periods:this.periods,luxRanges:this.luxRanges,weatherGroups:this.weatherConfig?.groups});return d`${s===0?"":", "}<strong>${a}:</strong> ${c}`})}_blockerSummary(e){return Ba(e,{hass:this.hass,periods:this.periods,luxRanges:this.luxRanges,weatherGroups:this.weatherConfig?.groups,priorities:this._priorityMap()})}_whenStacked(e){let t=this._whenKeys(e);return t.length===0?d`<div class="condition-line">
        ${l(this.hass,"ui.summary_always","Always")}
      </div>`:t.map(i=>{let s=ue(this.hass,i),a=ri(i,e.when[i],{hass:this.hass,periods:this.periods,luxRanges:this.luxRanges,weatherGroups:this.weatherConfig?.groups});return d`<div class="condition-line">
        <strong>${s}:</strong> ${a}
      </div>`})}_actionCountLabel(e){let t=e.actions.length,i=t===1?l(this.hass,"ui.action_singular","action"):l(this.hass,"ui.action_plural","actions");return`${t} ${i}`}_toggleScene(e){let t=new Set(this._expanded);t.has(e)?t.delete(e):t.add(e),this._expanded=t}_entityName(e){return Pt(this.hass,e)}_actionParamsString(e){return Object.entries(e.params).filter(([,t])=>t!=null&&t!=="").map(([t,i])=>`${Ni(t,e.service,this.schemas)}: ${dt(this.hass,i)}`).join(", ")}_actionLabel(e){return Vt(e.service,this.availableActions,()=>this.schemas[e.service]?.name?.trim()||wn(this.hass,e.service))}_onCategoryMenu(e,t){t==="run"?this._emit("apply-category",{categoryId:e.id}):t==="traces"?this._emit("show-traces",{category:e.id}):t==="simulate"?this._emit("show-simulator",{category:e.id}):t==="auto"?this._emit("show-auto-triggers",{category:e.id}):t==="download"&&this._emit("download-diagnostics",{category:e.id})}_onSceneMenu(e,t){t==="edit"?this._emit("edit-scene",{index:e}):t==="duplicate"?this._emit("duplicate-scene",{index:e}):t==="run"?this._emit("run-scene-actions",{index:e}):t==="delete"&&this._emit("delete-scene",{index:e})}_liveDot(e,t){if(this.liveSuppressed||!this.scope||!this.live)return"";let i=this.live.get(Ge(this.scope,t.category));if(!i)return"";if(i.matched===e){let s=l(this.hass,"ui.scene_live","Live now \u2014 this scene currently matches and is applied");return d`<ambience-live-dot kind="matched" .label=${s}></ambience-live-dot>`}if(i.applied===e){let s=l(this.hass,"ui.scene_applied_stale","Still applied \u2014 this scene's actions are in effect but it no longer matches");return d`<ambience-live-dot kind="stale" .label=${s}></ambience-live-dot>`}return""}_problemFlag(e){let t=qn(e);if(!t.severity)return"";let i=[];return t.shadowed&&i.push(l(this.hass,"ui.shadowed","Never fires \u2014 shadowed by an earlier scene.")),t.missing.length&&i.push(`${l(this.hass,"ui.problem_missing","Missing or disabled in Home Assistant:")} ${t.missing.join(", ")}`),t.overlap.length&&i.push(`${l(this.hass,"ui.problem_overlap","Controlled by multiple groups:")} ${t.overlap.join(", ")}`),t.configIssues.length&&i.push(`${l(this.hass,"ui.problem_config","Configuration problems:")} ${t.configIssues.map(s=>Na(this.hass,s)).join(", ")}`),d`<ambience-problem-flag
      .severity=${t.severity}
      .details=${i}
      .summary=${i.join(`
`)}
    ></ambience-problem-flag>`}_renderRow(e,t,i){let s=l(this.hass,"ui.unpin","Unpin (return to automatic order)"),a=t.enabled===!1,c=a?l(this.hass,"ui.enable_scene","Enable scene"):l(this.hass,"ui.disable_scene","Disable scene"),p=!!t.description?.trim();return d`
      <li
        data-drag-index=${e}
        class="${this._drag.over===e?"drag-over ":""}${this._drag.from===e?"dragging ":""}${a?"disabled":""}"
      >
        <span class="lead">
          ${t.pinned?d`<button
                class="pin"
                title=${s}
                aria-label=${s}
                @pointerdown=${m=>this._drag.start(e,m)}
                @click=${m=>{if(m.stopPropagation(),this._drag.moved){this._drag.moved=!1;return}this._emit("unpin-scene",{index:e})}}
              >
                📌
              </button>`:d`<span
                class="handle"
                title=${l(this.hass,"ui.drag_to_reorder","Drag to reorder")}
                @pointerdown=${m=>this._drag.start(e,m)}
                >⠿</span
              >`}
        </span>
        <span class="idx">${i}</span>
        <span class="warn-slot">${this._problemFlag(t)||this._liveDot(e,t)}</span>
        <div class="body" @click=${()=>this._toggleScene(e)}>
          <div class="name">
            ${Jn(t,l(this.hass,"ui.scene_n","Scene {n}").replace("{n}",String(i)))}
            ${p&&!this._expanded.has(e)?d`<ambience-help
                    class="name-help"
                    .hass=${this.hass}
                    multiline
                    .text=${t.description}
                  ></ambience-help>`:""}
          </div>
          <div class="summary">
            ${this._expanded.has(e)?"":t.actions.length===0?this._blockerSummary(t):d`${this._whenSummary(t)} ·
                    <span class="action-count"
                      >${this._actionCountLabel(t)}</span
                    >${t.apply==="always"?d` ·
                          <span class="apply-every" data-test="apply-every"
                            >${l(this.hass,"ui.apply_on_every_match","Apply on every match")}</span
                          >`:""}`}
          </div>
          ${this._expanded.has(e)?d`
                <div class="scene-detail">
                  ${p?d`<div class="scene-description">${t.description}</div>`:""}
                  ${this._whenStacked(t)}
                  ${t.actions.length===0?d`<div class="noop-detail">
                        ${this._blockerSummary(t)}
                      </div>`:d`<div class="actions-detail">
                        ${t.actions.map(m=>{let _=this._actionParamsString(m),y=this._actionLabel(m),k=_?`${y} \xB7 ${_}`:y;return d`
                            <div class="actions-detail-item">
                              <div class="action-header">${k}</div>
                              ${m.entity_ids.length===0?d`<div class="no-targets">
                                    ${l(this.hass,"ui.no_targets","(no targets)")}
                                  </div>`:d`<ul class="entity-list">
                                    ${m.entity_ids.map(E=>d`<li>${this._entityName(E)}</li>`)}
                                  </ul>`}
                            </div>
                          `})}
                      </div>
                      ${t.apply==="always"?d`<div class="apply-every-detail" data-test="apply-every-detail">
                            ${l(this.hass,"ui.apply_on_every_match","Apply on every match")}
                          </div>`:""}`}
                </div>
              `:""}
        </div>
        <button
          class="toggle"
          @click=${m=>{m.stopPropagation(),this._emit("toggle-scene-enabled",{index:e,enabled:a})}}
          title=${c}
          aria-label=${c}
        >
          <ha-icon
            icon=${a?"mdi:toggle-switch-off-outline":"mdi:toggle-switch"}
          ></ha-icon>
        </button>
        <ambience-kebab-menu
          class="row-kebab"
          .hass=${this.hass}
          .label=${l(this.hass,"ui.scene_actions","Scene actions")}
          .items=${[{id:"edit",label:l(this.hass,"ui.edit","Edit"),icon:"mdi:pencil"},{id:"duplicate",label:l(this.hass,"ui.duplicate","Duplicate"),icon:"mdi:content-duplicate"},{id:"run",label:l(this.hass,"ui.run_actions","Run actions"),icon:"mdi:play"},{id:"delete",label:l(this.hass,"ui.title_delete","Delete"),icon:"mdi:delete",danger:!0,dividerBefore:!0}]}
          @menu-action=${m=>this._onSceneMenu(e,m.detail.id)}
        ></ambience-kebab-menu>
      </li>
    `}render(){let e=this._sections().filter(i=>i.rows.length>0);if(e.length===0){let i=this.filterCategory?{category:this.filterCategory}:{};return d`
        <p class="empty">
          ${l(this.hass,"ui.no_scenes_yet","No scenes yet.")}
        </p>
        <button class="add" @click=${()=>this._emit("add-scene",i)}>
          ${l(this.hass,"ui.add_scene","+ Add scene")}
        </button>
      `}let t=this.categories.length>0;return d`
      ${e.map(i=>{let s=!!i.category&&this.collapsedCategories.includes(i.category.id);return d`
          <div class="category-section">
            ${t&&i.category?this._renderSectionHeader(i.category,!s,i.rows):""}
            ${s?"":d`
                  <ul>
                    ${i.rows.map(([a,c],p)=>this._renderRow(a,c,p+1))}
                  </ul>
                  <button
                    class="add"
                    @click=${()=>this._emit("add-scene",{category:i.category?.id})}
                  >
                    ${l(this.hass,"ui.add_scene","+ Add scene")}
                  </button>
                `}
          </div>
        `})}
    `}};X.styles=C`
    :host {
      display: block;
    }
    .empty {
      color: var(--secondary-text-color, #888);
      padding: 1rem;
      text-align: center;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    li {
      display: flex;
      /* Top-align so the drag handle, number, toggle and kebab stay in line
         with the scene name when the card is expanded (the body grows tall with
         the condition summary + action detail); centering would float them down
         beside the action row. */
      align-items: flex-start;
      gap: 0.25rem;
      padding: 0.75rem 1rem;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      margin-bottom: 0.5rem;
      background: var(--card-background-color, #fff);
    }
    li.drag-over {
      border-color: var(--primary-color, #03a9f4);
    }
    li.dragging {
      opacity: 0.8;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
      position: relative;
      z-index: 1000;
    }
    li.disabled .body,
    li.disabled .idx {
      opacity: 0.5;
    }
    .toggle {
      padding: 0.25rem 0.5rem;
    }
    .toggle ha-icon {
      --mdc-icon-size: 36px;
    }
    .handle {
      cursor: grab;
      color: var(--secondary-text-color, #888);
      user-select: none;
      /* The ⠿ glyph (not the whole lead slot) is the grab handle, so the pin
         button beside it stays tappable. touch-action:none suppresses the
         browser's touch panning so a drag on a phone reorders, not scrolls. */
      touch-action: none;
    }
    .handle:active {
      cursor: grabbing;
    }
    .idx {
      /* Tabular figures keep the number column aligned (the reason this was once
         monospace) while sharing the scene name's font and metrics, so the
         number, name and live dot sit on one line under the row's top
         alignment — no per-element nudging. */
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color, #888);
      margin-right: 0.25rem;
      /* Wide enough for two digits — we don't expect >99 scenes. */
      min-width: 1.4em;
      text-align: right;
    }
    .body {
      flex: 1;
      /* A flex item won't shrink below its content's intrinsic width unless
         min-width is overridden — without this, a long unbreakable token in the
         summary (e.g. an entity id like binary_sensor.bathroom_1_shower_presence)
         forces the body wider than the card, pushing the toggle + kebab off the
         right edge. overflow-wrap lets those tokens break so the text wraps
         inside the card instead of overflowing (it inherits to .name, .summary
         and the expanded detail below). */
      min-width: 0;
      overflow-wrap: anywhere;
      cursor: pointer;
    }
    .name {
      font-weight: 600;
    }
    /* The description "?" next to the scene name. */
    .name-help {
      /* Darker "?" so it reads against the bold (near-black) name rather than
         the muted grey the trigger defaults to. */
      --ambience-help-trigger-color: var(--primary-text-color, #212121);
      /* A space of breathing room from the name, and a small upward nudge so
         the circle sits centred on the capitals instead of a touch low. */
      margin-left: 0.35rem;
      position: relative;
      top: -0.08em;
    }
    .summary {
      font-size: 0.85em;
      color: var(--secondary-text-color, #888);
    }
    .scene-detail {
      margin-top: 0.35rem;
      padding-left: 0.75rem;
      border-left: 2px solid var(--divider-color, #e0e0e0);
      font-size: 0.85em;
      color: var(--secondary-text-color, #888);
    }
    .scene-description {
      white-space: pre-wrap;
      color: var(--secondary-text-color, #888);
      margin-bottom: 0.5rem;
    }
    .condition-line {
      padding: 0.05rem 0;
      /* Wrap continuation lines indented to align under the condition body
         (after the bold "Condition:" label). */
      padding-left: 1.25rem;
      text-indent: -1.25rem;
    }
    .actions-detail,
    .noop-detail {
      margin-top: 0.35rem;
      padding-top: 0.35rem;
      border-top: 1px dashed var(--divider-color, #e0e0e0);
    }
    .noop-detail {
      font-style: italic;
    }
    .actions-detail-item {
      padding: 0.15rem 0;
    }
    .apply-every-detail {
      margin-top: 0.35rem;
      color: var(--secondary-text-color, #888);
      font-style: italic;
    }
    .actions-detail-item .action-header {
      color: var(--primary-text-color, #212121);
    }
    .entity-list {
      list-style: disc;
      padding-left: 1.25rem;
      margin: 0.1rem 0 0.25rem 0;
    }
    .entity-list li {
      padding: 0;
      margin: 0;
      border: 0;
      background: transparent;
      display: list-item;
    }
    .no-targets {
      font-style: italic;
    }
    button {
      background: transparent;
      border: 0;
      color: var(--primary-color, #03a9f4);
      cursor: pointer;
      padding: 0.25rem 0.5rem;
      font-size: 1rem;
    }
    .add {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      padding: 0.5rem 1rem;
      border-radius: 4px;
      margin-top: 0.5rem;
    }
    /* The lead slot holds either the drag handle (unpinned) or the pin button
       (pinned) — one fixed width, so swapping them never shifts the row. */
    .lead {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 1.5em;
    }
    /* Fixed-width slot shared by the shadow/problem warning and the live dot, so
       the scene title aligns whether or not a row has either. The warning flag
       takes precedence; the dot shows only when there's no warning. min-height
       keeps the dot (and flag) centred on the scene name rather than floating to
       the top of a tall expanded row. */
    .warn-slot {
      display: inline-flex;
      align-items: center;
      justify-content: flex-start;
      flex: 0 0 1.4em;
      min-height: 1.2em;
    }
    /* Nudge the live dot toward the scene name (the warning flag stays at the
       slot's left edge). */
    .warn-slot ambience-live-dot {
      margin-left: 0.3em;
    }
    .pin {
      padding: 0;
      /* The pin doubles as the grab handle (tap = unpin, drag = reorder), so it
         needs the same grab cursor and touch-pan suppression as .handle. */
      cursor: grab;
      touch-action: none;
    }
    .pin:active {
      cursor: grabbing;
    }
    .category-section-header ambience-problem-flag {
      margin-left: 0.25rem;
    }
    /* Full-width coloured bar before each category's scenes. The colour + text
       colour are set inline per category; this CSS rule carries layout + the neutral
       fallback used when a category has no colour. */
    .category-section-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      width: 100%;
      box-sizing: border-box;
      padding: 0.4rem 0.75rem;
      margin: 0.75rem 0 0.5rem 0;
      border-radius: 4px;
      font-weight: 600;
      background: var(--secondary-background-color, #e0e0e0);
      color: var(--primary-text-color, #212121);
      /* The whole bar toggles the section's collapse (the kebab stops its own
         clicks); show the affordance. */
      cursor: pointer;
    }
    /* Chevron mirrors the scope-header's: points right when collapsed, rotates
       to point down when the section is open. Inherits the bar's (auto-contrast)
       text colour. */
    .category-chevron {
      flex: 0 0 auto;
      width: 1em;
      font-size: 0.85em;
      color: currentColor;
      transition: transform 0.1s;
    }
    .category-chevron.open {
      transform: rotate(90deg);
    }
    .category-section:first-of-type .category-section-header {
      margin-top: 0;
    }
    .category-section-header ha-icon {
      --mdc-icon-size: 20px;
    }
    .category-kebab {
      margin-left: auto;
      --kebab-trigger-color: currentColor;
      /* Cancel the header's right padding so the kebab sits flush at the bar's
         right edge — aligning it with the scope-header and scene-row kebabs. */
      margin-right: -0.75rem;
    }
    .row-kebab {
      /* Cancel the row's right padding so the kebab sits flush at the card's
         right edge, vertically in line with the category and scope kebabs. The
         extra -1px compensates for the row card's 1px border (the category bar
         has none), so all three kebab columns align to the same pixel. */
      margin-right: calc(-1rem - 1px);
    }
  `,h([f({attribute:!1})],X.prototype,"scenes",2),h([f({attribute:!1})],X.prototype,"periods",2),h([f({attribute:!1})],X.prototype,"luxRanges",2),h([f({attribute:!1})],X.prototype,"weatherConfig",2),h([f({attribute:!1})],X.prototype,"hass",2),h([f({attribute:!1})],X.prototype,"conditions",2),h([f({attribute:!1})],X.prototype,"availableActions",2),h([f({attribute:!1})],X.prototype,"schemas",2),h([f({attribute:!1})],X.prototype,"categories",2),h([f({attribute:!1})],X.prototype,"filterCategory",2),h([f({attribute:!1})],X.prototype,"collapsedCategories",2),h([f({attribute:!1})],X.prototype,"scope",2),h([f({attribute:!1})],X.prototype,"live",2),h([f({attribute:!1})],X.prototype,"liveSuppressed",2),h([x()],X.prototype,"_expanded",2),X=h([P("ambience-scenes-list")],X);var Me=class extends L{constructor(){super(...arguments);this.entities=[];this.value=[];this.target=null;this.label=" "}_filteredEntities(){return La(this.entities,this.target)}connectedCallback(){super.connectedCallback(),be(this)}_emit(e){W(this,e)}_onHaFormChange(e){e.stopPropagation(),this._emit(e.detail.value.entity_ids??[])}_renderHaForm(){let t=[{name:"entity_ids",selector:{entity:{multiple:!0,include_entities:this._filteredEntities()}}}],i=this.label;return d`
      <ha-form
        .hass=${this.hass}
        .schema=${t}
        .data=${{entity_ids:this.value}}
        .computeLabel=${()=>i}
        @value-changed=${this._onHaFormChange}
      ></ha-form>
    `}_toggle(e,t){let i=new Set(this.value);t?i.add(e):i.delete(e),this._emit(this._filteredEntities().filter(s=>i.has(s)))}_renderFallback(){let e=this._filteredEntities();return e.length===0?d`<p class="empty">${l(this.hass,"ui.no_matching_entities","No matching entities in this area.")}</p>`:d`
      <div class="checkboxes">
        ${e.map(t=>d`
            <label>
              <input
                type="checkbox"
                .checked=${this.value.includes(t)}
                @change=${i=>this._toggle(t,i.target.checked)}
              />
              ${t}
            </label>
          `)}
      </div>
    `}render(){return customElements.get("ha-form")?this._renderHaForm():this._renderFallback()}};Me.styles=C`
    :host { display: block; }
    .empty {
      color: var(--secondary-text-color, #888);
      font-style: italic;
      padding: 0.5rem 0;
    }
    .checkboxes {
      display: flex; flex-direction: column; gap: 0.25rem;
      padding: 0.5rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
    }
    label {
      display: flex; align-items: center; gap: 0.5rem;
      cursor: pointer;
      padding: 0.25rem;
    }
    label:hover { background: var(--secondary-background-color, #f5f5f5); }
  `,h([f({attribute:!1})],Me.prototype,"hass",2),h([f({attribute:!1})],Me.prototype,"entities",2),h([f({attribute:!1})],Me.prototype,"value",2),h([f({attribute:!1})],Me.prototype,"target",2),h([f()],Me.prototype,"label",2),Me=h([P("ambience-target-picker")],Me);function si(r){if(!r)return{text:{}};let{state:n}=r;return n===void 0||n?.entity_id?.length?r:{text:n?.multiple?{multiple:!0}:{}}}var ie=class extends L{constructor(){super(...arguments);this.entityIds=[];this.params={};this.excludeEntities=[];this._schema=void 0;this._schemaError=null;this._exposedMissing=!1;this._formSchema=[];this._perFieldSchemas={};this._formContext={filter_entity:[]};this._schemaServiceId=null;this._onTargetChanged=e=>{e.stopPropagation(),this._emit("entity-ids-changed",{entityIds:e.detail.value})};this._onFieldInput=e=>t=>{t.stopPropagation();let i=t.target,s={...this.params,[e]:i.value};this._emit("params-changed",{params:s})};this._onHaFormChanged=e=>{e.stopPropagation(),this._emit("params-changed",{params:{...this.params,...e.detail.value}})}}connectedCallback(){super.connectedCallback(),be(this)}willUpdate(e){if((e.has("exposed")&&e.get("exposed")?.id!==this.exposed?.id||e.has("hass")&&this._schema===void 0&&this._schemaServiceId!==this.exposed?.id)&&this._loadSchema(),(e.has("exposed")||e.has("_schema"))&&(this._formSchema=this._buildFormSchema()),e.has("_formSchema")||e.has("_schema")||e.has("exposed")){let t={};for(let i of this._formSchema)t[i.name]=[i];this._perFieldSchemas=t}e.has("entityIds")&&(this._formContext={filter_entity:this.entityIds})}async _loadSchema(){if(this.exposed===void 0&&this.hass){this._exposedMissing=!0,this._schema=null,this._schemaServiceId=null;return}let e=this.exposed?.id;if(!e||!this.hass){this._exposedMissing=!1,this._schema=void 0,this._schemaServiceId=null;return}this._exposedMissing=!1,this._schemaServiceId=e,this._schemaError=null,this._schema=void 0;try{let t=await st(this.hass,e);if(this._schemaServiceId!==e)return;this._schema=t}catch(t){if(this._schemaServiceId!==e)return;this._schema=null,this._schemaError=z(this.hass,t)}}_buildFormSchema(){let e=this._schema,t=this.exposed;if(!e||!t)return[];let i=new Set(t.visible_fields??[]),s=this._hasTarget(),a=[];for(let[c,p]of Object.entries(e.fields))i.has(c)&&a.push({name:c,selector:s?p.selector??{text:{}}:si(p.selector),required:!!p.required,description:typeof p.description=="string"&&p.description?p.description:void 0});return a}updated(e){super.updated?.(e),e.has("_schema")&&this.dispatchEvent(new CustomEvent("target-mode-changed",{detail:{hasTarget:this.hasTarget()},bubbles:!0,composed:!0}))}_hasTarget(){let e=this._schema?.target??null;return!e||typeof e!="object"?!1:Object.keys(e).length>0}hasTarget(){return this._schema===void 0?!1:this._hasTarget()}_scopeEntities(){return!this.scope||!this.hass?[]:jn(this.hass,this.scope,[])}_renderTargetPicker(){if(!this._hasTarget())return"";let e=new Set(this.excludeEntities),t=this._scopeEntities().filter(a=>!e.has(a)),i=this._schema?.target??null,s=l(this.hass,"ui.target","Target");return d`
      <div class="target-picker field-row">
        <div class="field-header">
          <span class="field-label">${s}</span>
        </div>
        <ambience-target-picker
          .hass=${this.hass}
          .entities=${t}
          .target=${i}
          .value=${this.entityIds}
          .label=${" "}
          @value-changed=${this._onTargetChanged}
        ></ambience-target-picker>
      </div>
    `}_humanizeFieldLabel(e){let t=this._schema?.fields[e];return t?.name?t.name:re(e)}_clearField(e){if(!(e in this.params))return;let t={...this.params};delete t[e],this._emit("params-changed",{params:t})}_extraParamKeys(){let e=new Set;for(let t of this._formSchema)e.add(t.name);for(let t of Object.keys(this.exposed?.defaults??{}))e.add(t);return Object.keys(this.params).filter(t=>!e.has(t))}_clearExtraParams(){let e=new Set(this._extraParamKeys());if(e.size===0)return;let t={};for(let[i,s]of Object.entries(this.params))e.has(i)||(t[i]=s);this._emit("params-changed",{params:t})}_fieldData(e){return e in this.params?{[e]:this.params[e]}:{}}_defaultHintSuffix(e){let t=this.exposed?.defaults??{};if(!(e.name in t))return"";let i=Zn(e.selector),s=dt(this.hass,t[e.name]);return` (${l(this.hass,"ui.default_prefix","Default: ")}${s}${i?` ${i}`:""})`}_hasUserOverride(e){return e in this.params}_renderExtraParamsNotice(){let e=this._extraParamKeys();if(e.length===0)return"";let t=e.join(", ");return d`
      <div class="extra-params-notice" data-extra-params>
        <span>
          ${l(this.hass,"ui.extra_fields_prefix","Extra fields:")} ${t}.
          ${l(this.hass,"ui.extra_fields_hint","These fields aren't currently exposed but will still be sent.")}
        </span>
        <button data-remove-extras @click=${()=>this._clearExtraParams()}>
          ${l(this.hass,"ui.remove","Remove")}
        </button>
      </div>
    `}_renderFieldsForm(){let e=this._formSchema,t=this._renderExtraParamsNotice();return e.length===0?t===""?"":d`<div class="fields-form">${t}</div>`:customElements.get("ha-form")?d`
        <div class="fields-form">
          ${e.map(i=>{let s=this._perFieldSchemas[i.name]??[i],a=this._fieldData(i.name),c=this._defaultHintSuffix(i);return d`
              <div class="field-row">
                <div class="field-header">
                  <span class="field-label-group">
                    <span class="field-label">${this._humanizeFieldLabel(i.name)}${i.required?" *":""}</span>${c?d`<span class="field-default-hint">${c}</span>`:""}
                  </span>
                  ${this._hasUserOverride(i.name)?d`<button
                        class="field-clear"
                        data-clear=${i.name}
                        @click=${()=>this._clearField(i.name)}
                        title=${l(this.hass,"ui.clear_default","Clear default")}
                      >✕</button>`:""}
                </div>
                <ha-form
                  .hass=${this.hass}
                  .schema=${s}
                  .data=${a}
                  .context=${this._formContext}
                  .computeLabel=${()=>""}
                  @value-changed=${this._onHaFormChanged}
                ></ha-form>
              </div>
            `})}
          ${t}
        </div>
      `:d`
      <div class="fields-form">
        ${e.map(i=>{let s=this._fieldData(i.name),a=i.name in s?String(s[i.name]??""):"",c=this._defaultHintSuffix(i);return d`
              <div class="field-row">
                <div class="field-header">
                  <span class="field-label-group">
                    <label class="field-label">${this._humanizeFieldLabel(i.name)}${i.required?" *":""}</label>${c?d`<span class="field-default-hint">${c}</span>`:""}
                  </span>
                  ${this._hasUserOverride(i.name)?d`<button
                        class="field-clear"
                        data-clear=${i.name}
                        @click=${()=>this._clearField(i.name)}
                        title=${l(this.hass,"ui.clear_default","Clear default")}
                      >✕</button>`:""}
                </div>
                <input
                  type="text"
                  data-field=${i.name}
                  .value=${a}
                  @input=${this._onFieldInput(i.name)}
                />
              </div>
            `})}
        ${t}
      </div>
    `}_emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}_renderRawConfig(){let e=this.service??this.exposed?.id;if(!e)return"";let t=Object.entries(this.params??{});return d`
      <dl class="raw-config" data-raw-config>
        <div class="raw-row">
          <dt>${l(this.hass,"ui.raw_config_action","Action")}:</dt>
          <dd>${e}</dd>
        </div>
        ${this.entityIds.length?d`<div class="raw-row">
                <dt>${l(this.hass,"ui.raw_config_targets","Targets")}:</dt>
                <dd>${this.entityIds.join(", ")}</dd>
              </div>`:""}
        ${t.length?d`<div class="raw-row">
                <dt>${l(this.hass,"ui.raw_config_params","Parameters")}:</dt>
                <dd>${t.map(([i,s])=>`${i}: ${s==null?"":ss(s)}`).join(", ")}</dd>
              </div>`:""}
      </dl>
    `}render(){if(this._schema===null){let i=this._exposedMissing?l(this.hass,"ui.action_unavailable","Action no longer available; configure it in Settings \u2192 Actions or remove this action."):this._schemaError??l(this.hass,"ui.service_unavailable","Service not available in this HA instance.");return d`
        <div class="schema-error">${i}</div>
        ${this._renderRawConfig()}
      `}if(this._schema===void 0)return d`<div>${l(this.hass,"ui.loading","Loading\u2026")}</div>`;let e=this._renderTargetPicker(),t=this._renderFieldsForm();return e===""&&t===""?d`<div class="no-params">${l(this.hass,"ui.action_no_parameters","This action has no configurable fields.")}</div>`:d`${e}${t}`}};ie.styles=C`
    :host { display: block; }
    label {
      display: block; font-weight: 600; margin: 0.5rem 0 0.25rem 0;
    }
    .target-picker, .fields-form {
      margin-top: 0.5rem;
    }
    .no-params {
      color: var(--secondary-text-color, #888);
      font-style: italic;
      padding: 0.5rem 0;
    }
    .schema-error {
      color: var(--error-color, #c62828);
      font-size: 0.9em;
      padding: 0.3rem 0;
    }
    .raw-config {
      margin: 0.25rem 0 0.5rem 0;
      padding: 0.5rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--secondary-background-color, #f5f5f5);
      font-size: 0.85rem;
    }
    .raw-config .raw-row {
      display: flex;
      gap: 0.5rem;
      padding: 0.1rem 0;
    }
    .raw-config dt {
      flex: 0 0 auto;
      font-weight: 600;
      color: var(--secondary-text-color, #888);
    }
    .raw-config dd {
      margin: 0;
      overflow-wrap: anywhere;
      font-family: var(--code-font-family, monospace);
    }
    input {
      width: 100%; box-sizing: border-box; padding: 0.5rem;
      border: 1px solid var(--divider-color, #ccc); border-radius: 4px;
      background: var(--card-background-color, #fff); color: inherit;
      font: inherit;
    }
    .field-row {
      margin-bottom: 0.5rem;
    }
    .field-header {
      display: flex;
      align-items: center;
      margin: 0.5rem 0 0.25rem 0;
    }
    .field-label-group {
      flex: 1;
    }
    .field-label {
      font-weight: 600;
    }
    .field-clear {
      flex: 0 0 auto;
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color, #888);
      font-size: 1rem;
      padding: 0 0.25rem;
      line-height: 1;
    }
    .field-clear:hover {
      color: var(--error-color, #c62828);
    }
    .field-default-hint {
      font-size: 0.85rem;
      color: var(--secondary-text-color, #888);
      font-style: italic;
    }
    .extra-params-notice {
      margin-top: 0.5rem;
      padding: 0.4rem 0.6rem;
      border: 1px solid var(--warning-color, #cc9);
      background: var(--warning-color, #ffd);
      border-radius: 4px;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }
    .extra-params-notice button {
      background: transparent;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 3px;
      cursor: pointer;
      padding: 0.15rem 0.5rem;
      font: inherit;
      color: inherit;
    }
  `,h([f({attribute:!1})],ie.prototype,"hass",2),h([f({attribute:!1})],ie.prototype,"scope",2),h([f({attribute:!1})],ie.prototype,"exposed",2),h([f({attribute:!1})],ie.prototype,"service",2),h([f({attribute:!1})],ie.prototype,"entityIds",2),h([f({attribute:!1})],ie.prototype,"params",2),h([f({attribute:!1})],ie.prototype,"excludeEntities",2),h([x()],ie.prototype,"_schema",2),h([x()],ie.prototype,"_schemaError",2),h([x()],ie.prototype,"_exposedMissing",2),h([x()],ie.prototype,"_formSchema",2),h([x()],ie.prototype,"_perFieldSchemas",2),h([x()],ie.prototype,"_formContext",2),ie=h([P("ambience-action-slot")],ie);function gc(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var le={},tr={},ct={},Ka;function Hi(){if(Ka)return ct;Ka=1;function r(a){return typeof a>"u"||a===null}function n(a){return typeof a=="object"&&a!==null}function e(a){return Array.isArray(a)?a:r(a)?[]:[a]}function t(a,c){if(c){let p=Object.keys(c);for(let m=0,_=p.length;m<_;m+=1){let y=p[m];a[y]=c[y]}}return a}function i(a,c){let p="";for(let m=0;m<c;m+=1)p+=a;return p}function s(a){return a===0&&Number.NEGATIVE_INFINITY===1/a}return ct.isNothing=r,ct.isObject=n,ct.toArray=e,ct.repeat=i,ct.isNegativeZero=s,ct.extend=t,ct}var ds,Ga;function Mi(){if(Ga)return ds;Ga=1;function r(e,t){let i="",s=e.reason||"(unknown reason)";return e.mark?(e.mark.name&&(i+='in "'+e.mark.name+'" '),i+="("+(e.mark.line+1)+":"+(e.mark.column+1)+")",!t&&e.mark.snippet&&(i+=`

`+e.mark.snippet),s+" "+i):s}function n(e,t){Error.call(this),this.name="YAMLException",this.reason=e,this.mark=t,this.message=r(this,!1),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack||""}return n.prototype=Object.create(Error.prototype),n.prototype.constructor=n,n.prototype.toString=function(t){return this.name+": "+r(this,t)},ds=n,ds}var cs,Ya;function fc(){if(Ya)return cs;Ya=1;let r=Hi();function n(i,s,a,c,p){let m="",_="",y=Math.floor(p/2)-1;return c-s>y&&(m=" ... ",s=c-y+m.length),a-c>y&&(_=" ...",a=c+y-_.length),{str:m+i.slice(s,a).replace(/\t/g,"\u2192")+_,pos:c-s+m.length}}function e(i,s){return r.repeat(" ",s-i.length)+i}function t(i,s){if(s=Object.create(s||null),!i.buffer)return null;s.maxLength||(s.maxLength=79),typeof s.indent!="number"&&(s.indent=1),typeof s.linesBefore!="number"&&(s.linesBefore=3),typeof s.linesAfter!="number"&&(s.linesAfter=2);let a=/\r?\n|\r|\0/g,c=[0],p=[],m,_=-1;for(;m=a.exec(i.buffer);)p.push(m.index),c.push(m.index+m[0].length),i.position<=m.index&&_<0&&(_=c.length-2);_<0&&(_=c.length-1);let y="",k=Math.min(i.line+s.linesAfter,p.length).toString().length,E=s.maxLength-(s.indent+k+3);for(let O=1;O<=s.linesBefore&&!(_-O<0);O++){let te=n(i.buffer,c[_-O],p[_-O],i.position-(c[_]-c[_-O]),E);y=r.repeat(" ",s.indent)+e((i.line-O+1).toString(),k)+" | "+te.str+`
`+y}let H=n(i.buffer,c[_],p[_],i.position,E);y+=r.repeat(" ",s.indent)+e((i.line+1).toString(),k)+" | "+H.str+`
`,y+=r.repeat("-",s.indent+k+3+H.pos)+`^
`;for(let O=1;O<=s.linesAfter&&!(_+O>=p.length);O++){let te=n(i.buffer,c[_+O],p[_+O],i.position-(c[_]-c[_+O]),E);y+=r.repeat(" ",s.indent)+e((i.line+O+1).toString(),k)+" | "+te.str+`
`}return y.replace(/\n$/,"")}return cs=t,cs}var us,Qa;function he(){if(Qa)return us;Qa=1;let r=Mi(),n=["kind","multi","resolve","construct","instanceOf","predicate","represent","representName","defaultStyle","styleAliases"],e=["scalar","sequence","mapping"];function t(s){let a={};return s!==null&&Object.keys(s).forEach(function(c){s[c].forEach(function(p){a[String(p)]=c})}),a}function i(s,a){if(a=a||{},Object.keys(a).forEach(function(c){if(n.indexOf(c)===-1)throw new r('Unknown option "'+c+'" is met in definition of "'+s+'" YAML type.')}),this.options=a,this.tag=s,this.kind=a.kind||null,this.resolve=a.resolve||function(){return!0},this.construct=a.construct||function(c){return c},this.instanceOf=a.instanceOf||null,this.predicate=a.predicate||null,this.represent=a.represent||null,this.representName=a.representName||null,this.defaultStyle=a.defaultStyle||null,this.multi=a.multi||!1,this.styleAliases=t(a.styleAliases||null),e.indexOf(this.kind)===-1)throw new r('Unknown kind "'+this.kind+'" is specified for "'+s+'" YAML type.')}return us=i,us}var hs,Ja;function vl(){if(Ja)return hs;Ja=1;let r=Mi(),n=he();function e(s,a){let c=[];return s[a].forEach(function(p){let m=c.length;c.forEach(function(_,y){_.tag===p.tag&&_.kind===p.kind&&_.multi===p.multi&&(m=y)}),c[m]=p}),c}function t(){let s={scalar:{},sequence:{},mapping:{},fallback:{},multi:{scalar:[],sequence:[],mapping:[],fallback:[]}};function a(c){c.multi?(s.multi[c.kind].push(c),s.multi.fallback.push(c)):s[c.kind][c.tag]=s.fallback[c.tag]=c}for(let c=0,p=arguments.length;c<p;c+=1)arguments[c].forEach(a);return s}function i(s){return this.extend(s)}return i.prototype.extend=function(a){let c=[],p=[];if(a instanceof n)p.push(a);else if(Array.isArray(a))p=p.concat(a);else if(a&&(Array.isArray(a.implicit)||Array.isArray(a.explicit)))a.implicit&&(c=c.concat(a.implicit)),a.explicit&&(p=p.concat(a.explicit));else throw new r("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");c.forEach(function(_){if(!(_ instanceof n))throw new r("Specified list of YAML types (or a single Type object) contains a non-Type object.");if(_.loadKind&&_.loadKind!=="scalar")throw new r("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");if(_.multi)throw new r("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.")}),p.forEach(function(_){if(!(_ instanceof n))throw new r("Specified list of YAML types (or a single Type object) contains a non-Type object.")});let m=Object.create(i.prototype);return m.implicit=(this.implicit||[]).concat(c),m.explicit=(this.explicit||[]).concat(p),m.compiledImplicit=e(m,"implicit"),m.compiledExplicit=e(m,"explicit"),m.compiledTypeMap=t(m.compiledImplicit,m.compiledExplicit),m},hs=i,hs}var ps,Za;function yl(){if(Za)return ps;Za=1;let r=he();return ps=new r("tag:yaml.org,2002:str",{kind:"scalar",construct:function(n){return n!==null?n:""}}),ps}var ms,Xa;function bl(){if(Xa)return ms;Xa=1;let r=he();return ms=new r("tag:yaml.org,2002:seq",{kind:"sequence",construct:function(n){return n!==null?n:[]}}),ms}var _s,el;function wl(){if(el)return _s;el=1;let r=he();return _s=new r("tag:yaml.org,2002:map",{kind:"mapping",construct:function(n){return n!==null?n:{}}}),_s}var gs,tl;function xl(){if(tl)return gs;tl=1;let r=vl();return gs=new r({explicit:[yl(),bl(),wl()]}),gs}var fs,il;function kl(){if(il)return fs;il=1;let r=he();function n(i){if(i===null)return!0;let s=i.length;return s===1&&i==="~"||s===4&&(i==="null"||i==="Null"||i==="NULL")}function e(){return null}function t(i){return i===null}return fs=new r("tag:yaml.org,2002:null",{kind:"scalar",resolve:n,construct:e,predicate:t,represent:{canonical:function(){return"~"},lowercase:function(){return"null"},uppercase:function(){return"NULL"},camelcase:function(){return"Null"},empty:function(){return""}},defaultStyle:"lowercase"}),fs}var vs,nl;function $l(){if(nl)return vs;nl=1;let r=he();function n(i){if(i===null)return!1;let s=i.length;return s===4&&(i==="true"||i==="True"||i==="TRUE")||s===5&&(i==="false"||i==="False"||i==="FALSE")}function e(i){return i==="true"||i==="True"||i==="TRUE"}function t(i){return Object.prototype.toString.call(i)==="[object Boolean]"}return vs=new r("tag:yaml.org,2002:bool",{kind:"scalar",resolve:n,construct:e,predicate:t,represent:{lowercase:function(i){return i?"true":"false"},uppercase:function(i){return i?"TRUE":"FALSE"},camelcase:function(i){return i?"True":"False"}},defaultStyle:"lowercase"}),vs}var ys,rl;function Sl(){if(rl)return ys;rl=1;let r=Hi(),n=he();function e(m){return m>=48&&m<=57||m>=65&&m<=70||m>=97&&m<=102}function t(m){return m>=48&&m<=55}function i(m){return m>=48&&m<=57}function s(m){if(m===null)return!1;let _=m.length,y=0,k=!1;if(!_)return!1;let E=m[y];if((E==="-"||E==="+")&&(E=m[++y]),E==="0"){if(y+1===_)return!0;if(E=m[++y],E==="b"){for(y++;y<_;y++){if(E=m[y],E!=="0"&&E!=="1")return!1;k=!0}return k&&isFinite(a(m))}if(E==="x"){for(y++;y<_;y++){if(!e(m.charCodeAt(y)))return!1;k=!0}return k&&isFinite(a(m))}if(E==="o"){for(y++;y<_;y++){if(!t(m.charCodeAt(y)))return!1;k=!0}return k&&isFinite(a(m))}}for(;y<_;y++){if(!i(m.charCodeAt(y)))return!1;k=!0}return k?isFinite(a(m)):!1}function a(m){let _=m,y=1,k=_[0];if((k==="-"||k==="+")&&(k==="-"&&(y=-1),_=_.slice(1),k=_[0]),_==="0")return 0;if(k==="0"){if(_[1]==="b")return y*parseInt(_.slice(2),2);if(_[1]==="x")return y*parseInt(_.slice(2),16);if(_[1]==="o")return y*parseInt(_.slice(2),8)}return y*parseInt(_,10)}function c(m){return a(m)}function p(m){return Object.prototype.toString.call(m)==="[object Number]"&&m%1===0&&!r.isNegativeZero(m)}return ys=new n("tag:yaml.org,2002:int",{kind:"scalar",resolve:s,construct:c,predicate:p,represent:{binary:function(m){return m>=0?"0b"+m.toString(2):"-0b"+m.toString(2).slice(1)},octal:function(m){return m>=0?"0o"+m.toString(8):"-0o"+m.toString(8).slice(1)},decimal:function(m){return m.toString(10)},hexadecimal:function(m){return m>=0?"0x"+m.toString(16).toUpperCase():"-0x"+m.toString(16).toUpperCase().slice(1)}},defaultStyle:"decimal",styleAliases:{binary:[2,"bin"],octal:[8,"oct"],decimal:[10,"dec"],hexadecimal:[16,"hex"]}}),ys}var bs,sl;function Cl(){if(sl)return bs;sl=1;let r=Hi(),n=he(),e=new RegExp("^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"),t=new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");function i(m){return m===null||!e.test(m)?!1:isFinite(parseFloat(m,10))?!0:t.test(m)}function s(m){let _=m.toLowerCase(),y=_[0]==="-"?-1:1;return"+-".indexOf(_[0])>=0&&(_=_.slice(1)),_===".inf"?y===1?Number.POSITIVE_INFINITY:Number.NEGATIVE_INFINITY:_===".nan"?NaN:y*parseFloat(_,10)}let a=/^[-+]?[0-9]+e/;function c(m,_){if(isNaN(m))switch(_){case"lowercase":return".nan";case"uppercase":return".NAN";case"camelcase":return".NaN"}else if(Number.POSITIVE_INFINITY===m)switch(_){case"lowercase":return".inf";case"uppercase":return".INF";case"camelcase":return".Inf"}else if(Number.NEGATIVE_INFINITY===m)switch(_){case"lowercase":return"-.inf";case"uppercase":return"-.INF";case"camelcase":return"-.Inf"}else if(r.isNegativeZero(m))return"-0.0";let y=m.toString(10);return a.test(y)?y.replace("e",".e"):y}function p(m){return Object.prototype.toString.call(m)==="[object Number]"&&(m%1!==0||r.isNegativeZero(m))}return bs=new n("tag:yaml.org,2002:float",{kind:"scalar",resolve:i,construct:s,predicate:p,represent:c,defaultStyle:"lowercase"}),bs}var ws,ol;function El(){return ol||(ol=1,ws=xl().extend({implicit:[kl(),$l(),Sl(),Cl()]})),ws}var xs,al;function Al(){return al||(al=1,xs=El()),xs}var ks,ll;function Ll(){if(ll)return ks;ll=1;let r=he(),n=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"),e=new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");function t(a){return a===null?!1:n.exec(a)!==null||e.exec(a)!==null}function i(a){let c=0,p=null,m=n.exec(a);if(m===null&&(m=e.exec(a)),m===null)throw new Error("Date resolve error");let _=+m[1],y=+m[2]-1,k=+m[3];if(!m[4])return new Date(Date.UTC(_,y,k));let E=+m[4],H=+m[5],O=+m[6];if(m[7]){for(c=m[7].slice(0,3);c.length<3;)c+="0";c=+c}if(m[9]){let De=+m[10],Ft=+(m[11]||0);p=(De*60+Ft)*6e4,m[9]==="-"&&(p=-p)}let te=new Date(Date.UTC(_,y,k,E,H,O,c));return p&&te.setTime(te.getTime()-p),te}function s(a){return a.toISOString()}return ks=new r("tag:yaml.org,2002:timestamp",{kind:"scalar",resolve:t,construct:i,instanceOf:Date,represent:s}),ks}var $s,dl;function Tl(){if(dl)return $s;dl=1;let r=he();function n(e){return e==="<<"||e===null}return $s=new r("tag:yaml.org,2002:merge",{kind:"scalar",resolve:n}),$s}var Ss,cl;function Pl(){if(cl)return Ss;cl=1;let r=he(),n=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;function e(a){if(a===null)return!1;let c=0,p=a.length,m=n;for(let _=0;_<p;_++){let y=m.indexOf(a.charAt(_));if(!(y>64)){if(y<0)return!1;c+=6}}return c%8===0}function t(a){let c=a.replace(/[\r\n=]/g,""),p=c.length,m=n,_=0,y=[];for(let E=0;E<p;E++)E%4===0&&E&&(y.push(_>>16&255),y.push(_>>8&255),y.push(_&255)),_=_<<6|m.indexOf(c.charAt(E));let k=p%4*6;return k===0?(y.push(_>>16&255),y.push(_>>8&255),y.push(_&255)):k===18?(y.push(_>>10&255),y.push(_>>2&255)):k===12&&y.push(_>>4&255),new Uint8Array(y)}function i(a){let c="",p=0,m=a.length,_=n;for(let k=0;k<m;k++)k%3===0&&k&&(c+=_[p>>18&63],c+=_[p>>12&63],c+=_[p>>6&63],c+=_[p&63]),p=(p<<8)+a[k];let y=m%3;return y===0?(c+=_[p>>18&63],c+=_[p>>12&63],c+=_[p>>6&63],c+=_[p&63]):y===2?(c+=_[p>>10&63],c+=_[p>>4&63],c+=_[p<<2&63],c+=_[64]):y===1&&(c+=_[p>>2&63],c+=_[p<<4&63],c+=_[64],c+=_[64]),c}function s(a){return Object.prototype.toString.call(a)==="[object Uint8Array]"}return Ss=new r("tag:yaml.org,2002:binary",{kind:"scalar",resolve:e,construct:t,predicate:s,represent:i}),Ss}var Cs,ul;function Rl(){if(ul)return Cs;ul=1;let r=he(),n=Object.prototype.hasOwnProperty,e=Object.prototype.toString;function t(s){if(s===null)return!0;let a={},c=s;for(let p=0,m=c.length;p<m;p+=1){let _=c[p],y=!1;if(e.call(_)!=="[object Object]")return!1;let k;for(k in _)if(n.call(_,k))if(!y)y=!0;else return!1;if(!y||n.call(a,k))return!1;Object.defineProperty(a,k,{value:!0})}return!0}function i(s){return s!==null?s:[]}return Cs=new r("tag:yaml.org,2002:omap",{kind:"sequence",resolve:t,construct:i}),Cs}var Es,hl;function Dl(){if(hl)return Es;hl=1;let r=he(),n=Object.prototype.toString;function e(i){if(i===null)return!0;let s=i,a=new Array(s.length);for(let c=0,p=s.length;c<p;c+=1){let m=s[c];if(n.call(m)!=="[object Object]")return!1;let _=Object.keys(m);if(_.length!==1)return!1;a[c]=[_[0],m[_[0]]]}return!0}function t(i){if(i===null)return[];let s=i,a=new Array(s.length);for(let c=0,p=s.length;c<p;c+=1){let m=s[c],_=Object.keys(m);a[c]=[_[0],m[_[0]]]}return a}return Es=new r("tag:yaml.org,2002:pairs",{kind:"sequence",resolve:e,construct:t}),Es}var As,pl;function Il(){if(pl)return As;pl=1;let r=he(),n=Object.prototype.hasOwnProperty;function e(i){if(i===null)return!0;let s=i;for(let a in s)if(n.call(s,a)&&s[a]!==null)return!1;return!0}function t(i){return i!==null?i:{}}return As=new r("tag:yaml.org,2002:set",{kind:"mapping",resolve:e,construct:t}),As}var Ls,ml;function Ps(){return ml||(ml=1,Ls=Al().extend({implicit:[Ll(),Tl()],explicit:[Pl(),Rl(),Dl(),Il()]})),Ls}var _l;function vc(){if(_l)return tr;_l=1;let r=Hi(),n=Mi(),e=fc(),t=Ps(),i=Object.prototype.hasOwnProperty,s=1,a=2,c=3,p=4,m=1,_=2,y=3,k=20,E=256,H=/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,O=/[\x85\u2028\u2029]/,te=/[,\[\]{}]/,De=/^(?:!|!!|![0-9A-Za-z-]+!)$/,Ft=/^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;function kt(o){return Object.prototype.toString.call(o)}function ve(o){return o===10||o===13}function Ce(o){return o===9||o===32}function oe(o){return o===9||o===32||o===10||o===13}function Ze(o){return o===44||o===91||o===93||o===123||o===125}function Gi(o){if(o>=48&&o<=57)return o-48;let w=o|32;return w>=97&&w<=102?w-97+10:-1}function Yi(o){return o===120?2:o===117?4:o===85?8:0}function vr(o){return o>=48&&o<=57?o-48:-1}function ai(o){switch(o){case 48:return"\0";case 97:return"\x07";case 98:return"\b";case 116:return"	";case 9:return"	";case 110:return`
`;case 118:return"\v";case 102:return"\f";case 114:return"\r";case 101:return"\x1B";case 32:return" ";case 34:return'"';case 47:return"/";case 92:return"\\";case 78:return"\x85";case 95:return"\xA0";case 76:return"\u2028";case 80:return"\u2029";default:return""}}function yr(o){return o<=65535?String.fromCharCode(o):String.fromCharCode((o-65536>>10)+55296,(o-65536&1023)+56320)}function li(o,w,u){w==="__proto__"?Object.defineProperty(o,w,{configurable:!0,enumerable:!0,writable:!0,value:u}):o[w]=u}let ee=new Array(256),Qi=new Array(256);for(let o=0;o<256;o++)ee[o]=ai(o)?1:0,Qi[o]=ai(o);function br(o,w){this.input=o,this.filename=w.filename||null,this.schema=w.schema||t,this.onWarning=w.onWarning||null,this.legacy=w.legacy||!1,this.json=w.json||!1,this.listener=w.listener||null,this.maxDepth=typeof w.maxDepth=="number"?w.maxDepth:100,this.maxTotalMergeKeys=typeof w.maxTotalMergeKeys=="number"?w.maxTotalMergeKeys:1e4,this.implicitTypes=this.schema.compiledImplicit,this.typeMap=this.schema.compiledTypeMap,this.length=o.length,this.position=0,this.line=0,this.lineStart=0,this.lineIndent=0,this.depth=0,this.totalMergeKeys=0,this.firstTabInLine=-1,this.documents=[],this.anchorMapTransactions=[]}function Ji(o,w){let u={name:o.filename,buffer:o.input.slice(0,-1),position:o.position,line:o.line,column:o.position-o.lineStart};return u.snippet=e(u),new n(w,u)}function N(o,w){throw Ji(o,w)}function jt(o,w){o.onWarning&&o.onWarning.call(null,Ji(o,w))}function fe(o,w,u){let g=o.anchorMapTransactions;if(g.length!==0){let v=g[g.length-1];i.call(v,w)||(v[w]={existed:i.call(o.anchorMap,w),value:o.anchorMap[w]})}o.anchorMap[w]=u}function wr(o){o.anchorMapTransactions.push(Object.create(null))}function Zi(o){let w=o.anchorMapTransactions.pop(),u=o.anchorMapTransactions;if(u.length===0)return;let g=u[u.length-1],v=Object.keys(w);for(let b=0,$=v.length;b<$;b+=1){let S=v[b];i.call(g,S)||(g[S]=w[S])}}function di(o){let w=o.anchorMapTransactions.pop(),u=Object.keys(w);for(let g=u.length-1;g>=0;g-=1){let v=w[u[g]];v.existed?o.anchorMap[u[g]]=v.value:delete o.anchorMap[u[g]]}}function Xi(o){return{position:o.position,line:o.line,lineStart:o.lineStart,lineIndent:o.lineIndent,firstTabInLine:o.firstTabInLine,tag:o.tag,anchor:o.anchor,kind:o.kind,result:o.result}}function $t(o,w){o.position=w.position,o.line=w.line,o.lineStart=w.lineStart,o.lineIndent=w.lineIndent,o.firstTabInLine=w.firstTabInLine,o.tag=w.tag,o.anchor=w.anchor,o.kind=w.kind,o.result=w.result}let Xe={YAML:function(w,u,g){w.version!==null&&N(w,"duplication of %YAML directive"),g.length!==1&&N(w,"YAML directive accepts exactly one argument");let v=/^([0-9]+)\.([0-9]+)$/.exec(g[0]);v===null&&N(w,"ill-formed argument of the YAML directive");let b=parseInt(v[1],10),$=parseInt(v[2],10);b!==1&&N(w,"unacceptable YAML version of the document"),w.version=g[0],w.checkLineBreaks=$<2,$!==1&&$!==2&&jt(w,"unsupported YAML version of the document")},TAG:function(w,u,g){let v;g.length!==2&&N(w,"TAG directive accepts exactly two arguments");let b=g[0];v=g[1],De.test(b)||N(w,"ill-formed tag handle (first argument) of the TAG directive"),i.call(w.tagMap,b)&&N(w,'there is a previously declared suffix for "'+b+'" tag handle'),Ft.test(v)||N(w,"ill-formed tag prefix (second argument) of the TAG directive");try{v=decodeURIComponent(v)}catch{N(w,"tag prefix is malformed: "+v)}w.tagMap[b]=v}};function Ee(o,w,u,g){if(w<u){let v=o.input.slice(w,u);if(g)for(let b=0,$=v.length;b<$;b+=1){let S=v.charCodeAt(b);S===9||S>=32&&S<=1114111||N(o,"expected valid JSON character")}else H.test(v)&&N(o,"the stream contains non-printable characters");o.result+=v}}function ci(o){o.totalMergeKeys++,o.maxTotalMergeKeys!==-1&&o.totalMergeKeys>o.maxTotalMergeKeys&&N(o,"merge keys exceeded maxTotalMergeKeys ("+o.maxTotalMergeKeys+")")}function en(o,w,u,g){r.isObject(u)||N(o,"cannot merge mappings; the provided source object is unacceptable"),ci(o);let v=Object.keys(u);for(let b=0,$=v.length;b<$;b+=1){let S=v[b];ci(o),i.call(w,S)||(li(w,S,u[S]),g[S]=!0)}}function xr(o){if(Array.isArray(o)){let w="";for(let u=0;u<o.length;u++){if(u===k||w.length===E)return w+"...";let g=o[u];if(Array.isArray(g))return null;u>0&&(w+=",");let v=E-w.length;if(g==null)g="";else if(typeof g=="object"){let $=kt(g);$==="[object Object]"?g="[object Object]":$==="[object Uint8Array]"&&(g="[Binary]")}let b=String(g);if(b.length>v)return w+b.slice(0,v)+"...";w+=b}return w}if(typeof o=="object"&&o!==null){let w=kt(o);if(w==="[object Object]")return"[object Object]";if(w==="[object Uint8Array]")return null}return String(o)}function ye(o,w,u,g,v,b,$,S,T){let D=xr(v);if(D===null&&N(o,Array.isArray(v)?"nested arrays are not supported inside keys":"binary keys are not supported"),v=D,w===null&&(w={}),g==="tag:yaml.org,2002:merge")if(Array.isArray(b)){b.length>100&&N(o,"abnormal merge sequence size");for(let A=0,R=b.length;A<R;A+=1)en(o,w,b[A],u)}else en(o,w,b,u);else!o.json&&!i.call(u,v)&&i.call(w,v)&&(o.line=$||o.line,o.lineStart=S||o.lineStart,o.position=T||o.position,N(o,"duplicated mapping key")),li(w,v,b),delete u[v];return w}function qt(o){let w=o.input.charCodeAt(o.position);w===10?o.position++:w===13?(o.position++,o.input.charCodeAt(o.position)===10&&o.position++):N(o,"a line break is expected"),o.line+=1,o.lineStart=o.position,o.firstTabInLine=-1}function J(o,w,u){let g=0,v=o.input.charCodeAt(o.position);for(;v!==0;){for(;Ce(v);)v===9&&o.firstTabInLine===-1&&(o.firstTabInLine=o.position),v=o.input.charCodeAt(++o.position);if(w&&v===35)do v=o.input.charCodeAt(++o.position);while(v!==10&&v!==13&&v!==0);if(ve(v))for(qt(o),v=o.input.charCodeAt(o.position),g++,o.lineIndent=0;v===32;)o.lineIndent++,v=o.input.charCodeAt(++o.position);else break}return u!==-1&&g!==0&&o.lineIndent<u&&jt(o,"deficient indentation"),g}function et(o){let w=o.position,u=o.input.charCodeAt(w);return!!((u===45||u===46)&&u===o.input.charCodeAt(w+1)&&u===o.input.charCodeAt(w+2)&&(w+=3,u=o.input.charCodeAt(w),u===0||oe(u)))}function Ut(o,w){w===1?o.result+=" ":w>1&&(o.result+=r.repeat(`
`,w-1))}function tn(o,w,u){let g,v,b,$,S,T,D=o.kind,A=o.result,R=o.input.charCodeAt(o.position);if(oe(R)||Ze(R)||R===35||R===38||R===42||R===33||R===124||R===62||R===39||R===34||R===37||R===64||R===96)return!1;if(R===63||R===45){let M=o.input.charCodeAt(o.position+1);if(oe(M)||u&&Ze(M))return!1}for(o.kind="scalar",o.result="",g=v=o.position,b=!1;R!==0;){if(R===58){let M=o.input.charCodeAt(o.position+1);if(oe(M)||u&&Ze(M))break}else if(R===35){let M=o.input.charCodeAt(o.position-1);if(oe(M))break}else{if(o.position===o.lineStart&&et(o)||u&&Ze(R))break;if(ve(R))if($=o.line,S=o.lineStart,T=o.lineIndent,J(o,!1,-1),o.lineIndent>=w){b=!0,R=o.input.charCodeAt(o.position);continue}else{o.position=v,o.line=$,o.lineStart=S,o.lineIndent=T;break}}b&&(Ee(o,g,v,!1),Ut(o,o.line-$),g=v=o.position,b=!1),Ce(R)||(v=o.position+1),R=o.input.charCodeAt(++o.position)}return Ee(o,g,v,!1),o.result?!0:(o.kind=D,o.result=A,!1)}function tt(o,w){let u,g,v=o.input.charCodeAt(o.position);if(v!==39)return!1;for(o.kind="scalar",o.result="",o.position++,u=g=o.position;(v=o.input.charCodeAt(o.position))!==0;)if(v===39)if(Ee(o,u,o.position,!0),v=o.input.charCodeAt(++o.position),v===39)u=o.position,o.position++,g=o.position;else return!0;else ve(v)?(Ee(o,u,g,!0),Ut(o,J(o,!1,w)),u=g=o.position):o.position===o.lineStart&&et(o)?N(o,"unexpected end of the document within a single quoted scalar"):(o.position++,Ce(v)||(g=o.position));N(o,"unexpected end of the stream within a single quoted scalar")}function kr(o,w){let u,g,v,b=o.input.charCodeAt(o.position);if(b!==34)return!1;for(o.kind="scalar",o.result="",o.position++,u=g=o.position;(b=o.input.charCodeAt(o.position))!==0;){if(b===34)return Ee(o,u,o.position,!0),o.position++,!0;if(b===92){if(Ee(o,u,o.position,!0),b=o.input.charCodeAt(++o.position),ve(b))J(o,!1,w);else if(b<256&&ee[b])o.result+=Qi[b],o.position++;else if((v=Yi(b))>0){let $=v,S=0;for(;$>0;$--)b=o.input.charCodeAt(++o.position),(v=Gi(b))>=0?S=(S<<4)+v:N(o,"expected hexadecimal character");o.result+=yr(S),o.position++}else N(o,"unknown escape sequence");u=g=o.position}else ve(b)?(Ee(o,u,g,!0),Ut(o,J(o,!1,w)),u=g=o.position):o.position===o.lineStart&&et(o)?N(o,"unexpected end of the document within a double quoted scalar"):(o.position++,Ce(b)||(g=o.position))}N(o,"unexpected end of the stream within a double quoted scalar")}function $r(o,w){let u=!0,g,v,b,$=o.tag,S,T=o.anchor,D,A,R,M,V=Object.create(null),F,K,U,Y=o.input.charCodeAt(o.position);if(Y===91)D=93,M=!1,S=[];else if(Y===123)D=125,M=!0,S={};else return!1;for(o.anchor!==null&&fe(o,o.anchor,S),Y=o.input.charCodeAt(++o.position);Y!==0;){if(J(o,!0,w),Y=o.input.charCodeAt(o.position),Y===D)return o.position++,o.tag=$,o.anchor=T,o.kind=M?"mapping":"sequence",o.result=S,!0;if(u?Y===44&&N(o,"expected the node content, but found ','"):N(o,"missed comma between flow collection entries"),K=F=U=null,A=R=!1,Y===63){let pi=o.input.charCodeAt(o.position+1);oe(pi)&&(A=R=!0,o.position++,J(o,!0,w))}g=o.line,v=o.lineStart,b=o.position,it(o,w,s,!1,!0),K=o.tag,F=o.result,J(o,!0,w),Y=o.input.charCodeAt(o.position),(R||o.line===g)&&Y===58&&(A=!0,Y=o.input.charCodeAt(++o.position),J(o,!0,w),it(o,w,s,!1,!0),U=o.result),M?ye(o,S,V,K,F,U,g,v,b):A?S.push(ye(o,null,V,K,F,U,g,v,b)):S.push(F),J(o,!0,w),Y=o.input.charCodeAt(o.position),Y===44?(u=!0,Y=o.input.charCodeAt(++o.position)):u=!1}N(o,"unexpected end of the stream within a flow collection")}function nn(o,w){let u,g=m,v=!1,b=!1,$=w,S=0,T=!1,D,A=o.input.charCodeAt(o.position);if(A===124)u=!1;else if(A===62)u=!0;else return!1;for(o.kind="scalar",o.result="";A!==0;)if(A=o.input.charCodeAt(++o.position),A===43||A===45)m===g?g=A===43?y:_:N(o,"repeat of a chomping mode identifier");else if((D=vr(A))>=0)D===0?N(o,"bad explicit indentation width of a block scalar; it cannot be less than one"):b?N(o,"repeat of an indentation width identifier"):($=w+D-1,b=!0);else break;if(Ce(A)){do A=o.input.charCodeAt(++o.position);while(Ce(A));if(A===35)do A=o.input.charCodeAt(++o.position);while(!ve(A)&&A!==0)}for(;A!==0;){for(qt(o),o.lineIndent=0,A=o.input.charCodeAt(o.position);(!b||o.lineIndent<$)&&A===32;)o.lineIndent++,A=o.input.charCodeAt(++o.position);if(!b&&o.lineIndent>$&&($=o.lineIndent),ve(A)){S++;continue}if(!b&&$===0&&N(o,"missing indentation for block scalar"),o.lineIndent<$){g===y?o.result+=r.repeat(`
`,v?1+S:S):g===m&&v&&(o.result+=`
`);break}u?Ce(A)?(T=!0,o.result+=r.repeat(`
`,v?1+S:S)):T?(T=!1,o.result+=r.repeat(`
`,S+1)):S===0?v&&(o.result+=" "):o.result+=r.repeat(`
`,S):o.result+=r.repeat(`
`,v?1+S:S),v=!0,b=!0,S=0;let R=o.position;for(;!ve(A)&&A!==0;)A=o.input.charCodeAt(++o.position);Ee(o,R,o.position,!1)}return!0}function ui(o,w){let u=o.tag,g=o.anchor,v=[],b=!1;if(o.firstTabInLine!==-1)return!1;o.anchor!==null&&fe(o,o.anchor,v);let $=o.input.charCodeAt(o.position);for(;$!==0&&(o.firstTabInLine!==-1&&(o.position=o.firstTabInLine,N(o,"tab characters must not be used in indentation")),$===45);){let S=o.input.charCodeAt(o.position+1);if(!oe(S))break;if(b=!0,o.position++,J(o,!0,-1)&&o.lineIndent<=w){v.push(null),$=o.input.charCodeAt(o.position);continue}let T=o.line;if(it(o,w,c,!1,!0),v.push(o.result),J(o,!0,-1),$=o.input.charCodeAt(o.position),(o.line===T||o.lineIndent>w)&&$!==0)N(o,"bad indentation of a sequence entry");else if(o.lineIndent<w)break}return b?(o.tag=u,o.anchor=g,o.kind="sequence",o.result=v,!0):!1}function rn(o,w,u){let g,v,b,$,S=o.tag,T=o.anchor,D={},A=Object.create(null),R=null,M=null,V=null,F=!1,K=!1;if(o.firstTabInLine!==-1)return!1;o.anchor!==null&&fe(o,o.anchor,D);let U=o.input.charCodeAt(o.position);for(;U!==0;){!F&&o.firstTabInLine!==-1&&(o.position=o.firstTabInLine,N(o,"tab characters must not be used in indentation"));let Y=o.input.charCodeAt(o.position+1),pi=o.line;if((U===63||U===58)&&oe(Y))U===63?(F&&(ye(o,D,A,R,M,null,v,b,$),R=M=V=null),K=!0,F=!0,g=!0):F?(F=!1,g=!0):N(o,"incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"),o.position+=1,U=Y;else{if(v=o.line,b=o.lineStart,$=o.position,!it(o,u,a,!1,!0))break;if(o.line===pi){for(U=o.input.charCodeAt(o.position);Ce(U);)U=o.input.charCodeAt(++o.position);if(U===58)U=o.input.charCodeAt(++o.position),oe(U)||N(o,"a whitespace character is expected after the key-value separator within a block mapping"),F&&(ye(o,D,A,R,M,null,v,b,$),R=M=V=null),K=!0,F=!1,g=!1,R=o.tag,M=o.result;else if(K)N(o,"can not read an implicit mapping pair; a colon is missed");else return o.tag=S,o.anchor=T,!0}else if(K)N(o,"can not read a block mapping entry; a multiline key may not be an implicit key");else return o.tag=S,o.anchor=T,!0}if((o.line===pi||o.lineIndent>w)&&(F&&(v=o.line,b=o.lineStart,$=o.position),it(o,w,p,!0,g)&&(F?M=o.result:V=o.result),F||(ye(o,D,A,R,M,V,v,b,$),R=M=V=null),J(o,!0,-1),U=o.input.charCodeAt(o.position)),(o.line===pi||o.lineIndent>w)&&U!==0)N(o,"bad indentation of a mapping entry");else if(o.lineIndent<w)break}return F&&ye(o,D,A,R,M,null,v,b,$),K&&(o.tag=S,o.anchor=T,o.kind="mapping",o.result=D),K}function sn(o){let w=!1,u=!1,g,v,b=o.input.charCodeAt(o.position);if(b!==33)return!1;o.tag!==null&&N(o,"duplication of a tag property"),b=o.input.charCodeAt(++o.position),b===60?(w=!0,b=o.input.charCodeAt(++o.position)):b===33?(u=!0,g="!!",b=o.input.charCodeAt(++o.position)):g="!";let $=o.position;if(w){do b=o.input.charCodeAt(++o.position);while(b!==0&&b!==62);o.position<o.length?(v=o.input.slice($,o.position),b=o.input.charCodeAt(++o.position)):N(o,"unexpected end of the stream within a verbatim tag")}else{for(;b!==0&&!oe(b);)b===33&&(u?N(o,"tag suffix cannot contain exclamation marks"):(g=o.input.slice($-1,o.position+1),De.test(g)||N(o,"named tag handle cannot contain such characters"),u=!0,$=o.position+1)),b=o.input.charCodeAt(++o.position);v=o.input.slice($,o.position),te.test(v)&&N(o,"tag suffix cannot contain flow indicator characters")}v&&!Ft.test(v)&&N(o,"tag name cannot contain such characters: "+v);try{v=decodeURIComponent(v)}catch{N(o,"tag name is malformed: "+v)}return w?o.tag=v:i.call(o.tagMap,g)?o.tag=o.tagMap[g]+v:g==="!"?o.tag="!"+v:g==="!!"?o.tag="tag:yaml.org,2002:"+v:N(o,'undeclared tag handle "'+g+'"'),!0}function Sr(o){let w=o.input.charCodeAt(o.position);if(w!==38)return!1;o.anchor!==null&&N(o,"duplication of an anchor property"),w=o.input.charCodeAt(++o.position);let u=o.position;for(;w!==0&&!oe(w)&&!Ze(w);)w=o.input.charCodeAt(++o.position);return o.position===u&&N(o,"name of an anchor node must contain at least one character"),o.anchor=o.input.slice(u,o.position),!0}function Cr(o){let w=o.input.charCodeAt(o.position);if(w!==42)return!1;w=o.input.charCodeAt(++o.position);let u=o.position;for(;w!==0&&!oe(w)&&!Ze(w);)w=o.input.charCodeAt(++o.position);o.position===u&&N(o,"name of an alias node must contain at least one character");let g=o.input.slice(u,o.position);return i.call(o.anchorMap,g)||N(o,'unidentified alias "'+g+'"'),o.result=o.anchorMap[g],J(o,!0,-1),!0}function on(o,w,u,g){let v=Xi(o);return wr(o),$t(o,w),o.tag=null,o.anchor=null,o.kind=null,o.result=null,rn(o,u,g)&&o.kind==="mapping"?(Zi(o),!0):(di(o),$t(o,v),!1)}function it(o,w,u,g,v){let b,$,S=1,T=!1,D=!1,A=null,R,M,V;o.depth>=o.maxDepth&&N(o,"nesting exceeded maxDepth ("+o.maxDepth+")"),o.depth+=1,o.listener!==null&&o.listener("open",o),o.tag=null,o.anchor=null,o.kind=null,o.result=null;let F=b=$=p===u||c===u;if(g&&J(o,!0,-1)&&(T=!0,o.lineIndent>w?S=1:o.lineIndent===w?S=0:o.lineIndent<w&&(S=-1)),S===1)for(;;){let K=o.input.charCodeAt(o.position),U=Xi(o);if(T&&(K===33&&o.tag!==null||K===38&&o.anchor!==null)||!sn(o)&&!Sr(o))break;A===null&&(A=U),J(o,!0,-1)?(T=!0,$=F,o.lineIndent>w?S=1:o.lineIndent===w?S=0:o.lineIndent<w&&(S=-1)):$=!1}if($&&($=T||v),S===1||p===u)if(s===u||a===u?M=w:M=w+1,V=o.position-o.lineStart,S===1)if($&&(ui(o,V)||rn(o,V,M))||$r(o,M))D=!0;else{let K=o.input.charCodeAt(o.position);A!==null&&F&&!$&&K!==124&&K!==62&&on(o,A,A.position-A.lineStart,M)||b&&nn(o,M)||tt(o,M)||kr(o,M)?D=!0:Cr(o)?(D=!0,(o.tag!==null||o.anchor!==null)&&N(o,"alias node should not have any properties")):tn(o,M,s===u)&&(D=!0,o.tag===null&&(o.tag="?")),o.anchor!==null&&fe(o,o.anchor,o.result)}else S===0&&(D=$&&ui(o,V));if(o.tag===null)o.anchor!==null&&fe(o,o.anchor,o.result);else if(o.tag==="?"){o.result!==null&&o.kind!=="scalar"&&N(o,'unacceptable node kind for !<?> tag; it should be "scalar", not "'+o.kind+'"');for(let K=0,U=o.implicitTypes.length;K<U;K+=1)if(R=o.implicitTypes[K],R.resolve(o.result)){o.result=R.construct(o.result),o.tag=R.tag,o.anchor!==null&&fe(o,o.anchor,o.result);break}}else if(o.tag!=="!"){if(i.call(o.typeMap[o.kind||"fallback"],o.tag))R=o.typeMap[o.kind||"fallback"][o.tag];else{R=null;let K=o.typeMap.multi[o.kind||"fallback"];for(let U=0,Y=K.length;U<Y;U+=1)if(o.tag.slice(0,K[U].tag.length)===K[U].tag){R=K[U];break}}R||N(o,"unknown tag !<"+o.tag+">"),o.result!==null&&R.kind!==o.kind&&N(o,"unacceptable node kind for !<"+o.tag+'> tag; it should be "'+R.kind+'", not "'+o.kind+'"'),R.resolve(o.result,o.tag)?(o.result=R.construct(o.result,o.tag),o.anchor!==null&&fe(o,o.anchor,o.result)):N(o,"cannot resolve a node with !<"+o.tag+"> explicit tag")}return o.listener!==null&&o.listener("close",o),o.depth-=1,o.tag!==null||o.anchor!==null||D}function Er(o){let w=o.position,u=!1,g;for(o.version=null,o.checkLineBreaks=o.legacy,o.tagMap=Object.create(null),o.anchorMap=Object.create(null);(g=o.input.charCodeAt(o.position))!==0&&(J(o,!0,-1),g=o.input.charCodeAt(o.position),!(o.lineIndent>0||g!==37));){u=!0,g=o.input.charCodeAt(++o.position);let v=o.position;for(;g!==0&&!oe(g);)g=o.input.charCodeAt(++o.position);let b=o.input.slice(v,o.position),$=[];for(b.length<1&&N(o,"directive name must not be less than one character in length");g!==0;){for(;Ce(g);)g=o.input.charCodeAt(++o.position);if(g===35){do g=o.input.charCodeAt(++o.position);while(g!==0&&!ve(g));break}if(ve(g))break;for(v=o.position;g!==0&&!oe(g);)g=o.input.charCodeAt(++o.position);$.push(o.input.slice(v,o.position))}g!==0&&qt(o),i.call(Xe,b)?Xe[b](o,b,$):jt(o,'unknown document directive "'+b+'"')}if(J(o,!0,-1),o.lineIndent===0&&o.input.charCodeAt(o.position)===45&&o.input.charCodeAt(o.position+1)===45&&o.input.charCodeAt(o.position+2)===45?(o.position+=3,J(o,!0,-1)):u&&N(o,"directives end mark is expected"),it(o,o.lineIndent-1,p,!1,!0),J(o,!0,-1),o.checkLineBreaks&&O.test(o.input.slice(w,o.position))&&jt(o,"non-ASCII line breaks are interpreted as content"),o.documents.push(o.result),o.position===o.lineStart&&et(o)){o.input.charCodeAt(o.position)===46&&(o.position+=3,J(o,!0,-1));return}o.position<o.length-1&&N(o,"end of the stream or a document separator is expected")}function hi(o,w){o=String(o),w=w||{},o.length!==0&&(o.charCodeAt(o.length-1)!==10&&o.charCodeAt(o.length-1)!==13&&(o+=`
`),o.charCodeAt(0)===65279&&(o=o.slice(1)));let u=new br(o,w),g=o.indexOf("\0");for(g!==-1&&(u.position=g,N(u,"null byte is not allowed in input")),u.input+="\0";u.input.charCodeAt(u.position)===32;)u.lineIndent+=1,u.position+=1;for(;u.position<u.length-1;)Er(u);return u.documents}function Ae(o,w,u){w!==null&&typeof w=="object"&&typeof u>"u"&&(u=w,w=null);let g=hi(o,u);if(typeof w!="function")return g;for(let v=0,b=g.length;v<b;v+=1)w(g[v])}function Ar(o,w){let u=hi(o,w);if(u.length!==0){if(u.length===1)return u[0];throw new n("expected a single document in the stream, but found more")}}return tr.loadAll=Ae,tr.load=Ar,tr}var Ts={},gl;function yc(){if(gl)return Ts;gl=1;let r=Hi(),n=Mi(),e=Ps(),t=Object.prototype.toString,i=Object.prototype.hasOwnProperty,s=65279,a=9,c=10,p=13,m=32,_=33,y=34,k=35,E=37,H=38,O=39,te=42,De=44,Ft=45,kt=58,ve=61,Ce=62,oe=63,Ze=64,Gi=91,Yi=93,vr=96,ai=123,yr=124,li=125,ee={};ee[0]="\\0",ee[7]="\\a",ee[8]="\\b",ee[9]="\\t",ee[10]="\\n",ee[11]="\\v",ee[12]="\\f",ee[13]="\\r",ee[27]="\\e",ee[34]='\\"',ee[92]="\\\\",ee[133]="\\N",ee[160]="\\_",ee[8232]="\\L",ee[8233]="\\P";let Qi=["y","Y","yes","Yes","YES","on","On","ON","n","N","no","No","NO","off","Off","OFF"],br=/^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;function Ji(u,g){if(g===null)return{};let v={},b=Object.keys(g);for(let $=0,S=b.length;$<S;$+=1){let T=b[$],D=String(g[T]);T.slice(0,2)==="!!"&&(T="tag:yaml.org,2002:"+T.slice(2));let A=u.compiledTypeMap.fallback[T];A&&i.call(A.styleAliases,D)&&(D=A.styleAliases[D]),v[T]=D}return v}function N(u){let g,v,b=u.toString(16).toUpperCase();if(u<=255)g="x",v=2;else if(u<=65535)g="u",v=4;else if(u<=4294967295)g="U",v=8;else throw new n("code point within a string may not be greater than 0xFFFFFFFF");return"\\"+g+r.repeat("0",v-b.length)+b}let jt=1,fe=2;function wr(u){this.schema=u.schema||e,this.indent=Math.max(1,u.indent||2),this.noArrayIndent=u.noArrayIndent||!1,this.skipInvalid=u.skipInvalid||!1,this.flowLevel=r.isNothing(u.flowLevel)?-1:u.flowLevel,this.styleMap=Ji(this.schema,u.styles||null),this.sortKeys=u.sortKeys||!1,this.lineWidth=u.lineWidth||80,this.noRefs=u.noRefs||!1,this.noCompatMode=u.noCompatMode||!1,this.condenseFlow=u.condenseFlow||!1,this.quotingType=u.quotingType==='"'?fe:jt,this.forceQuotes=u.forceQuotes||!1,this.replacer=typeof u.replacer=="function"?u.replacer:null,this.implicitTypes=this.schema.compiledImplicit,this.explicitTypes=this.schema.compiledExplicit,this.tag=null,this.result="",this.duplicates=[],this.usedDuplicates=null}function Zi(u,g){let v=r.repeat(" ",g),b=0,$="",S=u.length;for(;b<S;){let T,D=u.indexOf(`
`,b);D===-1?(T=u.slice(b),b=S):(T=u.slice(b,D+1),b=D+1),T.length&&T!==`
`&&($+=v),$+=T}return $}function di(u,g){return`
`+r.repeat(" ",u.indent*g)}function Xi(u,g){for(let v=0,b=u.implicitTypes.length;v<b;v+=1)if(u.implicitTypes[v].resolve(g))return!0;return!1}function $t(u){return u===m||u===a}function Xe(u){return u>=32&&u<=126||u>=161&&u<=55295&&u!==8232&&u!==8233||u>=57344&&u<=65533&&u!==s||u>=65536&&u<=1114111}function Ee(u){return Xe(u)&&u!==s&&u!==p&&u!==c}function ci(u,g,v){let b=Ee(u),$=b&&!$t(u);return(v?b:b&&u!==De&&u!==Gi&&u!==Yi&&u!==ai&&u!==li)&&u!==k&&!(g===kt&&!$)||Ee(g)&&!$t(g)&&u===k||g===kt&&$}function en(u){return Xe(u)&&u!==s&&!$t(u)&&u!==Ft&&u!==oe&&u!==kt&&u!==De&&u!==Gi&&u!==Yi&&u!==ai&&u!==li&&u!==k&&u!==H&&u!==te&&u!==_&&u!==yr&&u!==ve&&u!==Ce&&u!==O&&u!==y&&u!==E&&u!==Ze&&u!==vr}function xr(u){return!$t(u)&&u!==kt}function ye(u,g){let v=u.charCodeAt(g),b;return v>=55296&&v<=56319&&g+1<u.length&&(b=u.charCodeAt(g+1),b>=56320&&b<=57343)?(v-55296)*1024+b-56320+65536:v}function qt(u){return/^\n* /.test(u)}let J=1,et=2,Ut=3,tn=4,tt=5;function kr(u,g,v,b,$,S,T,D){let A,R=0,M=null,V=!1,F=!1,K=b!==-1,U=-1,Y=en(ye(u,0))&&xr(ye(u,u.length-1));if(g||T)for(A=0;A<u.length;R>=65536?A+=2:A++){if(R=ye(u,A),!Xe(R))return tt;Y=Y&&ci(R,M,D),M=R}else{for(A=0;A<u.length;R>=65536?A+=2:A++){if(R=ye(u,A),R===c)V=!0,K&&(F=F||A-U-1>b&&u[U+1]!==" ",U=A);else if(!Xe(R))return tt;Y=Y&&ci(R,M,D),M=R}F=F||K&&A-U-1>b&&u[U+1]!==" "}return!V&&!F?Y&&!T&&!$(u)?J:S===fe?tt:et:v>9&&qt(u)?tt:T?S===fe?tt:et:F?tn:Ut}function $r(u,g,v,b,$){u.dump=(function(){if(g.length===0)return u.quotingType===fe?'""':"''";if(!u.noCompatMode&&(Qi.indexOf(g)!==-1||br.test(g)))return u.quotingType===fe?'"'+g+'"':"'"+g+"'";let S=u.indent*Math.max(1,v),T=u.lineWidth===-1?-1:Math.max(Math.min(u.lineWidth,40),u.lineWidth-S),D=b||u.flowLevel>-1&&v>=u.flowLevel;function A(R){return Xi(u,R)}switch(kr(g,D,u.indent,T,A,u.quotingType,u.forceQuotes&&!b,$)){case J:return g;case et:return"'"+g.replace(/'/g,"''")+"'";case Ut:return"|"+nn(g,u.indent)+ui(Zi(g,S));case tn:return">"+nn(g,u.indent)+ui(Zi(rn(g,T),S));case tt:return'"'+Sr(g)+'"';default:throw new n("impossible error: invalid scalar style")}})()}function nn(u,g){let v=qt(u)?String(g):"",b=u[u.length-1]===`
`,S=b&&(u[u.length-2]===`
`||u===`
`)?"+":b?"":"-";return v+S+`
`}function ui(u){return u[u.length-1]===`
`?u.slice(0,-1):u}function rn(u,g){let v=/(\n+)([^\n]*)/g,b=(function(){let D=u.indexOf(`
`);return D=D!==-1?D:u.length,v.lastIndex=D,sn(u.slice(0,D),g)})(),$=u[0]===`
`||u[0]===" ",S,T;for(;T=v.exec(u);){let D=T[1],A=T[2];S=A[0]===" ",b+=D+(!$&&!S&&A!==""?`
`:"")+sn(A,g),$=S}return b}function sn(u,g){if(u===""||u[0]===" ")return u;let v=/ [^ ]/g,b,$=0,S,T=0,D=0,A="";for(;b=v.exec(u);)D=b.index,D-$>g&&(S=T>$?T:D,A+=`
`+u.slice($,S),$=S+1),T=D;return A+=`
`,u.length-$>g&&T>$?A+=u.slice($,T)+`
`+u.slice(T+1):A+=u.slice($),A.slice(1)}function Sr(u){let g="",v=0;for(let b=0;b<u.length;v>=65536?b+=2:b++){v=ye(u,b);let $=ee[v];!$&&Xe(v)?(g+=u[b],v>=65536&&(g+=u[b+1])):g+=$||N(v)}return g}function Cr(u,g,v){let b="",$=u.tag;for(let S=0,T=v.length;S<T;S+=1){let D=v[S];u.replacer&&(D=u.replacer.call(v,String(S),D)),(Ae(u,g,D,!1,!1)||typeof D>"u"&&Ae(u,g,null,!1,!1))&&(b!==""&&(b+=","+(u.condenseFlow?"":" ")),b+=u.dump)}u.tag=$,u.dump="["+b+"]"}function on(u,g,v,b){let $="",S=u.tag;for(let T=0,D=v.length;T<D;T+=1){let A=v[T];u.replacer&&(A=u.replacer.call(v,String(T),A)),(Ae(u,g+1,A,!0,!0,!1,!0)||typeof A>"u"&&Ae(u,g+1,null,!0,!0,!1,!0))&&((!b||$!=="")&&($+=di(u,g)),u.dump&&c===u.dump.charCodeAt(0)?$+="-":$+="- ",$+=u.dump)}u.tag=S,u.dump=$||"[]"}function it(u,g,v){let b="",$=u.tag,S=Object.keys(v);for(let T=0,D=S.length;T<D;T+=1){let A="";b!==""&&(A+=", "),u.condenseFlow&&(A+='"');let R=S[T],M=v[R];u.replacer&&(M=u.replacer.call(v,R,M)),Ae(u,g,R,!1,!1)&&(u.dump.length>1024&&(A+="? "),A+=u.dump+(u.condenseFlow?'"':"")+":"+(u.condenseFlow?"":" "),Ae(u,g,M,!1,!1)&&(A+=u.dump,b+=A))}u.tag=$,u.dump="{"+b+"}"}function Er(u,g,v,b){let $="",S=u.tag,T=Object.keys(v);if(u.sortKeys===!0)T.sort();else if(typeof u.sortKeys=="function")T.sort(u.sortKeys);else if(u.sortKeys)throw new n("sortKeys must be a boolean or a function");for(let D=0,A=T.length;D<A;D+=1){let R="";(!b||$!=="")&&(R+=di(u,g));let M=T[D],V=v[M];if(u.replacer&&(V=u.replacer.call(v,M,V)),!Ae(u,g+1,M,!0,!0,!0))continue;let F=u.tag!==null&&u.tag!=="?"||u.dump&&u.dump.length>1024;F&&(u.dump&&c===u.dump.charCodeAt(0)?R+="?":R+="? "),R+=u.dump,F&&(R+=di(u,g)),Ae(u,g+1,V,!0,F)&&(u.dump&&c===u.dump.charCodeAt(0)?R+=":":R+=": ",R+=u.dump,$+=R)}u.tag=S,u.dump=$||"{}"}function hi(u,g,v){let b=v?u.explicitTypes:u.implicitTypes;for(let $=0,S=b.length;$<S;$+=1){let T=b[$];if((T.instanceOf||T.predicate)&&(!T.instanceOf||typeof g=="object"&&g instanceof T.instanceOf)&&(!T.predicate||T.predicate(g))){if(v?T.multi&&T.representName?u.tag=T.representName(g):u.tag=T.tag:u.tag="?",T.represent){let D=u.styleMap[T.tag]||T.defaultStyle,A;if(t.call(T.represent)==="[object Function]")A=T.represent(g,D);else if(i.call(T.represent,D))A=T.represent[D](g,D);else throw new n("!<"+T.tag+'> tag resolver accepts not "'+D+'" style');u.dump=A}return!0}}return!1}function Ae(u,g,v,b,$,S,T){u.tag=null,u.dump=v,hi(u,v,!1)||hi(u,v,!0);let D=t.call(u.dump),A=b;b&&(b=u.flowLevel<0||u.flowLevel>g);let R=D==="[object Object]"||D==="[object Array]",M,V;if(R&&(M=u.duplicates.indexOf(v),V=M!==-1),(u.tag!==null&&u.tag!=="?"||V||u.indent!==2&&g>0)&&($=!1),V&&u.usedDuplicates[M])u.dump="*ref_"+M;else{if(R&&V&&!u.usedDuplicates[M]&&(u.usedDuplicates[M]=!0),D==="[object Object]")b&&Object.keys(u.dump).length!==0?(Er(u,g,u.dump,$),V&&(u.dump="&ref_"+M+u.dump)):(it(u,g,u.dump),V&&(u.dump="&ref_"+M+" "+u.dump));else if(D==="[object Array]")b&&u.dump.length!==0?(u.noArrayIndent&&!T&&g>0?on(u,g-1,u.dump,$):on(u,g,u.dump,$),V&&(u.dump="&ref_"+M+u.dump)):(Cr(u,g,u.dump),V&&(u.dump="&ref_"+M+" "+u.dump));else if(D==="[object String]")u.tag!=="?"&&$r(u,u.dump,g,S,A);else{if(D==="[object Undefined]")return!1;if(u.skipInvalid)return!1;throw new n("unacceptable kind of an object to dump "+D)}if(u.tag!==null&&u.tag!=="?"){let F=encodeURI(u.tag[0]==="!"?u.tag.slice(1):u.tag).replace(/!/g,"%21");u.tag[0]==="!"?F="!"+F:F.slice(0,18)==="tag:yaml.org,2002:"?F="!!"+F.slice(18):F="!<"+F+">",u.dump=F+" "+u.dump}}return!0}function Ar(u,g){let v=[],b=[];o(u,v,b);let $=b.length;for(let S=0;S<$;S+=1)g.duplicates.push(v[b[S]]);g.usedDuplicates=new Array($)}function o(u,g,v){if(u!==null&&typeof u=="object"){let b=g.indexOf(u);if(b!==-1)v.indexOf(b)===-1&&v.push(b);else if(g.push(u),Array.isArray(u))for(let $=0,S=u.length;$<S;$+=1)o(u[$],g,v);else{let $=Object.keys(u);for(let S=0,T=$.length;S<T;S+=1)o(u[$[S]],g,v)}}}function w(u,g){g=g||{};let v=new wr(g);v.noRefs||Ar(u,v);let b=u;return v.replacer&&(b=v.replacer.call({"":b},"",b)),Ae(v,0,b,!0,!0)?v.dump+`
`:""}return Ts.dump=w,Ts}var fl;function bc(){if(fl)return le;fl=1;let r=vc(),n=yc();function e(t,i){return function(){throw new Error("Function yaml."+t+" is removed in js-yaml 4. Use yaml."+i+" instead, which is now safe by default.")}}return le.Type=he(),le.Schema=vl(),le.FAILSAFE_SCHEMA=xl(),le.JSON_SCHEMA=El(),le.CORE_SCHEMA=Al(),le.DEFAULT_SCHEMA=Ps(),le.load=r.load,le.loadAll=r.loadAll,le.dump=n.dump,le.YAMLException=Mi(),le.types={binary:Pl(),float:Cl(),map:wl(),null:kl(),pairs:Dl(),set:Il(),timestamp:Ll(),bool:$l(),int:Sl(),merge:Tl(),omap:Rl(),seq:bl(),str:yl()},le.safeLoad=e("safeLoad","load"),le.safeLoadAll=e("safeLoadAll","loadAll"),le.safeDump=e("safeDump","dump"),le}var wc=bc(),xc=gc(wc),{Type:Vm,Schema:Km,FAILSAFE_SCHEMA:Gm,JSON_SCHEMA:Ym,CORE_SCHEMA:Qm,DEFAULT_SCHEMA:Jm,load:ir,loadAll:Zm,dump:zi,YAMLException:Xm,types:e_,safeLoad:t_,safeLoadAll:i_,safeDump:n_}=xc;var kc={light:"mdi:lightbulb",switch:"mdi:toggle-switch-variant",binary_sensor:"mdi:motion-sensor",sensor:"mdi:eye",person:"mdi:account",device_tracker:"mdi:account",climate:"mdi:thermostat",cover:"mdi:window-shutter",media_player:"mdi:cast",lock:"mdi:lock",fan:"mdi:fan",weather:"mdi:weather-partly-cloudy",input_boolean:"mdi:toggle-switch",event:"mdi:eye-check",script:"mdi:script-text",template:"mdi:code-braces"},Rs="mdi:eye";function ut(r,n){let e=r?.states?.[n]?.attributes?.friendly_name;return typeof e=="string"&&e?e:n}function $c(r,n){let e=r?.states?.[n]?.attributes?.icon;if(typeof e=="string"&&e)return e;let t=n.split(".")[0];return kc[t]??Rs}function Oi(r,n){let e=r?.states?.[n];return e&&customElements.get("ha-state-icon")?d`<ha-state-icon class="row-icon" .hass=${r} .stateObj=${e}></ha-state-icon>`:d`<ha-icon class="row-icon" icon=${$c(r,n)}></ha-icon>`}var Nl=C`
  .row-icon {
    flex: 0 0 auto;
    color: var(--secondary-text-color, #888);
    --mdc-icon-size: 22px;
  }
  .row-text {
    flex: 1;
    min-width: 0;
  }
  .row-title {
    color: var(--primary-text-color, #212121);
  }
  .row-detail {
    color: var(--secondary-text-color, #888);
    font-size: 0.8em;
    margin-top: 0.1rem;
    word-break: break-word;
  }
`;var ze=class extends L{constructor(){super(...arguments);this.value=null;this._mode="form";this._yamlText="";this._yamlError=null;this._computeFieldLabel=e=>rs(this.hass,this._picked??"",e.name);this._computeFieldHelper=e=>{let i=this._currentFields()?.[e.name]?.description;return typeof i=="string"?i:""}}willUpdate(e){super.willUpdate?.(e),e.has("value")&&this._mode==="form"&&(this._yamlText=zi(this.value??{}))}connectedCallback(){super.connectedCallback(),this.hasUpdated||(this._yamlText=zi(this.value??{})),Rt(this,this._yamlError)}_setMode(e){e!==this._mode&&(e==="form"&&this._yamlError!==null||(e==="yaml"&&(this._yamlText=zi(this.value??{})),this._mode=e))}_onYamlInput(e){this._yamlText=e;let t;try{t=ir(e)??{}}catch(p){this._setYamlError(p.message);return}if(typeof t!="object"||Array.isArray(t)){this._setYamlError(l(this.hass,"ui.yaml_expect_object","Expected an object"));return}let i=t,s=i.script;if(typeof s!="string"||!s.startsWith("script.")){this._setYamlError(l(this.hass,"ui.yaml_script_string","`script` must be a 'script.<name>' string"));return}let a=i.args;if(a!==void 0&&(typeof a!="object"||Array.isArray(a)||a===null)){this._setYamlError(l(this.hass,"ui.yaml_args_object","`args` must be an object if present"));return}let c=i.triggers;if(c!==void 0&&(!Array.isArray(c)||!c.every(p=>typeof p=="string"))){this._setYamlError(l(this.hass,"ui.yaml_triggers_list","`triggers` must be a list of entity_id strings if present"));return}this._setYamlError(null),this._emit({script:s,args:a??{},triggers:c})}_setYamlError(e){this._yamlError!==e&&(this._yamlError=e,Rt(this,e))}_emit(e){this.value=e,W(this,this.value)}_scriptIds(){let e=this.hass?.services;return Object.keys(e?.script??{}).sort().map(i=>`script.${i}`)}_label(e){return ut(this.hass,e)}_fieldsFor(e){if(!e)return;let t=e.replace(/^script\./,"");return this.hass?.services?.script?.[t]?.fields}get _picked(){return this.value&&typeof this.value=="object"?this.value.script:null}_currentFields(){return this._fieldsFor(this._picked)}_defaultArgs(e){let t=this._fieldsFor(e)??{},i={};for(let[s,a]of Object.entries(t))a&&Object.hasOwn(a,"default")&&(i[s]=a.default);return i}_pickerSchema(){return[{name:"script",selector:{select:{mode:"dropdown",options:this._scriptIds().map(e=>({value:e,label:this._label(e)}))}}}]}_pickScript(e){this._emit(e?{script:e,args:this._defaultArgs(e)}:null),this._yamlText=zi(this.value??{}),this._setYamlError(null)}_argsSchema(){let e=this._currentFields();return e?Object.entries(e).map(([t,i])=>({name:t,required:i.required,selector:si(i.selector)})):[]}_updateArgs(e){if(!this.value||typeof this.value!="object")return;let t=Object.fromEntries(Object.entries(e).filter(([,i])=>i!==void 0));this._emit({script:this.value.script,args:t,triggers:this.value.triggers})}get _triggers(){return this.value&&typeof this.value=="object"&&this.value.triggers||[]}_setTriggers(e){!this.value||typeof this.value!="object"||this._emit({script:this.value.script,args:this.value.args,triggers:e})}_removeTrigger(e){this._setTriggers(this._triggers.filter(t=>t!==e))}_addTrigger(e){this._triggers.includes(e)||this._setTriggers([...this._triggers,e])}render(){let e=this._picked,t=this._argsSchema(),i=(this.value&&typeof this.value=="object"?this.value.args:{})??{},s=t.length>0;return d`
      <div class="section">
        <h4>${l(this.hass,"ui.script","Script")}</h4>
        ${this._renderPicker(e)}
      </div>
      ${e?d`
        <div class="tabs">
          <button
            type="button"
            ?disabled=${this._yamlError!==null}
            title=${this._yamlError??""}
            class=${this._mode==="form"?"active":""}
            @click=${()=>this._setMode("form")}
          >${l(this.hass,"ui.form","Form")}</button>
          <button
            type="button"
            class=${this._mode==="yaml"?"active":""}
            @click=${()=>this._setMode("yaml")}
          >${l(this.hass,"ui.yaml","YAML")}</button>
        </div>
      `:""}
      ${e&&this._mode==="form"&&s?d`
        <div class="section args">
          <h4>${l(this.hass,"ui.arguments","Arguments")}</h4>
          ${this._renderArgs(t,i)}
        </div>
      `:""}
      ${e&&this._mode==="form"?this._renderTriggers():""}
      ${e&&this._mode==="yaml"?this._renderYaml():""}
    `}_renderTriggers(){let e=this._triggers;return d`
      <div class="section triggers">
        <h4>${l(this.hass,"ui.script_triggers","Triggers")}</h4>
        <p class="help">
          ${l(this.hass,"ui.script_triggers_help","Re-evaluate this scene when these entities change. A script is opaque, so templated references may be missed \u2014 add any it depends on.")}
        </p>
        ${this._renderTriggerPicker(e)}
      </div>
    `}_renderTriggerPicker(e){if(customElements.get("ha-form")){let t=[{name:"triggers",selector:{entity:{multiple:!0}}}];return d`<ha-form
        .hass=${this.hass}
        .schema=${t}
        .data=${{triggers:e}}
        .computeLabel=${()=>""}
        @value-changed=${i=>{i.stopPropagation(),this._setTriggers(i.detail.value.triggers??[])}}
      ></ha-form>`}return d`
      <div class="chips">
        ${e.length===0?d`<span class="muted">${l(this.hass,"ui.script_triggers_none","No triggers")}</span>`:e.map(t=>d`<span class="chip" data-test=${`trigger-${t}`}>
                ${t}
                <button type="button" class="x" title=${l(this.hass,"ui.remove","Remove")} @click=${()=>this._removeTrigger(t)}>×</button>
              </span>`)}
      </div>
      <input
        data-test="trigger-add-input"
        placeholder="entity_id"
        @change=${t=>{let i=t.target,s=i.value.trim();s&&this._addTrigger(s),i.value=""}}
      />
    `}_renderYaml(){let e=t=>{t.stopPropagation();let i=t.target.value??t.detail?.value??"";this._onYamlInput(i)};return customElements.get("ha-code-editor")?d`
        <ha-code-editor mode="yaml" .value=${this._yamlText} @value-changed=${e}></ha-code-editor>
        ${this._yamlError?d`<div class="error">${this._yamlError}</div>`:""}
      `:d`
      <textarea
        rows="6"
        style="width:100%;font-family:monospace;"
        .value=${this._yamlText}
        @input=${e}
      ></textarea>
      ${this._yamlError?d`<div class="error">${this._yamlError}</div>`:""}
    `}_renderArgs(e,t){return customElements.get("ha-form")?d`<ha-form
        .hass=${this.hass}
        .schema=${e}
        .data=${t}
        .computeLabel=${this._computeFieldLabel}
        .computeHelper=${this._computeFieldHelper}
        @value-changed=${i=>{i.stopPropagation(),this._updateArgs(i.detail.value)}}
      ></ha-form>`:d`${e.map(i=>{let s=t[i.name];return d`
        <label style="display:block;margin-bottom:0.4rem;">
          <span style="display:inline-block;min-width:8em;">${i.name}</span>
          <input
            .value=${s==null?"":String(s)}
            @change=${a=>{let c=a.target.value,p={...t,[i.name]:c};this._updateArgs(p)}}
          />
        </label>
      `})}`}_renderPicker(e){return customElements.get("ha-form")?d`<ha-form
        .hass=${this.hass}
        .schema=${this._pickerSchema()}
        .data=${{script:e??""}}
        .computeLabel=${()=>""}
        @value-changed=${t=>{t.stopPropagation(),this._pickScript(t.detail.value.script||null)}}
      ></ha-form>`:d`<select
      @change=${t=>this._pickScript(t.target.value||null)}>
      <option value="" ?selected=${!e}>(none)</option>
      ${this._scriptIds().map(t=>d`<option value=${t} ?selected=${t===e}>${this._label(t)}</option>`)}
    </select>`}};ze.styles=C`
    :host { display: block; }
    .section { margin-bottom: 1rem; }
    .section h4 { margin: 0 0 0.5rem 0; font-size: 0.95em; }
    .tabs { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
    .tabs button {
      background: transparent;
      border: 1px solid var(--divider-color, #ccc);
      padding: 0.25rem 0.6rem;
      border-radius: 4px;
      cursor: pointer;
      color: var(--primary-text-color, inherit);
    }
    .tabs button.active {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-color: transparent;
    }
    .tabs button[disabled] { opacity: 0.4; cursor: not-allowed; }
    .error {
      color: var(--error-color, #d32f2f);
      font-size: 0.85em;
      margin-top: 0.25rem;
      white-space: pre-wrap;
    }
    .chips { display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; }
    .chip {
      display: inline-flex; align-items: center; gap: 0.3rem;
      background: var(--secondary-background-color, #eee);
      color: var(--primary-text-color, inherit);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 12px; padding: 0.15rem 0.5rem; font-size: 0.85em;
    }
    .chip .x { background: none; border: none; cursor: pointer; color: inherit; font-size: 1em; line-height: 1; padding: 0; }
    .help { font-size: 0.8em; color: var(--secondary-text-color, #777); margin: 0 0 0.4rem 0; }
    .muted { color: var(--secondary-text-color, #777); font-size: 0.85em; }
  `,h([f({attribute:!1})],ze.prototype,"hass",2),h([f({attribute:!1})],ze.prototype,"value",2),h([x()],ze.prototype,"_mode",2),h([x()],ze.prototype,"_yamlText",2),h([x()],ze.prototype,"_yamlError",2),ze=h([P("ambience-script-predicate-input")],ze);var Ds=["dawn","sunrise","noon","sunset","dusk","midnight"];function Is(r){let n=r.trim(),e=n===""?0:parseInt(n,10);return Number.isNaN(e)?null:e}var Dt=class extends L{constructor(){super(...arguments);this.value={kind:"time",hh:12,mm:0}}_emit(e){W(this,e)}_onKindChange(e){let t=e.target.value;t!==this.value.kind&&(t==="time"?this._emit({kind:"time",hh:12,mm:0}):this._emit({kind:"sun",anchor:"sunset",offset_min:0}))}_onTimeChange(e){if(this.value.kind!=="time")return;let t=e.target.value,[i,s]=t.split(":").map(a=>parseInt(a,10));Number.isNaN(i)||Number.isNaN(s)||this._emit({kind:"time",hh:i,mm:s})}_onAnchorChange(e){if(this.value.kind!=="sun")return;let t=e.target.value;this._emit({...this.value,anchor:t})}_onOffsetChange(e){if(this.value.kind!=="sun")return;let t=Is(e.target.value);t!==null&&this._emit({...this.value,offset_min:t})}_onClampDirChange(e){if(this.value.kind!=="sun")return;let t=e.target.value;if(t===""){this._emit({kind:"sun",anchor:this.value.anchor,offset_min:this.value.offset_min});return}let i=this.value.clamp??Sc();this._emit({...this.value,clamp:{dir:t,hh:i.hh,mm:i.mm}})}_onClampTimeChange(e){if(this.value.kind!=="sun"||!this.value.clamp)return;let t=e.target.value,[i,s]=t.split(":").map(a=>parseInt(a,10));Number.isNaN(i)||Number.isNaN(s)||this._emit({...this.value,clamp:{dir:this.value.clamp.dir,hh:i,mm:s}})}_renderTime(e){let t=`${String(e.hh).padStart(2,"0")}:${String(e.mm).padStart(2,"0")}`;return d`<input type="time" .value=${t} @input=${this._onTimeChange} />`}_renderSun(e){let t=Ns(e.offset_min,this.hass),i=e.clamp?.dir??"",s=e.clamp?`${String(e.clamp.hh).padStart(2,"0")}:${String(e.clamp.mm).padStart(2,"0")}`:"";return d`
      <div class="sun">
        <div class="row">
          <select @change=${this._onAnchorChange}>
            ${Ds.map(a=>d`<option value=${a} ?selected=${a===e.anchor}>${we(this.hass,a)}</option>`)}
          </select>
          <input
            type="number"
            step="1"
            placeholder=${l(this.hass,"ui.offset_placeholder","Offset")}
            .value=${e.offset_min===0?"":String(e.offset_min)}
            @input=${this._onOffsetChange}
          />
          <span class="offset-hint">${t}</span>
        </div>
        <div class="row">
          <select @change=${this._onClampDirChange}>
            <option value="" ?selected=${i===""}>${l(this.hass,"ui.clamp_none","\u2014")}</option>
            <option value="not_before" ?selected=${i==="not_before"}>${l(this.hass,"ui.clamp_not_before","not before")}</option>
            <option value="not_after" ?selected=${i==="not_after"}>${l(this.hass,"ui.clamp_not_after","not after")}</option>
          </select>
          ${e.clamp?d`<input type="time" .value=${s} @input=${this._onClampTimeChange} />`:""}
        </div>
      </div>
    `}render(){return d`
      <select @change=${this._onKindChange}>
        <option value="time" ?selected=${this.value.kind==="time"}>${l(this.hass,"ui.endpoint_time","Time")}</option>
        <option value="sun" ?selected=${this.value.kind==="sun"}>${l(this.hass,"ui.endpoint_sun","Sun")}</option>
      </select>
      ${this.value.kind==="time"?this._renderTime(this.value):this._renderSun(this.value)}
    `}};Dt.styles=C`
    :host {
      display: inline-flex;
      gap: 0.5rem;
      /* Top-align so the kind dropdown (e.g. "Sun") lines up with the first
         input row, not the vertical centre of the two-row sun editor. */
      align-items: flex-start;
    }
    select, input {
      padding: 0.4rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: inherit;
      font: inherit;
    }
    .offset-hint {
      color: var(--secondary-text-color, #888);
      font-size: 0.85em;
      min-width: 3em;
    }
    .sun {
      display: inline-flex;
      flex-direction: column;
      gap: 0.4rem;
      align-items: flex-start;
    }
    .row {
      display: inline-flex;
      gap: 0.5rem;
      align-items: center;
    }
  `,h([f({attribute:!1})],Dt.prototype,"hass",2),h([f({attribute:!1})],Dt.prototype,"value",2),Dt=h([P("ambience-time-endpoint")],Dt);function Sc(){let r=new Date;return{hh:r.getHours(),mm:r.getMinutes()}}function Ns(r,n){if(r===0)return"";let e=Math.abs(r),t=r<0?"\u2212":"+";if(e%60===0){let i=e/60,s=i===1?l(n,"ui.unit_hour","hour"):l(n,"ui.unit_hours","hours");return`${t}${i} ${s}`}return`${t}${e} ${l(n,"ui.unit_min","min")}`}function nr(r,n){if(!r)return[];let e=Object.keys(r.builtins??{}),t=n?e.slice().sort(n):e,i=new Set(r.hidden??[]),s=Object.keys(r.custom??{}).filter(a=>!(a in(r.builtins??{})));return[...t.filter(a=>!i.has(a)),...s]}var Oe=class extends L{constructor(){super(...arguments);this._view={builtins:{},custom:{},hidden:[]};this._modal={mode:"closed"};this._error=""}static{this.styles=C`
    :host { display: block; }
    header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
    h2 { margin: 0; font-size: 1rem; font-weight: 600; }
    /* Fixed badge + actions columns so every row shares the same column
       boundaries (an override row has two icons, a built-in one). */
    .row {
      display: grid; grid-template-columns: 1fr 2fr 5rem 4rem; align-items: center;
      gap: 0.5rem; padding: 0.5rem 0; border-bottom: 1px solid var(--divider-color, #eee);
    }
    .name { font-weight: 500; }
    .def { color: var(--secondary-text-color); font-family: monospace; font-size: 0.9em; }
    .row.overridden .name, .row.overridden .def {
      text-decoration: line-through; opacity: 0.55;
    }
    .badge {
      justify-self: end;
      font-size: 0.7em; padding: 0.1em 0.5em; border-radius: 3px;
      background: var(--secondary-background-color, #eee); color: var(--secondary-text-color);
    }
    .actions { display: flex; gap: 0.3rem; }
    button.icon {
      background: none; border: none; padding: 0.2rem 0.4rem; cursor: pointer;
      color: var(--secondary-text-color); font-size: 1em;
    }
    button.icon:hover { color: var(--primary-color); }
    button.add { margin-top: 1rem; padding: 0.5rem 1rem; cursor: pointer; }
    .error { color: var(--error-color, #d32f2f); margin-bottom: 1rem; }
  `}async connectedCallback(){super.connectedCallback(),await this._reload()}async _reload(){try{this._view=await this._list(),this._error=""}catch(e){this._error=z(this.hass,e)}}async _saveState(e){try{await this._save(e,this._view.hidden),this._error=""}catch(t){return this._error=z(this.hass,t),!1}return await this._reload(),!0}_onEdit(e,t){this._modal={mode:"edit",id:e,initial:t}}async _onDelete(e){let t={...this._view.custom};delete t[e],await this._saveState(t)}_onAdd(){this._modal={mode:"add"}}async _onModalSave(e){e.stopPropagation();let{id:t,definition:i}=e.detail;await this._saveState({...this._view.custom,[t]:i})&&(this._modal={mode:"closed"})}_onModalCancel(){this._modal={mode:"closed"}}_takenIds(){return new Set([...Object.keys(this._view.builtins),...Object.keys(this._view.custom)])}_renderBuiltinRow(e,t,i){return d`
      <div class="row ${i?"overridden":""}">
        <span class="name">${this._label(e,{})}</span>
        <span class="def">${this._formatDef(t)}</span>
        <span class="badge">${l(this.hass,"ui.badge_builtin","builtin")}</span>
        <span class="actions">
          ${i?"":d`<button class="icon" title=${l(this.hass,"ui.title_override","Override")} @click=${()=>this._onEdit(e,t)}>✎</button>`}
        </span>
      </div>
    `}_renderCustomRow(e,t){return d`
      <div class="row custom">
        <span class="name">${this._label(e,this._view.custom)}</span>
        <span class="def">${this._formatDef(t)}</span>
        <span class="badge">${l(this.hass,"ui.badge_custom","custom")}</span>
        <span class="actions">
          <button class="icon" title=${l(this.hass,"ui.title_edit","Edit")} @click=${()=>this._onEdit(e,t)}>✎</button>
          <button class="icon" title=${l(this.hass,"ui.title_delete","Delete")} @click=${()=>this._onDelete(e)}>✕</button>
        </span>
      </div>
    `}render(){let e=this._view.custom,[t,i]=this._headingKey(),[s,a]=this._addKey();return d`
      <header>
        <h2>${l(this.hass,t,i)}</h2>
      </header>
      ${this._error?d`<p class="error">${this._error}</p>`:""}
      ${Object.entries(this._view.builtins).map(([c,p])=>{let m=e[c];return d`
          ${this._renderBuiltinRow(c,p,m!=null)}
          ${m!=null?this._renderCustomRow(c,m):""}
        `})}
      ${Object.entries(e).filter(([c])=>!(c in this._view.builtins)).map(([c,p])=>this._renderCustomRow(c,p))}
      <button class="add" @click=${this._onAdd}>${l(this.hass,s,a)}</button>
      ${this._renderModal()}
    `}};h([f({attribute:!1})],Oe.prototype,"hass",2),h([x()],Oe.prototype,"_view",2),h([x()],Oe.prototype,"_modal",2),h([x()],Oe.prototype,"_error",2);var Fi={kind:"any"},Hl={from:{kind:"time",hh:9,mm:0},to:{kind:"time",hh:17,mm:0}},Ml=["daytime","dawn","morning","afternoon","evening","nighttime"];function Cc(r,n){let e=Ml.indexOf(r),t=Ml.indexOf(n);return e===-1&&t===-1?0:e===-1?1:t===-1?-1:e-t}var Fe=class extends L{constructor(){super(...arguments);this.value=null;this._entries=[Fi];this._openIdx=0}willUpdate(e){e.has("value")&&this.value!==this._lastEmitted&&(this._entries=this._predicateToEntries(this.value),this._entries.length===0&&(this._entries=[Fi]),this._openIdx=Math.max(0,this._entries.length-1)),this._openIdx>=this._entries.length&&(this._openIdx=Math.max(0,this._entries.length-1))}updated(){this.shadowRoot?.querySelectorAll(".entry select")?.forEach(t=>{let i=this._entries[this._openIdx];if(!i)return;let s=i.kind==="any"?"__any__":i.kind==="range"?"__custom__":i.period;t.value!==s&&(t.value=s)})}_predicateToEntries(e){return e===null?[Fi]:(Array.isArray(e)?e:[e]).map(i=>"period"in i?{kind:"period",period:i.period}:{kind:"range",from:i.from,to:i.to})}_emit(e){let t=e.filter(s=>s.kind!=="any").map(s=>s.kind==="period"?{period:s.period}:{from:s.from,to:s.to}),i=t.length===0?null:t.length===1?t[0]:t;this._lastEmitted=i,this.value=i,W(this,i)}_effectiveIds(){return nr(this.periods,Cc)}_onSelectChange(e,t){let i=t.target.value,s=[...this._entries];i==="__any__"?s[e]=Fi:i==="__custom__"?s[e]={kind:"range",...Hl}:s[e]={kind:"period",period:i},this._entries=s,this._emit(s)}_onRangeChange(e,t,i){i.stopPropagation();let s=this._entries[e];if(s?.kind!=="range")return;let a=[...this._entries];a[e]={...s,[t]:i.detail.value},this._entries=a,this._emit(a)}_onRemove(e){let t=this._entries.filter((i,s)=>s!==e);this._entries=t.length===0?[Fi]:t,this._openIdx>=this._entries.length?this._openIdx=Math.max(0,this._entries.length-1):e<this._openIdx&&(this._openIdx-=1),this._emit(this._entries)}_onAdd(){let e=[...this._entries,{kind:"range",...Hl}];this._entries=e,this._openIdx=e.length-1,this._emit(e)}_onChipClick(e){this._openIdx=e}_renderChip(e,t){let i;return e.kind==="any"?i=l(this.hass,"ui.any_placeholder","(any)"):e.kind==="period"?i=er({period:e.period},{hass:this.hass,periods:this.periods}):i=er({from:e.from,to:e.to},{hass:this.hass,periods:this.periods}),d`
      <div class="summary-chip" @click=${()=>this._onChipClick(t)}>
        <span class="chip-label">${i}</span>
        ${this._entries.length>1?d`<button class="remove" @click=${s=>{s.stopPropagation(),this._onRemove(t)}} title=${l(this.hass,"ui.remove","Remove")}>✕</button>`:""}
      </div>
    `}_renderEntry(e,t,i){let s=this._effectiveIds(),a=this.periods?.custom??{};return d`
      <div class="entry">
        <div class="entry-header">
          <select @change=${c=>this._onSelectChange(t,c)}>
            ${i?d`<option value="__any__">${l(this.hass,"ui.any_time","Any time")}</option>`:""}
            <option value="__custom__">${l(this.hass,"ui.custom_range","Custom range")}</option>
            <option disabled>──────</option>
            ${s.map(c=>d`<option value=${c}>
                ${Ie(this.hass,c,a)}${a[c]&&!this.periods?.builtins[c]?l(this.hass,"ui.custom_suffix"," (custom)"):""}
              </option>`)}
          </select>
          ${this._entries.length>1?d`<button class="remove" @click=${()=>this._onRemove(t)} title=${l(this.hass,"ui.remove","Remove")}>✕</button>`:""}
        </div>
        ${e.kind==="range"?d`
              <div class="range-row">
                <label>${l(this.hass,"ui.from_label","From")}</label>
                <ambience-time-endpoint
                  .hass=${this.hass}
                  .value=${e.from}
                  @value-changed=${c=>this._onRangeChange(t,"from",c)}
                ></ambience-time-endpoint>
              </div>
              <div class="range-row">
                <label>${l(this.hass,"ui.to_label","To")}</label>
                <ambience-time-endpoint
                  .hass=${this.hass}
                  .value=${e.to}
                  @value-changed=${c=>this._onRangeChange(t,"to",c)}
                ></ambience-time-endpoint>
              </div>`:""}
      </div>
    `}render(){let e=this._entries.some(i=>i.kind!=="any"),t=this._entries.length>1;return d`
      ${this._entries.map((i,s)=>t&&s!==this._openIdx?this._renderChip(i,s):this._renderEntry(i,s,s===0))}
      ${e?d`<button class="add-btn" @click=${this._onAdd}>${l(this.hass,"ui.add_time_range","+ add another time range")}</button>`:""}
    `}};Fe.styles=C`
    :host { display: block; }
    .entry {
      display: flex; flex-direction: column; gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .entry-header { display: flex; align-items: center; gap: 0.5rem; }
    select { padding: 0.4rem; flex: 1; }
    .remove {
      background: none; border: none; color: var(--secondary-text-color, #888);
      cursor: pointer; font-size: 1.1em;
    }
    .range-row { display: flex; align-items: flex-start; gap: 0.5rem; }
    .range-row label { min-width: 3em; font-size: 0.9em; color: var(--secondary-text-color); }
    .add-btn {
      background: none; border: 1px dashed var(--divider-color, #ccc);
      padding: 0.4rem 0.8rem; border-radius: 4px; cursor: pointer; color: inherit;
    }
    .summary-chip {
      display: flex; align-items: center; gap: 0.5rem;
      padding: 0.4rem 0.6rem;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 4px;
      margin-bottom: 0.5rem;
      background: var(--secondary-background-color, #f5f5f5);
      cursor: pointer;
    }
    .summary-chip:hover { border-color: var(--primary-color, #03a9f4); }
    .chip-label { flex: 1; }
  `,h([f({attribute:!1})],Fe.prototype,"value",2),h([f({attribute:!1})],Fe.prototype,"periods",2),h([f({attribute:!1})],Fe.prototype,"hass",2),h([x()],Fe.prototype,"_entries",2),h([x()],Fe.prototype,"_openIdx",2),Fe=h([P("ambience-time-of-day-input")],Fe);function xe(r,n,e,t,i){return customElements.get("ha-form")?d`<ha-form
      class=${n}
      .hass=${r}
      .schema=${[{name:n,required:!0,selector:{select:{mode:"dropdown",options:t}}}]}
      .data=${{[n]:e}}
      .computeLabel=${()=>""}
      @value-changed=${a=>{a.stopPropagation();let c=a.detail.value[n];c&&i(c)}}
    ></ha-form>`:d`<select
    class=${n}
    @change=${s=>i(s.target.value)}
  >
    ${t.map(s=>d`<option value=${s.value} ?selected=${s.value===e}>${s.label}</option>`)}
  </select>`}function oi(r,n,e,t,i){return customElements.get("ha-form")?d`<ha-form
      class="field"
      data-field="sensors"
      .hass=${r}
      .schema=${n}
      .data=${{sensors:e}}
      .computeLabel=${()=>""}
      @value-changed=${s=>{s.stopPropagation(),i(s.detail.value.sensors??[])}}
    ></ha-form>`:d`<input
    class="field"
    data-field="sensors"
    type="text"
    placeholder=${t}
    .value=${e.join(", ")}
    @change=${s=>i(s.target.value.split(",").map(a=>a.trim()).filter(a=>a!==""))}
  />`}function ji(r,n,e,t,i,s){return customElements.get("ha-form")?d`<ha-form
      .hass=${r}
      .schema=${[{name:n,selector:t}]}
      .data=${{[n]:e??""}}
      .computeLabel=${()=>""}
      @value-changed=${c=>{c.stopPropagation(),s(c.detail.value[n]||null)}}
    ></ha-form>`:d`<input
    type="text"
    placeholder=${i}
    .value=${e??""}
    @change=${a=>s(a.target.value||null)}
  />`}function ht(r){return r?.states??{}}function rr(r){let n=r?.state;return typeof n=="string"&&n.trim()!==""&&Number.isFinite(Number(n))}function Hs(r,n){let e=`${n}.`;return Object.keys(ht(r)).filter(t=>t.startsWith(e)).sort().map(t=>({id:t,name:ut(r,t)}))}var Ms="__custom__";function Ec(r,n){return r.length===n.length&&r.every((e,t)=>e===n[t])}function zs(r,n,e){return typeof r=="number"&&r<0||typeof n=="number"&&n<0?l(e,"ui.lux_error_negative","Bounds must be 0 or greater."):typeof r=="number"&&!Number.isInteger(r)||typeof n=="number"&&!Number.isInteger(n)?l(e,"ui.lux_error_not_integer","Bounds must be whole numbers."):typeof r=="number"&&typeof n=="number"&&r>=n?l(e,"ui.lux_error_order","Min must be less than max."):null}function zl(r,n){if(r==null||typeof r!="object")return null;let e=r;return typeof e.range=="string"?null:zs(e.min,e.max,n)}function Ac(r){let n=r?.attributes;return n?.device_class==="illuminance"||n?.unit_of_measurement==="lx"||n?.state_class==="measurement"?!0:rr(r)}var pt=class extends L{constructor(){super(...arguments);this.value=null;this._candidatesOf=[];this._candidates=[];this._candidatesFresh=!1}_cur(){return this.value??{sensors:[],range:this._defaultRangeId()}}_sensors(){return this._cur().sensors??[]}_showQuant(){return this._sensors().length>1}_effectiveRangeIds(){return nr(this.luxRanges)}_defaultRangeId(){return this._effectiveRangeIds()[0]??"dark"}_isCustom(e){return e.range==null}_build(e){let t={...this._cur(),...e},i={sensors:t.sensors??[]};return this._isCustom(t)?(t.min!=null&&(i.min=t.min),t.max!=null&&(i.max=t.max)):i.range=t.range??this._defaultRangeId(),t.quant==="all"&&(i.quant="all"),t.negate===!0&&(i.negate=!0),i}_emit(e){this.value=e,W(this,e)}_setSensors(e){this._emit(e.length?this._build({sensors:e}):null)}_setQuant(e){this._emit(this._build({quant:e}))}_setNegate(e){this._emit(this._build({negate:e}))}_setBand(e){if(e===Ms){let t=this._cur();this._emit(this._build({range:void 0,min:t.min??0,max:t.max}))}else this._emit(this._build({range:e,min:void 0,max:void 0}))}_setMin(e){this._emit(this._build({min:e}))}_setMax(e){this._emit(this._build({max:e}))}_candidateIds(){let e=this.hass?.states,t=this._sensors();if(this._candidatesFresh&&this._candidatesFor===e&&Ec(this._candidatesOf,t))return this._candidates;let i=new Set(t);for(let s of Object.keys(e??{}))s.startsWith("sensor.")&&Ac(e?.[s])&&i.add(s);return this._candidatesFor=e,this._candidatesOf=[...t],this._candidates=[...i].sort(),this._candidatesFresh=!0,this._candidates}_sensorSchema(){let e=this._candidateIds(),t={domain:"sensor",multiple:!0};return e.length&&(t.include_entities=e),[{name:"sensors",selector:{entity:t}}]}_renderSensors(){return oi(this.hass,this._sensorSchema(),this._sensors(),"sensor.a, sensor.b",e=>this._setSensors(e))}_renderBand(e){let t=this._isCustom(e),i=[...this._effectiveRangeIds().map(c=>({value:c,label:rt(this.hass,c,this.luxRanges?.custom??{})})),{value:Ms,label:l(this.hass,"ui.custom_range","Custom range")}],s=xe(this.hass,"band",t?Ms:e.range??this._defaultRangeId(),i,c=>this._setBand(c));if(!t)return s;let a=c=>c==null?"":String(c);return d`${s}
      <span class="band-row" data-field="band-custom">
        <input
          type="number" min="0" step="1" data-field="min"
          placeholder=${l(this.hass,"ui.lux_min_placeholder","0")}
          .value=${a(e.min)}
          @change=${c=>{let p=c.target.value;this._setMin(p===""?void 0:Number(p))}}
        />
        <span>–</span>
        <input
          type="number" min="0" step="1" data-field="max"
          placeholder=${l(this.hass,"ui.lux_max_placeholder","\u221E")}
          .value=${a(e.max)}
          @change=${c=>{let p=c.target.value;this._setMax(p===""?void 0:Number(p))}}
        />
        <span class="label">lx</span>
      </span>`}_renderQuant(e){return xe(this.hass,"quant",e,[{value:"any",label:l(this.hass,"ui.lux_any","Any of")},{value:"all",label:l(this.hass,"ui.lux_all","All of")}],t=>this._setQuant(t))}_renderNegate(e){return xe(this.hass,"negate",e?"is_not":"is",[{value:"is",label:l(this.hass,"ui.lux_is","is")},{value:"is_not",label:l(this.hass,"ui.lux_is_not","is not")}],t=>this._setNegate(t==="is_not"))}render(){let e=this._cur(),t=e.quant==="all"?"all":"any",i=e.negate===!0;return d`
      ${this._showQuant()?d`<div class="row">${this._renderQuant(t)}</div>`:""}
      <div class="row">${this._renderSensors()}</div>
      <div class="row">
        ${this._renderNegate(i)}
        ${this._renderBand(e)}
      </div>
    `}};pt.styles=C`
    :host { display: block; }
    .row {
      display: flex; flex-wrap: wrap; align-items: center;
      gap: 0.5rem; margin-bottom: 0.6rem;
    }
    .label { color: var(--secondary-text-color, #888); font-size: 0.9em; }
    select, input[type="number"], input[type="text"] {
      padding: 0.25rem; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; background: var(--card-background-color, #fff);
      color: inherit;
    }
    .field { width: 100%; }
    .band-row input[type='number'] { width: 5rem; }
  `,h([f({attribute:!1})],pt.prototype,"hass",2),h([f({attribute:!1})],pt.prototype,"value",2),h([f({attribute:!1})],pt.prototype,"luxRanges",2),pt=h([P("ambience-lux-input")],pt);function Os(r){if(typeof r!="string")return!1;let n=r.split(",").map(e=>e.trim()).filter(e=>e!=="");if(n.length===0)return!1;for(let e of n)if(e.includes("-")){let t=e.split("-").map(a=>a.trim());if(t.length!==2||!/^\d+$/.test(t[0])||!/^\d+$/.test(t[1]))return!1;let i=Number(t[0]),s=Number(t[1]);if(!(i>=1&&i<=s&&s<=31))return!1}else{if(!/^\d+$/.test(e))return!1;let t=Number(e);if(!(t>=1&&t<=31))return!1}return!0}var Fs=["weekday","day_of_month","date","date_range","last_day","workday","holiday","first_workday","last_workday"],Lc=new Set(["workday","holiday"]),Tc=new Set(["first_workday","last_workday"]),Pc=[31,29,31,30,31,30,31,31,30,31,30,31];function qi(r){return Pc[r-1]??31}function js(r){switch(r){case"weekday":return{kind:r,days:[]};case"day_of_month":return{kind:r,days:""};case"date":return{kind:r,month:1,day:1};case"date_range":return{kind:r,from:{month:1,day:1},to:{month:12,day:31}};default:return{kind:r}}}function Ol(r,n){if(r==null||typeof r!="object")return null;let e=r;for(let t of[e.include,e.exclude])if(Array.isArray(t))for(let i of t){let s=i;if(s?.kind==="weekday"&&(!Array.isArray(s.days)||s.days.length===0))return l(n,"ui.day_pick_weekday","Pick at least one day of the week.");if(s?.kind==="day_of_month"&&(typeof s.days!="string"||!Os(s.days)))return l(n,"ui.day_spec_error","Use days 1\u201331 and ranges like 1-10, separated by commas")}return null}var mt=class extends L{constructor(){super(...arguments);this.value=null;this.dayConfig={workday_sensor:null,workday_calendar:null};this._computeFieldHelper=e=>e.name==="days"?l(this.hass,"ui.day_of_month_placeholder","e.g. 1-10, 15"):"";this._computeFieldLabel=e=>{switch(e.name){case"kind":return l(this.hass,"ui.field_kind","Kind");case"days":return l(this.hass,"ui.field_days_of_month","Days of month");case"month":return l(this.hass,"ui.field_month","Month");case"day":return l(this.hass,"ui.field_day","Day");case"from_month":return l(this.hass,"ui.field_from_month","From month");case"from_day":return l(this.hass,"ui.field_from_day","From day");case"to_month":return l(this.hass,"ui.field_to_month","To month");case"to_day":return l(this.hass,"ui.field_to_day","To day");default:return e.name}}}_current(){return this.value===null?{include:[],exclude:[]}:{include:[...this.value.include],exclude:[...this.value.exclude]}}_emit(e){let t=e.include.length===0&&e.exclude.length===0;this.value=t?null:e,W(this,this.value)}_addItem(e,t){let i=this._current();i[e]=[...i[e],js(t)],this._emit(i)}_removeItem(e,t){let i=this._current();i[e]=i[e].filter((s,a)=>a!==t),this._emit(i)}_updateItem(e,t,i){let s=this._current();s[e]=s[e].map((a,c)=>c===t?i:a),this._emit(s)}_kindDisabled(e){return!!(Lc.has(e)&&!this.dayConfig.workday_sensor||Tc.has(e)&&!this.dayConfig.workday_calendar)}_kindSchema(){return[{name:"kind",selector:{select:{mode:"dropdown",options:Fs.map(e=>({value:e,label:kn(this.hass,e),disabled:this._kindDisabled(e)}))}}}]}_monthSelector(){return{select:{mode:"dropdown",options:[1,2,3,4,5,6,7,8,9,10,11,12].map(e=>({value:String(e),label:$n(this.hass,e)}))}}}_daySelector(e){return{number:{min:1,max:qi(e),mode:"box"}}}_bodySchema(e){return e.kind==="day_of_month"?[{name:"days",selector:{text:{}}}]:null}_bodyData(e){return e.kind==="day_of_month"?{days:e.days}:{}}_bodyPatch(e,t){return e.kind==="day_of_month"?{kind:"day_of_month",days:String(t.days??"")}:e}_setDatePart(e,t,i){let s=Number(i);if(!Number.isFinite(s)||s<1)return e;if(t.endsWith("month")&&(s=Math.min(s,12)),e.kind==="date"){let{month:a,day:c}=e;return t==="month"&&(a=s),t==="day"&&(c=s),{kind:"date",month:a,day:Math.min(c,qi(a))}}if(e.kind==="date_range"){let a={...e.from},c={...e.to};return t==="from_month"&&(a.month=s),t==="from_day"&&(a.day=s),t==="to_month"&&(c.month=s),t==="to_day"&&(c.day=s),a.day=Math.min(a.day,qi(a.month)),c.day=Math.min(c.day,qi(c.month)),{kind:"date_range",from:a,to:c}}return e}_onKindForm(e,t,i){let s=i.kind;if(!s){this._removeItem(e,t);return}if(this._kindDisabled(s))return;let a=this._current()[e][t];a&&a.kind===s||this._updateItem(e,t,js(s))}_dayOfMonthError(e){return e.trim()===""||Os(e)?null:l(this.hass,"ui.day_spec_error","Use days 1\u201331 and ranges like 1-10, separated by commas")}_onBodyForm(e,t,i,s){this._updateItem(e,t,this._bodyPatch(i,s))}_renderWeekday(e,t,i){return d`${[0,1,2,3,4,5,6].map(s=>d`
      <label class="day-pill">
        <input
          type="checkbox"
          .checked=${i.days.includes(s)}
          @change=${a=>{let p=a.target.checked?[...i.days,s].sort((m,_)=>m-_):i.days.filter(m=>m!==s);this._updateItem(e,t,{kind:"weekday",days:p})}}
        />${xn(this.hass,s)}
      </label>
    `)}`}_renderKindPicker(e,t,i){return customElements.get("ha-form")?d`<ha-form
        class="kind"
        .hass=${this.hass}
        .schema=${this._kindSchema()}
        .data=${{kind:i.kind}}
        .computeLabel=${this._computeFieldLabel}
        @value-changed=${s=>{s.stopPropagation(),this._onKindForm(e,t,s.detail.value)}}
      ></ha-form>`:d`
      <select
        class="kind"
        @change=${s=>{let a=s.target.value;this._kindDisabled(a)||a===i.kind||this._updateItem(e,t,js(a))}}
      >
        ${Fs.map(s=>d`<option value=${s} ?selected=${s===i.kind} ?disabled=${this._kindDisabled(s)}>${kn(this.hass,s)}</option>`)}
      </select>
    `}_renderItemBody(e,t,i){if(i.kind==="weekday")return this._renderWeekday(e,t,i);if(customElements.get("ha-form")){if(i.kind==="date")return this._renderDateRow(e,t,i,"month","day",i.month,i.day);if(i.kind==="date_range")return d`
          ${this._renderDateRow(e,t,i,"from_month","from_day",i.from.month,i.from.day)}
          ${this._renderDateRow(e,t,i,"to_month","to_day",i.to.month,i.to.day)}
        `;let s=this._bodySchema(i);if(!s)return d``;let a=i.kind==="day_of_month"?this._dayOfMonthError(i.days):null;return d`<ha-form
        .hass=${this.hass}
        .schema=${s}
        .data=${this._bodyData(i)}
        .error=${a?{days:a}:void 0}
        .computeLabel=${this._computeFieldLabel}
        .computeHelper=${this._computeFieldHelper}
        @value-changed=${c=>{c.stopPropagation(),this._onBodyForm(e,t,i,c.detail.value)}}
      ></ha-form>`}return this._renderNativeBody(e,t,i)}_renderDateRow(e,t,i,s,a,c,p){let m=(_,y)=>{this._updateItem(e,t,this._setDatePart(i,_,y[_]))};return d`
      <div class="date-row">
        <ha-form
          .hass=${this.hass}
          .schema=${[{name:s,required:!0,selector:this._monthSelector()}]}
          .data=${{[s]:String(c)}}
          .computeLabel=${this._computeFieldLabel}
          @value-changed=${_=>{_.stopPropagation(),m(s,_.detail.value)}}
        ></ha-form>
        <ha-form
          .hass=${this.hass}
          .schema=${[{name:a,required:!0,selector:this._daySelector(c)}]}
          .data=${{[a]:p}}
          .computeLabel=${this._computeFieldLabel}
          @value-changed=${_=>{_.stopPropagation(),m(a,_.detail.value)}}
        ></ha-form>
      </div>
    `}_renderNativeBody(e,t,i){if(i.kind==="day_of_month"){let c=this._dayOfMonthError(i.days);return d`<input
        type="text" placeholder=${l(this.hass,"ui.day_of_month_placeholder","e.g. 1-10, 15")}
        .value=${i.days}
        @change=${p=>this._updateItem(e,t,this._bodyPatch(i,{days:p.target.value}))}
      />${c?d`<div class="field-error">${c}</div>`:""}`}let s=(c,p)=>d`
      <input type="number" min="1" max="12" .value=${String(p)}
        @change=${m=>this._updateItem(e,t,this._setDatePart(i,c,m.target.value))} />
    `,a=(c,p,m)=>d`
      <input type="number" min="1" max=${String(qi(p))} .value=${String(m)}
        @change=${_=>this._updateItem(e,t,this._setDatePart(i,c,_.target.value))} />
    `;return i.kind==="date"?d`${s("month",i.month)} / ${a("day",i.month,i.day)}`:i.kind==="date_range"?d`
        <span>${l(this.hass,"ui.from","from")}</span>
        ${s("from_month",i.from.month)} / ${a("from_day",i.from.month,i.from.day)}
        <span>${l(this.hass,"ui.to","to")}</span>
        ${s("to_month",i.to.month)} / ${a("to_day",i.to.month,i.to.day)}
      `:d``}_renderAddPicker(e){let t=e==="include"?l(this.hass,"ui.add_include_item","+ Add include item"):l(this.hass,"ui.add_exclude_item","+ Add exclude item");if(customElements.get("ha-form")){let i=()=>t;return d`<ha-form
        .hass=${this.hass}
        .schema=${this._kindSchema()}
        .data=${{kind:""}}
        .computeLabel=${i}
        @value-changed=${s=>{s.stopPropagation();let a=s.detail.value.kind;a&&!this._kindDisabled(a)&&this._addItem(e,a)}}
      ></ha-form>`}return d`
      <select
        .value=${""}
        @change=${i=>{let s=i.target.value;s&&(this._addItem(e,s),i.target.value="")}}
      >
        <option value="">${t}</option>
        ${Fs.map(i=>d`<option value=${i} ?disabled=${this._kindDisabled(i)}>${kn(this.hass,i)}</option>`)}
      </select>
    `}_renderItem(e,t,i){return d`
      <div class="item">
        ${this._renderKindPicker(e,t,i)}
        <div class="body">${this._renderItemBody(e,t,i)}</div>
        <button class="remove" title=${l(this.hass,"ui.remove","Remove")} @click=${()=>this._removeItem(e,t)}>✕</button>
      </div>
    `}_renderSection(e,t){return d`
      <div class="section">
        <h4>${e==="include"?l(this.hass,"ui.include","Include"):l(this.hass,"ui.exclude","Exclude")}</h4>
        ${t.length===0&&e==="include"?d`<div class="hint">${l(this.hass,"ui.empty_all_days","(empty \u2192 all days)")}</div>`:""}
        ${t.map((i,s)=>this._renderItem(e,s,i))}
        ${this._renderAddPicker(e)}
      </div>
    `}render(){let{include:e,exclude:t}=this._current();return d`
      ${this._renderSection("include",e)}
      ${this._renderSection("exclude",t)}
    `}};mt.styles=C`
    :host { display: block; }
    .section { margin-bottom: 1rem; }
    .section h4 { margin: 0 0 0.5rem 0; font-size: 0.95em; }
    .hint { color: var(--secondary-text-color, #888); font-size: 0.85em; }
    .item {
      display: flex; align-items: flex-start; gap: 0.5rem;
      padding: 0.4rem; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; margin-bottom: 0.4rem;
      background: var(--card-background-color, #fff);
    }
    .item select, .item input[type="number"], .item input[type="text"] { padding: 0.25rem; }
    .item .kind { min-width: 12rem; }
    .item .body { flex: 1; display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: flex-start; }
    .item ha-form { display: block; flex: 1; }
    .date-row {
      display: flex; gap: 0.5rem; align-items: flex-start; width: 100%;
    }
    .date-row ha-form { flex: 1 1 8rem; }
    .field-error {
      width: 100%; color: var(--error-color, #d32f2f); font-size: 0.85em; margin-top: 0.2rem;
    }
    .remove {
      background: none; border: none; color: var(--secondary-text-color);
      cursor: pointer; font-size: 1em; padding: 0.25rem 0 0 0;
    }
    label.day-pill {
      display: inline-flex; align-items: center; gap: 0.25rem;
      padding: 0.15rem 0.4rem 0.15rem 0;
      cursor: pointer;
    }
  `,h([f({attribute:!1})],mt.prototype,"hass",2),h([f({attribute:!1})],mt.prototype,"value",2),h([f({attribute:!1})],mt.prototype,"dayConfig",2),mt=h([P("ambience-day-predicate-input")],mt);var Fl=["temperature","apparent_temperature","humidity","wind_speed","pressure"],jl=["<","<=",">",">="],ql={"<":"<","<=":"\u2264",">":">",">=":"\u2265"},Qe=class extends L{constructor(){super(...arguments);this.value=null;this.groups=[]}_current(){return this.value===null?{groups:[],thresholds:[]}:{groups:[...this.value.groups],thresholds:[...this.value.thresholds]}}_emit(e){let t=e.groups.length===0&&e.thresholds.length===0;this.value=t?null:e,W(this,this.value)}_setGroups(e){this._emit({...this._current(),groups:e})}_addThreshold(){let e=this._current();e.thresholds=[...e.thresholds,{attribute:"temperature",op:"<",value:0}],this._emit(e)}_updateThreshold(e,t){let i=this._current();i.thresholds=i.thresholds.map((s,a)=>a===e?t:s),this._emit(i)}_removeThreshold(e){let t=this._current();t.thresholds=t.thresholds.filter((i,s)=>s!==e),this._emit(t)}_attributeSchema(e){return[{name:"attribute",required:!0,selector:{select:{mode:"dropdown",options:Fl.map(t=>({value:t,label:wi(this.hass,t)}))}}}]}_opSchema(e){return[{name:"op",required:!0,selector:{select:{mode:"dropdown",options:jl.map(t=>({value:t,label:ql[t]}))}}}]}_entityState(){let e=this.weatherEntity;return e?this.hass?.states?.[e]:void 0}_valueSchema(e,t){return[{name:"value",required:!0,selector:{number:{mode:"box",unit_of_measurement:Or(this.hass,t,this._entityState())}}}]}_groupsSchema(){return[{name:"groups",selector:{select:{multiple:!0,mode:"list",options:this.groups.map(e=>({value:e.id,label:e.label}))}}}]}_renderGroups(e){return customElements.get("ha-form")?d`<ha-form
        .hass=${this.hass}
        .schema=${this._groupsSchema()}
        .data=${{groups:e}}
        .computeLabel=${()=>""}
        @value-changed=${t=>{t.stopPropagation(),this._setGroups(t.detail.value.groups??[])}}
      ></ha-form>`:d`${this.groups.map(t=>d`
      <label style="display:inline-flex;gap:0.25rem;margin:0 0.5rem 0.25rem 0;">
        <input type="checkbox" .checked=${e.includes(t.id)}
          @change=${i=>{let s=i.target.checked;this._setGroups(s?[...e,t.id]:e.filter(a=>a!==t.id))}} />${t.label}
      </label>`)}`}_renderAttributeSelect(e,t){return customElements.get("ha-form")?d`<ha-form
        class="attr-form"
        .hass=${this.hass}
        .schema=${this._attributeSchema(e)}
        .data=${{attribute:t.attribute}}
        .computeLabel=${()=>""}
        @value-changed=${i=>{i.stopPropagation();let s=i.detail.value.attribute;s&&this._updateThreshold(e,{...t,attribute:s})}}
      ></ha-form>`:d`<select
      @change=${i=>this._updateThreshold(e,{...t,attribute:i.target.value})}>
      ${Fl.map(i=>d`<option value=${i} ?selected=${i===t.attribute}>${wi(this.hass,i)}</option>`)}
    </select>`}_renderOpSelect(e,t){return customElements.get("ha-form")?d`<ha-form
        class="op-form"
        .hass=${this.hass}
        .schema=${this._opSchema(e)}
        .data=${{op:t.op}}
        .computeLabel=${()=>""}
        @value-changed=${i=>{i.stopPropagation();let s=i.detail.value.op;s&&this._updateThreshold(e,{...t,op:s})}}
      ></ha-form>`:d`<select
      @change=${i=>this._updateThreshold(e,{...t,op:i.target.value})}>
      ${jl.map(i=>d`<option value=${i} ?selected=${i===t.op}>${ql[i]}</option>`)}
    </select>`}_renderValueInput(e,t){if(customElements.get("ha-form"))return d`<ha-form
        .hass=${this.hass}
        .schema=${this._valueSchema(e,t.attribute)}
        .data=${{value:t.value}}
        .computeLabel=${()=>""}
        @value-changed=${s=>{s.stopPropagation();let a=s.detail.value.value;typeof a=="number"&&Number.isFinite(a)&&this._updateThreshold(e,{...t,value:a})}}
      ></ha-form>`;let i=Or(this.hass,t.attribute,this._entityState());return d`<span class="value-wrap">
      <input type="number" .value=${String(t.value)}
        @change=${s=>{let a=Number(s.target.value);Number.isFinite(a)&&this._updateThreshold(e,{...t,value:a})}} />
      <span class="unit">${i}</span>
    </span>`}_renderThreshold(e,t){return d`
      <div class="threshold">
        ${this._renderAttributeSelect(e,t)}
        ${this._renderOpSelect(e,t)}
        ${this._renderValueInput(e,t)}
        <button class="remove" title=${l(this.hass,"ui.remove","Remove")} @click=${()=>this._removeThreshold(e)}>✕</button>
      </div>
    `}render(){let{groups:e,thresholds:t}=this._current();return d`
      <div class="section">
        <h4>${l(this.hass,"ui.groups","Groups")}</h4>
        ${this._renderGroups(e)}
      </div>
      <div class="section">
        <h4>${l(this.hass,"ui.thresholds","Thresholds")}</h4>
        ${t.map((i,s)=>this._renderThreshold(s,i))}
        <button class="add" @click=${()=>this._addThreshold()}>${l(this.hass,"ui.add_threshold","+ Add threshold")}</button>
      </div>
    `}};Qe.styles=C`
    :host { display: block; }
    .section { margin-bottom: 1rem; }
    .section h4 { margin: 0 0 0.5rem 0; font-size: 0.95em; }
    /* ha-form-select carries extra bottom padding (for the helper/supporting
       text slot) while ha-form-number does not. flex-end aligns the OUTER
       box bottoms, which leaves the dropdowns' underlines sitting lower than
       the number's underline. Compensate by giving the dropdowns a matching
       margin-bottom, lifting their underlines up to meet the number's. */
    .threshold {
      display: flex; gap: 0.5rem; align-items: flex-end; margin-bottom: 0.4rem;
    }
    .threshold select, .threshold input { padding: 0.25rem; }
    .threshold ha-form { flex: 1; }
    /* Attribute names like "Apparent temperature" need room; comparators are
       single glyphs (<, ≤, >, ≥) and need very little. */
    .threshold .attr-form { flex: 2; }
    .threshold .op-form { flex: 0.5; }
    .threshold .attr-form,
    .threshold .op-form {
      margin-bottom: 2rem;
    }
    .threshold .value-wrap {
      display: inline-flex; align-items: center; gap: 0.25rem;
    }
    .threshold .unit {
      color: var(--secondary-text-color, #888);
      font-size: 0.9em;
      min-width: 2.5em;
    }
    .remove {
      background: none; border: none; color: var(--secondary-text-color);
      cursor: pointer; font-size: 1em; padding: 0;
      /* Sit next to the input area, lined up with the dropdowns' lifted
         underlines (which now have a 2rem margin-bottom). */
      margin-bottom: 2.4rem;
    }
    button.add {
      background: transparent; border: 1px dashed var(--divider-color, #ccc);
      padding: 0.4rem 0.75rem; border-radius: 4px; cursor: pointer;
      color: var(--primary-text-color, inherit);
    }
  `,h([f({attribute:!1})],Qe.prototype,"hass",2),h([f({attribute:!1})],Qe.prototype,"value",2),h([f({attribute:!1})],Qe.prototype,"groups",2),h([f({attribute:!1})],Qe.prototype,"weatherEntity",2),Qe=h([P("ambience-weather-predicate-input")],Qe);var Rc=["NW","N","NE","W",null,"E","SW","S","SE"],It=class extends L{constructor(){super(...arguments);this.value=null}_current(){let e=this.value?.azimuth?.ranges??[];return{elevation:this.value?.elevation??null,sectors:[...this.value?.azimuth?.sectors??[]],range:e.length?{...e[0]}:null}}_emit(e){let t={};e.elevation&&(e.elevation.min!=null||e.elevation.max!=null)&&(t.elevation=e.elevation);let i={};e.sectors.length&&(i.sectors=e.sectors),e.range&&(i.ranges=[e.range]),(i.sectors||i.ranges)&&(t.azimuth=i),this.value=t.elevation||t.azimuth?t:null,W(this,this.value)}_setElevation(e){this._emit({...this._current(),elevation:e})}_setSectors(e){this._emit({...this._current(),sectors:e})}_setRange(e){this._emit({...this._current(),range:e})}_mode(e){return!e||e.min==null&&e.max==null?"any":e.min!=null&&e.max!=null?"between":e.min!=null?"above":"below"}_onModeChange(e,t){let i=t?.min??0,s=t?.max??0;e==="any"?this._setElevation(null):e==="above"?this._setElevation({min:i}):e==="below"?this._setElevation({max:s}):this._setElevation({min:i,max:s})}_toggleSector(e,t,i){this._setSectors(i?[...e,t]:e.filter(s=>s!==t))}_renderSectors(e){return d`<div class="sectors">${Rc.map(t=>t===null?d`<span class="spacer"></span>`:d`<label>
            <input type="checkbox" .checked=${e.includes(t)}
              @change=${i=>this._toggleSector(e,t,i.target.checked)} />${Kt(this.hass,t)}
          </label>`)}</div>`}_renderElevation(e){let t=this._mode(e),i=["any","above","below","between"],s={any:l(this.hass,"ui.sun.any","Any"),above:l(this.hass,"ui.sun.above","Above"),below:l(this.hass,"ui.sun.below","Below"),between:l(this.hass,"ui.sun.between","Between")};return d`
      <div class="row">
        <select @change=${a=>this._onModeChange(a.target.value,e)}>
          ${i.map(a=>d`<option value=${a} ?selected=${a===t}>${s[a]}</option>`)}
        </select>
        ${t==="above"||t==="between"?d`<input type="number" class="min" .value=${String(e?.min??0)}
              @change=${a=>this._setElevation({...t==="between"?{max:e?.max??0}:{},min:Number(a.target.value)})} /><span class="deg">°</span>`:""}
        ${t==="below"||t==="between"?d`<input type="number" class="max" .value=${String(e?.max??0)}
              @change=${a=>this._setElevation({...t==="between"?{min:e?.min??0}:{},max:Number(a.target.value)})} /><span class="deg">°</span>`:""}
      </div>
    `}_renderCustomRange(e){return d`
      <label class="custom-range">
        <input type="checkbox" class="custom-range-toggle" .checked=${e!==null}
          @change=${t=>this._setRange(t.target.checked?{from:0,to:0}:null)} />
        ${l(this.hass,"ui.sun.custom_range","Custom range")}
      </label>
      ${e===null?"":d`<div class="row range-row">
            <input type="number" class="from" .value=${String(e.from)}
              @change=${t=>this._setRange({...e,from:Number(t.target.value)})} />
            <span class="deg">°–</span>
            <input type="number" class="to" .value=${String(e.to)}
              @change=${t=>this._setRange({...e,to:Number(t.target.value)})} />
            <span class="deg">°</span>
          </div>`}
    `}render(){let{elevation:e,sectors:t,range:i}=this._current();return d`
      <div class="section">
        <h4>${l(this.hass,"ui.sun.elevation","Elevation")}</h4>
        ${this._renderElevation(e)}
      </div>
      <div class="section">
        <h4>${l(this.hass,"ui.sun.azimuth","Azimuth")}</h4>
        ${this._renderSectors(t)}
        ${this._renderCustomRange(i)}
      </div>
    `}};It.styles=C`
    :host { display: block; }
    .section { margin-bottom: 1rem; }
    .section h4 { margin: 0 0 0.5rem 0; font-size: 0.95em; }
    .row { display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.4rem; }
    select, input[type="number"] {
      padding: 0.25rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: inherit;
    }
    .deg { color: var(--secondary-text-color, #888); font-size: 0.9em; }
    .sectors {
      display: grid;
      /* Equal-width columns so every checkbox lines up vertically; left-aligned
         content keeps each checkbox flush at the start of its column. */
      grid-template-columns: repeat(3, 4rem);
      gap: 0.4rem 0.5rem;
      justify-items: start;
      width: max-content;
    }
    .sectors label {
      display: inline-flex; align-items: center; gap: 0.3rem; margin: 0;
    }
    .custom-range {
      display: inline-flex; align-items: center; gap: 0.3rem;
      margin: 0.75rem 0 0.4rem;
    }
  `,h([f({attribute:!1})],It.prototype,"hass",2),h([f({attribute:!1})],It.prototype,"value",2),It=h([P("ambience-sun-predicate-input")],It);var se=class extends L{constructor(){super(...arguments);this.value={kind:"is",entity_id:"",states:[]};this._knownStates=[];this._knownAttributeValues=[];this._entitySeq=0}willUpdate(e){if(!e.has("value"))return;let t=e.get("value"),{entity_id:i,attribute:s}=this.value;(i!==t?.entity_id||s!==t?.attribute)&&!(i&&s&&this.hass)&&this._knownAttributeValues.length&&(this._knownAttributeValues=[])}async updated(e){if(!e.has("value"))return;let t=e.get("value"),{entity_id:i,attribute:s}=this.value;if(i&&i!==t?.entity_id&&this.hass)try{let a=(await Br(this.hass,i)).states;this.value.entity_id===i&&(this._knownStates=a)}catch{this.value.entity_id===i&&(this._knownStates=[])}if((i!==t?.entity_id||s!==t?.attribute)&&i&&s&&this.hass)try{let a=(await Vr(this.hass,i,s)).values;this.value.entity_id===i&&this.value.attribute===s&&(this._knownAttributeValues=a)}catch{this.value.entity_id===i&&this.value.attribute===s&&(this._knownAttributeValues=[])}}_normalize(e){let t={...e};return t.attribute===""&&(t.attribute=null),t.for&&t.for.h===0&&t.for.m===0&&t.for.s===0&&(t.for=null),ii(t.for,t.for_mode)||delete t.for_mode,t}_emit(e){let t=this._normalize(e);this.value=t,W(this,t)}_autoFlipOp(e){let t=this._isNumericTargetFor(e),i=this._isNumericOp(e.kind);return!t&&i?{...e,kind:"is"}:t&&!i&&!this._isNumericTargetFor(this.value)?{...e,kind:">"}:e}async _setEntity(e){let t=++this._entitySeq,i=this._entityHasAttribute(e,this.value.attribute)?this.value.attribute:null,s=await this._supportedValues(e,i,this.value.states);t===this._entitySeq&&this._emit(this._autoFlipOp({...this.value,entity_id:e,attribute:i,states:s}))}_entityHasAttribute(e,t){return t?this._knownAttributesFor(e).includes(t):!1}async _supportedValues(e,t,i){if(!e||i.length===0||!this.hass)return[];try{let s=new Set(t?(await Vr(this.hass,e,t)).values:(await Br(this.hass,e)).states);return i.filter(a=>s.has(a))}catch{return[]}}_setAttribute(e){this._emit(this._autoFlipOp({...this.value,attribute:e}))}_setOp(e){let t=this._isNumericOp(e)===this._isNumericOp(this.value.kind)?this.value.states:[];this._emit({...this.value,kind:e,states:t})}_setStates(e){this._emit({...this.value,states:e})}_setValueAt(e,t){if(this._isNumericOp(this.value.kind)){this._setStates([t]);return}let i=this.value.states.slice();t===""?i.splice(e,1):i[e]=t,this._setStates(i)}_addValue(e){e&&this._setStates([...this.value.states,e])}_removeValueAt(e){let t=this.value.states.slice();t.splice(e,1),this._setStates(t)}_setForDuration(e){if(e===null){this._emit({...this.value,for:null,for_mode:null});return}let{mode:t,...i}=e;this._emit({...this.value,for:i,for_mode:t})}_entitySchema(){return[{name:"entity_id",required:!0,selector:{entity:{}}}]}_knownAttributesFor(e){if(!e)return[];let t=ht(this.hass)[e]?.attributes;return t?Object.keys(t).sort():[]}_attrLabelMaps(){let e=this._knownAttributesFor(this.value.entity_id),i=`${this.hass?.language??""}|${this.value.entity_id}|${e.join(",")}`;if(this._attrMapsCache?.key===i)return this._attrMapsCache.maps;let s=ht(this.hass)[this.value.entity_id],a=new Map,c=new Map;for(let m of e){let _=bn(this.hass,s,m);a.set(m,_),c.set(_,m)}let p={keyToLabel:a,labelToKey:c};return this._attrMapsCache={key:i,maps:p},p}_attributeSchema(){let{keyToLabel:e}=this._attrLabelMaps();return[{name:"attribute",selector:{select:{mode:"dropdown",custom_value:!0,options:[{value:se._STATE_SENTINEL,label:l(this.hass,"ui.state_sentinel","State")},...[...e.values()].map(t=>({value:t,label:t}))]}}}]}_attributeData(){let e=this.value.attribute;if(!e)return{attribute:se._STATE_SENTINEL};let{keyToLabel:t}=this._attrLabelMaps();return{attribute:t.get(e)??e}}_setAttributeFromHaForm(e){if(e===se._STATE_SENTINEL){this._setAttribute("");return}let{labelToKey:t}=this._attrLabelMaps();this._setAttribute(t.get(e)??e)}_isNumericOp(e){return se._NUMERIC_OPS.includes(e)}_isNumericTargetFor(e){let t=ht(this.hass)[e.entity_id];return t?e.attribute?typeof t.attributes?.[e.attribute]=="number":rr(t):!1}_opSchema(){let e=this._isNumericTargetFor(this.value)?[...se._NUMERIC_OPS,"is","is_not"]:["is","is_not"];return e.includes(this.value.kind)||e.push(this.value.kind),[{name:"op",required:!0,selector:{select:{mode:"dropdown",options:e.map(t=>({value:t,label:ae(this.hass,t)}))}}}]}_valueSchema(){if(this._isNumericOp(this.value.kind))return[{name:"value",selector:{number:{mode:"box",step:"any"}}}];let{rawToLabel:e}=this._valueLabelMaps();return[{name:"value",selector:{select:{mode:"dropdown",custom_value:!0,options:[...e.values()].map(t=>({value:t,label:t}))}}}]}_rawValueOptions(){return this.value.attribute?this._knownAttributeValues:this._knownStates}_valueLabelMaps(){let e=this.value.attribute,t=this._rawValueOptions(),s=`${this.hass?.language??""}|${this.value.entity_id}|${e??""}|${t.join(",")}`;if(this._valueMapsCache?.key===s)return this._valueMapsCache.maps;let a=ht(this.hass)[this.value.entity_id],c=new Map,p=new Map;for(let _ of t){let y=nt(this.hass,a,e,_);c.set(_,y),p.set(y,_)}let m={rawToLabel:c,labelToRaw:p};return this._valueMapsCache={key:s,maps:m},m}_valueDisplay(e){return this._valueLabelMaps().rawToLabel.get(e)??e}_labelToRaw(e){return this._valueLabelMaps().labelToRaw.get(e)??e}_setValueFromHaForm(e,t){this._setValueAt(e,this._labelToRaw(t))}_addValueFromHaForm(e){this._addValue(this._labelToRaw(e))}_renderEntity(){return customElements.get("ha-form")?d`<ha-form
        data-field="entity"
        .hass=${this.hass}
        .schema=${this._entitySchema()}
        .data=${{entity_id:this.value.entity_id}}
        .computeLabel=${()=>""}
        @value-changed=${e=>{e.stopPropagation(),this._setEntity(e.detail.value.entity_id??"")}}
      ></ha-form>`:d`<input
      data-field="entity"
      type="text"
      .value=${this.value.entity_id}
      @change=${e=>this._setEntity(e.target.value)}
    />`}_renderAttribute(){let e=this.value.attribute??"";return customElements.get("ha-form")?d`<ha-form
        data-field="attribute"
        .hass=${this.hass}
        .schema=${this._attributeSchema()}
        .data=${this._attributeData()}
        .computeLabel=${()=>""}
        @value-changed=${t=>{t.stopPropagation(),this._setAttributeFromHaForm(t.detail.value.attribute??"")}}
      ></ha-form>`:d`<input
      data-field="attribute"
      type="text"
      placeholder=${l(this.hass,"ui.state_attribute_placeholder","leave blank to compare state")}
      .value=${e}
      @change=${t=>this._setAttribute(t.target.value)}
    />`}_renderOp(){return customElements.get("ha-form")?d`<ha-form
        class="op-form"
        data-field="op"
        .hass=${this.hass}
        .schema=${this._opSchema()}
        .data=${{op:this.value.kind}}
        .computeLabel=${()=>""}
        @value-changed=${e=>{e.stopPropagation();let t=e.detail.value.op;t&&this._setOp(t)}}
      ></ha-form>`:d`<select
      data-field="op"
      @change=${e=>this._setOp(e.target.value)}>
      <option value="is" ?selected=${this.value.kind==="is"}>${ae(this.hass,"is")}</option>
      <option value="is_not" ?selected=${this.value.kind==="is_not"}>${ae(this.hass,"is_not")}</option>
    </select>`}_renderValueRow(e,t){let i=t===-1,s=i?p=>this._addValue(p):p=>this._setValueAt(t,p),a=this._isNumericOp(this.value.kind),c=a?{value:e===""?void 0:Number(e)}:{value:this._valueDisplay(e)};return customElements.get("ha-form")?d`
        <div class="value-row" data-row=${t}>
          <ha-form
            .hass=${this.hass}
            .schema=${this._valueSchema()}
            .data=${c}
            .computeLabel=${()=>""}
            @value-changed=${p=>{p.stopPropagation();let m=p.detail.value.value,_=m==null?"":String(m);a?s(_):i?this._addValueFromHaForm(_):this._setValueFromHaForm(t,_)}}
          ></ha-form>
        </div>
      `:d`
      <div class="value-row" data-row=${t}>
        <input type=${a?"number":"text"} .value=${e}
          placeholder=${i?l(this.hass,"ui.state_add_value","+ Add state"):""}
          @change=${p=>s(p.target.value)} />
      </div>
    `}_renderForRow(){return d`<ambience-for-duration
      data-field="for"
      .hass=${this.hass}
      .value=${this.value.for??null}
      .mode=${this.value.for_mode??"at_least"}
      @value-changed=${e=>{e.stopPropagation(),this._setForDuration(e.detail.value)}}
    ></ambience-for-duration>`}render(){return d`
      <section class="field">
        <label class="field-label">${l(this.hass,"ui.state_entity","Entity")}</label>
        ${this._renderEntity()}
      </section>
      <section class="field where-op-row">
        <div class="where-cell">
          <label class="field-label">${l(this.hass,"ui.state_where","Where")}</label>
          ${this._renderAttribute()}
        </div>
        <div class="op-cell">
          <label class="field-label">${l(this.hass,"ui.state_op_header","Comparison")}</label>
          ${this._renderOp()}
        </div>
      </section>
      <section class="field">
        <label class="field-label">
          ${l(this.hass,"ui.state_value_label","Value")}
        </label>
        <div class="value-list">
          ${this._isNumericOp(this.value.kind)?this._renderValueRow(this.value.states[0]??"",0):d`
                ${this.value.states.map((e,t)=>this._renderValueRow(e,t))}
                ${this._renderValueRow("",-1)}
              `}
        </div>
      </section>
      <section class="field">
        <label class="field-label">${l(this.hass,"ui.state_for","For (optional)")}</label>
        ${this._renderForRow()}
      </section>
    `}};se.styles=C`
    :host { display: block; }
    .field { margin-bottom: 0.6rem; }
    .field-label {
      display: block;
      font-size: 0.85em;
      color: var(--secondary-text-color, #888);
      margin-bottom: 0.25rem;
    }
    .field ha-form { width: 100%; }
    .op-row { display: flex; gap: 0.5rem; align-items: flex-end; }
    .op-row .op-form { flex: 0 0 auto; min-width: 8rem; }
    .op-row .op-label { flex: 1; }
    /* HA-form-select carries extra bottom padding (helper-text slot) that
       smaller widgets lack. Lift the op so its underline matches. */
    .op-row .op-form { margin-bottom: 2rem; }
    /* Where + Comparison on one line. Where takes the wider share since
       it shows attribute names; Comparison is a short word/symbol. */
    .where-op-row { display: flex; gap: 0.5rem; align-items: flex-start; }
    .where-op-row .where-cell { flex: 2; min-width: 0; }
    .where-op-row .op-cell { flex: 1; min-width: 0; }
    .value-list { display: flex; flex-direction: column; gap: 0.4rem; }
    .value-row { display: flex; gap: 0.5rem; align-items: center; }
    .value-row ha-form { flex: 1; }
    /* jsdom-only native fallbacks */
    select, input[type="text"], input[type="number"] {
      padding: 0.25rem; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; background: var(--card-background-color, #fff);
      color: inherit;
    }
    .for-row { display: flex; gap: 0.25rem; align-items: center; }
    .for-row input[type='number'] { width: 3.5rem; }
  `,se._STATE_SENTINEL="State",se._NUMERIC_OPS=[">",">=","<","<="],h([f({attribute:!1})],se.prototype,"hass",2),h([f({attribute:!1})],se.prototype,"value",2),h([x()],se.prototype,"_knownStates",2),h([x()],se.prototype,"_knownAttributeValues",2),se=h([P("ambience-state-expr-atom")],se);function sr(r,n){return r===null||n===null||r.length!==n.length?!1:r.every((e,t)=>e===n[t])}var ge=class extends L{constructor(){super(...arguments);this.path=[];this.dragOverPath=null;this.dragOverPos=null;this.dragFromPath=null;this.openPath=null;this.errorPath=null;this.errorMessage=null}_emit(e,t={}){this.dispatchEvent(new CustomEvent(e,{detail:{path:this.path,...t},bubbles:!0,composed:!0}))}_atomIsComplete(e){return!!e.entity_id&&e.states.some(t=>t!=="")}_isErrorTarget(){return sr(this.path,this.errorPath)}_isDropTarget(){return sr(this.path,this.dragOverPath)}_dropPos(){return this._isDropTarget()?this.dragOverPos:null}_isDragging(){return sr(this.path,this.dragFromPath)}_onDragHandleDown(e){this.path.length!==0&&(!e.isPrimary||e.button>0||(e.stopPropagation(),this.dispatchEvent(new CustomEvent("node-drag-start",{detail:{path:this.path,pointer:e},bubbles:!0,composed:!0}))))}_dragHandle(){return this.path.length===0?"":d`<span
      class="drag-handle"
      title=${l(this.hass,"ui.drag_to_reorder","Drag to reorder")}
      @pointerdown=${this._onDragHandleDown}
      @click=${e=>e.stopPropagation()}
      >⠿</span
    >`}_notToggle(e){return d`<button class="not-toggle ${e?"on":""}"
      title=${l(this.hass,"ui.state_not_toggle","Negate (NOT)")}
      @click=${t=>{t.stopPropagation(),this._emit("node-toggle-not")}}>${ae(this.hass,"not")}</button>`}_renderAtomCard(e,t){let i=this._atomIsComplete(e),s=sr(this.path,this.openPath),a=i?ls(e,{hass:this.hass}):l(this.hass,"ui.state_new_condition","(new condition)");return d`
      <div class="atom-card ${s?"expanded":"collapsed"} ${this._dropPos()==="into"?"drag-over":""} ${this._isDragging()?"dragging":""}">
        <div class="atom-header"
          @click=${()=>this._emit("node-open")}>
          ${this._dragHandle()}
          ${this._notToggle(t)}
          <span class="summary ${i?"":"placeholder"}">${a}</span>
          <button class="wrap"
            title=${l(this.hass,"ui.state_wrap","Wrap in group")}
            @click=${c=>{c.stopPropagation(),this._emit("node-wrap")}}>(…)</button>
          <button class="remove"
            title=${l(this.hass,"ui.remove","Remove")}
            @click=${c=>{c.stopPropagation(),this._emit("node-remove")}}>✕</button>
        </div>
        ${s?d`
          <div class="atom-body">
            <ambience-state-expr-atom
              .hass=${this.hass}
              .value=${e}
              @value-changed=${c=>{c.stopPropagation();let p=c.detail.value,m=t?{kind:"not",item:p}:p;this._emit("node-change",{value:m})}}
            ></ambience-state-expr-atom>
            ${this._isErrorTarget()&&this.errorMessage?d`<div class="atom-error">${this.errorMessage}</div>`:""}
          </div>
        `:""}
      </div>
    `}_renderChildRow(e,t){let i=[...this.path,t];return d`
      <ambience-state-expr-node
        .hass=${this.hass}
        .value=${e}
        .path=${i}
        .openPath=${this.openPath}
        .dragOverPath=${this.dragOverPath}
        .dragOverPos=${this.dragOverPos}
        .dragFromPath=${this.dragFromPath}
        .errorPath=${this.errorPath}
        .errorMessage=${this.errorMessage}
      ></ambience-state-expr-node>
    `}_renderGroup(e,t){return d`
      <div class="group ${this._dropPos()==="into"?"drag-over":""} ${this._isDragging()?"dragging":""}">
        <div class="group-header">
          ${this._dragHandle()}
          ${this._notToggle(t)}
          <select class="group-op"
            @change=${i=>this._emit("node-set-op",{op:i.target.value})}>
            <option value="and" ?selected=${e.kind==="and"}>${ae(this.hass,"and")}</option>
            <option value="or"  ?selected=${e.kind==="or"} >${ae(this.hass,"or")}</option>
          </select>
          <button class="wrap"
            title=${l(this.hass,"ui.state_wrap_group","Wrap these clauses in parentheses")}
            @click=${i=>{i.stopPropagation(),this._emit("node-wrap")}}>(…)</button>
          <button class="unwrap"
            title=${l(this.hass,"ui.state_unwrap_group","Remove these parens (promote children to parent)")}
            @click=${()=>this._emit("node-unwrap")}>✕</button>
        </div>
        <div class="group-children">
          ${e.items.map((i,s)=>this._renderChildRow(i,s))}
        </div>
        <div class="actions">
          <button @click=${()=>this._emit("node-add-child")}>
            + ${l(this.hass,"ui.state_add_condition","Add clause")}
          </button>
        </div>
      </div>
    `}render(){let e=this.value.kind==="not",t=e?this.value.item:this.value,i=t.kind==="and"||t.kind==="or"?this._renderGroup(t,e):this._renderAtomCard(t,e),s=this._dropPos();return d`
      ${s==="before"?d`<div class="drop-line before"></div>`:""}
      ${i}
      ${s==="after"?d`<div class="drop-line after"></div>`:""}
    `}};ge.styles=C`
    :host { display: block; }
    .group {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      padding: 0.4rem; margin: 0.25rem 0;
      background: var(--secondary-background-color, transparent);
    }
    .group-header {
      display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem;
      font-weight: 500;
    }
    .group-op {
      padding: 0.15rem 0.5rem; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; background: var(--card-background-color, #fff);
      color: inherit;
    }
    /* Nested groups no longer indent — the bordered card already conveys
       hierarchy. This keeps the form full-width regardless of depth. */
    .group-children { display: flex; flex-direction: column; gap: 0.25rem; }
    .actions button {
      background: transparent; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; padding: 0.15rem 0.4rem; cursor: pointer;
      font-size: 0.85em; color: inherit;
    }
    .actions { display: flex; gap: 0.25rem; margin-top: 0.5rem; }

    .atom-card {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
    }
    .atom-header {
      display: flex; align-items: center; gap: 0.5rem;
      padding: 0.4rem 0.6rem; cursor: pointer; user-select: none;
    }
    .atom-card.expanded .atom-header { border-bottom: 1px solid var(--divider-color, #eee); }
    .atom-card.collapsed .atom-header:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }
    .atom-header .summary {
      flex: 1; min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .atom-header .summary.placeholder {
      color: var(--secondary-text-color, #888); font-style: italic;
    }
    .atom-header .remove {
      background: none; border: none; color: var(--secondary-text-color, #888);
      cursor: pointer; font-size: 1em; padding: 0 0.25rem;
    }
    .atom-header .not-toggle,
    .atom-header .wrap,
    .group-header .not-toggle,
    .group-header .wrap,
    .group-header .unwrap {
      background: transparent; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; padding: 0.1rem 0.35rem; cursor: pointer;
      font-size: 0.85em; color: inherit;
    }
    /* When NOT is OFF it's a quiet, low-contrast affordance — the
       border fades into the card and the label uses secondary text
       colour so it doesn't compete with the summary. */
    .atom-header .not-toggle,
    .group-header .not-toggle {
      border-color: transparent;
      color: var(--secondary-text-color, #888);
      opacity: 0.6;
    }
    .atom-header .not-toggle:hover,
    .group-header .not-toggle:hover {
      opacity: 1;
      border-color: var(--divider-color, #ccc);
    }
    /* Active state is loud — the negation is in effect, the user should
       see it at a glance. */
    .atom-header .not-toggle.on,
    .group-header .not-toggle.on {
      background: var(--warning-color, #ffd);
      border-color: var(--warning-color, #cc9);
      color: inherit;
      opacity: 1;
      font-weight: 600;
    }
    /* Push the wrap + unwrap pair to the right edge of the header — the
       "(…)" wrap and "✕" unwrap sit together on the right, mirroring the
       atom card where the summary's flex:1 leaves wrap/remove on the right. */
    .group-header .wrap { margin-left: auto; }
    .group-header .unwrap {
      border: none; background: none; padding: 0 0.25rem;
      color: var(--secondary-text-color, #888); font-size: 1em;
    }
    .atom-body { padding: 0.5rem 0.75rem; }
    /* Drag-over highlight — applied to either an atom card or a group
       card. The active outline overrides the default border so the drop
       target is unmistakable. */
    .atom-card.drag-over,
    .group.drag-over {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -2px;
    }
    /* Insertion line for a before/after (sibling) drop — a thin bar with a
       leading dot, drawn just above/below the node. */
    .drop-line { position: relative; height: 0; margin: 1px 0; }
    .drop-line::before {
      content: ""; position: absolute; left: 0; right: 0; top: -1px;
      height: 3px; border-radius: 2px; background: var(--primary-color, #03a9f4);
    }
    .drop-line::after {
      content: ""; position: absolute; left: -2px; top: -3px;
      width: 7px; height: 7px; border-radius: 50%;
      background: var(--primary-color, #03a9f4);
    }
    /* The node currently being dragged lifts (solid, with a shadow) as it
       tracks the pointer — matching the scene/action lists' dragged-item
       treatment. */
    .atom-card.dragging,
    .group.dragging {
      opacity: 0.8; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
      position: relative; z-index: 1000;
    }
    /* The drag handle (⠿) is the only grabbable part of a row. Pointer
       Events drive the drag (so it works on touch, unlike native HTML5
       DnD); touch-action:none stops the browser panning when a drag
       begins on a touchscreen, while the rest of the header still scrolls
       and clicks normally. */
    .drag-handle {
      flex: 0 0 auto;
      cursor: grab;
      touch-action: none;
      user-select: none;
      color: var(--secondary-text-color, #888);
      font-size: 1em; line-height: 1;
    }
    .drag-handle:active { cursor: grabbing; }
    .atom-error {
      margin-top: 0.5rem;
      color: var(--error-color, #b71c1c);
      font-size: 0.9em;
    }
  `,h([f({attribute:!1})],ge.prototype,"hass",2),h([f({attribute:!1})],ge.prototype,"value",2),h([f({attribute:!1})],ge.prototype,"path",2),h([f({attribute:!1})],ge.prototype,"dragOverPath",2),h([f({attribute:!1})],ge.prototype,"dragOverPos",2),h([f({attribute:!1})],ge.prototype,"dragFromPath",2),h([f({attribute:!1})],ge.prototype,"openPath",2),h([f({attribute:!1})],ge.prototype,"errorPath",2),h([f({attribute:!1})],ge.prototype,"errorMessage",2),ge=h([P("ambience-state-expr-node")],ge);function Ui(r,n){return r===null||n===null||r.length!==n.length?!1:r.every((e,t)=>e===n[t])}function Wi(r){return r&&r.kind==="not"?r.item:r}var Dc=new Set(["is","is_not",">",">=","<","<=","and","or","not"]);function Ul(r,n){if(!r.entity_id)return l(n,"ui.state_err_entity","Entity is required");let e=Array.isArray(r.states)?r.states:[];if(r.kind!=="is"&&r.kind!=="is_not"){let i=e[0];if(typeof i!="string"||!i.trim())return l(n,"ui.state_err_value","Value is required");if(!Number.isFinite(Number(i)))return l(n,"ui.state_err_numeric","Value must be a number")}else if(!e.some(i=>i!==""))return l(n,"ui.state_err_state","State is required");return null}function or(r,n){if(!r||typeof r!="object")return null;if(r.kind==="not"){let e=r.item;return e?or(e,n):l(n,"ui.state_err_incomplete","This condition is incomplete")}if(r.kind==="and"||r.kind==="or"){let e=r.items;if(!Array.isArray(e)||e.length===0)return l(n,"ui.state_err_incomplete","This condition is incomplete");for(let t of e){let i=or(t,n);if(i!==null)return i}return null}return Ul(r,n)}function Wl(r,n){if(r==null||typeof r!="object")return null;let e=r.kind;return typeof e!="string"||!Dc.has(e)?null:or(r,n)}var ke=class extends L{constructor(){super(...arguments);this.value=null;this._openPath=null;this._showError=!1;this._dragFrom=null;this._dragOverPath=null;this._dragOverPos=null;this._cancelDrag=null;this._onNodeDragStart=e=>{e.stopPropagation(),this._startDrag(e.detail.path,e.detail.pointer)};this._onNodeChange=e=>{e.stopPropagation();let{path:t,value:i}=e.detail;if(this._isEmptyAtom(i)){let s=this._atomAt(t);if(s&&!this._isEmptyAtom(s)){this._openPath=null,this._removeAt(t);return}}this._replaceAt(t,i)};this._onNodeRemove=e=>{e.stopPropagation(),this._removeAt(e.detail.path)};this._onNodeWrap=e=>{e.stopPropagation(),this._wrapAt(e.detail.path)};this._onNodeAddChild=e=>{e.stopPropagation(),this._addChildAt(e.detail.path,"is")};this._onNodeToggleNot=e=>{e.stopPropagation(),this._toggleNotAt(e.detail.path)};this._onNodeSetOp=e=>{e.stopPropagation(),this._setGroupOpAt(e.detail.path,e.detail.op)};this._onNodeUnwrap=e=>{e.stopPropagation(),this._unwrapAt(e.detail.path)};this._onNodeOpen=e=>{if(e.stopPropagation(),this._openPath!==null){let t=this._atomAt(this._openPath);if(t&&this._atomError(t)!==null){this._showError=!0;return}}this._openPath!==null&&Ui(this._openPath,e.detail.path)?this._openPath=null:this._openPath=e.detail.path,this._showError=!1}}connectedCallback(){super.connectedCallback(),this.addEventListener("node-change",this._onNodeChange),this.addEventListener("node-remove",this._onNodeRemove),this.addEventListener("node-wrap",this._onNodeWrap),this.addEventListener("node-add-child",this._onNodeAddChild),this.addEventListener("node-toggle-not",this._onNodeToggleNot),this.addEventListener("node-set-op",this._onNodeSetOp),this.addEventListener("node-open",this._onNodeOpen),this.addEventListener("node-unwrap",this._onNodeUnwrap),this.addEventListener("node-drag-start",this._onNodeDragStart)}disconnectedCallback(){super.disconnectedCallback(),this._endDrag()}_emit(e){this.value=e,W(this,e)}_emptyAtom(){return{kind:"is",entity_id:"",states:[]}}_addFirstAtom(){this._openPath=[],this._emit(this._emptyAtom())}_replaceAt(e,t){let i=this._patch(this.value,e,()=>t);this._emit(i)}_removeAt(e){if(this._openPath=null,e.length===0){this._emit(null);return}let t=this._patch(this.value,e,()=>null);this._emit(t)}_wrapAt(e){let t=this._nodeAt(e),i="and";if(t&&(t.kind==="and"||t.kind==="or"))i=t.kind==="and"?"or":"and";else if(e.length>0){let a=this._nodeAt(e.slice(0,-1));a&&(a.kind==="and"||a.kind==="or")&&(i=a.kind==="and"?"or":"and")}let s=this._patch(this.value,e,a=>a&&{kind:i,items:[a]});this._emit(s)}_nodeAt(e){return this._walkNode(this.value,e)}_moveRelative(e,t){let i=this._resolveInsertion(e,t);i&&this._emit(this._rewriteInsert(this.value,[],e,i.destParent,i.insert,i.source))}_resolveInsertion(e,t){if(e.length===0||Ui(e,t.path))return null;let i=this._nodeAt(e);if(!i)return null;if(t.pos==="into"){let a=Wi(this._nodeAt(t.path));return!a||a.kind!=="and"&&a.kind!=="or"||this._isPrefix(e,t.path)?null:{destParent:t.path,insert:{kind:"into"},source:i}}if(t.path.length===0)return null;let s=t.path.slice(0,-1);return this._isPrefix(e,s)?null:{destParent:s,insert:{kind:t.pos,index:t.path[t.path.length-1]},source:i}}_isPrefix(e,t){return e.length>t.length?!1:e.every((i,s)=>i===t[s])}_rewriteInsert(e,t,i,s,a,c){if(!e)return e;if(e.kind==="not"){let k=this._rewriteInsert(e.item,t,i,s,a,c);return k==null?null:{kind:"not",item:k}}if(e.kind!=="and"&&e.kind!=="or")return e;let p=Ui(t,i.slice(0,-1)),m=Ui(t,s),_=[],y=-1;if(e.items.forEach((k,E)=>{if(p&&E===i[i.length-1])return;let H=this._rewriteInsert(k,[...t,E],i,s,a,c);H!==null&&(_.push(H),m&&a.kind!=="into"&&E===a.index&&(y=_.length-1))}),m){let k=a.kind==="into"||y<0?_.length:a.kind==="before"?y:y+1;_.splice(k,0,c)}return _.length===0?null:{...e,items:_}}_startDrag(e,t){this._endDrag(),this._dragFrom=e,this._dragOverPath=null,this._dragOverPos=null;let i=t.target?.closest(".atom-card, .group");this._cancelDrag=Bn(t,{onMove:(s,a)=>{let c=this._locateDropAt(s,a),p=c!==null&&this._resolveInsertion(e,c)!==null,m=p?c.path:null,_=p?c.pos:null;(!(Ui(m,this._dragOverPath)||m===null&&this._dragOverPath===null)||_!==this._dragOverPos)&&(this._dragOverPath=m,this._dragOverPos=_)},onEnd:(s,a)=>{let c=this._locateDropAt(s,a);c&&this._moveRelative(e,c),this._endDrag()},onCancel:()=>this._endDrag()},{follow:i})}_endDrag(){this._cancelDrag?.(),this._cancelDrag=null,this._dragFrom=null,this._dragOverPath=null,this._dragOverPos=null}_nodeElementAt(e,t){let i=Vn(e,t);for(;i;){if(i instanceof Element&&i.localName==="ambience-state-expr-node")return i;let s=i.parentNode;s?i=s:i instanceof ShadowRoot?i=i.host:i=null}return null}_locateDropAt(e,t){let i=this._nodeElementAt(e,t),s=i?.path;if(!i||!s)return null;let a=this._nodeAt([...s]),c=Wi(a),p=!!c&&(c.kind==="and"||c.kind==="or"),m=this._zoneFor(i.getBoundingClientRect(),t,{isGroup:p,isRoot:s.length===0});return m?{path:[...s],pos:m}:null}_zoneFor(e,t,i){if(i.isRoot)return i.isGroup?"into":null;if(i.isGroup){let s=Math.min(8,e.height/3);return t<e.top+s?"before":t>e.bottom-s?"after":"into"}return t<e.top+e.height/2?"before":"after"}_walkNode(e,t){return e?e.kind==="not"?this._walkNode(e.item,t):t.length===0?e:e.kind==="and"||e.kind==="or"?this._walkNode(e.items[t[0]]??null,t.slice(1)):null:null}_addChildAt(e,t){let i=null,s=this._patch(this.value,e,a=>{if(!a)return a;let c=a.kind==="not",p=Wi(a);if(p.kind==="and"||p.kind==="or"){let m=[...p.items,this._emptyAtom()];i=[...e,m.length-1];let _={...p,items:m};return c?{kind:"not",item:_}:_}return a});i!==null&&(this._openPath=i),this._emit(s)}_toggleNotAt(e){let t=this._patch(this.value,e,i=>i&&(i.kind==="not"?i.item:{kind:"not",item:i}));this._emit(t)}_setGroupOpAt(e,t){let i=this._patch(this.value,e,s=>{if(!s)return s;let a=s.kind==="not",c=a?s.item:s;if(c.kind!=="and"&&c.kind!=="or")return s;let p={kind:t,items:c.items};return a?{kind:"not",item:p}:p});this._emit(i)}_patch(e,t,i){if(t.length===0)return i(e);if(e==null)return e;let[s,...a]=t;if(e.kind==="and"||e.kind==="or"){let c=e.items.length,p=e.items.slice(),m=this._patch(p[s],a,i);if(m===null?p.splice(s,1):p[s]=m,p.length<c){if(p.length===0)return null;if(p.length===1)return p[0]}return{...e,items:p}}if(e.kind==="not"){let c=this._patch(e.item,t,i);return c==null?null:{kind:"not",item:c}}return e}_isEmptyAtom(e){if(e.kind==="not")return this._isEmptyAtom(e.item);if(e.kind==="and"||e.kind==="or")return!1;let t=e;return!t.entity_id&&t.states.every(i=>i==="")&&!t.attribute&&!t.for}_atomAt(e){return this._walk(this.value,e)}_walk(e,t){return e?e.kind==="not"?this._walk(e.item,t):t.length===0?e.kind==="and"||e.kind==="or"?null:e:e.kind==="and"||e.kind==="or"?this._walk(e.items[t[0]]??null,t.slice(1)):null:null}_treeError(e=this.value){return or(e,this.hass)}_emitValidity(){let e=this._treeError();this._lastValidity!==e&&(this._lastValidity=e,Rt(this,e))}_atomError(e){return Ul(e,this.hass)}_unwrapAt(e){if(this._openPath=null,e.length===0){let a=this.value;if(!a)return;let c=Wi(a);(c.kind==="and"||c.kind==="or")&&(c.items.length===1?this._emit(c.items[0]):this._emit(null));return}let t=e.slice(0,-1),i=e[e.length-1],s=this._patch(this.value,t,a=>{if(!a||a.kind!=="and"&&a.kind!=="or")return a;let c=a.items.slice(),p=c[i],m=null;if(p.kind==="and"||p.kind==="or")m=p;else if(p.kind==="not"){let _=p.item;(_.kind==="and"||_.kind==="or")&&(m=_)}return m?(c.splice(i,1,...m.items),{...a,items:c}):a});this._emit(s)}willUpdate(e){if(e.has("value")){let t=this.value;if(t&&this._openPath===null&&t.kind!=="and"&&t.kind!=="or"&&(this._openPath=[]),this._showError&&this._openPath!==null){let i=this._atomAt(this._openPath);(!i||this._atomError(i)===null)&&(this._showError=!1)}this._emitValidity()}}_addAtRoot(){let e=this.value;if(e==null){this._addFirstAtom();return}if(e.kind==="and"||e.kind==="or"){this._addChildAt([],"is");return}this._openPath=[1],this._emit({kind:"and",items:[e,this._emptyAtom()]})}_setOpen(e){this._openPath=e}render(){if(this.value==null)return d`
        <div class="empty">
          <button @click=${()=>this._addFirstAtom()}>
            + ${l(this.hass,"ui.state_add_first","Add clause")}
          </button>
        </div>
      `;let e=this._showError&&this._openPath!==null?(()=>{let s=this._atomAt(this._openPath);return s?this._atomError(s):null})():null,t=Wi(this.value),i=t.kind!=="and"&&t.kind!=="or";return d`
      <ambience-state-expr-node
        .hass=${this.hass}
        .value=${this.value}
        .path=${[]}
        .openPath=${this._openPath}
        .dragOverPath=${this._dragOverPath}
        .dragOverPos=${this._dragOverPos}
        .dragFromPath=${this._dragFrom}
        .errorPath=${e?this._openPath:null}
        .errorMessage=${e}
      ></ambience-state-expr-node>
      ${i?d`
        <button class="root-add" @click=${()=>this._addAtRoot()}>
          + ${l(this.hass,"ui.state_add_condition","Add clause")}
        </button>
      `:""}
    `}};ke.styles=C`
    :host { display: block; }
    .empty {
      border: 1px dashed var(--divider-color, #ccc);
      border-radius: 4px; padding: 0.75rem; text-align: center;
      color: var(--secondary-text-color, #888);
    }
    .empty button {
      background: transparent; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; padding: 0.25rem 0.75rem; cursor: pointer;
      color: inherit;
    }
    .root-add {
      display: block; margin-top: 0.5rem;
      background: transparent; border: 1px dashed var(--divider-color, #ccc);
      border-radius: 4px; padding: 0.25rem 0.75rem; cursor: pointer;
      color: inherit; width: 100%; text-align: center;
    }
  `,h([f({attribute:!1})],ke.prototype,"hass",2),h([f({attribute:!1})],ke.prototype,"value",2),h([x()],ke.prototype,"_openPath",2),h([x()],ke.prototype,"_showError",2),h([x()],ke.prototype,"_dragFrom",2),h([x()],ke.prototype,"_dragOverPath",2),h([x()],ke.prototype,"_dragOverPos",2),ke=h([P("ambience-state-predicate-input")],ke);var Ic=["everybody","anybody","nobody","any","all","none"],Bl=new Set(["any","all","none"]),qs={everybody:"everyone",anybody:"any",nobody:"nobody",any:"any",all:"everyone",none:"nobody"},Nt=class extends L{constructor(){super(...arguments);this.value=null;this._lastSelected=[]}_persons(){return Hs(this.hass,"person")}_zones(){return Hs(this.hass,"zone")}_cur(){return this.value??{}}_who(){return this.value?.who??[]}_hasWhoKey(){return this.value!=null&&Array.isArray(this.value.who)}_defaultQuant(){return this.value==null?"everyone":"any"}_mode(){if(this._hasWhoKey())switch(this._cur().quant??"any"){case"any":return"any";case"everyone":return"all";case"nobody":return"none"}switch(this._cur().quant??this._defaultQuant()){case"nobody":return"nobody";case"any":return"anybody";default:return"everybody"}}_applyFor(e,t,i){if(Ti(t)){e.for=t;let s=ii(t,i);s&&(e.for_mode=s)}}_isNegativeQuant(){return qs[this._mode()]==="nobody"}_effectiveNegate(){return!this._isNegativeQuant()&&!!this._cur().negate}_emitMode(e){let t=this._cur(),i=t.where??"home",s={quant:qs[e],where:i};t.negate&&qs[e]!=="nobody"&&(s.negate=!0),Bl.has(e)&&(this._hasWhoKey()?s.who=[...this._who()]:this._lastSelected.length>0?s.who=[...this._lastSelected]:s.who=this._persons().map(a=>a.id)),this._applyFor(s,t.for,t.for_mode),this._emit(s)}_emit(e){this.value=e,W(this,e)}_setMode(e){this._emitMode(e)}_setWhere(e){let t=this._cur(),i={quant:t.quant??this._defaultQuant(),where:e};this._effectiveNegate()&&(i.negate=!0),this._hasWhoKey()&&(i.who=[...this._who()]),this._applyFor(i,t.for,t.for_mode),this._emit(i)}_setNegate(e){let t=this._cur(),i={quant:t.quant??this._defaultQuant(),where:t.where??"home"};e&&(i.negate=!0),this._hasWhoKey()&&(i.who=[...this._who()]),this._applyFor(i,t.for,t.for_mode),this._emit(i)}_togglePerson(e,t){let i=t?[...this._who(),e]:this._who().filter(c=>c!==e);i.length>0&&(this._lastSelected=[...i]);let s=this._cur(),a={quant:s.quant??"any",where:s.where??"home",who:i};this._effectiveNegate()&&(a.negate=!0),this._applyFor(a,s.for,s.for_mode),this._emit(a)}_setFor(e){let{mode:t,...i}=e,s=this._cur(),a={quant:s.quant??this._defaultQuant(),where:s.where??"home"};this._effectiveNegate()&&(a.negate=!0),this._hasWhoKey()&&(a.who=[...this._who()]),this._applyFor(a,i,t??"at_least"),this._emit(a)}_modeLabel(e){switch(e){case"everybody":return l(this.hass,"ui.people_mode_everybody","Everybody");case"anybody":return l(this.hass,"ui.people_mode_anybody","Anybody");case"nobody":return l(this.hass,"ui.people_mode_nobody","Nobody");case"any":return l(this.hass,"ui.people_mode_any","Any of:");case"all":return l(this.hass,"ui.people_mode_all","All of:");case"none":return l(this.hass,"ui.people_mode_none","None of:")}}_renderMode(e){return xe(this.hass,"mode",e,Ic.map(t=>({value:t,label:this._modeLabel(t)})),t=>this._setMode(t))}_renderPeople(){let e=this._persons();if(e.length===0)return d`<div class="hint">${l(this.hass,"ui.people_none_tracked","No people tracked")}</div>`;let t=this._who();return d`<div class="people-list">
      ${e.map(i=>d`<label class="person-pill">
        <input
          type="checkbox"
          .checked=${t.includes(i.id)}
          @change=${s=>this._togglePerson(i.id,s.target.checked)}
        />${i.name}
      </label>`)}
    </div>
    <div class="field-error">${t.length===0?l(this.hass,"ui.people_select_one","Select at least one person"):""}</div>`}_renderNegate(e){return xe(this.hass,"negate",e?"true":"false",[{value:"false",label:l(this.hass,"ui.people_is_at","Is at")},{value:"true",label:l(this.hass,"ui.people_is_not_at","Is not at")}],t=>this._setNegate(t==="true"))}_renderWhere(e){let t=this._zones().filter(i=>i.id!=="zone.home");return xe(this.hass,"where",e,[{value:"home",label:l(this.hass,"ui.people_where_home","Home")},...t.map(i=>({value:i.id,label:i.name}))],i=>this._setWhere(i))}_renderFor(){return d`<ambience-for-duration
      data-field="for"
      .hass=${this.hass}
      .value=${this._cur().for??null}
      .mode=${this._cur().for_mode??"at_least"}
      @value-changed=${e=>{e.stopPropagation(),this._setFor(e.detail.value)}}
    ></ambience-for-duration>`}render(){let t=this._cur().where??"home",i=this._mode(),s=!this._isNegativeQuant(),a=this._effectiveNegate();return d`
      <div class="row">${this._renderMode(i)}</div>
      ${Bl.has(i)?this._renderPeople():""}
      <div class="row">
        ${s?this._renderNegate(a):d`<span class="label negate-static">${l(this.hass,"ui.people_is_at_static","is at")}</span>`}
        ${this._renderWhere(t)}
      </div>
      <div class="row">
        <span class="label">${l(this.hass,"ui.people_for","for")}</span>
        ${this._renderFor()}
      </div>
    `}};Nt.styles=C`
    :host { display: block; }
    .row {
      display: flex; flex-wrap: wrap; align-items: center;
      gap: 0.5rem; margin-bottom: 0.6rem;
    }
    .label {
      color: var(--secondary-text-color, #888); font-size: 0.9em;
    }
    .people-list {
      display: flex; flex-direction: column; align-items: flex-start;
      gap: 0.3rem; margin-bottom: 0.6rem;
    }
    .hint { color: var(--secondary-text-color, #888); font-size: 0.85em; }
    .field-error {
      width: 100%; color: var(--error-color, #d32f2f); font-size: 0.85em; margin-top: 0.2rem;
      min-height: 1.2em;
    }
    select, input[type="number"], input[type="text"] {
      padding: 0.25rem; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; background: var(--card-background-color, #fff);
      color: inherit;
    }
    label.person-pill {
      display: inline-flex; align-items: center; gap: 0.25rem;
      padding: 0.15rem 0; cursor: pointer;
    }
    .for-row { display: flex; gap: 0.25rem; align-items: center; }
    .for-row input[type='number'] { width: 3.5rem; }
  `,h([f({attribute:!1})],Nt.prototype,"hass",2),h([f({attribute:!1})],Nt.prototype,"value",2),Nt=h([P("ambience-people-predicate-input")],Nt);var Ht=class extends L{constructor(){super(...arguments);this.value=null}_cur(){return this.value??{sensors:[]}}_sensors(){return this._cur().sensors??[]}_showQuant(){return this._sensors().length>1}_build(e){let t={...this._cur(),...e},i={sensors:t.sensors??[]};if(t.occupied===!1&&(i.occupied=!1),t.quant==="all"&&(i.quant="all"),Ti(t.for)){i.for=t.for;let s=ii(t.for,t.for_mode);s&&(i.for_mode=s)}return t.negate===!0&&(i.negate=!0),i}_emit(e){this.value=e,W(this,e)}_setSensors(e){this._emit(e.length?this._build({sensors:e}):null)}_setOccupied(e){this._emit(this._build({occupied:e}))}_setNegate(e){this._emit(this._build({negate:e}))}_setQuant(e){this._emit(this._build({quant:e}))}_setFor(e){let{mode:t,...i}=e;this._emit(this._build({for:i,for_mode:t??"at_least"}))}_sensorSchema(){return[{name:"sensors",selector:{entity:{domain:"binary_sensor",device_class:["occupancy","presence","motion"],multiple:!0}}}]}_renderSensors(){return oi(this.hass,this._sensorSchema(),this._sensors(),"binary_sensor.a, binary_sensor.b",e=>this._setSensors(e))}_renderNegate(e){return xe(this.hass,"negate",e?"is_not":"is",[{value:"is",label:l(this.hass,"ui.occupancy_is","is")},{value:"is_not",label:l(this.hass,"ui.occupancy_is_not","is not")}],t=>this._setNegate(t==="is_not"))}_renderOccupied(e){return xe(this.hass,"state",e?"occupied":"vacant",[{value:"occupied",label:l(this.hass,"ui.occupancy_detected","Detected")},{value:"vacant",label:l(this.hass,"ui.occupancy_clear","Clear")}],t=>this._setOccupied(t==="occupied"))}_renderQuant(e){return xe(this.hass,"quant",e,[{value:"any",label:l(this.hass,"ui.occupancy_any","Any of")},{value:"all",label:l(this.hass,"ui.occupancy_all","All of")}],t=>this._setQuant(t))}_renderFor(){return d`<ambience-for-duration
      data-field="for"
      .hass=${this.hass}
      .value=${this._cur().for??null}
      .mode=${this._cur().for_mode??"at_least"}
      @value-changed=${e=>{e.stopPropagation(),this._setFor(e.detail.value)}}
    ></ambience-for-duration>`}render(){let e=this._cur(),t=e.occupied!==!1,i=e.negate===!0,s=e.quant==="all"?"all":"any";return d`
      ${this._showQuant()?d`<div class="row">${this._renderQuant(s)}</div>`:""}
      <div class="row">${this._renderSensors()}</div>
      <div class="row">
        ${this._renderNegate(i)}
        ${this._renderOccupied(t)}
      </div>
      <div class="row">
        <span class="label">${l(this.hass,"ui.occupancy_for","for")}</span>
        ${this._renderFor()}
      </div>
    `}};Ht.styles=C`
    :host { display: block; }
    .row {
      display: flex; flex-wrap: wrap; align-items: center;
      gap: 0.5rem; margin-bottom: 0.6rem;
    }
    .label { color: var(--secondary-text-color, #888); font-size: 0.9em; }
    select, input[type="number"], input[type="text"] {
      padding: 0.25rem; border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px; background: var(--card-background-color, #fff);
      color: inherit;
    }
    .field { width: 100%; }
    .for-row { display: flex; gap: 0.25rem; align-items: center; }
    .for-row input[type='number'] { width: 3.5rem; }
  `,h([f({attribute:!1})],Ht.prototype,"hass",2),h([f({attribute:!1})],Ht.prototype,"value",2),Ht=h([P("ambience-occupancy-predicate-input")],Ht);function Vl(r,n){if(r==null)return null;let e=r.entities;return!Array.isArray(e)||e.length===0?l(n,"ui.unavailable_select_one","Select at least one entity"):null}var Nc=[{name:"sensors",selector:{entity:{multiple:!0}}}],Mt=class extends L{constructor(){super(...arguments);this.value=null}_entities(){return this.value?.entities??[]}_setEntities(e){let t=e.length?{entities:e}:null;this.value=t,W(this,t)}render(){return d`
      <div class="row">
        ${oi(this.hass,Nc,this._entities(),"binary_sensor.a, light.b",e=>this._setEntities(e))}
      </div>
    `}};Mt.styles=C`
    :host {
      display: block;
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.6rem;
    }
    .field {
      width: 100%;
    }
    input[type="text"] {
      padding: 0.25rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: inherit;
    }
  `,h([f({attribute:!1})],Mt.prototype,"hass",2),h([f({attribute:!1})],Mt.prototype,"value",2),Mt=h([P("ambience-unavailable-predicate-input")],Mt);var Hc=new Set(["1","true","yes","on","enable"]);function Kl(r){return r==null?!1:typeof r=="boolean"?r:typeof r=="number"?r!==0:typeof r=="string"?Hc.has(r.toLowerCase().trim()):!1}function Mc(r){if(r!==null&&typeof r=="object")try{return JSON.stringify(r)}catch{return String(r)}return String(r)}var _t=class extends L{constructor(){super(...arguments);this.value=null;this._preview=null;this._debounceMs=250;this._gen=0}_template(){return this.value&&typeof this.value=="object"?this.value.template:""}willUpdate(e){if(!e.has("value")&&!e.has("hass"))return;let t=this._template(),i=this.hass?.connection;t===this._activeTemplate&&i===this._activeConn||(this._activeTemplate=t,this._activeConn=i,this._scheduleRender())}disconnectedCallback(){super.disconnectedCallback(),this._teardown()}_teardown(){this._debounceTimer!=null&&(clearTimeout(this._debounceTimer),this._debounceTimer=void 0),this._unsub&&(this._unsub(),this._unsub=void 0)}_scheduleRender(){this._teardown();let e=this._template();if(!e.trim()||!this.hass?.connection?.subscribeMessage){this._setPreview(null);return}let t=++this._gen;this._debounceTimer=setTimeout(()=>this._subscribe(e,t),this._debounceMs)}async _subscribe(e,t){let i=this.hass?.connection;if(i?.subscribeMessage)try{let s=await i.subscribeMessage(a=>{t===this._gen&&this._setPreview(a.error!=null?{error:a.error}:{value:Mc(a.result),truthy:Kl(a.result)})},{type:"render_template",template:e,report_errors:!0});if(t!==this._gen){s();return}this._unsub=s}catch(s){if(t!==this._gen)return;this._setPreview({error:s?.message??String(s)})}}_setPreview(e){this._preview=e,this._emitValidity(e!=null&&"error"in e?e.error:null)}_emitValidity(e){this._lastValidity!==e&&(this._lastValidity=e,Rt(this,e))}_onInput(e){let t=e.target.value,i=t.trim()===""?null:{template:t};this.value=i,W(this,i)}_renderPreview(){let e=this._preview;return e==null?"":"error"in e?d`<div class="preview error">
        <div class="body">
          <span class="label">${l(this.hass,"ui.template_result","Result")}</span><span class="value">${e.error}</span>
        </div>
      </div>`:d`<div class="preview">
      <div class="body">
        <span class="label">${l(this.hass,"ui.template_result","Result")}</span><span class="value">${e.value}</span>
      </div>
      <span class="bool ${e.truthy?"true":"false"}"
        >${e.truthy?l(this.hass,"ui.template_truthy","true \u2014 matches"):l(this.hass,"ui.template_falsy","false \u2014 no match")}</span
      >
    </div>`}render(){return d`
      <textarea
        spellcheck="false"
        .value=${this._template()}
        placeholder="{{ is_state('binary_sensor.guests','on') }}"
        @input=${this._onInput}
      ></textarea>
      ${this._renderPreview()}
    `}};_t.styles=C`
    :host {
      display: block;
    }
    textarea {
      width: 100%;
      box-sizing: border-box;
      min-height: 4.5rem;
      padding: 0.5rem;
      font-family: var(--code-font-family, monospace);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: inherit;
      resize: vertical;
    }
    .preview {
      margin-top: 0.5rem;
      border-radius: 4px;
      overflow: hidden;
      background: var(--secondary-background-color, #f5f5f5);
      font-family: var(--code-font-family, monospace);
      font-size: 0.9em;
    }
    .preview .body {
      padding: 0.5rem;
    }
    .preview .label {
      display: block;
      font-family: var(--primary-font-family, inherit);
      font-size: 0.8em;
      color: var(--secondary-text-color, #888);
      margin-bottom: 0.25rem;
    }
    /* pre-wrap only on the value text, so multi-line results are preserved
       without the surrounding markup whitespace leaking into the layout. */
    .preview .value {
      white-space: pre-wrap;
      word-break: break-word;
    }
    .preview.error .value {
      color: var(--error-color, #d32f2f);
    }
    /* Full-width status bar flush to the box edges at the bottom. */
    .preview .bool {
      display: block;
      text-align: center;
      padding: 0.3rem;
      font-family: var(--primary-font-family, inherit);
      font-size: 0.85em;
      color: var(--text-primary-color, #fff);
    }
    .preview .bool.true {
      background: var(--success-color, var(--label-badge-green, #43a047));
    }
    .preview .bool.false {
      background: var(--secondary-text-color, #888);
    }
  `,h([f({attribute:!1})],_t.prototype,"value",2),h([f({attribute:!1})],_t.prototype,"hass",2),h([x()],_t.prototype,"_preview",2),_t=h([P("ambience-template-predicate-input")],_t);var $e=class extends L{constructor(){super(...arguments);this.value=null;this._onChild=e=>{e.stopPropagation(),this._emit(e.detail.value)}}_emit(e){W(this,e)}_onText(e){let t=e.target.value;this._emit(t.trim()===""?null:t)}render(){return this.condition.input==="time_of_day"?d`
        <ambience-time-of-day-input
          .value=${this.value}
          .periods=${this.periods}
          .hass=${this.hass}
          @value-changed=${this._onChild}
        ></ambience-time-of-day-input>
      `:this.condition.input==="script_predicate"?d`
        <ambience-script-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          @value-changed=${this._onChild}
        ></ambience-script-predicate-input>
      `:this.condition.input==="day_predicate"?d`
        <ambience-day-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          .dayConfig=${this.dayConfig??{workday_sensor:null,workday_calendar:null}}
          @value-changed=${this._onChild}
        ></ambience-day-predicate-input>
      `:this.condition.input==="weather_predicate"?d`
        <ambience-weather-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          .groups=${this.weatherConfig?.groups??[]}
          .weatherEntity=${this.weatherConfig?.entity??void 0}
          @value-changed=${this._onChild}
        ></ambience-weather-predicate-input>
      `:this.condition.input==="sun_predicate"?d`
        <ambience-sun-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          @value-changed=${this._onChild}
        ></ambience-sun-predicate-input>
      `:this.condition.input==="template_predicate"?d`
        <ambience-template-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          @value-changed=${this._onChild}
        ></ambience-template-predicate-input>
      `:this.condition.input==="state_predicate"?d`
        <ambience-state-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          @value-changed=${this._onChild}
        ></ambience-state-predicate-input>
      `:this.condition.input==="people_predicate"?d`
        <ambience-people-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          @value-changed=${this._onChild}
        ></ambience-people-predicate-input>
      `:this.condition.input==="lux"?d`
        <ambience-lux-input
          .hass=${this.hass}
          .value=${this.value}
          .luxRanges=${this.luxRanges}
          @value-changed=${this._onChild}
        ></ambience-lux-input>
      `:this.condition.input==="occupancy_predicate"?d`
        <ambience-occupancy-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          @value-changed=${this._onChild}
        ></ambience-occupancy-predicate-input>
      `:this.condition.input==="unavailable_predicate"?d`
        <ambience-unavailable-predicate-input
          .hass=${this.hass}
          .value=${this.value}
          @value-changed=${this._onChild}
        ></ambience-unavailable-predicate-input>
      `:d`
      <input
        type="text"
        placeholder=${l(this.hass,"ui.any_placeholder","(any)")}
        .value=${this.value==null?"":String(this.value)}
        @input=${this._onText}
      />
      <div class="help">${this.condition.predicate_help}</div>
    `}};$e.styles=C`
    :host {
      display: block;
    }
    input {
      width: 100%;
      box-sizing: border-box;
      padding: 0.5rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: inherit;
    }
    .help {
      font-size: 0.85em;
      color: var(--secondary-text-color, #888);
      white-space: pre-wrap;
      margin-top: 0.25rem;
    }
  `,h([f({attribute:!1})],$e.prototype,"condition",2),h([f({attribute:!1})],$e.prototype,"value",2),h([f({attribute:!1})],$e.prototype,"periods",2),h([f({attribute:!1})],$e.prototype,"luxRanges",2),h([f({attribute:!1})],$e.prototype,"dayConfig",2),h([f({attribute:!1})],$e.prototype,"weatherConfig",2),h([f({attribute:!1})],$e.prototype,"hass",2),$e=h([P("ambience-condition-input")],$e);function zc(r){return r!=null&&typeof r=="object"&&Array.isArray(r.who)&&r.who.length===0}function Oc(r){return r==="people"?{quant:"everyone",where:"home"}:null}function Gl(r,n){return!!r&&!!n&&q(r)===q(n)}var Fc={state:Wl,day:Ol,lux:zl,unavailable:Vl},j=class extends L{constructor(){super(...arguments);this.open=!1;this.scene=null;this.conditions=[];this.availableActions=[];this.categories=[];this.schemas={};this.scopes=[];this.takenNames=new Map;this.saveError="";this.scopeChangedElsewhere=!1;this._staleAcknowledged=!1;this._draft=null;this._open=null;this._showError=!1;this._addOrder=[];this._serviceHasTarget=new Map;this._conditionError=new Map;this._onNameInput=e=>{this._setName(e.target.value)};this._onDescriptionInput=e=>{this._setDescription(e.target.value)};this._onDescriptionHaForm=e=>{e.stopPropagation(),this._setDescription(e.detail.value.description??"")};this._descriptionLabel=()=>l(this.hass,"ui.description","Description");this._onAddCondition=e=>{let t=e.target,i=t.value;t.value="",this._addCondition(i)};this._onAddConditionHaForm=e=>{e.stopPropagation();let t=e.detail.value.add;t!==j._ADD_CONDITION_PLACEHOLDER&&this._addCondition(t)};this._onAddAction=e=>{let t=e.target,i=t.value;t.value="",this._addActionSlot(i)};this._onAddActionHaForm=e=>{e.stopPropagation();let t=e.detail.value.add;t!==j._ADD_ACTION_PLACEHOLDER&&this._addActionSlot(t)};this._onApplyToggle=e=>{if(!this._draft)return;let t={...this._draft};e.target.checked?t.apply="always":delete t.apply,this._draft=t}}_onConditionInvalid(e,t){t?this._conditionError.set(e,t):this._conditionError.delete(e)}connectedCallback(){super.connectedCallback(),be(this)}willUpdate(e){e.has("open")&&this.open&&(this._draft=this.scene?JSON.parse(JSON.stringify(this.scene)):null,this._scope=this.scope,this._open=null,this._showError=!1,this._addOrder=[],this._conditionError=new Map,this._staleAcknowledged=!1),e.has("scopeChangedElsewhere")&&!this.scopeChangedElsewhere&&(this._staleAcknowledged=!1)}_setName(e){this._draft&&(this._draft={...this._draft,name:e||void 0})}_setDestination(e){let t=this.scopes[e];if(!t||!this._draft||(this._scope=t.scope,!this.hass))return;let i=new Set(jn(this.hass,this._scope,[]));this._draft={...this._draft,actions:this._draft.actions.map(s=>({...s,entity_ids:s.entity_ids.filter(a=>i.has(a))}))}}_renderDestination(){return d`
      <div class="scope-menu" role="listbox">
        ${this.scopes.map((e,t)=>d`<button
            class="scope-option"
            role="option"
            aria-selected=${Gl(e.scope,this._scope)}
            @click=${()=>{this._setDestination(t),this._open=null}}
          >
            <ha-icon class="scope-icon" icon=${Li(e.scope,this.hass)}></ha-icon>
            <span class="scope-name">${e.label}</span>
          </button>`)}
      </div>
    `}_renderDestinationSlot(){if(this.scopes.length===0)return"";if(this._isOpen({kind:"destination"}))return d`
        <div class="slot destination-slot expanded" data-slot-id="destination">
          ${this._renderDestination()}
        </div>
      `;let e=this.scopes.find(t=>Gl(t.scope,this._scope))??this.scopes[0];return d`
      <div class="slot collapsed" data-slot-id="destination">
        <div class="summary" @click=${()=>this._toggleSlot({kind:"destination"})}>
          <strong>${l(this.hass,"ui.scope","Scope")}:</strong>
          <ha-icon class="scope-icon" icon=${Li(e.scope,this.hass)}></ha-icon>
          <span class="scope-name">${e.label}</span>
        </div>
      </div>
    `}_renderNameSlot(){let e=this._draft.name??"";if(this._isOpen({kind:"name"})){let s=this._showError?this._nameError():null;return d`
        <div class="slot name-slot expanded" data-slot-id="name">
          ${this._renderNameInputControl(e)}
          ${s?d`<div class="error">${s}</div>`:""}
        </div>
      `}let i=Jn(this._draft,l(this.hass,"ui.new_scene","New scene"));return d`
      <div class="slot collapsed" data-slot-id="name">
        <div class="summary" @click=${()=>this._toggleSlot({kind:"name"})}>
          <span class="summary-label"><strong>${i}</strong></span>
        </div>
      </div>
    `}_renderNameInputControl(e){let t=co();return t==="ha-input"?d`<ha-input label=${l(this.hass,"ui.name_optional","Name (optional)")} .value=${e} @input=${this._onNameInput}></ha-input>`:t==="ha-textfield"?d`<ha-textfield label=${l(this.hass,"ui.name_optional","Name (optional)")} .value=${e} @input=${this._onNameInput}></ha-textfield>`:d`<input type="text" .value=${e} @input=${this._onNameInput} />`}_setDescription(e){this._draft&&(this._draft={...this._draft,description:e.trim()?e:void 0})}_renderDescriptionHaForm(e){return d`
      <ha-form
        .hass=${this.hass}
        .schema=${j._DESCRIPTION_SCHEMA}
        .data=${{description:e}}
        .computeLabel=${this._descriptionLabel}
        @value-changed=${this._onDescriptionHaForm}
      ></ha-form>
    `}_renderDescriptionEditor(e){return customElements.get("ha-form")?this._renderDescriptionHaForm(e):d`<textarea
      class="description-input"
      .value=${e}
      autofocus
      rows="3"
      placeholder=${l(this.hass,"ui.description","Description")}
      @input=${this._onDescriptionInput}
    ></textarea>`}_renderDescriptionSlot(){let e=this._draft.description??"";return this._isOpen({kind:"description"})?d`
        <div class="slot description-slot expanded" data-slot-id="description">
          ${this._renderDescriptionEditor(e)}
        </div>
      `:e.trim()?d`
        <div class="slot collapsed" data-slot-id="description">
          <div class="summary" @click=${()=>this._toggleSlot({kind:"description"})}>
            <span class="summary-label description-text">${e}</span>
          </div>
        </div>
      `:d`
      <div class="add-description-row" data-slot-id="description">
        <button class="add-description" @click=${()=>this._toggleSlot({kind:"description"})}>
          ${l(this.hass,"ui.add_description","+ Add description")}
        </button>
      </div>
    `}_setCategory(e){!this._draft||!e||e===this._draft.category||(this._draft={...Ai(this._draft),category:e})}_renderCategorySlot(){if(this.categories.length===0)return"";let e=[...this.categories].sort((s,a)=>s.name.localeCompare(a.name)),t=this._effectiveCategoryId(),i=this.categories.find(s=>s.id===t)??e[0];return this._isOpen({kind:"category"})?d`
        <div class="slot category-slot expanded" data-slot-id="category">
          <div class="category-menu" role="listbox">
            ${e.map(s=>d`<button
                class="category-option"
                role="option"
                aria-selected=${s.id===t}
                @click=${()=>{this._setCategory(s.id),this._open=null}}
              >
                ${Yt(s.color,s.icon)}
                <span class="category-name">${s.name}</span>
              </button>`)}
          </div>
        </div>
      `:d`
      <div class="slot collapsed" data-slot-id="category">
        <div class="summary" @click=${()=>this._toggleSlot({kind:"category"})}>
          <strong>${l(this.hass,"ui.category","Category")}:</strong>
          ${Yt(i.color,i.icon)}
          <span class="category-name">${i.name}</span>
        </div>
      </div>
    `}_isOpen(e){let t=this._open;return t===null||t.kind!==e.kind?!1:e.kind==="condition"&&t.kind==="condition"?e.id===t.id:e.kind==="action"&&t.kind==="action"?e.idx===t.idx:!0}_effectiveCategoryId(){return this._draft?.category?this._draft.category:[...this.categories].sort((t,i)=>t.name.localeCompare(i.name))[0]?.id??""}_nameError(){let e=this._draft?.name?.trim().toLowerCase();if(!e||!this._scope)return null;let t=Fn(this._scope,this._effectiveCategoryId());return this.takenNames.get(t)?.has(e)?l(this.hass,"ui.name_duplicate","A scene with this name already exists in this category."):null}_validationError(e){if(e===null||e.kind==="category"||e.kind==="destination"||e.kind==="description")return null;if(e.kind==="name")return this._nameError();if(e.kind==="condition"){let s=this._draft?.when[e.id];if(zc(s))return l(this.hass,"ui.people_select_one","Select at least one person");let a=Fc[e.id]?.(s,this.hass);return a||(this._conditionError.has(e.id)?l(this.hass,"ui.condition_error","Fix the error in this condition before continuing"):null)}let t=this._draft?.actions[e.idx];if(!t)return null;let i=this._serviceHasTarget.get(t.service);return t.entity_ids.length===0&&i===!0?l(this.hass,"ui.at_least_one_target","At least one target is required."):null}_leaveBlockingError(e){return e?.kind==="name"?null:this._validationError(e)}_tryCloseCurrent(){return this._open===null?!0:this._leaveBlockingError(this._open)!==null?(this._showError=!0,!1):(this._open=null,this._showError=!1,!0)}_toggleSlot(e){if(this._isOpen(e)){if(this._leaveBlockingError(e)!==null){this._showError=!0;return}this._open=null,this._showError=!1;return}this._open!==null&&!this._tryCloseCurrent()||(this._open=e,this._showError=!1)}_onModalClick(e){for(let t of e.composedPath())if(t instanceof Element&&(t.classList.contains("slot")||t.classList.contains("actions-bar")||t.classList.contains("add-condition")||t.classList.contains("add-action")||t.classList.contains("add-description")))return;this._tryCloseCurrent()}_setPredicate(e,t){if(!this._draft)return;let i={...this._draft.when};t==null?delete i[e]:i[e]=t,this._draft={...this._draft,when:i}}_renderConditionRow(e){let t=this._draft.when[e.name]??null,i=this._isOpen({kind:"condition",id:e.name}),s=ri(e.name,t,{hass:this.hass,periods:this.periods,luxRanges:this.luxRanges});return d`
      <div class="slot ${i?"expanded":"collapsed"}" data-slot-id=${e.name}>
        <div class="summary" @click=${()=>this._toggleSlot({kind:"condition",id:e.name})}>
          <span class="summary-label"><strong>${ue(this.hass,e.name)}:</strong> ${s}</span>
          <ambience-help .hass=${this.hass} .docPath=${Wn(e.name)??""}></ambience-help>
          <button
            class="remove"
            @click=${a=>{a.stopPropagation(),this._removeCondition(e.name)}}
            title=${l(this.hass,"ui.remove_condition","Remove condition")}
          >✕</button>
        </div>
        ${i?d`
          <div class="body">
            <ambience-condition-input
              .hass=${this.hass}
              .condition=${e}
              .value=${t}
              .periods=${this.periods}
              .luxRanges=${this.luxRanges}
              .dayConfig=${this.dayConfig}
              .weatherConfig=${this.weatherConfig}
              @value-changed=${a=>this._setPredicate(e.name,a.detail.value)}
              @render-invalid-changed=${a=>this._onConditionInvalid(e.name,a.detail.error)}
            ></ambience-condition-input>

            ${this._showError&&this._validationError({kind:"condition",id:e.name})?d`
              <div class="error">${this._validationError({kind:"condition",id:e.name})}</div>
            `:""}
          </div>
        `:""}
      </div>
    `}_visibleConditions(){if(!this._draft)return[];let e=this._draft.when,t=this.conditions.filter(c=>c.name in e&&e[c.name]!=null||this._open?.kind==="condition"&&this._open.id===c.name),i=new Set(this._addOrder),s=t.filter(c=>!i.has(c.name)),a=this._addOrder.map(c=>t.find(p=>p.name===c)).filter(c=>c!=null);return[...s,...a]}_unusedConditions(){let e=new Set(this._visibleConditions().map(t=>t.name));return this.conditions.filter(t=>!e.has(t.name)).sort((t,i)=>ue(this.hass,t.name).localeCompare(ue(this.hass,i.name)))}_addCondition(e){if(!e||this._open!==null&&!this._tryCloseCurrent())return;let t=Oc(e);t!=null&&this._draft&&!(e in this._draft.when)&&(this._draft={...this._draft,when:{...this._draft.when,[e]:t}}),this._addOrder=[...this._addOrder.filter(i=>i!==e),e],this._open={kind:"condition",id:e},this._showError=!1}_removeCondition(e){if(!this._draft)return;let t={...this._draft.when};delete t[e],this._draft={...this._draft,when:t},this._conditionError.delete(e),this._open?.kind==="condition"&&this._open.id===e&&(this._open=null,this._showError=!1)}_conditionDisabled(e){return e==="weather"&&!this.weatherConfig?.entity}_renderAddCondition(){let e=this._unusedConditions();return e.length===0?"":customElements.get("ha-form")?this._renderAddConditionHaForm(e):d`
      <div class="add-condition">
        <select class="add-condition" @change=${this._onAddCondition}>
          <option value="">${l(this.hass,"ui.add_condition","+ Add condition\u2026")}</option>
          ${e.map(t=>d`<option value=${t.name} ?disabled=${this._conditionDisabled(t.name)}>${ue(this.hass,t.name)}</option>`)}
        </select>
      </div>
    `}_renderAddConditionHaForm(e){let t=l(this.hass,"ui.add_condition","+ Add condition\u2026"),i=[{name:"add",selector:{select:{mode:"dropdown",options:[{value:j._ADD_CONDITION_PLACEHOLDER,label:t},...e.map(s=>({value:s.name,label:ue(this.hass,s.name),disabled:this._conditionDisabled(s.name)}))]}}}];return d`
      <div class="add-condition">
        <ha-form
          .hass=${this.hass}
          .schema=${i}
          .data=${{add:j._ADD_CONDITION_PLACEHOLDER}}
          .computeLabel=${()=>""}
          @value-changed=${this._onAddConditionHaForm}
        ></ha-form>
      </div>
    `}_addActionSlot(e){if(!this._draft||!e||this._open!==null&&!this._tryCloseCurrent())return;let t={service:e,entity_ids:[],params:{}},i=this._draft.actions.length;this._draft={...this._draft,actions:[...this._draft.actions,t]},this._open={kind:"action",idx:i},this._showError=!1}_actionOptionLabel(e){return e.label?.trim()?e.label:this.schemas[e.id]?.name?.trim()||e.id}_renderAddAction(){return this.availableActions.length===0?d`
        <p class="add-action-empty">
          ${l(this.hass,"ui.no_exposed_actions","Add services in Settings \u2192 Actions.")}
        </p>
      `:customElements.get("ha-form")?this._renderAddActionHaForm():d`
      <div class="add-action">
        <select class="add-action" @change=${this._onAddAction}>
          <option value="">${l(this.hass,"ui.add_action","+ Add action\u2026")}</option>
          ${this.availableActions.map(e=>d`
            <option value=${e.id}>${this._actionOptionLabel(e)}</option>
          `)}
        </select>
      </div>
    `}_renderAddActionHaForm(){let e=l(this.hass,"ui.add_action","+ Add action\u2026"),t=[{name:"add",selector:{select:{mode:"dropdown",options:[{value:j._ADD_ACTION_PLACEHOLDER,label:e},...this.availableActions.map(i=>({value:i.id,label:this._actionOptionLabel(i)}))]}}}];return d`
      <div class="add-action">
        <ha-form
          .hass=${this.hass}
          .schema=${t}
          .data=${{add:j._ADD_ACTION_PLACEHOLDER}}
          .computeLabel=${()=>""}
          @value-changed=${this._onAddActionHaForm}
        ></ha-form>
      </div>
    `}_renderApply(){return d`
      <div class="apply-control">
        <label>
          ${l(this.hass,"ui.apply_on_every_match","Apply on every match")}
          <ambience-help
            .hass=${this.hass}
            .text=${l(this.hass,"ui.help_apply_on_every_match","When on, Ambience re-applies this scene's actions every time it wins its scope/category, not just the first time it becomes the active scene.")}
            .docPath=${"reference/actions/apply-on-every-match"}
          ></ambience-help>
        </label>
        ${Zt({checked:this._draft.apply==="always",dataTest:"apply-on-every-match",onChange:this._onApplyToggle})}
      </div>
    `}_updateActionAt(e,t){if(!this._draft)return;let i=this._draft.actions.map((s,a)=>a===e?t(s):s);this._draft={...this._draft,actions:i}}_deleteAction(e){this._draft&&(this._draft={...this._draft,actions:this._draft.actions.filter((t,i)=>i!==e)},this._open?.kind==="action"&&this._open.idx===e&&(this._open=null))}_setActionTargets(e,t){this._updateActionAt(e,i=>({...i,entity_ids:t}))}_setActionParams(e,t){this._updateActionAt(e,i=>({...i,params:t}))}_onTargetModeChanged(e,t){this._serviceHasTarget.get(e)!==t&&(this._serviceHasTarget=new Map(this._serviceHasTarget).set(e,t))}_renderActionRow(e,t){let i=this.availableActions.find(p=>p.id===e.service),s=this._isOpen({kind:"action",idx:t}),a=Va(e,{hass:this.hass,exposedActions:this.availableActions,schemas:this.schemas}),c=i===void 0?l(this.hass,"ui.action_unavailable","Action no longer available; configure it in Settings \u2192 Actions or remove this action."):null;return d`
      <div class="slot ${s?"expanded":"collapsed"}" data-slot-id="action-${t}">
        <div class="summary" @click=${()=>this._toggleSlot({kind:"action",idx:t})}>
          ${c?d`<ambience-problem-flag
                  .severity=${"error"}
                  .summary=${c}
                  .details=${[c]}
                ></ambience-problem-flag>`:""}
          <span class="summary-label">${a}</span>
          <button class="remove" @click=${p=>{p.stopPropagation(),this._deleteAction(t)}} title=${l(this.hass,"ui.remove_action","Remove action")}>✕</button>
        </div>
        ${s?d`
          <div class="body">
            <ambience-action-slot
              .hass=${this.hass}
              .scope=${this._scope}
              .service=${e.service}
              .exposed=${i}
              .entityIds=${e.entity_ids}
              .excludeEntities=${Ta(this._draft?.actions??[],t)}
              .params=${e.params}
              @entity-ids-changed=${p=>{p.stopPropagation(),this._setActionTargets(t,p.detail.entityIds)}}
              @params-changed=${p=>{p.stopPropagation(),this._setActionParams(t,p.detail.params)}}
              @target-mode-changed=${p=>{p.stopPropagation(),this._onTargetModeChanged(e.service,p.detail.hasTarget)}}
            ></ambience-action-slot>

            ${this._showError&&this._validationError({kind:"action",idx:t})?d`
              <div class="error">${this._validationError({kind:"action",idx:t})}</div>
            `:""}
          </div>
        `:""}
      </div>
    `}_save(){if(!this._draft)return;let{when:e,actions:t}=this._draft,s=[{kind:"name"},...Object.keys(e).filter(c=>e[c]!=null).map(c=>({kind:"condition",id:c})),...t.map((c,p)=>({kind:"action",idx:p}))].filter(c=>this._validationError(c)!==null);if(s.length>0){this._showError=!0,this._open=s.find(c=>this._isOpen(c))??s[0];return}let a=Object.fromEntries(Object.entries(this._draft.when).filter(([,c])=>c!=null));this.dispatchEvent(new CustomEvent("save-scene",{detail:{scene:{...this._draft,when:a},scope:this._scope},bubbles:!0,composed:!0}))}_cancel(){this.dispatchEvent(new CustomEvent("cancel-scene",{bubbles:!0,composed:!0}))}_overwriteTheirs(){this._staleAcknowledged=!0}_loadTheirs(){this._cancel()}_renderConflictDialog(){return!this.scopeChangedElsewhere||this._staleAcknowledged?"":d`
      <div class="conflict-backdrop" @click=${e=>e.stopPropagation()}>
        <div class="conflict-dialog" role="alertdialog" aria-modal="true">
          <p>
            ${l(this.hass,"ui.history_conflict_body","Another tab changed the scenes in this scope while you were editing.")}
          </p>
          <div class="conflict-actions">
            <button class="secondary conflict-load" @click=${this._loadTheirs}>
              ${l(this.hass,"ui.history_conflict_load","Load theirs")}
            </button>
            <button class="primary conflict-overwrite" @click=${this._overwriteTheirs}>
              ${l(this.hass,"ui.history_conflict_overwrite","Overwrite theirs")}
            </button>
          </div>
        </div>
      </div>
    `}render(){if(!this._draft)return d``;let e=this._visibleConditions();return d`
      <div class="modal" @click=${this._onModalClick}>
        <div class="content">
          ${this._renderNameSlot()}
          ${this._renderCategorySlot()}
          ${this._renderDestinationSlot()}
          ${this._renderDescriptionSlot()}

          <h3>${l(this.hass,"ui.when_heading","When")}</h3>
          ${Mn(e,t=>t.name,t=>this._renderConditionRow(t))}
          ${this._renderAddCondition()}

          <h3>${l(this.hass,"ui.actions_heading","Actions")}</h3>
          ${this._draft.actions.map((t,i)=>this._renderActionRow(t,i))}
          ${this._renderAddAction()}
          ${this._renderApply()}
        </div>

        <div class="actions-bar">
          ${this.saveError?d`<div class="error save-error">${this.saveError}</div>`:""}
          <button class="secondary" @click=${this._cancel}>${l(this.hass,"ui.cancel","Cancel")}</button>
          <button class="primary" @click=${this._save}>${l(this.hass,"ui.save_scene","Save scene")}</button>
        </div>
        ${this._renderConflictDialog()}
      </div>
    `}};j.styles=[Dn,C`
    :host {
      display: none; position: fixed; inset: 0;
      background: rgba(0,0,0,0.4); z-index: 100;
      /* Centre the fixed-height modal so it leaves a little space above and
         below the viewport edges, matching the config (settings) modal. */
      align-items: center; justify-content: center;
      --category-swatch-size: 1.75rem;
      --category-swatch-icon-size: 18px;
    }
    :host([open]) { display: flex; }
    .modal {
      background: var(--card-background-color, #fff); color: inherit;
      width: 90%; max-width: 40rem;
      height: calc(100vh - 24px);
      display: flex; flex-direction: column;
      /* Positioning context for the conflict dialog overlay. */
      position: relative;
    }
    .content {
      flex: 1; min-height: 0;
      overflow-y: auto;
      padding: 1.5rem;
    }
    h3 {
      margin: 1.5rem 0 0.5rem 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      padding-bottom: 0.25rem;
    }
    label {
      display: block; font-weight: 600; margin: 0.5rem 0 0.25rem 0;
    }
    input, select, textarea {
      width: 100%; box-sizing: border-box; padding: 0.5rem;
      border: 1px solid var(--divider-color, #ccc); border-radius: 4px;
      background: var(--card-background-color, #fff); color: inherit;
    }
    textarea.description-input {
      font: inherit; resize: vertical; min-height: 4rem;
    }
    /* Reset chrome so the description slot's expanded editor matches the
       borderless name-slot variant. */
    .slot.description-slot.expanded {
      border: none; padding: 0; margin-bottom: 0.5rem;
    }
    /* "+ Add description" link affordance (no field chrome). */
    .add-description-row { margin-bottom: 0.5rem; }
    .add-description {
      background: none; border: none; padding: 0.25rem 0;
      color: var(--primary-color, #03a9f4);
      cursor: pointer; font: inherit; font-size: 0.9rem; width: auto;
    }
    /* Read-only display preserves the description's line breaks. */
    .summary-label.description-text { white-space: pre-wrap; }
    .slot {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      margin-bottom: 0.5rem;
    }
    .summary {
      padding: 0.6rem 0.75rem;
      cursor: pointer;
      display: flex; align-items: center;
      gap: 0.5rem;
    }
    .summary:hover { background: var(--secondary-background-color, #f5f5f5); }
    /* min-width:0 lets the flex item shrink below its content's intrinsic
       width; overflow-wrap breaks long unbreakable tokens (e.g. a template
       string) so the summary wraps instead of overflowing the panel. */
    .summary-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .slot.expanded .summary {
      background: var(--secondary-background-color, #f5f5f5);
    }
    .slot.name-slot.expanded {
      border: none;
      padding: 0;
      margin-bottom: 0.5rem;
    }
    .body {
      padding: 0.75rem;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
    .actions-bar {
      display: flex; justify-content: flex-end; align-items: center; gap: 0.5rem;
      padding: 1rem 1.5rem;
      border-top: 1px solid var(--divider-color, #e0e0e0);
      background: var(--card-background-color, #fff);
      flex-shrink: 0;
    }
    /* Push the save error to the left so the Cancel/Save buttons stay right. */
    .actions-bar .save-error { margin-right: auto; margin-top: 0; }
    select.add-condition, select.add-action {
      margin-top: 0.5rem;
    }
    button {
      padding: 0.5rem 1rem; border: 0; border-radius: 4px; cursor: pointer;
    }
    .primary { background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff); }
    .secondary {
      background: transparent; color: var(--primary-text-color, inherit);
      border: 1px solid var(--divider-color, #ccc);
    }
    .remove {
      background: none; border: none; color: var(--secondary-text-color, #888);
      cursor: pointer; font-size: 1.1em;
      padding: 0; width: auto;
    }
    .add-action-empty {
      color: var(--secondary-text-color, #888);
      font-style: italic;
      margin: 0.5rem 0;
      padding: 0.5rem 0;
    }
    /* Label on the left, switch on the right — mirrors the settings toggle rows. */
    .apply-control {
      display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
      margin-top: 1rem;
    }
    .apply-control label { margin: 0; }
    .error {
      color: var(--error-color, #c62828);
      font-size: 0.9em;
      margin-top: 0.5rem;
      padding: 0.3rem 0;
    }
    /* Blocking "changed in another tab" conflict dialog, overlaying the editor
       so the user must choose to overwrite or load the latest. */
    .conflict-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      z-index: 1;
    }
    .conflict-dialog {
      background: var(--card-background-color, #fff);
      color: inherit;
      border: 1px solid var(--warning-color, #ffa600);
      border-radius: 8px;
      max-width: 22rem;
      padding: 1rem 1.25rem;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
    }
    .conflict-dialog p {
      margin: 0 0 1rem 0;
    }
    .conflict-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
    /* Scope icon in the destination summary + option list — matches the
       scope-header icon (HA's area/floor icon, or a per-kind default). */
    .scope-icon {
      flex: 0 0 auto;
      --mdc-icon-size: 18px;
      color: var(--secondary-text-color, #888);
      vertical-align: middle;
    }
    .scope-name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    /* Scope picker: the option list shown directly when expanded, each with its
       scope icon. Mirrors the category menu (native/ha-form selects can't carry
       per-option icons, and HA's icon-capable lists churn across versions). */
    .scope-menu { display: flex; flex-direction: column; gap: 0.15rem; padding: 0.35rem; }
    .scope-option {
      display: flex; align-items: center; gap: 0.6rem; width: 100%;
      min-height: 40px; box-sizing: border-box;
      padding: 0.3rem 0.5rem; border: 0; border-radius: 6px;
      background: none; color: var(--primary-text-color, inherit);
      cursor: pointer; font: inherit; font-size: 1rem; text-align: left;
    }
    .scope-option:hover { background: var(--secondary-background-color, #f5f5f5); }
    .scope-option[aria-selected="true"] {
      background: var(--secondary-background-color, #eee); font-weight: 600;
    }
    /* Category field: colour-coded swatch + icon (shell from categorySwatchStyles),
       matching the scenes-list filter. */
    .category-name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .category-menu { display: flex; flex-direction: column; gap: 0.15rem; padding: 0.35rem; }
    .category-option {
      display: flex; align-items: center; gap: 0.6rem; width: 100%;
      min-height: 40px; box-sizing: border-box;
      padding: 0.3rem 0.5rem; border: 0; border-radius: 6px;
      background: none; color: var(--primary-text-color, inherit);
      cursor: pointer; font: inherit; font-size: 1rem; text-align: left;
    }
    .category-option:hover { background: var(--secondary-background-color, #f5f5f5); }
    .category-option[aria-selected="true"] {
      background: var(--secondary-background-color, #eee); font-weight: 600;
    }
  `],j._DESCRIPTION_SCHEMA=[{name:"description",selector:{text:{multiline:!0}}}],j._ADD_CONDITION_PLACEHOLDER="__add_condition__",j._ADD_ACTION_PLACEHOLDER="__add_action__",h([f({type:Boolean,reflect:!0})],j.prototype,"open",2),h([f({attribute:!1})],j.prototype,"scene",2),h([f({attribute:!1})],j.prototype,"conditions",2),h([f({attribute:!1})],j.prototype,"periods",2),h([f({attribute:!1})],j.prototype,"luxRanges",2),h([f({attribute:!1})],j.prototype,"dayConfig",2),h([f({attribute:!1})],j.prototype,"weatherConfig",2),h([f({attribute:!1})],j.prototype,"availableActions",2),h([f({attribute:!1})],j.prototype,"categories",2),h([f({attribute:!1})],j.prototype,"schemas",2),h([f({attribute:!1})],j.prototype,"hass",2),h([f({attribute:!1})],j.prototype,"scope",2),h([f({attribute:!1})],j.prototype,"scopes",2),h([f({attribute:!1})],j.prototype,"takenNames",2),h([f({attribute:!1})],j.prototype,"saveError",2),h([f({attribute:!1})],j.prototype,"scopeChangedElsewhere",2),h([x()],j.prototype,"_staleAcknowledged",2),h([x()],j.prototype,"_draft",2),h([x()],j.prototype,"_scope",2),h([x()],j.prototype,"_open",2),h([x()],j.prototype,"_showError",2),h([x()],j.prototype,"_addOrder",2),h([x()],j.prototype,"_serviceHasTarget",2),j=h([P("ambience-scene-editor")],j);function jc(r,n,e,t){return n==="time_of_day"?Ie(r,e,t):n==="weather"?Gt(r,e):e}var lr=C`
  .eval { border: 1px solid var(--divider-color, #444); border-radius: 8px; padding: 0.7rem 0.9rem; }
  .cause-line { font-family: monospace; font-size: 0.85rem; color: var(--secondary-text-color, #bbb); margin-top: 0.2rem; }
  .raw-trigger { font-family: monospace; font-size: 0.8rem; color: var(--secondary-text-color, #bbb); margin-bottom: 0.4rem; }
  /* Full-width status bar (was a lozenge): the label is centred across the bar,
     the timestamp pinned to the right; the whole bar is the expand/collapse hit area. */
  .outcome { position: relative; display: block; box-sizing: border-box; width: 100%;
    padding: 3px 5px; margin: 0 0 5px 0; text-align: center; font-weight: bold;
    font-size: 0.72rem; text-transform: uppercase; border-radius: 4px;
    background: var(--secondary-background-color, #333); color: var(--secondary-text-color, #aaa); }
  .outcome.clickable { cursor: pointer; }
  .outcome.clickable:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
  .outcome .ts { position: absolute; right: 5px; top: 50%; transform: translateY(-50%);
    font-weight: normal; font-size: 0.75rem; opacity: 0.85; }
  .outcome.acted { background: var(--success-color, #4caf50); color: #fff; }
  .outcome.debounced { background: var(--warning-color, #ff9800); color: #fff; }
  .won { margin-top: 0.4rem; }
  .won .name { color: var(--success-color, #4caf50); font-weight: 600; }
  .action-summary { margin-top: 0.2rem; font-family: monospace; font-size: 0.82rem;
    color: var(--secondary-text-color, #bbb); }
  .action-summary .n { color: var(--secondary-text-color, #888); }
  .why { margin-top: 0.6rem; padding: 0.2rem 0 0.2rem 0.9rem;
    border-left: 2px solid var(--divider-color, #444); }
  .outcome-summary { font-size: 0.85rem; color: var(--primary-text-color, #ddd);
    margin-bottom: 0.7rem; }
  .section + .section { margin-top: 1.25rem; }
  .section-title { font-size: 0.95rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.05em; color: var(--primary-text-color, #fff); margin-bottom: 0.5rem; }
  .scenes { font-family: monospace; font-size: 0.8rem; line-height: 1.7; }
  .scene.won { color: var(--success-color, #4caf50); }
  .scene.skipped { opacity: 0.5; }
  .pred.pass { color: var(--success-color, #4caf50); }
  .pred.fail { color: var(--error-color, #e57373); }
  .pred .dim { color: var(--secondary-text-color, #888); }
  .action-block { font-family: monospace; font-size: 0.8rem; line-height: 1.6; margin-bottom: 0.3rem; }
  .action-block.unexposed { opacity: 0.6; }
  .action-head { color: var(--primary-text-color, #ddd); }
  .skipped-tag { color: var(--error-color, #e57373); }
  .action-block .entity { padding-left: 1rem; color: var(--secondary-text-color, #aaa); }
  .entity-link { cursor: pointer; color: var(--primary-color, #03a9f4); }
  .entity-link:hover { text-decoration: underline; }
  .entity-link:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
`;function Yl(r,n){r.stopPropagation(),r.currentTarget.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:n},bubbles:!0,composed:!0}))}function dr(r,n,e){let t=i=>{(i.key==="Enter"||i.key===" ")&&!i.repeat&&(i.preventDefault(),Yl(i,n))};return d`<span
    class="entity-link"
    role="button"
    tabindex="0"
    title=${l(r,"ui.show_more_info","Show more info")}
    @click=${i=>Yl(i,n)}
    @keydown=${t}
    >${e}</span
  >`}function Jl(r,n){return dr(r,n,ut(r,n))}var qc=new Set(["occupancy","people","lux","state"]);function Uc(r,n,e,t){if(!t?.length||!qc.has(n))return e;let i=[],s=t.map(p=>({id:p,name:ut(r,p)})).sort((p,m)=>m.name.length-p.name.length);for(let{id:p,name:m}of s)for(let _=0;_<=e.length;){let y=e.indexOf(m,_);if(y===-1)break;let k=y+m.length;if(!i.some(E=>y<E.end&&E.start<k)){i.push({start:y,end:k,id:p,name:m});break}_=y+1}if(i.length===0)return e;i.sort((p,m)=>p.start-m.start);let a=[],c=0;for(let p of i)p.start>c&&a.push(e.slice(c,p.start)),a.push(dr(r,p.id,p.name)),c=p.end;return c<e.length&&a.push(e.slice(c)),d`${a}`}var Wc={has_time:["ui.cause_has_time","Periodic time check"],switch:["ui.cause_switch","Switch turned on"],manual:["ui.cause_manual","Manual apply"],startup:["ui.cause_startup","Startup"],reloaded:["ui.cause_reloaded","Reloaded"],simulated:["ui.cause_simulated","Simulation"]},Bc={clock:["ui.cause_clock","Time of day"],sun:["ui.cause_sun","Sun position"],reapply:["ui.cause_reapply","Re-run"]};function je(r){return r??"?"}function Zl(r,n){if(n.kind==="entity")return`${n.entity_id} ${je(n.old)} \u2192 ${je(n.new)}`;if(n.kind==="duration"){let s=l(r,"ui.cause_duration_for","for");return n.entity_id?`${n.entity_id} ${je(n.new)} ${s} ${je(n.detail)}`:`${je(n.new)} ${s} ${je(n.detail)}`}let e=Wc[n.kind];if(e)return l(r,e[0],e[1]);let t=Bc[n.kind],i=t?l(r,t[0],t[1]):re(n.kind);return n.detail?`${i} ${n.detail}`:i}function Vc(r,n){if(!cr(n)||!n.entity_id)return d`${Zl(r,n)}`;let e=dr(r,n.entity_id,n.entity_id);return n.kind==="duration"?d`${e} ${je(n.new)} ${l(r,"ui.cause_duration_for","for")} ${je(n.detail)}`:d`${e} ${je(n.old)} → ${je(n.new)}`}function cr(r){return r.kind==="entity"||r.kind==="duration"&&!!r.entity_id}function Xl(r,n){let e=r.entity_id?n?.states?.[r.entity_id]:void 0,t=i=>i===null?"?":nt(n,e,null,i);return{old:t(r.old),new:t(r.new)}}function Kc(r,n){if(!cr(r))return Zl(n,r);let e=r.entity_id?ut(n,r.entity_id):"?",t=Xl(r,n);return r.kind==="duration"?`${e}: ${t.new} ${l(n,"ui.cause_duration_for","for")} ${r.detail??"?"}`:`${e}: ${t.old} \u2192 ${t.new}`}function Gc(r,n){if(!cr(r)||!r.entity_id)return d`${Kc(r,n)}`;let e=Jl(n,r.entity_id),t=Xl(r,n);return r.kind==="duration"?d`${e}: ${t.new} ${l(n,"ui.cause_duration_for","for")} ${r.detail??"?"}`:d`${e}: ${t.old} → ${t.new}`}var Yc={acted:["ui.outcome_label_acted","applied"],no_op:["ui.outcome_label_no_op","blocked"],debounced:["ui.outcome_label_debounced","unchanged"],no_match:["ui.outcome_label_no_match","no match"],skipped_switch_off:["ui.outcome_label_skipped","skipped"],skipped_scope_disabled:["ui.outcome_label_skipped","skipped"],skipped_unavailable:["ui.outcome_label_skipped","skipped"]};function Qc(r,n){let e=Yc[n];return e?l(r,e[0],e[1]):n.replace(/_/g," ")}function ar(r,n,e,t,i,s){return n===1?l(r,e,i,{n:String(n)}):l(r,t,s,{n:String(n)})}function ed(r,n){let e=n.winner_name??l(r,"ui.winner_default","The matching scene");switch(n.outcome){case"acted":{let t=n.actions.filter(m=>!m.unexposed),i=n.actions.length-t.length;if(t.length===0&&i){let m=ar(r,i,"ui.count_action_one","ui.count_action_other","{n} action","{n} actions");return l(r,"ui.outcome_summary_acted_all_skipped","{winner} matched \u2014 {skipped_phrase} skipped (not exposed); nothing applied.",{winner:e,skipped_phrase:m})}let s=ar(r,t.length,"ui.count_action_one","ui.count_action_other","{n} action","{n} actions"),a=id(t),c=i?l(r,"ui.outcome_summary_skipped_tail"," ({skipped} skipped \u2014 not exposed)",{skipped:String(i)}):"",p=ar(r,a,"ui.count_entity_one","ui.count_entity_other","{n} entity","{n} entities");return a?l(r,"ui.outcome_summary_acted_entities","Applied {winner} \u2014 {acts} on {entities}.{tail}",{winner:e,acts:s,entities:p,tail:c}):l(r,"ui.outcome_summary_acted","Applied {winner} \u2014 {acts}.{tail}",{winner:e,acts:s,tail:c})}case"no_op":return l(r,"ui.outcome_summary_no_op","{winner} matched but has no actions \u2014 it blocks lower scenes from applying. Nothing changed.",{winner:e});case"debounced":return l(r,"ui.outcome_summary_debounced","{winner} matched, but it's already applied \u2014 nothing was re-sent.",{winner:e});case"no_match":return l(r,"ui.outcome_summary_no_match","No scene matched \u2014 nothing applied.");case"skipped_switch_off":return l(r,"ui.outcome_summary_skipped_switch_off","Skipped \u2014 the scope's pause switch is off.");case"skipped_scope_disabled":return l(r,"ui.outcome_summary_skipped_scope_disabled","Skipped \u2014 the scope is disabled.");case"skipped_unavailable":return l(r,"ui.outcome_summary_skipped_unavailable","Skipped \u2014 the triggering entity went unavailable; devices left as they are.");default:return""}}function td(r,n,e){return Vt(r,n,()=>e?.[r]?.name?.trim()||yn(r))}function Jc(r,n,e,t){let i=Object.entries(r.params??{}).filter(([,a])=>a!=null&&a!=="").map(([a,c])=>`${Ni(a,r.service,e)}: ${dt(n,c)}`).join(", "),s=td(r.service,t,e);return i?`${s} \xB7 ${i}`:s}function id(r){return r.reduce((n,e)=>n+(e.entity_ids?.length??0),0)}function Zc(r){return r==="skipped_switch_off"||r==="skipped_scope_disabled"||r==="skipped_unavailable"}function Ql(r,n,e){let t=n.detail??"";return n.detail_key?l(r,`trace_reason.${n.detail_key}`,t,n.detail_placeholders??{}):n.detail_segments?.length?Xc(r,n.detail_segments):jc(r,n.condition_key,t,e)}function Xc(r,n){let e=n.map(t=>{if(t.k){let i=t.p?.sector?{...t.p,sector:Kt(r,t.p.sector)}:t.p??{};return fo(r,`trace_detail.${t.k}`,t.t??"",i)}return t.e?dr(r,t.e,t.t??t.e):t.t??""});return d`${e}`}function eu(r,n,e){let t=r.index+1,i=l(n,"ui.trace_scene_prefix","Scene #");return r.disabled?d`<div class="scene disabled">${i}${t} ${r.name??"\u2014"}: ${l(n,"ui.trace_scene_disabled","disabled")}</div>`:r.evaluated?d`
    <div class="scene ${r.matched?"won":""}">${i}${t} ${r.name??"\u2014"}: ${r.matched?l(n,"ui.trace_scene_matched","\u2713 matched"):l(n,"ui.trace_scene_no_match","\u2717 no match")}</div>
    ${r.predicates.map(s=>d`
        <div class="pred ${s.passed?"pass":"fail"}" style="padding-left:1rem">
          ${s.passed?"\u2713":"\u2717"} ${ue(n,s.condition_key)}${s.detail?d` <span class="dim">[${!s.detail_key&&s.detail_segments?.length?Ql(n,s,e):Uc(n,s.condition_key,Ql(n,s,e),s.entity_ids)}]</span>`:I}
        </div>`)}
  `:d`<div class="scene skipped">${i}${t} ${r.name??"\u2014"}: ${l(n,"ui.trace_scene_not_reached","not reached")}</div>`}function ur(r,n,e,t,i,s={},a){let c=r.actions.filter(k=>!k.unexposed),p=c.map(k=>td(k.service,a,i)).join(", "),m=id(c),_=r.explanation!==null||r.actions.length>0||Zc(r.outcome),y=k=>{(k.key==="Enter"||k.key===" ")&&!k.repeat&&(k.preventDefault(),e())};return d`
    <div class="eval">
      <div
        class="outcome ${r.outcome}${_?" clickable":""}"
        role=${_?"button":I}
        tabindex=${_?"0":I}
        aria-expanded=${_?n:I}
        @click=${_?e:void 0}
        @keydown=${_?y:void 0}
      >
        <span class="label">${Qc(t,r.outcome)}</span>
        <span class="ts">${r.timestamp?new Date(r.timestamp).toLocaleTimeString():""}</span>
      </div>
      <div class="eval-body">
        <div class="cause-line">${l(t,"ui.trigger_prefix","Trigger: ")}${Gc(r.cause,t)}</div>
        ${r.winner_name?d`<div class="won">${l(t,"ui.trace_won_prefix","Won: ")}<span class="name">${r.winner_name}</span></div>`:I}
        ${c.length?d`<div class="action-summary">→ ${p}
              ${m?d`<span class="n">· ${ar(t,m,"ui.count_entity_one","ui.count_entity_other","{n} entity","{n} entities")}</span>`:I}</div>`:n?I:d`<div class="action-summary">${ed(t,r)}</div>`}
      </div>
      ${n?tu(r,t,i,s,a):I}
    </div>
  `}function tu(r,n,e,t,i){let s=ed(n,r),a=cr(r.cause);return d`
    <div class="why">
      ${a?d`<div class="raw-trigger">${l(n,"ui.trigger_prefix","Trigger: ")}${Vc(n,r.cause)}</div>`:I}
      ${s?d`<div class="outcome-summary">${s}</div>`:I}
      ${r.explanation?d`<div class="section">
            <div class="section-title">${l(n,"ui.section_scene_evaluation","Scene evaluation")}</div>
            <div class="scenes">${r.explanation.scenes.map(c=>eu(c,n,t))}</div>
          </div>`:I}
      ${r.actions.length?d`<div class="section">
            <div class="section-title">${l(n,"ui.section_actions_taken","Actions taken")}</div>
            ${r.actions.map(c=>d`<div class="action-block ${c.unexposed?"unexposed":""}">
                <div class="action-head">
                  ${Jc(c,n,e,i)}${c.unexposed?d`<span class="skipped-tag">${l(n,"ui.skipped_not_exposed"," \u2014 skipped (not exposed)")}</span>`:I}
                </div>
                ${(c.entity_ids??[]).map(p=>d`<div class="entity">${Jl(n,p)}</div>`)}
              </div>`)}
          </div>`:I}
    </div>
  `}var gt=class{constructor(n,e){this._onKeydown=n=>{this._host.open&&n.key==="Escape"&&this._close()};this._onBackdrop=()=>{this._host.open&&this._close()};this._host=n,this._close=e,n.addController(this)}hostConnected(){document.addEventListener("keydown",this._onKeydown),this._host.addEventListener("click",this._onBackdrop)}hostDisconnected(){document.removeEventListener("keydown",this._onKeydown),this._host.removeEventListener("click",this._onBackdrop)}};var ne=class extends L{constructor(){super();this.exposedActions=[];this.category="";this.categoryName=null;this.open=!1;this._records=[];this._schemas={};this._expanded=new Set;this._loading=!0;this._error="";this._hasNew=!1;new gt(this,()=>this._onClose())}disconnectedCallback(){super.disconnectedCallback(),this._stopPoll()}_startPoll(){this._poll||(this._poll=setInterval(()=>this._checkNew(),5e3))}_stopPoll(){this._poll&&(clearInterval(this._poll),this._poll=void 0)}_reloadTriggered(e){return this.open&&(e.has("open")||e.has("category")||e.has("scope"))}willUpdate(e){this._reloadTriggered(e)&&this._beginLoad()}updated(e){e.has("open")&&(this.open?this._startPoll():this._stopPoll()),this._reloadTriggered(e)&&this._fetch()}_mine(e){return e.filter(t=>t.scope_kind===this.scope.scope_kind&&t.scope_id===this.scope.scope_id&&t.category===this.category)}_beginLoad(){this._error="",this._loading=!0,this._hasNew=!1,this._expanded=new Set}async _fetch(){try{let e=await Kr(this.hass);if(!this.isConnected)return;this._records=this._mine(e),this._loading=!1,this._loadSchemas()}catch(e){this._error=z(this.hass,e),this._loading=!1}}_load(){return this._beginLoad(),this._fetch()}async _loadSchemas(){let e=[...new Set(this._records.flatMap(s=>s.actions.map(a=>a.service)))].filter(s=>!(s in this._schemas));if(e.length===0)return;let t=await Promise.all(e.map(async s=>{try{return[s,await st(this.hass,s)]}catch{return null}}));if(!this.isConnected)return;let i={...this._schemas};for(let s of t)s&&(i[s[0]]=s[1]);this._schemas=i}async _checkNew(){if(!(!this.open||!this.isConnected||document.visibilityState!=="visible"))try{let t=this._mine(await Kr(this.hass))[0]?.timestamp??null,i=this._records[0]?.timestamp??null;t&&(!i||t>i)&&(this._hasNew=!0)}catch{}}_toggle(e){let t=new Set(this._expanded);t.has(e)?t.delete(e):t.add(e),this._expanded=t}async _clear(){try{await da(this.hass),await this._load()}catch(e){this._error=z(this.hass,e)}}_onClose(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){if(!this.open)return I;let e=this.categoryName??this.category;return d`
      <div class="modal" role="dialog" aria-modal="true" @click=${t=>t.stopPropagation()}>
        <div class="header">
          <h3>${e}</h3>
          <button class="refresh ${this._hasNew?"has-new":""}" @click=${()=>this._load()}>
            ${this._hasNew?`\u25CF ${l(this.hass,"ui.new_traces_refresh","New traces \u2014 refresh")}`:l(this.hass,"ui.refresh","Refresh")}
          </button>
          <button class="clear" @click=${this._clear}>
            ${l(this.hass,"ui.clear_traces","Clear")}
          </button>
          <button class="close" @click=${this._onClose} aria-label=${l(this.hass,"ui.close","Close")}>✕</button>
        </div>
        <div class="body">
          ${this._error?d`<p class="error">${this._error}</p>`:this._loading?d`<p class="empty">${l(this.hass,"ui.loading","Loading\u2026")}</p>`:this._records.length===0?d`<p class="empty">${l(this.hass,"ui.no_traces_yet","No traces for this category yet.")}</p>`:d`<div class="list">${this._records.map((t,i)=>{let s=`${t.event_id??i}|${t.timestamp??""}`;return ur(t,this._expanded.has(s),()=>this._toggle(s),this.hass,this._schemas,this.periods?.custom??{},this.exposedActions)})}</div>`}
        </div>
      </div>
    `}};ne.styles=[lr,C`
      :host {
        display: none;
        position: fixed; inset: 0;
        align-items: center; justify-content: center;
        background: rgba(0,0,0,0.45); z-index: 1000;
      }
      :host([open]) {
        display: flex;
      }
      .modal {
        background: var(--card-background-color, #fff);
        border-radius: 8px; padding: 1.5rem;
        max-width: 640px; width: 90%; max-height: 80vh;
        display: flex; flex-direction: column; gap: 1rem;
        overflow: hidden;
      }
      .header {
        display: flex; align-items: center; gap: 0.5rem;
      }
      .header h3 { margin: 0; flex: 1; }
      .refresh, .clear {
        padding: 0.25rem 0.75rem; cursor: pointer;
        border: 1px solid var(--divider-color, #ccc);
        border-radius: 4px; background: none; color: inherit;
        font-size: 0.85rem;
      }
      .refresh.has-new {
        border-color: var(--primary-color, #03a9f4);
        color: var(--primary-color, #03a9f4);
        font-weight: 600;
      }
      .close {
        padding: 0.25rem 0.5rem; cursor: pointer;
        border: none; background: none; font-size: 1.2rem;
        color: var(--secondary-text-color, #888);
        line-height: 1;
      }
      .body { overflow-y: auto; flex: 1; }
      .list { display: flex; flex-direction: column; gap: 0.5rem; }
      .empty { color: var(--secondary-text-color, #888); font-size: 0.9rem; margin: 0; }
      .error { color: var(--error-color, #c00); font-size: 0.9rem; margin: 0; }
    `],h([f({attribute:!1})],ne.prototype,"hass",2),h([f({attribute:!1})],ne.prototype,"periods",2),h([f({attribute:!1})],ne.prototype,"exposedActions",2),h([f({attribute:!1})],ne.prototype,"scope",2),h([f()],ne.prototype,"category",2),h([f()],ne.prototype,"categoryName",2),h([f({type:Boolean,reflect:!0})],ne.prototype,"open",2),h([x()],ne.prototype,"_records",2),h([x()],ne.prototype,"_schemas",2),h([x()],ne.prototype,"_expanded",2),h([x()],ne.prototype,"_loading",2),h([x()],ne.prototype,"_error",2),h([x()],ne.prototype,"_hasNew",2),ne=h([P("ambience-traces-modal")],ne);var iu={time:"mdi:clock-outline",sun:"mdi:weather-sunny",domain:"mdi:account-multiple-plus"},pe=class extends L{constructor(){super(...arguments);this.categoryName="";this.scenes=[];this.open=!1;this._triggers=[];this._opaque=!1;this._loading=!1;this._error="";this._loadSeq=0}willUpdate(e){super.willUpdate?.(e);let t=e.has("open")||e.has("scope")||e.has("category");this.open&&(t||e.has("scenes"))&&(t&&(this._triggers=[],this._opaque=!1),this._load())}get _scopeId(){return this.scope.kind==="house"?null:this.scope.id}async _load(){let e=++this._loadSeq;this._loading=!0,this._error="";try{let t=await Bo(this.hass,this.scope.kind,this._scopeId,this.category);if(e!==this._loadSeq)return;this._triggers=t.triggers,this._opaque=t.opaque}catch(t){if(e!==this._loadSeq)return;this._error=z(this.hass,t)}finally{e===this._loadSeq&&(this._loading=!1)}}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_openMoreInfo(e){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0}))}_entityName(e){return Pt(this.hass,e)}get _sortedTriggers(){let e=s=>this._entityName(s.entity_id).toLowerCase(),t=this._triggers.filter(s=>s.kind==="entity").sort((s,a)=>e(s).localeCompare(e(a))),i=this._triggers.filter(s=>s.kind!=="entity");return[...t,...i]}_sunPart(e){let t=we(this.hass,e.anchor);if(e.offset===0)return t;let i=l(this.hass,"ui.unit_min","min");return`${t} ${e.offset>0?"+":""}${e.offset} ${i}`}_rowContent(e){switch(e.kind){case"entity":return{title:this._entityName(e.entity_id),detail:e.entity_id};case"time":{let t=e.clocks.map(i=>`${String(i.hour).padStart(2,"0")}:${String(i.minute).padStart(2,"0")}`);return e.date_rollover&&t.push(l(this.hass,"ui.auto_trigger_date_rollover","Local midnight (date rollover)")),e.has_time&&t.push(l(this.hass,"ui.auto_trigger_periodic","periodic re-check")),{title:l(this.hass,"ui.auto_trigger_group_time","Time"),detail:t.join(", ")}}case"sun":return{title:l(this.hass,"ui.auto_trigger_group_sun","Sun"),detail:e.suns.map(t=>this._sunPart(t)).join(", ")};case"domain":return{title:l(this.hass,"ui.auto_trigger_group_domain","People list"),detail:l(this.hass,"ui.auto_trigger_domain_membership","{domains} added or removed",{domains:e.domains.join(", ")})}}}_renderRowIcon(e){return e.kind==="entity"?Oi(this.hass,e.entity_id):d`<ha-icon
      class="row-icon"
      icon=${iu[e.kind]??Rs}
    ></ha-icon>`}_moreInfoEntity(e){return e.kind==="entity"?e.entity_id:e.kind==="sun"&&this.hass?.states?.["sun.sun"]?"sun.sun":null}_renderRow(e){let{title:t,detail:i}=this._rowContent(e),s=this._moreInfoEntity(e);return d`
      <li
        data-test=${`trigger-ro-${e.key}`}
        class=${s?"clickable":""}
        role=${s?"button":I}
        tabindex=${s?"0":I}
        @click=${s?()=>this._openMoreInfo(s):I}
        @keydown=${s?a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),this._openMoreInfo(s))}:I}
      >
        ${this._renderRowIcon(e)}
        <div class="row-text">
          <div class="row-title">${t}</div>
          ${i?d`<div class="row-detail">${i}</div>`:""}
        </div>
      </li>
    `}render(){if(!this.open)return I;let e=l(this.hass,"ui.auto_triggers_section","Auto-triggers");return d`
      <div class="modal" role="dialog" aria-modal="true">
        <div class="header">
          <h3>${e}${this.categoryName?` \u2014 ${this.categoryName}`:""}</h3>
          <button class="close" @click=${this._close} aria-label=${l(this.hass,"ui.close","Close")}>✕</button>
        </div>
        <div class="body">${this._renderBody()}</div>
      </div>
    `}_renderBody(){return this._error?d`<div class="error">${this._error}</div>`:this._loading&&this._triggers.length===0?d`<div class="empty">${l(this.hass,"ui.loading","Loading\u2026")}</div>`:d`
      ${this._opaque?d`<div class="note">
            ${l(this.hass,"ui.auto_triggers_opaque_note","A script scene is opaque \u2014 some watches may be missing. Declare them in the scene's Triggers field.")}
          </div>`:""}
      ${this._triggers.length===0?d`<div class="empty">
            ${l(this.hass,"ui.auto_triggers_none","No automatic triggers.")}
          </div>`:d`<ul>
            ${this._sortedTriggers.map(e=>this._renderRow(e))}
          </ul>`}
    `}};pe.styles=C`
    :host {
      display: none;
      position: fixed;
      inset: 0;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.45);
      z-index: 1000;
    }
    :host([open]) {
      display: flex;
    }
    .modal {
      background: var(--card-background-color, #fff);
      border-radius: 8px;
      padding: 1.5rem;
      max-width: 640px;
      width: 90%;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      overflow: hidden;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .header h3 {
      margin: 0;
      flex: 1;
    }
    .close {
      padding: 0.25rem 0.5rem;
      cursor: pointer;
      border: none;
      background: none;
      font-size: 1.2rem;
      color: var(--secondary-text-color, #888);
      line-height: 1;
    }
    .body {
      overflow-y: auto;
      flex: 1;
    }
    ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.6rem 0.25rem;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    li:last-child {
      border-bottom: 0;
    }
    li.clickable {
      cursor: pointer;
    }
    li.clickable:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }
    .row-icon {
      flex: 0 0 auto;
      color: var(--secondary-text-color, #888);
      --mdc-icon-size: 22px;
    }
    .row-text {
      flex: 1;
      min-width: 0;
    }
    .row-title {
      color: var(--primary-text-color, #212121);
    }
    .row-detail {
      color: var(--secondary-text-color, #888);
      font-size: 0.8em;
      margin-top: 0.1rem;
      word-break: break-word;
    }
    .empty,
    .note,
    .error {
      color: var(--secondary-text-color, #888);
      font-size: 0.85em;
      padding: 0.25rem 0;
    }
    .error {
      color: var(--error-color, #d32f2f);
    }
    .note {
      font-style: italic;
    }
  `,h([f({attribute:!1})],pe.prototype,"hass",2),h([f({attribute:!1})],pe.prototype,"scope",2),h([f()],pe.prototype,"category",2),h([f()],pe.prototype,"categoryName",2),h([f({attribute:!1})],pe.prototype,"scenes",2),h([f({type:Boolean,reflect:!0})],pe.prototype,"open",2),h([x()],pe.prototype,"_triggers",2),h([x()],pe.prototype,"_opaque",2),h([x()],pe.prototype,"_loading",2),h([x()],pe.prototype,"_error",2),pe=h([P("ambience-auto-triggers-modal")],pe);function nd(r,n){return n==="not_home"?l(r,"ui.away","Away"):n==="home"?l(r,"ui.home","Home"):re(n)}function rd(r){return{state:r.live_state??"",attributes:Object.fromEntries(r.attributes.map(n=>[n.name,n.live_value==null?"":String(n.live_value)])),for:{h:0,m:0,s:0}}}function pr(r){return String(r).padStart(2,"0")}function hr(r){return`${r.getFullYear()}-${pr(r.getMonth()+1)}-${pr(r.getDate())}`}function Bi(r){return`${pr(r.getHours())}:${pr(r.getMinutes())}`}var B=class extends L{constructor(){super();this.exposedActions=[];this.category="";this.categoryName=null;this.open=!1;this._knobs=[];this._hasTime=!1;this._loading=!0;this._error="";this._values={};this._verdicts={};this._date="";this._time="";this._whenMode="time";this._anchor="sunset";this._offset=0;this._anchors=null;this._anchorsDate="";this._anchorsError="";this._results=[];this._appliedIndex=null;this._expanded=new Set;this._running=!1;this._runToken=0;new gt(this,()=>this._onClose())}_reloadTriggered(e){return this.open&&(e.has("open")||e.has("category")||e.has("scope"))}willUpdate(e){this._reloadTriggered(e)&&this._beginLoad()}updated(e){this._reloadTriggered(e)&&this._fetch()}_vkey(e){return`${e.condition}:${e.key}`}_beginLoad(){this._error="",this._loading=!0,this._resetResults();let e=new Date;this._date=hr(e),this._time=Bi(e),this._whenMode="time",this._anchor="sunset",this._offset=0,this._anchors=null,this._anchorsDate="",this._anchorsError=""}async _fetch(){try{let e=await ba(this.hass,this.scope,this.category);if(!this.isConnected)return;this._knobs=e.knobs,this._hasTime=e.has_time;let t={},i={};for(let s of e.knobs)s.kind==="entity"?t[s.entity_id]=rd(s):i[this._vkey(s)]=s.live_value;this._values=t,this._verdicts=i,this._loading=!1}catch(e){this._error=z(this.hass,e),this._loading=!1}}_setState(e,t){this._values={...this._values,[e]:{...this._values[e],state:t}}}_setAttr(e,t,i){let s=this._values[e];this._values={...this._values,[e]:{...s,attributes:{...s.attributes,[t]:i}}}}_setFor(e,t,i){let s=this._values[e],a=Number.isFinite(i)&&i>0?Math.trunc(i):0;this._values={...this._values,[e]:{...s,for:{...s.for,[t]:a}}}}_setVerdict(e,t){this._verdicts={...this._verdicts,[e]:t}}_resetWhen(){let e=new Date;this._date=hr(e),this._time=Bi(e),this._whenMode="time"}_setWhenMode(e){e!==this._whenMode&&(this._whenMode=e,e==="sun"&&this._fetchAnchors(this._date))}_setDate(e){this._date=e,this._whenMode==="sun"&&this._fetchAnchors(e)}_onOffsetInput(e){let t=Is(e);t!==null&&(this._offset=t)}async _fetchAnchors(e){if(e&&!(this._anchorsDate===e&&this._anchors)){this._anchorsError="";try{let t=await wa(this.hass,e);if(!this.isConnected||this._date!==e)return;this._anchors=t,this._anchorsDate=e}catch(t){if(!this.isConnected||this._date!==e)return;this._anchors=null,this._anchorsError=z(this.hass,t)}}}_resolvedInstant(){if(this._anchorsDate!==this._date)return null;let e=this._anchors?.[this._anchor];return e?new Date(e).getTime()+this._offset*6e4:null}_renderSunReadout(){if(this._anchorsError)return d`<span class="hint err">${this._anchorsError}</span>`;if(!this._anchors||this._anchorsDate!==this._date)return I;if(this._anchors[this._anchor]===null)return d`<span class="hint">${l(this.hass,"ui.simulate_sun_undefined","no {anchor} on this date",{anchor:we(this.hass,this._anchor)})}</span>`;let e=this._resolvedInstant();if(e===null||Number.isNaN(new Date(e).getTime()))return I;let t=this._anchors[this._anchor],i=new Date(e),s=hr(i)===this._date?Bi(i):`${hr(i)} ${Bi(i)}`,a=Ns(this._offset,this.hass);return d`<span class="hint">${we(this.hass,this._anchor)} ${Bi(new Date(t))}${a?d` ${a}`:""} ${l(this.hass,"ui.simulate_sun_resolved","\u2192 {time}",{time:s})}</span>`}_resetEntity(e){this._values={...this._values,[e.entity_id]:rd(e)}}_resetVerdict(e){this._verdicts={...this._verdicts,[this._vkey(e)]:e.live_value}}_buildOverrides(){let e={};for(let t of this._knobs){if(t.kind!=="entity")continue;let i=this._values[t.entity_id];if(!i)continue;let s={};for(let c of t.attributes){let p=i.attributes[c.name];if(!(p===void 0||p===""))if(c.control==="number"){let m=Number(p);Number.isNaN(m)||(s[c.name]=m)}else s[c.name]=p}let a={attributes:s};i.state!==""&&(a.state=i.state),(i.for.h||i.for.m||i.for.s)&&(a.for=i.for),(a.state!==void 0||a.for!==void 0||Object.keys(s).length>0)&&(e[t.entity_id]=a)}return e}_buildVerdicts(){let e={};for(let t of this._knobs)t.kind==="verdict"&&(e[t.condition]||(e[t.condition]={}),e[t.condition][t.key]=this._verdicts[this._vkey(t)]??t.live_value);return e}_resolveNow(){if(this._whenMode==="sun"){let t=this._resolvedInstant();return t===null||Number.isNaN(new Date(t).getTime())?null:new Date(t).toISOString()}let e=new Date(`${this._date}T${this._time}`);return!this._date||!this._time||Number.isNaN(e.getTime())?null:e.toISOString()}async _run(){if(this._running)return;this._error="";let e=this._resolveNow();if(e===null){this._error=this._whenMode==="sun"?l(this.hass,"ui.simulate_sun_unresolved","This sun time can't be resolved for the selected date."):l(this.hass,"ui.invalid_datetime","Enter a valid date and time.");return}this._running=!0;let t=this._runToken;try{let i=await xa(this.hass,this.scope,this.category,e,this._buildOverrides(),this._buildVerdicts(),this._appliedIndex);if(t!==this._runToken)return;this._results=[...this._results,i.result],this._appliedIndex=i.applied_index}catch(i){if(t!==this._runToken)return;this._error=z(this.hass,i)}finally{t===this._runToken&&(this._running=!1)}}_clearHistory(){this._resetResults()}_resetResults(){this._results=[],this._appliedIndex=null,this._expanded=new Set,this._runToken++,this._running=!1}_toggle(e){let t=new Set(this._expanded);t.has(e)?t.delete(e):t.add(e),this._expanded=t}_onClose(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){return this.open?d`
      <div class="modal" role="dialog" aria-modal="true" @click=${e=>e.stopPropagation()}>
        <div class="header">
          <h3>${l(this.hass,"ui.simulate_title","Simulate")} · ${this.categoryName??this.category}</h3>
          ${this._results.length?d`<button class="clear" @click=${()=>this._clearHistory()}>${l(this.hass,"ui.clear_traces","Clear")}</button>`:I}
          <button class="close" @click=${this._onClose} aria-label=${l(this.hass,"ui.close","Close")}>✕</button>
        </div>
        <div class="body">
          ${this._error?d`<p class="error">${this._error}</p>`:I}
          ${this._loading?d`<p>${l(this.hass,"ui.loading","Loading\u2026")}</p>`:d`
            ${this._hasTime?d`
              <p class="sec-title">${l(this.hass,"ui.when_heading","When")}</p>
              <div class="when">
                <input type="date" .value=${this._date}
                  @change=${e=>this._setDate(e.target.value)} />
                <select class="whenmode" .value=${this._whenMode}
                  @change=${e=>this._setWhenMode(e.target.value)}>
                  <option value="time" ?selected=${this._whenMode==="time"}>${l(this.hass,"ui.endpoint_time","Time")}</option>
                  <option value="sun" ?selected=${this._whenMode==="sun"}>${l(this.hass,"ui.endpoint_sun","Sun")}</option>
                </select>
                ${this._whenMode==="time"?d`<input type="time" .value=${this._time}
                        @change=${e=>this._time=e.target.value} />`:d`
                      <select class="anchor"
                        @change=${e=>this._anchor=e.target.value}>
                        ${Ds.map(e=>d`<option value=${e} ?selected=${e===this._anchor}>${we(this.hass,e)}</option>`)}
                      </select>
                      <input class="num" type="number" step="1"
                        placeholder=${l(this.hass,"ui.offset_placeholder","Offset")}
                        .value=${this._offset===0?"":String(this._offset)}
                        @input=${e=>this._onOffsetInput(e.target.value)} />`}
                <button class="reset" title=${l(this.hass,"ui.reset_to_now","Reset to now")} aria-label=${l(this.hass,"ui.reset_to_now","Reset to now")}
                  @click=${()=>this._resetWhen()}>↺</button>
                ${this._whenMode==="sun"?this._renderSunReadout():d`<span class="hint">${l(this.hass,"ui.simulate_when_hint","drives sun, time-of-day, weekday & workday")}</span>`}
              </div>`:I}
            ${this._knobs.length?d`
              <p class="sec-title">${l(this.hass,"ui.simulate_inputs_heading","Inputs this category depends on")}</p>
              ${this._knobs.map(e=>e.kind==="entity"?this._renderEntity(e):this._renderVerdict(e))}`:I}
            <div class="run-row"><button class="runbtn" ?disabled=${this._running} @click=${()=>{this._run()}}>${l(this.hass,"ui.simulate_button","Simulate")} ▸</button></div>
            ${this._results.length?d`<div class="results">${this._results.map((e,t)=>({u:e,key:`sim-${t}`})).reverse().map(({u:e,key:t})=>d`<div class="result">${ur(e,this._expanded.has(t),()=>this._toggle(t),this.hass,void 0,this.periods?.custom??{},this.exposedActions)}</div>`)}</div>`:I}
          `}
        </div>
      </div>`:I}_entityName(e){return Pt(this.hass,e)}_renderEntity(e){let t=this._values[e.entity_id],i=e.attributes.length>0,s=this._entityName(e.entity_id);return d`
      <div class="row ${i?"has-attrs":""}">
        ${Oi(this.hass,e.entity_id)}
        <div class="row-text">
          <div class="row-title">${s}</div>
          <div class="row-detail">${e.entity_id}</div>
        </div>
        <div class="row-ctrl">
          ${this._renderControl(e,t?.state??"")}
          ${this._renderFor(e,t?.for??{h:0,m:0,s:0},s)}
          <button class="reset" data-reset=${e.entity_id} title=${l(this.hass,"ui.reset_to_live","Reset to live")}
            @click=${()=>this._resetEntity(e)}>↺</button>
        </div>
      </div>
      ${e.attributes.map((a,c)=>d`
        <div class="row attr ${c===e.attributes.length-1?"last-attr":""}">
          <div class="row-text"><div class="row-title">${nd(this.hass,a.name)}</div></div>
          <div class="row-ctrl">
            ${this._renderAttrControl(e,a,t?.attributes[a.name]??"")}
            <button class="reset" title=${l(this.hass,"ui.reset_to_live","Reset to live")}
              @click=${()=>this._resetEntity(e)}>↺</button>
          </div>
        </div>`)}
    `}_renderAttrControl(e,t,i){let s=a=>this._setAttr(e.entity_id,t.name,a.target.value);if(t.control==="select"){let a=ht(this.hass)[e.entity_id];return d`<select data-attr=${`${e.entity_id}:${t.name}`} .value=${i} @change=${s}>
        ${(t.options??[i]).map(c=>d`<option value=${c} ?selected=${c===i}>${nt(this.hass,a,t.name,c)}</option>`)}
      </select>`}return d`<input class=${t.control==="number"?"num":""}
      type=${t.control==="number"?"number":"text"}
      data-attr=${`${e.entity_id}:${t.name}`}
      .value=${i}
      @input=${s} />`}_renderControl(e,t){if(e.control==="select")return d`<select data-entity=${e.entity_id} .value=${t}
        @change=${s=>this._setState(e.entity_id,s.target.value)}>
        ${(e.options??[t]).map(s=>d`<option value=${s} ?selected=${s===t}>${nd(this.hass,s)}</option>`)}
      </select>`;let i=e.control==="number"?"number":"text";return d`<input class=${e.control==="number"?"num":""} type=${i} data-entity=${e.entity_id}
      .value=${t}
      @input=${s=>this._setState(e.entity_id,s.target.value)} />`}_renderFor(e,t,i){let s={h:"hours",m:"minutes",s:"seconds"},a=c=>d`<input class="for-num" type="number" min="0"
      aria-label=${`${i} \u2014 held for, ${s[c]}`}
      data-for=${`${e.entity_id}:${c}`} .value=${String(t[c])}
      @change=${p=>this._setFor(e.entity_id,c,Number(p.target.value))} />`;return d`<span class="for-ctrl" title=${l(this.hass,"ui.duration_held_hint","How long it has held this state (h:m:s)")}>
      <span class="for-label">${l(this.hass,"ui.for_label","For")}</span>${a("h")}<span>:</span>${a("m")}<span>:</span>${a("s")}
    </span>`}_renderVerdict(e){let t=this._vkey(e),i=this._verdicts[t]??e.live_value,s=e.entity_id?this._entityName(e.entity_id):e.label,a=e.entity_id?Oi(this.hass,e.entity_id):d`<ha-icon class="row-icon" icon="mdi:code-braces"></ha-icon>`;return d`
      <div class="row">
        ${a}
        <div class="row-text">
          <div class="row-title">${s}</div>
          ${e.entity_id?d`<div class="row-detail">${e.entity_id}</div>`:I}
        </div>
        <div class="row-ctrl">
          <select data-verdict=${t} .value=${String(i)}
            @change=${c=>this._setVerdict(t,c.target.value==="true")}>
            <option value="true" ?selected=${i}>${l(this.hass,"ui.true_label","True")}</option>
            <option value="false" ?selected=${!i}>${l(this.hass,"ui.false_label","False")}</option>
          </select>
          <button class="reset" title=${l(this.hass,"ui.reset_to_live","Reset to live")} @click=${()=>this._resetVerdict(e)}>↺</button>
        </div>
      </div>`}};B.styles=[lr,Nl,C`
      :host { display: none; position: fixed; inset: 0; align-items: center;
        justify-content: center; background: rgba(0,0,0,0.45); z-index: 1000; }
      :host([open]) { display: flex; }
      .modal { background: var(--card-background-color, #fff); border-radius: 8px;
        padding: 1.5rem; max-width: 680px; width: 90%; max-height: 80vh;
        display: flex; flex-direction: column; gap: 0.5rem; overflow: hidden; }
      .header { display: flex; align-items: center; gap: 0.5rem; }
      .header h3 { margin: 0; flex: 1; }
      .close { padding: 0.25rem 0.5rem; cursor: pointer; border: none; background: none;
        font-size: 1.2rem; color: var(--secondary-text-color, #888); line-height: 1; }
      .body { overflow-y: auto; flex: 1; }
      .sec-title { font-size: 0.95rem; font-weight: 700; text-transform: uppercase;
        letter-spacing: 0.05em; color: var(--primary-text-color, #fff); margin: 0.9rem 0 0.4rem; }
      .when { display: flex; align-items: center; gap: 0.6rem; padding: 0.2rem 0 0.4rem; }
      .when .hint { color: var(--secondary-text-color, #999); font-size: 0.8em; }
      .when .hint.err { color: var(--error-color, #c00); }
      .when input.num { width: 5rem; text-align: right; }
      /* Native date/time inputs render a touch taller than <select>/text controls
         (their picker chrome), so the centred row grew when toggling Time↔Sun.
         Pin every When control to one border-box height so the row height is the
         same in both modes. */
      .when input, .when select { box-sizing: border-box; height: 30px; }
      /* Top-align so the icon and control line up with the entity name (first
         line), not floating between the name and the entity_id subtitle. */
      .row { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.55rem 0;
        border-bottom: 1px solid var(--divider-color, #e0e0e0); }
      .row-icon { margin-top: 1px; }
      .row-ctrl { margin-top: -2px; }
      .row.attr { border-bottom: 0; padding-top: 0.1rem; }
      /* the weather row + its attrs read as one unit (no inner dividers), with
         the divider restored after the last attribute to separate the category */
      .row.attr.last-attr { border-bottom: 1px solid var(--divider-color, #e0e0e0); }
      .row.has-attrs { border-bottom: 0; }
      .row-ctrl { display: flex; align-items: center; gap: 0.4rem; flex: 0 0 auto; }
      .reset { color: var(--secondary-text-color, #bbb); cursor: pointer; background: none;
        border: none; font-size: 1rem; line-height: 1; padding: 0 0.2rem; }
      select, input { background: var(--card-background-color, #fff); color: inherit;
        border: 1px solid var(--divider-color, #bbb); border-radius: 4px; padding: 4px 7px; font: inherit; }
      input.num { width: 96px; text-align: right; }
      .for-ctrl { display: inline-flex; align-items: center; gap: 0.15rem;
        color: var(--secondary-text-color, #888); font-size: 0.9em; }
      .for-label { margin-right: 0.15rem; }
      input.for-num { width: 2.6rem; text-align: right; padding: 4px 5px; }
      .attr .row-text { padding-left: 34px; color: var(--secondary-text-color, #777); }
      .runbtn { padding: 0.45rem 1.1rem; background: var(--primary-color, #03a9f4); color: #fff;
        border: none; border-radius: 6px; font-weight: 600; cursor: pointer; }
      .runbtn[disabled] { opacity: 0.6; cursor: default; }
      .run-row { display: flex; justify-content: flex-end; margin-top: 0.6rem; }
      .error { color: var(--error-color, #c00); font-size: 0.9rem; }
      .result { margin-top: 1rem; }
      .results { display: flex; flex-direction: column; gap: 0.75rem; }
      .clear { padding: 0.25rem 0.75rem; cursor: pointer;
        border: 1px solid var(--divider-color, #ccc); border-radius: 4px;
        background: none; color: inherit; font-size: 0.85rem; }
      /* Narrow screens (HA mobile app): the state/For controls otherwise crush
         the entity name into a one-character-wide column. Let the row wrap and
         drop the controls onto their own full-width line, indented under the
         name (past the icon) so each input keeps its natural size. Uses a px
         breakpoint (not rem) so HA's 14px root doesn't shift where it fires. */
      @media (max-width: 600px) {
        .when { flex-wrap: wrap; }
        .row { flex-wrap: wrap; }
        /* border-box so the 34px indent lives INSIDE the 100% basis — with the
           default content-box the row would be 100%+34px and overflow the body
           horizontally (a phantom scrollbar the width of the icon column). */
        .row-ctrl { flex: 1 0 100%; box-sizing: border-box; flex-wrap: wrap;
          padding-left: 34px; margin-top: 0.35rem; }
      }
    `],h([f({attribute:!1})],B.prototype,"hass",2),h([f({attribute:!1})],B.prototype,"periods",2),h([f({attribute:!1})],B.prototype,"exposedActions",2),h([f({attribute:!1})],B.prototype,"scope",2),h([f()],B.prototype,"category",2),h([f()],B.prototype,"categoryName",2),h([f({type:Boolean,reflect:!0})],B.prototype,"open",2),h([x()],B.prototype,"_knobs",2),h([x()],B.prototype,"_hasTime",2),h([x()],B.prototype,"_loading",2),h([x()],B.prototype,"_error",2),h([x()],B.prototype,"_values",2),h([x()],B.prototype,"_verdicts",2),h([x()],B.prototype,"_date",2),h([x()],B.prototype,"_time",2),h([x()],B.prototype,"_whenMode",2),h([x()],B.prototype,"_anchor",2),h([x()],B.prototype,"_offset",2),h([x()],B.prototype,"_anchors",2),h([x()],B.prototype,"_anchorsDate",2),h([x()],B.prototype,"_anchorsError",2),h([x()],B.prototype,"_results",2),h([x()],B.prototype,"_appliedIndex",2),h([x()],B.prototype,"_expanded",2),h([x()],B.prototype,"_running",2),B=h([P("ambience-simulator-modal")],B);function nu(r){let n=Math.floor(r/3600),e=Math.floor(r%3600/60),t=r%60,i=s=>String(s).padStart(2,"0");return n>0?`${n}:${i(e)}:${i(t)}`:`${e}:${i(t)}`}var Us=1024;function ru(r,n,e){if(r!==void 0&&n!==void 0)return Math.floor((r+n)/2);let t=e.map(i=>i.priority??0);return r===void 0&&n===void 0?Us:r===void 0?Math.max(...t)+Us:Math.min(...t)-Us}var me=class extends L{constructor(){super(...arguments);this._store=new G(this);this._onKeyDown=e=>{if(this._editing!==null||this._viewingTraces!==null||this._viewingSimulator!==null||this._autoTriggers!==null)return;let i=(typeof e.composedPath=="function"?e.composedPath():[])[0]??e.target,s=i?.tagName?.toLowerCase();s==="input"||s==="textarea"||i?.isContentEditable||e.key.toLowerCase()!=="z"||!(e.ctrlKey||e.metaKey)||(e.preventDefault(),e.shiftKey?this._store.canRedo&&this._store.redo():this._store.canUndo&&this._store.undo())};this._expanded=new Set(Ao());this._collapsedCategories=new Set(To());this._conditionsHintDismissed=!1;this._editing=null;this._sceneEditorError="";this._savingScene=!1;this._viewingTraces=null;this._viewingSimulator=null;this._autoTriggers=null;this._autoTriggerScenesMemo=null;this.filterCategory="";this._scopeIsEditing=e=>this._editing!==null&&q(this._editing.scope)===q(e)}async connectedCallback(){super.connectedCallback(),window.addEventListener("keydown",this._onKeyDown),await this._store.loadStatic(),this._conditionsHintDismissed=Io(this._store.installId),await Promise.all([this._store.refreshAreas(),this._store.refreshFloors(),this._store.refreshHouse(),this._store.refreshSwitches()]),await this._store.subscribe(e=>this._onScopeRemoved(e),this._scopeIsEditing)}disconnectedCallback(){window.removeEventListener("keydown",this._onKeyDown),super.disconnectedCallback()}_onScopeRemoved(e){let t=q(e),i=new Set(this._expanded);i.delete(t),this._setExpanded(i);let s=Ge(e,"");this._setCollapsedCategories(new Set([...this._collapsedCategories].filter(a=>!a.startsWith(s)))),this._store.forgetScope(e),this._editing&&q(this._editing.scope)===t&&(this._editing=null)}willUpdate(e){if(e.has("filterCategory")&&e.get("filterCategory")!==void 0&&this._onFilterCategoryChanged(),e.has("_editing")){let t=e.get("_editing");t!=null&&(this._editing===null||q(this._editing.scope)!==q(t.scope))&&this._store.editorClosed(t.scope)}}_onFilterCategoryChanged(){let e=this.filterCategory;if(e==="")return;let t=new Set(this._expanded),i=new Set(this._collapsedCategories),s=!1,a=!1;for(let c of this._orderedScopeRows()){let p=q(c.scope);this._matchingSceneCount(c.cfg)===0&&t.delete(p)&&(s=!0),i.delete(Ge(c.scope,e))&&(a=!0)}s&&this._setExpanded(t),a&&this._setCollapsedCategories(i)}_setExpanded(e){this._expanded=e,Lo([...e])}_toggleExpand(e){let t=q(e),i=new Set(this._expanded);i.has(t)?i.delete(t):i.add(t),this._setExpanded(i)}_setCollapsedCategories(e){this._collapsedCategories=e,Po([...e])}_toggleCategoryCollapse(e,t){let i=Ge(e,t.detail.categoryId),s=new Set(this._collapsedCategories);s.has(i)?s.delete(i):s.add(i),this._setCollapsedCategories(s)}_collapsedCategoriesFor(e){return this._store.categories.map(t=>t.id).filter(t=>this._collapsedCategories.has(Ge(e,t)))}_addScene(e,t){let i=this._store.getConfig(e);i&&(this._sceneEditorError="",this._editing={scope:e,index:i.scenes.length,isNew:!0,category:t})}_editScene(e,t){this._sceneEditorError="",this._editing={scope:e,index:t.detail.index,isNew:!1}}_duplicateScene(e,t){let i=this._store.getConfig(e);if(!i)return;let s=i.scenes[t.detail.index];if(!s)return;let a=Ai(JSON.parse(JSON.stringify(s)));this._sceneEditorError="",this._editing={scope:e,index:i.scenes.length,isNew:!0,seed:a}}_deleteScene(e,t){let i=this._store.getConfig(e);if(!i)return;let s=i.scenes.filter((a,c)=>c!==t.detail.index);this._store.mutate(e,{...i,scenes:s},{action:"delete",scene_name:i.scenes[t.detail.index]?.name??null})}_reorderScenes(e,t){let i=this._store.getConfig(e);if(!i)return;let{from:s,to:a}=t.detail,c=i.scenes[s];if(!c||i.scenes[a]?.category!==c.category)return;let p=[...i.scenes];p.splice(s,1),p.splice(a,0,c);let m=O=>p[O]&&p[O].category===c.category,_=a-1;for(;_>=0&&!m(_);)_--;let y=a+1;for(;y<p.length&&!m(y);)y++;let k=_>=0?p[_].priority:void 0,E=y<p.length?p[y].priority:void 0,H=ru(k,E,i.scenes.filter(O=>O.category===c.category));p[a]={...c,priority:H,pinned:!0},this._store.mutate(e,{...i,scenes:p},{action:"reorder",scene_name:c.name??null})}_unpinScene(e,t){let i=this._store.getConfig(e);if(!i)return;let s=i.scenes.map((a,c)=>c===t.detail.index?{...a,pinned:!1}:a);this._store.mutate(e,{...i,scenes:s},{action:"unpin",scene_name:i.scenes[t.detail.index]?.name??null})}_toggleSceneEnabled(e,t){let i=this._store.getConfig(e);if(!i)return;let s=i.scenes.map((a,c)=>{if(c!==t.detail.index)return a;if(t.detail.enabled){let p={...a};return delete p.enabled,p}return{...a,enabled:!1}});this._store.mutate(e,{...i,scenes:s},{action:"toggle",scene_name:i.scenes[t.detail.index]?.name??null})}async _saveScene(e){if(this._savingScene)return;let t=this._editing;if(!t)return;let{scene:i,scope:s}=e.detail;this._savingScene=!0,this._sceneEditorError="";try{if(q(s)===q(t.scope)){let m=this._store.getConfig(s);if(!m)return;let _=[...m.scenes];t.isNew?_.push(i):_[t.index]=i,await this._store.mutate(s,{...m,scenes:_},{action:t.isNew?"add":"edit",scene_name:i.name??null})?this._editing=null:this._sceneEditorError=this._takeError();return}let a=Ai(i),c=this._store.getConfig(s);if(!c)return;if(!await this._store.mutate(s,{...c,scenes:[...c.scenes,a]},{action:"add",scene_name:i.name??null})){this._sceneEditorError=this._takeError();return}if(this._editing=null,!t.isNew){let m=this._store.getConfig(t.scope);if(m){let _=m.scenes.filter((y,k)=>k!==t.index);await this._store.mutate(t.scope,{...m,scenes:_},{action:"delete",scene_name:i.name??null})}}}finally{this._savingScene=!1}}_takeError(){let e=this._store.error;return this._store.error="",e}async _callApi(e){this._store.error="";try{await e()}catch(t){this._store.error=z(this.hass,t)}}_applyScenes(e,t){return this._callApi(()=>Go(this.hass,e,t))}_runSceneActions(e,t){return this._callApi(()=>Yo(this.hass,e,t.detail.index))}_cancelScene(){this._sceneEditorError="",this._editing=null}_onScopeMenu(e,t){t==="run"&&this._applyScenes(e)}_showAutoTriggers(e,t){let i=this._store.categories.find(s=>s.id===t);this._autoTriggers={scope:e,category:t,categoryName:i?.name??null}}_autoTriggerScenes(){if(!this._autoTriggers)return[];let e=this._store.getConfig(this._autoTriggers.scope)?.scenes,{category:t}=this._autoTriggers,i=this._autoTriggerScenesMemo;if(i&&i.source===e&&i.category===t)return i.filtered;let s=(e??[]).filter(a=>a.category===t);return this._autoTriggerScenesMemo={source:e,category:t,filtered:s},s}_showTraces(e,t){let i=this._store.categories.find(s=>s.id===t);this._viewingTraces={scope:{scope_kind:e.kind,scope_id:"id"in e?e.id:null},category:t,categoryName:i?.name??null}}_downloadDiagnostics(e,t){let i={scope_kind:e.kind,scope_id:"id"in e?e.id:null},s=this._store.categories.find(a=>a.id===t)?.name;return this._callApi(()=>_a(this.hass,i,t,s))}_showSimulator(e,t){let i=this._store.categories.find(s=>s.id===t);this._viewingSimulator={scope:{scope_kind:e.kind,scope_id:"id"in e?e.id:null},category:t,categoryName:i?.name??null}}_defaultCategoryId(){return this.filterCategory!==""?this.filterCategory:[...this._store.categories].sort((t,i)=>t.name.localeCompare(i.name))[0]?.id??""}get _editingScene(){return this._editing?this._editing.seed?this._editing.seed:this._editing.isNew?{when:{},actions:[],category:this._editing.category??this._defaultCategoryId()}:this._store.getConfig(this._editing.scope)?.scenes[this._editing.index]??null:null}get _editorConditions(){return this._editing?this._store.conditions.slice().sort((e,t)=>t.priority-e.priority):[]}get _takenSceneNames(){let e=new Map,t=this._editing,i=(s,a)=>{if(!a)return;let c=!!t&&!t.isNew&&q(t.scope)===q(s);a.scenes.forEach((p,m)=>{if(c&&m===t.index)return;let _=p.name?.trim().toLowerCase();if(!_)return;let y=Fn(s,p.category),k=e.get(y);k||(k=new Set,e.set(y,k)),k.add(_)})};i({kind:"house"},this._store.house);for(let s of this._store.floors)i({kind:"floor",id:s.floor_id},this._store.floorConfigs.get(s.floor_id));for(let s of this._store.areas)i({kind:"area",id:s.area_id},this._store.areaConfigs.get(s.area_id));return e}get _scopeOptions(){return[{scope:{kind:"house"},label:l(this.hass,"ui.scope_house","House")},...this._store.floors.map(e=>({scope:{kind:"floor",id:e.floor_id},label:e.name})),...this._store.areas.map(e=>({scope:{kind:"area",id:e.area_id},label:e.name}))]}_matchingSceneCount(e){return this.filterCategory===""?e.scenes.length:e.scenes.filter(t=>t.category===this.filterCategory).length}_summary(e){if(e.scenes.length===0)return l(this.hass,"ui.not_configured","not configured");let t=this._matchingSceneCount(e),i=t===1?l(this.hass,"ui.scene_singular","scene"):l(this.hass,"ui.scene_plural","scenes");return`${t} ${i}`}get _weatherUnconfigured(){return!this._store.weatherConfig||this._store.weatherConfig.entity==null}get _workdayUnconfigured(){let e=this._store.dayConfig;return!e||e.workday_sensor==null&&e.workday_calendar==null}get _conditionsUnconfigured(){return this._weatherUnconfigured||this._workdayUnconfigured}_conditionsHintText(){let e=this._weatherUnconfigured,t=this._workdayUnconfigured;return e&&t?{title:l(this.hass,"ui.conditions_hint_title","Optional: set up Workday & Weather"),body:l(this.hass,"ui.conditions_hint_body","Configure Workday and Weather in Conditions to use them in your scene conditions.")}:t?{title:l(this.hass,"ui.conditions_hint_title_workday","Optional: set up Workday"),body:l(this.hass,"ui.conditions_hint_body_workday","Configure Workday in Conditions to use it in your scene conditions.")}:{title:l(this.hass,"ui.conditions_hint_title_weather","Optional: set up Weather"),body:l(this.hass,"ui.conditions_hint_body_weather","Configure Weather in Conditions to use it in your scene conditions.")}}_openSettings(e){this.dispatchEvent(new CustomEvent("ambience-open-settings",{detail:{tab:e},bubbles:!0,composed:!0}))}_dismissConditionsHint(){this._conditionsHintDismissed=!0,No(this._store.installId)}_renderBanners(){return this._store.staticLoaded?d`
      ${this._renderConditionsHint()}
      <ambience-language-banner .hass=${this.hass}></ambience-language-banner>
    `:""}_renderConditionsHint(){if(this._conditionsHintDismissed||!this._conditionsUnconfigured)return"";let{title:e,body:t}=this._conditionsHintText();return d`
      <ambience-banner
        data-test="conditions-hint-banner"
        icon="mdi:lightbulb-on-outline"
        hint
        .ctaLabel=${l(this.hass,"ui.conditions_hint_cta","Configure conditions")}
        .dismissLabel=${l(this.hass,"ui.dismiss","Dismiss")}
        @banner-cta=${()=>this._openSettings("conditions")}
        @banner-dismiss=${()=>this._dismissConditionsHint()}
      >
        <strong>${e}</strong>
        <span>${t}</span>
      </ambience-banner>
    `}_orderedScopeRows(){let e=[{scope:{kind:"house"},name:l(this.hass,"ui.scope_house","House"),cfg:this._store.house,rowClass:"house"}];for(let s of this._store.floors){let a=this._store.floorConfigs.get(s.floor_id);a&&e.push({scope:{kind:"floor",id:s.floor_id},name:s.name,cfg:a,rowClass:"floor"})}for(let s of this._store.areas){let a=this._store.areaConfigs.get(s.area_id);a&&e.push({scope:{kind:"area",id:s.area_id},name:s.name,cfg:a,rowClass:"area"})}let t=[],i=[];for(let s of e)(s.cfg.enabled===!1?i:t).push(s);return[...t,...i]}_isSwitchedOff(e){let t=this._store.switchEntityIds.get(q(e));return t?this.hass.states?.[t]?.state==="off":!1}_renderAreasPlaceholder(){return this._store.areasLoaded?!this._store.error&&this._store.areas.length===0?d`<li>
        <p class="empty">
          ${l(this.hass,"ui.no_areas","No areas found in Home Assistant.")}
        </p>
      </li>`:"":d`<li>
        <p class="empty" data-test="areas-loading">
          <span class="spinner" aria-hidden="true"></span>
          ${l(this.hass,"ui.loading","Loading\u2026")}
        </p>
      </li>`}_scopeName(e){return e.scope_kind==="house"?l(this.hass,"ui.scope_house","House"):e.scope_kind==="area"?this._store.areas.find(t=>t.area_id===e.scope_id)?.name??e.scope_id??"":this._store.floors.find(t=>t.floor_id===e.scope_id)?.name??e.scope_id??""}_historyLabel(e){if(!e)return"";let t=this._scopeName(e),i=e.scene_name?.trim()?e.scene_name:l(this.hass,"ui.history_untitled","Untitled");return l(this.hass,`ui.history_action_${e.action}`,e.action,{scene:i,scope:t})}_historyButtonLabel(e){let t=e==="undo",i=t?this._store.canUndo:this._store.canRedo,s=t?this._store.undoAction:this._store.redoAction;return i?l(this.hass,`ui.history_${e}_tooltip`,t?"Undo: {change}":"Redo: {change}",{change:this._historyLabel(s)}):l(this.hass,`ui.history_nothing_to_${e}`,t?"Nothing to undo":"Nothing to redo")}_renderHistoryButton(e){let t=e==="undo",i=t?this._store.canUndo:this._store.canRedo,s=this._historyButtonLabel(e);return d`
      <ha-icon-button
        .disabled=${!i}
        .label=${s}
        @click=${()=>t?this._store.undo():this._store.redo()}
      >
        <ha-icon icon=${t?"mdi:undo":"mdi:redo"}></ha-icon>
      </ha-icon-button>
    `}_historyCaption(){return this._store.canUndo?this._historyButtonLabel("undo"):this._store.canRedo?this._historyButtonLabel("redo"):""}_editingScopeIsStale(){return this._editing!==null&&this._store.isScopeStale(this._editing.scope)}render(){let e=this._historyCaption();return d`
      <div class="undo-toolbar">
        <span class="undo-caption" title=${e}>${e}</span>
        ${this._renderHistoryButton("undo")}${this._renderHistoryButton("redo")}
      </div>
      ${this._store.error?d`<p class="error">${this._store.error}</p>`:""}
      ${this._renderBanners()}
      <ul>
        ${Mn(this._orderedScopeRows(),t=>q(t.scope),t=>this._renderScopeRow(t.scope,t.name,t.cfg,t.rowClass))}
        ${this._renderAreasPlaceholder()}
      </ul>

      <ambience-scene-editor
        ?open=${this._editing!==null}
        .hass=${this.hass}
        .scope=${this._editing?this._editing.scope:void 0}
        .scopes=${this._scopeOptions}
        .takenNames=${this._takenSceneNames}
        .saveError=${this._sceneEditorError}
        .scopeChangedElsewhere=${this._editingScopeIsStale()}
        .scene=${this._editingScene}
        .conditions=${this._editorConditions}
        .periods=${this._store.periods}
        .luxRanges=${this._store.luxRanges}
        .dayConfig=${this._store.dayConfig}
        .weatherConfig=${this._store.weatherConfig}
        .availableActions=${this._store.actions}
        .schemas=${this._store.schemas}
        .categories=${this._store.categories}
        @save-scene=${this._saveScene}
        @cancel-scene=${this._cancelScene}
      ></ambience-scene-editor>
      <ambience-traces-modal
        ?open=${this._viewingTraces!==null}
        .hass=${this.hass}
        .periods=${this._store.periods}
        .exposedActions=${this._store.actions}
        .scope=${this._viewingTraces?.scope??{scope_kind:"house",scope_id:null}}
        .category=${this._viewingTraces?.category??""}
        .categoryName=${this._viewingTraces?.categoryName??null}
        @close=${()=>{this._viewingTraces=null}}
      ></ambience-traces-modal>
      <ambience-auto-triggers-modal
        ?open=${this._autoTriggers!==null}
        .hass=${this.hass}
        .scope=${this._autoTriggers?.scope??{kind:"house"}}
        .category=${this._autoTriggers?.category}
        .categoryName=${this._autoTriggers?.categoryName??""}
        .scenes=${this._autoTriggerScenes()}
        @close=${()=>{this._autoTriggers=null}}
      ></ambience-auto-triggers-modal>
      <ambience-simulator-modal
        ?open=${this._viewingSimulator!==null}
        .hass=${this.hass}
        .periods=${this._store.periods}
        .exposedActions=${this._store.actions}
        .scope=${this._viewingSimulator?.scope??{scope_kind:"house",scope_id:null}}
        .category=${this._viewingSimulator?.category??""}
        .categoryName=${this._viewingSimulator?.categoryName??null}
        @close=${()=>{this._viewingSimulator=null}}
      ></ambience-simulator-modal>
    `}_renderScopeRow(e,t,i,s){let a=this._expanded.has(q(e)),c=e.kind==="house"?"":e.id,p=this._isSwitchedOff(e)?"off":this._matchingSceneCount(i)===0?"empty":"",m=i.enabled===!1;return d`
      <li class="scope-row ${s} ${m?"scope-disabled":""}" data-id=${c}>
        <div
          class="scope-header ${a?"open":""} ${p}"
          @click=${()=>this._toggleExpand(e)}
        >
          <span class="chevron ${a?"open":""}">▶</span>
          <ha-icon class="scope-icon" icon=${Li(e,this.hass)}></ha-icon>
          <span class="scope-name">${t}</span>
          ${Un(this.hass,i.scenes)}
          <span class="scope-summary">${this._summary(i)}</span>
          ${this._renderPauseIcon(e,i)}
          ${this._renderScopeSwitch(e,i)}
          <ambience-kebab-menu
            data-test="scope-kebab"
            ?muted=${p==="off"||m}
            .hass=${this.hass}
            .items=${[{id:"run",label:l(this.hass,"ui.run","Run"),icon:"mdi:play"}]}
            @menu-action=${_=>this._onScopeMenu(e,_.detail.id)}
            @click=${_=>_.stopPropagation()}
          ></ambience-kebab-menu>
        </div>
        ${a?d`
              <div class="scope-body">
                <ambience-scenes-list
                  .scenes=${i.scenes}
                  .scope=${e}
                  .live=${this._store.live}
                  .liveSuppressed=${m||this._isSwitchedOff(e)}
                  .periods=${this._store.periods}
                  .luxRanges=${this._store.luxRanges}
                  .weatherConfig=${this._store.weatherConfig}
                  .conditions=${this._store.conditions}
                  .availableActions=${this._store.actions}
                  .schemas=${this._store.schemas}
                  .categories=${this._store.categories}
                  .filterCategory=${this.filterCategory}
                  .collapsedCategories=${this._collapsedCategoriesFor(e)}
                  .hass=${this.hass}
                  @toggle-category-collapse=${_=>this._toggleCategoryCollapse(e,_)}
                  @add-scene=${_=>this._addScene(e,_.detail?.category)}
                  @edit-scene=${_=>this._editScene(e,_)}
                  @duplicate-scene=${_=>this._duplicateScene(e,_)}
                  @delete-scene=${_=>this._deleteScene(e,_)}
                  @reorder-scenes=${_=>this._reorderScenes(e,_)}
                  @unpin-scene=${_=>this._unpinScene(e,_)}
                  @toggle-scene-enabled=${_=>this._toggleSceneEnabled(e,_)}
                  @run-scene-actions=${_=>this._runSceneActions(e,_)}
                  @apply-category=${_=>this._applyScenes(e,_.detail.categoryId)}
                  @show-traces=${_=>this._showTraces(e,_.detail.category)}
                  @download-diagnostics=${_=>this._downloadDiagnostics(e,_.detail.category)}
                  @show-simulator=${_=>this._showSimulator(e,_.detail.category)}
                  @show-auto-triggers=${_=>this._showAutoTriggers(e,_.detail.category)}
                ></ambience-scenes-list>
              </div>
            `:""}
      </li>
    `}_pauseRemaining(e){let t=this.hass.states?.[e],i=t?.attributes?.off_at,s=Number(t?.attributes?.auto_on_delay_seconds??0);if(!i||!s)return 0;let a=(Date.now()-new Date(i).getTime())/1e3;return Math.max(0,Math.round(s-a))}_renderPauseIcon(e,t){if(t.enabled===!1)return"";let i=this._store.switchEntityIds.get(q(e));if(!i)return"";let s=this.hass.states?.[i]?.state==="off",a=p=>{p.stopPropagation(),this.hass.callService?.("switch",s?"turn_on":"turn_off",{entity_id:i})};if(!s)return d`<button
        class="scope-pause"
        data-test="scope-pause"
        title=${l(this.hass,"ui.pause_scope","Pause this scope")}
        @click=${a}
      >
        <ha-icon icon="mdi:timer-outline"></ha-icon>
      </button>`;let c=this._pauseRemaining(i);return d`<button
      class="scope-pause paused"
      data-test="scope-pause"
      title=${l(this.hass,"ui.resume_scope","Resume now")}
      @click=${a}
    >
      <ha-icon icon="mdi:timer"></ha-icon>
      <span class="countdown">${nu(c)}</span>
    </button>`}_renderScopeSwitch(e,t){let i=t.enabled!==!1;return Zt({checked:i,dataTest:"scope-switch",onChange:async c=>{c.stopPropagation();try{await ia(this.hass,e,!i),await Promise.all([this._store.reloadScope(e),this._store.refreshSwitches()])}catch(p){this._store.error=z(this.hass,p)}},className:"scope-switch",onClick:c=>c.stopPropagation()})}};me.styles=[C`
      :host {
        display: block;
        padding: 1rem;
        /* Reading-column cap for the sidebar panel; the card overrides this var
         so it fills whatever width the user gives the card. */
        max-width: var(--ambience-content-max-width, 60rem);
        margin: 0 auto;
      }
      .empty {
        color: var(--secondary-text-color, #888);
        text-align: center;
        padding: 2rem;
      }
      .spinner {
        display: inline-block;
        width: 1.1em;
        height: 1.1em;
        margin-right: 0.5em;
        vertical-align: -0.2em;
        border: 2px solid var(--divider-color, #e0e0e0);
        border-top-color: var(--primary-color, #03a9f4);
        border-radius: 50%;
        animation: ambience-spin 0.8s linear infinite;
      }
      @keyframes ambience-spin {
        to {
          transform: rotate(360deg);
        }
      }
      .error {
        color: var(--error-color, #d32f2f);
        margin: 0.5rem 0;
      }
      ul {
        list-style: none;
        padding: 0;
        margin: 0;
      }
      li.scope-row {
        border: 1px solid var(--divider-color, #e0e0e0);
        border-radius: 4px;
        margin-bottom: 0.5rem;
        background: var(--card-background-color, #fff);
      }
      .scope-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        cursor: pointer;
        /* A soft grey header strip. --secondary-background-color is the page
         backdrop (a fairly heavy grey); mixing it down toward the card colour
         gives the lighter section-header tint HA uses for similar dividers. */
        background: color-mix(
          in srgb,
          var(--secondary-background-color, #e0e0e0) 50%,
          var(--card-background-color, #fff)
        );
        /* Collapsed: round all corners to match the card. */
        border-radius: 4px;
      }
      /* Expanded: only the top corners round, so the grey header meets the white
       body below with a flush edge. */
      .scope-header.open {
        border-radius: 4px 4px 0 0;
      }
      /* Faded ("empty"): the scope is on but has no rules in the active category.
       Dim the glyphs + text so it recedes behind active scopes; the switch and
       kebab stay full-strength so the row is still operable. */
      .scope-header.empty .chevron,
      .scope-header.empty .scope-icon,
      .scope-header.empty .scope-name,
      .scope-header.empty .scope-summary {
        opacity: 0.5;
      }
      /* Disabled ("off"): the scope's switch is off. Read more emphatically
       disabled than the faded state — flatten the header tint and dim its
       contents harder — while leaving the switch fully lit to re-enable. The
       kebab dims too, but via its own "muted" attribute (see the row below)
       so the dim reaches only the trigger, not the open menu popup. */
      .scope-header.off {
        /* A barely-there grey (≈ #f8f8f8 on the default light theme) — paler
         than the active header so a disabled scope reads washed-out. */
        background: color-mix(
          in srgb,
          var(--secondary-background-color, #e0e0e0) 25%,
          var(--card-background-color, #fff)
        );
      }
      .scope-header.off .chevron,
      .scope-header.off .scope-icon,
      .scope-header.off .scope-name,
      .scope-header.off .scope-summary {
        opacity: 0.4;
      }
      .chevron {
        width: 1em;
        color: var(--secondary-text-color, #888);
        transition: transform 0.1s;
      }
      .chevron.open {
        transform: rotate(90deg);
      }
      /* Scope icon (HA's area/floor icon, or a per-kind default) sits between the
         chevron and the name, sized + coloured like the other header glyphs. */
      .scope-icon {
        flex: 0 0 auto;
        --mdc-icon-size: 20px;
        color: var(--secondary-text-color, #888);
      }
      .scope-name {
        flex: 1;
        /* Same flex idiom as scenes-list .body: let the name shrink below its
           intrinsic width and break a long unbreakable scope name, so it can't
           force the header wider than the card and push the switch/kebab out. */
        min-width: 0;
        overflow-wrap: anywhere;
        text-align: left;
        font-weight: 600;
      }
      .scope-header ambience-problem-flag {
        margin-left: 0.25rem;
      }
      .scope-summary {
        font-size: 0.85em;
        color: var(--secondary-text-color, #888);
      }
      .scope-switch {
        flex: 0 0 auto;
        margin-left: 0.5rem;
        accent-color: var(--primary-color, #03a9f4);
        cursor: pointer;
      }
      .scope-pause {
        background: none;
        border: none;
        cursor: pointer;
        color: var(--secondary-text-color);
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px;
      }
      .scope-pause.paused {
        color: var(--warning-color, #ffa600);
      }
      .scope-pause .countdown {
        font-variant-numeric: tabular-nums;
        font-size: 0.85em;
      }
      .scope-body {
        padding: 0.5rem 1rem 1rem 1rem;
        border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .undo-toolbar {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-bottom: 8px;
      }
      /* Next-change caption: takes the free space and truncates, so the buttons
       stay pinned right and a long label never wraps the toolbar. Full text is
       on the span's title (desktop hover). */
      .undo-caption {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.85rem;
        color: var(--secondary-text-color, #888);
      }
    `],h([f({attribute:!1})],me.prototype,"hass",2),h([x()],me.prototype,"_expanded",2),h([x()],me.prototype,"_collapsedCategories",2),h([x()],me.prototype,"_conditionsHintDismissed",2),h([x()],me.prototype,"_editing",2),h([x()],me.prototype,"_sceneEditorError",2),h([x()],me.prototype,"_viewingTraces",2),h([x()],me.prototype,"_viewingSimulator",2),h([x()],me.prototype,"_autoTriggers",2),h([f({attribute:!1})],me.prototype,"filterCategory",2),me=h([P("ambience-scopes-view")],me);var su=[{field:"expose_assist",labelKey:"ui.settings_expose_assist",label:"Assist",dataTest:"expose-assist"},{field:"expose_google",labelKey:"ui.settings_expose_google",label:"Google Assistant",dataTest:"expose-google"},{field:"expose_alexa",labelKey:"ui.settings_expose_alexa",label:"Alexa",dataTest:"expose-alexa"}],qe=class extends L{constructor(){super(...arguments);this._defaults={name:"Ambience",auto_on_delay_seconds:0};this._reapply={enabled:!1,interval_seconds:3600};this._exposed={expose_assist:!0,expose_google:!1,expose_alexa:!1};this._error=""}async connectedCallback(){super.connectedCallback();try{this._defaults=await ea(this.hass),this._reapply=await ra(this.hass),this._exposed=await oa(this.hass)}catch(e){this._error=z(this.hass,e)}}async _safeSave(e){try{await e(),this._error=""}catch(t){this._error=z(this.hass,t)}}_saveDefaults(){this._safeSave(()=>na(this.hass,this._defaults.name,this._defaults.auto_on_delay_seconds))}_onDefaultName(e){let t=e.target,i=t.value.trim();if(!i){t.value=this._defaults.name;return}this._defaults={...this._defaults,name:i},this._saveDefaults()}_onPauseMinutes(e){let t=e.target,i=Math.floor(Number(t.value));if(t.value===""||!Number.isFinite(i)||i<0){t.value=String(Math.round(this._defaults.auto_on_delay_seconds/60));return}this._defaults={...this._defaults,auto_on_delay_seconds:i*60},this._saveDefaults()}_saveReapply(){this._safeSave(()=>sa(this.hass,this._reapply.enabled,this._reapply.interval_seconds))}_onReapplyEnabled(e){this._reapply={...this._reapply,enabled:e.target.checked},this._saveReapply()}_onReapplyMinutes(e){let t=e.target,i=Math.floor(Number(t.value));if(t.value===""||!Number.isFinite(i)||i<1){t.value=String(Math.round(this._reapply.interval_seconds/60));return}this._reapply={...this._reapply,interval_seconds:i*60},this._saveReapply()}_saveExposed(){this._safeSave(()=>aa(this.hass,this._exposed.expose_assist,this._exposed.expose_google,this._exposed.expose_alexa))}_onExpose(e,t){this._exposed={...this._exposed,[e]:t.target.checked},this._saveExposed()}_renderToggle(e,t,i,s=!1){return Zt({checked:e,dataTest:t,onChange:i,disabled:s})}render(){return d`
      ${this._error?d`<p style="color: var(--error-color, #d32f2f)">${this._error}</p>`:""}

      <div class="card">
        <!-- Reuses .toggle-row purely for its section-header styling (bold label
             + divider); this header has no toggle (switches are always created). -->
        <div class="row toggle-row">
          <label>
            ${l(this.hass,"ui.settings_ambience_pause_card","Scope-level pause switch")}
            <ambience-help
              .hass=${this.hass}
              .text=${l(this.hass,"ui.help_pause_switch","Ambience creates a switch entity for every enabled area, floor, and house scope. Turning a scope's switch off pauses Ambience for that scope.")}
              .docPath=${"getting-started/step-8-pausing-and-disabling-scopes"}
            ></ambience-help>
          </label>
        </div>
        <div class="row">
          <label>
            ${l(this.hass,"ui.settings_ambience_field_name","Switch name")}
            <ambience-help
              .hass=${this.hass}
              .text=${l(this.hass,"ui.help_switch_name","The name used for the per-scope pause switch entities.")}
            ></ambience-help>
          </label>
          <input
            data-test="defaults-name"
            type="text"
            .value=${this._defaults.name}
            @change=${e=>this._onDefaultName(e)}
          />
        </div>
        <div class="row">
          <label>
            ${l(this.hass,"ui.settings_ambience_field_pause","Pause for")}
            <ambience-help
              .hass=${this.hass}
              .text=${l(this.hass,"ui.help_pause_for","When a scope's switch is turned off, auto-resume after this many minutes. 0 = stays paused until turned back on.")}
            ></ambience-help>
          </label>
          <input
            data-test="pause-for-minutes"
            type="number"
            min="0"
            .value=${String(Math.round(this._defaults.auto_on_delay_seconds/60))}
            @change=${e=>this._onPauseMinutes(e)}
          />
          <span class="unit"
            >${l(this.hass,"ui.unit_minutes","minutes")}</span
          >
        </div>
        <div class="expose-group" data-test="expose-group">
          <div class="expose-heading">
            ${l(this.hass,"ui.settings_expose_group","Expose to voice assistants")}
            <ambience-help
              .hass=${this.hass}
              .text=${l(this.hass,"ui.help_expose","Expose the per-scope pause switches to the selected voice assistants so you can pause/resume Ambience by voice. Google Assistant and Alexa require Home Assistant Cloud or a manual setup.")}
            ></ambience-help>
          </div>
          <div class="expose-rows">
            ${su.map(e=>d`
                <div class="row">
                  <label>${l(this.hass,e.labelKey,e.label)}</label>
                  ${this._renderToggle(this._exposed[e.field],e.dataTest,t=>this._onExpose(e.field,t))}
                </div>
              `)}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="row toggle-row">
          <label>
            ${l(this.hass,"ui.settings_reapply_enable_label","Re-run all scenes after inactivity")}
            <ambience-help
              .hass=${this.hass}
              .text=${l(this.hass,"ui.help_reapply_toggle","Re-run the scenes for a scope/category after inactivity and re-apply the winning scene, in case any action had previously failed, such as a light not turning off.")}
            ></ambience-help>
          </label>
          ${this._renderToggle(this._reapply.enabled,"reapply-enabled",e=>this._onReapplyEnabled(e))}
        </div>
        <div class="row">
          <label>
            ${l(this.hass,"ui.settings_reapply_interval_label","Re-run after")}
            <ambience-help
              .hass=${this.hass}
              .text=${l(this.hass,"ui.help_reapply_after","Re-run scenes that haven't been updated for this many minutes.")}
            ></ambience-help>
          </label>
          <input
            data-test="reapply-interval-minutes"
            type="number"
            min="1"
            ?disabled=${!this._reapply.enabled}
            .value=${String(Math.round(this._reapply.interval_seconds/60))}
            @change=${e=>this._onReapplyMinutes(e)}
          />
          <span class="unit"
            >${l(this.hass,"ui.unit_minutes","minutes")}</span
          >
        </div>
      </div>
    `}};qe.styles=C`
    :host {
      display: block;
    }
    .card {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      /* White cards on a white dialog: a larger gap plus a faint lift make the
         two top-level sections read as clearly separate. */
      margin-bottom: 1.5rem;
      padding: 1rem;
      box-shadow: var(--ha-card-box-shadow, 0 1px 3px rgba(0, 0, 0, 0.08));
    }
    .card:last-child {
      margin-bottom: 0;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
      flex-wrap: wrap;
    }
    .row label {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      /* Field labels sit a notch lighter than the section headings so they
         stop competing with them. */
      font-weight: 500;
      /* Label column is a fixed half-width so the fields beside it line up. */
      flex: 0 0 50%;
    }
    /* A section header: the master toggle that gates the whole card. Larger and
       bold, with a divider beneath it. */
    .toggle-row {
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      padding-bottom: 0.75rem;
      margin-bottom: 0.9rem;
    }
    .toggle-row label {
      font-weight: 700;
      font-size: 1.05rem;
    }
    /* The voice-assistant controls form a sub-section nested under the pause
       switch: a quiet sub-heading above the toggle rows, whose label text is
       indented so the rows read as nested — while the switches stay on the same
       column as the controls in the rows above. */
    .expose-group {
      margin-top: 1rem;
    }
    .expose-heading {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--secondary-text-color, #8b919b);
      margin-bottom: 0.5rem;
    }
    .expose-rows .row:last-child {
      margin-bottom: 0;
    }
    .expose-rows label {
      /* Indent only the label text; keep the fixed 50% column so the switch
         lines up with the fields' control column above, not flush right. */
      box-sizing: border-box;
      padding-left: 1rem;
    }
    input[type="text"],
    input[type="number"] {
      padding: 0.4rem 0.6rem;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color, inherit);
    }
    input[type="text"] {
      /* Fill the remaining half beside the 50% label, on the same line. */
      flex: 1 1 auto;
      min-width: 0;
      box-sizing: border-box;
    }
    input[type="number"] {
      width: 5rem;
    }
    input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .unit {
      margin-left: 0.4rem;
      color: var(--secondary-text-color, #888);
    }
  `,h([f({attribute:!1})],qe.prototype,"hass",2),h([x()],qe.prototype,"_defaults",2),h([x()],qe.prototype,"_reapply",2),h([x()],qe.prototype,"_exposed",2),h([x()],qe.prototype,"_error",2),qe=h([P("ambience-ambience-settings")],qe);function sd(){let r=globalThis.crypto;if(r?.randomUUID)return r.randomUUID().replace(/-/g,"");if(r?.getRandomValues){let n=r.getRandomValues(new Uint8Array(16));return Array.from(n,e=>e.toString(16).padStart(2,"0")).join("")}return Array.from({length:4},()=>Math.floor(Math.random()*4294967296).toString(16).padStart(8,"0")).join("")}var Ue=class extends L{constructor(){super(...arguments);this._categories=[];this._error="";this._editing=null;this._modalError=""}async connectedCallback(){super.connectedCallback();try{this._categories=await Ve(this.hass)}catch(e){this._error=z(this.hass,e)}}_sorted(){return[...this._categories].sort((e,t)=>e.name.localeCompare(t.name))}_validate(e){let t=e.name.trim();if(t==="")return l(this.hass,"ui.category_name_blank_error","Category names can't be empty.");let i=t.toLocaleLowerCase();return this._categories.some(a=>a.id!==e.id&&a.name.trim().toLocaleLowerCase()===i)?l(this.hass,"ui.category_name_duplicate_error","Two categories can't have the same name."):""}_openEditor(e){this._editing={...e},this._modalError=""}_addCategory(){let e=sd();this._editing={id:e,name:""},this._modalError=""}_closeModal(){this._editing=null,this._modalError=""}_patchDraft(e){this._editing&&(this._editing={...this._editing,...e})}_onName(e){this._patchDraft({name:e.target.value})}_onIcon(e){this._patchDraft({icon:e||void 0})}_onColor(e){this._patchDraft({color:e})}_save(){if(!this._editing)return;let e=this._validate(this._editing);if(e){this._modalError=e;return}let t={...this._editing,name:this._editing.name.trim()},i=this._categories.some(a=>a.id===t.id),s=this._categories;this._categories=i?this._categories.map(a=>a.id===t.id?t:a):[...this._categories,t],this._closeModal(),Pn(this.hass,this._categories).then(()=>{window.dispatchEvent(new CustomEvent("ambience-categories-changed"))}).catch(a=>{this._categories=s,this._error=z(this.hass,a)})}_deleteCategory(){if(!this._editing)return;let e=this._editing.id;if(this._categories.length<=1){this._modalError=l(this.hass,"ui.category_delete_blocked_last","You can't delete the last category.");return}let t=this._categories;this._categories=this._categories.filter(i=>i.id!==e),la(this.hass,e).then(()=>{this._closeModal(),window.dispatchEvent(new CustomEvent("ambience-categories-changed"))}).catch(i=>{this._categories=t;let s=i.code;s==="category_in_use"?this._modalError=l(this.hass,"ui.category_delete_blocked_in_use","This category still has scenes \u2014 move or delete them first."):s==="category_last"?this._modalError=l(this.hass,"ui.category_delete_blocked_last","You can't delete the last category."):this._modalError=z(this.hass,i)})}_renderIconField(){return customElements.get("ha-icon-picker")?d`<ha-icon-picker
        .hass=${this.hass}
        .value=${this._editing.icon??""}
        @value-changed=${e=>{e.stopPropagation(),this._onIcon(e.detail.value)}}
      ></ha-icon-picker>`:d`<input
      class="icon-input"
      .value=${this._editing.icon??""}
      placeholder=${l(this.hass,"ui.category_icon","Icon")}
      @change=${e=>this._onIcon(e.target.value)}
    />`}_renderSwatches(){let e=this._editing.color;return d`
      <div class="swatches">
        ${Gr.map(t=>{let i=go(this.hass,t.id,t.label);return d`<button
            type="button"
            class="swatch ${e===t.id?"selected":""}"
            style=${`background: ${t.hex}`}
            title=${i}
            aria-label=${i}
            aria-pressed=${e===t.id}
            @click=${()=>this._onColor(t.id)}
          ></button>`})}
        <button
          type="button"
          class="swatch none ${e==null?"selected":""}"
          title=${l(this.hass,"ui.category_color_none","No colour")}
          aria-label=${l(this.hass,"ui.category_color_none","No colour")}
          aria-pressed=${e==null}
          @click=${()=>this._onColor(void 0)}
        >✕</button>
      </div>
    `}_renderModal(){if(!this._editing)return"";let e=this._categories.some(i=>i.id===this._editing.id),t=e?l(this.hass,"ui.category_edit_title","Edit category"):l(this.hass,"ui.category_add_title","Add category");return d`
      <div
        class="overlay"
        @click=${i=>{i.target.classList.contains("overlay")&&this._closeModal()}}
      >
        <div class="modal">
          <div class="modal-header">
            <h3>${t}</h3>
            <button
              class="close"
              title=${l(this.hass,"ui.cancel","Cancel")}
              aria-label=${l(this.hass,"ui.cancel","Cancel")}
              @click=${()=>this._closeModal()}
            >✕</button>
          </div>
          <div class="modal-content">
            <label>${l(this.hass,"ui.category_name_placeholder","Category name")}</label>
            <input
              class="name"
              .value=${this._editing.name}
              placeholder=${l(this.hass,"ui.category_name_placeholder","Category name")}
              aria-label=${l(this.hass,"ui.category_name_placeholder","Category name")}
              @input=${this._onName}
            />

            <label>${l(this.hass,"ui.category_icon","Icon")}</label>
            ${this._renderIconField()}

            <label>${l(this.hass,"ui.category_color","Colour")}</label>
            ${this._renderSwatches()}

            ${this._modalError?d`<p class="modal-error">${this._modalError}</p>`:""}
          </div>
          <div class="modal-footer">
            ${e?d`<button class="delete" @click=${()=>this._deleteCategory()}>
                  ${l(this.hass,"ui.title_delete","Delete")}
                </button>`:d`<span></span>`}
            <div class="right">
              <button class="primary" @click=${()=>this._save()}>
                ${l(this.hass,"ui.category_save","Save")}
              </button>
            </div>
          </div>
        </div>
      </div>
    `}render(){return d`
      ${this._error?d`<p class="error">${this._error}</p>`:""}
      <div class="list">
        ${this._sorted().map(e=>{let t=Yr(e.color);return d`<button class="category-row" @click=${()=>this._openEditor(e)}>
            <span class="row-icon">${e.icon?d`<ha-icon icon=${e.icon}></ha-icon>`:""}</span>
            <span class="row-swatch ${t?"":"none"}" style=${t?`background: ${t}`:""}></span>
            <span class="row-name">${e.name}</span>
          </button>`})}
      </div>
      <div class="add-row">
        <button class="add" @click=${()=>this._addCategory()}>
          ${l(this.hass,"ui.category_add","+ Add category")}
        </button>
        <ambience-help .hass=${this.hass} .text=${l(this.hass,"ui.help_categories_tab","Categories let one scope have several independent winners at once \u2014 one scene wins per category.")} .docPath=${"getting-started/step-1-scopes-and-categories"}></ambience-help>
      </div>
      ${this._renderModal()}
    `}};Ue.styles=C`
    :host { display: block; }
    .list {
      display: flex; flex-direction: column;
      margin-bottom: 0.75rem;
    }
    button.category-row {
      display: flex; align-items: center; gap: 1rem;
      width: 100%; text-align: left;
      background: none; border: none; border-top: 1px solid var(--divider-color, #e0e0e0);
      padding: 0.75rem 0.5rem; cursor: pointer; color: inherit; font: inherit;
    }
    button.category-row:last-of-type { border-bottom: 1px solid var(--divider-color, #e0e0e0); }
    .row-icon {
      flex: 0 0 1.5rem; display: inline-flex; justify-content: center;
      color: var(--secondary-text-color, #555);
    }
    .row-icon ha-icon { --mdc-icon-size: 24px; }
    .row-swatch {
      flex: 0 0 auto; width: 1.75rem; height: 1.75rem; border-radius: 8px;
      background: var(--secondary-background-color, #e0e0e0);
    }
    .row-swatch.none { background: transparent; border: 1px dashed var(--divider-color, #ccc); }
    .row-name { flex: 1; }
    button.add {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border: none;
      padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer;
    }
    .error { color: var(--error-color, #d32f2f); }
    .add-row {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* Modal overlay (mirrors ambience-scene-editor) */
    .overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.4); z-index: 100;
      display: flex; align-items: center; justify-content: center;
    }
    .modal {
      background: var(--card-background-color, #fff); color: inherit;
      width: 90%; max-width: 28rem;
      max-height: 90vh; overflow-y: auto;
      border-radius: 6px;
      display: flex; flex-direction: column;
    }
    .modal-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 1rem 1.5rem;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .modal-header h3 { margin: 0; }
    .modal-content { padding: 1.5rem; }
    .modal-footer {
      display: flex; justify-content: space-between; gap: 0.5rem;
      padding: 1rem 1.5rem;
      border-top: 1px solid var(--divider-color, #e0e0e0);
    }
    .modal-footer .right { display: flex; gap: 0.5rem; }
    label {
      display: block; font-weight: 600; margin: 0.75rem 0 0.25rem 0;
    }
    input.name, input.icon-input {
      width: 100%; box-sizing: border-box; padding: 0.5rem;
      border: 1px solid var(--divider-color, #ccc); border-radius: 4px;
      background: var(--card-background-color, #fff); color: inherit;
    }
    .swatches {
      display: grid; grid-template-columns: repeat(auto-fill, 2rem);
      gap: 0.4rem; margin-top: 0.25rem;
    }
    button.swatch {
      width: 2rem; height: 2rem; padding: 0;
      border: 2px solid transparent; border-radius: 50%;
      cursor: pointer;
    }
    button.swatch.selected {
      border-color: var(--primary-text-color, #000);
      box-shadow: 0 0 0 1px var(--card-background-color, #fff);
    }
    button.swatch.none {
      background: var(--secondary-background-color, #e0e0e0);
      color: var(--secondary-text-color, #888);
      border: 1px dashed var(--divider-color, #ccc);
      display: inline-flex; align-items: center; justify-content: center;
      font-size: 0.7em;
    }
    button.close {
      background: none; border: none; cursor: pointer;
      color: var(--secondary-text-color, #888); font-size: 1.2em;
      padding: 0; line-height: 1;
    }
    button {
      padding: 0.5rem 1rem; border: 0; border-radius: 4px; cursor: pointer;
    }
    .modal-footer .primary {
      background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff);
    }
    .modal-footer .delete {
      background: transparent; color: var(--error-color, #d32f2f);
      border: 1px solid var(--error-color, #d32f2f);
    }
    .modal-error {
      color: var(--error-color, #d32f2f); margin-top: 0.75rem; font-size: 0.9em;
    }
  `,h([f({attribute:!1})],Ue.prototype,"hass",2),h([x()],Ue.prototype,"_categories",2),h([x()],Ue.prototype,"_error",2),h([x()],Ue.prototype,"_editing",2),h([x()],Ue.prototype,"_modalError",2),Ue=h([P("ambience-categories-settings")],Ue);var Je=class extends L{constructor(){super(...arguments);this.conditionName="";this.conditionDescription="";this._expanded=!1}_toggleExpand(){this._expanded=!this._expanded}render(){let e=ue(this.hass,this.conditionName);return d`
      <div class="card">
        <header @click=${this._toggleExpand}>
          <span class="chevron ${this._expanded?"open":""}">▶</span>
          <label>
            <div class="name">${e}</div>
            <div class="description">${this.conditionDescription}</div>
          </label>
          <ambience-help
            .hass=${this.hass}
            .docPath=${Wn(this.conditionName)??""}
          ></ambience-help>
        </header>
        <div class="body ${this._expanded?"":"collapsed"}">
          <slot></slot>
        </div>
      </div>
    `}};Je.styles=C`
    :host {
      display: block;
    }
    .card {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      margin-bottom: 1rem;
    }
    header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      cursor: pointer;
    }
    .chevron {
      color: var(--secondary-text-color, #888);
      font-size: 0.7em;
      transition: transform 0.15s ease;
      width: 0.8em;
      flex: 0 0 auto;
    }
    .chevron.open {
      transform: rotate(90deg);
    }
    header label {
      flex: 1;
      cursor: pointer;
    }
    .name {
      font-weight: 600;
    }
    .description {
      color: var(--secondary-text-color, #888);
      font-size: 0.9em;
    }
    .body {
      padding: 1rem;
    }
    .body.collapsed {
      display: none;
    }
  `,h([f({attribute:!1})],Je.prototype,"hass",2),h([f()],Je.prototype,"conditionName",2),h([f()],Je.prototype,"conditionDescription",2),h([x()],Je.prototype,"_expanded",2),Je=h([P("ambience-condition-card")],Je);var ou=/^[a-z][a-z0-9_]*$/;function au(r){return r.toLowerCase().trim().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")}var Vi=C`
  :host {
    position: fixed; inset: 0;
    display: flex; align-items: center; justify-content: center;
    background: rgba(0, 0, 0, 0.45); z-index: 1000;
  }
  .modal {
    background: var(--card-background-color, #fff);
    border-radius: 8px; padding: 1.5rem;
    max-width: 500px; width: 90%;
    display: flex; flex-direction: column; gap: 1rem;
  }
  h3 { margin: 0; }
  .field { display: flex; flex-direction: column; gap: 0.3rem; }
  label { font-size: 0.85em; color: var(--secondary-text-color); }
  input {
    padding: 0.5rem; border: 1px solid var(--divider-color, #ccc);
    border-radius: 4px; background: var(--card-background-color, #fff); color: inherit;
  }
  .error { color: var(--error-color, #c00); font-size: 0.85em; min-height: 1em; }
  .actions { display: flex; gap: 0.5rem; justify-content: flex-end; margin-top: 0.5rem; }
  button { padding: 0.5rem 1rem; cursor: pointer; }
`,Re=class extends L{constructor(){super(...arguments);this.takenIds=new Set;this._label="";this._error=""}static{this.styles=Vi}connectedCallback(){super.connectedCallback(),this._label=this._initialLabel()??""}_onLabelInput(e){this._label=e.target.value}_validateName(e){return this.existingId?"":this._label.trim()?!e||!ou.test(e)?l(this.hass,"ui.error_start_letter","Name must start with a letter."):this.takenIds.has(e)?l(this.hass,"ui.error_name_exists","An entry with this name already exists. Choose a different name."):"":l(this.hass,"ui.error_enter_name","Please enter a name.")}_onSave(){let e=this.existingId??au(this._label),t=this._validateName(e)||this._validateDef();if(t){this._error=t,this.performUpdate();return}this.dispatchEvent(new CustomEvent(this._saveEvent,{detail:{id:e,definition:this._buildDefinition()},bubbles:!0,composed:!0}))}_onCancel(){this.dispatchEvent(new CustomEvent(this._cancelEvent,{bubbles:!0,composed:!0}))}render(){let e=this.existingId?this._editTitleTemplate().replace("{name}",this._initialLabel()??this.existingId):this._addTitle();return d`
      <div class="modal" role="dialog" aria-modal="true">
        <h3>${e}</h3>
        <div class="field">
          <label for="label">${l(this.hass,"ui.name","Name")}</label>
          <input id="label" type="text" .value=${this._label} @input=${this._onLabelInput}
            placeholder=${this._namePlaceholder()} />
        </div>
        ${this._renderFields()}
        <div class="error">${this._error}</div>
        <div class="actions">
          <button @click=${this._onCancel}>${l(this.hass,"ui.cancel","Cancel")}</button>
          <button @click=${this._onSave}>${l(this.hass,"ui.save","Save")}</button>
        </div>
      </div>
    `}};h([f({attribute:!1})],Re.prototype,"hass",2),h([f({attribute:!1})],Re.prototype,"existingId",2),h([f({attribute:!1})],Re.prototype,"takenIds",2),h([x()],Re.prototype,"_label",2),h([x()],Re.prototype,"_error",2);var zt=class extends Re{constructor(){super(...arguments);this.initial={from:{kind:"time",hh:9,mm:0},to:{kind:"time",hh:17,mm:0},label:null};this._def=this.initial}connectedCallback(){super.connectedCallback(),this._def=this.initial}get _saveEvent(){return"period-save"}get _cancelEvent(){return"period-cancel"}_addTitle(){return l(this.hass,"ui.period_modal_add_title","Add custom period")}_editTitleTemplate(){return l(this.hass,"ui.period_modal_edit_title",'Edit "{name}"')}_namePlaceholder(){return l(this.hass,"ui.name_placeholder","e.g. Wind down")}_initialLabel(){return this.initial.label??(this.existingId?Ie(this.hass,this.existingId,{}):null)}_onFromChange(e){e.stopPropagation(),this._def={...this._def,from:e.detail.value}}_onToChange(e){e.stopPropagation(),this._def={...this._def,to:e.detail.value}}_renderFields(){return d`
      <div class="row">
        <label style="min-width: 3em;">${l(this.hass,"ui.from_label","From")}</label>
        <ambience-time-endpoint .hass=${this.hass} .value=${this._def.from} @value-changed=${this._onFromChange}></ambience-time-endpoint>
      </div>
      <div class="row">
        <label style="min-width: 3em;">${l(this.hass,"ui.to_label","To")}</label>
        <ambience-time-endpoint .hass=${this.hass} .value=${this._def.to} @value-changed=${this._onToChange}></ambience-time-endpoint>
      </div>
    `}_validateDef(){return""}_buildDefinition(){return{from:this._def.from,to:this._def.to,label:this._label.trim()||null}}};zt.styles=[Vi,C`
      .row { display: flex; align-items: center; gap: 0.5rem; }
    `],h([f({attribute:!1})],zt.prototype,"initial",2),h([x()],zt.prototype,"_def",2),zt=h([P("ambience-period-edit-modal")],zt);function od(r,n){if(r.kind==="time")return`${String(r.hh).padStart(2,"0")}:${String(r.mm).padStart(2,"0")}`;let e=we(n,r.anchor);if(r.offset_min===0)return e;let t=Math.abs(r.offset_min),i=t%60===0?`${t/60}${l(n,"ui.unit_hour_abbr","h")}`:`${t}${l(n,"ui.unit_min_abbr","m")}`;return`${e}${r.offset_min<0?"-":"+"}${i}`}var mr=class extends Oe{_list(){return Ln(this.hass)}async _save(n,e){await Qo(this.hass,n,e)}_label(n,e){return Ie(this.hass,n,e)}_formatDef(n){return`${od(n.from,this.hass)} \u2192 ${od(n.to,this.hass)}`}_headingKey(){return["ui.periods_heading","Periods"]}_addKey(){return["ui.add_custom_period","+ Add custom period"]}_renderModal(){let n=this._modal;return n.mode==="edit"?d`<ambience-period-edit-modal
        .hass=${this.hass}
        .existingId=${n.id}
        .initial=${n.initial}
        .takenIds=${this._takenIds()}
        @period-save=${this._onModalSave}
        @period-cancel=${this._onModalCancel}
      ></ambience-period-edit-modal>`:n.mode==="add"?d`<ambience-period-edit-modal
        .hass=${this.hass}
        .takenIds=${this._takenIds()}
        @period-save=${this._onModalSave}
        @period-cancel=${this._onModalCancel}
      ></ambience-period-edit-modal>`:d``}};mr=h([P("ambience-time-of-day-config")],mr);var ft=class extends Re{constructor(){super(...arguments);this.initial={min:0,max:100,label:null};this._min=null;this._max=null}connectedCallback(){super.connectedCallback(),this._min=this.initial.min??null,this._max=this.initial.max??null}get _saveEvent(){return"lux-range-save"}get _cancelEvent(){return"lux-range-cancel"}_addTitle(){return l(this.hass,"ui.lux_modal_add_title","Add custom lux range")}_editTitleTemplate(){return l(this.hass,"ui.lux_modal_edit_title",'Edit "{name}"')}_namePlaceholder(){return l(this.hass,"ui.lux_name_placeholder","e.g. Gloomy")}_initialLabel(){return this.initial.label??(this.existingId?rt(this.hass,this.existingId,{}):null)}_onMinInput(e){let t=e.target.value;this._min=t===""?null:Number(t)}_onMaxInput(e){let t=e.target.value;this._max=t===""?null:Number(t)}_renderFields(){return d`
      <div class="row">
        <div class="field">
          <label for="min">${l(this.hass,"ui.lux_min_label","Min (lx)")}</label>
          <input id="min" type="number" min="0" step="1" .value=${this._min==null?"":String(this._min)}
            @input=${this._onMinInput} placeholder=${l(this.hass,"ui.lux_min_placeholder","0")} />
        </div>
        <div class="field">
          <label for="max">${l(this.hass,"ui.lux_max_label","Max (lx)")}</label>
          <input id="max" type="number" min="0" step="1" .value=${this._max==null?"":String(this._max)}
            @input=${this._onMaxInput} placeholder=${l(this.hass,"ui.lux_max_placeholder","\u221E")} />
        </div>
      </div>
    `}_validateDef(){return this._min==null&&this._max==null?l(this.hass,"ui.lux_error_need_bound","Enter a min, a max, or both."):zs(this._min,this._max,this.hass)??""}_buildDefinition(){let e={label:this._label.trim()||null};return this._min!=null&&(e.min=this._min),this._max!=null&&(e.max=this._max),e}};ft.styles=[Vi,C`
      .row { display: flex; gap: 1rem; }
      .row .field { flex: 1; }
    `],h([f({attribute:!1})],ft.prototype,"initial",2),h([x()],ft.prototype,"_min",2),h([x()],ft.prototype,"_max",2),ft=h([P("ambience-lux-edit-modal")],ft);var _r=class extends Oe{_list(){return Tn(this.hass)}async _save(n,e){await Jo(this.hass,n,e)}_label(n,e){return rt(this.hass,n,e)}_formatDef(n){return as(n.min,n.max,"any")}_headingKey(){return["ui.lux_heading","Lux ranges"]}_addKey(){return["ui.add_custom_lux_range","+ Add custom lux range"]}_renderModal(){let n=this._modal;return n.mode==="edit"?d`<ambience-lux-edit-modal
        .hass=${this.hass}
        .existingId=${n.id}
        .initial=${n.initial}
        .takenIds=${this._takenIds()}
        @lux-range-save=${this._onModalSave}
        @lux-range-cancel=${this._onModalCancel}
      ></ambience-lux-edit-modal>`:n.mode==="add"?d`<ambience-lux-edit-modal
        .hass=${this.hass}
        .takenIds=${this._takenIds()}
        @lux-range-save=${this._onModalSave}
        @lux-range-cancel=${this._onModalCancel}
      ></ambience-lux-edit-modal>`:d``}};_r=h([P("ambience-lux-config")],_r);var vt=class extends L{constructor(){super(...arguments);this._config={workday_sensor:null,workday_calendar:null};this._error=""}async connectedCallback(){super.connectedCallback(),be(this);try{this._config=await Ci(this.hass)}catch(e){this._error=z(this.hass,e)}}async _save(e){this._config=e;try{await Zo(this.hass,e.workday_sensor,e.workday_calendar),this._error=""}catch(t){this._error=z(this.hass,t);return}window.dispatchEvent(new CustomEvent("ambience-conditions-changed"))}_onSensorChange(e){this._save({...this._config,workday_sensor:e.detail.value||null})}_onCalendarChange(e){this._save({...this._config,workday_calendar:e.detail.value||null})}render(){let e=this._error?d`<p style="color: var(--error-color, #d32f2f)">${this._error}</p>`:"";return d`
      ${e}
      <div class="row">
        <label>${l(this.hass,"ui.workday_sensor","Workday sensor")}</label>
        ${ji(this.hass,"workday_sensor",this._config.workday_sensor,{entity:{integration:"workday",domain:"binary_sensor"}},"binary_sensor.workday",t=>this._onSensorChange({detail:{value:t}}))}
      </div>
      <div class="row">
        <label>${l(this.hass,"ui.workday_calendar","Workday calendar")}</label>
        ${ji(this.hass,"workday_calendar",this._config.workday_calendar,{entity:{integration:"workday",domain:"calendar"}},"calendar.workday",t=>this._onCalendarChange({detail:{value:t}}))}
      </div>
    `}};vt.styles=C`
    :host { display: block; }
    .row { margin-bottom: 0.75rem; }
    label { display: block; font-weight: 600; margin-bottom: 0.25rem; }
  `,h([f({attribute:!1})],vt.prototype,"hass",2),h([x()],vt.prototype,"_config",2),h([x()],vt.prototype,"_error",2),vt=h([P("ambience-day-config")],vt);var lu=["clear-night","cloudy","fog","hail","lightning","lightning-rainy","partlycloudy","pouring","rainy","snowy","snowy-rainy","sunny","windy","windy-variant","exceptional"],yt=class extends L{constructor(){super(...arguments);this._config={entity:null,groups:[]};this._expanded=new Set}async connectedCallback(){super.connectedCallback(),be(this),this._config=await Ei(this.hass)}async _persist(){await Xo(this.hass,this._config.entity,this._config.groups),window.dispatchEvent(new CustomEvent("ambience-conditions-changed"))}_onEntityChange(e){this._config={...this._config,entity:e.detail.value||null},this._persist()}_nextGroupId(e){let t=new Set(e.map(i=>i.id));for(let i=1;i<=e.length+1;i++){let s=`group_${i}`;if(!t.has(s))return s}return`group_${e.length+1}`}_addGroup(){let e=this._nextGroupId(this._config.groups);this._config={...this._config,groups:[...this._config.groups,{id:e,label:"",conditions:[]}]},this._expanded=new Set([...this._expanded,e]),this._persist()}_toggleExpand(e){let t=new Set(this._expanded);t.has(e)?t.delete(e):t.add(e),this._expanded=t}_updateGroup(e,t){this._config={...this._config,groups:this._config.groups.map((i,s)=>s===e?{...i,...t}:i)},this._persist()}_removeGroup(e){let t=this._config.groups[e];if(this._config={...this._config,groups:this._config.groups.filter((i,s)=>s!==e)},t){let i=new Set(this._expanded);i.delete(t.id),this._expanded=i}this._persist()}_conditionsSchema(){return[{name:"conditions",selector:{select:{multiple:!0,mode:"dropdown",options:lu.map(e=>({value:e,label:Gt(this.hass,e)}))}}}]}_renderConditions(e,t){if(customElements.get("ha-form"))return d`<ha-form
        .hass=${this.hass}
        .schema=${this._conditionsSchema()}
        .data=${{conditions:t.conditions}}
        .computeLabel=${()=>""}
        @value-changed=${s=>{s.stopPropagation(),this._updateGroup(e,{conditions:s.detail.value.conditions??[]})}}
      ></ha-form>`;let i=t.conditions.map(s=>Gt(this.hass,s));return d`<span class="conditions-list">${i.join(", ")}</span>`}_renderGroup(e,t){let i=this._expanded.has(t.id),s=t.conditions.map(a=>Gt(this.hass,a)).join(", ");return d`
      <div class="group">
        <div class="group-header" @click=${()=>this._toggleExpand(t.id)}>
          <span class="chevron ${i?"open":""}">▶</span>
          <span class="label">${t.label}</span>
          <span class="codes">${s}</span>
          <button
            class="icon"
            title=${l(this.hass,"ui.title_delete","Delete")}
            @click=${a=>{a.stopPropagation(),this._removeGroup(e)}}
          >✕</button>
        </div>
        ${i?d`<div class="body" @click=${a=>a.stopPropagation()}>
              <input
                .value=${t.label}
                aria-label=${t.label}
                @change=${a=>this._updateGroup(e,{label:a.target.value})}
              />
              ${this._renderConditions(e,t)}
            </div>`:""}
      </div>
    `}render(){return d`
      <div class="row">
        <label class="section">${l(this.hass,"ui.weather_entity","Weather entity")}</label>
        ${ji(this.hass,"entity",this._config.entity,{entity:{domain:"weather"}},"weather.home",e=>this._onEntityChange({detail:{value:e}}))}
      </div>

      <h4>${l(this.hass,"ui.groups","Groups")}</h4>
      ${this._config.groups.map((e,t)=>this._renderGroup(t,e))}
      <button class="add" @click=${()=>this._addGroup()}>
        ${l(this.hass,"ui.add_group","+ Add group")}
      </button>
    `}};yt.styles=C`
    :host { display: block; }
    .row { margin-bottom: 0.75rem; }
    label.section { display: block; font-weight: 600; margin-bottom: 0.25rem; }
    h4 { margin: 1rem 0 0.5rem 0; font-size: 0.95em; }
    .group {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 4px;
      padding: 0.5rem 0.75rem;
      margin-bottom: 0.5rem;
    }
    .group-header {
      display: flex; gap: 0.5rem; align-items: center;
      cursor: pointer; user-select: none;
    }
    .chevron {
      color: var(--secondary-text-color, #888);
      font-size: 0.7em; transition: transform 0.15s ease;
      width: 0.8em; flex: 0 0 auto;
    }
    .chevron.open { transform: rotate(90deg); }
    .group-header .label { font-weight: 500; flex: 0 0 auto; min-width: 6rem; }
    .group-header .codes {
      flex: 1; color: var(--secondary-text-color, #888); font-size: 0.9em;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .body { padding: 0.5rem 0 0.25rem 1.5rem; }
    .body input {
      width: 100%; padding: 0.25rem 0.5rem; margin-bottom: 0.4rem;
      border: 1px solid var(--divider-color, #ccc); border-radius: 4px;
      background: var(--card-background-color, #fff); color: inherit;
      box-sizing: border-box;
    }
    .conditions-list {
      display: block; color: var(--secondary-text-color, #888);
      font-size: 0.9em; padding: 0.15rem 0;
    }
    button.icon {
      background: none; border: none; padding: 0.2rem 0.4rem; cursor: pointer;
      color: var(--secondary-text-color); font-size: 1em;
      flex: 0 0 auto;
    }
    button.add {
      background: transparent; border: 1px dashed var(--divider-color, #ccc);
      padding: 0.4rem 0.75rem; border-radius: 4px; cursor: pointer;
      color: var(--primary-text-color, inherit);
    }
  `,h([f({attribute:!1})],yt.prototype,"hass",2),h([x()],yt.prototype,"_config",2),h([x()],yt.prototype,"_expanded",2),yt=h([P("ambience-weather-config")],yt);var ad={time_of_day:r=>d`<ambience-time-of-day-config .hass=${r}></ambience-time-of-day-config>`,lux:r=>d`<ambience-lux-config .hass=${r}></ambience-lux-config>`,day:r=>d`<ambience-day-config .hass=${r}></ambience-day-config>`,weather:r=>d`<ambience-weather-config .hass=${r}></ambience-weather-config>`},du=new Set(Object.keys(ad)),bt=class extends L{constructor(){super(...arguments);this._conditions=[];this._error=""}async connectedCallback(){super.connectedCallback();try{this._conditions=await En(this.hass)}catch(e){this._error=z(this.hass,e)}}render(){let e=this._conditions.filter(t=>du.has(t.name)).slice().sort((t,i)=>i.priority-t.priority);return d`
      <div class="tab-heading">
        <span>${l(this.hass,"ui.settings_tab_conditions","Conditions")}</span>
        <ambience-help .hass=${this.hass} .text=${l(this.hass,"ui.help_conditions_tab","Conditions are the inputs scenes match on (time of day, presence, weather, \u2026). A scene wins when all its conditions pass.")} .docPath=${"reference/conditions"}></ambience-help>
      </div>
      ${this._error?d`<p class="error">${this._error}</p>`:""}
      ${e.map(t=>d`
        <ambience-condition-card .hass=${this.hass} .conditionName=${t.name} .conditionDescription=${t.description}>
          ${ad[t.name]?.(this.hass)??d``}
        </ambience-condition-card>
      `)}
    `}};bt.styles=C`
    :host { display: block; }
    .error { color: var(--error-color, #d32f2f); }
    .tab-heading {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-weight: 600;
      margin-bottom: 0.6rem;
    }
  `,h([f({attribute:!1})],bt.prototype,"hass",2),h([x()],bt.prototype,"_conditions",2),h([x()],bt.prototype,"_error",2),bt=h([P("ambience-conditions-settings")],bt);function ld(r,n){let e=r?.config?.components;return Array.isArray(e)&&e.includes(n)}var cu="fado",uu="https://my.home-assistant.io/redirect/hacs_repository/?owner=clintongormley&repository=ha-fado",Z=class extends L{constructor(){super(...arguments);this._actions=[];this._services=[];this._schemas={};this._fieldSchemas={};this._addSchema=[];this._serviceById=new Map;this._availableServices=[];this._expanded=new Set;this._adding=!1;this._loadError=null;this._saveError=null;this._loaded=!1;this._fadoNoticeDismissed=!1;this._installId=null;this._editingDefault=null;this._editingOriginalValue=void 0;this._editingOriginalHad=!1;this._drag=new ti(this,(e,t)=>{let i=[...this._actions],[s]=i.splice(e,1);i.splice(t,0,s),this._actions=i,this._autoSave()});this._onDocPointerDown=e=>{if(!this._adding&&this._editingDefault===null)return;let t=e.composedPath(),i=t.some(s=>s instanceof Element&&Z._OVERLAY_TAG_RE.test(s.localName));this._collapseAddFormOnClickAway(t,i),this._cancelEditingDefaultOnClickAway(t,i)}}_collapseAddFormOnClickAway(e,t){if(!this._adding)return;let i=this.shadowRoot?.querySelector(".add-row");!(i&&e.includes(i))&&!t&&(this._adding=!1)}_cancelEditingDefaultOnClickAway(e,t){if(this._editingDefault===null)return;let i=this.shadowRoot?.querySelector(`.field-row-editor[data-editing-key="${this._editingDefault}"]`);(!i||!e.includes(i))&&!t&&this._cancelEditingDefault()}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this._onDocPointerDown),customElements.get("ha-service-picker")||customElements.whenDefined("ha-service-picker").then(()=>this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this._onDocPointerDown)}_startEditingDefault(e,t){let s=this._actions.find(a=>a.id===e)?.defaults??{};this._editingOriginalHad=t in s,this._editingOriginalValue=s[t],this._editingDefault=`${e}:${t}`}_saveEditingDefault(){this._editingDefault=null,this._editingOriginalValue=void 0,this._editingOriginalHad=!1,this._autoSave()}_cancelEditingDefault(){let e=this._editingDefault;if(e){let t=e.indexOf(":"),i=e.slice(0,t),s=e.slice(t+1);this._actions=this._actions.map(a=>{if(a.id!==i)return a;let c={...a.defaults??{}};return this._editingOriginalHad?c[s]=this._editingOriginalValue:delete c[s],{...a,defaults:c}})}this._editingDefault=null,this._editingOriginalValue=void 0,this._editingOriginalHad=!1}async firstUpdated(){await this._reload()}willUpdate(e){if(e.has("_actions")||e.has("_schemas")){let t={};for(let i of this._actions){let s=this._schemas[i.id];if(s)for(let[a,c]of Object.entries(s.fields))t[`${i.id}:${a}`]=[{name:a,selector:si(c.selector),required:!1}]}this._fieldSchemas=t}if(e.has("_services")&&(this._serviceById=new Map(this._services.map(t=>[t.id,t]))),e.has("_actions")||e.has("_services")){let t=new Set(this._actions.map(i=>i.id));this._availableServices=this._services.filter(i=>!t.has(i.id)),this._addSchema=[{name:"service",selector:{select:{options:this._availableServices.map(i=>({value:i.id,label:this._addOptionLabel(i.id)})),custom_value:!0,mode:"dropdown",sort:!0}}}]}}async _reload(){this._loadError=null;try{let[e,t,i]=await Promise.all([Si(this.hass),Ko(this.hass),An(this.hass)]);this._actions=e,this._services=t,this._installId=i,this._fadoNoticeDismissed=Ho(i)}catch(e){this._loadError=z(this.hass,e);return}await Promise.all(this._actions.map(e=>this._ensureSchema(e.id))),this._loaded=!0}async _ensureSchema(e){if(!(e in this._schemas))try{let t=await st(this.hass,e);this._schemas={...this._schemas,[e]:t}}catch{this._schemas={...this._schemas,[e]:null}}}_setShowInEditor(e,t,i){this._actions=this._actions.map(s=>{if(s.id!==e)return s;let a=new Set(s.visible_fields??[]);return i?a.add(t):a.delete(t),{...s,visible_fields:[...a]}}),this._autoSave()}_setDefault(e,t,i){if(i===void 0){this._clearDefault(e,t);return}this._actions=this._actions.map(s=>s.id!==e?s:{...s,defaults:{...s.defaults??{},[t]:i}})}_clearDefault(e,t){this._actions=this._actions.map(i=>{if(i.id!==e)return i;let s={...i.defaults??{}};return delete s[t],{...i,defaults:s}})}_setLabel(e,t){this._actions=this._actions.map(i=>i.id===e?{...i,label:t}:i)}_toggleExpand(e){this._expanded.has(e)?this._expanded=new Set:(this._expanded=new Set([e]),this._ensureSchema(e))}async _addService(e){if(e&&this._services.some(t=>t.id===e)){if(this._actions.some(t=>t.id===e)){this._expanded=new Set([e]),this._adding=!1;return}await this._ensureSchema(e),this._actions=[...this._actions,{id:e,label:this._labelForService(e),visible_fields:[],defaults:{}}],this._expanded=new Set([e]),this._adding=!1,this._autoSave()}}_removeService(e){this._actions=this._actions.filter(i=>i.id!==e);let t=new Set(this._expanded);t.delete(e),this._expanded=t,this._autoSave()}async _autoSave(){this._saveError=null;try{await Vo(this.hass,this._actions),window.dispatchEvent(new CustomEvent("ambience-exposed-actions-changed"))}catch(e){this._saveError=z(this.hass,e)}}render(){return this._loadError!==null?d`
        <div class="error">${this._loadError}</div>
        <button @click=${()=>this._reload()}>${l(this.hass,"ui.retry","Retry")}</button>
      `:this._loaded?d`
      <section>
        <div class="section-heading">
          <span>${l(this.hass,"ui.settings_tab_actions","Actions")}</span>
          <ambience-help .hass=${this.hass} .text=${l(this.hass,"ui.help_actions_tab","Actions are the service calls a scene runs. Define them here so scenes can reuse them.")} .docPath=${"reference/actions"}></ambience-help>
        </div>
        ${this._renderFadoNotice()}
        ${this._saveError?d`<div class="error">${this._saveError}</div>`:""}
        ${this._actions.map((e,t)=>this._renderCard(e,t))}
        ${this._renderAdd()}
      </section>
    `:d`<div>${l(this.hass,"ui.loading","Loading\u2026")}</div>`}_renderFadoNotice(){return this._fadoNoticeDismissed||ld(this.hass,cu)?"":d`
      <ambience-banner
        data-test="fado-notice"
        icon="mdi:lightbulb-on-outline"
        hint
        .ctaLabel=${l(this.hass,"ui.fado_notice_cta","Install Fado")}
        .ctaHref=${uu}
        .dismissLabel=${l(this.hass,"ui.dismiss","Dismiss")}
        @banner-dismiss=${()=>this._dismissFadoNotice()}
      >
        <strong>${l(this.hass,"ui.fado_notice_title","Recommended: install Fado Light Fader")}</strong>
        <span>${l(this.hass,"ui.fado_notice_body","Fado adds smooth light fading for brightness, color, and color temperature \u2014 with automatic brightness restoration, UI autoconfiguration, and native transitions. It's in the Home Assistant Marketplace, and in HACS on older versions.")}</span>
      </ambience-banner>
    `}_dismissFadoNotice(){this._fadoNoticeDismissed=!0,Mo(this._installId)}_renderCard(e,t){let i=this._schemas[e.id],s=this._expanded.has(e.id);return d`
      <div
        class="card ${this._drag.over===t?"drag-over":""} ${this._drag.from===t?"dragging":""}"
        data-card
        data-service=${e.id}
        data-drag-index=${t}
      >
        <div
          class="card-header"
          data-toggle
          @click=${a=>{a.target.closest("ha-input, input, button.remove, .drag-handle")||this._toggleExpand(e.id)}}
        >
          <span
            class="drag-handle"
            data-drag-handle
            title=${l(this.hass,"ui.drag_to_reorder","Drag to reorder")}
            @pointerdown=${a=>this._drag.start(t,a)}
            @click=${a=>a.stopPropagation()}
          >⠿</span>
          <span class="toggle-arrow">${s?"\u25BE":"\u25B8"}</span>
          ${s?d`
                <strong>${e.id}</strong>
                <ha-input
                  class="header-label-input"
                  data-label-input
                  placeholder=${l(this.hass,"ui.action_label_placeholder","Label (optional)")}
                  .value=${e.label}
                  @input=${a=>{a.stopPropagation(),this._setLabel(e.id,a.target.value)}}
                  @keydown=${a=>{a.key==="Enter"&&(a.preventDefault(),a.stopPropagation(),a.currentTarget.blur(),this._autoSave(),this._expanded=new Set)}}
                  @blur=${()=>{this._autoSave()}}
                  @click=${a=>a.stopPropagation()}
                ></ha-input>
              `:d`
                <span class="header-label-display">${e.label?.trim()||this._labelForService(e.id)}</span>
                <span class="header-service-id">(${e.id})</span>
              `}
          <button
            class="remove"
            data-remove
            title=${l(this.hass,"ui.remove","Remove")}
            @click=${a=>{a.stopPropagation(),this._removeService(e.id)}}
          >✖</button>
        </div>
        ${s?this._renderBody(e,i):""}
      </div>
    `}_renderBody(e,t){return d`
      <div class="body">
        ${this._renderFieldsSection(e,t)}
      </div>
    `}_renderFieldsSection(e,t){if(t===null)return d`<p class="body-help warning">
        ${l(this.hass,"ui.service_unavailable","Service not available in this HA instance.")}
      </p>`;if(t===void 0)return d`<p class="body-help">${l(this.hass,"ui.loading","Loading\u2026")}</p>`;let i=Object.entries(t.fields).slice().sort(([s],[a])=>s.localeCompare(a));return i.length===0?d`<p class="body-help">
        ${l(this.hass,"ui.service_has_no_fields","This service has no fields.")}
      </p>`:d`
      <p class="body-help">
        ${l(this.hass,"ui.actions_field_help_show","Tick a checkbox to make a field editable per scene.")}
        <ambience-help .hass=${this.hass} .text=${l(this.hass,"ui.help_show_in_scene_editor","Show this field in the scene editor so each scene can set it. Leave off to send a fixed default instead.")}></ambience-help>
        ${l(this.hass,"ui.actions_field_help_default","Set a default to pre-fill it.")}
        <ambience-help .hass=${this.hass} .text=${l(this.hass,"ui.help_set_default","A value sent automatically when the action runs. Scenes can override it if the field is also shown in the editor.")}></ambience-help>
      </p>
      ${i.map(([s,a])=>this._renderFieldRow(e,s,a))}
    `}_formatDefaultSummary(e){return e==null?"":typeof e=="object"?JSON.stringify(e):String(e)}_defaultUnitSuffix(e,t){let i=this._schemas[e]?.fields?.[t];if(!i||typeof i!="object")return"";let s=Zn(i.selector);return s?` ${s}`:""}_renderFieldRow(e,t,i){let s=(e.visible_fields??[]).includes(t),a=t in(e.defaults??{}),c=`${e.id}:${t}`,p=this._editingDefault===c;return d`
      <div class="field-row">
        <!-- Row 1: [checkbox] [name] [default summary] -->
        <div class="field-row-main">
          <div class="checkbox-cell">
            <input
              type="checkbox"
              data-show-in-editor=${t}
              title=${l(this.hass,"ui.show_in_scene_editor","Show in scene editor")}
              .checked=${s}
              @change=${m=>this._setShowInEditor(e.id,t,m.target.checked)}
            />
          </div>
          <span class="name">
            ${i.name||re(t)}
            ${i.name?d` <small class="field-id">(${t})</small>`:""}
            ${i.description?d` <small>— ${i.description}</small>`:""}
          </span>
          <div class="summary-cell">
            ${p?d`<span class="summary-cell-editing">${l(this.hass,"ui.editing","Editing\u2026")}</span>`:a?d`<button
                    class="default-summary"
                    data-default-summary=${t}
                    @click=${m=>{m.stopPropagation(),this._startEditingDefault(e.id,t)}}
                  >${l(this.hass,"ui.default_prefix","Default: ")}${this._formatDefaultSummary(e.defaults?.[t])}${this._defaultUnitSuffix(e.id,t)}</button>`:d`<button
                    class="set-default-btn"
                    data-set-default=${t}
                    @click=${m=>{m.stopPropagation(),this._startEditingDefault(e.id,t)}}
                  >+ ${l(this.hass,"ui.set_default","Set default")}</button>`}
          </div>
        </div>
        <!-- Row 2: full editor (only when editing) -->
        ${p?d`<div
              class="field-row-editor"
              data-editing-key=${c}
            >
              <div class="editor-line">
                <div class="default-editor">${this._renderDefaultEditor(e,t,i)}</div>
                <button
                  class="clear-default"
                  data-clear-default=${t}
                  title=${l(this.hass,"ui.clear_default","Clear default")}
                  @click=${m=>{m.stopPropagation(),this._clearDefault(e.id,t),this._saveEditingDefault()}}
                >✕</button>
              </div>
              <div class="editor-actions">
                <button
                  class="cancel-default"
                  data-cancel-default=${t}
                  @click=${m=>{m.stopPropagation(),this._cancelEditingDefault()}}
                >${l(this.hass,"ui.cancel","Cancel")}</button>
                <button
                  class="save-default"
                  data-save-default=${t}
                  @click=${m=>{m.stopPropagation(),this._saveEditingDefault()}}
                >${l(this.hass,"ui.save","Save")}</button>
              </div>
            </div>`:""}
      </div>
    `}_renderDefaultEditor(e,t,i){let s=e.defaults?.[t],a=this._fieldSchemas[`${e.id}:${t}`]??[];return customElements.get("ha-form")?d`<ha-form
        .hass=${this.hass}
        .schema=${a}
        .data=${{[t]:s??""}}
        .computeLabel=${()=>""}
        @value-changed=${c=>{c.stopPropagation(),this._setDefault(e.id,t,c.detail.value[t])}}
      ></ha-form>`:d`<input
      data-default-value=${t}
      .value=${s==null?"":String(s)}
      @input=${c=>this._setDefault(e.id,t,c.target.value)}
    />`}_renderAdd(){return this._adding?d`<div class="add-row">
      ${this._renderAddPicker()}
      <button data-action="cancel-add" @click=${()=>{this._adding=!1}}>
        ${l(this.hass,"ui.cancel","Cancel")}
      </button>
    </div>`:d`<div class="add-row">
        <button class="add" data-action="add" @click=${()=>{this._adding=!0}}>
          + ${l(this.hass,"ui.add_action_button","Add action")}
        </button>
      </div>`}_labelForService(e){return this._serviceById.get(e)?.name?.trim()||yn(e)}_addOptionLabel(e){return`${this._labelForService(e)} (${e})`}_renderAddPicker(){return customElements.get("ha-service-picker")?d`<ha-service-picker
        class="add-picker"
        data-add-service-picker
        .hass=${this.hass}
        @value-changed=${e=>{e.stopPropagation();let t=e.detail.value;t&&this._addService(t)}}
      ></ha-service-picker>`:customElements.get("ha-form")?d`<ha-form
        class="add-picker"
        data-add-service-form
        .hass=${this.hass}
        .schema=${this._addSchema}
        .data=${{service:""}}
        .computeLabel=${()=>l(this.hass,"ui.pick_service","Pick a service")}
        @value-changed=${e=>{e.stopPropagation();let t=e.detail.value.service;t&&this._addService(t)}}
      ></ha-form>`:d`<select
      data-add-service
      @change=${e=>this._addService(e.target.value)}
    >
      <option value="">— ${l(this.hass,"ui.pick_service","Pick a service")} —</option>
      ${this._availableServices.map(e=>d`<option value=${e.id}>${this._addOptionLabel(e.id)}</option>`)}
    </select>`}};Z.styles=[C`
    :host { display: block; }
    .card {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      margin-bottom: 0.5rem;
      padding: 0.5rem 0.75rem;
      background: var(--card-background-color, #fff);
    }
    .card.drag-over {
      border-color: var(--primary-color, #03a9f4);
    }
    .card.dragging {
      opacity: 0.8;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
      position: relative;
      z-index: 1000;
    }
    .card-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
    }
    .drag-handle {
      flex: 0 0 auto;
      cursor: grab;
      color: var(--secondary-text-color, #888);
      user-select: none;
      font-size: 1rem;
      line-height: 1;
      /* Pointer-Events drag handle: stop the browser from panning/scrolling
         when a drag begins on a touchscreen. */
      touch-action: none;
    }
    .drag-handle:active {
      cursor: grabbing;
    }
    .card-header:hover .drag-handle {
      color: var(--primary-text-color, inherit);
    }
    .card-header:hover .toggle-arrow {
      color: var(--primary-color, #03a9f4);
    }
    .toggle-arrow {
      flex: 0 0 auto;
      font-size: 0.95rem;
      color: var(--primary-text-color, inherit);
      user-select: none;
    }
    .card-header strong {
      flex: 0 0 auto;
      font-family: var(--code-font-family, monospace);
      font-size: 0.9rem;
    }
    /* Collapsed: label (primary) + "(service.id)" (secondary, monospace) */
    .header-label-display {
      flex: 0 0 auto;
      font-weight: 600;
      color: var(--primary-text-color, inherit);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .header-service-id {
      flex: 1;
      font-family: var(--code-font-family, monospace);
      font-size: 0.85rem;
      color: var(--secondary-text-color, #888);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    /* ha-input for the label when expanded */
    .header-label-input {
      flex: 1;
      /* Prevent click-on-input from propagating to the header toggle */
    }
    .card-header button.remove {
      flex: 0 0 auto;
      background: transparent;
      border: 1px solid transparent;
      cursor: pointer;
      color: var(--secondary-text-color, #888);
      padding: 0.15rem 0.3rem;
      font-size: 0.9rem;
    }
    .card-header button.remove:hover { color: var(--error-color, #d33); }
    .body {
      margin-top: 0.5rem;
      border-top: 1px dashed var(--divider-color, #e0e0e0);
      padding-top: 0.5rem;
      /* Indent so field names align under the service id in the header.
         Arrow glyph (≈1ch) + gap (0.5rem) ≈ 1.5rem total. */
      padding-left: 1.5rem;
    }
    .body-help {
      font-size: 0.85rem;
      color: var(--secondary-text-color, #888);
      margin: 0 0 0.5rem 0;
    }
    /* Two-row field layout */
    .field-row {
      padding: 0.35rem 0;
      border-bottom: 1px dotted var(--divider-color, #eee);
    }
    .field-row:last-child { border-bottom: none; }
    .field-row-main {
      display: grid;
      grid-template-columns: min-content 1fr auto;
      gap: 0.5rem;
      align-items: center;
    }
    .field-row-main .checkbox-cell {
      display: flex;
      align-items: center;
      /* Align the checkbox with the field name's first line, not the
         vertical centre of a multi-line label/description. */
      align-self: flex-start;
    }
    .field-row-main .name {
      color: var(--primary-text-color, inherit);
    }
    .field-row-main .name small {
      color: var(--secondary-text-color, #888);
      font-weight: normal;
    }
    .field-row-main .summary-cell {
      justify-self: start;
    }
    /* The collapsed-summary pill / set-default button */
    .set-default-btn {
      background: transparent;
      border: 1px dashed var(--divider-color, #ccc);
      color: var(--secondary-text-color, #888);
      cursor: pointer;
      padding: 0.2rem 0.5rem;
      border-radius: 3px;
      font: inherit;
      font-size: 0.85rem;
    }
    button.default-summary {
      background: var(--secondary-background-color, #f5f5f5);
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 3px;
      color: var(--primary-text-color, inherit);
      cursor: pointer;
      font: inherit;
      font-size: 0.85rem;
      padding: 0.2rem 0.5rem;
      white-space: nowrap;
    }
    button.default-summary:hover {
      border-color: var(--primary-color, #03a9f4);
      color: var(--primary-color, #03a9f4);
    }
    /* Row 2: the full editor — thin bordered box, no filled background */
    .field-row-editor {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      background: transparent;
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 4px;
      margin: 0.5rem 0;
    }
    .field-row-editor .editor-line {
      display: flex;
      align-items: center;
      gap: 0.3rem;
    }
    .field-row-editor .editor-line .default-editor {
      flex: 1;
    }
    .field-row-editor .editor-actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.4rem;
    }
    .field-row-editor button.clear-default {
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color, #888);
      font-size: 1rem;
      padding: 0 0.25rem;
      line-height: 1;
      flex: 0 0 auto;
    }
    .field-row-editor button.clear-default:hover {
      color: var(--error-color, #c62828);
    }
    .field-row-editor button.save-default {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color, #03a9f4);
      padding: 0.2rem 0.5rem;
      font-size: 0.85rem;
      flex: 0 0 auto;
    }
    .field-row-editor button.cancel-default {
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color, #888);
      padding: 0.2rem 0.3rem;
      font-size: 0.85rem;
      flex: 0 0 auto;
      text-decoration: underline;
    }
    .field-row-editor button.cancel-default:hover {
      color: var(--primary-text-color, inherit);
    }
    .summary-cell-editing {
      color: var(--secondary-text-color, #888);
      font-size: 0.85rem;
      font-style: italic;
    }
    .field-row input[data-default-value] {
      width: 100%;
      box-sizing: border-box;
      padding: 0.25rem 0.4rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 3px;
      background: transparent;
      color: var(--primary-text-color, inherit);
      font: inherit;
    }
    .add-row {
      margin: 0.75rem 0;
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }
    /* Let the HA-native picker (ha-service-picker / ha-form) fill the row so
       its dropdown aligns under a full-width field rather than a narrow one. */
    .add-row .add-picker {
      flex: 1;
      min-width: 0;
    }
    .error {
      color: var(--error-color, #d33);
      margin: 0.5rem 0;
    }
    select, button {
      padding: 0.3rem 0.6rem;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 3px;
      background: transparent;
      color: var(--primary-text-color, inherit);
      font: inherit;
      cursor: pointer;
    }
    /* Primary "Add action" button — filled blue, matching the scenes list. */
    button.add {
      background: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      padding: 0.5rem 1rem;
      border-radius: 4px;
    }
    .section-heading {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-weight: 600;
      margin-bottom: 0.6rem;
    }
  `],Z._OVERLAY_TAG_RE=/vaadin|combo-box|overlay|listbox|menu|mwc-|md-/i,h([f({attribute:!1})],Z.prototype,"hass",2),h([x()],Z.prototype,"_actions",2),h([x()],Z.prototype,"_services",2),h([x()],Z.prototype,"_schemas",2),h([x()],Z.prototype,"_fieldSchemas",2),h([x()],Z.prototype,"_addSchema",2),h([x()],Z.prototype,"_expanded",2),h([x()],Z.prototype,"_adding",2),h([x()],Z.prototype,"_loadError",2),h([x()],Z.prototype,"_saveError",2),h([x()],Z.prototype,"_loaded",2),h([x()],Z.prototype,"_fadoNoticeDismissed",2),h([x()],Z.prototype,"_editingDefault",2),h([x()],Z.prototype,"_editingOriginalValue",2),h([x()],Z.prototype,"_editingOriginalHad",2),Z=h([P("ambience-actions-settings")],Z);var de=class extends Error{constructor(n){super(n),this.name="ImportError"}};function fr(r){return typeof r=="object"&&r!==null&&!Array.isArray(r)}function hu(r){if(!fr(r))throw new de("`scope` must be an object with a `kind`.");let n=r.kind;if(n==="house")return{kind:"house"};if(n==="area"||n==="floor"){if(typeof r.id!="string"||r.id==="")throw new de(`A ${n} scope needs a non-empty \`id\`.`);return{kind:n,id:r.id}}throw new de("`scope.kind` must be one of: area, floor, house.")}function pu(r){if(!Array.isArray(r))throw new de("`scenes` must be a list.");return r.map((n,e)=>{if(!fr(n))throw new de(`Scene ${e+1} must be an object.`);if(typeof n.category!="string"||n.category==="")throw new de(`Scene ${e+1} is missing a \`category\`.`);return n})}function mu(r){if(r!==void 0){if(!fr(r)||typeof r.id!="string"||r.id==="")throw new de("`category` must be an object with a non-empty `id`.");return r}}function dd(r){let n;try{n=ir(r)}catch(i){throw new de(`Could not parse YAML/JSON: ${i.message}`)}if(!fr(n))throw new de("Import must be a YAML/JSON object (an `ambience_import` block).");let e=Number(n.ambience_import);if(n.ambience_import===void 0||!Number.isFinite(e)||e<1)throw new de("Missing or invalid `ambience_import` marker \u2014 is this an Ambience import block?");if(e>1)throw new de(`This is import format v${e}, but this Ambience only understands v1 \u2014 update Ambience.`);let t=n.mode??"merge";if(t!=="merge"&&t!=="replace")throw new de("`mode` must be `merge` or `replace`.");return{ambience_import:e,scope:hu(n.scope),category:mu(n.category),mode:t,scenes:pu(n.scenes)}}function Ws(r){return`${r.category}\0${(r.name??"").trim().toLowerCase()}`}function gr(r){return r.name??"(unnamed)"}function cd(r,n,e){let t=new Set(e.map(E=>E.id)),i=r.category?.id,s=r.category&&!t.has(r.category.id)?r.category:null,a=new Set(t);i&&a.add(i);let c=[...new Set(r.scenes.map(E=>E.category).filter(E=>!a.has(E)))],p=n.scenes??[],m=[],_=[],y=[],k;if(r.mode==="replace"){let E=new Set(r.scenes.map(H=>H.category));for(let H of p)E.has(H.category)&&y.push(gr(H));k=p.filter(H=>!E.has(H.category));for(let H of r.scenes)m.push(gr(H)),k.push(H)}else{k=p.map(H=>({...H}));let E=new Map(k.map((H,O)=>[Ws(H),O]));for(let H of r.scenes){let te=(H.name??"").trim()!==""?E.get(Ws(H)):void 0;te!==void 0?(k[te]=H,_.push(gr(H))):(E.set(Ws(H),k.length),k.push(H),m.push(gr(H)))}}return{scope:r.scope,mode:r.mode,newCategory:s,unknownCategories:c,adds:m,updates:_,removes:y,resultConfig:{...n,scenes:k}}}var _u=ei("reference/ai/mcp-server"),gu=ei("reference/ai/download-and-paste"),fu=`${Zr}/issues/new`,Se=class extends L{constructor(){super(...arguments);this.text="";this.error=null;this.preview=null;this.categories=[];this.busy=!1;this.done=null}async _download(){try{await ga(this.hass),this.error=null}catch(e){this.error=z(this.hass,e)}}async _onFile(e){let t=e.target,i=t.files?.[0];if(t.value="",!!i){this.error=null,this.done=null,this.preview=null;try{this.text=await i.text()}catch(s){this.error=z(this.hass,s);return}await this._doPreview()}}async _doPreview(){this.done=null;try{let e=dd(this.text),[t,i]=await Promise.all([va(this.hass,e.scope),Ve(this.hass)]);this.categories=i,this.preview=cd(e,t,i),this.error=null}catch(e){this.preview=null,this.error=e instanceof de?e.message:z(this.hass,e)}}async _confirm(){let e=this.preview;if(!(!e||e.unknownCategories.length>0||this.busy)){this.busy=!0,this.error=null;try{await fa(this.hass,e.resultConfig),e.newCategory&&await Pn(this.hass,[...this.categories,e.newCategory]),await ya(this.hass,e.scope,e.resultConfig,{action:"import",scene_name:null},{minimisePins:!0}),window.dispatchEvent(new CustomEvent("ambience-config-imported")),e.newCategory&&window.dispatchEvent(new CustomEvent("ambience-categories-changed")),this.done=l(this.hass,"ui.import_done","Imported successfully."),this.preview=null,this.text=""}catch(t){this.error=z(this.hass,t)}finally{this.busy=!1}}}_list(e,t){return t.length===0?I:d`<div>${e}<ul>${t.map(i=>d`<li>${i}</li>`)}</ul></div>`}_renderPreview(e){let t=e.scope.kind==="house"?e.scope.kind:`${e.scope.kind} ${e.scope.id}`;return d`
      <div class="preview-panel">
        <div class="target">${l(this.hass,"ui.import_target","Target")}: ${t} · ${e.mode}</div>
        ${e.newCategory?d`<div class="new-category">${l(this.hass,"ui.import_new_category","New category to create")}: ${e.newCategory.name}</div>`:I}
        ${e.unknownCategories.length>0?d`<div class="error unknown">${l(this.hass,"ui.import_unknown_categories","Unknown categories (create them first)")}: ${e.unknownCategories.join(", ")}</div>`:I}
        ${this._list(l(this.hass,"ui.import_adds","Add"),e.adds)}
        ${this._list(l(this.hass,"ui.import_updates","Update"),e.updates)}
        ${this._list(l(this.hass,"ui.import_removes","Remove"),e.removes)}
        <button
          class="confirm"
          ?disabled=${this.busy||e.unknownCategories.length>0}
          @click=${()=>this._confirm()}
        >
          ${l(this.hass,"ui.import_confirm","Import")}
        </button>
      </div>
    `}render(){return d`
      <div class="header">
        <span class="title">${l(this.hass,"ui.import_title","Author & fix scenes with AI")}</span>
        <span class="pill beta">${l(this.hass,"ui.import_beta","Beta")}</span>
      </div>
      <section class="path card">
        <div class="section-heading">
          <span>${l(this.hass,"ui.import_mcp_title","Author live with the MCP server")}</span>
          <span class="pill recommended"
            >${l(this.hass,"ui.import_mcp_recommended","Recommended")}</span
          >
        </div>
        <div class="section-body">
          <p>${l(this.hass,"ui.import_mcp_desc","Install the MCP server for the fastest authoring and editing experience with Claude Code or Claude Desktop.")}</p>
          <p>
            <a class="help-link" href=${_u} target="_blank" rel="noopener noreferrer"
              >${l(this.hass,"ui.import_mcp_link","Set up the MCP server")}</a
            >
          </p>
        </div>
      </section>
      <hr class="path-divider" />
      <section class="path">
        <div class="section-heading">${l(this.hass,"ui.import_paste_title","Alternatively, download and paste into any AI")}</div>
        <ol class="steps">
        <li>
          <div class="step-title">${l(this.hass,"ui.import_step1","Install the skill or plugin once")}</div>
          <div class="step-body">
            ${l(this.hass,"ui.import_step1_desc","Add the Ambience AI pack to your AI to teach it about Ambience.")}
            <a class="help-link" href=${gu} target="_blank" rel="noopener noreferrer"
              >${l(this.hass,"ui.import_help_link","Install & usage guide")}</a
            >
          </div>
        </li>
        <li>
          <div class="step-title">${l(this.hass,"ui.import_step2","Download your AI bundle")}</div>
          <div class="step-body">
            ${l(this.hass,"ui.import_step2_desc","The bundle contains a snapshot of your areas, entities and exposed actions (location data redacted) for the AI to author against. Upload it to the AI with your request.")}
          </div>
          <button class="download" @click=${()=>this._download()}>
            ${l(this.hass,"ui.import_download_bundle","Download AI bundle")}
          </button>
        </li>
        <li>
          <div class="step-title">${l(this.hass,"ui.import_step3","Upload the result")}</div>
          <div class="step-body">
            ${l(this.hass,"ui.import_step3_desc","Upload the YAML or JSON file the AI gives you. It will show you a preview before any changes are made, and you can always revert them with the Undo button.")}
          </div>
          <input
            class="file"
            type="file"
            accept=".yaml,.yml,.json,.txt"
            @change=${e=>this._onFile(e)}
          />
        </li>
      </ol>
      </section>
      ${this.error?d`<div class="error">${this.error}</div>`:I}
      ${this.preview?this._renderPreview(this.preview):I}
      ${this.done?d`<div class="done">${this.done}</div>`:I}
      <div class="feedback card">
        <div class="fb-title">${l(this.hass,"ui.import_feedback_title","Can you do better than the AI?")}</div>
        <div class="fb-body">
          ${l(this.hass,"ui.import_feedback_body","If the AI gives you bad advice, share its suggestion, your corrected version, and a short note on what was wrong \u2014 it's used to improve the cookbook the AI learns from.")}
          <a class="fb-link" href=${fu} target="_blank" rel="noopener noreferrer"
            >${l(this.hass,"ui.import_feedback_link","Report it on GitHub")}</a
          >
        </div>
      </div>
    `}};Se.styles=C`
    :host { display: block; }
    .header { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.25rem; }
    .header .title { font-size: 1.1rem; font-weight: 500; }
    .pill {
      font-size: 0.7rem; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase;
      padding: 0.05rem 0.4rem; border-radius: 999px;
      color: var(--text-primary-color, #fff);
    }
    .pill.beta { background: var(--label-badge-yellow, #f4b400); }
    .pill.recommended { background: var(--primary-color, #03a9f4); }
    .help-link { color: var(--primary-color, #03a9f4); }
    .section-heading {
      display: flex; align-items: center; gap: 0.5rem;
      font-weight: 600; margin: 0 0 0.75rem;
    }
    .section-body { color: var(--secondary-text-color, #666); }
    .section-body p { margin: 0; }
    .section-body p + p { margin-top: 0.5rem; }
    hr.path-divider {
      border: none; border-top: 1px solid var(--divider-color, #e0e0e0);
      margin: 1.75rem 0;
    }
    .card {
      padding: 0.75rem 1rem; border-radius: 6px;
      background: var(--secondary-background-color, #f5f5f5);
      border: 1px solid var(--divider-color, #e0e0e0);
    }
    .feedback { margin-top: 1.5rem; }
    .feedback .fb-title { font-weight: 600; margin-bottom: 0.25rem; }
    .feedback .fb-body { color: var(--secondary-text-color, #666); }
    .feedback a { color: var(--primary-color, #03a9f4); }
    ol.steps { margin: 0.25rem 0 0; padding-left: 1.5rem; }
    ol.steps > li { margin-bottom: 1.1rem; }
    ol.steps > li::marker { font-weight: 600; color: var(--primary-text-color, inherit); }
    .step-title { font-weight: 600; margin-bottom: 0.2rem; }
    .step-body { color: var(--secondary-text-color, #666); margin-bottom: 0.45rem; }
    input.file { font: inherit; max-width: 100%; }
    button {
      background: var(--primary-color, #03a9f4); color: var(--text-primary-color, #fff);
      border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; font: inherit;
    }
    button[disabled] { opacity: 0.5; cursor: not-allowed; }
    .preview-panel {
      margin-top: 1rem; padding: 0.75rem;
      border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px;
    }
    .preview-panel ul { margin: 0.25rem 0 0.5rem 1.25rem; }
    .new-category { color: var(--primary-color, #03a9f4); }
    .error { color: var(--error-color, #d32f2f); margin-top: 0.5rem; }
    .done { color: var(--success-color, #43a047); margin-top: 0.5rem; }
    .target { color: var(--secondary-text-color, #666); margin-bottom: 0.5rem; }
  `,h([f({attribute:!1})],Se.prototype,"hass",2),h([x()],Se.prototype,"text",2),h([x()],Se.prototype,"error",2),h([x()],Se.prototype,"preview",2),h([x()],Se.prototype,"categories",2),h([x()],Se.prototype,"busy",2),h([x()],Se.prototype,"done",2),Se=h([P("ambience-import-config")],Se);var wt=class extends L{constructor(){super(...arguments);this._tab="categories"}willUpdate(e){e.has("initialTab")&&this.initialTab&&(this._tab=this.initialTab)}render(){return d`
      <nav>
        <button class=${this._tab==="categories"?"active":""} @click=${()=>{this._tab="categories"}}>
          <ha-icon icon="mdi:shape-outline"></ha-icon>${l(this.hass,"ui.settings_tab_categories","Categories")}
        </button>
        <button class=${this._tab==="conditions"?"active":""} @click=${()=>{this._tab="conditions"}}>
          <ha-icon icon="mdi:filter-variant"></ha-icon>${l(this.hass,"ui.settings_tab_conditions","Conditions")}
        </button>
        <button class=${this._tab==="actions"?"active":""} @click=${()=>{this._tab="actions"}}>
          <ha-icon icon="mdi:flash"></ha-icon>${l(this.hass,"ui.settings_tab_actions","Actions")}
        </button>
        <button class=${this._tab==="import"?"active":""} @click=${()=>{this._tab="import"}}>
          <ha-icon icon="mdi:creation"></ha-icon>${l(this.hass,"ui.settings_tab_import","AI")}
        </button>
        <button class=${this._tab==="ambience"?"active":""} @click=${()=>{this._tab="ambience"}}>
          <ha-icon icon="mdi:home-lightbulb"></ha-icon>${l(this.hass,"ui.settings_tab_ambience","Advanced")}
        </button>
      </nav>
      <div class="content">
        ${this._tab==="categories"?d`<ambience-categories-settings .hass=${this.hass}></ambience-categories-settings>`:this._tab==="conditions"?d`<ambience-conditions-settings .hass=${this.hass}></ambience-conditions-settings>`:this._tab==="actions"?d`<ambience-actions-settings .hass=${this.hass}></ambience-actions-settings>`:this._tab==="import"?d`<ambience-import-config .hass=${this.hass}></ambience-import-config>`:d`<ambience-ambience-settings .hass=${this.hass}></ambience-ambience-settings>`}
      </div>
    `}};wt.styles=C`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
    }
    /* HA-style tab bar: icon + label, primary-coloured active tab with an
       underline indicator, a single divider beneath the whole row. */
    nav {
      display: flex;
      flex-shrink: 0;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    nav button {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      background: transparent;
      border: none;
      border-bottom: 2px solid transparent;
      padding: 0.85rem 1rem;
      cursor: pointer;
      color: var(--secondary-text-color, #727272);
      font-size: 0.95rem;
      font-weight: 500;
      white-space: nowrap;
    }
    nav button:hover {
      color: var(--primary-text-color, inherit);
    }
    nav button.active {
      color: var(--primary-color, #03a9f4);
      border-bottom-color: var(--primary-color, #03a9f4);
    }
    nav button ha-icon {
      --mdc-icon-size: 22px;
    }
    .content {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      padding: 1rem;
      max-width: var(--ambience-content-max-width, 60rem);
      width: 100%;
      margin: 0 auto;
      box-sizing: border-box;
    }
  `,h([f({attribute:!1})],wt.prototype,"hass",2),h([f({attribute:!1})],wt.prototype,"initialTab",2),h([x()],wt.prototype,"_tab",2),wt=h([P("ambience-settings-view")],wt);var xt=class extends L{constructor(){super();this.open=!1;new gt(this,()=>this._close())}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){return this.open?d`
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        @click=${e=>e.stopPropagation()}
      >
        <div class="header">
          <h3>${l(this.hass,"ui.tab_settings","Settings")}</h3>
          <button class="close" @click=${this._close} aria-label=${l(this.hass,"ui.close","Close")}>✕</button>
        </div>
        <div class="body">
          <ambience-settings-view
            .hass=${this.hass}
            .initialTab=${this.initialTab}
          ></ambience-settings-view>
        </div>
      </div>
    `:I}};xt.styles=C`
    :host {
      display: none;
      position: fixed; inset: 0;
      align-items: center; justify-content: center;
      background: rgba(0, 0, 0, 0.45); z-index: 1000;
    }
    :host([open]) {
      display: flex;
    }
    .modal {
      background: var(--card-background-color, #fff);
      border-radius: 8px; padding: 1.5rem;
      max-width: 680px; width: 90%; height: 85vh;
      display: flex; flex-direction: column; gap: 1rem;
      overflow: hidden;
    }
    .header {
      display: flex; align-items: center; gap: 0.5rem;
    }
    .header h3 { margin: 0; flex: 1; }
    .close {
      padding: 0.25rem 0.5rem; cursor: pointer;
      border: none; background: none; font-size: 1.2rem;
      color: var(--secondary-text-color, #888);
      line-height: 1;
    }
    .body {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .body > ambience-settings-view { flex: 1; min-height: 0; }
  `,h([f({attribute:!1})],xt.prototype,"hass",2),h([f({type:Boolean,reflect:!0})],xt.prototype,"open",2),h([f({attribute:!1})],xt.prototype,"initialTab",2),xt=h([P("ambience-settings-modal")],xt);function vu(r){let n=r.indexOf("?");return n===-1?"":new URLSearchParams(r.slice(n+1)).get("fe")??""}var ud={runningFrontendHash(){return vu(import.meta.url)}};var yu={reload(){location.reload()}},Ki=class extends L{constructor(){super(...arguments);this._serverVersion=null;this._checked=!1}static{this.styles=C`
    :host {
      display: block;
    }
    .message {
      font-size: 1rem;
      line-height: 1.4;
      color: var(--primary-text-color, #212121);
    }
  `}willUpdate(e){this._checked||!e.has("hass")||!this.hass||(this._checked=!0,this._check())}async _check(){let e=ud.runningFrontendHash();if(!(!e||!this.hass))try{let{hash:t,version:i}=await Wo(this.hass);if(!t||t==="missing"||t===e)return;this._serverVersion=i}catch{}}render(){if(this._serverVersion===null)return I;let e=l(this.hass,"ui.version_update.message","Ambience {version} has been installed \u2014 reload to update.",{version:this._serverVersion}),t=l(this.hass,"ui.version_update.reload","Reload");return d`
      <ambience-banner
        data-test="version-banner"
        icon="mdi:update"
        hint
        .dismissible=${!1}
        .ctaLabel=${t}
        @banner-cta=${()=>yu.reload()}
      ><span class="message">${e}</span></ambience-banner>
    `}};h([f({attribute:!1})],Ki.prototype,"hass",2),h([x()],Ki.prototype,"_serverVersion",2);vn("ambience-version-banner",Ki);var Ot=class extends L{constructor(){super(...arguments);this._settingsOpen=!1;this._filterCategory=Sn();this._onOpenSettings=e=>{let t=e.detail?.tab;this._settingsTab=t,this._settingsOpen=!0};this._onFilterChanged=e=>{this._filterCategory=e.detail?.category??"",e.stopPropagation()}}static{this.styles=C`
    :host {
      display: block;
      height: 100%;
      /* Scroll container for the sticky header below. In the panel the outer
       host is 100vh; making this the scroller lets the header pin to the top. */
      overflow: auto;
      background: var(--ha-panel-background, var(--primary-background-color, #fafafa));
      color: var(--primary-text-color, #1d1d1d);
      font-family: var(--primary-font-family, system-ui, sans-serif);
    }
    header {
      /* Pinned to the top while the content scrolls beneath it. The :host is the
       scroll container (see the :host rule below), so sticky resolves against it.
       An opaque background + z-index keep scrolled content from showing through. */
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--ha-panel-toolbar-background, var(--primary-background-color, #fafafa));
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
      /* Establish a containment context so the logo/icon swap can respond to
       the header's own width regardless of the surrounding panel/card. */
      container-type: inline-size;
    }
    /* Header contents are capped to the content width and centred, tracking the
     same reading-column cap as the body below (the card overrides this var to
     fill its width). The in-flow group — the category filter plus the help (?)
     beside it — centres at the bar midpoint (so the filter sits a touch left of
     centre, balanced by the help on its right); the logo and cog are absolutely
     positioned at the edges so they never shift that centre. */
    .bar {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      /* Gap separates the category filter from the help (?) so it isn't jammed
         against the dropdown; the logo/cog are absolute, so it only spaces these
         two in-flow items. */
      gap: 0.6rem;
      max-width: var(--ambience-content-max-width, 60rem);
      margin: 0 auto;
      padding: 0.75rem 1rem;
    }
    /* Match HA's toolbar help icon size (the cog uses the same 24px). */
    .bar ambience-help {
      --ambience-help-size: 24px;
    }
    h1.brand {
      margin: 0;
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      /* visually replaced by the logo/icon; keep for document outline only */
      font-size: 0;
    }
    .brand .ambience-logo {
      display: block;
      height: 3rem;
      width: auto;
    }
    .brand .ambience-icon {
      display: none;
      height: 3rem;
      width: auto;
    }
    .settings-btn {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: none;
      border-radius: 50%;
      padding: 0.35rem;
      cursor: pointer;
      color: var(--secondary-text-color, #888);
      display: flex;
      align-items: center;
    }
    .settings-btn:hover {
      color: var(--primary-text-color, inherit);
      background: var(--secondary-background-color, #eee);
    }
    .settings-btn ha-icon {
      --mdc-icon-size: 24px;
    }
    /* Too narrow for the wordmark alongside the filter + cog: show the icon.
       The wordmark is pinned at the left (right edge ≈ 181px) and the filter is
       centred with a 18rem (≈252px) min-width, so the two collide once the
       header drops below ≈632px. Swap at 48rem (≈672px at HA's 14px root) to
       keep a ~20px gap before they touch. (NB rem here is ×14, not ×16.) */
    @container (max-width: 48rem) {
      .brand .ambience-logo {
        display: none;
      }
      .brand .ambience-icon {
        display: block;
      }
    }
  `}connectedCallback(){super.connectedCallback(),be(this),this.addEventListener("ambience-open-settings",this._onOpenSettings),this.addEventListener("ambience-filter-changed",this._onFilterChanged)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("ambience-open-settings",this._onOpenSettings),this.removeEventListener("ambience-filter-changed",this._onFilterChanged)}render(){let e={dark:!!this.hass.themes?.darkMode,title:l(this.hass,"ui.panel_title","Ambience")};return d`
      <ambience-version-banner .hass=${this.hass}></ambience-version-banner>
      <header>
        <div class="bar">
          <h1 class="brand">
            ${bo(e)}
            ${wo(e)}
          </h1>
          <ambience-category-filter .hass=${this.hass}></ambience-category-filter>
          <button
            class="settings-btn"
            @click=${()=>{this._settingsTab=void 0,this._settingsOpen=!0}}
            aria-label=${l(this.hass,"ui.tab_settings","Settings")}
            title=${l(this.hass,"ui.tab_settings","Settings")}
          ><ha-icon icon="mdi:cog"></ha-icon></button>
          <ambience-help .hass=${this.hass} .docPath=${"getting-started"}></ambience-help>
        </div>
      </header>
      <ambience-scopes-view
        .hass=${this.hass}
        .filterCategory=${this._filterCategory}
      ></ambience-scopes-view>
      <ambience-settings-modal
        .hass=${this.hass}
        .initialTab=${this._settingsTab}
        ?open=${this._settingsOpen}
        @close=${()=>{this._settingsOpen=!1}}
      ></ambience-settings-modal>
    `}};h([f({attribute:!1})],Ot.prototype,"hass",2),h([x()],Ot.prototype,"_settingsOpen",2),h([x()],Ot.prototype,"_settingsTab",2),h([x()],Ot.prototype,"_filterCategory",2);vn("ambience-frontend",Ot);export{Ot as AmbienceFrontend};
