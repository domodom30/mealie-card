const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap;let s=class{constructor(e,t,a){if(this._$cssResult$=!0,a!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const i=this.t;if(t&&void 0===e){const t=void 0!==i&&1===i.length;t&&(e=a.get(i)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&a.set(i,e))}return e}toString(){return this.cssText}};const r=(e,...t)=>{const a=1===e.length?e[0]:t.reduce((t,i,a)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[a+1],e[0]);return new s(a,e,i)},n=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,i))(t)})(e):e,{is:o,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:c,getOwnPropertySymbols:p,getPrototypeOf:_}=Object,h=globalThis,g=h.trustedTypes,u=g?g.emptyScript:"",m=h.reactiveElementPolyfillSupport,f=(e,t)=>e,v={toAttribute(e,t){switch(t){case Boolean:e=e?u:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},y=(e,t)=>!o(e,t),b={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),h.litPropertyMetadata??=new WeakMap;let w=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=b){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),a=this.getPropertyDescriptor(e,i,t);void 0!==a&&l(this.prototype,e,a)}}static getPropertyDescriptor(e,t,i){const{get:a,set:s}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:a,set(t){const r=a?.call(this);s?.call(this,t),this.requestUpdate(e,r,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??b}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const e=_(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const e=this.properties,t=[...c(e),...p(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(n(e))}else void 0!==e&&t.push(n(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const i=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((i,a)=>{if(t)i.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const t of a){const a=document.createElement("style"),s=e.litNonce;void 0!==s&&a.setAttribute("nonce",s),a.textContent=t.cssText,i.appendChild(a)}})(i,this.constructor.elementStyles),i}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),a=this.constructor._$Eu(e,i);if(void 0!==a&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:v).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(a):this.setAttribute(a,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,a=i._$Eh.get(e);if(void 0!==a&&this._$Em!==a){const e=i.getPropertyOptions(a),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:v;this._$Em=a;const r=s.fromAttribute(t,e.type);this[a]=r??this._$Ej?.get(a)??r,this._$Em=null}}requestUpdate(e,t,i,a=!1,s){if(void 0!==e){const r=this.constructor;if(!1===a&&(s=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??y)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:a,wrapped:s},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),!0!==s||void 0!==r)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===a&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,a=this[t];!0!==e||this._$AL.has(t)||void 0===a||this.C(t,void 0,i,a)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[f("elementProperties")]=new Map,w[f("finalized")]=new Map,m?.({ReactiveElement:w}),(h.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,k=e=>e,z=$.trustedTypes,x=z?z.createPolicy("lit-html",{createHTML:e=>e}):void 0,A="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,M="?"+S,I=`<${M}>`,R=document,T=()=>R.createComment(""),E=e=>null===e||"object"!=typeof e&&"function"!=typeof e,C=Array.isArray,j="[ \t\n\f\r]",D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,L=/-->/g,P=/>/g,O=RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,F=/"/g,V=/^(?:script|style|textarea|title)$/i,U=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),B=Symbol.for("lit-noChange"),H=Symbol.for("lit-nothing"),K=new WeakMap,q=R.createTreeWalker(R,129);function W(e,t){if(!C(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==x?x.createHTML(t):t}class G{constructor({strings:e,_$litType$:t},i){let a;this.parts=[];let s=0,r=0;const n=e.length-1,o=this.parts,[l,d]=((e,t)=>{const i=e.length-1,a=[];let s,r=2===t?"<svg>":3===t?"<math>":"",n=D;for(let t=0;t<i;t++){const i=e[t];let o,l,d=-1,c=0;for(;c<i.length&&(n.lastIndex=c,l=n.exec(i),null!==l);)c=n.lastIndex,n===D?"!--"===l[1]?n=L:void 0!==l[1]?n=P:void 0!==l[2]?(V.test(l[2])&&(s=RegExp("</"+l[2],"g")),n=O):void 0!==l[3]&&(n=O):n===O?">"===l[0]?(n=s??D,d=-1):void 0===l[1]?d=-2:(d=n.lastIndex-l[2].length,o=l[1],n=void 0===l[3]?O:'"'===l[3]?F:N):n===F||n===N?n=O:n===L||n===P?n=D:(n=O,s=void 0);const p=n===O&&e[t+1].startsWith("/>")?" ":"";r+=n===D?i+I:d>=0?(a.push(o),i.slice(0,d)+A+i.slice(d)+S+p):i+S+(-2===d?t:p)}return[W(e,r+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),a]})(e,t);if(this.el=G.createElement(l,i),q.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(a=q.nextNode())&&o.length<n;){if(1===a.nodeType){if(a.hasAttributes())for(const e of a.getAttributeNames())if(e.endsWith(A)){const t=d[r++],i=a.getAttribute(e).split(S),n=/([.?@])?(.*)/.exec(t);o.push({type:1,index:s,name:n[2],strings:i,ctor:"."===n[1]?X:"?"===n[1]?ee:"@"===n[1]?te:Y}),a.removeAttribute(e)}else e.startsWith(S)&&(o.push({type:6,index:s}),a.removeAttribute(e));if(V.test(a.tagName)){const e=a.textContent.split(S),t=e.length-1;if(t>0){a.textContent=z?z.emptyScript:"";for(let i=0;i<t;i++)a.append(e[i],T()),q.nextNode(),o.push({type:2,index:++s});a.append(e[t],T())}}}else if(8===a.nodeType)if(a.data===M)o.push({type:2,index:s});else{let e=-1;for(;-1!==(e=a.data.indexOf(S,e+1));)o.push({type:7,index:s}),e+=S.length-1}s++}}static createElement(e,t){const i=R.createElement("template");return i.innerHTML=e,i}}function Z(e,t,i=e,a){if(t===B)return t;let s=void 0!==a?i._$Co?.[a]:i._$Cl;const r=E(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),void 0===r?s=void 0:(s=new r(e),s._$AT(e,i,a)),void 0!==a?(i._$Co??=[])[a]=s:i._$Cl=s),void 0!==s&&(t=Z(e,s._$AS(e,t.values),s,a)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,a=(e?.creationScope??R).importNode(t,!0);q.currentNode=a;let s=q.nextNode(),r=0,n=0,o=i[0];for(;void 0!==o;){if(r===o.index){let t;2===o.type?t=new Q(s,s.nextSibling,this,e):1===o.type?t=new o.ctor(s,o.name,o.strings,this,e):6===o.type&&(t=new ie(s,this,e)),this._$AV.push(t),o=i[++n]}r!==o?.index&&(s=q.nextNode(),r++)}return q.currentNode=R,a}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,a){this.type=2,this._$AH=H,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Z(this,e,t),E(e)?e===H||null==e||""===e?(this._$AH!==H&&this._$AR(),this._$AH=H):e!==this._$AH&&e!==B&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>C(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==H&&E(this._$AH)?this._$AA.nextSibling.data=e:this.T(R.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,a="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=G.createElement(W(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===a)this._$AH.p(t);else{const e=new J(a,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=K.get(e.strings);return void 0===t&&K.set(e.strings,t=new G(e)),t}k(e){C(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,a=0;for(const s of e)a===t.length?t.push(i=new Q(this.O(T()),this.O(T()),this,this.options)):i=t[a],i._$AI(s),a++;a<t.length&&(this._$AR(i&&i._$AB.nextSibling,a),t.length=a)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=k(e).nextSibling;k(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class Y{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,a,s){this.type=1,this._$AH=H,this._$AN=void 0,this.element=e,this.name=t,this._$AM=a,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=H}_$AI(e,t=this,i,a){const s=this.strings;let r=!1;if(void 0===s)e=Z(this,e,t,0),r=!E(e)||e!==this._$AH&&e!==B,r&&(this._$AH=e);else{const a=e;let n,o;for(e=s[0],n=0;n<s.length-1;n++)o=Z(this,a[i+n],t,n),o===B&&(o=this._$AH[n]),r||=!E(o)||o!==this._$AH[n],o===H?e=H:e!==H&&(e+=(o??"")+s[n+1]),this._$AH[n]=o}r&&!a&&this.j(e)}j(e){e===H?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class X extends Y{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===H?void 0:e}}class ee extends Y{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==H)}}class te extends Y{constructor(e,t,i,a,s){super(e,t,i,a,s),this.type=5}_$AI(e,t=this){if((e=Z(this,e,t,0)??H)===B)return;const i=this._$AH,a=e===H&&i!==H||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==H&&(i===H||a);a&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class ie{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Z(this,e)}}const ae={I:Q},se=$.litHtmlPolyfillSupport;se?.(G,Q),($.litHtmlVersions??=[]).push("3.3.3");const re=globalThis;let ne=class extends w{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const a=i?.renderBefore??t;let s=a._$litPart$;if(void 0===s){const e=i?.renderBefore??null;a._$litPart$=s=new Q(t.insertBefore(T(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}};ne._$litElement$=!0,ne.finalized=!0,re.litElementHydrateSupport?.({LitElement:ne});const oe=re.litElementPolyfillSupport;oe?.({LitElement:ne}),(re.litElementVersions??=[]).push("4.2.2");const le={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:y},de=(e=le,t,i)=>{const{kind:a,metadata:s}=i;let r=globalThis.litPropertyMetadata.get(s);if(void 0===r&&globalThis.litPropertyMetadata.set(s,r=new Map),"setter"===a&&((e=Object.create(e)).wrapped=!0),r.set(i.name,e),"accessor"===a){const{name:a}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(a,s,e,!0,i)},init(t){return void 0!==t&&this.C(a,void 0,e,t),t}}}if("setter"===a){const{name:a}=i;return function(i){const s=this[a];t.call(this,i),this.requestUpdate(a,s,e,!0,i)}}throw Error("Unsupported decorator location: "+a)};function ce(e){return(t,i)=>"object"==typeof i?de(e,t,i):((e,t,i)=>{const a=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),a?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function pe(e){return ce({...e,state:!0,attribute:!1})}const _e=1,he=2,ge=6,ue=e=>(...t)=>({_$litDirective$:e,values:t});let me=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};const fe="important",ve=" !"+fe,ye=ue(class extends me{constructor(e){if(super(e),e.type!==_e||"style"!==e.name||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{const a=e[i];return null==a?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(e,[t]){const{style:i}=e.element;if(void 0===this.ft)return this.ft=new Set(Object.keys(t)),this.render(t);for(const e of this.ft)null==t[e]&&(this.ft.delete(e),e.includes("-")?i.removeProperty(e):i[e]=null);for(const e in t){const a=t[e];if(null!=a){this.ft.add(e);const t="string"==typeof a&&a.endsWith(ve);e.includes("-")||t?i.setProperty(e,t?a.slice(0,-11):a,t?fe:""):i[e]=a}}return B}}),be="mealie",we=9999,$e="view_recipe",ke="add_to_mealplan",ze="view_recipe",xe="edit_mealplan",Ae="none",Se={show_image:!1,show_rating:!1,show_servings:!1,show_prep_time:!0,show_total_time:!0,show_perform_time:!0,show_description:!1,show_categories:!1,show_tags:!1},Me="home",Ie={url:"",recipe_view:"dialog",mealie_group_slug:Me},Re={type:"custom:mealie-mealplan-card",entry_types:[],recipes_layout:"vertical",days_layout:"vertical",day_header_format:"long",day_offset:0,recipes_columns:2,days_columns:2,show_add_recipe_button:!0,show_random_button:!0,show_note_button:!0,show_navigation:!1,show_plan_shopping_button:!1,show_recipe_menu:!0,show_view_recipe_button:!0,show_shopping_list_button:!0,show_edit_mealplan_button:!0,show_delete_mealplan_button:!0,default_shopping_list_id:"",recipe_tap_action:ze,recipe_hold_action:xe,recipe_double_tap_action:Ae,...Se,...Ie},Te={type:"custom:mealie-recipe-card",result_limit:we,show_search:!1,show_favorites_only:!1,show_favorite:!1,show_import_button:!1,show_category_filters:!1,show_tag_filters:!1,show_surprise_button:!1,sort_by:"none",page_size:0,show_recipe_menu:!0,show_view_recipe_button:!0,show_add_to_mealplan_button:!0,show_shopping_list_button:!0,default_shopping_list_id:"",recipe_tap_action:$e,recipe_hold_action:ke,recipe_double_tap_action:Ae,...Se,...Ie},Ee={type:"custom:mealie-shopping-list-card",show_completed:!0,show_add_item:!0};function Ce(e,t){const i={...e};for(const e of Object.keys(t))i[e]=i[e]??t[e];return i}const je=["breakfast","lunch","dinner","side","dessert","drink","snack"],De=["none","name","rating","random"],Le=["below_image","beside_image","top","left","right","bottom"],Pe=["ingredients","instructions","notes","nutrition"],Oe=["small","medium","large"],Ne=["left","right","top"];class Fe extends Error{constructor(e,t){super(e),this.name="MealieActionError",this.translationKey=e,this.reason=t}get detail(){return this.reason instanceof Error?this.reason.message:""}}function Ve(e){const t=je.indexOf(e);return-1===t?je.length:t}async function Ue(e,t){try{return await t()}catch(t){throw t instanceof Fe?t:new Fe(e,t)}}async function Be(e,t){return t||async function(e){const t=await e.callWS({type:"config_entries/get",domain:be}),i=(t.find(e=>"loaded"===e.state)??t[0])?.entry_id;if(!i)throw new Fe("error.missing_config");return i}(e)}async function He(e,t,i,a,s){const r=await Be(e,a);return e.callService(be,t,{config_entry_id:r,...i},void 0,!1,s)}async function Ke(e,t,i,a){await He(e,t,i,a)}async function qe(e,t,i,a){const s=await He(e,t,i,a,!0);return s?.response??null}function We(e){return e?.recipe??null}function Ge(e){const t={date:e.date,entry_type:e.entryType};return e.recipeId?{...t,recipe_id:e.recipeId}:{...t,note_title:e.noteTitle,...e.noteText&&{note_text:e.noteText}}}function Ze(e,t={}){return Ue("error.error_loading",async()=>{const i={result_limit:t.resultLimit??we};t.search&&(i.search_terms=t.search);const a=await qe(e,"get_recipes",i,t.configEntryId);return a?.recipes?.items??[]})}function Je(e,t,i){return Ue("error.error_loading",async()=>We(await qe(e,"get_recipe",{recipe_id:t},i)))}function Qe(e,t){return Ue("error.error_adding_recipe",()=>Ke(e,"set_mealplan",Ge(t),t.configEntryId))}function Ye(e,t){return Ue("error.error_loading",()=>Ke(e,"add_recipe_to_shopping_list",{shopping_list_id:t.shoppingListId,recipe_id:t.recipeId,...void 0!==t.quantity&&{recipe_increment_quantity:t.quantity}},t.configEntryId))}async function Xe(e,t){const i=await e.callWS({type:"config/entity_registry/list"});return new Map(i.filter(e=>e.platform===be&&e.entity_id.startsWith("todo.")&&(!t||e.config_entry_id===t)).map(e=>[e.unique_id,e.entity_id]))}function et(e){return e.slice(e.lastIndexOf("_")+1)}function tt(e,t){const i=e.states[t]?.attributes.friendly_name;return"string"==typeof i?i:t}async function it(e,t){const i=await async function(e,t){if(!t.length||!e.services?.[be]?.get_shopping_list_items)return{};try{const i=await e.callService(be,"get_shopping_list_items",{},{entity_id:t},!1,!0);return i?.response??{}}catch{return{}}}(e,[...t.values()]);return[...t].map(([t,a])=>({id:et(t),name:i[a]?.name||tt(e,a),entity_id:a}))}function at(e,t,i,a={},s=!1){return e.callService("todo",t,a,{entity_id:i},!1,s)}function st(e,t,i){return Ue("error.error_updating_shopping_list",async()=>{await at(e,"add_item",t,{item:i})})}function rt(e){if(!e)return!1;try{const{protocol:t}=new URL(e);return"http:"===t||"https:"===t}catch{return!1}}function nt(e){return!!e&&e.startsWith("/")&&!e.startsWith("//")}function ot(e){return rt(e)||nt(e)}const lt=new WeakMap;function dt(e){let t=lt.get(e);return t||(t=function(e){const t=[ot(e.image_url)?e.image_url:void 0,e.url];return[...new Set(t.filter(e=>!!e))]}(e),lt.set(e,t)),t}function ct(e){window.open(e,"_blank","noopener,noreferrer")}var pt={name_mealplan:"Mealie Måltidsplan",description_mealplan:"Vis dagens måltider",name_recipes:"Mealie Opskrifter",description_recipes:"Vis dine opskrifter fra Mealie-instansen",view_recipe:"Vis opskrift",day_actions:"Dagens handlinger",recipe_actions:"Opskriftshandlinger",delete_mealplan:"Fjern fra plan",edit_mealplan:"Rediger måltidsplan",random_mealplan:"Tilfældigt måltid",name_shopping_list:"Mealie indkøbsliste",description_shopping_list:"Afkryds og tilføj varer på en Mealie-indkøbsliste",surprise_recipe:"Overrask mig",filter_recipes:"Filtrer opskrifter",show_filters:"Vis filtre",hide_filters:"Skjul filtre",clear_filters:"Ryd filtre",previous_period:"Forrige periode",next_period:"Næste periode",previous_page:"Forrige opskrifter",next_page:"Næste opskrifter"},_t={no_recipe:"Ingen opskrift",no_mealplan:"Intet måltid",today:"I dag",tomorrow:"I morgen",breakfast:"Morgenmad",lunch:"Frokost",dinner:"Aftensmad",side:"Tilbehør",dessert:"Dessert",drink:"Drik",snack:"Snack",search_placeholder:"Søg opskrifter...",retry:"Prøv igen"},ht={add_to_mealplan:"Tilføj til måltidsplan",add_recipe_to_mealplan:"Tilføj til måltidsplan",select_date:"Vælg en dato",select_meal_type:"Måltidstype",select_recipe:"Vælg en opskrift",view_as_list:"Listevisning",view_as_grid:"Gittervisning",recipe_added_success:"Opskrift tilføjet til plan",cancel:"Annuller",add:"Tilføj",mealplan_deleted_success:"Måltid fjernet fra plan",confirm_delete_title:"Fjern dette måltid?",confirm:"Bekræft",ingredients:"Ingredienser",instructions:"Vejledning",times:"Tider",prep_time:"Forberedelse",cooking_time:"Tilberedning",total_time:"Total",add_note_to_mealplan:"Tilføj en note",note_title:"Titel",note_text:"Note (valgfri)",note_added_success:"Note tilføjet til plan",servings:"Portioner",decrease_servings:"Færre portioner",increase_servings:"Flere portioner",edit_mealplan:"Rediger måltidsplan",mealplan_updated_success:"Måltidsplan opdateret",save:"Gem",add_favorite:"Tilføj til favoritter",remove_favorite:"Fjern fra favoritter",add_to_shopping_list:"Tilføj til indkøbsliste",select_shopping_list:"Vælg indkøbsliste",shopping_list_quantity:"Mængdemultiplikator",recipe_added_to_shopping_list:"Opskrift tilføjet til indkøbsliste",no_shopping_lists:"Ingen indkøbslister tilgængelige",no_ingredients:"Ingen ingredienser tilgængelige",next:"Næste",back:"Tilbage",select_all:"Vælg alle",import_recipe:"Importer opskrift",import_url:"Opskrift-URL",import_include_tags:"Inkluder tags",import:"Importer",recipe_imported_success:"Opskrift importeret",open_in_mealie:"Åbn i Mealie",start_cooking:"Start madlavningstilstand",exit_cooking:"Afslut madlavningstilstand",step:"Trin",previous_step:"Forrige",next_step:"Næste",step_ingredients:"Til dette trin",add_timer:"Timer",start_timer:"Start timer",rating_value:"{rating} ud af 5",not_rated:"Endnu ikke bedømt",dismiss_timer:"Luk timer",timer_done:"Timer færdig: {timer}",add_item:"Tilføj vare",item_name:"Ny vare",completed_items:"Udført",clear_completed:"Ryd udførte",remove_item:"Fjern vare",empty_shopping_list:"Indkøbslisten er tom",all_ingredients:"Alle ingredienser",recipe_source:"Kilde",notes:"Noter",nutrition:"Næringsindhold",calories:"Kalorier",fat:"Fedt",saturated_fat:"Mættet fedt",unsaturated_fat:"Umættet fedt",trans_fat:"Transfedt",carbohydrates:"Kulhydrater",sugar:"Sukker",fiber:"Kostfibre",protein:"Protein",sodium:"Natrium",cholesterol:"Kolesterol",recipe_yield:"Udbytte",replace_recipe:"Erstat opskrift",add_plan_to_shopping_list:"Tilføj madplanen til indkøbslisten",planned_recipes:"Planlagte opskrifter",plan_added_to_shopping_list:"{count} opskrifter tilføjet til indkøbslisten",add_ingredients_to_shopping_list:"Tilføj {count} ingredienser til listen",ingredients_added_to_shopping_list:"{count} ingredienser tilføjet til indkøbslisten",add_ingredient_to_shopping_list:"Tilføj 1 ingrediens til listen",ingredient_added_to_shopping_list:"1 ingrediens tilføjet til indkøbslisten"},gt={no_url:"Konfigurer Mealie URL for at aktivere billeder og opskriftslinks."},ut={no_integration:"Select a Mealie integration in the card settings",missing_config:"Fejl ved indlæsning af konfiguration",error_loading:"Fejl ved indlæsning af data",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Fejl ved sletning af måltid",error_updating_mealplan:"Fejl ved opdatering af måltidsplan",no_shopping_list:"Ingen Mealie-indkøbsliste fundet. Vælg en i kortets indstillinger",error_updating_shopping_list:"Fejl ved opdatering af indkøbslisten",timer_action_failed:"Handling ved timerens afslutning mislykkedes",favorites_unavailable:"Din Mealie-integration understøtter ikke favoritter. Alle opskrifter vises"},mt={integration:"Mealie integration",entry_types:"Måltidstyper der skal vises",loading:"Indlæser...",mealie_url:"Mealie URL",image_url:"Billed-URL eller lokal sti (valgfri)",number_of_recipes:"Antal opskrifter der skal vises",settings_recipes_card:"Visningskonfiguration",settings_infos:"Opskriftsinformation",settings_image:"Billede",settings_times:"Tider",settings_title_layout:"Layout",show_image:"Vis billede",show_rating:"Vis bedømmelse",show_favorite:"Vis favorit",show_servings:"Portioner & Mængde",show_description:"Vis beskrivelse",show_prep_time:"Vis forberedelsestid",show_cooking_time:"Vis tilberedningstid",show_total_time:"Vis total tid",layout_mode:"Visning",days_columns:"Kolonner med dage",recipes_columns:"Kolonner med måltider",layout_vertical:"Lodret",layout_horizontal:"Måltider side om side",layout_side_by_side:"Dage side om side",layout_days_and_meals_side_by_side:"Dage og måltider side om side",days_range:"Viste dage",days_range_helper:"Et tal (f.eks. 3 = om 3 dage) eller et interval (f.eks. 0-6 = i dag og de 6 følgende dage)",days_range_invalid:'"{value}" er ugyldig, så kortet viser i dag. Angiv et tal (f.eks. 3) eller et interval (f.eks. 0-6).',support_project:"Støt projektet",day_header_format:"Format for dagsoverskrift",day_header_format_long:"Fuld dato",day_header_format_short:"Forkortet måned",day_header_format_weekday:"Kun ugedag",show_search:"Søgelinje",show_favorites_only:"Kun favoritter",show_import_button:"Vis importknap",show_random_button:"Vis knap til tilfældig måltid",settings_meal_actions:"Måltidshandlinger",settings_recipe_actions:"Handlinger på opskrifter",show_add_recipe_button:"Vis knap Tilføj opskrift",show_note_button:"Vis knap Tilføj note",settings_recipe_view:"Åbning af opskrifter",settings_recipe_details:"Opskriftens indhold og layout",zone_below_image:"Under billedet",zone_beside_image:"Ved siden af billedet",zone_top:"Fuld bredde, over kolonnerne",zone_left:"Venstre kolonne",zone_right:"Højre kolonne",zone_bottom:"Fuld bredde, under kolonnerne",zone_empty:"Ingen elementer",move_up:"Flyt op",move_down:"Flyt ned",image_size:"Billedstørrelse",image_size_small:"Lille",image_size_medium:"Mellem",image_size_large:"Stor",image_position:"Billedets placering",image_position_left:"Venstre",image_position_right:"Højre",image_position_top:"Centreret øverst",collapsed_sections:"Afsnit foldet sammen ved åbning",content_max_width:"Indholdets maksimale bredde",reset_recipe_layout:"Gendan standardlayoutet",recipe_view:"Åbn opskriften i",recipe_view_dialog:"Dialog i kortet",recipe_view_webview:"Integreret Mealie-visning",recipe_view_browser:"Ny browserfane",recipe_tap_action:"Tryk på en opskrift",recipe_hold_action:"Langt tryk på en opskrift",recipe_double_tap_action:"Dobbelttryk på en opskrift",recipe_action_none:"Ingenting",settings_recipe_menu:"Menu ⋮",show_recipe_menu:"Vis knappen til menuen ⋮",mealie_group_slug:"Mealie-gruppe (slug)",settings_language:"Sprog",language:"Sprog",language_auto:"Automatisk (Home Assistant-sprog)",language_helper:"Tilsidesætter Home Assistant-sproget for dette kort, f.eks. for at bruge en regional variant som fr-CA.",shopping_list_entity:"Indkøbsliste",title:"Titel",show_completed:"Vis udførte varer",show_add_item:"Vis feltet til tilføjelse",settings_shopping_list_card:"Indstillinger for indkøbslistekort",show_categories:"Vis kategorier",show_tags:"Vis tags",show_category_filters:"Vis kategorifiltre",show_tag_filters:"Vis tag-filtre",show_surprise_button:"Vis overraskelsesknap",sort_by:"Sortér opskrifter",sort_none:"Mealie-rækkefølge",sort_name:"Navn",sort_rating:"Bedømmelse",sort_random:"Tilfældig",show_navigation:"Vis periodenavigation",show_plan_shopping_button:"Vis knap til at tilføje madplanen til indkøbslisten",settings_timers:"Timere",timer_done_action:"Handling når en timer slutter",timer_done_action_help:'Home Assistant-handling, der køres når en madlavningstimer slutter (TTS på en højttaler, notifikation…). I dens data: {timer} = varighed med ord ("5 sekunder"), {label} = navn på kortet, {step} = trinnummer, {recipe} = opskriftens navn.',page_size:"Opskrifter pr. side (0 = ingen sideopdeling)"},ft={hour:"time",hours:"timer",minute:"minut",minutes:"minutter",hour_short:"t",minute_short:"min",second:"sekund",seconds:"sekunder"},vt={cards:pt,common:_t,dialog:ht,info:gt,error:ut,editor:mt,time:ft},yt=Object.freeze({__proto__:null,cards:pt,common:_t,default:vt,dialog:ht,editor:mt,error:ut,info:gt,time:ft}),bt={name_mealplan:"Mealie Speiseplan",description_mealplan:"Heutige Mahlzeiten anzeigen",name_recipes:"Mealie Rezepte",description_recipes:"Zeigen Sie Ihre Rezepte von der Mealie-Instanz an",view_recipe:"Rezept anzeigen",day_actions:"Aktionen des Tages",recipe_actions:"Rezeptaktionen",delete_mealplan:"Aus dem Plan löschen",edit_mealplan:"Eintrag bearbeiten",random_mealplan:"Zufälliges Gericht",name_shopping_list:"Mealie Einkaufsliste",description_shopping_list:"Artikel einer Mealie-Einkaufsliste abhaken und hinzufügen",surprise_recipe:"Überrasch mich",filter_recipes:"Rezepte filtern",show_filters:"Filter anzeigen",hide_filters:"Filter ausblenden",clear_filters:"Filter zurücksetzen",previous_period:"Vorheriger Zeitraum",next_period:"Nächster Zeitraum",previous_page:"Vorherige Rezepte",next_page:"Nächste Rezepte"},wt={no_recipe:"Kein Rezept",no_mealplan:"Keine Mahlzeit",today:"Heute",tomorrow:"Morgen",breakfast:"Frühstück",lunch:"Mittagessen",dinner:"Abendessen",side:"Beilage",dessert:"Dessert",drink:"Getränk",snack:"Snack",search_placeholder:"Rezepte suchen...",retry:"Erneut versuchen"},$t={add_to_mealplan:"Zum Speiseplan hinzufügen",add_recipe_to_mealplan:"zum Speiseplan hinzufügen",select_date:"Datum auswählen",select_meal_type:"Mahlzeittyp",select_recipe:"Rezept auswählen",view_as_list:"Listenansicht",view_as_grid:"Rasteransicht",recipe_added_success:"Rezept zum Plan hinzugefügt",cancel:"Abbrechen",add:"Hinzufügen",mealplan_deleted_success:"Mahlzeit aus dem Plan entfernt",confirm_delete_title:"Diese Mahlzeit entfernen?",confirm:"Bestätigen",ingredients:"Zutaten",instructions:"Anleitung",times:"Zeiten",prep_time:"Vorbereitung",cooking_time:"Kochen",total_time:"Gesamt",add_note_to_mealplan:"Notiz hinzufügen",note_title:"Titel",note_text:"Notiz (optional)",note_added_success:"Notiz zum Plan hinzugefügt",servings:"Portionen",decrease_servings:"Weniger Portionen",increase_servings:"Mehr Portionen",edit_mealplan:"Eintrag bearbeiten",mealplan_updated_success:"Eintrag aktualisiert",save:"Speichern",add_favorite:"Zu Favoriten hinzufügen",remove_favorite:"Aus Favoriten entfernen",add_to_shopping_list:"Zur Einkaufsliste hinzufügen",select_shopping_list:"Einkaufsliste auswählen",shopping_list_quantity:"Mengenmultiplikator",recipe_added_to_shopping_list:"Rezept zur Einkaufsliste hinzugefügt",no_shopping_lists:"Keine Einkaufslisten verfügbar",no_ingredients:"Keine Zutaten verfügbar",next:"Weiter",back:"Zurück",select_all:"Alle auswählen",import_recipe:"Rezept importieren",import_url:"Rezept-URL",import_include_tags:"Tags einschließen",import:"Importieren",recipe_imported_success:"Rezept importiert",open_in_mealie:"In Mealie öffnen",start_cooking:"Kochmodus starten",exit_cooking:"Kochmodus beenden",step:"Schritt",previous_step:"Zurück",next_step:"Weiter",step_ingredients:"Für diesen Schritt",add_timer:"Timer",start_timer:"Timer starten",rating_value:"{rating} von 5",not_rated:"Noch nicht bewertet",dismiss_timer:"Timer schließen",timer_done:"Timer abgelaufen: {timer}",add_item:"Artikel hinzufügen",item_name:"Neuer Artikel",completed_items:"Erledigt",clear_completed:"Erledigte entfernen",remove_item:"Artikel entfernen",empty_shopping_list:"Die Einkaufsliste ist leer",all_ingredients:"Alle Zutaten",recipe_source:"Quelle",notes:"Notizen",nutrition:"Nährwerte",calories:"Kalorien",fat:"Fett",saturated_fat:"Gesättigte Fettsäuren",unsaturated_fat:"Ungesättigte Fettsäuren",trans_fat:"Transfette",carbohydrates:"Kohlenhydrate",sugar:"Zucker",fiber:"Ballaststoffe",protein:"Eiweiß",sodium:"Natrium",cholesterol:"Cholesterin",recipe_yield:"Ergibt",replace_recipe:"Rezept ersetzen",add_plan_to_shopping_list:"Essensplan zur Einkaufsliste hinzufügen",planned_recipes:"Geplante Rezepte",plan_added_to_shopping_list:"{count} Rezepte zur Einkaufsliste hinzugefügt",add_ingredients_to_shopping_list:"{count} Zutaten zur Liste hinzufügen",ingredients_added_to_shopping_list:"{count} Zutaten zur Einkaufsliste hinzugefügt",add_ingredient_to_shopping_list:"1 Zutat zur Liste hinzufügen",ingredient_added_to_shopping_list:"1 Zutat zur Einkaufsliste hinzugefügt"},kt={no_url:"Konfigurieren Sie die Mealie-URL, um Bilder und Rezeptlinks zu aktivieren."},zt={no_integration:"Select a Mealie integration in the card settings",missing_config:"Fehler beim Laden der Konfiguration",error_loading:"Fehler beim Laden der Daten",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Fehler beim Löschen der Mahlzeit",error_updating_mealplan:"Fehler beim Aktualisieren des Speiseplans",no_shopping_list:"Keine Mealie-Einkaufsliste gefunden. Wähle eine in den Karteneinstellungen aus",error_updating_shopping_list:"Fehler beim Aktualisieren der Einkaufsliste",timer_action_failed:"Aktion bei Timer-Ende fehlgeschlagen",favorites_unavailable:"Ihre Mealie-Integration unterstützt keine Favoriten. Es werden alle Rezepte angezeigt"},xt={integration:"Mealie integration",entry_types:"Anzuzeigende Mahlzeittypen",loading:"Wird geladen...",mealie_url:"Mealie URL",image_url:"Bild-URL oder lokaler Pfad (optional)",number_of_recipes:"Anzahl der anzuzeigenden Rezepte",settings_recipes_card:"Anzeigekonfiguration",settings_infos:"Rezeptinfos",settings_image:"Bild",settings_times:"Zeiten",settings_title_layout:"Layout",show_image:"Bild anzeigen",show_rating:"Bewertung anzeigen",show_favorite:"Favorit anzeigen",show_servings:"Portionen & Menge",show_description:"Beschreibung anzeigen",show_prep_time:"Vorbereitungszeit anzeigen",show_cooking_time:"Kochzeit anzeigen",show_total_time:"Gesamtzeit anzeigen",layout_mode:"Anordnung",days_columns:"Spalten für Tage",recipes_columns:"Spalten für Mahlzeiten",layout_vertical:"Vertikal",layout_horizontal:"Mahlzeiten nebeneinander",layout_side_by_side:"Tage nebeneinander",layout_days_and_meals_side_by_side:"Tage und Mahlzeiten nebeneinander",days_range:"Angezeigte Tage",days_range_helper:"Eine Zahl (z. B. 3 = in 3 Tagen) oder ein Bereich (z. B. 0-6 = heute und die 6 folgenden Tage)",days_range_invalid:"„{value}“ ist ungültig, daher zeigt die Karte den heutigen Tag. Gib eine Zahl (z. B. 3) oder einen Bereich (z. B. 0-6) ein.",support_project:"Projekt unterstützen",day_header_format:"Format der Tagesüberschrift",day_header_format_long:"Vollständiges Datum",day_header_format_short:"Abgekürzter Monat",day_header_format_weekday:"Nur Wochentag",show_search:"Suchleiste",show_favorites_only:"Nur Favoriten",show_import_button:"Import-Schaltfläche anzeigen",show_random_button:"Zufalls-Mahlzeit-Schaltfläche anzeigen",settings_meal_actions:"Mahlzeiten-Aktionen",settings_recipe_actions:"Aktionen für Rezepte",show_add_recipe_button:"Rezept-Button anzeigen",show_note_button:"Notiz-Button anzeigen",settings_recipe_view:"Öffnen von Rezepten",settings_recipe_details:"Inhalt und Layout des Rezepts",zone_below_image:"Unter dem Bild",zone_beside_image:"Neben dem Bild",zone_top:"Volle Breite, über den Spalten",zone_left:"Linke Spalte",zone_right:"Rechte Spalte",zone_bottom:"Volle Breite, unter den Spalten",zone_empty:"Keine Elemente",move_up:"Nach oben",move_down:"Nach unten",image_size:"Bildgröße",image_size_small:"Klein",image_size_medium:"Mittel",image_size_large:"Groß",image_position:"Bildposition",image_position_left:"Links",image_position_right:"Rechts",image_position_top:"Oben zentriert",collapsed_sections:"Beim Öffnen eingeklappte Abschnitte",content_max_width:"Maximale Inhaltsbreite",reset_recipe_layout:"Standardlayout wiederherstellen",recipe_view:"Rezept öffnen in",recipe_view_dialog:"Dialog in der Karte",recipe_view_webview:"Eingebettete Mealie-Ansicht",recipe_view_browser:"Neuer Browser-Tab",recipe_tap_action:"Tippen auf ein Rezept",recipe_hold_action:"Langes Drücken auf ein Rezept",recipe_double_tap_action:"Doppeltippen auf ein Rezept",recipe_action_none:"Nichts",settings_recipe_menu:"Menü ⋮",show_recipe_menu:"Schaltfläche für das Menü ⋮ anzeigen",mealie_group_slug:"Mealie-Gruppe (Slug)",settings_language:"Sprache",language:"Sprache",language_auto:"Automatisch (Home-Assistant-Sprache)",language_helper:"Überschreibt die Home-Assistant-Sprache für diese Karte, z. B. für eine regionale Variante wie fr-CA.",shopping_list_entity:"Einkaufsliste",title:"Titel",show_completed:"Erledigte Artikel anzeigen",show_add_item:"Eingabefeld zum Hinzufügen anzeigen",settings_shopping_list_card:"Einstellungen der Einkaufslisten-Karte",show_categories:"Kategorien anzeigen",show_tags:"Tags anzeigen",show_category_filters:"Kategoriefilter anzeigen",show_tag_filters:"Tag-Filter anzeigen",show_surprise_button:"Überraschungs-Button anzeigen",sort_by:"Rezepte sortieren",sort_none:"Mealie-Reihenfolge",sort_name:"Name",sort_rating:"Bewertung",sort_random:"Zufällig",show_navigation:"Zeitraum-Navigation anzeigen",show_plan_shopping_button:"Button zum Hinzufügen des Essensplans zur Einkaufsliste anzeigen",settings_timers:"Timer",timer_done_action:"Aktion bei Timer-Ende",timer_done_action_help:"Home-Assistant-Aktion, die beim Ablauf eines Koch-Timers ausgeführt wird (TTS auf einem Lautsprecher, Benachrichtigung…). In ihren Daten: {timer} = ausgeschriebene Dauer („5 Sekunden“), {label} = auf der Karte angezeigter Name, {step} = Schrittnummer, {recipe} = Rezeptname.",page_size:"Rezepte pro Seite (0 = keine Seitenaufteilung)"},At={hour:"Stunde",hours:"Stunden",minute:"Minute",minutes:"Minuten",hour_short:"Std",minute_short:"Min",second:"Sekunde",seconds:"Sekunden"},St={cards:bt,common:wt,dialog:$t,info:kt,error:zt,editor:xt,time:At},Mt=Object.freeze({__proto__:null,cards:bt,common:wt,default:St,dialog:$t,editor:xt,error:zt,info:kt,time:At}),It={name_mealplan:"Mealie Meal Plan",description_mealplan:"Display today's meals",name_recipes:"Mealie Recipes",description_recipes:"Display your recipes from Mealie instance",view_recipe:"View recipe",day_actions:"Day actions",recipe_actions:"Recipe actions",delete_mealplan:"Delete from plan",edit_mealplan:"Edit meal plan entry",random_mealplan:"Random meal",name_shopping_list:"Mealie Shopping List",description_shopping_list:"Check off and add items to a Mealie shopping list",surprise_recipe:"Surprise me",filter_recipes:"Filter recipes",show_filters:"Show filters",hide_filters:"Hide filters",clear_filters:"Clear filters",previous_period:"Previous period",next_period:"Next period",previous_page:"Previous recipes",next_page:"Next recipes"},Rt={no_recipe:"No recipe",no_mealplan:"No meal",today:"Today",tomorrow:"Tomorrow",breakfast:"Breakfast",lunch:"Lunch",dinner:"Dinner",side:"Side",dessert:"Dessert",drink:"Drink",snack:"Snack",search_placeholder:"Search recipes...",retry:"Retry"},Tt={add_to_mealplan:"Add to meal plan",add_recipe_to_mealplan:"Add to meal plan",select_date:"Select a date",select_meal_type:"Meal type",select_recipe:"Select a recipe",view_as_list:"List view",view_as_grid:"Grid view",recipe_added_success:"Recipe added to plan",cancel:"Cancel",add:"Add",mealplan_deleted_success:"Meal removed from plan",confirm_delete_title:"Remove this meal?",confirm:"Confirm",ingredients:"Ingredients",instructions:"Instructions",times:"Times",prep_time:"Preparation",cooking_time:"Cooking",total_time:"Total",add_note_to_mealplan:"Add a note",note_title:"Title",note_text:"Note (optional)",note_added_success:"Note added to plan",servings:"Servings",decrease_servings:"Decrease servings",increase_servings:"Increase servings",edit_mealplan:"Edit meal plan entry",mealplan_updated_success:"Meal plan entry updated",save:"Save",add_favorite:"Add to favorites",remove_favorite:"Remove from favorites",add_to_shopping_list:"Add to shopping list",select_shopping_list:"Select shopping list",shopping_list_quantity:"Quantity multiplier",recipe_added_to_shopping_list:"Recipe added to shopping list",no_shopping_lists:"No shopping lists available",no_ingredients:"No ingredients available",next:"Next",back:"Back",select_all:"Select all",import_recipe:"Import recipe",import_url:"Recipe URL",import_include_tags:"Include tags",import:"Import",recipe_imported_success:"Recipe imported",open_in_mealie:"Open in Mealie",start_cooking:"Start cooking mode",exit_cooking:"Exit cooking mode",step:"Step",previous_step:"Previous",next_step:"Next",step_ingredients:"For this step",add_timer:"Timer",start_timer:"Start timer",rating_value:"{rating} out of 5",not_rated:"Not rated yet",dismiss_timer:"Dismiss timer",timer_done:"Timer finished: {timer}",add_item:"Add item",item_name:"New item",completed_items:"Completed",clear_completed:"Clear completed",remove_item:"Remove item",empty_shopping_list:"The shopping list is empty",all_ingredients:"All ingredients",recipe_source:"Source",notes:"Notes",nutrition:"Nutrition",calories:"Calories",fat:"Fat",saturated_fat:"Saturated fat",unsaturated_fat:"Unsaturated fat",trans_fat:"Trans fat",carbohydrates:"Carbohydrates",sugar:"Sugar",fiber:"Fiber",protein:"Protein",sodium:"Sodium",cholesterol:"Cholesterol",recipe_yield:"Yield",replace_recipe:"Replace recipe",add_plan_to_shopping_list:"Add meal plan to shopping list",planned_recipes:"Planned recipes",plan_added_to_shopping_list:"{count} recipes added to the shopping list",add_ingredients_to_shopping_list:"Add {count} ingredients to the list",ingredients_added_to_shopping_list:"{count} ingredients added to the shopping list",add_ingredient_to_shopping_list:"Add 1 ingredient to the list",ingredient_added_to_shopping_list:"1 ingredient added to the shopping list"},Et={no_url:"Configure Mealie URL to enable images and recipe links."},Ct={no_integration:"Select a Mealie integration in the card settings",missing_config:"Error loading configuration",error_loading:"Error loading data",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Error deleting meal",error_updating_mealplan:"Error updating meal plan",no_shopping_list:"No Mealie shopping list found. Select one in the card settings",error_updating_shopping_list:"Error updating the shopping list",timer_action_failed:"Timer end action failed",favorites_unavailable:"Your Mealie integration does not support favorites. All recipes are displayed"},jt={integration:"Mealie integration",entry_types:"Meal types to display",loading:"Loading...",mealie_url:"Mealie URL",image_url:"Image URL or local path (optional)",number_of_recipes:"Number of recipes to display",settings_recipes_card:"Display configuration",settings_infos:"Recipe details",settings_image:"Image",settings_times:"Times",settings_title_layout:"Layout",show_image:"Show image",show_rating:"Show rating",show_favorite:"Favorite recipe",show_servings:"Serving & Quantity",show_description:"Show description",show_prep_time:"Show preparation time",show_cooking_time:"Show cooking time",show_total_time:"Show total time",layout_mode:"Layout",days_columns:"Day columns",recipes_columns:"Meal columns",layout_vertical:"Vertical",layout_horizontal:"Meals side by side",layout_side_by_side:"Days side by side",layout_days_and_meals_side_by_side:"Days and meals side by side",days_range:"Days shown",days_range_helper:"A number (e.g. 3 = 3 days from now) or a range (e.g. 0-6 = today and the next 6 days)",days_range_invalid:"“{value}” is not valid, so the card shows today. Enter a number (e.g. 3) or a range (e.g. 0-6).",support_project:"Support the project",day_header_format:"Day header format",day_header_format_long:"Full date",day_header_format_short:"Abbreviated month",day_header_format_weekday:"Weekday only",show_search:"Search bar",show_favorites_only:"Favorites only",show_import_button:"Show import button",show_random_button:"Show random meal button",settings_meal_actions:"Meal actions",settings_recipe_actions:"Recipe actions",show_add_recipe_button:"Show add recipe button",show_note_button:"Show add note button",settings_recipe_view:"Opening recipes",settings_recipe_details:"Recipe content and layout",zone_below_image:"Below the image",zone_beside_image:"Next to the image",zone_top:"Full width, above the columns",zone_left:"Left column",zone_right:"Right column",zone_bottom:"Full width, below the columns",zone_empty:"Nothing here",move_up:"Move up",move_down:"Move down",image_size:"Image size",image_size_small:"Small",image_size_medium:"Medium",image_size_large:"Large",image_position:"Image position",image_position_left:"Left",image_position_right:"Right",image_position_top:"Centred at the top",collapsed_sections:"Sections folded when opening",content_max_width:"Maximum content width",reset_recipe_layout:"Restore the default layout",recipe_view:"Open the recipe in",recipe_view_dialog:"Dialog inside the card",recipe_view_webview:"Embedded Mealie view",recipe_view_browser:"New browser tab",recipe_tap_action:"Tap on a recipe",recipe_hold_action:"Long press on a recipe",recipe_double_tap_action:"Double tap on a recipe",recipe_action_none:"Nothing",settings_recipe_menu:"⋮ menu",show_recipe_menu:"Show the ⋮ menu button",mealie_group_slug:"Mealie group (slug)",settings_language:"Language",language:"Language",language_auto:"Automatic (Home Assistant language)",language_helper:"Overrides the Home Assistant language for this card, e.g. to use a regional variant such as fr-CA.",shopping_list_entity:"Shopping list",title:"Title",show_completed:"Show completed items",show_add_item:"Show the add item field",settings_shopping_list_card:"Shopping list card settings",show_categories:"Show categories",show_tags:"Show tags",show_category_filters:"Show category filters",show_tag_filters:"Show tag filters",show_surprise_button:"Show surprise button",sort_by:"Sort recipes",sort_none:"Mealie order",sort_name:"Name",sort_rating:"Rating",sort_random:"Random",show_navigation:"Show period navigation",show_plan_shopping_button:"Show add meal plan to shopping list button",settings_timers:"Timers",timer_done_action:"Action when a timer ends",timer_done_action_help:'Home Assistant action run when a cooking timer ends (TTS on a speaker, notification…). In its data: {timer} = duration in words ("5 seconds"), {label} = name shown on the card, {step} = step number, {recipe} = recipe name.',page_size:"Recipes per page (0 = no pagination)"},Dt={hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",hour_short:"h",minute_short:"min",second:"second",seconds:"seconds"},Lt={cards:It,common:Rt,dialog:Tt,info:Et,error:Ct,editor:jt,time:Dt},Pt=Object.freeze({__proto__:null,cards:It,common:Rt,default:Lt,dialog:Tt,editor:jt,error:Ct,info:Et,time:Dt}),Ot={name_mealplan:"Plan de Comidas Mealie",description_mealplan:"Mostrar las comidas del día",name_recipes:"Recetas Mealie",description_recipes:"Mostrar tus recetas desde la instancia Mealie",view_recipe:"Ver receta",day_actions:"Acciones del día",recipe_actions:"Acciones de la receta",delete_mealplan:"Eliminar del plan",edit_mealplan:"Editar entrada del plan",random_mealplan:"Comida aleatoria",name_shopping_list:"Lista de la compra Mealie",description_shopping_list:"Marca y añade artículos a una lista de la compra de Mealie",surprise_recipe:"Sorpréndeme",filter_recipes:"Filtrar recetas",show_filters:"Mostrar filtros",hide_filters:"Ocultar filtros",clear_filters:"Borrar filtros",previous_period:"Periodo anterior",next_period:"Periodo siguiente",previous_page:"Recetas anteriores",next_page:"Recetas siguientes"},Nt={no_recipe:"Ninguna receta",no_mealplan:"Ninguna comida",today:"Hoy",tomorrow:"Mañana",breakfast:"Desayuno",lunch:"Almuerzo",dinner:"Cena",side:"Acompañamiento",dessert:"Postre",drink:"Bebida",snack:"Merienda",search_placeholder:"Buscar recetas...",retry:"Reintentar"},Ft={add_to_mealplan:"Añadir al plan de comidas",add_recipe_to_mealplan:"Añadir al plan de comidas",select_date:"Seleccionar una fecha",select_meal_type:"Tipo de comida",select_recipe:"Seleccionar una receta",view_as_list:"Vista de lista",view_as_grid:"Vista de cuadrícula",recipe_added_success:"Receta añadida al plan",cancel:"Cancelar",add:"Añadir",mealplan_deleted_success:"Comida eliminada del plan",confirm_delete_title:"¿Eliminar esta comida?",confirm:"Confirmar",ingredients:"Ingredientes",instructions:"Instrucciones",times:"Tiempos",prep_time:"Preparación",cooking_time:"Cocción",total_time:"Total",add_note_to_mealplan:"Añadir una nota",note_title:"Título",note_text:"Nota (opcional)",note_added_success:"Nota añadida al plan",servings:"Porciones",decrease_servings:"Reducir porciones",increase_servings:"Aumentar porciones",edit_mealplan:"Editar entrada del plan",mealplan_updated_success:"Entrada del plan actualizada",save:"Guardar",add_favorite:"Añadir a favoritos",remove_favorite:"Eliminar de favoritos",add_to_shopping_list:"Añadir a la lista de la compra",select_shopping_list:"Seleccionar lista de la compra",shopping_list_quantity:"Multiplicador de cantidad",recipe_added_to_shopping_list:"Receta añadida a la lista de la compra",no_shopping_lists:"No hay listas de la compra disponibles",no_ingredients:"No hay ingredientes disponibles",next:"Siguiente",back:"Atrás",select_all:"Seleccionar todo",import_recipe:"Importar receta",import_url:"URL de la receta",import_include_tags:"Incluir etiquetas",import:"Importar",recipe_imported_success:"Receta importada",open_in_mealie:"Abrir en Mealie",start_cooking:"Iniciar modo cocina",exit_cooking:"Salir del modo cocina",step:"Paso",previous_step:"Anterior",next_step:"Siguiente",step_ingredients:"Para este paso",add_timer:"Temporizador",start_timer:"Iniciar temporizador",rating_value:"{rating} de 5",not_rated:"Sin valorar",dismiss_timer:"Cerrar temporizador",timer_done:"Temporizador terminado: {timer}",add_item:"Añadir artículo",item_name:"Nuevo artículo",completed_items:"Completados",clear_completed:"Borrar completados",remove_item:"Eliminar artículo",empty_shopping_list:"La lista de la compra está vacía",all_ingredients:"Todos los ingredientes",recipe_source:"Fuente",notes:"Notas",nutrition:"Información nutricional",calories:"Calorías",fat:"Grasas",saturated_fat:"Grasas saturadas",unsaturated_fat:"Grasas insaturadas",trans_fat:"Grasas trans",carbohydrates:"Carbohidratos",sugar:"Azúcares",fiber:"Fibra",protein:"Proteínas",sodium:"Sodio",cholesterol:"Colesterol",recipe_yield:"Rendimiento",replace_recipe:"Reemplazar receta",add_plan_to_shopping_list:"Añadir el plan de comidas a la lista de compras",planned_recipes:"Recetas planificadas",plan_added_to_shopping_list:"{count} recetas añadidas a la lista de compras",add_ingredients_to_shopping_list:"Añadir {count} ingredientes a la lista",ingredients_added_to_shopping_list:"{count} ingredientes añadidos a la lista de compras",add_ingredient_to_shopping_list:"Añadir 1 ingrediente a la lista",ingredient_added_to_shopping_list:"1 ingrediente añadido a la lista de compras"},Vt={no_url:"Configure la URL de Mealie para activar las imágenes y los enlaces a las recetas."},Ut={no_integration:"Select a Mealie integration in the card settings",missing_config:"Error al cargar la configuración",error_loading:"Error al cargar datos",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Error al eliminar la comida",error_updating_mealplan:"Error al actualizar el plan de comidas",no_shopping_list:"No se encontró ninguna lista de la compra de Mealie. Selecciona una en los ajustes de la tarjeta",error_updating_shopping_list:"Error al actualizar la lista de la compra",timer_action_failed:"Error en la acción de fin de temporizador",favorites_unavailable:"Su integración de Mealie no admite favoritos. Se muestran todas las recetas"},Bt={integration:"Mealie integration",entry_types:"Tipos de comida a mostrar",loading:"Cargando...",mealie_url:"URL de Mealie",image_url:"URL o ruta local de las imágenes (opcional)",number_of_recipes:"Número de recetas a mostrar",settings_recipes_card:"Configuración de visualización",settings_infos:"Información",settings_image:"Imagen",settings_times:"Tiempos",settings_title_layout:"Diseño",show_image:"Mostrar imagen",show_rating:"Mostrar valoración",show_favorite:"Mostrar favorito",show_servings:"Porciones y Cantidad",show_description:"Mostrar descripción",show_prep_time:"Mostrar tiempo de preparación",show_cooking_time:"Mostrar tiempo de cocción",show_total_time:"Mostrar tiempo total",layout_mode:"Disposición",days_columns:"Columnas de días",recipes_columns:"Columnas de comidas",layout_vertical:"Vertical",layout_horizontal:"Comidas en paralelo",layout_side_by_side:"Días en paralelo",layout_days_and_meals_side_by_side:"Días y comidas en paralelo",days_range:"Días mostrados",days_range_helper:"Un número (p. ej. 3 = dentro de 3 días) o un intervalo (p. ej. 0-6 = hoy y los 6 días siguientes)",days_range_invalid:"«{value}» no es válido: la tarjeta muestra el día de hoy. Indica un número (p. ej. 3) o un intervalo (p. ej. 0-6).",support_project:"Apoyar el proyecto",day_header_format:"Formato del encabezado del día",day_header_format_long:"Fecha completa",day_header_format_short:"Mes abreviado",day_header_format_weekday:"Solo el día de la semana",show_search:"Barra de búsqueda",show_favorites_only:"Solo favoritos",show_import_button:"Mostrar botón de importación",show_random_button:"Mostrar botón de comida aleatoria",settings_meal_actions:"Acciones de comidas",settings_recipe_actions:"Acciones sobre las recetas",show_add_recipe_button:"Mostrar botón Añadir receta",show_note_button:"Mostrar botón Añadir nota",settings_recipe_view:"Apertura de recetas",settings_recipe_details:"Contenido y disposición de la receta",zone_below_image:"Debajo de la imagen",zone_beside_image:"Junto a la imagen",zone_top:"Ancho completo, encima de las columnas",zone_left:"Columna izquierda",zone_right:"Columna derecha",zone_bottom:"Ancho completo, debajo de las columnas",zone_empty:"Ningún elemento",move_up:"Subir",move_down:"Bajar",image_size:"Tamaño de la imagen",image_size_small:"Pequeña",image_size_medium:"Mediana",image_size_large:"Grande",image_position:"Posición de la imagen",image_position_left:"Izquierda",image_position_right:"Derecha",image_position_top:"Centrada arriba",collapsed_sections:"Secciones plegadas al abrir",content_max_width:"Ancho máximo del contenido",reset_recipe_layout:"Restaurar la disposición predeterminada",recipe_view:"Abrir la receta en",recipe_view_dialog:"Diálogo dentro de la tarjeta",recipe_view_webview:"Vista Mealie integrada",recipe_view_browser:"Nueva pestaña del navegador",recipe_tap_action:"Toque en una receta",recipe_hold_action:"Pulsación larga en una receta",recipe_double_tap_action:"Doble toque en una receta",recipe_action_none:"Nada",settings_recipe_menu:"Menú ⋮",show_recipe_menu:"Mostrar el botón del menú ⋮",mealie_group_slug:"Grupo de Mealie (slug)",settings_language:"Idioma",language:"Idioma",language_auto:"Automático (idioma de Home Assistant)",language_helper:"Sustituye el idioma de Home Assistant para esta tarjeta, por ejemplo para usar una variante regional como fr-CA.",shopping_list_entity:"Lista de la compra",title:"Título",show_completed:"Mostrar artículos completados",show_add_item:"Mostrar el campo para añadir",settings_shopping_list_card:"Ajustes de la tarjeta de lista de la compra",show_categories:"Mostrar categorías",show_tags:"Mostrar etiquetas",show_category_filters:"Mostrar filtros por categoría",show_tag_filters:"Mostrar filtros por etiqueta",show_surprise_button:"Mostrar botón sorpresa",sort_by:"Ordenar recetas",sort_none:"Orden de Mealie",sort_name:"Nombre",sort_rating:"Valoración",sort_random:"Aleatorio",show_navigation:"Mostrar navegación por periodos",show_plan_shopping_button:"Mostrar botón para añadir el plan a la lista de compras",settings_timers:"Temporizadores",timer_done_action:"Acción al terminar un temporizador",timer_done_action_help:"Acción de Home Assistant ejecutada al terminar un temporizador de cocina (TTS en un altavoz, notificación…). En sus datos: {timer} = duración en palabras («5 segundos»), {label} = nombre mostrado en la tarjeta, {step} = número de paso, {recipe} = nombre de la receta.",page_size:"Recetas por página (0 = sin paginación)"},Ht={hour:"hora",hours:"horas",minute:"minuto",minutes:"minutos",hour_short:"h",minute_short:"min",second:"segundo",seconds:"segundos"},Kt={cards:Ot,common:Nt,dialog:Ft,info:Vt,error:Ut,editor:Bt,time:Ht},qt=Object.freeze({__proto__:null,cards:Ot,common:Nt,default:Kt,dialog:Ft,editor:Bt,error:Ut,info:Vt,time:Ht}),Wt={lunch:"Dîner",dinner:"Souper"},Gt={common:Wt},Zt=Object.freeze({__proto__:null,common:Wt,default:Gt}),Jt={name_shopping_list:"Liste d'épicerie Mealie",description_shopping_list:"Cochez et ajoutez des articles à une liste d'épicerie Mealie"},Qt={breakfast:"Déjeuner",lunch:"Dîner",dinner:"Souper"},Yt={add_to_shopping_list:"Ajouter à la liste d'épicerie",select_shopping_list:"Sélectionner une liste d'épicerie",recipe_added_to_shopping_list:"Recette ajoutée à la liste d'épicerie",no_shopping_lists:"Aucune liste d'épicerie disponible",empty_shopping_list:"La liste d'épicerie est vide",add_plan_to_shopping_list:"Ajouter le planning à la liste d'épicerie",plan_added_to_shopping_list:"{count} recettes ajoutées à la liste d'épicerie",add_ingredients_to_shopping_list:"Ajouter {count} ingrédients à la liste",ingredients_added_to_shopping_list:"{count} ingrédients ajoutés à la liste d'épicerie",add_ingredient_to_shopping_list:"Ajouter 1 ingrédient à la liste",ingredient_added_to_shopping_list:"1 ingrédient ajouté à la liste d'épicerie"},Xt={shopping_list_entity:"Liste d'épicerie",settings_shopping_list_card:"Paramètres de la carte liste d'épicerie",show_plan_shopping_button:"Afficher le bouton d'ajout du planning à la liste d'épicerie"},ei={no_shopping_list:"Aucune liste d'épicerie Mealie trouvée. Sélectionnez-en une dans les paramètres de la carte",error_updating_shopping_list:"Erreur lors de la mise à jour de la liste d'épicerie"},ti={cards:Jt,common:Qt,dialog:Yt,editor:Xt,error:ei},ii=Object.freeze({__proto__:null,cards:Jt,common:Qt,default:ti,dialog:Yt,editor:Xt,error:ei}),ai={name_mealplan:"Repas Mealie",description_mealplan:"Afficher les repas du jour",name_recipes:"Recettes Mealie",description_recipes:"Afficher vos recettes depuis l'instance Mealie",view_recipe:"Voir la recette",day_actions:"Actions du jour",recipe_actions:"Actions de la recette",delete_mealplan:"Supprimer du planning",edit_mealplan:"Modifier l'entrée du planning",random_mealplan:"Repas aléatoire",name_shopping_list:"Liste de courses Mealie",description_shopping_list:"Cochez et ajoutez des articles à une liste de courses Mealie",surprise_recipe:"Surprends-moi",filter_recipes:"Filtrer les recettes",show_filters:"Afficher les filtres",hide_filters:"Masquer les filtres",clear_filters:"Effacer les filtres",previous_period:"Période précédente",next_period:"Période suivante",previous_page:"Recettes précédentes",next_page:"Recettes suivantes"},si={no_recipe:"Aucune recette",no_mealplan:"Aucun repas",today:"Aujourd'hui",tomorrow:"Demain",breakfast:"Petit-déjeuner",lunch:"Déjeuner",dinner:"Dîner",side:"Accompagnement",dessert:"Dessert",drink:"Boisson",snack:"Collation",search_placeholder:"Rechercher une recette...",retry:"Réessayer"},ri={add_to_mealplan:"Ajouter la recette au planning",add_recipe_to_mealplan:"Ajouter au planning",select_date:"Sélectionner une date",select_meal_type:"Type de repas",select_recipe:"Sélectionner une recette",view_as_list:"Vue liste",view_as_grid:"Vue grille",recipe_added_success:"Recette ajoutée au planning",cancel:"Annuler",add:"Ajouter",mealplan_deleted_success:"Repas supprimé du planning",confirm_delete_title:"Supprimer ce repas ?",confirm:"Confirmer",ingredients:"Ingrédients",instructions:"Instructions",times:"Temps",prep_time:"Préparation",cooking_time:"Cuisson",total_time:"Total",add_note_to_mealplan:"Ajouter une note",note_title:"Titre",note_text:"Note (facultatif)",note_added_success:"Note ajoutée au planning",servings:"Portions",decrease_servings:"Diminuer les portions",increase_servings:"Augmenter les portions",edit_mealplan:"Modifier l'entrée du planning",mealplan_updated_success:"Entrée du planning mise à jour",save:"Enregistrer",add_favorite:"Ajouter aux favoris",remove_favorite:"Retirer des favoris",add_to_shopping_list:"Ajouter à la liste de courses",select_shopping_list:"Sélectionner une liste de courses",shopping_list_quantity:"Multiplicateur de quantité",recipe_added_to_shopping_list:"Recette ajoutée à la liste de courses",no_shopping_lists:"Aucune liste de courses disponible",no_ingredients:"Aucun ingrédient disponible",next:"Suivant",back:"Retour",select_all:"Tout sélectionner",import_recipe:"Importer une recette",import_url:"URL de la recette",import_include_tags:"Inclure les tags",import:"Importer",recipe_imported_success:"Recette importée",open_in_mealie:"Ouvrir dans Mealie",start_cooking:"Lancer le mode cuisine",exit_cooking:"Quitter le mode cuisine",step:"Étape",previous_step:"Précédent",next_step:"Suivant",step_ingredients:"Pour cette étape",add_timer:"Minuteur",start_timer:"Démarrer le minuteur",rating_value:"{rating} sur 5",not_rated:"Pas encore noté",dismiss_timer:"Fermer le minuteur",timer_done:"Minuteur terminé : {timer}",add_item:"Ajouter l'article",item_name:"Nouvel article",completed_items:"Terminés",clear_completed:"Vider les terminés",remove_item:"Supprimer l'article",empty_shopping_list:"La liste de courses est vide",all_ingredients:"Tous les ingrédients",recipe_source:"Source",notes:"Notes",nutrition:"Valeurs nutritionnelles",calories:"Calories",fat:"Lipides",saturated_fat:"Acides gras saturés",unsaturated_fat:"Acides gras insaturés",trans_fat:"Acides gras trans",carbohydrates:"Glucides",sugar:"Sucres",fiber:"Fibres",protein:"Protéines",sodium:"Sodium",cholesterol:"Cholestérol",recipe_yield:"Rendement",replace_recipe:"Remplacer la recette",add_plan_to_shopping_list:"Ajouter le planning à la liste de courses",planned_recipes:"Recettes planifiées",plan_added_to_shopping_list:"{count} recettes ajoutées à la liste de courses",add_ingredients_to_shopping_list:"Ajouter {count} ingrédients à la liste",ingredients_added_to_shopping_list:"{count} ingrédients ajoutés à la liste de courses",add_ingredient_to_shopping_list:"Ajouter 1 ingrédient à la liste",ingredient_added_to_shopping_list:"1 ingrédient ajouté à la liste de courses"},ni={no_url:"Configurez l'URL Mealie pour activer les images et les liens vers les recettes."},oi={no_integration:"Sélectionnez une intégration Mealie",missing_config:"Erreur de chargement de la configuration",error_loading:"Erreur de chargement des données",error_adding_recipe:"Erreur lors de l'ajout de la recette",error_deleting_mealplan:"Erreur lors de la suppression du repas",error_updating_mealplan:"Erreur lors de la mise à jour du repas",no_shopping_list:"Aucune liste de courses Mealie trouvée. Sélectionnez-en une dans les paramètres de la carte",error_updating_shopping_list:"Erreur lors de la mise à jour de la liste de courses",timer_action_failed:"Échec de l'action de fin de minuteur",favorites_unavailable:"Votre intégration Mealie ne gère pas les favoris. Toutes les recettes sont affichées"},li={integration:"Intégration Mealie",entry_types:"Types de repas à afficher",loading:"Chargement...",mealie_url:"URL Mealie",image_url:"URL ou chemin local des images (facultatif)",number_of_recipes:"Nombre de recettes à afficher",settings_recipes_card:"Configuration de l'affichage",settings_infos:"Informations",settings_image:"Image",settings_times:"Temps",settings_title_layout:"Disposition",show_image:"Image",show_rating:"Note",show_favorite:"Ajouter au favoris",show_servings:"Portion & Quantité",show_description:"Description",show_prep_time:"Temps de préparation",show_cooking_time:"Temps de cuisson",show_total_time:"Temps total",layout_mode:"Disposition",days_columns:"Colonnes de jours",recipes_columns:"Colonnes de repas",layout_vertical:"Vertical",layout_horizontal:"Repas côte à côte",layout_side_by_side:"Jours côte à côte",layout_days_and_meals_side_by_side:"Jours et repas côte à côte",days_range:"Jours affichés",days_range_helper:"Un nombre (ex. 3 = J+3) ou une plage (ex. 0-6 = aujourd'hui et les 6 jours suivants)",days_range_invalid:"« {value} » n'est pas valide : la carte affiche aujourd'hui. Indiquez un nombre (ex. 3) ou une plage (ex. 0-6).",support_project:"Soutenir le projet",day_header_format:"Format de l'en-tête du jour",day_header_format_long:"Date complète",day_header_format_short:"Mois abrégé",day_header_format_weekday:"Jour de la semaine uniquement",show_search:"Barre de recherche",show_favorites_only:"Favoris uniquement",show_import_button:"Bouton d'import de recette",show_random_button:"Afficher le bouton repas aléatoire",settings_meal_actions:"Action sur les repas",settings_recipe_actions:"Actions sur les recettes",show_add_recipe_button:"Afficher le bouton Ajouter une recette",show_note_button:"Afficher le bouton Ajouter une note",settings_recipe_view:"Ouverture des recettes",settings_recipe_details:"Contenu et disposition de la recette",zone_below_image:"Sous l'image",zone_beside_image:"À côté de l'image",zone_top:"Pleine largeur, au-dessus des colonnes",zone_left:"Colonne de gauche",zone_right:"Colonne de droite",zone_bottom:"Pleine largeur, sous les colonnes",zone_empty:"Aucun élément",move_up:"Monter",move_down:"Descendre",image_size:"Taille de l'image",image_size_small:"Petite",image_size_medium:"Moyenne",image_size_large:"Grande",image_position:"Position de l'image",image_position_left:"À gauche",image_position_right:"À droite",image_position_top:"Centrée en haut",collapsed_sections:"Sections repliées à l'ouverture",content_max_width:"Largeur maximale du contenu",reset_recipe_layout:"Rétablir la disposition par défaut",recipe_view:"Ouvrir la recette dans",recipe_view_dialog:"Dialogue dans la carte",recipe_view_webview:"Vue Mealie intégrée",recipe_view_browser:"Nouvel onglet du navigateur",recipe_tap_action:"Appui sur une recette",recipe_hold_action:"Appui long sur une recette",recipe_double_tap_action:"Double appui sur une recette",recipe_action_none:"Rien",settings_recipe_menu:"Menu ⋮",show_recipe_menu:"Afficher le bouton du menu ⋮",mealie_group_slug:"Groupe Mealie (slug)",settings_language:"Langue",language:"Langue",language_auto:"Automatique (langue de Home Assistant)",language_helper:"Remplace la langue de Home Assistant pour cette carte, par exemple pour utiliser une variante régionale comme fr-CA.",shopping_list_entity:"Liste de courses",title:"Titre",show_completed:"Afficher les articles terminés",show_add_item:"Afficher le champ d'ajout",settings_shopping_list_card:"Paramètres de la carte liste de courses",show_categories:"Afficher les catégories",show_tags:"Afficher les tags",show_category_filters:"Afficher les filtres par catégorie",show_tag_filters:"Afficher les filtres par tag",show_surprise_button:"Afficher le bouton surprise",sort_by:"Trier les recettes",sort_none:"Ordre de Mealie",sort_name:"Nom",sort_rating:"Note",sort_random:"Aléatoire",show_navigation:"Afficher la navigation entre périodes",show_plan_shopping_button:"Afficher le bouton d'ajout du planning à la liste de courses",settings_timers:"Minuteurs",timer_done_action:"Action à la fin d'un minuteur",timer_done_action_help:"Action Home Assistant exécutée à la fin d'un minuteur de cuisine (TTS sur une enceinte, notification…). Dans ses données : {timer} = durée en toutes lettres (« 5 secondes »), {label} = nom affiché sur la carte, {step} = numéro de l'étape, {recipe} = nom de la recette.",page_size:"Recettes par page (0 = sans pagination)"},di={hour:"heure",hours:"heures",minute:"minute",minutes:"minutes",hour_short:"h",minute_short:"min",second:"seconde",seconds:"secondes"},ci={cards:ai,common:si,dialog:ri,info:ni,error:oi,editor:li,time:di},pi={name_mealplan:"Piano Pasti Mealie",description_mealplan:"Visualizza i pasti del giorno",name_recipes:"Ricette Mealie",description_recipes:"Visualizza le tue ricette dall'istanza Mealie",view_recipe:"Vedi ricetta",day_actions:"Azioni del giorno",recipe_actions:"Azioni della ricetta",delete_mealplan:"Elimina dal piano",edit_mealplan:"Modifica voce del piano",random_mealplan:"Pasto casuale",name_shopping_list:"Lista della spesa Mealie",description_shopping_list:"Spunta e aggiungi articoli a una lista della spesa di Mealie",surprise_recipe:"Sorprendimi",filter_recipes:"Filtra ricette",show_filters:"Mostra filtri",hide_filters:"Nascondi filtri",clear_filters:"Cancella filtri",previous_period:"Periodo precedente",next_period:"Periodo successivo",previous_page:"Ricette precedenti",next_page:"Ricette successive"},_i={no_recipe:"Nessuna ricetta",no_mealplan:"Nessun pasto",today:"Oggi",tomorrow:"Domani",breakfast:"Colazione",lunch:"Pranzo",dinner:"Cena",side:"Contorno",dessert:"Dolce",drink:"Bevanda",snack:"Spuntino",search_placeholder:"Cerca ricette...",retry:"Riprova"},hi={add_to_mealplan:"Aggiungi al piano pasti",add_recipe_to_mealplan:"Aggiungi al piano pasti",select_date:"Seleziona una data",select_meal_type:"Tipo di pasto",select_recipe:"Seleziona una ricetta",view_as_list:"Vista elenco",view_as_grid:"Vista griglia",recipe_added_success:"Ricetta aggiunta al piano",cancel:"Annulla",add:"Aggiungi",mealplan_deleted_success:"Pasto rimosso dal piano",confirm_delete_title:"Rimuovere questo pasto?",confirm:"Conferma",ingredients:"Ingredienti",instructions:"Istruzioni",times:"Tempi",prep_time:"Preparazione",cooking_time:"Cottura",total_time:"Totale",add_note_to_mealplan:"Aggiungi una nota",note_title:"Titolo",note_text:"Nota (opzionale)",note_added_success:"Nota aggiunta al piano",servings:"Porzioni",decrease_servings:"Riduci porzioni",increase_servings:"Aumenta porzioni",edit_mealplan:"Modifica voce del piano",mealplan_updated_success:"Voce del piano aggiornata",save:"Salva",add_favorite:"Aggiungi ai preferiti",remove_favorite:"Rimuovi dai preferiti",add_to_shopping_list:"Aggiungi alla lista della spesa",select_shopping_list:"Seleziona lista della spesa",shopping_list_quantity:"Moltiplicatore di quantità",recipe_added_to_shopping_list:"Ricetta aggiunta alla lista della spesa",no_shopping_lists:"Nessuna lista della spesa disponibile",no_ingredients:"Nessun ingrediente disponibile",next:"Avanti",back:"Indietro",select_all:"Seleziona tutto",import_recipe:"Importa ricetta",import_url:"URL ricetta",import_include_tags:"Includi tag",import:"Importa",recipe_imported_success:"Ricetta importata",open_in_mealie:"Apri in Mealie",start_cooking:"Avvia modalità cucina",exit_cooking:"Esci dalla modalità cucina",step:"Passaggio",previous_step:"Precedente",next_step:"Successivo",step_ingredients:"Per questo passaggio",add_timer:"Timer",start_timer:"Avvia timer",rating_value:"{rating} su 5",not_rated:"Non ancora valutata",dismiss_timer:"Chiudi timer",timer_done:"Timer terminato: {timer}",add_item:"Aggiungi articolo",item_name:"Nuovo articolo",completed_items:"Completati",clear_completed:"Rimuovi completati",remove_item:"Rimuovi articolo",empty_shopping_list:"La lista della spesa è vuota",all_ingredients:"Tutti gli ingredienti",recipe_source:"Fonte",notes:"Note",nutrition:"Valori nutrizionali",calories:"Calorie",fat:"Grassi",saturated_fat:"Grassi saturi",unsaturated_fat:"Grassi insaturi",trans_fat:"Grassi trans",carbohydrates:"Carboidrati",sugar:"Zuccheri",fiber:"Fibre",protein:"Proteine",sodium:"Sodio",cholesterol:"Colesterolo",recipe_yield:"Resa",replace_recipe:"Sostituisci ricetta",add_plan_to_shopping_list:"Aggiungi il piano pasti alla lista della spesa",planned_recipes:"Ricette pianificate",plan_added_to_shopping_list:"{count} ricette aggiunte alla lista della spesa",add_ingredients_to_shopping_list:"Aggiungi {count} ingredienti alla lista",ingredients_added_to_shopping_list:"{count} ingredienti aggiunti alla lista della spesa",add_ingredient_to_shopping_list:"Aggiungi 1 ingrediente alla lista",ingredient_added_to_shopping_list:"1 ingrediente aggiunto alla lista della spesa"},gi={no_url:"Configura l'URL Mealie per attivare le immagini e i link alle ricette."},ui={no_integration:"Select a Mealie integration in the card settings",missing_config:"Errore di caricamento della configurazione",error_loading:"Errore di caricamento dei dati",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Errore durante l'eliminazione del pasto",error_updating_mealplan:"Errore durante l'aggiornamento del piano pasti",no_shopping_list:"Nessuna lista della spesa Mealie trovata. Selezionane una nelle impostazioni della scheda",error_updating_shopping_list:"Errore durante l'aggiornamento della lista della spesa",timer_action_failed:"Azione di fine timer non riuscita",favorites_unavailable:"La tua integrazione Mealie non supporta i preferiti. Vengono mostrate tutte le ricette"},mi={integration:"Mealie integration",entry_types:"Tipi di pasto da visualizzare",loading:"Caricamento...",mealie_url:"URL Mealie",image_url:"URL o percorso locale delle immagini (facoltativo)",number_of_recipes:"Numero di ricette da visualizzare",settings_recipes_card:"Configurazione della visualizzazione",settings_infos:"Informazioni",settings_image:"Immagine",settings_times:"Tempi",settings_title_layout:"Layout",show_image:"Mostra immagine",show_rating:"Mostra valutazione",show_favorite:"Mostra preferito",show_servings:"Porzioni e Quantità",show_description:"Mostra descrizione",show_prep_time:"Mostra tempo di preparazione",show_cooking_time:"Mostra tempo di cottura",show_total_time:"Mostra tempo totale",layout_mode:"Disposizione",days_columns:"Colonne dei giorni",recipes_columns:"Colonne dei pasti",layout_vertical:"Verticale",layout_horizontal:"Pasti affiancati",layout_side_by_side:"Giorni affiancati",layout_days_and_meals_side_by_side:"Giorni e pasti affiancati",days_range:"Giorni mostrati",days_range_helper:"Un numero (es. 3 = fra 3 giorni) o un intervallo (es. 0-6 = oggi e i 6 giorni successivi)",days_range_invalid:"«{value}» non è valido: la scheda mostra oggi. Inserisci un numero (es. 3) o un intervallo (es. 0-6).",support_project:"Sostieni il progetto",day_header_format:"Formato dell'intestazione del giorno",day_header_format_long:"Data completa",day_header_format_short:"Mese abbreviato",day_header_format_weekday:"Solo il giorno della settimana",show_search:"Barra di ricerca",show_favorites_only:"Solo preferiti",show_import_button:"Mostra pulsante di importazione",show_random_button:"Mostra pulsante pasto casuale",settings_meal_actions:"Azioni sui pasti",settings_recipe_actions:"Azioni sulle ricette",show_add_recipe_button:"Mostra pulsante Aggiungi ricetta",show_note_button:"Mostra pulsante Aggiungi nota",settings_recipe_view:"Apertura delle ricette",settings_recipe_details:"Contenuto e disposizione della ricetta",zone_below_image:"Sotto l'immagine",zone_beside_image:"Accanto all'immagine",zone_top:"Larghezza intera, sopra le colonne",zone_left:"Colonna sinistra",zone_right:"Colonna destra",zone_bottom:"Larghezza intera, sotto le colonne",zone_empty:"Nessun elemento",move_up:"Sposta su",move_down:"Sposta giù",image_size:"Dimensione dell'immagine",image_size_small:"Piccola",image_size_medium:"Media",image_size_large:"Grande",image_position:"Posizione dell'immagine",image_position_left:"Sinistra",image_position_right:"Destra",image_position_top:"Centrata in alto",collapsed_sections:"Sezioni chiuse all'apertura",content_max_width:"Larghezza massima del contenuto",reset_recipe_layout:"Ripristina la disposizione predefinita",recipe_view:"Apri la ricetta in",recipe_view_dialog:"Finestra nella scheda",recipe_view_webview:"Vista Mealie integrata",recipe_view_browser:"Nuova scheda del browser",recipe_tap_action:"Tocco su una ricetta",recipe_hold_action:"Pressione prolungata su una ricetta",recipe_double_tap_action:"Doppio tocco su una ricetta",recipe_action_none:"Niente",settings_recipe_menu:"Menu ⋮",show_recipe_menu:"Mostra il pulsante del menu ⋮",mealie_group_slug:"Gruppo Mealie (slug)",settings_language:"Lingua",language:"Lingua",language_auto:"Automatica (lingua di Home Assistant)",language_helper:"Sostituisce la lingua di Home Assistant per questa scheda, ad esempio per usare una variante regionale come fr-CA.",shopping_list_entity:"Lista della spesa",title:"Titolo",show_completed:"Mostra articoli completati",show_add_item:"Mostra il campo di aggiunta",settings_shopping_list_card:"Impostazioni della scheda lista della spesa",show_categories:"Mostra categorie",show_tags:"Mostra tag",show_category_filters:"Mostra filtri per categoria",show_tag_filters:"Mostra filtri per tag",show_surprise_button:"Mostra pulsante sorpresa",sort_by:"Ordina ricette",sort_none:"Ordine di Mealie",sort_name:"Nome",sort_rating:"Valutazione",sort_random:"Casuale",show_navigation:"Mostra navigazione tra periodi",show_plan_shopping_button:"Mostra pulsante per aggiungere il piano alla lista della spesa",settings_timers:"Timer",timer_done_action:"Azione alla fine di un timer",timer_done_action_help:"Azione di Home Assistant eseguita alla fine di un timer di cucina (TTS su un altoparlante, notifica…). Nei suoi dati: {timer} = durata in lettere («5 secondi»), {label} = nome mostrato sulla scheda, {step} = numero del passaggio, {recipe} = nome della ricetta.",page_size:"Ricette per pagina (0 = nessuna paginazione)"},fi={hour:"ora",hours:"ore",minute:"minuto",minutes:"minuti",hour_short:"h",minute_short:"min",second:"secondo",seconds:"secondi"},vi={cards:pi,common:_i,dialog:hi,info:gi,error:ui,editor:mi,time:fi},yi={name_mealplan:"Mealie Maaltijdplan",description_mealplan:"Toon de maaltijden van vandaag",name_recipes:"Mealie Recepten",description_recipes:"Toon je recepten van de Mealie-instantie",view_recipe:"Recept bekijken",day_actions:"Acties voor de dag",recipe_actions:"Receptacties",delete_mealplan:"Verwijder uit plan",edit_mealplan:"Maaltijdplan bewerken",random_mealplan:"Willekeurige maaltijd",name_shopping_list:"Mealie boodschappenlijst",description_shopping_list:"Vink artikelen af en voeg ze toe aan een Mealie-boodschappenlijst",surprise_recipe:"Verras me",filter_recipes:"Recepten filteren",show_filters:"Filters tonen",hide_filters:"Filters verbergen",clear_filters:"Filters wissen",previous_period:"Vorige periode",next_period:"Volgende periode",previous_page:"Vorige recepten",next_page:"Volgende recepten"},bi={no_recipe:"Geen recept",no_mealplan:"Geen maaltijd",today:"Vandaag",tomorrow:"Morgen",breakfast:"Ontbijt",lunch:"Lunch",dinner:"Diner",side:"Bijgerecht",dessert:"Dessert",drink:"Drank",snack:"Snack",search_placeholder:"Recepten zoeken...",retry:"Opnieuw proberen"},wi={add_to_mealplan:"Toevoegen aan maaltijdplan",add_recipe_to_mealplan:"toevoegen aan maaltijdplan",select_date:"Selecteer een datum",select_meal_type:"Maaltijdtype",select_recipe:"Selecteer een recept",view_as_list:"Lijstweergave",view_as_grid:"Rasterweergave",recipe_added_success:"Recept toegevoegd aan plan",cancel:"Annuleren",add:"Toevoegen",mealplan_deleted_success:"Maaltijd verwijderd uit plan",confirm_delete_title:"Deze maaltijd verwijderen?",confirm:"Bevestigen",ingredients:"Ingrediënten",instructions:"Instructies",times:"Tijden",prep_time:"Voorbereiding",cooking_time:"Koken",total_time:"Totaal",add_note_to_mealplan:"Notitie toevoegen",note_title:"Titel",note_text:"Notitie (optioneel)",note_added_success:"Notitie toegevoegd aan plan",servings:"Porties",decrease_servings:"Minder porties",increase_servings:"Meer porties",edit_mealplan:"Maaltijdplan bewerken",mealplan_updated_success:"Maaltijdplan bijgewerkt",save:"Opslaan",add_favorite:"Toevoegen aan favorieten",remove_favorite:"Verwijderen uit favorieten",add_to_shopping_list:"Toevoegen aan boodschappenlijst",select_shopping_list:"Selecteer boodschappenlijst",shopping_list_quantity:"Hoeveelheidsmultiplier",recipe_added_to_shopping_list:"Recept toegevoegd aan boodschappenlijst",no_shopping_lists:"Geen boodschappenlijsten beschikbaar",no_ingredients:"Geen ingrediënten beschikbaar",next:"Volgende",back:"Terug",select_all:"Alles selecteren",import_recipe:"Recept importeren",import_url:"Recept-URL",import_include_tags:"Tags opnemen",import:"Importeren",recipe_imported_success:"Recept geïmporteerd",open_in_mealie:"Openen in Mealie",start_cooking:"Kookmodus starten",exit_cooking:"Kookmodus verlaten",step:"Stap",previous_step:"Vorige",next_step:"Volgende",step_ingredients:"Voor deze stap",add_timer:"Timer",start_timer:"Timer starten",rating_value:"{rating} van 5",not_rated:"Nog niet beoordeeld",dismiss_timer:"Timer sluiten",timer_done:"Timer afgelopen: {timer}",add_item:"Artikel toevoegen",item_name:"Nieuw artikel",completed_items:"Voltooid",clear_completed:"Voltooide wissen",remove_item:"Artikel verwijderen",empty_shopping_list:"De boodschappenlijst is leeg",all_ingredients:"Alle ingrediënten",recipe_source:"Bron",notes:"Notities",nutrition:"Voedingswaarden",calories:"Calorieën",fat:"Vet",saturated_fat:"Verzadigd vet",unsaturated_fat:"Onverzadigd vet",trans_fat:"Transvet",carbohydrates:"Koolhydraten",sugar:"Suikers",fiber:"Vezels",protein:"Eiwitten",sodium:"Natrium",cholesterol:"Cholesterol",recipe_yield:"Opbrengst",replace_recipe:"Recept vervangen",add_plan_to_shopping_list:"Maaltijdplan aan boodschappenlijst toevoegen",planned_recipes:"Geplande recepten",plan_added_to_shopping_list:"{count} recepten aan de boodschappenlijst toegevoegd",add_ingredients_to_shopping_list:"{count} ingrediënten aan de lijst toevoegen",ingredients_added_to_shopping_list:"{count} ingrediënten aan de boodschappenlijst toegevoegd",add_ingredient_to_shopping_list:"1 ingrediënt aan de lijst toevoegen",ingredient_added_to_shopping_list:"1 ingrediënt aan de boodschappenlijst toegevoegd"},$i={no_url:"Configureer Mealie URL om afbeeldingen en receptlinks in te schakelen."},ki={no_integration:"Select a Mealie integration in the card settings",missing_config:"Fout bij laden van configuratie",error_loading:"Fout bij laden van gegevens",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Fout bij verwijderen van maaltijd",error_updating_mealplan:"Fout bij bijwerken van maaltijdplan",no_shopping_list:"Geen Mealie-boodschappenlijst gevonden. Selecteer er een in de kaartinstellingen",error_updating_shopping_list:"Fout bij het bijwerken van de boodschappenlijst",timer_action_failed:"Actie bij einde timer mislukt",favorites_unavailable:"Uw Mealie-integratie ondersteunt geen favorieten. Alle recepten worden weergegeven"},zi={integration:"Mealie integration",entry_types:"Maaltijdtypen om weer te geven",loading:"Laden...",mealie_url:"Mealie URL",image_url:"Afbeeldings-URL of lokaal pad (optioneel)",number_of_recipes:"Aantal weer te geven recepten",settings_recipes_card:"Weergaveconfiguratie",settings_infos:"Receptinformatie",settings_image:"Afbeelding",settings_times:"Tijden",settings_title_layout:"Indeling",show_image:"Afbeelding weergeven",show_rating:"Beoordeling weergeven",show_favorite:"Favoriet tonen",show_servings:"Porties & Hoeveelheid",show_description:"Beschrijving weergeven",show_prep_time:"Voorbereidingstijd weergeven",show_cooking_time:"Kooktijd weergeven",show_total_time:"Totale tijd weergeven",layout_mode:"Indeling",days_columns:"Kolommen met dagen",recipes_columns:"Kolommen met maaltijden",layout_vertical:"Verticaal",layout_horizontal:"Maaltijden naast elkaar",layout_side_by_side:"Dagen naast elkaar",layout_days_and_meals_side_by_side:"Dagen en maaltijden naast elkaar",days_range:"Getoonde dagen",days_range_helper:"Een getal (bijv. 3 = over 3 dagen) of een bereik (bijv. 0-6 = vandaag en de 6 volgende dagen)",days_range_invalid:"'{value}' is ongeldig, daarom toont de kaart vandaag. Voer een getal (bijv. 3) of een bereik (bijv. 0-6) in.",support_project:"Steun het project",day_header_format:"Notatie van de dagkop",day_header_format_long:"Volledige datum",day_header_format_short:"Afgekorte maand",day_header_format_weekday:"Alleen weekdag",show_search:"Zoekbalk",show_favorites_only:"Alleen favorieten",show_import_button:"Importknop weergeven",show_random_button:"Willekeurige maaltijdknop weergeven",settings_meal_actions:"Maaltijdacties",settings_recipe_actions:"Acties op recepten",show_add_recipe_button:"Knop Recept toevoegen tonen",show_note_button:"Knop Notitie toevoegen tonen",settings_recipe_view:"Recepten openen",settings_recipe_details:"Inhoud en indeling van het recept",zone_below_image:"Onder de afbeelding",zone_beside_image:"Naast de afbeelding",zone_top:"Volledige breedte, boven de kolommen",zone_left:"Linkerkolom",zone_right:"Rechterkolom",zone_bottom:"Volledige breedte, onder de kolommen",zone_empty:"Geen elementen",move_up:"Omhoog",move_down:"Omlaag",image_size:"Grootte van de afbeelding",image_size_small:"Klein",image_size_medium:"Middel",image_size_large:"Groot",image_position:"Positie van de afbeelding",image_position_left:"Links",image_position_right:"Rechts",image_position_top:"Bovenaan gecentreerd",collapsed_sections:"Secties ingeklapt bij openen",content_max_width:"Maximale breedte van de inhoud",reset_recipe_layout:"Standaardindeling herstellen",recipe_view:"Recept openen in",recipe_view_dialog:"Dialoog in de kaart",recipe_view_webview:"Ingebouwde Mealie-weergave",recipe_view_browser:"Nieuw browsertabblad",recipe_tap_action:"Tikken op een recept",recipe_hold_action:"Lang drukken op een recept",recipe_double_tap_action:"Dubbeltikken op een recept",recipe_action_none:"Niets",settings_recipe_menu:"Menu ⋮",show_recipe_menu:"Knop voor het menu ⋮ tonen",mealie_group_slug:"Mealie-groep (slug)",settings_language:"Taal",language:"Taal",language_auto:"Automatisch (taal van Home Assistant)",language_helper:"Overschrijft de taal van Home Assistant voor deze kaart, bijvoorbeeld om een regionale variant zoals fr-CA te gebruiken.",shopping_list_entity:"Boodschappenlijst",title:"Titel",show_completed:"Voltooide artikelen tonen",show_add_item:"Invoerveld voor toevoegen tonen",settings_shopping_list_card:"Instellingen boodschappenlijstkaart",show_categories:"Categorieën tonen",show_tags:"Tags tonen",show_category_filters:"Categoriefilters tonen",show_tag_filters:"Tagfilters tonen",show_surprise_button:"Verrassingsknop tonen",sort_by:"Recepten sorteren",sort_none:"Volgorde van Mealie",sort_name:"Naam",sort_rating:"Beoordeling",sort_random:"Willekeurig",show_navigation:"Periodenavigatie tonen",show_plan_shopping_button:"Knop om maaltijdplan aan boodschappenlijst toe te voegen tonen",settings_timers:"Timers",timer_done_action:"Actie wanneer een timer afloopt",timer_done_action_help:'Home Assistant-actie die wordt uitgevoerd wanneer een kooktimer afloopt (TTS op een speaker, melding…). In de gegevens: {timer} = duur in woorden ("5 seconden"), {label} = naam op de kaart, {step} = stapnummer, {recipe} = receptnaam.',page_size:"Recepten per pagina (0 = geen paginering)"},xi={hour:"uur",hours:"uur",minute:"minuut",minutes:"minuten",hour_short:"u",minute_short:"min",second:"seconde",seconds:"seconden"},Ai={cards:yi,common:bi,dialog:wi,info:$i,error:ki,editor:zi,time:xi},Si={name_mealplan:"Plan Posiłków Mealie",description_mealplan:"Wyświetl dzisiejsze posiłki",name_recipes:"Przepisy Mealie",description_recipes:"Wyświetl swoje przepisy z instancji Mealie",view_recipe:"Wyświetl przepis",day_actions:"Akcje dnia",recipe_actions:"Akcje przepisu",delete_mealplan:"Usuń z planu",edit_mealplan:"Edytuj wpis planu",random_mealplan:"Losowy posiłek",name_shopping_list:"Lista zakupów Mealie",description_shopping_list:"Odhaczaj i dodawaj produkty do listy zakupów Mealie",surprise_recipe:"Zaskocz mnie",filter_recipes:"Filtruj przepisy",show_filters:"Pokaż filtry",hide_filters:"Ukryj filtry",clear_filters:"Wyczyść filtry",previous_period:"Poprzedni okres",next_period:"Następny okres",previous_page:"Poprzednie przepisy",next_page:"Następne przepisy"},Mi={no_recipe:"Brak przepisu",no_mealplan:"Brak posiłku",today:"Dzisiaj",tomorrow:"Jutro",breakfast:"Śniadanie",lunch:"Obiad",dinner:"Kolacja",side:"Dodatek",dessert:"Deser",drink:"Napój",snack:"Przekąska",search_placeholder:"Szukaj przepisów...",retry:"Spróbuj ponownie"},Ii={add_to_mealplan:"Dodaj do planu posiłków",add_recipe_to_mealplan:"Dodaj do planu posiłków",select_date:"Wybierz datę",select_meal_type:"Typ posiłku",select_recipe:"Wybierz przepis",view_as_list:"Widok listy",view_as_grid:"Widok siatki",recipe_added_success:"Przepis dodany do planu",cancel:"Anuluj",add:"Dodaj",mealplan_deleted_success:"Posiłek usunięty z planu",confirm_delete_title:"Usunąć ten posiłek?",confirm:"Potwierdź",ingredients:"Składniki",instructions:"Instrukcje",times:"Czasy",prep_time:"Przygotowanie",cooking_time:"Gotowanie",total_time:"Łącznie",add_note_to_mealplan:"Dodaj notatkę",note_title:"Tytuł",note_text:"Notatka (opcjonalna)",note_added_success:"Notatka dodana do planu",servings:"Porcje",decrease_servings:"Zmniejsz porcje",increase_servings:"Zwiększ porcje",edit_mealplan:"Edytuj wpis planu",mealplan_updated_success:"Wpis planu zaktualizowany",save:"Zapisz",add_favorite:"Dodaj do ulubionych",remove_favorite:"Usuń z ulubionych",add_to_shopping_list:"Dodaj do listy zakupów",select_shopping_list:"Wybierz listę zakupów",shopping_list_quantity:"Mnożnik ilości",recipe_added_to_shopping_list:"Przepis dodany do listy zakupów",no_shopping_lists:"Brak dostępnych list zakupów",no_ingredients:"Brak dostępnych składników",next:"Dalej",back:"Wstecz",select_all:"Zaznacz wszystko",import_recipe:"Importuj przepis",import_url:"URL przepisu",import_include_tags:"Uwzględnij tagi",import:"Importuj",recipe_imported_success:"Przepis zaimportowany",open_in_mealie:"Otwórz w Mealie",start_cooking:"Uruchom tryb gotowania",exit_cooking:"Zakończ tryb gotowania",step:"Krok",previous_step:"Poprzedni",next_step:"Następny",step_ingredients:"Do tego kroku",add_timer:"Minutnik",start_timer:"Uruchom minutnik",rating_value:"{rating} na 5",not_rated:"Jeszcze nie oceniono",dismiss_timer:"Zamknij minutnik",timer_done:"Minutnik zakończony: {timer}",add_item:"Dodaj produkt",item_name:"Nowy produkt",completed_items:"Ukończone",clear_completed:"Wyczyść ukończone",remove_item:"Usuń produkt",empty_shopping_list:"Lista zakupów jest pusta",all_ingredients:"Wszystkie składniki",recipe_source:"Źródło",notes:"Notatki",nutrition:"Wartości odżywcze",calories:"Kalorie",fat:"Tłuszcz",saturated_fat:"Tłuszcze nasycone",unsaturated_fat:"Tłuszcze nienasycone",trans_fat:"Tłuszcze trans",carbohydrates:"Węglowodany",sugar:"Cukry",fiber:"Błonnik",protein:"Białko",sodium:"Sód",cholesterol:"Cholesterol",recipe_yield:"Wydajność",replace_recipe:"Zamień przepis",add_plan_to_shopping_list:"Dodaj plan posiłków do listy zakupów",planned_recipes:"Zaplanowane przepisy",plan_added_to_shopping_list:"Dodano przepisy do listy zakupów: {count}",add_ingredients_to_shopping_list:"Dodaj składniki do listy: {count}",ingredients_added_to_shopping_list:"Dodano składniki do listy zakupów: {count}",add_ingredient_to_shopping_list:"Dodaj 1 składnik do listy",ingredient_added_to_shopping_list:"Dodano 1 składnik do listy zakupów"},Ri={no_url:"Skonfiguruj adres URL Mealie, aby włączyć obrazy i linki do przepisów."},Ti={no_integration:"Select a Mealie integration in the card settings",missing_config:"Błąd ładowania konfiguracji",error_loading:"Błąd ładowania danych",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Błąd podczas usuwania posiłku",error_updating_mealplan:"Błąd podczas aktualizacji planu posiłków",no_shopping_list:"Nie znaleziono listy zakupów Mealie. Wybierz ją w ustawieniach karty",error_updating_shopping_list:"Błąd podczas aktualizacji listy zakupów",timer_action_failed:"Akcja po zakończeniu minutnika nie powiodła się",favorites_unavailable:"Twoja integracja Mealie nie obsługuje ulubionych. Wyświetlane są wszystkie przepisy"},Ei={integration:"Mealie integration",entry_types:"Typy posiłków do wyświetlenia",loading:"Ładowanie...",mealie_url:"URL Mealie",image_url:"URL lub ścieżka lokalna obrazów (opcjonalnie)",number_of_recipes:"Liczba przepisów do wyświetlenia",settings_recipes_card:"Konfiguracja wyświetlania",settings_infos:"Informacje o przepisie",settings_image:"Obraz",settings_times:"Czasy",settings_title_layout:"Układ",show_image:"Pokaż obraz",show_rating:"Pokaż ocenę",show_favorite:"Pokaż ulubione",show_servings:"Porcje i ilość",show_description:"Pokaż opis",show_prep_time:"Pokaż czas przygotowania",show_cooking_time:"Pokaż czas gotowania",show_total_time:"Pokaż całkowity czas",layout_mode:"Układ",days_columns:"Kolumny dni",recipes_columns:"Kolumny posiłków",layout_vertical:"Pionowo",layout_horizontal:"Posiłki obok siebie",layout_side_by_side:"Dni obok siebie",layout_days_and_meals_side_by_side:"Dni i posiłki obok siebie",days_range:"Wyświetlane dni",days_range_helper:"Liczba (np. 3 = za 3 dni) lub zakres (np. 0-6 = dziś i 6 kolejnych dni)",days_range_invalid:"„{value}” jest nieprawidłowe, dlatego karta pokazuje dzisiejszy dzień. Podaj liczbę (np. 3) lub zakres (np. 0-6).",support_project:"Wesprzyj projekt",day_header_format:"Format nagłówka dnia",day_header_format_long:"Pełna data",day_header_format_short:"Skrócony miesiąc",day_header_format_weekday:"Tylko dzień tygodnia",show_search:"Pasek wyszukiwania",show_favorites_only:"Tylko ulubione",show_import_button:"Pokaż przycisk importu",show_random_button:"Pokaż przycisk losowego posiłku",settings_meal_actions:"Akcje posiłków",settings_recipe_actions:"Akcje na przepisach",show_add_recipe_button:"Pokaż przycisk Dodaj przepis",show_note_button:"Pokaż przycisk Dodaj notatkę",settings_recipe_view:"Otwieranie przepisów",settings_recipe_details:"Zawartość i układ przepisu",zone_below_image:"Pod zdjęciem",zone_beside_image:"Obok zdjęcia",zone_top:"Pełna szerokość, nad kolumnami",zone_left:"Lewa kolumna",zone_right:"Prawa kolumna",zone_bottom:"Pełna szerokość, pod kolumnami",zone_empty:"Brak elementów",move_up:"Przesuń w górę",move_down:"Przesuń w dół",image_size:"Rozmiar zdjęcia",image_size_small:"Mały",image_size_medium:"Średni",image_size_large:"Duży",image_position:"Położenie zdjęcia",image_position_left:"Po lewej",image_position_right:"Po prawej",image_position_top:"Wyśrodkowane u góry",collapsed_sections:"Sekcje zwinięte przy otwarciu",content_max_width:"Maksymalna szerokość treści",reset_recipe_layout:"Przywróć domyślny układ",recipe_view:"Otwórz przepis w",recipe_view_dialog:"Okno w karcie",recipe_view_webview:"Wbudowany widok Mealie",recipe_view_browser:"Nowa karta przeglądarki",recipe_tap_action:"Dotknięcie przepisu",recipe_hold_action:"Długie naciśnięcie przepisu",recipe_double_tap_action:"Dwukrotne dotknięcie przepisu",recipe_action_none:"Nic",settings_recipe_menu:"Menu ⋮",show_recipe_menu:"Pokaż przycisk menu ⋮",mealie_group_slug:"Grupa Mealie (slug)",settings_language:"Język",language:"Język",language_auto:"Automatyczny (język Home Assistant)",language_helper:"Zastępuje język Home Assistant dla tej karty, np. aby użyć wariantu regionalnego, takiego jak fr-CA.",shopping_list_entity:"Lista zakupów",title:"Tytuł",show_completed:"Pokaż ukończone produkty",show_add_item:"Pokaż pole dodawania",settings_shopping_list_card:"Ustawienia karty listy zakupów",show_categories:"Pokaż kategorie",show_tags:"Pokaż tagi",show_category_filters:"Pokaż filtry kategorii",show_tag_filters:"Pokaż filtry tagów",show_surprise_button:"Pokaż przycisk niespodzianki",sort_by:"Sortuj przepisy",sort_none:"Kolejność Mealie",sort_name:"Nazwa",sort_rating:"Ocena",sort_random:"Losowo",show_navigation:"Pokaż nawigację między okresami",show_plan_shopping_button:"Pokaż przycisk dodawania planu do listy zakupów",settings_timers:"Minutniki",timer_done_action:"Akcja po zakończeniu minutnika",timer_done_action_help:"Akcja Home Assistant wykonywana po zakończeniu minutnika kuchennego (TTS na głośniku, powiadomienie…). W jej danych: {timer} = czas zapisany słownie, {label} = nazwa widoczna na karcie, {step} = numer kroku, {recipe} = nazwa przepisu.",page_size:"Przepisy na stronę (0 = bez stronicowania)"},Ci={hour:"godzina",hours:"godziny",minute:"minuta",minutes:"minuty",hour_short:"godz",minute_short:"min",second:"sekunda",seconds:"sekundy"},ji={cards:Si,common:Mi,dialog:Ii,info:Ri,error:Ti,editor:Ei,time:Ci},Di={name_mealplan:"Plano de Refeições Mealie",description_mealplan:"Exibir as refeições do dia",name_recipes:"Receitas Mealie",description_recipes:"Exibir suas receitas da instância Mealie",view_recipe:"Ver receita",day_actions:"Ações do dia",recipe_actions:"Ações da receita",delete_mealplan:"Remover do plano",edit_mealplan:"Editar entrada do plano",random_mealplan:"Refeição aleatória",name_shopping_list:"Lista de compras Mealie",description_shopping_list:"Marque e adicione itens a uma lista de compras do Mealie",surprise_recipe:"Me surpreenda",filter_recipes:"Filtrar receitas",show_filters:"Mostrar filtros",hide_filters:"Ocultar filtros",clear_filters:"Limpar filtros",previous_period:"Período anterior",next_period:"Próximo período",previous_page:"Receitas anteriores",next_page:"Próximas receitas"},Li={no_recipe:"Nenhuma receita",no_mealplan:"Nenhuma refeição",today:"Hoje",tomorrow:"Amanhã",breakfast:"Café da manhã",lunch:"Almoço",dinner:"Jantar",side:"Acompanhamento",dessert:"Sobremesa",drink:"Bebida",snack:"Lanche",search_placeholder:"Pesquisar receitas...",retry:"Tentar novamente"},Pi={add_to_mealplan:"Adicionar ao plano de refeições",add_recipe_to_mealplan:"Adicionar ao plano de refeições",select_date:"Selecionar uma data",select_meal_type:"Tipo de refeição",select_recipe:"Selecionar uma receita",view_as_list:"Visualização em lista",view_as_grid:"Visualização em grade",recipe_added_success:"Receita adicionada ao plano",cancel:"Cancelar",add:"Adicionar",mealplan_deleted_success:"Refeição removida do plano",confirm_delete_title:"Remover esta refeição?",confirm:"Confirmar",ingredients:"Ingredientes",instructions:"Instruções",times:"Tempos",prep_time:"Preparo",cooking_time:"Cozimento",total_time:"Total",add_note_to_mealplan:"Adicionar uma nota",note_title:"Título",note_text:"Nota (opcional)",note_added_success:"Nota adicionada ao plano",servings:"Porções",decrease_servings:"Diminuir porções",increase_servings:"Aumentar porções",edit_mealplan:"Editar entrada do plano",mealplan_updated_success:"Entrada do plano atualizada",save:"Salvar",add_favorite:"Adicionar aos favoritos",remove_favorite:"Remover dos favoritos",add_to_shopping_list:"Adicionar à lista de compras",select_shopping_list:"Selecionar lista de compras",shopping_list_quantity:"Multiplicador de quantidade",recipe_added_to_shopping_list:"Receita adicionada à lista de compras",no_shopping_lists:"Nenhuma lista de compras disponível",no_ingredients:"Nenhum ingrediente disponível",next:"Próximo",back:"Voltar",select_all:"Selecionar tudo",import_recipe:"Importar receita",import_url:"URL da receita",import_include_tags:"Incluir tags",import:"Importar",recipe_imported_success:"Receita importada",open_in_mealie:"Abrir no Mealie",start_cooking:"Iniciar modo de cozinha",exit_cooking:"Sair do modo de cozinha",step:"Passo",previous_step:"Anterior",next_step:"Próximo",step_ingredients:"Para este passo",add_timer:"Timer",start_timer:"Iniciar timer",rating_value:"{rating} de 5",not_rated:"Ainda sem avaliação",dismiss_timer:"Fechar timer",timer_done:"Timer finalizado: {timer}",add_item:"Adicionar item",item_name:"Novo item",completed_items:"Concluídos",clear_completed:"Limpar concluídos",remove_item:"Remover item",empty_shopping_list:"A lista de compras está vazia",all_ingredients:"Todos os ingredientes",recipe_source:"Fonte",notes:"Notas",nutrition:"Informações nutricionais",calories:"Calorias",fat:"Gorduras",saturated_fat:"Gorduras saturadas",unsaturated_fat:"Gorduras insaturadas",trans_fat:"Gorduras trans",carbohydrates:"Carboidratos",sugar:"Açúcares",fiber:"Fibras",protein:"Proteínas",sodium:"Sódio",cholesterol:"Colesterol",recipe_yield:"Rendimento",replace_recipe:"Substituir receita",add_plan_to_shopping_list:"Adicionar o plano de refeições à lista de compras",planned_recipes:"Receitas planejadas",plan_added_to_shopping_list:"{count} receitas adicionadas à lista de compras",add_ingredients_to_shopping_list:"Adicionar {count} ingredientes à lista",ingredients_added_to_shopping_list:"{count} ingredientes adicionados à lista de compras",add_ingredient_to_shopping_list:"Adicionar 1 ingrediente à lista",ingredient_added_to_shopping_list:"1 ingrediente adicionado à lista de compras"},Oi={no_url:"Configure a URL Mealie para ativar imagens e links para receitas."},Ni={no_integration:"Select a Mealie integration in the card settings",missing_config:"Erro ao carregar a configuração",error_loading:"Erro ao carregar dados",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Erro ao remover refeição",error_updating_mealplan:"Erro ao atualizar plano de refeições",no_shopping_list:"Nenhuma lista de compras do Mealie encontrada. Selecione uma nas configurações do cartão",error_updating_shopping_list:"Erro ao atualizar a lista de compras",timer_action_failed:"Falha na ação de fim do temporizador",favorites_unavailable:"Sua integração Mealie não oferece suporte a favoritos. Todas as receitas são exibidas"},Fi={integration:"Mealie integration",entry_types:"Tipos de refeição para exibir",loading:"Carregando...",mealie_url:"URL do Mealie",image_url:"URL ou caminho local das imagens (opcional)",number_of_recipes:"Número de receitas para exibir",settings_recipes_card:"Configuração de exibição",settings_infos:"Informações da receita",settings_image:"Imagem",settings_times:"Tempos",settings_title_layout:"Layout",show_image:"Exibir imagem",show_rating:"Exibir avaliação",show_favorite:"Mostrar favorito",show_servings:"Porções e Quantidade",show_description:"Exibir descrição",show_prep_time:"Exibir tempo de preparo",show_cooking_time:"Exibir tempo de cozimento",show_total_time:"Exibir tempo total",layout_mode:"Disposição",days_columns:"Colunas de dias",recipes_columns:"Colunas de refeições",layout_vertical:"Vertical",layout_horizontal:"Refeições lado a lado",layout_side_by_side:"Dias lado a lado",layout_days_and_meals_side_by_side:"Dias e refeições lado a lado",days_range:"Dias exibidos",days_range_helper:"Um número (ex.: 3 = daqui a 3 dias) ou um intervalo (ex.: 0-6 = hoje e os 6 dias seguintes)",days_range_invalid:"“{value}” não é válido: o cartão mostra o dia de hoje. Informe um número (ex.: 3) ou um intervalo (ex.: 0-6).",support_project:"Apoiar o projeto",day_header_format:"Formato do cabeçalho do dia",day_header_format_long:"Data completa",day_header_format_short:"Mês abreviado",day_header_format_weekday:"Apenas o dia da semana",show_search:"Barra de pesquisa",show_favorites_only:"Apenas favoritos",show_import_button:"Mostrar botão de importação",show_random_button:"Mostrar botão de refeição aleatória",settings_meal_actions:"Ações das refeições",settings_recipe_actions:"Ações nas receitas",show_add_recipe_button:"Mostrar botão Adicionar receita",show_note_button:"Mostrar botão Adicionar nota",settings_recipe_view:"Abertura de receitas",settings_recipe_details:"Conteúdo e layout da receita",zone_below_image:"Abaixo da imagem",zone_beside_image:"Ao lado da imagem",zone_top:"Largura total, acima das colunas",zone_left:"Coluna esquerda",zone_right:"Coluna direita",zone_bottom:"Largura total, abaixo das colunas",zone_empty:"Nenhum elemento",move_up:"Mover para cima",move_down:"Mover para baixo",image_size:"Tamanho da imagem",image_size_small:"Pequena",image_size_medium:"Média",image_size_large:"Grande",image_position:"Posição da imagem",image_position_left:"Esquerda",image_position_right:"Direita",image_position_top:"Centralizada no topo",collapsed_sections:"Seções recolhidas ao abrir",content_max_width:"Largura máxima do conteúdo",reset_recipe_layout:"Restaurar o layout padrão",recipe_view:"Abrir a receita em",recipe_view_dialog:"Diálogo no cartão",recipe_view_webview:"Visualização Mealie integrada",recipe_view_browser:"Nova aba do navegador",recipe_tap_action:"Toque em uma receita",recipe_hold_action:"Toque longo em uma receita",recipe_double_tap_action:"Toque duplo em uma receita",recipe_action_none:"Nada",settings_recipe_menu:"Menu ⋮",show_recipe_menu:"Mostrar o botão do menu ⋮",mealie_group_slug:"Grupo do Mealie (slug)",settings_language:"Idioma",language:"Idioma",language_auto:"Automático (idioma do Home Assistant)",language_helper:"Substitui o idioma do Home Assistant para este cartão, por exemplo para usar uma variante regional como fr-CA.",shopping_list_entity:"Lista de compras",title:"Título",show_completed:"Mostrar itens concluídos",show_add_item:"Mostrar o campo de adição",settings_shopping_list_card:"Configurações do cartão de lista de compras",show_categories:"Mostrar categorias",show_tags:"Mostrar tags",show_category_filters:"Mostrar filtros por categoria",show_tag_filters:"Mostrar filtros por tag",show_surprise_button:"Mostrar botão surpresa",sort_by:"Ordenar receitas",sort_none:"Ordem do Mealie",sort_name:"Nome",sort_rating:"Avaliação",sort_random:"Aleatório",show_navigation:"Mostrar navegação entre períodos",show_plan_shopping_button:"Mostrar botão para adicionar o plano à lista de compras",settings_timers:"Temporizadores",timer_done_action:"Ação ao fim de um temporizador",timer_done_action_help:'Ação do Home Assistant executada ao fim de um temporizador de cozinha (TTS em um alto-falante, notificação…). Nos dados: {timer} = duração por extenso ("5 segundos"), {label} = nome exibido no cartão, {step} = número do passo, {recipe} = nome da receita.',page_size:"Receitas por página (0 = sem paginação)"},Vi={hour:"hora",hours:"horas",minute:"minuto",minutes:"minutos",hour_short:"h",minute_short:"min",second:"segundo",seconds:"segundos"},Ui={cards:Di,common:Li,dialog:Pi,info:Oi,error:Ni,editor:Fi,time:Vi},Bi={name_mealplan:"Plano de Refeições Mealie",description_mealplan:"Mostrar as refeições do dia",name_recipes:"Receitas Mealie",description_recipes:"Mostrar as suas receitas da instância Mealie",view_recipe:"Ver receita",day_actions:"Ações do dia",recipe_actions:"Ações da receita",delete_mealplan:"Remover do plano",edit_mealplan:"Editar entrada do plano",random_mealplan:"Refeição aleatória",name_shopping_list:"Lista de compras Mealie",description_shopping_list:"Marque e adicione artigos a uma lista de compras do Mealie",surprise_recipe:"Surpreende-me",filter_recipes:"Filtrar receitas",show_filters:"Mostrar filtros",hide_filters:"Ocultar filtros",clear_filters:"Limpar filtros",previous_period:"Período anterior",next_period:"Período seguinte",previous_page:"Receitas anteriores",next_page:"Receitas seguintes"},Hi={no_recipe:"Nenhuma receita",no_mealplan:"Nenhuma refeição",today:"Hoje",tomorrow:"Amanhã",breakfast:"Pequeno-almoço",lunch:"Almoço",dinner:"Jantar",side:"Acompanhamento",dessert:"Sobremesa",drink:"Bebida",snack:"Lanche",search_placeholder:"Pesquisar receitas...",retry:"Tentar novamente"},Ki={add_to_mealplan:"Adicionar ao plano de refeições",add_recipe_to_mealplan:"Adicionar ao plano de refeições",select_date:"Selecionar uma data",select_meal_type:"Tipo de refeição",select_recipe:"Selecionar uma receita",view_as_list:"Vista de lista",view_as_grid:"Vista de grelha",recipe_added_success:"Receita adicionada ao plano",cancel:"Cancelar",add:"Adicionar",mealplan_deleted_success:"Refeição removida do plano",confirm_delete_title:"Remover esta refeição?",confirm:"Confirmar",ingredients:"Ingredientes",instructions:"Instruções",times:"Tempos",prep_time:"Preparação",cooking_time:"Cozimento",total_time:"Total",add_note_to_mealplan:"Adicionar uma nota",note_title:"Título",note_text:"Nota (opcional)",note_added_success:"Nota adicionada ao plano",servings:"Porções",decrease_servings:"Diminuir porções",increase_servings:"Aumentar porções",edit_mealplan:"Editar entrada do plano",mealplan_updated_success:"Entrada do plano atualizada",save:"Guardar",add_favorite:"Adicionar aos favoritos",remove_favorite:"Remover dos favoritos",add_to_shopping_list:"Adicionar à lista de compras",select_shopping_list:"Selecionar lista de compras",shopping_list_quantity:"Multiplicador de quantidade",recipe_added_to_shopping_list:"Receita adicionada à lista de compras",no_shopping_lists:"Nenhuma lista de compras disponível",no_ingredients:"Nenhum ingrediente disponível",next:"Próximo",back:"Voltar",select_all:"Selecionar tudo",import_recipe:"Importar receita",import_url:"URL da receita",import_include_tags:"Incluir tags",import:"Importar",recipe_imported_success:"Receita importada",open_in_mealie:"Abrir no Mealie",start_cooking:"Iniciar modo de cozinha",exit_cooking:"Sair do modo de cozinha",step:"Passo",previous_step:"Anterior",next_step:"Seguinte",step_ingredients:"Para este passo",add_timer:"Temporizador",start_timer:"Iniciar temporizador",rating_value:"{rating} de 5",not_rated:"Ainda sem classificação",dismiss_timer:"Fechar temporizador",timer_done:"Temporizador terminado: {timer}",add_item:"Adicionar artigo",item_name:"Novo artigo",completed_items:"Concluídos",clear_completed:"Limpar concluídos",remove_item:"Remover artigo",empty_shopping_list:"A lista de compras está vazia",all_ingredients:"Todos os ingredientes",recipe_source:"Fonte",notes:"Notas",nutrition:"Informação nutricional",calories:"Calorias",fat:"Lípidos",saturated_fat:"Gorduras saturadas",unsaturated_fat:"Gorduras insaturadas",trans_fat:"Gorduras trans",carbohydrates:"Hidratos de carbono",sugar:"Açúcares",fiber:"Fibra",protein:"Proteínas",sodium:"Sódio",cholesterol:"Colesterol",recipe_yield:"Rendimento",replace_recipe:"Substituir receita",add_plan_to_shopping_list:"Adicionar o plano de refeições à lista de compras",planned_recipes:"Receitas planeadas",plan_added_to_shopping_list:"{count} receitas adicionadas à lista de compras",add_ingredients_to_shopping_list:"Adicionar {count} ingredientes à lista",ingredients_added_to_shopping_list:"{count} ingredientes adicionados à lista de compras",add_ingredient_to_shopping_list:"Adicionar 1 ingrediente à lista",ingredient_added_to_shopping_list:"1 ingrediente adicionado à lista de compras"},qi={no_url:"Configure o URL Mealie para ativar imagens e links para receitas."},Wi={no_integration:"Select a Mealie integration in the card settings",missing_config:"Erro ao carregar a configuração",error_loading:"Erro ao carregar dados",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Erro ao remover refeição",error_updating_mealplan:"Erro ao atualizar plano de refeições",no_shopping_list:"Nenhuma lista de compras do Mealie encontrada. Selecione uma nas definições do cartão",error_updating_shopping_list:"Erro ao atualizar a lista de compras",timer_action_failed:"Falha na ação de fim do temporizador",favorites_unavailable:"A sua integração Mealie não suporta favoritos. São apresentadas todas as receitas"},Gi={integration:"Mealie integration",entry_types:"Tipos de refeição a exibir",loading:"A carregar...",mealie_url:"URL do Mealie",image_url:"URL ou caminho local das imagens (opcional)",number_of_recipes:"Número de receitas a exibir",settings_recipes_card:"Configuração de exibição",settings_infos:"Informações da receita",settings_image:"Imagem",settings_times:"Tempos",settings_title_layout:"Disposição",show_image:"Mostrar imagem",show_rating:"Mostrar avaliação",show_favorite:"Mostrar favorito",show_servings:"Porções e quantidade",show_description:"Mostrar descrição",show_prep_time:"Mostrar tempo de preparação",show_cooking_time:"Mostrar tempo de cozedura",show_total_time:"Mostrar tempo total",layout_mode:"Disposição",days_columns:"Colunas de dias",recipes_columns:"Colunas de refeições",layout_vertical:"Vertical",layout_horizontal:"Refeições lado a lado",layout_side_by_side:"Dias lado a lado",layout_days_and_meals_side_by_side:"Dias e refeições lado a lado",days_range:"Dias apresentados",days_range_helper:"Um número (ex.: 3 = daqui a 3 dias) ou um intervalo (ex.: 0-6 = hoje e os 6 dias seguintes)",days_range_invalid:"«{value}» não é válido: o cartão mostra o dia de hoje. Indique um número (ex.: 3) ou um intervalo (ex.: 0-6).",support_project:"Apoiar o projeto",day_header_format:"Formato do cabeçalho do dia",day_header_format_long:"Data completa",day_header_format_short:"Mês abreviado",day_header_format_weekday:"Apenas o dia da semana",show_search:"Barra de pesquisa",show_favorites_only:"Apenas favoritos",show_import_button:"Mostrar botão de importação",show_random_button:"Mostrar botão de refeição aleatória",settings_meal_actions:"Ações das refeições",settings_recipe_actions:"Ações nas receitas",show_add_recipe_button:"Mostrar botão Adicionar receita",show_note_button:"Mostrar botão Adicionar nota",settings_recipe_view:"Abertura de receitas",settings_recipe_details:"Conteúdo e disposição da receita",zone_below_image:"Por baixo da imagem",zone_beside_image:"Ao lado da imagem",zone_top:"Largura total, acima das colunas",zone_left:"Coluna esquerda",zone_right:"Coluna direita",zone_bottom:"Largura total, abaixo das colunas",zone_empty:"Nenhum elemento",move_up:"Mover para cima",move_down:"Mover para baixo",image_size:"Tamanho da imagem",image_size_small:"Pequena",image_size_medium:"Média",image_size_large:"Grande",image_position:"Posição da imagem",image_position_left:"Esquerda",image_position_right:"Direita",image_position_top:"Centrada no topo",collapsed_sections:"Secções recolhidas ao abrir",content_max_width:"Largura máxima do conteúdo",reset_recipe_layout:"Repor a disposição predefinida",recipe_view:"Abrir a receita em",recipe_view_dialog:"Diálogo no cartão",recipe_view_webview:"Vista Mealie integrada",recipe_view_browser:"Novo separador do navegador",recipe_tap_action:"Toque numa receita",recipe_hold_action:"Toque longo numa receita",recipe_double_tap_action:"Toque duplo numa receita",recipe_action_none:"Nada",settings_recipe_menu:"Menu ⋮",show_recipe_menu:"Mostrar o botão do menu ⋮",mealie_group_slug:"Grupo do Mealie (slug)",settings_language:"Idioma",language:"Idioma",language_auto:"Automático (idioma do Home Assistant)",language_helper:"Substitui o idioma do Home Assistant para este cartão, por exemplo para usar uma variante regional como fr-CA.",shopping_list_entity:"Lista de compras",title:"Título",show_completed:"Mostrar artigos concluídos",show_add_item:"Mostrar o campo de adição",settings_shopping_list_card:"Definições do cartão de lista de compras",show_categories:"Mostrar categorias",show_tags:"Mostrar etiquetas",show_category_filters:"Mostrar filtros por categoria",show_tag_filters:"Mostrar filtros por etiqueta",show_surprise_button:"Mostrar botão surpresa",sort_by:"Ordenar receitas",sort_none:"Ordem do Mealie",sort_name:"Nome",sort_rating:"Classificação",sort_random:"Aleatório",show_navigation:"Mostrar navegação entre períodos",show_plan_shopping_button:"Mostrar botão para adicionar o plano à lista de compras",settings_timers:"Temporizadores",timer_done_action:"Ação no fim de um temporizador",timer_done_action_help:"Ação do Home Assistant executada no fim de um temporizador de cozinha (TTS num altifalante, notificação…). Nos seus dados: {timer} = duração por extenso («5 segundos»), {label} = nome mostrado no cartão, {step} = número do passo, {recipe} = nome da receita.",page_size:"Receitas por página (0 = sem paginação)"},Zi={hour:"hora",hours:"horas",minute:"minuto",minutes:"minutos",hour_short:"h",minute_short:"min",second:"segundo",seconds:"segundos"},Ji={cards:Bi,common:Hi,dialog:Ki,info:qi,error:Wi,editor:Gi,time:Zi},Qi={name_mealplan:"Plan de Mese Mealie",description_mealplan:"Afișează mesele zilei",name_recipes:"Rețete Mealie",description_recipes:"Afișează rețetele tale din instanța Mealie",view_recipe:"Vezi rețeta",day_actions:"Acțiunile zilei",recipe_actions:"Acțiuni rețetă",delete_mealplan:"Șterge din plan",edit_mealplan:"Editează intrarea din plan",random_mealplan:"Masă aleatorie",name_shopping_list:"Listă de cumpărături Mealie",description_shopping_list:"Bifează și adaugă articole într-o listă de cumpărături Mealie",surprise_recipe:"Surprinde-mă",filter_recipes:"Filtrează rețetele",show_filters:"Afișează filtrele",hide_filters:"Ascunde filtrele",clear_filters:"Șterge filtrele",previous_period:"Perioada anterioară",next_period:"Perioada următoare",previous_page:"Rețetele anterioare",next_page:"Rețetele următoare"},Yi={no_recipe:"Nicio rețetă",no_mealplan:"Nicio masă",today:"Astăzi",tomorrow:"Mâine",breakfast:"Micul dejun",lunch:"Prânz",dinner:"Cină",side:"Garnitură",dessert:"Desert",drink:"Băutură",snack:"Gustare",search_placeholder:"Caută rețete...",retry:"Reîncearcă"},Xi={add_to_mealplan:"Adaugă la planul de mese",add_recipe_to_mealplan:"Adaugă la planul de mese",select_date:"Selectează o dată",select_meal_type:"Tipul mesei",select_recipe:"Selectează o rețetă",view_as_list:"Vizualizare listă",view_as_grid:"Vizualizare grilă",recipe_added_success:"Rețetă adăugată la plan",cancel:"Anulează",add:"Adaugă",mealplan_deleted_success:"Masă ștearsă din plan",confirm_delete_title:"Ștergeți această masă?",confirm:"Confirmă",ingredients:"Ingrediente",instructions:"Instrucțiuni",times:"Timpi",prep_time:"Pregătire",cooking_time:"Gătit",total_time:"Total",add_note_to_mealplan:"Adaugă o notă",note_title:"Titlu",note_text:"Notă (opțional)",note_added_success:"Notă adăugată la plan",servings:"Porții",decrease_servings:"Reduce porțiile",increase_servings:"Crește porțiile",edit_mealplan:"Editează intrarea din plan",mealplan_updated_success:"Intrare din plan actualizată",save:"Salvează",add_favorite:"Adaugă la favorite",remove_favorite:"Elimină din favorite",add_to_shopping_list:"Adaugă la lista de cumpărături",select_shopping_list:"Selectează lista de cumpărături",shopping_list_quantity:"Multiplicator de cantitate",recipe_added_to_shopping_list:"Rețetă adăugată la lista de cumpărături",no_shopping_lists:"Nicio listă de cumpărături disponibilă",no_ingredients:"Niciun ingredient disponibil",next:"Înainte",back:"Înapoi",select_all:"Selectează tot",import_recipe:"Importă rețetă",import_url:"URL rețetă",import_include_tags:"Include etichete",import:"Importă",recipe_imported_success:"Rețetă importată",open_in_mealie:"Deschide în Mealie",start_cooking:"Pornește modul de gătit",exit_cooking:"Ieși din modul de gătit",step:"Pasul",previous_step:"Anterior",next_step:"Următorul",step_ingredients:"Pentru acest pas",add_timer:"Cronometru",start_timer:"Pornește cronometrul",rating_value:"{rating} din 5",not_rated:"Neevaluată încă",dismiss_timer:"Închide cronometrul",timer_done:"Cronometru terminat: {timer}",add_item:"Adaugă articol",item_name:"Articol nou",completed_items:"Finalizate",clear_completed:"Șterge finalizatele",remove_item:"Elimină articolul",empty_shopping_list:"Lista de cumpărături este goală",all_ingredients:"Toate ingredientele",recipe_source:"Sursă",notes:"Note",nutrition:"Valori nutriționale",calories:"Calorii",fat:"Grăsimi",saturated_fat:"Grăsimi saturate",unsaturated_fat:"Grăsimi nesaturate",trans_fat:"Grăsimi trans",carbohydrates:"Carbohidrați",sugar:"Zaharuri",fiber:"Fibre",protein:"Proteine",sodium:"Sodiu",cholesterol:"Colesterol",recipe_yield:"Randament",replace_recipe:"Înlocuiește rețeta",add_plan_to_shopping_list:"Adaugă planul de mese în lista de cumpărături",planned_recipes:"Rețete planificate",plan_added_to_shopping_list:"{count} rețete adăugate în lista de cumpărături",add_ingredients_to_shopping_list:"Adaugă {count} ingrediente în listă",ingredients_added_to_shopping_list:"{count} ingrediente adăugate în lista de cumpărături",add_ingredient_to_shopping_list:"Adaugă 1 ingredient în listă",ingredient_added_to_shopping_list:"1 ingredient adăugat în lista de cumpărături"},ea={no_url:"Configurează URL-ul Mealie pentru a activa imaginile și linkurile către rețete."},ta={no_integration:"Select a Mealie integration in the card settings",missing_config:"Eroare la încărcarea configurației",error_loading:"Eroare la încărcarea datelor",error_adding_recipe:"Error adding recipe",error_deleting_mealplan:"Eroare la ștergerea mesei",error_updating_mealplan:"Eroare la actualizarea planului de mese",no_shopping_list:"Nu a fost găsită nicio listă de cumpărături Mealie. Selectează una în setările cardului",error_updating_shopping_list:"Eroare la actualizarea listei de cumpărături",timer_action_failed:"Acțiunea de la terminarea cronometrului a eșuat",favorites_unavailable:"Integrarea Mealie nu acceptă favorite. Sunt afișate toate rețetele"},ia={integration:"Mealie integration",entry_types:"Tipuri de mese de afișat",loading:"Se încarcă...",mealie_url:"URL Mealie",image_url:"URL sau cale locală pentru imagini (opțional)",number_of_recipes:"Număr de rețete de afișat",settings_recipes_card:"Configurare afișare",settings_infos:"Informații rețetă",settings_image:"Imagine",settings_times:"Timpuri",settings_title_layout:"Aspect",show_image:"Afișează imaginea",show_rating:"Afișează evaluarea",show_favorite:"Arată favorit",show_servings:"Porții și Cantitate",show_description:"Afișează descrierea",show_prep_time:"Afișează timpul de preparare",show_cooking_time:"Afișează timpul de gătit",show_total_time:"Afișează timpul total",layout_mode:"Dispunere",days_columns:"Coloane de zile",recipes_columns:"Coloane de mese",layout_vertical:"Vertical",layout_horizontal:"Mese alăturate",layout_side_by_side:"Zile alăturate",layout_days_and_meals_side_by_side:"Zile și mese alăturate",days_range:"Zile afișate",days_range_helper:"Un număr (ex. 3 = peste 3 zile) sau un interval (ex. 0-6 = azi și următoarele 6 zile)",days_range_invalid:"„{value}” nu este valid, așa că se afișează ziua de azi. Introduceți un număr (ex. 3) sau un interval (ex. 0-6).",support_project:"Susține proiectul",day_header_format:"Formatul antetului zilei",day_header_format_long:"Data completă",day_header_format_short:"Lună prescurtată",day_header_format_weekday:"Doar ziua săptămânii",show_search:"Bara de căutare",show_favorites_only:"Doar favorite",show_import_button:"Afișează butonul de import",show_random_button:"Afișează butonul de masă aleatorie",settings_meal_actions:"Acțiuni pentru mese",settings_recipe_actions:"Acțiuni asupra rețetelor",show_add_recipe_button:"Afișează butonul Adaugă rețetă",show_note_button:"Afișează butonul Adaugă notă",settings_recipe_view:"Deschiderea rețetelor",settings_recipe_details:"Conținutul și aspectul rețetei",zone_below_image:"Sub imagine",zone_beside_image:"Lângă imagine",zone_top:"Lățime completă, deasupra coloanelor",zone_left:"Coloana din stânga",zone_right:"Coloana din dreapta",zone_bottom:"Lățime completă, sub coloane",zone_empty:"Niciun element",move_up:"Mută în sus",move_down:"Mută în jos",image_size:"Dimensiunea imaginii",image_size_small:"Mică",image_size_medium:"Medie",image_size_large:"Mare",image_position:"Poziția imaginii",image_position_left:"Stânga",image_position_right:"Dreapta",image_position_top:"Centrată sus",collapsed_sections:"Secțiuni restrânse la deschidere",content_max_width:"Lățimea maximă a conținutului",reset_recipe_layout:"Restabilește aspectul implicit",recipe_view:"Deschide rețeta în",recipe_view_dialog:"Dialog în card",recipe_view_webview:"Vizualizare Mealie integrată",recipe_view_browser:"Filă nouă de browser",recipe_tap_action:"Atingere pe o rețetă",recipe_hold_action:"Apăsare lungă pe o rețetă",recipe_double_tap_action:"Atingere dublă pe o rețetă",recipe_action_none:"Nimic",settings_recipe_menu:"Meniu ⋮",show_recipe_menu:"Afișează butonul meniului ⋮",mealie_group_slug:"Grup Mealie (slug)",settings_language:"Limbă",language:"Limbă",language_auto:"Automat (limba Home Assistant)",language_helper:"Înlocuiește limba Home Assistant pentru acest card, de exemplu pentru a folosi o variantă regională precum fr-CA.",shopping_list_entity:"Listă de cumpărături",title:"Titlu",show_completed:"Afișează articolele finalizate",show_add_item:"Afișează câmpul de adăugare",settings_shopping_list_card:"Setările cardului listă de cumpărături",show_categories:"Afișează categoriile",show_tags:"Afișează etichetele",show_category_filters:"Afișează filtrele pe categorii",show_tag_filters:"Afișează filtrele pe etichete",show_surprise_button:"Afișează butonul surpriză",sort_by:"Sortează rețetele",sort_none:"Ordinea din Mealie",sort_name:"Nume",sort_rating:"Evaluare",sort_random:"Aleatoriu",show_navigation:"Afișează navigarea între perioade",show_plan_shopping_button:"Afișează butonul de adăugare a planului în lista de cumpărături",settings_timers:"Cronometre",timer_done_action:"Acțiune la terminarea unui cronometru",timer_done_action_help:"Acțiune Home Assistant executată la terminarea unui cronometru de gătit (TTS pe o boxă, notificare…). În datele sale: {timer} = durata în cuvinte („5 secunde”), {label} = numele afișat pe card, {step} = numărul pasului, {recipe} = numele rețetei.",page_size:"Rețete pe pagină (0 = fără paginare)"},aa={hour:"oră",hours:"ore",minute:"minut",minutes:"minute",hour_short:"h",minute_short:"min",second:"secundă",seconds:"secunde"},sa={cards:Qi,common:Yi,dialog:Xi,info:ea,error:ta,editor:ia,time:aa},ra={name_mealplan:"Mealie Måltidsplan",description_mealplan:"Visa dagens måltider",name_recipes:"Mealie Recept",description_recipes:"Visa dina recept från Mealie-instansen",view_recipe:"Visa recept",day_actions:"Dagens åtgärder",recipe_actions:"Receptåtgärder",delete_mealplan:"Ta bort från planen",edit_mealplan:"Redigera måltidsplanering",random_mealplan:"Slumpmässig måltid",name_shopping_list:"Mealie inköpslista",description_shopping_list:"Bocka av och lägg till varor i en Mealie-inköpslista",surprise_recipe:"Överraska mig",filter_recipes:"Filtrera recept",show_filters:"Visa filter",hide_filters:"Dölj filter",clear_filters:"Rensa filter",previous_period:"Föregående period",next_period:"Nästa period",previous_page:"Föregående recept",next_page:"Nästa recept"},na={no_recipe:"Inget recept",no_mealplan:"Ingen måltid",today:"Idag",tomorrow:"Imorgon",breakfast:"Frukost",lunch:"Lunch",dinner:"Middag",side:"Tillbehör",dessert:"Efterrätt",drink:"Dryck",snack:"Mellanmål",search_placeholder:"Sök recept...",retry:"Försök igen"},oa={add_to_mealplan:"Lägg till i måltidsplanen",add_recipe_to_mealplan:"Lägg till i måltidsplanen",select_date:"Välj ett datum",select_meal_type:"Måltidstyp",select_recipe:"Välj ett recept",view_as_list:"Listvy",view_as_grid:"Rutnätsvy",recipe_added_success:"Receptet har lagts till i planen",cancel:"Avbryt",add:"Lägg till",mealplan_deleted_success:"Måltiden har tagits bort från planen",confirm_delete_title:"Ta bort den här måltiden?",confirm:"Bekräfta",ingredients:"Ingredienser",instructions:"Instruktioner",times:"Tider",prep_time:"Förberedelse",cooking_time:"Tillagning",total_time:"Totalt",add_note_to_mealplan:"Lägg till en anteckning",note_title:"Rubrik",note_text:"Anteckning (valfritt)",note_added_success:"Anteckningen har lagts till i planen",servings:"Portioner",decrease_servings:"Minska antal portioner",increase_servings:"Öka antal portioner",edit_mealplan:"Redigera måltidsplanering",mealplan_updated_success:"Måltidsplaneringen har uppdaterats",save:"Spara",add_favorite:"Lägg till i favoriter",remove_favorite:"Ta bort från favoriter",add_to_shopping_list:"Lägg till i inköpslista",select_shopping_list:"Välj inköpslista",shopping_list_quantity:"Antalsmultiplikator",recipe_added_to_shopping_list:"Receptet har lagts till i inköpslistan",no_shopping_lists:"Inga inköpslistor tillgängliga",no_ingredients:"Inga ingredienser tillgängliga",next:"Nästa",back:"Tillbaka",select_all:"Markera alla",import_recipe:"Importera recept",import_url:"Receptets URL",import_include_tags:"Inkludera taggar",import:"Importera",recipe_imported_success:"Receptet har importerats",open_in_mealie:"Öppna i Mealie",start_cooking:"Starta matlagningsläge",exit_cooking:"Avsluta matlagningsläge",step:"Steg",previous_step:"Föregående",next_step:"Nästa",step_ingredients:"För detta steg",add_timer:"Timer",start_timer:"Starta timer",rating_value:"{rating} av 5",not_rated:"Inte betygsatt ännu",dismiss_timer:"Stäng timer",timer_done:"Timer klar: {timer}",add_item:"Lägg till vara",item_name:"Ny vara",completed_items:"Klara",clear_completed:"Rensa klara",remove_item:"Ta bort vara",empty_shopping_list:"Inköpslistan är tom",all_ingredients:"Alla ingredienser",recipe_source:"Källa",notes:"Anteckningar",nutrition:"Näringsvärden",calories:"Kalorier",fat:"Fett",saturated_fat:"Mättat fett",unsaturated_fat:"Omättat fett",trans_fat:"Transfett",carbohydrates:"Kolhydrater",sugar:"Socker",fiber:"Fibrer",protein:"Protein",sodium:"Natrium",cholesterol:"Kolesterol",recipe_yield:"Ger",replace_recipe:"Ersätt recept",add_plan_to_shopping_list:"Lägg till matplanen i inköpslistan",planned_recipes:"Planerade recept",plan_added_to_shopping_list:"{count} recept har lagts till i inköpslistan",add_ingredients_to_shopping_list:"Lägg till {count} ingredienser i listan",ingredients_added_to_shopping_list:"{count} ingredienser har lagts till i inköpslistan",add_ingredient_to_shopping_list:"Lägg till 1 ingrediens i listan",ingredient_added_to_shopping_list:"1 ingrediens har lagts till i inköpslistan"},la={no_url:"Konfigurera Mealie-URL för att aktivera bilder och receptlänkar."},da={no_integration:"Välj en Mealie-integration i kortets inställningar",missing_config:"Fel vid inläsning av konfiguration",error_loading:"Fel vid inläsning av data",error_adding_recipe:"Fel när receptet skulle läggas till",error_deleting_mealplan:"Fel när måltiden skulle tas bort",error_updating_mealplan:"Fel när måltidsplanen skulle uppdateras",no_shopping_list:"Ingen Mealie-inköpslista hittades. Välj en i kortets inställningar",error_updating_shopping_list:"Fel vid uppdatering av inköpslistan",timer_action_failed:"Åtgärden vid timerns slut misslyckades",favorites_unavailable:"Din Mealie-integration stöder inte favoriter. Alla recept visas"},ca={integration:"Mealie-integration",entry_types:"Måltidstyper som ska visas",loading:"Laddar...",mealie_url:"Mealie-URL",image_url:"Bild-URL eller lokal sökväg (valfritt)",number_of_recipes:"Antal recept som ska visas",settings_recipes_card:"Visningsinställningar",settings_infos:"Receptdetaljer",settings_image:"Bild",settings_times:"Tider",settings_title_layout:"Layout",show_image:"Visa bild",show_rating:"Visa betyg",show_favorite:"Favoritrecept",show_servings:"Portioner och mängd",show_description:"Visa beskrivning",show_prep_time:"Visa förberedelsetid",show_cooking_time:"Visa tillagningstid",show_total_time:"Visa total tid",layout_mode:"Layout",days_columns:"Dagskolumner",recipes_columns:"Måltidskolumner",layout_vertical:"Vertikal",layout_horizontal:"Måltider sida vid sida",layout_side_by_side:"Dagar sida vid sida",layout_days_and_meals_side_by_side:"Dagar och måltider sida vid sida",days_range:"Dagar som visas",days_range_helper:"Ett antal (t.ex. 3 = 3 dagar från idag) eller ett intervall (t.ex. 0-6 = idag och de följande 6 dagarna)",days_range_invalid:"”{value}” är ogiltigt, så kortet visar idag. Ange ett antal (t.ex. 3) eller ett intervall (t.ex. 0-6).",support_project:"Stöd projektet",day_header_format:"Format för dagsrubrik",day_header_format_long:"Fullständigt datum",day_header_format_short:"Förkortad månad",day_header_format_weekday:"Endast veckodag",show_search:"Sökfält",show_favorites_only:"Endast favoriter",show_import_button:"Visa importknapp",show_random_button:"Visa knapp för slumpmässig måltid",settings_meal_actions:"Måltidsåtgärder",settings_recipe_actions:"Receptåtgärder",show_add_recipe_button:"Visa knapp för att lägga till recept",show_note_button:"Visa knapp för att lägga till anteckning",settings_recipe_view:"Öppna recept",settings_recipe_details:"Receptets innehåll och layout",zone_below_image:"Under bilden",zone_beside_image:"Bredvid bilden",zone_top:"Full bredd, ovanför kolumnerna",zone_left:"Vänster kolumn",zone_right:"Höger kolumn",zone_bottom:"Full bredd, under kolumnerna",zone_empty:"Inga element",move_up:"Flytta upp",move_down:"Flytta ned",image_size:"Bildstorlek",image_size_small:"Liten",image_size_medium:"Medel",image_size_large:"Stor",image_position:"Bildens placering",image_position_left:"Vänster",image_position_right:"Höger",image_position_top:"Centrerad överst",collapsed_sections:"Avsnitt som är hopfällda vid öppning",content_max_width:"Innehållets maximala bredd",reset_recipe_layout:"Återställ standardlayouten",recipe_view:"Öppna receptet i",recipe_view_dialog:"Dialogruta i kortet",recipe_view_webview:"Inbäddad Mealie-vy",recipe_view_browser:"Ny webbläsarflik",recipe_tap_action:"Tryck på ett recept",recipe_hold_action:"Långt tryck på ett recept",recipe_double_tap_action:"Dubbeltryck på ett recept",recipe_action_none:"Ingenting",settings_recipe_menu:"Meny ⋮",show_recipe_menu:"Visa knappen för menyn ⋮",mealie_group_slug:"Mealie-grupp (slug)",settings_language:"Språk",language:"Språk",language_auto:"Automatiskt (Home Assistants språk)",language_helper:"Ersätter Home Assistants språk för detta kort, t.ex. för att använda en regional variant som fr-CA.",shopping_list_entity:"Inköpslista",title:"Titel",show_completed:"Visa klara varor",show_add_item:"Visa fältet för att lägga till",settings_shopping_list_card:"Inställningar för inköpslistekort",show_categories:"Visa kategorier",show_tags:"Visa taggar",show_category_filters:"Visa kategorifilter",show_tag_filters:"Visa taggfilter",show_surprise_button:"Visa överraskningsknapp",sort_by:"Sortera recept",sort_none:"Mealies ordning",sort_name:"Namn",sort_rating:"Betyg",sort_random:"Slumpmässig",show_navigation:"Visa periodnavigering",show_plan_shopping_button:"Visa knapp för att lägga till matplanen i inköpslistan",settings_timers:"Timers",timer_done_action:"Åtgärd när en timer är klar",timer_done_action_help:'Home Assistant-åtgärd som körs när en matlagningstimer är klar (TTS på en högtalare, avisering…). I dess data: {timer} = längd i ord ("5 sekunder"), {label} = namn på kortet, {step} = stegnummer, {recipe} = receptets namn.',page_size:"Recept per sida (0 = ingen sidindelning)"},pa={hour:"timme",hours:"timmar",minute:"minut",minutes:"minuter",hour_short:"h",minute_short:"min",second:"sekund",seconds:"sekunder"},_a={cards:ra,common:na,dialog:oa,info:la,error:da,editor:ca,time:pa};const ha={da:yt,de:Mt,en:Pt,es:qt,fr:Object.freeze({__proto__:null,cards:ai,common:si,default:ci,dialog:ri,editor:li,error:oi,info:ni,time:di}),"fr-BE":Zt,"fr-CA":ii,it:Object.freeze({__proto__:null,cards:pi,common:_i,default:vi,dialog:hi,editor:mi,error:ui,info:gi,time:fi}),nl:Object.freeze({__proto__:null,cards:yi,common:bi,default:Ai,dialog:wi,editor:zi,error:ki,info:$i,time:xi}),pl:Object.freeze({__proto__:null,cards:Si,common:Mi,default:ji,dialog:Ii,editor:Ei,error:Ti,info:Ri,time:Ci}),"pt-BR":Object.freeze({__proto__:null,cards:Di,common:Li,default:Ui,dialog:Pi,editor:Fi,error:Ni,info:Oi,time:Vi}),pt:Object.freeze({__proto__:null,cards:Bi,common:Hi,default:Ji,dialog:Ki,editor:Gi,error:Wi,info:qi,time:Zi}),ro:Object.freeze({__proto__:null,cards:Qi,common:Yi,default:sa,dialog:Xi,editor:ia,error:ta,info:ea,time:aa}),sv:Object.freeze({__proto__:null,cards:ra,common:na,default:_a,dialog:oa,editor:ca,error:da,info:la,time:pa})};function ga(e,t){const i=ha[t];if(!i)return;const a=e.split(".").reduce((e,t)=>e&&"object"==typeof e?e[t]:void 0,i);return"string"==typeof a?a:void 0}const ua=Object.keys(ha).sort();function ma(e,t,i,a){let s;for(const i of function(e){const t=e.split("-")[0];return[...new Set([e,t,"en"])]}(e))if(s=ga(t,i),void 0!==s)break;return s??(s=t),i&&a?s.replace(i,a):s}const fa=new Map,va=new Map;function ya(e){const[t,i,a]=e.split("-").map(Number);return new Date(t,i-1,a)}const ba={long:{weekday:"long",month:"long",day:"numeric"},short:{weekday:"long",month:"short",day:"numeric"},weekday:{weekday:"long"}};function wa(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}const $a=/^(\d{1,3})\s*-\s*(\d{1,3})$/,ka=/^\d{1,3}$/;function za(e,t,i){if(e===t)return xa(e,i);const a=function(e){let t=va.get(e);return t||(t=new Intl.DateTimeFormat(e,{month:"short",day:"numeric"}),va.set(e,t)),t}(i.locale?.language??"en");return`${a.format(ya(e))} – ${a.format(ya(t))}`}function xa(e,t,i){const a=t.locale?.language??"en",s=function(e){return void 0!==e&&Object.prototype.hasOwnProperty.call(ba,e)}(i)?i:"long",r=ya(e),n=function(e){const t=new Date,i=new Date(t.getFullYear(),t.getMonth(),t.getDate());return Math.round((e.getTime()-i.getTime())/864e5)}(r);return 0===n?ma(a,"common.today"):1===n&&"weekday"===s?ma(a,"common.tomorrow"):function(e,t){const i=`${e}|${t}`;let a=fa.get(i);return a||(a=new Intl.DateTimeFormat(e,ba[t]),fa.set(i,a)),a}(a,s).format(r)}const Aa={hour:3600,minute:60,second:1},Sa={hour:["time.hour","time.hours","time.hour_short"],minute:["time.minute","time.minutes","time.minute_short"],second:["time.second","time.seconds"]},Ma={hour:["hr","hrs"],minute:["mins","mn"],second:["sec","secs","s"]},Ia={de:{second:["sek"]},pl:{hour:["godzin"],minute:["minut"],second:["sekund","sek"]},ro:{hour:["de ore"],minute:["de minute"],second:["de secunde"]},sv:{hour:["tim"],second:["sek"]}},Ra={"⅛":1/8,"¼":1/4,"⅓":1/3,"⅜":3/8,"½":.5,"⅝":5/8,"⅔":2/3,"¾":3/4,"⅞":7/8},Ta=`[${Object.keys(Ra).join("")}]`,Ea=`(?:\\d+\\s*${Ta}|${Ta}|\\d+\\s+\\d+[/⁄]\\d+|\\d+[/⁄]\\d+|\\d+(?:[.,]\\d+)?)`,Ca=/\d[.,/⁄]?$/,ja=new Map;function Da(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function La(e,t){return[...Sa[t].map(t=>ma(e,t)),...Ia[e.split("-")[0]]?.[t]??[],...Ma[t]].map(e=>e.toLowerCase().trim())}function Pa(e){const t=function(e){const t=new Map;for(const i of new Set([e,"en"]))for(const e of Object.keys(Sa))for(const a of La(i,e))t.has(a)||t.set(a,e);return t}(e),i=[...t.keys()].sort((e,t)=>t.length-e.length).map(Da),a=[e,"en"].map(e=>Da(ma(e,"time.hour_short").toLowerCase())),s=`(${i.join("|")})(?!\\p{L})`,r=`(?!\\d|[.,/⁄]\\d|\\s*[-–]\\s*\\d|\\s*(?:${i.join("|")})(?!\\p{L})|\\s*(?:°|%|[kmcd]?[gl](?!\\p{L})))`,n=`(\\d+)\\s*(?:${a.join("|")})\\s*([0-5]\\d)${r}`;return{pattern:new RegExp(`${n}|${`(${Ea})(?:\\s*[-–]\\s*(${Ea}))?\\s*${s}`}`,"giu"),units:t}}function Oa(e){return e.replace(new RegExp(Ta)," $&").trim().split(/\s+/).reduce((e,t)=>e+function(e){const[t,i]=e.split(/[/⁄]/);return void 0!==i?Number(i)?Number(t)/Number(i):0:Ra[e]??Number(e.replace(",","."))}(t),0)}function Na(e,t,i){return!!e&&Aa[e.unit]>Aa[t.unit]&&!i.slice(e.end,t.start).trim()}function Fa(e,t){return function(e,t){const i=[];for(const a of e){const e=i[i.length-1];Na(e,a,t)?i[i.length-1]={...a,seconds:e.seconds+a.seconds,label:t.slice(e.start,a.end),start:e.start,isRange:e.isRange||a.isRange}:i.push(a)}return i}(function(e,{pattern:t,units:i}){const a=[];for(const s of e.matchAll(t)){if(Ca.test(e.slice(0,s.index)))continue;const[t,r,n,o,l,d]=s,c={label:t,start:s.index,end:s.index+t.length};if(void 0!==r&&void 0!==n){a.push({...c,unit:"minute",seconds:3600*Number(r)+60*Number(n),isRange:!1});continue}const p=i.get(d?.toLowerCase()??""),_=l??o;p&&void 0!==_&&a.push({...c,unit:p,seconds:Math.round(Oa(_)*Aa[p]),isRange:void 0!==l})}return a}(e,function(e){let t=ja.get(e);return t||(t=Pa(e),ja.set(e,t)),t}(t)),e).map(({seconds:e,label:t,isRange:i})=>({seconds:e,label:t,isRange:i}))}const Va=[[.125,"⅛"],[.25,"¼"],[1/3,"⅓"],[.375,"⅜"],[.5,"½"],[.625,"⅝"],[2/3,"⅔"],[.75,"¾"],[.875,"⅞"]];function Ua(e,t="en"){const i=e?.replace(/\s+/g," ").trim()??"",a=function(e,t){const[i,...a]=Fa(e,t);return!i||a.length||i.isRange||i.label!==e?null:i.seconds}(i,t);return a&&a%60==0?Ba(a,t):i}function Ba(e,t="en"){const i=Math.round(e/60),a=Math.floor(i/60),s=i%60,r=[];return a&&r.push(`${a} ${ma(t,"time.hour_short")}`),!s&&a||r.push(`${s} ${ma(t,"time.minute_short")}`),r.join(" ")}const Ha=[{seconds:3600,singular:"time.hour",plural:"time.hours"},{seconds:60,singular:"time.minute",plural:"time.minutes"},{seconds:1,singular:"time.second",plural:"time.seconds"}];function Ka(e,t="en"){if(!e)return"";const i=`common.${e}`,a=ma(t,i);return a!==i?a:e.toUpperCase()}function qa(e){return je.map(t=>({value:t,label:e(`common.${t}`)}))}function Wa(e,t){const i=e<.1?{maximumSignificantDigits:2}:{maximumFractionDigits:2};return new Intl.NumberFormat(t,{...i,useGrouping:!1}).format(e)}function Ga(e,t,i){if(!i)return Wa(e,t);const a=Math.floor(e),s=e-a;if(a>0&&s<.02)return String(a);const r=Va.find(([e])=>Math.abs(s-e)<.02);return r?a>0?`${a} ${r[1]}`:r[1]:Wa(e,t)}function Za(e,t=1,i=!0,a="en"){const s=(e.quantity??0)*t,r=e.food?.name??e.referenced_recipe?.name;if(!s&&!r)return e.note||e.display||"";const n=s?function(e,t){if(!e)return"";if("string"==typeof e){if(e.trimStart().startsWith("{"))try{const t=JSON.parse(e);return(t.use_abbreviation??t.useAbbreviation)&&t.abbreviation?t.abbreviation:t.name??""}catch{if(/['"]use_abbreviation['"]\s*:\s*True/.test(e)||/'useAbbreviation'\s*:\s*True/.test(e)){const t=e.match(/['"]abbreviation['"]\s*:\s*'([^']+)'/);if(t?.[1])return t[1]}const t=e.match(/['"]name['"]\s*:\s*'([^']*)'/);return t?.[1]??""}return e}const i=t&&e.plural_abbreviation||e.abbreviation;return e.use_abbreviation&&i?i:t&&e.plural_name||(e.name??"")}(e.unit,s>1):"",o=e.food?(l=e.food,d=function(e,t,i){return!(e>0&&e<=1||t&&i.startsWith("en"))}(s,!!n,a),d&&l?.plural_name||(l?.name??"")):r??"";var l,d;const c=[s?Ga(s,a,(p=e.unit,!p||"string"==typeof p||!1!==p.fraction)):"",n,o].filter(Boolean).join(" ");var p;return i&&e.note?o?`${c} (${e.note})`:`${c} ${e.note}`:c}const Ja="mealie-mealplan-updated",Qa="mealie-recipes-updated",Ya="mealie-shopping-list-updated",Xa="mealie-recipe-rated",es="mealie-favorite-toggled",ts="mealie-favorite-saved",is={[Ja]:0,[Qa]:0,[Ya]:0};function as(e){return is[e]}function ss(e){is[e]+=1,window.dispatchEvent(new CustomEvent(e))}function rs(e,t){window.dispatchEvent(new CustomEvent(e,{detail:t}))}function ns(e,t){const i=e=>t(e.detail);return window.addEventListener(e,i),()=>window.removeEventListener(e,i)}const os=r`
  .days-wrapper {
    container-type: inline-size;
    transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
  }

  ha-icon-button {
    --ha-icon-button-size: 35px;
    --mdc-icon-button-size: 35px;
    --mdc-icon-size: 20px;
    color: var(--primary-color);
    border-radius: var(--ha-border-radius-circle, 50%);
  }

  ha-icon-button.plain-icon-button {
    color: var(--primary-text-color);
    background: none;
  }

  .days-vertical {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
  }

  .days-horizontal {
    display: grid;
    grid-template-columns: repeat(var(--mealie-day-columns, 2), minmax(0, 1fr));
    gap: var(--ha-space-3, 12px);
    align-items: start;
  }

  @container (max-width: 420px) {
    .days-horizontal {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  .day-section {
    display: flex;
    flex-direction: column;
    container-type: inline-size;
  }

  .card-content {
    display: grid;
    padding: var(--ha-space-2, 8px);
    gap: var(--ha-space-2, 8px);
  }

  .card-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: var(--ha-space-3, 12px);
    gap: var(--ha-space-2, 8px);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }

  .date-label {
    text-transform: uppercase;
    font-weight: var(--ha-font-weight-bold, 700);
    text-align: center;
    padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
    color: var(--primary-text-color);
    box-shadow: var(--ha-box-shadow-s);
  }

  .favorite-button {
    background: none;
    color: var(--error-color);
  }

  .recipes-wrapper {
    container-type: inline-size;
    transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
  }

  .days-wrapper[aria-busy='true'],
  .recipes-wrapper[aria-busy='true'],
  .recipe-picker[aria-busy='true'] {
    opacity: 0.6;
  }

  .recipe-picker {
    max-height: 320px;
    overflow-y: auto;
    transition: opacity var(--ha-animation-duration-fast, 150ms) ease-in-out;
  }

  .recipe-options-list {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
  }

  .recipe-options-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
    gap: var(--ha-space-2, 8px);
  }

  .recipe-option {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px);
    font: inherit;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    text-align: start;
    background: none;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-border-radius-md, 8px);
    cursor: pointer;
  }

  .recipe-option:hover {
    background: var(--secondary-background-color);
  }

  .recipe-option.selected {
    border-color: var(--primary-color);
    background: color-mix(in srgb, var(--primary-color) 12%, transparent);
  }

  .recipe-option:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .recipe-options-grid .recipe-option {
    flex-direction: column;
    align-items: stretch;
    gap: var(--ha-space-1, 4px);
    text-align: center;
  }

  .recipe-thumb {
    position: relative;
    flex-shrink: 0;
    width: 48px;
    height: 48px;
    overflow: hidden;
    border-radius: var(--ha-border-radius-sm, 4px);
    background: var(--secondary-background-color);
  }

  .recipe-options-grid .recipe-thumb {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
  }

  .recipe-thumb-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .recipe-option-name {
    overflow-wrap: anywhere;
  }

  .recipes-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(160px, 100%), 1fr));
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px);
  }

  @container (min-width: 420px) {
    .recipes-container {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @container (min-width: 500px) {
    .recipes-container {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @container (min-width: 660px) {
    .recipes-container {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  @container (min-width: 820px) {
    .recipes-container {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
  }

  @container (min-width: 1100px) {
    .recipes-container {
      grid-template-columns: repeat(6, minmax(0, 1fr));
    }
  }

  .recipes-horizontal {
    display: grid;
    grid-template-columns: repeat(var(--mealie-recipe-columns, 2), minmax(0, 1fr));
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px);
  }

  @container (max-width: 380px) {
    .recipes-horizontal {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @container (min-width: 381px) and (max-width: 570px) {
    .recipes-horizontal {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .recipes-vertical {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    width: 100%;
  }

  .recipe-card {
    position: relative;
    border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    display: flex;
    flex-direction: column;
    box-shadow: var(--ha-card-box-shadow, var(--bar-box-shadow));
    background: transparent;
    z-index: 0;
  }

  .recipe-press-surface {
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }

  .recipe-press-surface:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .recipe-card.pressable :is(.favorite-button, mealie-star-rating[interactive]) {
    position: relative;
    z-index: 2;
  }

  .recipe-card.pressable .recipe-type {
    pointer-events: none;
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-card-body {
    padding-top: var(--ha-space-8, 32px);
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-title {
    order: 1;
    padding: 0 var(--ha-space-10, 40px);
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-meta,
  .recipe-card:not(:has(.recipe-card-image)) .recipe-description {
    order: 1;
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-tags {
    order: 2;
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-times {
    order: 3;
    padding: 0 var(--ha-space-4, 16px);
  }

  .recipe-card:not(:has(.recipe-card-image)) .recipe-name {
    margin-top: 0;
  }

  .recipe-card-body {
    display: flex;
    position: relative;
    flex-direction: column;
    padding: 0;
  }

  .recipe-card-image {
    position: relative;
    width: 100%;
    padding-top: 56.25%;
    height: 0;
    flex-shrink: 0;
    border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px)) var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px)) 0 0;
    overflow: hidden;
    background: var(--secondary-background-color);
    z-index: 0;
  }

  .image-loading::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--primary-text-color) 8%, transparent) 50%, transparent 100%);
    animation: mealie-image-shimmer 1.2s ease-in-out infinite;
    z-index: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    .image-loading::after {
      animation: none;
    }
  }

  .image-error {
    background: var(--secondary-background-color);
  }

  .image-error img {
    display: none;
  }

  .image-error::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: var(--secondary-text-color);
    mask: no-repeat center / 28%
      url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.9 21.9l-8.5-8.5L2.1 2.1.69 3.51 3 5.83V19a2 2 0 002 2h13.17l2.31 2.31zM5 18l3.5-4.5 2.5 3L12.17 15l3 3zm16-1.17V5a2 2 0 00-2-2H7.83z"/></svg>');
    opacity: 0.5;
    z-index: 1;
  }

  @keyframes mealie-image-shimmer {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(100%);
    }
  }

  .recipe-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform var(--ha-animation-duration-normal, 250ms) ease;
    z-index: 0;
  }

  .recipe-type,
  .dialog-type {
    background: var(--primary-color);
    color: var(--text-primary-color);
    padding: 0 var(--ha-space-1, 4px);
    border-radius: var(--ha-border-radius-sm, 4px);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    text-transform: uppercase;
    display: inline-block;
  }

  .recipe-type {
    position: absolute;
    z-index: 2;
    top: var(--ha-space-2, 8px);
    left: var(--ha-space-2, 8px);
  }

  .recipe-name {
    margin: 3px var(--ha-space-3, 12px) 0;
    color: var(--primary-color);
    text-transform: uppercase;
    font-weight: var(--ha-font-weight-bold, 700);
  }

  .recipe-description {
    text-align: center;
    margin: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
    line-height: var(--ha-line-height-normal, 1.6);
  }

  .recipe-meta {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-title {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .servings-badge {
    display: flex;
    align-items: center;
    align-self: center;
  }

  .servings-badge ha-icon {
    --mdc-icon-size: 16px;
  }

  .servings-value {
    white-space: nowrap;
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
    margin-top: 2px;
    margin-left: 2px;
    color: var(--primary-text-color);
  }

  .card-buttons {
    position: absolute;
    top: var(--ha-space-1, 4px);
    right: var(--ha-space-1, 4px);
    z-index: 2;
    border-radius: var(--ha-border-radius-circle, 50%);
    background: color-mix(in srgb, var(--ha-color-fill-primary-loud-active, var(--primary-color)) 80%, transparent);
  }

  .card-toolbar {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    margin-bottom: var(--ha-space-2, 8px);
  }

  .card-toolbar mealie-recipe-search {
    flex: 1;
  }

  .time-row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: 2px 0;
    border-bottom: 1px solid var(--divider-color);
  }

  .time-row:last-child {
    border-bottom: none;
  }

  .time-row-icon {
    --mdc-icon-size: 18px;
    color: var(--primary-color);
    flex-shrink: 0;
  }

  .time-row-label {
    flex: 1 1 0%;
    font-size: var(--ha-font-size-m, 14px);
    color: var(--secondary-text-color);
  }

  .time-row-value {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-body, 400);
    color: var(--secondary-text-color);
  }

  .dialog-body {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-webview {
    max-height: 70vh;
    overflow: auto;
  }

  .recipe-webview ha-card {
    box-shadow: none;
    border: none;
    background: none;
  }

  .dialog-body-recipe {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }

  .dialog-body ha-selector {
    width: 100%;
    max-width: 100%;
  }

  .recipe-times {
    padding: 0 var(--ha-space-3, 12px);
    margin: var(--ha-space-1, 4px) 0;
  }

  .details-title {
    color: var(--secondary-text-color);
  }

  .recipe-detail {
    container: recipe-detail / inline-size;
    width: 100%;
    max-width: var(--mealie-dialog-content-max-width, 1200px);
    margin: 0 auto;
    gap: var(--ha-space-4, 16px);
  }

  .recipe-hero {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
  }

  .recipe-hero .detail-image {
    margin: 0 auto;
  }

  .recipe-hero-media {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    min-width: 0;
  }

  .recipe-zone {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--ha-space-4, 16px);
    min-width: 0;
  }

  .recipe-hero-media .recipe-zone {
    width: 100%;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-zone .recipe-description {
    margin: 0;
    text-align: start;
    white-space: pre-line;
  }

  .recipe-inline {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-inline .recipe-tags {
    padding: 0;
  }

  .recipe-time-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-time-chip {
    display: grid;
    grid-template-columns: auto auto;
    grid-template-areas: 'icon label' 'icon value';
    align-items: center;
    column-gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) var(--ha-space-4, 16px);
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--secondary-background-color);
  }

  .recipe-time-chip ha-icon {
    grid-area: icon;
    --mdc-icon-size: 20px;
    color: var(--primary-color);
  }

  .recipe-time-chip-label {
    grid-area: label;
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  .recipe-time-chip-value {
    grid-area: value;
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
  }

  .recipe-detail-columns {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-6, 24px);
  }

  .recipe-column {
    min-width: 0;
  }

  .recipe-section {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
    min-width: 0;
  }

  .recipe-section-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--ha-space-2, 8px);
    padding-bottom: var(--ha-space-2, 8px);
    border-bottom: 1px solid var(--divider-color);
  }

  .recipe-section-title {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    margin: 0;
    font-size: var(--ha-font-size-l, 16px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--primary-text-color);
  }

  .recipe-section-title ha-icon {
    --mdc-icon-size: 20px;
    color: var(--primary-color);
  }

  .recipe-section-toggle {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: 0;
    border: none;
    border-radius: var(--ha-border-radius-sm, 4px);
    background: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
  }

  .recipe-section-toggle:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }

  .recipe-section-title .recipe-section-chevron {
    color: var(--secondary-text-color);
  }

  .recipe-yield {
    display: inline-flex;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-section-header .dialog-servings-control {
    padding: 0;
  }

  .recipe-section-content ul {
    margin: 0;
    padding-left: var(--ha-space-5, 20px);
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-section-content li {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    line-height: var(--ha-line-height-normal, 1.6);
  }

  .recipe-ingredients-section .ingredient-shopping-bar {
    position: sticky;
    bottom: 0;
    padding-bottom: var(--ha-space-2, 8px);
    background: var(--ha-dialog-surface-background, var(--card-background-color, var(--primary-background-color)));
  }

  .recipe-steps {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
  }

  .recipe-step {
    display: flex;
    align-items: flex-start;
    gap: var(--ha-space-3, 12px);
  }

  .recipe-step-number {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border-radius: var(--ha-border-radius-circle, 50%);
    background: var(--primary-color);
    color: var(--text-primary-color);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    font-variant-numeric: tabular-nums;
  }

  .recipe-step-body {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
    min-width: 0;
    padding-top: 3px;
  }

  .recipe-step-title {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
  }

  .recipe-step-text {
    margin: 0;
    font-size: var(--ha-font-size-m, 14px);
    line-height: var(--ha-line-height-normal, 1.6);
    color: var(--primary-text-color);
    white-space: pre-line;
  }

  .recipe-notes {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .recipe-note {
    padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
    border-inline-start: 3px solid var(--primary-color);
    border-radius: var(--ha-border-radius-sm, 4px);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
    font-size: var(--ha-font-size-m, 14px);
    line-height: var(--ha-line-height-normal, 1.6);
  }

  .recipe-note-text {
    margin: 0;
    white-space: pre-line;
    overflow-wrap: anywhere;
  }

  .recipe-nutrition {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
    column-gap: var(--ha-space-6, 24px);
    margin: 0;
  }

  .recipe-nutrient {
    display: flex;
    justify-content: space-between;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px) 0;
    border-bottom: 1px solid var(--divider-color);
    font-size: var(--ha-font-size-m, 14px);
  }

  .recipe-nutrient dt {
    color: var(--secondary-text-color);
  }

  .recipe-nutrient dd {
    margin: 0;
    color: var(--primary-text-color);
    font-variant-numeric: tabular-nums;
    text-align: end;
  }

  @container recipe-detail (min-width: 720px) {
    .recipe-hero:has(.detail-image) {
      flex-direction: row;
      align-items: flex-start;
    }

    .recipe-hero.image-right:has(.detail-image) {
      flex-direction: row-reverse;
    }

    .recipe-hero.image-top:has(.detail-image) {
      flex-direction: column;
      align-items: stretch;
    }

    .recipe-hero:not(.image-top):has(.detail-image) .recipe-hero-media {
      flex-shrink: 0;
      max-width: var(--recipe-media-max-width, 45%);
    }

    .recipe-hero:not(.image-top) .recipe-hero-media:has(.image-loading, .image-error) {
      width: var(--recipe-media-max-width, 45%);
    }

    .recipe-hero .zone-beside_image {
      flex: 1;
    }

    .recipe-zone:not(.zone-below_image) :is(.recipe-inline, .recipe-time-chips) {
      justify-content: flex-start;
    }
  }

  @container recipe-detail (min-width: 870px) {
    .recipe-detail-columns.two-columns {
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      gap: var(--ha-space-8, 32px);
    }

    .two-columns .recipe-column {
      flex: 1 1 0;
    }

    .two-columns .main-column {
      flex-grow: 2;
    }

    .two-columns .sticky-column {
      position: sticky;
      top: 0;
    }

    .two-columns .sticky-column .recipe-section {
      max-height: calc(100dvh - 180px);
    }

    .two-columns .sticky-column .recipe-section-content {
      min-height: 0;
      overflow-y: auto;
      scrollbar-width: none;
    }

    .two-columns .sticky-column .recipe-section-content::-webkit-scrollbar {
      display: none;
    }
  }

  .detail-image {
    --detail-image-max-height: var(--mealie-dialog-image-height, clamp(160px, 30vh, 320px));
    position: relative;
    width: fit-content;
    max-width: 100%;
    overflow: hidden;
    border-radius: var(--ha-border-radius-md, 8px);
    margin: 0 auto var(--ha-space-5, 20px);
  }

  .detail-image.image-loading,
  .detail-image.image-error {
    width: 100%;
    height: var(--detail-image-max-height);
    background-color: var(--secondary-background-color);
  }

  .detail-image-img {
    display: block;
    max-width: 100%;
    max-height: var(--detail-image-max-height);
  }

  .loading {
    text-align: center;
    padding: var(--ha-space-6, 24px);
    color: var(--secondary-text-color);
  }

  .dialog-servings-control {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) 0 var(--ha-space-3, 12px) 0;
  }

  .dialog-servings-btn {
    --ha-icon-button-size: 30px;
    --mdc-icon-button-size: 30px;
    --mdc-icon-size: 16px;
  }

  .dialog-servings-btn[disabled] {
    color: var(--disabled-text-color, var(--secondary-text-color));
  }

  .dialog-servings-value {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    min-width: 72px;
    text-align: center;
    user-select: none;
  }

  .ingredient-list-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--ha-space-1, 4px) 0 var(--ha-space-2, 8px) 0;
    border-bottom: 1px solid var(--divider-color);
    margin-bottom: var(--ha-space-1, 4px);
  }

  .ingredient-list-title {
    font-size: var(--ha-font-size-m, 14px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--primary-text-color);
    text-transform: uppercase;
  }

  .ingredient-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
    max-height: 320px;
    overflow-y: auto;
  }

  .ingredient-section-title {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--secondary-text-color);
    text-transform: uppercase;
    padding: var(--ha-space-2, 8px) var(--ha-space-1, 4px) 2px var(--ha-space-1, 4px);
  }

  .ingredient-item {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    cursor: pointer;
    border-radius: var(--ha-border-radius-sm, 4px);
    padding: 2px var(--ha-space-1, 4px);
    transition: background var(--ha-animation-duration-instant, 75ms);
  }

  .ingredient-shopping-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: var(--ha-space-2, 8px);
    padding-top: var(--ha-space-2, 8px);
  }

  .ingredient-shopping-bar ha-selector {
    flex: 1 1 180px;
  }

  .ingredient-item:hover {
    background: var(--secondary-background-color);
  }

  .ingredient-item-text {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    flex: 1;
  }

  .cook-mode {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-4, 16px);
    outline: none;
  }

  .cook-progress {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-1, 4px);
  }

  .cook-step-counter,
  .cook-section-label {
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-bold, 700);
    color: var(--secondary-text-color);
    text-transform: uppercase;
  }

  .cook-progress-track {
    height: var(--ha-space-1, 4px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--divider-color);
    overflow: hidden;
  }

  .cook-progress-fill {
    height: 100%;
    background: var(--primary-color);
    transition: width var(--ha-animation-duration-normal, 250ms) ease;
  }

  .cook-step-title {
    margin: 0;
    font-size: var(--ha-font-size-l, 16px);
    color: var(--primary-text-color);
  }

  .cook-step-text {
    margin: 0;
    font-size: var(--ha-font-size-l, 14px);
    line-height: var(--ha-line-height-normal, 1.5);
    color: var(--primary-text-color);
    white-space: pre-line;
  }

  .cook-ingredients ul {
    margin: var(--ha-space-1, 4px) 0 0;
    padding-left: var(--ha-space-5, 20px);
  }

  .cook-ingredients li {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
  }

  .cook-timer-controls {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
  }

  .cook-custom-timer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ha-space-2, 8px);
  }

  .cook-timers {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-2, 8px);
  }

  .cook-timer {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-1, 4px) var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-md, 8px);
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }

  .cook-timer.done {
    background: var(--warning-color);
    color: var(--text-primary-color);
  }

  .cook-timer-label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .cook-timer-value {
    font-variant-numeric: tabular-nums;
    font-weight: var(--ha-font-weight-bold, 700);
  }

  :host(.card-cook-timers) .cook-timers {
    padding: var(--ha-space-3, 12px) var(--ha-space-4, 16px) 0;
  }

  .cook-mode {
    touch-action: pan-y;
  }

  .ingredient-item.checked .ingredient-item-text {
    text-decoration: line-through;
    color: var(--secondary-text-color);
  }

  .dialog-ingredient-list {
    max-height: none;
    overflow-y: visible;
  }

  .dialog-ingredient-list .ingredient-item.checked .ingredient-item-text {
    text-decoration: none;
    color: var(--primary-text-color);
    font-weight: var(--ha-font-weight-medium, 500);
  }

  .recipe-source-link {
    display: inline-flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    align-self: center;
    color: var(--primary-color);
    font-size: var(--ha-font-size-s, 12px);
    text-decoration: none;
  }

  .recipe-source-link ha-icon {
    --mdc-icon-size: 16px;
  }

  .recipe-tags {
    padding: 0 var(--ha-space-2, 8px);
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--ha-space-1, 4px);
  }

  .recipe-tag {
    padding: 2px var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--secondary-background-color);
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    line-height: 1.5;
  }

  .plan-toolbar {
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) var(--ha-space-2, 8px) 0;
  }

  .recipe-pagination {
    display: flex;
    align-items: center;
    padding-top: var(--ha-space-2, 8px);
  }

  .plan-navigation {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
  }

  .plan-range-label {
    flex: 1;
    min-width: 0;
    text-align: center;
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--primary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .plan-shopping-button {
    margin-left: auto;
  }

  .recipe-filters {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-1, 4px);
    margin-bottom: var(--ha-space-2, 8px);
  }

  .filter-chip {
    border: 1px solid transparent;
    cursor: pointer;
    font-family: inherit;
  }

  .filter-chip:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .filter-toggle {
    position: relative;
    margin-left: auto;
  }

  .filter-badge {
    position: absolute;
    top: 2px;
    right: 2px;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    box-sizing: border-box;
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--primary-color);
    color: var(--text-primary-color);
    font-size: 10px;
    line-height: 16px;
    text-align: center;
    pointer-events: none;
  }

  .filter-clear {
    border: none;
    background: none;
    padding: 2px var(--ha-space-1, 4px);
    color: var(--primary-color);
    font-family: inherit;
    font-size: var(--ha-font-size-s, 12px);
    cursor: pointer;
  }

  .filter-clear:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 1px;
  }

  .filter-chip.selected {
    border-color: var(--primary-color);
    background: var(--primary-color);
    color: var(--text-primary-color);
  }

  .recipe-tag.category {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.15);
    color: var(--primary-color);
  }

  .cook-nav {
    position: sticky;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    gap: var(--ha-space-2, 8px);
    padding-top: var(--ha-space-2, 8px);
  }

  .shopping-add-row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }

  .shopping-add-row ha-selector {
    flex: 1;
  }

  .shopping-items {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .shopping-item {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    min-height: 48px;
    border-bottom: 1px solid var(--divider-color);
  }

  .shopping-item:last-child {
    border-bottom: none;
  }

  .shopping-item-text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .shopping-item-summary {
    font-size: var(--ha-font-size-m, 14px);
    color: var(--primary-text-color);
    overflow-wrap: anywhere;
  }

  .shopping-item-description {
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  .shopping-item.completed .shopping-item-summary {
    color: var(--secondary-text-color);
    text-decoration: line-through;
  }

  .shopping-item-remove {
    --mdc-icon-button-size: 36px;
    color: var(--secondary-text-color);
  }

  .shopping-completed {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
  }

  .shopping-completed .shopping-items {
    align-self: stretch;
  }
`,ls=(e,t,i,a)=>{const s={},r=new Event(t,{bubbles:void 0===s.bubbles||s.bubbles,cancelable:Boolean(s.cancelable),composed:void 0===s.composed||s.composed});return r.detail=i,e.dispatchEvent(r),r},{I:ds}=ae,cs=e=>e,ps=()=>document.createComment(""),_s=(e,t,i)=>{const a=e._$AA.parentNode,s=void 0===t?e._$AB:t._$AA;if(void 0===i){const t=a.insertBefore(ps(),s),r=a.insertBefore(ps(),s);i=new ds(t,r,e,e.options)}else{const t=i._$AB.nextSibling,r=i._$AM,n=r!==e;if(n){let t;i._$AQ?.(e),i._$AM=e,void 0!==i._$AP&&(t=e._$AU)!==r._$AU&&i._$AP(t)}if(t!==s||n){let e=i._$AA;for(;e!==t;){const t=cs(e).nextSibling;cs(a).insertBefore(e,s),e=t}}}return i},hs=(e,t,i=e)=>(e._$AI(t,i),e),gs={},us=(e,t=gs)=>e._$AH=t,ms=e=>{e._$AR(),e._$AA.remove()},fs=ue(class extends me{constructor(){super(...arguments),this.key=H}render(e,t){return this.key=e,t}update(e,[t,i]){return t!==this.key&&(us(e),this.key=t),i}});function vs(e,t,i){return{key:`${e}:${t}`,kind:e,name:i}}function ys(e){return[...(e.categories??[]).map(e=>vs("category",e.slug,e.name)),...(e.tags??[]).map(e=>vs("tag",e.slug,e.name))]}function bs(e,t){const i=new Set;return e&&i.add("category"),t&&i.add("tag"),i}function ws(e,t){return e.kind!==t.kind?"category"===e.kind?-1:1:e.name.localeCompare(t.name)}const $s=[be,"add_recipe_to_shopping_list"],ks=[be,"add_ingredient"],zs={shopping_list:[$s,ks,["todo","add_item"]],add_whole_recipe:[$s],add_ingredient:[ks],interactive_rating:[[be,"rate_recipe"]],favorites:[[be,"add_recipe_favorite"]],import_recipe:[[be,"import_recipe"]],random_mealplan:[[be,"set_random_mealplan"]],edit_mealplan:[[be,"update_mealplan"]],delete_mealplan:[[be,"delete_mealplan"]]};function xs(e,t){return zs[t].some(([t,i])=>!!e?.services?.[t]?.[i])}const As={tiny:"tiny-original.webp",min:"min-original.webp",original:"original.webp"};function Ss(e){return nt(e)||e.startsWith("http")}function Ms(e,t,i){const a=t.replace(/\/$/,"");return nt(a)?function(e,t,i){return t.recipe_id?`${e}/${encodeURIComponent(t.recipe_id)}/images/${As[i]}`:null}(a,e,i):function(e,t,i){const a=t.recipe_id||t.slug;return a?`${e}/api/media/recipes/${encodeURIComponent(a)}/images/${As[i]}`:null}(a,e,i)}function Is(e,t,i="min"){return e.image&&Ss(e.image)?[e.image]:t.map(t=>Ms(e,t,i)).filter(e=>!!e)}const Rs=e=>class extends e{constructor(){super(...arguments),this.localize=(e,t,i)=>ma(this.hass?.locale?.language??"en",e,t,i),this.localizeError=(e,t="error.error_loading")=>{if(e instanceof Fe){const t=this.localize(e.translationKey);return e.detail?`${t}: ${e.detail}`:t}return e instanceof Error&&e.message?e.message:this.localize(t)}}},Ts=(e,t)=>{const i=e._$AN;if(void 0===i)return!1;for(const e of i)e._$AO?.(t,!1),Ts(e,t);return!0},Es=e=>{let t,i;do{if(void 0===(t=e._$AM))break;i=t._$AN,i.delete(e),e=t}while(0===i?.size)},Cs=e=>{for(let t;t=e._$AM;e=t){let i=t._$AN;if(void 0===i)t._$AN=i=new Set;else if(i.has(e))break;i.add(e),Ls(t)}};function js(e){void 0!==this._$AN?(Es(this),this._$AM=e,Cs(this)):this._$AM=e}function Ds(e,t=!1,i=0){const a=this._$AH,s=this._$AN;if(void 0!==s&&0!==s.size)if(t)if(Array.isArray(a))for(let e=i;e<a.length;e++)Ts(a[e],!1),Es(a[e]);else null!=a&&(Ts(a,!1),Es(a));else Ts(this,e)}const Ls=e=>{e.type==he&&(e._$AP??=Ds,e._$AQ??=js)};class Ps extends me{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,i){super._$AT(e,t,i),Cs(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Ts(this,e),Es(this))}setValue(e){if((e=>void 0===e.strings)(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}}function Os(e){return!!(e.onTap||e.onHold||e.onDoubleTap)}const Ns=new Set(["Enter"," "]);const Fs=ue(class extends Ps{constructor(e){if(super(e),this._handlers={},this._holdTimer=null,this._pressOrigin=null,this._holdFired=!1,this._pendingTapTimer=null,this._onPointerDown=e=>{this._holdFired=!1,this._cancelHold(),this._handlers.onHold&&0===e.button&&(this._pressOrigin={x:e.clientX,y:e.clientY},this._holdTimer=setTimeout(this._fireHold,500))},this._onPointerMove=e=>{this._pressOrigin&&Math.hypot(e.clientX-this._pressOrigin.x,e.clientY-this._pressOrigin.y)>10&&this._cancelHold()},this._fireHold=()=>{this._cancelHold(),this._holdFired=!0,this._handlers.onHold?.()},this._cancelHold=()=>{this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null,this._pressOrigin=null},this._onContextMenu=e=>{(this._holdTimer||this._holdFired)&&(e.preventDefault(),this._holdTimer&&this._fireHold())},this._onClick=()=>{if(this._holdFired)this._holdFired=!1;else{if(this._handlers.onDoubleTap)return this._pendingTapTimer?(this._cancelPendingTap(),void this._handlers.onDoubleTap()):void(this._pendingTapTimer=setTimeout(this._firePendingTap,250));this._handlers.onTap?.()}},this._firePendingTap=()=>{this._pendingTapTimer=null,this._handlers.onTap?.()},this._onKeyDown=e=>{e.target===this._element&&!e.repeat&&Ns.has(e.key)&&this._handlers.onTap&&(e.preventDefault(),this._handlers.onTap())},e.type!==ge)throw new Error("recipePress must be bound to an element")}render(e){return H}update(e,[t]){return this._handlers=t,this._element!==e.element&&(this._element=e.element,this._listen(this._element)),H}disconnected(){this._cancelHold(),this._cancelPendingTap()}_listen(e){e.addEventListener("pointerdown",this._onPointerDown),e.addEventListener("pointermove",this._onPointerMove),e.addEventListener("pointerup",this._cancelHold),e.addEventListener("pointercancel",this._cancelHold),e.addEventListener("pointerleave",this._cancelHold),e.addEventListener("contextmenu",this._onContextMenu),e.addEventListener("click",this._onClick),e.addEventListener("keydown",this._onKeyDown)}_cancelPendingTap(){this._pendingTapTimer&&clearTimeout(this._pendingTapTimer),this._pendingTapTimer=null}}),Vs=()=>{},Us=e=>customElements.get(e)?Vs:(e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)})(e);var Bs=Object.defineProperty,Hs=Object.getOwnPropertyDescriptor,Ks=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Hs(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&Bs(t,i,r),r};let qs=class extends ne{constructor(){super(...arguments),this.rating=0,this.interactive=!1,this.updating=!1,this.language="en",this._hovered=0,this._focused=0,this._onKeyDown=e=>{const t=function(e,t){switch(e){case"ArrowRight":case"ArrowDown":return 5===t?1:t+1;case"ArrowLeft":case"ArrowUp":return 1===t?5:t-1;case"Home":return 1;case"End":return 5;default:return}}(e.key,this._focused);this._focused&&t&&(e.preventDefault(),this.renderRoot.querySelectorAll("button")[t-1]?.focus())}}_emit(e){this.updating||this.dispatchEvent(new CustomEvent("rate-selected",{detail:{rating:e},bubbles:!1,composed:!1}))}_ratingLabel(e){return ma(this.language,"dialog.rating_value","{rating}",e.toLocaleString(this.language))}render(){return this.interactive?this._renderInteractive():this._renderReadonly()}_renderReadonly(){const e=this.rating;return U`
      <span class="star-rating" role="img" aria-label=${e?this._ratingLabel(e):ma(this.language,"dialog.not_rated")}>
        ${qs.STARS.map(t=>U`<ha-icon icon=${e>=t?"mdi:star":e>=t-.5?"mdi:star-half-full":"mdi:star-outline"}></ha-icon>`)}
      </span>
    `}_renderInteractive(){const e=Math.floor(this.rating),t=this._hovered||this.rating,i=this._focused||e||1;return U`
      <span
        class="star-rating interactive-rating ${this.updating?"updating":""}"
        role="radiogroup"
        aria-label=${ma(this.language,"editor.sort_rating")}
        aria-busy=${this.updating?"true":"false"}
        @keydown=${this._onKeyDown}
        @focusout=${()=>{this._focused=0}}
        @mouseleave=${()=>{this._hovered=0}}
      >
        ${qs.STARS.map(a=>U`
            <button
              type="button"
              role="radio"
              aria-checked=${a===e?"true":"false"}
              aria-label=${this._ratingLabel(a)}
              tabindex=${a===i?0:-1}
              @focus=${()=>{this._focused=a}}
              @mouseenter=${()=>{this._hovered=a}}
              @click=${()=>this._emit(a)}
            >
              <ha-icon icon=${t>=a?"mdi:star":"mdi:star-outline"}></ha-icon>
            </button>
          `)}
      </span>
    `}};qs.styles=r`
    .star-rating {
      display: inline-flex;
      align-items: center;
      align-self: center;
      gap: 2px;
    }

    .star-rating ha-icon {
      --mdc-icon-size: 16px;
      color: var(--warning-color);
    }

    .interactive-rating ha-icon {
      --mdc-icon-size: 20px;
      display: block;
      transition: transform var(--ha-animation-duration-instant, 75ms);
    }

    .interactive-rating {
      gap: 0;
      margin: -2px;
    }

    .interactive-rating button {
      display: block;
      box-sizing: border-box;
      width: 24px;
      height: 24px;
      padding: 2px;
      border: none;
      border-radius: var(--ha-border-radius-sm, 4px);
      background: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }

    .interactive-rating button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -1px;
    }

    .interactive-rating.updating button {
      cursor: wait;
    }

    .interactive-rating ha-icon:hover {
      transform: scale(1.2);
    }
  `,qs.STARS=[1,2,3,4,5],Ks([ce({type:Number})],qs.prototype,"rating",2),Ks([ce({type:Boolean})],qs.prototype,"interactive",2),Ks([ce({type:Boolean})],qs.prototype,"updating",2),Ks([ce()],qs.prototype,"language",2),Ks([pe()],qs.prototype,"_hovered",2),Ks([pe()],qs.prototype,"_focused",2),qs=Ks([Us("mealie-star-rating")],qs);var Ws=Object.defineProperty,Gs=(e,t,i,a)=>{for(var s,r=void 0,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(t,i,r)||r);return r&&Ws(t,i,r),r};function Zs(e){e.currentTarget.parentElement?.classList.remove("image-loading")}function Js(e){const t=e.currentTarget.parentElement;t&&(t.classList.remove("image-loading"),t.classList.add("image-error"))}const Qs={variant:"min",containerClass:"recipe-card-image",imgClass:"recipe-image"},Ys={variant:"original",containerClass:"detail-image",imgClass:"detail-image-img"};function Xs(e,t,i){const a=[...new Set(Is(t,i.urls,i.variant??"min").map(t=>function(e,t){return t.startsWith("/")?`${e.auth.data.hassUrl}${t}`:t}(e,t)).filter(ot))];if(!a.length)return H;const s=function(e){return!e.image}(t)&&i.onImageMissing?i.onImageMissing:Js;return U`${fs(a.join("|"),U`
      <div class="${i.containerClass} image-loading">
        <img
          src=${a[0]}
          alt=${t.name??t.title??""}
          class="${i.imgClass}"
          loading="lazy"
          decoding="async"
          @load=${Zs}
          @error=${function(e,t){return i=>{const a=i.currentTarget,s=e[e.indexOf(a.getAttribute("src")??"")+1];s?a.src=s:t(i)}}(a,s)}
        />
      </div>
    `)}`}const er=e=>{class t extends(Rs(e)){constructor(){super(...arguments),this.error=null,this._loading=!1,this._initialized=!1,this._ratings=new Map,this._updatingRatings=new Set,this._favorites=new Map,this._updatingFavorites=new Set,this._missingImages=new Set}supports(e){return xs(this.hass,e)}get baseConfig(){return this.config??{}}recipeWebUrl(e){return function(e,t,i){if(!rt(e)||!t)return null;const a=e.replace(/\/$/,""),s=i?.trim()||Me;return`${a}/g/${encodeURIComponent(s)}/r/${encodeURIComponent(t)}`}(this.baseConfig.url,e?.slug,this.baseConfig.mealie_group_slug)}openRecipe(e){if("browser"!==this.baseConfig.recipe_view)return!0;const t=this.recipeWebUrl(e);return!t||(ct(t),!1)}handleError(e){this.error=this.localizeError(e)}_markImageMissing(e){this._missingImages.has(e)||(this._missingImages=new Set(this._missingImages).add(e))}renderRecipeImage(e,t,i=Qs){if(!t)return H;const a=e.slug??e.recipe_id;return a&&this._missingImages.has(a)?H:Xs(this.hass,e,{...i,urls:dt(this.baseConfig),onImageMissing:a?()=>this._markImageMissing(a):void 0})}renderActionsMenu(e,t){return e.length?U`
        <ha-dropdown @wa-select=${t=>e[Number(t.detail.item.value)]?.onClick()}>
          <ha-icon-button class="plain-icon-button" slot="trigger" .label=${this.localize(t)}>
            <ha-icon icon="mdi:dots-vertical"></ha-icon>
          </ha-icon-button>
          ${e.map((e,t)=>U`
              <ha-dropdown-item variant=${e.variant??H} value=${t}>
                <ha-icon slot="icon" icon=${e.icon}></ha-icon>
                ${this.localize(e.labelKey)}
              </ha-dropdown-item>
            `)}
        </ha-dropdown>
      `:H}renderCardButtons(e){return e.length?U`<div class="card-buttons">${this.renderActionsMenu(e,"cards.recipe_actions")}</div>`:H}renderPressSurface(e,t){if(!Os(t))return H;const i=t.onTap;return U`
        <div
          class="recipe-press-surface"
          role=${i?"button":H}
          tabindex=${i?"0":H}
          aria-label=${i?e??H:H}
          ${Fs(t)}
        >
          <ha-ripple></ha-ripple>
        </div>
      `}renderRecipeMedia(e,t,i){return U`${this.renderRecipeImage(e,t)}${this.renderCardButtons(i)}`}renderRecipeName(e){return U`<h4 class="recipe-name">${e.name??e.title}</h4>`}renderRecipeDescription(e,t){return t&&e?U`<div class="recipe-description">${e}</div>`:H}buildTimeRows(e,t=!0,i=!0,a=!0){const s=this.hass?.locale?.language;return[{kind:"prep",show:t,icon:"mdi:knife",labelKey:"dialog.prep_time"},{kind:"perform",show:i,icon:"mdi:pot-steam",labelKey:"dialog.cooking_time"},{kind:"total",show:a,icon:"mdi:clock-time-three-outline",labelKey:"dialog.total_time"}].flatMap(({kind:t,show:i,icon:a,labelKey:r})=>{const n=i?function(e,t,i="en"){const a=e[`${t}_time_seconds`];return a&&a>0?Ba(a,i):Ua(e[`${t}_time`]??null,i)}(e,t,s):"";return n?[{icon:a,label:this.localize(r),value:n}]:[]})}renderTimeRows(e){return U`${e.map(e=>U`
          <div class="time-row">
            <ha-icon class="time-row-icon" icon=${e.icon}></ha-icon>
            <span class="time-row-label">${e.label}</span>
            <span class="time-row-value">${e.value}</span>
          </div>
        `)}`}renderRecipeTimes(e,t,i,a){const s=this.buildTimeRows(e,t,i,a);return s.length?U`<div class="recipe-times">${this.renderTimeRows(s)}</div>`:H}async _setRating(e,t,i){if(!e||!this.hass)return;if(this._updatingRatings.has(e))return;const a=this._ratings.get(e)??0;this._ratings=new Map(this._ratings).set(e,t),this._updatingRatings=new Set(this._updatingRatings).add(e);try{await function(e,t,i,a){return Ue("error.error_loading",()=>{if(!t)throw new Fe("error.error_loading");return Ke(e,"rate_recipe",{recipe_slug:t,rating:i},a)})}(this.hass,e,t,i),rs(Xa,{slug:e,rating:t})}catch{this._ratings=new Map(this._ratings).set(e,a),ls(this,"hass-notification",{message:this.localize("error.error_loading")})}finally{const t=new Set(this._updatingRatings);t.delete(e),this._updatingRatings=t}}async _toggleFavorite(e,t){if(!e||!this.hass)return;if(this._updatingFavorites.has(e))return;const i=this._favorites.get(e)??!1,a=!i;this._favorites=new Map(this._favorites).set(e,a),this._updatingFavorites=new Set(this._updatingFavorites).add(e),rs(es,{slug:e,favorite:a});try{await(a?function(e,t,i){return Ue("error.error_loading",()=>{if(!t)throw new Fe("error.error_loading");return Ke(e,"add_recipe_favorite",{recipe_slug:t},i)})}(this.hass,e,t??void 0):function(e,t,i){return Ue("error.error_loading",()=>{if(!t)throw new Fe("error.error_loading");return Ke(e,"remove_recipe_favorite",{recipe_slug:t},i)})}(this.hass,e,t??void 0)),rs(ts,{slug:e,favorite:a})}catch{this._favorites=new Map(this._favorites).set(e,i),rs(es,{slug:e,favorite:i}),ls(this,"hass-notification",{message:this.localize("error.error_loading")})}finally{const t=new Set(this._updatingFavorites);t.delete(e),this._updatingFavorites=t}}renderFavoriteButton(e,t,i){if(!t||!this.supports("favorites"))return H;const a=e?.slug;if(!a)return H;const s=this._favorites.get(a)??!1;return U`
        <ha-icon-button
          class="favorite-button"
          .label=${s?this.localize("dialog.remove_favorite"):this.localize("dialog.add_favorite")}
          .disabled=${this._updatingFavorites.has(a)}
          @click=${e=>{e.stopPropagation(),this._toggleFavorite(a,i)}}
        >
          <ha-icon icon=${s?"mdi:heart":"mdi:heart-outline"}></ha-icon>
        </ha-icon-button>
      `}get _ratingLanguage(){return this.hass?.locale?.language??"en"}_renderInteractiveRating(e,t,i){if(!t)return H;const a=e?.slug;if(!a||!this.supports("interactive_rating"))return this.renderStarRating(e?.rating??void 0,t);const s=this._updatingRatings.has(a),r=s?this._ratings.get(a)??e?.rating??0:e?.rating??0;return U`
        <mealie-star-rating
          interactive
          .language=${this._ratingLanguage}
          .rating=${r}
          ?updating=${s}
          @rate-selected=${e=>{this._setRating(a,e.detail.rating,i??void 0)}}
        ></mealie-star-rating>
      `}renderStarRating(e,t){return t?U`<mealie-star-rating .language=${this._ratingLanguage} .rating=${e??0}></mealie-star-rating>`:H}renderServings(e,t){if(!t)return H;const i=e.recipe_servings,a=function(e){const t=e.recipe_yield?.trim()??"",i=e.recipe_yield_quantity??0;return t?i>0&&!t.startsWith(String(i))?`${i} ${t}`:t:""}(e);if(!i&&!a)return H;const s=!!i&&!!a&&function(e){const t=e.recipe_yield_quantity??0;if(t>0)return t;const i=e.recipe_yield?.trim().match(/^\d+(?:[.,]\d+)?/)?.[0];return i?Number(i.replace(",",".")):0}(e)===i;return U`
        ${i&&!s?U`<span class="servings-badge" title=${this.localize("dialog.servings")}>
              <ha-icon icon="mdi:circle-slice-1"></ha-icon>
              <span class="servings-value">${i}</span>
            </span>`:H}
        ${a?U`<span class="servings-badge" title=${this.localize("dialog.recipe_yield")}>
              <ha-icon icon="mdi:basket-outline"></ha-icon>
              <span class="servings-value">${a}</span>
            </span>`:H}
      `}renderRecipeTags(e,t){const i=bs(t.show_categories,t.show_tags);if(!i.size)return H;const a=ys(e).filter(e=>i.has(e.kind));return a.length?U`<div class="recipe-tags">
        ${a.map(e=>U`<span class="recipe-tag ${e.kind}">${e.name}</span>`)}
      </div>`:H}renderDetailsSection(e,t,i,a){const{headerActions:s,sectionClass:r,collapsible:n,open:o,onToggle:l}=a,d=U`<ha-icon icon=${e}></ha-icon>${t}`;return U`
        <section class="recipe-section ${r}">
          <div class="recipe-section-header">
            <h3 class="recipe-section-title">
              ${n?U`<button type="button" class="recipe-section-toggle" aria-expanded=${o?"true":"false"} @click=${l}>
                    ${d}<ha-icon class="recipe-section-chevron" icon=${o?"mdi:chevron-up":"mdi:chevron-down"}></ha-icon>
                  </button>`:d}
            </h3>
            ${o?s:H}
          </div>
          ${o?U`<div class="recipe-section-content">${i}</div>`:H}
        </section>
      `}}return Gs([pe()],t.prototype,"error"),Gs([pe()],t.prototype,"_loading"),Gs([pe()],t.prototype,"_initialized"),Gs([pe()],t.prototype,"_ratings"),Gs([pe()],t.prototype,"_updatingRatings"),Gs([pe()],t.prototype,"_favorites"),Gs([pe()],t.prototype,"_updatingFavorites"),Gs([pe()],t.prototype,"_missingImages"),t},tr=new WeakMap;function ir(e,t){let i=tr.get(e);i||(i=new Map,tr.set(e,i));let a=i.get(t);return a||(a={...e,language:t},i.set(t,a)),a}function ar(e){if(e)try{return Intl.getCanonicalLocales(e)[0]}catch{return}}class sr{constructor(){this._context=null}prime(){if(!this._context&&"function"==typeof window.AudioContext)try{this._context=new window.AudioContext}catch{this._context=null}}play(){const e=this._context;e&&e.resume().then(()=>this._scheduleBeeps(e)).catch(()=>{})}dispose(){this._context?.close().catch(()=>{}),this._context=null}_scheduleBeeps(e){const t=e.currentTime;for(let i=0;i<3;i+=1){const a=t+.35*i,s=e.createOscillator(),r=e.createGain();s.frequency.value=880,r.gain.value=.25,s.connect(r).connect(e.destination),s.start(a),s.stop(a+.2)}}}const rr="cook-timers-changed",nr=[300,150,300],or=new Map;class lr extends EventTarget{constructor(e){super(),this._onDone=e,this._timers=[],this._nextId=0,this._ownerKey="",this._alarm=new sr,this._tick=()=>{if(!this._timers.length)return;const e=Date.now(),t=[];let i=!1;const a=this._timers.map(a=>{if(a.remaining<=0)return a;const s=Math.max(0,Math.ceil((a.endsAt-e)/1e3));if(s===a.remaining)return a;i=!0;const r={...a,remaining:s};return 0===s&&t.push(r),r});i&&this._setTimers(a),t.forEach(e=>this._notifyDone(e)),this._hasRunningTimer()||this._stopTicking()}}static forOwner(e,t,i){const a=t.timers.length?t:or.get(e)??t;return a._onDone=i,a._changeOwnerKey(e),a}get timers(){return this._timers}start(e,t,i={}){e<=0||(this._alarm.prime(),this._nextId+=1,this._setTimers([...this._timers,{id:this._nextId,label:t,seconds:e,...i,endsAt:Date.now()+1e3*e,remaining:e}]),this._startTicking())}dismiss(e){this._setTimers(this._timers.filter(t=>t.id!==e)),this._hasRunningTimer()||this._stopTicking()}resume(){this._tick(),this._hasRunningTimer()&&this._startTicking()}_changeOwnerKey(e){e!==this._ownerKey&&(this._unregister(),this._ownerKey=e,this._register())}_register(){this._timers.length&&or.set(this._ownerKey,this)}_unregister(){or.get(this._ownerKey)===this&&or.delete(this._ownerKey)}_setTimers(e){this._timers=e,e.length?this._register():(this._unregister(),this._alarm.dispose()),this.dispatchEvent(new Event(rr))}_hasRunningTimer(){return this._timers.some(e=>e.remaining>0)}_startTicking(){this._tickHandle??(this._tickHandle=setInterval(this._tick,1e3))}_stopTicking(){void 0!==this._tickHandle&&(clearInterval(this._tickHandle),this._tickHandle=void 0)}_notifyDone(e){this._alarm.play(),navigator.vibrate?.(nr),this._onDone(e)}}const dr="{timer}",cr="{label}",pr="{step}",_r="{recipe}";function hr(e,t){return"string"==typeof e?function(e,t){return Object.entries(t).reduce((e,[t,i])=>e.split(t).join(i),e)}(e,t):Array.isArray(e)?e.map(e=>hr(e,t)):e&&"object"==typeof e?Object.fromEntries(Object.entries(e).map(([e,i])=>[e,hr(i,t)])):e}function gr(e){return e.seconds>0&&e.seconds<=86400}function ur(e,t){return e?function(e){const t=new Set;return e.filter(e=>!t.has(e.seconds)&&!!t.add(e.seconds))}(Fa(e,t).map(({seconds:e,label:t})=>({seconds:e,label:t})).filter(gr)):[]}function mr(e,t){return e%60?fr(e):Ba(e,t)}function fr(e){const t=Math.max(0,Math.round(e)),i=Math.floor(t/3600),a=Math.floor(t%3600/60),s=String(t%60).padStart(2,"0");return i?`${i}:${String(a).padStart(2,"0")}:${s}`:`${a}:${s}`}var vr=Object.defineProperty,yr=Object.getOwnPropertyDescriptor,br=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?yr(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&vr(t,i,r),r};let wr=class extends(Rs(ne)){constructor(){super(...arguments),this.store=null,this._subscribedStore=null,this._onTimersChanged=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),this._subscribe(this.store)}disconnectedCallback(){super.disconnectedCallback(),this._subscribe(null)}willUpdate(e){super.willUpdate(e),e.has("store")&&this.isConnected&&this._subscribe(this.store)}_subscribe(e){e!==this._subscribedStore&&(this._subscribedStore?.removeEventListener(rr,this._onTimersChanged),this._subscribedStore=e,e?.addEventListener(rr,this._onTimersChanged))}_renderTimer(e){const t=e.remaining<=0;return U`
      <div class="cook-timer ${t?"done":""}" role=${t?"alert":"timer"}>
        <ha-icon icon=${t?"mdi:bell-ring":"mdi:timer-sand"}></ha-icon>
        <span class="cook-timer-label">${e.label}</span>
        <span class="cook-timer-value">${fr(e.remaining)}</span>
        <ha-icon-button class="cook-timer-dismiss" .label=${this.localize("dialog.dismiss_timer")} @click=${()=>this.store?.dismiss(e.id)}>
          <ha-icon icon="mdi:close"></ha-icon>
        </ha-icon-button>
      </div>
    `}render(){const e=this.store?.timers??[];return e.length?U`<div class="cook-timers">${e.map(e=>this._renderTimer(e))}</div>`:H}};wr.styles=os,br([ce({attribute:!1})],wr.prototype,"hass",2),br([ce({attribute:!1})],wr.prototype,"store",2),wr=br([Us("mealie-cook-timers")],wr);var $r=Object.defineProperty;class kr extends(er(ne)){constructor(){super(...arguments),this._watchSignature="",this._unsubscribers=[],this._seenRevision=0,this._pendingReload=!1,this._lastLoadedAt=0,this._onTimerDone=e=>{this._notify(this.localize("dialog.timer_done","{timer}",e.label)),this._runTimerDoneAction(e)},this.timerStore=new lr(this._onTimerDone),this._onVisibilityChange=()=>{"visible"===document.visibilityState&&(this.timerStore.resume(),this._catchUp())}}_notify(e){const t=this.isConnected?this:document.querySelector("home-assistant")??this;ls(t,"hass-notification",{message:e})}async _runTimerDoneAction(e){const t=function(e,t="en"){let i=Math.max(0,Math.round(e));const a=[];for(const e of Ha){const s=Math.floor(i/e.seconds);i-=s*e.seconds,s&&a.push(`${s} ${ma(t,1===s?e.singular:e.plural)}`)}return a.join(" ")||`0 ${ma(t,"time.seconds")}`}(e.seconds,this.hass?.locale?.language??"en");try{await async function(e,t,i){const a=function(e){if(!e||"none"===e.action)return null;const t=e.perform_action??e.service,[i,a,...s]=t?.split(".")??[];return i&&a&&!s.length?{domain:i,service:a}:null}(t);if(!a)return;const s={[dr]:i.duration,[cr]:i.label,[pr]:i.step,[_r]:i.recipe};await e.callService(a.domain,a.service,hr(t?.data??{},s),t?.target,!1)}(this.hass,this.config?.timer_done_action,{duration:t,label:e.label,step:e.step?String(e.step):"",recipe:e.recipe??""})}catch(e){this._notify(`${this.localize("error.timer_action_failed")}: ${this.localizeError(e)}`)}}refreshSignal(){return null}subscribeExtras(){return[]}watchedEntityIds(){return[]}hasOpenDialog(){return!1}canLoad(){return!!this.config?.config_entry_id}getCardSize(){return Math.min(50,1+2*(this.itemCount()||1))}getGridOptions(){return{rows:"auto",min_columns:6}}findMealieEntities(e){const t=this.hass,i=this.config?.config_entry_id??null,a=t?.entities,s=`${e}.`;if(!a){const e=t?.states??{};return Object.keys(e).filter(e=>e.startsWith(s)&&e.includes("mealie"))}const r=t?.devices;return Object.keys(a).filter(e=>{if(!e.startsWith(s))return!1;const t=a[e];if("mealie"!==t?.platform)return!1;if(i){if(t.config_entry_id)return t.config_entry_id===i;const e=t.device_id&&r?r[t.device_id]:void 0;if(e?.config_entries)return e.config_entries.includes(i)}return!0})}_registryRef(){const e=this.hass;return e?.entities??e?.states}_getWatchedEntityIds(){const e=this.config?.config_entry_id??null,t=this._registryRef();return this._watchedIds&&this._watchedIdsKey===e&&this._watchedRegistryRef===t||(this._watchedIdsKey=e,this._watchedRegistryRef=t,this._watchedIds=this.watchedEntityIds()),this._watchedIds}_computeWatchSignature(){const e=this._getWatchedEntityIds();if(!e.length)return"";const t=this.hass?.states??{};return e.map(e=>{const i=t[e];return i?`${e}=${i.state}@${i.last_updated}`:`${e}=∅`}).join("|")}async loadData(){if(this.hass&&this.canLoad()&&!this._loading&&!this._initialized){this._loading=!0,this.error=null;try{await this.fetchData(),this._initialized=!0,this._lastLoadedAt=Date.now()}catch(e){this.handleError(e)}finally{this._loading=!1,this._pendingReload&&(this._pendingReload=!1,this._reload())}}}_reload(){const e=this.refreshSignal();e&&(this._seenRevision=as(e)),this._loading?this._pendingReload=!0:(this._initialized=!1,this.loadData())}_catchUp(){const e=this.refreshSignal(),t=e?as(e):this._seenRevision,i=t!==this._seenRevision;this._seenRevision=t,(this.error||this._initialized&&(i||Date.now()-this._lastLoadedAt>=3e4))&&this._reload()}_watchedStateChanged(){if(this._loading)return!1;const e=this._computeWatchSignature();return!!e&&e!==this._watchSignature}_maybeRefreshOnEntityChange(){if(this._loading)return;const e=this._computeWatchSignature();e&&(this.error?e!==this._watchSignature&&(this._watchSignature=e,this.error=null,this._reload()):this._initialized&&(this._watchSignature?e!==this._watchSignature&&(this._watchSignature=e,this._reload()):this._watchSignature=e))}connectedCallback(){super.connectedCallback();const e=this.refreshSignal();var t,i;this._unsubscribers=[...e?[(t=e,i=()=>this._reload(),window.addEventListener(t,i),()=>window.removeEventListener(t,i))]:[],...this.subscribeExtras()],document.addEventListener("visibilitychange",this._onVisibilityChange),this.timerStore.resume(),this._catchUp()}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("visibilitychange",this._onVisibilityChange),this._unsubscribers.forEach(e=>e()),this._unsubscribers=[],this._watchSignature="",this._watchedIds=void 0,this._watchedIdsKey=void 0,this._watchedRegistryRef=void 0}willUpdate(e){super.willUpdate(e),e.has("config")&&this.config&&(this.timerStore=lr.forOwner(JSON.stringify(this.config),this.timerStore,this._onTimerDone)),e.has("hass")&&this.hass&&this._maybeRefreshOnEntityChange(),!this.hass||this._initialized||this._loading||this.error||this.loadData()}_applyLanguage(e){if(e.has("hass")&&this.hass!==this._localizedHass&&(this._rawHass=this.hass),!this._rawHass)return;const t=function(e,t){const i=ar(t);return e?.locale&&i&&e.locale.language!==i?{...e,locale:ir(e.locale,i)}:e}(this._rawHass,this.config?.language);this._localizedHass=t,this.hass!==t&&(this.hass=t)}shouldUpdate(e){if(this._applyLanguage(e),e.size>1||!e.has("hass"))return!0;const t=e.get("hass");return!t||(t.locale!==this.hass.locale||t.services!==this.hass.services||this.hasOpenDialog()||this._watchedStateChanged())}renderCookTimers(){return U`<mealie-cook-timers class="card-cook-timers" .hass=${this.hass} .store=${this.timerStore}></mealie-cook-timers>`}renderLoadingIndicator(){return U`<div class="loading"><ha-spinner size="medium"></ha-spinner>${this.localize("editor.loading")}</div>`}renderErrorAlert(){return U`
      <ha-alert alert-type="error">
        ${this.error}
        <ha-button slot="action" size="s" appearance="plain" @click=${()=>this._reload()}>${this.localize("common.retry")}</ha-button>
      </ha-alert>
    `}renderLoading(){return U`
      <ha-card>
        <div class="card-content">${this.renderLoadingIndicator()}</div>
      </ha-card>
    `}renderEmptyState(e){return U`
      <ha-card>
        <div class="card-content">
          <ha-alert alert-type="info">${e}</ha-alert>
        </div>
      </ha-card>
    `}}kr.styles=os,((e,t,i)=>{for(var a,s=void 0,r=e.length-1;r>=0;r--)(a=e[r])&&(s=a(t,i,s)||s);s&&$r(t,i,s)})([ce({attribute:!1})],kr.prototype,"hass");const zr={view_recipe:{labelKey:"cards.view_recipe",icon:"mdi:book-open-variant"},add_to_mealplan:{labelKey:"dialog.add_to_mealplan",icon:"mdi:calendar-plus"},add_to_shopping_list:{labelKey:"dialog.add_to_shopping_list",icon:"mdi:cart-plus"},edit_mealplan:{labelKey:"cards.edit_mealplan",icon:"mdi:pencil"},delete_mealplan:{labelKey:"cards.delete_mealplan",icon:"mdi:trash-can-outline",variant:"danger"}},xr={add_to_shopping_list:"shopping_list",edit_mealplan:"edit_mealplan",delete_mealplan:"delete_mealplan"},Ar={view_recipe:"show_view_recipe_button",add_to_mealplan:"show_add_to_mealplan_button",add_to_shopping_list:"show_shopping_list_button",edit_mealplan:"show_edit_mealplan_button",delete_mealplan:"show_delete_mealplan_button"};function Sr(e,t){return!1===t.show_recipe_menu?[]:e.filter(e=>t[Ar[e]]??!0)}function Mr(e,t){const i=xr[t];return!i||xs(e,i)}function Ir(e){return zr[e].labelKey}function Rr(e,t){return e.flatMap(e=>{const i=t[e];return i?[{...zr[e],onClick:i}]:[]})}function Tr(e,t){return t&&"none"!==t?e[t]:void 0}function Er(e,t){return{onTap:Tr(e,t.recipe_tap_action),onHold:Tr(e,t.recipe_hold_action),onDoubleTap:Tr(e,t.recipe_double_tap_action)}}function Cr(e,t,i,a=!1){return U`
    <label class="switch-row ${a?"disabled":""}">
      <span class="switch-label">${t}</span>
      <ha-switch
        .checked=${e}
        .disabled=${a}
        aria-label=${t}
        @change=${e=>i(e.target.checked)}
      ></ha-switch>
    </label>
  `}function jr(e,t,i,a,s,r){return U`
    <ha-selector
      .hass=${e}
      .selector=${{number:{min:a,max:s,mode:"box",step:1}}}
      .value=${t??a}
      .label=${i}
      .required=${!1}
      @value-changed=${e=>r(e.detail.value)}
    ></ha-selector>
  `}function Dr(e,t,i,a){return U`
    <ha-selector
      .hass=${e}
      .selector=${{text:{}}}
      .value=${t??""}
      .label=${i}
      .required=${!1}
      @value-changed=${e=>a(e.detail.value)}
    ></ha-selector>
  `}function Lr(e,t,i,a,s){return U`
    <ha-selector
      .hass=${e}
      .selector=${{select:{mode:"dropdown",options:a}}}
      .value=${t}
      .label=${i}
      .required=${!1}
      @value-changed=${e=>s(e.detail.value)}
    ></ha-selector>
  `}function Pr(e){return{show_image:!!e.show_image,show_rating:!!e.show_rating,show_description:!!e.show_description,show_categories:!!e.show_categories,show_tags:!!e.show_tags,show_favorite:!!e.show_favorite,show_source:!0,show_servings:!0,show_times:!0,show_ingredients:!0,show_instructions:!0,show_notes:!0,show_nutrition:!0,...e.recipe_details}}const Or=r`
  ha-expansion-panel + ha-expansion-panel,
  ha-form + ha-expansion-panel,
  ha-expansion-panel + ha-form {
    border-radius: var(--ha-border-radius-md, 8px);
    margin-top: var(--ha-space-2, 8px);
    margin-bottom: var(--ha-space-2, 8px);
  }
  .switch-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--ha-space-4, 16px);
    width: 100%;
    min-height: var(--ha-space-10, 40px);
    color: var(--primary-text-color);
    font-family: var(--ha-font-family-body, inherit);
    font-size: var(--ha-font-size-m, 14px);
    line-height: var(--ha-line-height-normal, 1.5);
    cursor: pointer;
  }
  .switch-row.disabled {
    color: var(--disabled-text-color);
    cursor: default;
  }
  .switch-label {
    flex: 1;
    min-width: 0;
  }
  .settings-fields {
    padding-bottom: var(--ha-space-2, 8px);
  }
  .settings-fields ha-selector:first-child {
    display: block;
    padding-top: var(--ha-space-3, 12px);
    padding-bottom: var(--ha-space-3, 12px);
  }
  .settings-fields .switch-row:first-child {
    padding-top: var(--ha-space-2, 8px);
  }
  .press-action-fields {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: var(--ha-space-3, 12px) 0;
  }
  .settings-fields .press-action-fields ha-selector {
    padding: 0;
  }
  .nested-panel {
    margin-top: var(--ha-space-2, 8px);
  }

  .entry-type-chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-2, 8px) 0;
  }
  .entry-chip {
    padding: var(--ha-space-1, 4px) var(--ha-space-3, 12px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    border: 1px solid var(--outline-color);
    background: none;
    color: var(--primary-text-color);
    cursor: pointer;
    font-size: var(--ha-font-size-m, 14px);
    transition:
      background var(--ha-animation-duration-fast, 150ms),
      color var(--ha-animation-duration-fast, 150ms),
      border-color var(--ha-animation-duration-fast, 150ms);
  }
  .entry-chip.active {
    background: var(--primary-color);
    color: var(--text-primary-color);
    border-color: var(--primary-color);
  }

  .layout-editor {
    display: flex;
    flex-direction: column;
    gap: var(--ha-space-3, 12px);
    padding: var(--ha-space-3, 12px) 0;
  }
  .layout-zone {
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-border-radius-md, 8px);
    padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
  }
  .layout-zone-title {
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
    font-weight: var(--ha-font-weight-medium, 500);
  }
  .layout-zone-empty {
    padding: var(--ha-space-2, 8px) 0;
    color: var(--disabled-text-color);
    font-size: var(--ha-font-size-m, 14px);
  }
  .layout-row {
    display: flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }
  .layout-row .switch-row {
    flex: 1;
    min-width: 0;
    margin-inline-start: var(--ha-space-2, 8px);
  }
  .layout-move {
    display: flex;
    padding: var(--ha-space-1, 4px);
    border: none;
    border-radius: var(--ha-border-radius-sm, 4px);
    background: none;
    color: var(--secondary-text-color);
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .layout-move:hover:not(:disabled) {
    background: var(--secondary-background-color);
    color: var(--primary-text-color);
  }
  .layout-move:focus-visible {
    outline: 2px solid var(--primary-color);
  }
  .layout-move:disabled {
    color: var(--disabled-text-color);
    cursor: default;
  }

  .editor-version {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--ha-space-2, 8px);
    margin-top: var(--ha-space-4, 16px);
    padding-top: var(--ha-space-3, 12px);
    font-size: var(--ha-font-size-s, 12px);
    color: var(--secondary-text-color);
  }

  .editor-support {
    display: inline-flex;
    align-items: center;
    gap: var(--ha-space-1, 4px);
    color: var(--primary-color);
    --mdc-icon-size: 18px;
  }

  .editor-version-number {
    padding: var(--ha-space-half, 2px) var(--ha-space-2, 8px);
    border-radius: var(--ha-border-radius-pill, 9999px);
    background: var(--accent-color);
    color: var(--text-accent-color, var(--text-primary-color));
    font-weight: var(--ha-font-weight-medium, 500);
  }
`,Nr={below_image:["rating","favorite"],beside_image:["description"],top:["categories","tags","source","times"],left:["ingredients"],right:["instructions"],bottom:["notes","nutrition"]},Fr={small:{maxHeight:"clamp(100px, 18vh, 180px)",maxWidth:"30%"},medium:{maxHeight:"clamp(160px, 30vh, 320px)",maxWidth:"45%"},large:{maxHeight:"clamp(220px, 50vh, 560px)",maxWidth:"60%"}};function Vr(e){const t=new Set(Le.flatMap(e=>Nr[e])),i=new Set,a={};for(const s of Le){const r=e?.[s];a[s]=(Array.isArray(r)?r:[]).filter(e=>!(!t.has(e)||i.has(e))&&(i.add(e),!0))}for(const e of Le)a[e].push(...Nr[e].filter(e=>!i.has(e)));return a}function Ur(e){const t=Array.isArray(e?.collapsed)?e.collapsed:[];return new Set(Pe.filter(e=>t.includes(e)))}var Br=Object.defineProperty,Hr=Object.getOwnPropertyDescriptor,Kr=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Hr(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&Br(t,i,r),r};const qr={rating:{key:"show_rating",labelKey:"editor.show_rating"},favorite:{key:"show_favorite",labelKey:"editor.show_favorite"},description:{key:"show_description",labelKey:"editor.show_description"},categories:{key:"show_categories",labelKey:"editor.show_categories"},tags:{key:"show_tags",labelKey:"editor.show_tags"},source:{key:"show_source",labelKey:"dialog.recipe_source"},times:{key:"show_times",labelKey:"dialog.times"},ingredients:{key:"show_ingredients",labelKey:"dialog.ingredients"},instructions:{key:"show_instructions",labelKey:"dialog.instructions"},notes:{key:"show_notes",labelKey:"dialog.notes"},nutrition:{key:"show_nutrition",labelKey:"dialog.nutrition"}};let Wr=class extends(Rs(ne)){constructor(){super(...arguments),this.options={},this.imageAllowed=!1,this.favoriteAvailable=!1,this._focusAfterMove=null}get _layout(){return this.options.recipe_layout??{}}get _zones(){const e=Vr(this._layout);return this.favoriteAvailable?e:Object.fromEntries(Le.map(t=>[t,e[t].filter(e=>"favorite"!==e)]))}_commit(e){ls(this,"recipe-options-changed",e)}_setDetail(e,t){this._commit({...this.options,recipe_details:{...this.options.recipe_details,[e]:t}})}_setLayout(e){this._commit({...this.options,recipe_layout:{...this._layout,...e}})}_move(e,t){this._focusAfterMove={element:e,step:t},this._setLayout(function(e,t,i){const a=Le.findIndex(i=>e[i].includes(t)),s=Le[a];if(!s)return e;const r=e[s].indexOf(t),n=e[s].filter(e=>e!==t),o=r+i;if(o>=0&&o<=n.length)return{...e,[s]:[...n.slice(0,o),t,...n.slice(o)]};const l=Le[a+i];if(!l)return e;const d=i<0?[...e[l],t]:[t,...e[l]];return{...e,[s]:n,[l]:d}}(this._zones,e,t))}updated(e){if(super.updated(e),!this._focusAfterMove||!e.has("options"))return;const{element:t,step:i}=this._focusAfterMove;this._focusAfterMove=null;const a=[...this.renderRoot.querySelectorAll(`[data-element="${t}"] .layout-move`)],[s,r]=a,n=i<0?s:r;(n?.disabled?i<0?r:s:n)?.focus()}_renderMoveButton(e,t,i,a){const s=`${this.localize(i<0?"editor.move_up":"editor.move_down")} : ${t}`;return U`
      <button type="button" class="layout-move" aria-label=${s} title=${s} ?disabled=${a} @click=${()=>this._move(e,i)}>
        <ha-icon icon=${i<0?"mdi:arrow-up":"mdi:arrow-down"}></ha-icon>
      </button>
    `}_renderElement(e,t,i){const{key:a,labelKey:s}=qr[e],r=this.localize(s);return U`
      <div class="layout-row" data-element=${e}>
        ${this._renderMoveButton(e,r,-1,t)} ${this._renderMoveButton(e,r,1,i)}
        ${Cr(this.details[a],r,e=>this._setDetail(a,e))}
      </div>
    `}_renderZones(){const e=this._zones;return U`${Le.map((t,i)=>U`
        <div class="layout-zone" role="group" aria-label=${this.localize(`editor.zone_${t}`)}>
          <div class="layout-zone-title">${this.localize(`editor.zone_${t}`)}</div>
          ${e[t].length?e[t].map((a,s)=>this._renderElement(a,0===i&&0===s,i===Le.length-1&&s===e[t].length-1)):U`<div class="layout-zone-empty">${this.localize("editor.zone_empty")}</div>`}
        </div>
      `)}`}_renderImageOptions(){const e=this.details.show_image&&this.imageAllowed;return U`
      ${Cr(e,this.localize("editor.show_image"),e=>this._setDetail("show_image",e),!this.imageAllowed)}
      ${e?U`
            ${Lr(this.hass,this._layout.image_size??"medium",this.localize("editor.image_size"),Oe.map(e=>({value:e,label:this.localize(`editor.image_size_${e}`)})),e=>this._setLayout({image_size:e}))}
            ${Lr(this.hass,this._layout.image_position??"left",this.localize("editor.image_position"),Ne.map(e=>({value:e,label:this.localize(`editor.image_position_${e}`)})),e=>this._setLayout({image_position:e}))}
          `:H}
    `}_renderCollapsedSections(){const e=Pe.map(e=>({value:e,label:this.localize(qr[e].labelKey)}));return U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{select:{multiple:!0,mode:"list",options:e}}}
        .value=${[...Ur(this._layout)]}
        .label=${this.localize("editor.collapsed_sections")}
        .required=${!1}
        @value-changed=${e=>this._setLayout({collapsed:e.detail.value??[]})}
      ></ha-selector>
    `}_renderMaxWidth(){return U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{number:{min:400,max:3e3,step:50,mode:"box",unit_of_measurement:"px"}}}
        .value=${this._layout.max_width??1200}
        .label=${this.localize("editor.content_max_width")}
        .required=${!1}
        @value-changed=${e=>this._setLayout({max_width:e.detail.value})}
      ></ha-selector>
    `}render(){if(!this.hass||!this.details)return H;const e=!!this.options.recipe_details||!!this.options.recipe_layout;return U`
      <div class="layout-editor">
        ${this._renderImageOptions()} ${Cr(this.details.show_servings,this.localize("editor.show_servings"),e=>this._setDetail("show_servings",e))}
        ${this._renderZones()} ${this._renderCollapsedSections()} ${this._renderMaxWidth()}
        ${e?U`<ha-button size="s" appearance="plain" @click=${()=>this._commit({})}>
              <ha-icon slot="start" icon="mdi:restore"></ha-icon>${this.localize("editor.reset_recipe_layout")}
            </ha-button>`:H}
      </div>
    `}};Wr.styles=Or,Kr([ce({attribute:!1})],Wr.prototype,"hass",2),Kr([ce({attribute:!1})],Wr.prototype,"options",2),Kr([ce({attribute:!1})],Wr.prototype,"details",2),Kr([ce({type:Boolean})],Wr.prototype,"imageAllowed",2),Kr([ce({type:Boolean})],Wr.prototype,"favoriteAvailable",2),Wr=Kr([Us("mealie-recipe-layout-editor")],Wr);const Gr="4.7.0";var Zr=Object.defineProperty,Jr=(e,t,i,a)=>{for(var s,r=void 0,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(t,i,r)||r);return r&&Zr(t,i,r),r};class Qr extends(Rs(ne)){constructor(){super(...arguments),this._computeLabel=e=>this.fieldLabels()[e.name]??e.name}setConfig(e){this.config={...e}}integrationFields(){return[{name:"config_entry_id",selector:{config_entry:{integration:"mealie"}}}]}fieldLabels(){return{config_entry_id:this.localize("editor.integration")}}get _schemaTop(){return[{type:"expandable",title:this.localize("editor.integration"),icon:"mdi:connection",schema:this.integrationFields()}]}_commitConfig(e){this.config=e,ls(this,"config-changed",{config:e})}_setValue(e,t){this._commitConfig({...this.config,[e]:t})}_valueChanged(e){this._commitConfig({...e.detail.value})}renderEditorLoading(){return U`<div>${this.localize("editor.loading")}</div>`}renderTopForm(){return U`
      <ha-form
        .hass=${this.hass}
        .data=${this.config}
        .schema=${this._schemaTop}
        .computeLabel=${this._computeLabel}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `}_languageLabel(e){try{const t=new Intl.DisplayNames([e],{type:"language"}).of(e);return t?`${t.charAt(0).toLocaleUpperCase(e)}${t.slice(1)} · ${e}`:e}catch{return e}}_setLanguage(e){const t={...this.config};e&&"auto"!==e?t.language=e:delete t.language,this._commitConfig(t)}renderLanguageOptions(){const e=[{value:"auto",label:this.localize("editor.language_auto")},...ua.map(e=>({value:e,label:this._languageLabel(e)}))];return U`
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_language")}>
        <ha-icon slot="leading-icon" icon="mdi:translate"></ha-icon>
        <div class="settings-fields">
          <ha-selector
            .hass=${this.hass}
            .selector=${{select:{mode:"dropdown",options:e}}}
            .value=${ar(this.config.language)??"auto"}
            .label=${this.localize("editor.language")}
            .helper=${this.localize("editor.language_helper")}
            .required=${!1}
            @value-changed=${e=>this._setLanguage(e.detail.value)}
          ></ha-selector>
        </div>
      </ha-expansion-panel>
    `}renderVersion(){return U`
      <div class="editor-version">
        <span class="editor-version-name">Mealie Card</span>
        <span class="editor-version-number">v${Gr}</span>
        <a class="editor-support" href=${"https://ko-fi.com/A1V11ZZTPI"} target="_blank" rel="noopener noreferrer">
          <ha-icon icon="mdi:coffee"></ha-icon>
          ${this.localize("editor.support_project")}
        </a>
      </div>
    `}}Qr.styles=Or,Jr([ce({attribute:!1})],Qr.prototype,"hass"),Jr([pe()],Qr.prototype,"config");var Yr=Object.defineProperty;const Xr=new Map;class en extends Qr{constructor(){super(...arguments),this._imageIsHash=void 0,this._imageCheckEntry="__unset__"}updated(e){if(super.updated(e),!this.hass||!this.config)return;const t=this.config.config_entry_id??null;t!==this._imageCheckEntry&&(this._imageCheckEntry=t,this._imageIsHash=void 0,t&&this._refreshImageFormat(t))}async _refreshImageFormat(e){const t=await async function(e,t){const i=Xr.get(t);if(void 0!==i)return i;let a;try{a=await Ze(e,{configEntryId:t,resultLimit:1})}catch{return!0}const s=a[0]?.image,r=!s||!Ss(s);return Xr.set(t,r),r}(this.hass,e);this._imageCheckEntry===e&&(this._imageIsHash=t)}get _needsMealieUrl(){return!!this._imageIsHash||"dialog"!==this.config.recipe_view}_isImageAllowed(e){return!!e?.config_entry_id&&(void 0!==this._imageIsHash&&(!this._imageIsHash||dt(e).some(ot)))}get _showImageAllowed(){return this._isImageAllowed(this.config)}_valueChanged(e){const t={...e.detail.value};t.config_entry_id||(t.show_image=!1),this._commitConfig(t)}renderInfosDisplayOptions(){return U`
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_infos")}>
        <ha-icon slot="leading-icon" icon="mdi:information-box-outline"></ha-icon>
        <div class="settings-fields">${this.renderInfosDisplayFields()}</div>
      </ha-expansion-panel>
    `}renderInfosDisplayFields(){return U`
      ${Cr(!!this.config.show_rating,this.localize("editor.show_rating"),e=>this._setValue("show_rating",e))}
      ${Cr(!!this.config.show_servings,this.localize("editor.show_servings"),e=>this._setValue("show_servings",e))}
      ${Cr(!!this.config.show_description,this.localize("editor.show_description"),e=>this._setValue("show_description",e))}
      ${Cr(!!this.config.show_categories,this.localize("editor.show_categories"),e=>this._setValue("show_categories",e))}
      ${Cr(!!this.config.show_tags,this.localize("editor.show_tags"),e=>this._setValue("show_tags",e))}
    `}_setImageSource(e){const t=this._showImageAllowed,i={...this.config,...e},a=this._isImageAllowed(i);this._commitConfig({...i,show_image:a&&(!t||!!i.show_image)})}renderImageDisplayOptions(){const e=this._showImageAllowed;return U`
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_image")}>
        <ha-icon slot="leading-icon" icon="mdi:image-outline"></ha-icon>
        <div class="settings-fields">
          ${this._needsMealieUrl?Dr(this.hass,this.config.url,this.localize("editor.mealie_url"),e=>this._setImageSource({url:e||void 0})):H}
          ${this._imageIsHash?Dr(this.hass,this.config.image_url,this.localize("editor.image_url"),e=>this._setImageSource({image_url:e||void 0})):H}
          ${Cr(!!this.config.show_image&&e,this.localize("editor.show_image"),e=>this._setValue("show_image",e),!e)}
        </div>
      </ha-expansion-panel>
    `}renderRecipeActionsPanel(e,t){return U`
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_recipe_actions")}>
        <ha-icon slot="leading-icon" icon="mdi:gesture-tap-button"></ha-icon>
        <div class="settings-fields">
          ${this._renderPressActionFields(e,t)}
          <ha-expansion-panel outlined class="nested-panel" .header=${this.localize("editor.settings_recipe_menu")}>
            <ha-icon slot="leading-icon" icon="mdi:dots-vertical"></ha-icon>
            <div class="settings-fields">${this._renderMenuFields(e)}</div>
          </ha-expansion-panel>
        </div>
      </ha-expansion-panel>
    `}_renderPressActionFields(e,t){const i=[...e.filter(e=>Mr(this.hass,e)).map(e=>({value:e,label:this.localize(Ir(e))})),{value:"none",label:this.localize("editor.recipe_action_none")}];return U`
      <div class="press-action-fields">
        ${[{key:"recipe_tap_action",labelKey:"editor.recipe_tap_action"},{key:"recipe_double_tap_action",labelKey:"editor.recipe_double_tap_action"},{key:"recipe_hold_action",labelKey:"editor.recipe_hold_action"}].map(({key:e,labelKey:a})=>Lr(this.hass,this.config[e]??t[e],this.localize(a),i,t=>this._setValue(e,t||"none")))}
      </div>
    `}_renderMenuFields(e){const t=this.config.show_recipe_menu??!0;return U`
      ${Cr(t,this.localize("editor.show_recipe_menu"),e=>this._setValue("show_recipe_menu",e))}
      ${e.map(e=>{const i=function(e){return Ar[e]}(e);return Cr(this.config[i]??!0,this.localize(Ir(e)),e=>this._setValue(i,e),!t||!Mr(this.hass,e))})}
    `}_setRecipeDialogOptions({recipe_details:e,recipe_layout:t}){const{recipe_details:i,recipe_layout:a,...s}=this.config;this._commitConfig({...s,...e&&{recipe_details:e},...t&&{recipe_layout:t}})}supportsFavoriteInRecipe(){return!1}_renderRecipeDetailsPanel(){const{recipe_details:e,recipe_layout:t}=this.config;return U`
      <ha-expansion-panel outlined class="nested-panel" .header=${this.localize("editor.settings_recipe_details")}>
        <ha-icon slot="leading-icon" icon="mdi:page-layout-body"></ha-icon>
        <mealie-recipe-layout-editor
          .hass=${this.hass}
          .options=${{recipe_details:e,recipe_layout:t}}
          .details=${Pr(this.config)}
          .imageAllowed=${this._showImageAllowed}
          .favoriteAvailable=${this.supportsFavoriteInRecipe()}
          @recipe-options-changed=${e=>this._setRecipeDialogOptions(e.detail)}
        ></mealie-recipe-layout-editor>
      </ha-expansion-panel>
    `}renderRecipeViewOptions(){const e=this.config.recipe_view??"dialog";return U`
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_recipe_view")}>
        <ha-icon slot="leading-icon" icon="mdi:book-open-variant"></ha-icon>
        <div class="settings-fields">
          <ha-selector
            .hass=${this.hass}
            .selector=${{select:{mode:"dropdown",options:[{value:"dialog",label:this.localize("editor.recipe_view_dialog")},{value:"webview",label:this.localize("editor.recipe_view_webview")},{value:"browser",label:this.localize("editor.recipe_view_browser")}]}}}
            .value=${e}
            .label=${this.localize("editor.recipe_view")}
            .required=${!1}
            @value-changed=${e=>this._setValue("recipe_view",e.detail.value)}
          ></ha-selector>
          ${"dialog"===e?this._renderRecipeDetailsPanel():U`
                ${rt(this.config.url)?H:U`<ha-alert alert-type="info">${this.localize("info.no_url")}</ha-alert>`}
                ${Dr(this.hass,this.config.mealie_group_slug??Me,this.localize("editor.mealie_group_slug"),e=>this._setValue("mealie_group_slug",e||Me))}
              `}
        </div>
      </ha-expansion-panel>
    `}renderTimesDisplayOptions(){return U`
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_times")}>
        <ha-icon slot="leading-icon" icon="mdi:timer-settings-outline"></ha-icon>
        <div class="settings-fields">
          ${Cr(!!this.config.show_prep_time,this.localize("editor.show_prep_time"),e=>this._setValue("show_prep_time",e))}
          ${Cr(!!this.config.show_perform_time,this.localize("editor.show_cooking_time"),e=>this._setValue("show_perform_time",e))}
          ${Cr(!!this.config.show_total_time,this.localize("editor.show_total_time"),e=>this._setValue("show_total_time",e))}
        </div>
      </ha-expansion-panel>
    `}_setTimerDoneAction(e){const{timer_done_action:t,...i}=this.config;this._commitConfig(e&&"none"!==e.action?{...i,timer_done_action:e}:i)}renderTimerOptions(){return U`
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_timers")}>
        <ha-icon slot="leading-icon" icon="mdi:timer-music-outline"></ha-icon>
        <div class="settings-fields">
          <ha-selector
            .hass=${this.hass}
            .selector=${{ui_action:{actions:["perform-action","none"],default_action:"none"}}}
            .value=${this.config.timer_done_action}
            .label=${this.localize("editor.timer_done_action")}
            .helper=${this.localize("editor.timer_done_action_help")}
            .required=${!1}
            @value-changed=${e=>this._setTimerDoneAction(e.detail.value)}
          ></ha-selector>
        </div>
      </ha-expansion-panel>
    `}}((e,t,i)=>{for(var a,s=void 0,r=e.length-1;r>=0;r--)(a=e[r])&&(s=a(t,i,s)||s);s&&Yr(t,i,s)})([pe()],en.prototype,"_imageIsHash");var tn=Object.getOwnPropertyDescriptor;const an=["view_recipe","add_to_shopping_list","edit_mealplan","delete_mealplan"],sn={recipe_tap_action:ze,recipe_double_tap_action:Ae,recipe_hold_action:xe};function rn(e,t){if("string"==typeof e)return e;const i=Math.max(0,Math.floor(e??0)),a=Math.max(1,Math.floor(t??1));return a>1?`${i}-${i+a-1}`:String(i)}let nn=class extends en{constructor(){super(...arguments),this._localizeCardLanguage=e=>ma(ar(this.config?.language)??this.hass?.locale?.language??"en",e),this._layoutChanged=e=>{const{layout_mode:t,...i}=e.detail.value,a={...i};a.day_offset=function(e){const t=String(e??"").trim();return/^\d{1,3}$/.test(t)?Number(t):t}(a.day_offset),delete a.days_to_show,a.days_columns=Number(a.days_columns??2),a.recipes_columns=Number(a.recipes_columns??2),a.days_layout="side_by_side"===t||"both"===t?"horizontal":"vertical",a.recipes_layout="horizontal"===t||"both"===t?"horizontal":"vertical",a.config_entry_id||(a.show_image=!1),this._commitConfig(a)},this._computeLayoutLabel=e=>({day_offset:this.localize("editor.days_range"),layout_mode:this.localize("editor.layout_mode"),day_header_format:this.localize("editor.day_header_format"),days_columns:this.localize("editor.days_columns"),recipes_columns:this.localize("editor.recipes_columns")}[e.name]??e.name),this._computeLayoutHelper=e=>"day_offset"===e.name?this.localize("editor.days_range_helper"):void 0}get _columnsOptions(){return[2,3,4].map(e=>({value:String(e),label:String(e)}))}_columnsField(e){return{name:e,selector:{select:{mode:"dropdown",options:this._columnsOptions}}}}get _schemaLayout(){const e={name:"layout_mode",selector:{select:{mode:"dropdown",options:[{value:"vertical",label:this.localize("editor.layout_vertical")},{value:"horizontal",label:this.localize("editor.layout_horizontal")},{value:"side_by_side",label:this.localize("editor.layout_side_by_side")},{value:"both",label:this.localize("editor.layout_days_and_meals_side_by_side")}]}}},t={name:"day_header_format",selector:{select:{mode:"dropdown",options:[{value:"long",label:this.localize("editor.day_header_format_long")},{value:"short",label:this.localize("editor.day_header_format_short")},{value:"weekday",label:this.localize("editor.day_header_format_weekday")}]}}};return[{type:"expandable",title:this.localize("editor.settings_title_layout"),icon:"mdi:view-grid-outline",schema:[{name:"day_offset",selector:{text:{}}},e,t,..."horizontal"===this.config.days_layout?[this._columnsField("days_columns")]:[],..."horizontal"===this.config.recipes_layout?[this._columnsField("recipes_columns")]:[]]}]}_toggleEntryType(e){const t=new Set(this.config.entry_types??[]);t.has(e)?t.delete(e):t.add(e),this._commitConfig({...this.config,entry_types:[...t]})}_renderEntryTypes(){const e=new Set(this.config.entry_types??[]);return U`
      <div class="entry-type-chips">
        ${qa(this._localizeCardLanguage).map(({value:t,label:i})=>U`
            <button class="entry-chip ${e.has(t)?"active":""}" @click=${()=>this._toggleEntryType(t)}>${i}</button>
          `)}
      </div>
    `}render(){return this.hass&&this.config?U`
      ${this.renderTopForm()}
      <ha-expansion-panel outlined .header=${this.localize("editor.entry_types")}>
        <ha-icon slot="leading-icon" icon="mdi:silverware-fork-knife"></ha-icon>
        ${this._renderEntryTypes()}
      </ha-expansion-panel>

      ${this.renderImageDisplayOptions()} ${this.renderInfosDisplayOptions()} ${this.renderTimesDisplayOptions()} ${this.renderTimerOptions()} ${this.renderRecipeViewOptions()}
      ${this.renderLanguageOptions()}

      <ha-expansion-panel outlined .header=${this.localize("editor.settings_meal_actions")}>
        <ha-icon slot="leading-icon" icon="mdi:tune"></ha-icon>
        <div class="settings-fields">
          ${Cr(this.config.show_add_recipe_button??!0,this.localize("editor.show_add_recipe_button"),e=>this._setValue("show_add_recipe_button",e))}
          ${Cr(this.config.show_random_button??!0,this.localize("editor.show_random_button"),e=>this._setValue("show_random_button",e))}
          ${Cr(this.config.show_note_button??!0,this.localize("editor.show_note_button"),e=>this._setValue("show_note_button",e))}
          ${Cr(!!this.config.show_navigation,this.localize("editor.show_navigation"),e=>this._setValue("show_navigation",e))}
          ${Cr(!!this.config.show_plan_shopping_button,this.localize("editor.show_plan_shopping_button"),e=>this._setValue("show_plan_shopping_button",e),!xs(this.hass,"shopping_list"))}
        </div>
      </ha-expansion-panel>
      ${this.renderRecipeActionsPanel(an,sn)}
      <ha-form
        .hass=${this.hass}
        .data=${{...this.config,day_offset:rn(this.config.day_offset,this.config.days_to_show),days_columns:String(this.config.days_columns??2),recipes_columns:String(this.config.recipes_columns??2),layout_mode:this._layoutMode(),day_header_format:this.config.day_header_format??"long"}}
        .schema=${this._schemaLayout}
        .computeLabel=${this._computeLayoutLabel}
        .computeHelper=${this._computeLayoutHelper}
        @value-changed=${this._layoutChanged}
      ></ha-form>
      ${this._renderDaysRangeError()} ${this.renderVersion()}
    `:this.renderEditorLoading()}_renderDaysRangeError(){const{day_offset:e}=this.config;return function(e){if("string"!=typeof e)return!0;const t=e.trim();return!t||ka.test(t)||$a.test(t)}(e)?H:U`<ha-alert alert-type="error">${this.localize("editor.days_range_invalid","{value}",String(e))}</ha-alert>`}_layoutMode(){const e="horizontal"===this.config.days_layout,t="horizontal"===this.config.recipes_layout;return e?t?"both":"side_by_side":t?"horizontal":"vertical"}};nn=((e,t,i,a)=>{for(var s,r=a>1?void 0:a?tn(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(r)||r);return r})([Us("mealie-card-editor")],nn);const on=ue(class extends me{constructor(e){if(super(e),e.type!==_e||"class"!==e.name||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(void 0===this.st){this.st=new Set,void 0!==e.strings&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(e=>""!==e)));for(const e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}const i=e.element.classList;for(const e of this.st)e in t||(i.remove(e),this.st.delete(e));for(const e in t){const a=!!t[e];a===this.st.has(e)||this.nt?.has(e)||(a?(i.add(e),this.st.add(e)):(i.remove(e),this.st.delete(e)))}return B}});class ln{constructor(e){this._host=e,this.lists=[],this.loading=!1,this.error=null,this.selectedId="",this._request=0,e.addController(this)}get selected(){return this.lists.find(e=>e.id===this.selectedId)}hostDisconnected(){this._request+=1}select(e){this.selectedId=e,this._host.requestUpdate()}async load(e,t,i){const a=++this._request;this.loading=!0,this.error=null,this._host.requestUpdate();try{const s=await function(e,t){return Ue("error.error_loading",async()=>{if(!e.services?.[be]?.get_shopping_lists)return it(e,await Xe(e,t));const[i,a]=await Promise.all([qe(e,"get_shopping_lists",{},t),Xe(e,t)]),s=e=>{for(const[t,i]of a)if(t.endsWith(`_${e}`))return i;return""};return(i?.shopping_lists??[]).map(e=>({id:e.list_id,name:e.name,entity_id:s(e.list_id)}))})}(e,t??void 0);if(a!==this._request)return;this.lists=s,this.selectedId=(s.find(e=>e.id===i)??s[0])?.id??""}catch(e){if(a!==this._request)return;this.lists=[],this.selectedId="",this.error=e}finally{a===this._request&&(this.loading=!1,this._host.requestUpdate())}}}function dn(e,t,i){return U`
    <label class="ingredient-item ${t?"checked":""}">
      <ha-checkbox .checked=${t} @change=${i}></ha-checkbox>
      <span class="ingredient-item-text">${e}</span>
    </label>
  `}function cn(e){return e?U`<div class="ingredient-section-title">${e}</div>`:""}function pn(e,t=1){return e.flatMap(e=>{const i=e.referenced_recipe?.ingredients;return i?.length?pn(i,t*(e.quantity||1)):[1===t?e:{...e,quantity:(e.quantity??0)*t}]})}async function _n(e,t,i,{scale:a,language:s}){const r=xs(e,"add_ingredient")?function(e,t){const i=(e.quantity??0)*t,a=e.food?.food_id,s="object"==typeof e.unit?e.unit?.unit_id:void 0,r=i>0&&!!e.unit&&!s,n=!(a||!e.food?.name&&!e.referenced_recipe&&e.note);return r||n?null:{...a&&{food_id:a},...e.note&&{note:e.note},...i>0&&s&&{unit_id:s},quantity:i}}(i,a):null;if(r)return void await function(e,t,i){return Ue("error.error_updating_shopping_list",async()=>{await e.callService(be,"add_ingredient",{...i},{entity_id:t},!1)})}(e,t,r);const n=Za(i,a,!0,s).trim();n&&await st(e,t,n)}const hn=[{key:"calories",labelKey:"dialog.calories",unit:"kcal"},{key:"fat_content",labelKey:"dialog.fat",unit:"g"},{key:"saturated_fat_content",labelKey:"dialog.saturated_fat",unit:"g"},{key:"unsaturated_fat_content",labelKey:"dialog.unsaturated_fat",unit:"g"},{key:"trans_fat_content",labelKey:"dialog.trans_fat",unit:"g"},{key:"carbohydrate_content",labelKey:"dialog.carbohydrates",unit:"g"},{key:"sugar_content",labelKey:"dialog.sugar",unit:"g"},{key:"fiber_content",labelKey:"dialog.fiber",unit:"g"},{key:"protein_content",labelKey:"dialog.protein",unit:"g"},{key:"sodium_content",labelKey:"dialog.sodium",unit:"mg"},{key:"cholesterol_content",labelKey:"dialog.cholesterol",unit:"mg"}],gn=/^\d+(\.\d+|,\d{1,2})?$/,un=/^[\d.,\s]+$/;function mn(e,t,i){return gn.test(e)?`${new Intl.NumberFormat(i,{maximumFractionDigits:2}).format(Number(e.replace(",",".")))} ${t}`:un.test(e)?`${e} ${t}`:e}function fn({title:e,text:t}){return!!e?.trim()||!!t?.trim()}function vn(e){const t=(e??[]).filter(fn);return t.length?U`${t.map(({title:e,text:t})=>U`
      <div class="recipe-note">
        ${e?.trim()?U`<strong class="recipe-note-title">${e}</strong>`:H}
        ${t?.trim()?U`<p class="recipe-note-text">${t}</p>`:H}
      </div>
    `)}`:H}var yn=Object.defineProperty,bn=(e,t,i,a)=>{for(var s,r=void 0,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(t,i,r)||r);return r&&yn(t,i,r),r};class wn extends(Rs(ne)){constructor(){super(...arguments),this.configEntryId=null,this.open=!1,this._submitting=!1,this._close=()=>{this.open=!1,this.dispatchEvent(new CustomEvent("dialog-closed",{bubbles:!1,composed:!1}))}}onOpen(){}updated(e){super.updated(e),e.has("open")&&this.open&&(this._submitting=!1,this.onOpen())}async submit(e){if(!this._submitting){this._submitting=!0;try{await e.run(),ls(this,"hass-notification",{message:"function"==typeof e.success?e.success():this.localize(e.success)}),e.signal&&ss(e.signal),!1!==e.closeOnSuccess&&this._close()}catch(t){ls(this,"hass-notification",{message:this.localizeError(t,e.errorKey)}),e.signal&&e.signalOnFailure&&ss(e.signal)}finally{this._submitting=!1}}}renderLoadingIndicator(){return U`<div class="loading"><ha-spinner size="medium"></ha-spinner>${this.localize("editor.loading")}</div>`}renderDateSelector(e,t){return U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{date:{}}}
        .value=${e}
        .label=${this.localize("dialog.select_date")}
        .required=${!1}
        @value-changed=${e=>t(e.detail.value)}
      ></ha-selector>
    `}renderEntryTypeSelector(e,t){return U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{select:{mode:"dropdown",options:qa(this.localize)}}}
        .value=${e}
        .label=${this.localize("dialog.select_meal_type")}
        .required=${!1}
        @value-changed=${e=>t(e.detail.value)}
      ></ha-selector>
    `}renderTextSelector(e,t,i,a=!1){return U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{text:a?{multiline:!0}:{}}}
        .value=${e}
        .label=${this.localize(t)}
        .required=${!1}
        @value-changed=${e=>i(e.detail.value)}
      ></ha-selector>
    `}renderShoppingListSelector(e){return e.loading?this.renderLoadingIndicator():e.error?U`<ha-alert alert-type="error">${this.localizeError(e.error)}</ha-alert>`:e.lists.length?U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{select:{mode:"dropdown",options:e.lists.map(e=>({value:e.id,label:e.name}))}}}
        .value=${e.selectedId}
        .label=${this.localize("dialog.select_shopping_list")}
        .required=${!1}
        @value-changed=${t=>e.select(t.detail.value)}
      ></ha-selector>
    `:U`<ha-alert alert-type="info">${this.localize("dialog.no_shopping_lists")}</ha-alert>`}renderPrimaryFooter(e,t,i){return U`
      <ha-dialog-footer slot="footer">
        <ha-button slot="primaryAction" size="s" variant="brand" appearance="accent" @click=${t} ?disabled=${i}>
          ${this._submitting?"...":this.localize(e)}
        </ha-button>
      </ha-dialog-footer>
    `}}wn.styles=os,bn([ce({attribute:!1})],wn.prototype,"hass"),bn([ce()],wn.prototype,"configEntryId"),bn([ce({type:Boolean})],wn.prototype,"open"),bn([pe()],wn.prototype,"_submitting");var $n=Object.defineProperty,kn=Object.getOwnPropertyDescriptor,zn=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?kn(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&$n(t,i,r),r};let xn=class extends wn{constructor(){super(...arguments),this.recipe=null,this.defaultShoppingListId=null,this._step=1,this._quantity=1,this._loadingIngredients=!1,this._ingredients=null,this._deselected=new Set,this._ingredientsError=null,this._shoppingLists=new ln(this),this._handleAdd=()=>{const e=this.recipe?.recipe_id;if(!e||!this._shoppingListId||!this.hass)return;const t=this._selectableItems(),i=t.filter(e=>this._isSelected(e)),a=this._canAddWholeRecipe&&i.length===t.length;this.submit({run:()=>a||!this._canSelectIngredients?this._addWholeRecipe(e):this._addIngredients(i),success:"dialog.recipe_added_to_shopping_list",errorKey:"error.error_loading",signal:Ya,signalOnFailure:!0})}}get _shoppingListId(){return this._shoppingLists.selectedId}get _shoppingEntityId(){return this._shoppingLists.selected?.entity_id??""}onOpen(){this._step=1,this._quantity=1,this._ingredients=null,this._deselected=new Set,this._ingredientsError=null,this._shoppingLists.load(this.hass,this.configEntryId,this.defaultShoppingListId)}async _resolveIngredients(){if(this.recipe?.ingredients?.length)return this.recipe.ingredients;const e=this.recipe?.slug??this.recipe?.recipe_id;if(!e)return[];const t=await Je(this.hass,e,this.configEntryId??void 0);return t?.ingredients??[]}async _handleNext(){if(!this._loadingIngredients&&(this._step=2,this._ingredientsError=null,!this._ingredients)){this._loadingIngredients=!0;try{this._ingredients=pn(await this._resolveIngredients())}catch(e){this._ingredientsError=this.localizeError(e)}finally{this._loadingIngredients=!1}}}get _language(){return this.hass?.locale?.language??"en"}_ingredientItems(){return(this._ingredients??[]).map((e,t)=>({index:t,ingredient:e,title:e.title,text:Za(e,this._quantity,!0,this._language).trim()}))}_selectableItems(){return this._ingredientItems().filter(e=>!!e.text)}_isSelected({index:e}){return!this._deselected.has(e)}_toggleIngredient(e){const t=new Set(this._deselected);t.delete(e)||t.add(e),this._deselected=t}_toggleAll(){const e=this._selectableItems();this._deselected=e.every(e=>this._isSelected(e))?new Set(e.map(e=>e.index)):new Set}get _canSelectIngredients(){return!!this._shoppingEntityId}get _canAddWholeRecipe(){return xs(this.hass,"add_whole_recipe")}_addWholeRecipe(e){return Ye(this.hass,{configEntryId:this.configEntryId??void 0,shoppingListId:this._shoppingListId,recipeId:e,quantity:this._quantity})}async _addIngredients(e){const t=this._shoppingEntityId,i={scale:this._quantity,language:this._language};for(const{ingredient:a,index:s}of e)await _n(this.hass,t,a,i),this._deselected=new Set(this._deselected).add(s)}get _hasSomethingToAdd(){const e=this._selectableItems();return e.length?e.some(e=>this._isSelected(e)):this._canAddWholeRecipe}render(){if(!this.open||!this.recipe)return H;const e=2===this._step||!this._canSelectIngredients,t=1===this._step?!(!this._shoppingListId||this._shoppingLists.loading||this._loadingIngredients||e&&(!this.recipe.recipe_id||this._submitting)):!!this.recipe.recipe_id&&!this._submitting&&!this._loadingIngredients&&!this._ingredientsError&&this._hasSomethingToAdd;return U`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.recipe.name}</span>
        <span slot="headerSubtitle">${this.localize("dialog.add_to_shopping_list")}</span>

        <div class="dialog-body">${1===this._step?this._renderStep1():this._renderStep2()}</div>

        <ha-dialog-footer slot="footer">
          ${2===this._step?U`
                <ha-button
                  slot="secondaryAction"
                  size="s"
                  variant="danger"
                  appearance="accent"
                  @click=${()=>{this._step=1}}
                >
                  ${this.localize("dialog.back")}
                </ha-button>
              `:H}
          <ha-button
            slot="primaryAction"
            size="s"
            variant="brand"
            appearance="accent"
            @click=${e?this._handleAdd:()=>{this._handleNext()}}
            ?disabled=${!t}
          >
            ${e?this._submitting?"...":this.localize("dialog.add"):this.localize("dialog.next")}
          </ha-button>
        </ha-dialog-footer>
      </ha-dialog>
    `}_renderStep1(){const e=this.renderShoppingListSelector(this._shoppingLists);return this._shoppingLists.lists.length?U`
      ${e}

      <ha-selector
        .hass=${this.hass}
        .selector=${{number:{min:.25,max:10,step:.25,mode:"slider"}}}
        .value=${this._quantity}
        .label=${this.localize("dialog.shopping_list_quantity")}
        .required=${!1}
        @value-changed=${e=>{this._quantity=e.detail.value}}
      ></ha-selector>
    `:e}_renderStep2(){if(this._loadingIngredients)return this.renderLoadingIndicator();if(this._ingredientsError)return U`<ha-alert alert-type="error">${this._ingredientsError}</ha-alert>`;const e=this._ingredientItems(),t=e.filter(e=>!!e.text);if(!t.length)return U`<ha-alert alert-type="info">${this.localize("dialog.no_ingredients")}</ha-alert>`;const i=t.every(e=>this._isSelected(e));return U`
      <div class="ingredient-list-header">
        <span class="ingredient-list-title">${this.localize("dialog.ingredients")}</span>
        <ha-checkbox .checked=${i} @change=${this._toggleAll}>${this.localize("dialog.select_all")}</ha-checkbox>
      </div>
      <div class="ingredient-list">
        ${e.map(e=>U`${cn(e.title)}${e.text?dn(e.text,this._isSelected(e),()=>this._toggleIngredient(e.index)):H}`)}
      </div>
    `}};zn([ce({attribute:!1})],xn.prototype,"recipe",2),zn([ce()],xn.prototype,"defaultShoppingListId",2),zn([pe()],xn.prototype,"_step",2),zn([pe()],xn.prototype,"_quantity",2),zn([pe()],xn.prototype,"_loadingIngredients",2),zn([pe()],xn.prototype,"_ingredients",2),zn([pe()],xn.prototype,"_deselected",2),zn([pe()],xn.prototype,"_ingredientsError",2),xn=zn([Us("mealie-shopping-list-dialog")],xn);class An{constructor(){this._sentinel=null,this._requesting=!1,this._wanted=!1}static get isSupported(){return"undefined"!=typeof navigator&&"wakeLock"in navigator}async acquire(){if(this._wanted=!0,!this._sentinel&&!this._requesting&&An.isSupported&&"visible"===document.visibilityState){this._requesting=!0;try{const e=await navigator.wakeLock.request("screen");if(!this._wanted)return void await e.release();this._sentinel=e,e.addEventListener("release",()=>{this._sentinel===e&&(this._sentinel=null)})}catch{this._sentinel=null}finally{this._requesting=!1}}}resume(){this._wanted&&this.acquire()}release(){this._wanted=!1;const e=this._sentinel;this._sentinel=null,e?.release().catch(()=>{})}}var Sn=Object.defineProperty,Mn=Object.getOwnPropertyDescriptor,In=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Mn(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&Sn(t,i,r),r};const Rn={hours:0,minutes:5,seconds:0};function Tn(e){return 3600*(e.hours??0)+60*(e.minutes??0)+(e.seconds??0)}function En(e){const t=e.composedPath()[0];return t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLElement&&t.isContentEditable}let Cn=class extends(Rs(ne)){constructor(){super(...arguments),this.recipe=null,this.scale=1,this.timerStore=null,this.checkedIngredients=new Set,this._stepIndex=0,this._customDuration=Rn,this._showCustomTimer=!1,this._showAllIngredients=!1,this._swipeStart=null,this._wakeLock=new An,this._onVisibilityChange=()=>{"visible"===document.visibilityState&&this._wakeLock.resume()},this._onKeyDown=e=>{if(!En(e)){if("ArrowRight"===e.key)this._goTo(this._stepIndex+1);else{if("ArrowLeft"!==e.key)return;this._goTo(this._stepIndex-1)}e.preventDefault()}},this._onPointerDown=e=>{e.isPrimary&&"mouse"!==e.pointerType&&!En(e)&&(this._swipeStart={pointerId:e.pointerId,x:e.clientX,y:e.clientY})},this._onPointerUp=e=>{const t=this._swipeStart;if(this._swipeStart=null,t?.pointerId!==e.pointerId)return;const i=function(e,t){const i=t.clientX-e.x,a=t.clientY-e.y;return Math.abs(i)<50||Math.abs(i)<=Math.abs(a)?0:i<0?1:-1}(t,e);i&&this._goTo(this._stepIndex+i)},this._onPointerCancel=()=>{this._swipeStart=null}}get _steps(){return this.recipe?.instructions??[]}get _ingredients(){return this.recipe?.ingredients??[]}get _lang(){return this.hass?.locale?.language??"en"}connectedCallback(){super.connectedCallback(),this.addEventListener("keydown",this._onKeyDown),document.addEventListener("visibilitychange",this._onVisibilityChange),this._wakeLock.acquire()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this._onKeyDown),document.removeEventListener("visibilitychange",this._onVisibilityChange),this._wakeLock.release()}willUpdate(e){super.willUpdate(e),e.has("recipe")&&(this._stepIndex=0,this._showAllIngredients=!1)}_goTo(e){this._stepIndex=Math.min(Math.max(0,e),Math.max(0,this._steps.length-1))}_startTimer(e,t){this.timerStore?.start(e,t,{step:this._stepIndex+1,recipe:this.recipe?.name})}_startCustomTimer(){const e=Tn(this._customDuration);this._startTimer(e,fr(e)),this._showCustomTimer=!1}_toggleIngredient(e){ls(this,"ingredient-toggled",{index:e})}_stepIngredientIndexes(e){const t=new Set(e.ingredient_references??[]);return t.size?this._ingredients.flatMap((e,i)=>e.reference_id&&t.has(e.reference_id)?[i]:[]):[]}_renderIngredient(e){return dn(Za(this._ingredients[e],this.scale,!0,this._lang),this.checkedIngredients.has(e),()=>this._toggleIngredient(e))}_renderProgress(e,t){return U`
      <div class="cook-progress">
        <span class="cook-step-counter">${this.localize("dialog.step")} ${e+1} / ${t}</span>
        <div class="cook-progress-track">
          <div class="cook-progress-fill" style=${ye({width:(e+1)/t*100+"%"})}></div>
        </div>
      </div>
    `}_renderStepIngredients(e){const t=this._stepIngredientIndexes(e);return t.length?U`
      <div class="cook-ingredients">
        <span class="cook-section-label">${this.localize("dialog.step_ingredients")}</span>
        <div class="ingredient-list">${t.map(e=>this._renderIngredient(e))}</div>
      </div>
    `:H}_renderAllIngredients(){return this._ingredients.length?U`
      <div class="cook-ingredients">
        <ha-button
          size="s"
          appearance="plain"
          aria-expanded=${this._showAllIngredients?"true":"false"}
          @click=${()=>{this._showAllIngredients=!this._showAllIngredients}}
        >
          <ha-icon slot="start" icon=${this._showAllIngredients?"mdi:chevron-up":"mdi:food-apple"}></ha-icon>
          ${this.localize("dialog.all_ingredients")} (${this.checkedIngredients.size} / ${this._ingredients.length})
        </ha-button>
        ${this._showAllIngredients?U`<div class="ingredient-list">
              ${this._ingredients.map((e,t)=>U`${cn(e.title)}${this._renderIngredient(t)}`)}
            </div>`:H}
      </div>
    `:H}_renderTimerSuggestion(e){return U`
      <ha-button
        size="s"
        appearance="outlined"
        .title=${this.localize("dialog.start_timer")}
        @click=${()=>this._startTimer(e.seconds,e.label)}
      >
        <ha-icon slot="start" icon="mdi:timer-play-outline"></ha-icon>
        ${e.label}
      </ha-button>
    `}_renderTimerControls(e){if(!this.timerStore)return H;const t=function(e,t){const i=ur(e.text,t),a=e.duration_seconds??0;return i.some(e=>e.seconds===a)?i:[{seconds:a,label:mr(a,t)},...i].filter(gr)}(e,this._lang);return U`
      <div class="cook-timer-controls">
        ${t.map(e=>this._renderTimerSuggestion(e))}
        <ha-button
          size="s"
          appearance="plain"
          @click=${()=>{this._showCustomTimer=!this._showCustomTimer}}
        >
          <ha-icon slot="start" icon="mdi:timer-plus-outline"></ha-icon>
          ${this.localize("dialog.add_timer")}
        </ha-button>
      </div>
      ${this._showCustomTimer?this._renderCustomTimer():H}
    `}_renderCustomTimer(){return U`
      <div class="cook-custom-timer">
        <ha-selector
          .hass=${this.hass}
          .selector=${{duration:{enable_second:!0}}}
          .value=${this._customDuration}
          .required=${!1}
          @value-changed=${e=>{this._customDuration=e.detail.value??Rn}}
        ></ha-selector>
        <ha-button
          size="s"
          variant="brand"
          appearance="accent"
          ?disabled=${Tn(this._customDuration)<=0}
          @click=${()=>this._startCustomTimer()}
        >
          ${this.localize("dialog.start_timer")}
        </ha-button>
      </div>
    `}_renderNavigation(e,t){return U`
      <div class="cook-nav">
        <ha-button appearance="plain" ?disabled=${e<=0} @click=${()=>this._goTo(e-1)}>
          <ha-icon slot="start" icon="mdi:chevron-left"></ha-icon>
          ${this.localize("dialog.previous_step")}
        </ha-button>
        <ha-button variant="brand" appearance="accent" ?disabled=${e>=t-1} @click=${()=>this._goTo(e+1)}>
          ${this.localize("dialog.next_step")}
          <ha-icon slot="end" icon="mdi:chevron-right"></ha-icon>
        </ha-button>
      </div>
    `}render(){const e=this._steps;if(!e.length)return H;const t=Math.min(this._stepIndex,e.length-1),i=e[t];return U`
      <div class="cook-mode" tabindex="0" @pointerdown=${this._onPointerDown} @pointerup=${this._onPointerUp} @pointercancel=${this._onPointerCancel}>
        ${this._renderProgress(t,e.length)} ${i.title?U`<h3 class="cook-step-title">${i.title}</h3>`:H}
        <p class="cook-step-text">${i.text??""}</p>
        ${vn(i.recipe_notes)} ${this._renderStepIngredients(i)} ${this._renderTimerControls(i)}
        <mealie-cook-timers .hass=${this.hass} .store=${this.timerStore}></mealie-cook-timers>
        ${this._renderAllIngredients()} ${this._renderNavigation(t,e.length)}
      </div>
    `}};Cn.styles=os,In([ce({attribute:!1})],Cn.prototype,"hass",2),In([ce({attribute:!1})],Cn.prototype,"recipe",2),In([ce({type:Number})],Cn.prototype,"scale",2),In([ce({attribute:!1})],Cn.prototype,"timerStore",2),In([ce({attribute:!1})],Cn.prototype,"checkedIngredients",2),In([pe()],Cn.prototype,"_stepIndex",2),In([pe()],Cn.prototype,"_customDuration",2),In([pe()],Cn.prototype,"_showCustomTimer",2),In([pe()],Cn.prototype,"_showAllIngredients",2),Cn=In([Us("mealie-cook-mode")],Cn);var jn=Object.defineProperty,Dn=Object.getOwnPropertyDescriptor,Ln=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Dn(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&jn(t,i,r),r};const Pn=new Set(["rating","favorite","categories","tags","source"]);function On(e){const t=[];for(const{element:i,content:a}of e){const e=Pn.has(i),s=t[t.length-1];e&&s?.inline?s.contents.push(a):t.push({inline:e,contents:[a]})}return t.map(({inline:e,contents:t})=>e?U`<div class="recipe-inline">${t}</div>`:U`${t}`)}let Nn=class extends(er(wn)){constructor(){super(...arguments),this.config={},this.recipe=null,this.isFavorite=null,this.defaultShoppingListId=null,this.timerStore=null,this._detail=null,this._servings=0,this._shoppingDialogOpen=!1,this._webviewCard=null,this._cooking=!1,this._checkedIngredients=new Set,this._shoppingSelection=new Set,this._openedSections=new Set,this._shoppingLists=new ln(this),this._baseServings=0,this._loadToken=0,this._unsubscribers=[],this._onIngredientToggled=e=>{e.stopPropagation(),this._toggleIngredient(e.detail.index)}}get _details(){return Pr(this.config)}get _slug(){return this._detail?.slug??this.recipe?.slug}get _webUrl(){return this.recipeWebUrl(this.recipe)}get _isWebview(){return"webview"===this.config.recipe_view&&!!this._webUrl&&!!window.loadCardHelpers}get _scale(){return this._baseServings>0?this._servings/this._baseServings:1}get _lang(){return this.hass?.locale?.language??"en"}get _shoppingTargets(){return this._shoppingLists.lists.filter(e=>!!e.entity_id)}get _shoppingTarget(){const e=this._shoppingLists.selected;return e?.entity_id?e:this._shoppingTargets[0]}get _canCook(){return!this._isWebview&&!!this._detail?.instructions?.length}connectedCallback(){super.connectedCallback(),this._unsubscribers=[ns(Xa,({slug:e,rating:t})=>{this._detail?.slug===e&&(this._detail={...this._detail,rating:t})}),ns(es,({slug:e,favorite:t})=>{this._favorites.get(e)!==t&&(this._favorites=new Map(this._favorites).set(e,t))})]}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribers.forEach(e=>e()),this._unsubscribers=[]}onOpen(){this._openedSections=new Set,this._shoppingDialogOpen=!1,this._cooking=!1,this.hass&&this._shoppingLists.load(this.hass,this.configEntryId,this.defaultShoppingListId)}updated(e){super.updated(e),e.has("hass")&&this._webviewCard&&(this._webviewCard.hass=this.hass),this.open&&this.recipe&&(e.has("recipe")&&(this._detail=null,this._webviewCard=null,this._cooking=!1,this._checkedIngredients=new Set,this._shoppingSelection=new Set),(e.has("open")||e.has("recipe"))&&(this._isWebview?this._webviewCard||this._loadWebview():this._detail||this.loadData()))}async _loadWebview(){const e=this._webUrl,t=window.loadCardHelpers;if(!e||!t)return;const i=this._loadToken+=1;this._loading=!0,this.error=null;try{const a=await t(),s=await a.createCardElement({type:"iframe",url:e,aspect_ratio:"125%"});if(i!==this._loadToken)return;s.hass=this.hass,this._webviewCard=s}catch(e){if(i!==this._loadToken)return;this.handleError(e)}finally{i===this._loadToken&&(this._loading=!1)}}async loadData(){if(!this.open||!this.recipe||!this.hass)return;const e=this.recipe.slug??this.recipe.recipe_id;if(!e)return;const t=this._loadToken+=1;this._loading=!0,this.error=null;try{const i=await Je(this.hass,e,this.configEntryId??void 0);if(t!==this._loadToken)return;this._detail=i,this._baseServings=i?.recipe_servings??0,this._servings=this._baseServings;const a=this._slug;a&&(this._favorites=new Map(this._favorites).set(a,this.isFavorite??this._favorites.get(a)??!1)),this._initialized=!0}catch(e){if(t!==this._loadToken)return;this.handleError(e)}finally{t===this._loadToken&&(this._loading=!1)}}_renderServingsControl(){return this._baseServings<=0?H:U`
      <div class="dialog-servings-control">
        <ha-icon-button
          class="dialog-servings-btn"
          .label=${this.localize("dialog.decrease_servings")}
          .disabled=${this._servings<=1}
          @click=${()=>{this._servings=Math.max(1,this._servings-1)}}
        >
          <ha-icon icon="mdi:minus"></ha-icon>
        </ha-icon-button>
        <span class="dialog-servings-value">${this._servings} ${this.localize("dialog.servings")}</span>
        <ha-icon-button
          class="dialog-servings-btn"
          .label=${this.localize("dialog.increase_servings")}
          @click=${()=>{this._servings=this._servings+1}}
        >
          <ha-icon icon="mdi:plus"></ha-icon>
        </ha-icon-button>
      </div>
    `}_toggleIngredient(e){const t=new Set(this._checkedIngredients);t.delete(e)||t.add(e),this._checkedIngredients=t}_ingredientText(e){return Za(e,this._scale,!0,this._lang)}_toggleShoppingIngredient(e){const t=new Set(this._shoppingSelection);t.delete(e)||t.add(e),this._shoppingSelection=t}async _addIngredients(e,t){for(const[i,a]of t)await _n(this.hass,e,a,{scale:this._scale,language:this._lang}),this._unselectShoppingIngredient(i)}_unselectShoppingIngredient(e){const t=new Set(this._shoppingSelection);t.delete(e),this._shoppingSelection=t}_countLabel(e,t,i){return 1===i?this.localize(e):this.localize(t,"{count}",String(i))}_addSelectedIngredients(e){const t=this._shoppingTarget?.entity_id,i=[...(e.ingredients??[]).entries()].filter(([e])=>this._shoppingSelection.has(e));t&&i.length&&this.submit({run:()=>this._addIngredients(t,i),success:()=>this._countLabel("dialog.ingredient_added_to_shopping_list","dialog.ingredients_added_to_shopping_list",i.length),errorKey:"error.error_updating_shopping_list",signal:Ya,signalOnFailure:!0,closeOnSuccess:!1})}_renderShoppingListChoice(){const e=this._shoppingTargets;return e.some(e=>e.id===this.defaultShoppingListId)||e.length<2?H:U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{select:{mode:"dropdown",options:e.map(e=>({value:e.id,label:e.name}))}}}
        .value=${this._shoppingTarget?.id??""}
        .label=${this.localize("dialog.select_shopping_list")}
        .required=${!1}
        @value-changed=${e=>this._shoppingLists.select(e.detail.value)}
      ></ha-selector>
    `}_renderShoppingBar(e){const t=this._shoppingSelection.size;return t?U`
      <div class="ingredient-shopping-bar">
        ${this._renderShoppingListChoice()}
        <ha-button size="s" variant="brand" appearance="accent" ?disabled=${this._submitting} @click=${()=>this._addSelectedIngredients(e)}>
          <ha-icon slot="start" icon="mdi:cart-plus"></ha-icon>
          ${this._countLabel("dialog.add_ingredient_to_shopping_list","dialog.add_ingredients_to_shopping_list",t)}
        </ha-button>
      </div>
    `:H}_renderPlainIngredients(e){return U`<ul>
      ${e.map(e=>U`${cn(e.title)}
            <li>${this._ingredientText(e)}</li>`)}
    </ul>`}_renderIngredients(e){const t=e.ingredients??[];return this._shoppingTargets.length?U`
      <div class="ingredient-list dialog-ingredient-list">
        ${t.map((e,t)=>U`${cn(e.title)}${dn(this._ingredientText(e),this._shoppingSelection.has(t),()=>this._toggleShoppingIngredient(t))}`)}
      </div>
      ${this._renderShoppingBar(e)}
    `:this._renderPlainIngredients(t)}_renderSourceLink(e){const t=e.original_url;return t&&rt(t)?U`
      <a class="recipe-source-link" href=${t} target="_blank" rel="noopener noreferrer">
        <ha-icon icon="mdi:link-variant"></ha-icon>${this.localize("dialog.recipe_source")}
      </a>
    `:H}_renderCookToggle(){return this._canCook?U`
      <ha-icon-button
        slot="headerActionItems"
        .label=${this.localize(this._cooking?"dialog.exit_cooking":"dialog.start_cooking")}
        @click=${()=>{this._cooking=!this._cooking}}
      >
        <ha-icon icon=${this._cooking?"mdi:close-circle-outline":"mdi:chef-hat"}></ha-icon>
      </ha-icon-button>
    `:H}_renderCookMode(){return U`
      <div class="dialog-body">
        ${this._renderServingsControl()}
        <mealie-cook-mode
          .hass=${this.hass}
          .recipe=${this._detail}
          .scale=${this._scale}
          .timerStore=${this.timerStore}
          .checkedIngredients=${this._checkedIngredients}
          @ingredient-toggled=${this._onIngredientToggled}
        ></mealie-cook-mode>
      </div>
    `}_renderBody(){return this._isWebview?this._renderWebview():this._detail?this._cooking?this._renderCookMode():this._renderDetail():H}_renderInstruction({title:e,text:t,recipe_notes:i},a,s){return U`
      <li class="recipe-step">
        <span class="recipe-step-number" aria-hidden="true">${a+1}</span>
        <div class="recipe-step-body">
          ${e?U`<strong class="recipe-step-title">${e}</strong>`:H}
          <p class="recipe-step-text">${t??""}</p>
          ${s?vn(i):H}
        </div>
      </li>
    `}_renderTimeChips(e){const t=this.buildTimeRows(e);return t.length?U`
      <div class="recipe-time-chips" role="list" aria-label=${this.localize("dialog.times")}>
        ${t.map(e=>U`
            <div class="recipe-time-chip" role="listitem">
              <ha-icon icon=${e.icon}></ha-icon>
              <span class="recipe-time-chip-label">${e.label}</span>
              <span class="recipe-time-chip-value">${e.value}</span>
            </div>
          `)}
      </div>
    `:H}_renderServings(e){if(this._baseServings>0)return this._renderServingsControl();const t=this.renderServings(e,!0);return t===H?H:U`<span class="recipe-yield">${t}</span>`}_toggleSection(e){const t=new Set(this._openedSections);t.delete(e)||t.add(e),this._openedSections=t}_renderSection(e,t,i,a,s=H){const r=Ur(this.config.recipe_layout).has(e);return this.renderDetailsSection(t,i,a,{headerActions:s,sectionClass:`recipe-${e}-section`,collapsible:r,open:!r||this._openedSections.has(e),onToggle:()=>this._toggleSection(e)})}_renderIngredientsSection(e,t){return t.show_ingredients&&e.ingredients?.length?this._renderSection("ingredients","mdi:food-apple",this.localize("dialog.ingredients"),this._renderIngredients(e),t.show_servings?this._renderServings(e):H):H}_renderInstructionsSection(e,t){return t.show_instructions&&e.instructions?.length?this._renderSection("instructions","mdi:chef-hat",this.localize("dialog.instructions"),U`<ol class="recipe-steps">
        ${e.instructions.map((e,i)=>this._renderInstruction(e,i,t.show_notes))}
      </ol>`):H}_renderNotesSection(e){const t=function(e){const t=new Set((e.instructions??[]).flatMap(e=>(e.recipe_notes??[]).map(e=>e.reference_id)));return(e.notes??[]).filter(e=>fn(e)&&!(e.reference_id&&t.has(e.reference_id)))}(e);return t.length?this._renderSection("notes","mdi:note-text-outline",this.localize("dialog.notes"),U`<div class="recipe-notes">${vn(t)}</div>`):H}_renderNutritionSection(e){const t=(i=e.nutrition,a=this._lang,hn.flatMap(({key:e,labelKey:t,unit:s})=>{const r=String(i?.[e]??"").trim();return r?[{labelKey:t,value:mn(r,s,a)}]:[]}));var i,a;return t.length?this._renderSection("nutrition","mdi:nutrition",this.localize("dialog.nutrition"),U`<dl class="recipe-nutrition">
        ${t.map(({labelKey:e,value:t})=>U`
            <div class="recipe-nutrient">
              <dt>${this.localize(e)}</dt>
              <dd>${t}</dd>
            </div>
          `)}
      </dl>`):H}_renderElement(e,t,i){switch(e){case"rating":return this._renderInteractiveRating(t,i.show_rating,this.configEntryId);case"favorite":return this.renderFavoriteButton(t,i.show_favorite&&null!==this.isFavorite,this.configEntryId);case"description":return this.renderRecipeDescription(t.description??"",i.show_description);case"categories":return this.renderRecipeTags(t,{show_categories:i.show_categories,show_tags:!1});case"tags":return this.renderRecipeTags(t,{show_categories:!1,show_tags:i.show_tags});case"source":return i.show_source?this._renderSourceLink(t):H;case"times":return i.show_times?this._renderTimeChips(t):H;case"ingredients":return this._renderIngredientsSection(t,i);case"instructions":return this._renderInstructionsSection(t,i);case"notes":return i.show_notes?this._renderNotesSection(t):H;case"nutrition":return i.show_nutrition?this._renderNutritionSection(t):H}}_renderZones(e,t){const i=Vr(this.config.recipe_layout),a=a=>{const s=i[a].flatMap(i=>{const a=this._renderElement(i,e,t);return a===H?[]:[{element:i,content:a}]});return{elements:s.map(({element:e})=>e),content:s.length?U`<div class="recipe-zone zone-${a}">${On(s)}</div>`:H}};return Object.fromEntries(Le.map(e=>[e,a(e)]))}_renderHero(e,t,i,a){const s=this.renderRecipeImage(e,t.show_image,Ys),r=s!==H||i.content!==H;return r||a.content!==H?U`
      <header class="recipe-hero image-${n=this.config.recipe_layout,Ne.find(e=>e===n?.image_position)??"left"}">
        ${r?U`<div class="recipe-hero-media">${s} ${i.content}</div>`:H} ${a.content}
      </header>
    `:H;var n}_renderColumns(e,t){if(e.content===H&&t.content===H)return H;const i=[e,t].filter(({content:e})=>e!==H);return U`
      <div class="recipe-detail-columns ${i.length>1?"two-columns":""}">
        ${i.map(({elements:e,content:t})=>U`
            <div
              class=${on({"recipe-column":!0,"main-column":e.includes("instructions"),"sticky-column":1===e.length&&"ingredients"===e[0]})}
            >
              ${t}
            </div>
          `)}
      </div>
    `}_renderDetail(){const e=this._detail,t=this._details,i=this._renderZones(e,t);return U`
      <div class="dialog-body recipe-detail" style=${ye(function(e){const t={},i=Fr[e?.image_size??""];i&&(t["--mealie-dialog-image-height"]=i.maxHeight,t["--recipe-media-max-width"]=i.maxWidth);const a=Number(e?.max_width);return a>0&&(t["--mealie-dialog-content-max-width"]=`${Math.min(3e3,Math.max(400,a))}px`),t}(this.config.recipe_layout))}>
        ${this._renderHero(e,t,i.below_image,i.beside_image)} ${i.top.content}
        ${this._renderColumns(i.left,i.right)} ${i.bottom.content}
      </div>
    `}_renderWebview(){return this._webviewCard?U`<div class="recipe-webview">${this._webviewCard}</div>`:H}_renderOpenInMealieButton(){const e=this._webUrl;return e&&"webview"===this.config.recipe_view?U`
      <ha-icon-button slot="headerActionItems" .label=${this.localize("dialog.open_in_mealie")} @click=${()=>ct(e)}>
        <ha-icon icon="mdi:open-in-new"></ha-icon>
      </ha-icon-button>
    `:H}render(){return this.open&&this.recipe?U`
      <ha-dialog .open=${!0} width="full" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.recipe.name}</span>
        ${this._renderCookToggle()} ${this._renderOpenInMealieButton()}
        ${this._slug&&this.supports("shopping_list")?U`
              <ha-icon-button
                slot="headerActionItems"
                .label=${this.localize("dialog.add_to_shopping_list")}
                @click=${()=>{this._shoppingDialogOpen=!0}}
              >
                <ha-icon icon="mdi:cart-plus"></ha-icon>
              </ha-icon-button>
            `:H}
        ${this._loading?this.renderLoadingIndicator():H} ${this.error?U`<ha-alert alert-type="error">${this.error}</ha-alert>`:H}
        ${this._renderBody()}
      </ha-dialog>

      <mealie-shopping-list-dialog
        .hass=${this.hass}
        .recipe=${this._detail??this.recipe}
        .configEntryId=${this.configEntryId}
        .defaultShoppingListId=${this.defaultShoppingListId}
        ?open=${this._shoppingDialogOpen}
        @dialog-closed=${()=>{this._shoppingDialogOpen=!1}}
      ></mealie-shopping-list-dialog>
    `:H}};Ln([ce({attribute:!1})],Nn.prototype,"config",2),Ln([ce({attribute:!1})],Nn.prototype,"recipe",2),Ln([ce({attribute:!1})],Nn.prototype,"isFavorite",2),Ln([ce()],Nn.prototype,"defaultShoppingListId",2),Ln([ce({attribute:!1})],Nn.prototype,"timerStore",2),Ln([pe()],Nn.prototype,"_detail",2),Ln([pe()],Nn.prototype,"_servings",2),Ln([pe()],Nn.prototype,"_shoppingDialogOpen",2),Ln([pe()],Nn.prototype,"_webviewCard",2),Ln([pe()],Nn.prototype,"_cooking",2),Ln([pe()],Nn.prototype,"_checkedIngredients",2),Ln([pe()],Nn.prototype,"_shoppingSelection",2),Ln([pe()],Nn.prototype,"_openedSections",2),Nn=Ln([Us("mealie-recipe-dialog")],Nn);var Fn=Object.defineProperty,Vn=Object.getOwnPropertyDescriptor,Un=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Vn(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&Fn(t,i,r),r};let Bn=class extends wn{constructor(){super(...arguments),this.date=null,this._date="",this._entryType="dinner",this._title="",this._text="",this._handleAdd=()=>{this._date&&this._entryType&&this._title.trim()&&this.hass&&this.submit({run:()=>Qe(this.hass,{date:this._date,entryType:this._entryType,noteTitle:this._title.trim(),noteText:this._text.trim()||void 0,configEntryId:this.configEntryId??void 0}),success:"dialog.note_added_success",errorKey:"error.error_adding_recipe",signal:Ja})}}onOpen(){this._date=this.date??wa(new Date),this._entryType="dinner",this._title="",this._text=""}render(){return this.open?U`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.localize("dialog.add_note_to_mealplan")}</span>

        <div class="dialog-body">
          ${this.renderDateSelector(this._date,e=>this._date=e)} ${this.renderEntryTypeSelector(this._entryType,e=>this._entryType=e)}
          ${this.renderTextSelector(this._title,"dialog.note_title",e=>this._title=e)}
          ${this.renderTextSelector(this._text,"dialog.note_text",e=>this._text=e,!0)}
        </div>

        ${this.renderPrimaryFooter("dialog.add",this._handleAdd,!this._date||!this._entryType||!this._title.trim()||this._submitting)}
      </ha-dialog>
    `:H}};Un([ce()],Bn.prototype,"date",2),Un([pe()],Bn.prototype,"_date",2),Un([pe()],Bn.prototype,"_entryType",2),Un([pe()],Bn.prototype,"_title",2),Un([pe()],Bn.prototype,"_text",2),Bn=Un([Us("mealie-mealplan-note-dialog")],Bn);var Hn=Object.defineProperty,Kn=Object.getOwnPropertyDescriptor,qn=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Kn(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&Hn(t,i,r),r};let Wn=class extends wn{constructor(){super(...arguments),this.targetDate="",this._date="",this._entryType="dinner",this._handleAdd=()=>{this._date&&this._entryType&&this.hass&&this.submit({run:()=>{return e=this.hass,t={date:this._date,entryType:this._entryType,configEntryId:this.configEntryId??void 0},Ue("error.error_adding_recipe",()=>Ke(e,"set_random_mealplan",{date:t.date,entry_type:t.entryType},t.configEntryId));var e,t},success:"dialog.recipe_added_success",errorKey:"error.error_adding_recipe",signal:Ja})}}onOpen(){this._date=this.targetDate||wa(new Date),this._entryType="dinner"}render(){return this.open?U`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.localize("cards.random_mealplan")}</span>

        <div class="dialog-body">
          ${this.renderDateSelector(this._date,e=>this._date=e)} ${this.renderEntryTypeSelector(this._entryType,e=>this._entryType=e)}
        </div>

        ${this.renderPrimaryFooter("dialog.add",this._handleAdd,!this._date||!this._entryType||this._submitting)}
      </ha-dialog>
    `:H}};qn([ce()],Wn.prototype,"targetDate",2),qn([pe()],Wn.prototype,"_date",2),qn([pe()],Wn.prototype,"_entryType",2),Wn=qn([Us("mealie-mealplan-random-dialog")],Wn);const Gn=(e,t,i)=>{const a=new Map;for(let s=t;s<=i;s++)a.set(e[s],s);return a},Zn=ue(class extends me{constructor(e){if(super(e),e.type!==he)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let a;void 0===i?i=t:void 0!==t&&(a=t);const s=[],r=[];let n=0;for(const t of e)s[n]=a?a(t,n):n,r[n]=i(t,n),n++;return{values:r,keys:s}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,a]){const s=(e=>e._$AH)(e),{values:r,keys:n}=this.dt(t,i,a);if(!Array.isArray(s))return this.ut=n,r;const o=this.ut??=[],l=[];let d,c,p=0,_=s.length-1,h=0,g=r.length-1;for(;p<=_&&h<=g;)if(null===s[p])p++;else if(null===s[_])_--;else if(o[p]===n[h])l[h]=hs(s[p],r[h]),p++,h++;else if(o[_]===n[g])l[g]=hs(s[_],r[g]),_--,g--;else if(o[p]===n[g])l[g]=hs(s[p],r[g]),_s(e,l[g+1],s[p]),p++,g--;else if(o[_]===n[h])l[h]=hs(s[_],r[h]),_s(e,s[p],s[_]),_--,h++;else if(void 0===d&&(d=Gn(n,h,g),c=Gn(o,p,_)),d.has(o[p]))if(d.has(o[_])){const t=c.get(n[h]),i=void 0!==t?s[t]:null;if(null===i){const t=_s(e,s[p]);hs(t,r[h]),l[h]=t}else l[h]=hs(i,r[h]),_s(e,s[p],i),s[t]=null;h++}else ms(s[_]),_--;else ms(s[p]),p++;for(;h<=g;){const t=_s(e,l[g+1]);hs(t,r[h]),l[h++]=t}for(;p<=_;){const e=s[p++];null!==e&&ms(e)}return this.ut=n,us(e,l),B}});var Jn=Object.defineProperty,Qn=Object.getOwnPropertyDescriptor,Yn=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Qn(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&Jn(t,i,r),r};const Xn="ha-input-search";let eo=class extends ne{constructor(){super(...arguments),this.value="",this.placeholder=""}connectedCallback(){super.connectedCallback(),customElements.get(Xn)||customElements.whenDefined(Xn).then(()=>this.requestUpdate())}_emit(e){this.value=e,this.dispatchEvent(new CustomEvent("search-changed",{detail:{value:e},bubbles:!1,composed:!1}))}_onInput(e){this._emit(e.target.value)}_clear(){this._emit("")}render(){return customElements.get(Xn)?this._renderInputSearch():this._renderTextfield()}_renderInputSearch(){return U` <ha-input-search appearance="outlined" .value=${this.value} .placeholder=${this.placeholder} @input=${this._onInput}></ha-input-search> `}_renderTextfield(){return U`
      <ha-textfield icon .iconTrailing=${!!this.value} .value=${this.value} .placeholder=${this.placeholder} @input=${this._onInput}>
        <ha-icon slot="leadingIcon" icon="mdi:magnify"></ha-icon>
        ${this.value?U`
              <ha-icon-button slot="trailingIcon" .label=${this.placeholder} @click=${this._clear}>
                <ha-icon icon="mdi:close"></ha-icon>
              </ha-icon-button>
            `:H}
      </ha-textfield>
    `}};eo.styles=r`
    ha-input-search {
      display: block;
      width: 100%;
      --ha-input-search-height: 40px;
      --card-background-color: transparent;
    }

    ha-textfield {
      width: 100%;
      --input-fill-color: transparent;
    }
  `,Yn([ce()],eo.prototype,"value",2),Yn([ce()],eo.prototype,"placeholder",2),eo=Yn([Us("mealie-recipe-search")],eo);var to=Object.defineProperty,io=Object.getOwnPropertyDescriptor,ao=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?io(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&to(t,i,r),r};const so="mealie-card:add-recipe-view";let ro=class extends(Rs(ne)){constructor(){super(...arguments),this.configEntryId=null,this.imageBaseUrls=[],this.showImage=!1,this.value="",this._recipes=[],this._searching=!1,this._view=function(){try{return"grid"===localStorage.getItem(so)?"grid":"list"}catch{return"list"}}(),this._searchDebounce=null,this._searchRequest=0,this._toggleView=()=>{this._view="list"===this._view?"grid":"list",function(e){try{localStorage.setItem(so,e)}catch{return}}(this._view)}}firstUpdated(e){super.firstUpdated(e),this._search("")}disconnectedCallback(){super.disconnectedCallback(),this._cancelPendingSearch(),this._searchRequest+=1}_cancelPendingSearch(){this._searchDebounce&&(clearTimeout(this._searchDebounce),this._searchDebounce=null)}_onSearch(e){this._cancelPendingSearch(),this._searchDebounce=setTimeout(()=>{this._searchDebounce=null,this._search(e.trim())},300)}async _search(e){const t=++this._searchRequest;this._searching=!0;let i=[];try{i=await Ze(this.hass,{configEntryId:this.configEntryId??void 0,resultLimit:30,search:e||void 0})}catch(e){t===this._searchRequest&&ls(this,"hass-notification",{message:this.localizeError(e)})}t===this._searchRequest&&(this._searching=!1,this._recipes=function(e){return e.filter(e=>!!e.recipe_id)}(i),this.value&&!this._recipes.some(e=>e.recipe_id===this.value)&&this._select(""))}_select(e){this.value=e,this.dispatchEvent(new CustomEvent("value-changed",{detail:{value:e}}))}_renderViewToggle(){if(!this.showImage)return H;const e="list"===this._view;return U`
      <ha-icon-button .label=${this.localize(e?"dialog.view_as_grid":"dialog.view_as_list")} @click=${this._toggleView}>
        <ha-icon icon=${e?"mdi:view-grid-outline":"mdi:view-list-outline"}></ha-icon>
      </ha-icon-button>
    `}_renderRecipeSelector(){return U`
      <ha-selector
        .hass=${this.hass}
        .selector=${{select:{mode:"list",options:(e=this._recipes,e.map(e=>({value:e.recipe_id,label:e.name})))}}}
        .value=${this.value}
        .label=${this.localize("dialog.select_recipe")}
        .required=${!1}
        @value-changed=${e=>{e.stopPropagation(),this._select(e.detail.value)}}
      ></ha-selector>
    `;var e}_renderThumbnail(e){const t=Xs(this.hass,e,{urls:this.imageBaseUrls,variant:"tiny",containerClass:"recipe-thumb",imgClass:"recipe-thumb-img"});return t===H?U`<div class="recipe-thumb image-error"></div>`:t}_renderRecipeOption(e){const t=e.recipe_id===this.value;return U`
      <button
        type="button"
        role="radio"
        class="recipe-option ${t?"selected":""}"
        aria-checked=${t?"true":"false"}
        @click=${()=>this._select(e.recipe_id)}
      >
        ${this._renderThumbnail(e)}
        <span class="recipe-option-name">${e.name}</span>
      </button>
    `}_renderRecipeOptions(){return U`
      <div class="recipe-options-${this._view}" role="radiogroup" aria-label=${this.localize("dialog.select_recipe")}>
        ${Zn(this._recipes,e=>e.recipe_id,e=>this._renderRecipeOption(e))}
      </div>
    `}_renderResults(){return this._recipes.length?U`
      <div class="recipe-picker" aria-busy=${this._searching?"true":"false"}>
        ${this.showImage?this._renderRecipeOptions():this._renderRecipeSelector()}
      </div>
    `:this._searching?U`<div class="loading"><ha-spinner size="medium"></ha-spinner>${this.localize("editor.loading")}</div>`:U`<ha-alert alert-type="info">${this.localize("common.no_recipe")}</ha-alert>`}render(){return U`
      <div class="dialog-body">
        <div class="card-toolbar">
          <mealie-recipe-search
            .placeholder=${this.localize("common.search_placeholder")}
            @search-changed=${e=>this._onSearch(e.detail.value)}
          ></mealie-recipe-search>
          ${this._renderViewToggle()}
        </div>
        ${this._renderResults()}
      </div>
    `}};ro.styles=os,ao([ce({attribute:!1})],ro.prototype,"hass",2),ao([ce()],ro.prototype,"configEntryId",2),ao([ce({attribute:!1})],ro.prototype,"imageBaseUrls",2),ao([ce({type:Boolean})],ro.prototype,"showImage",2),ao([ce()],ro.prototype,"value",2),ao([pe()],ro.prototype,"_recipes",2),ao([pe()],ro.prototype,"_searching",2),ao([pe()],ro.prototype,"_view",2),ro=ao([Us("mealie-recipe-picker")],ro);var no=Object.defineProperty,oo=Object.getOwnPropertyDescriptor,lo=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?oo(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&no(t,i,r),r};let co=class extends wn{constructor(){super(...arguments),this.date=null,this.imageBaseUrls=[],this.showImage=!1,this._date="",this._entryType="dinner",this._recipeId="",this._handleAdd=()=>{const e=this._recipeId;e&&this._date&&this._entryType&&this.hass&&this.submit({run:()=>Qe(this.hass,{date:this._date,entryType:this._entryType,recipeId:e,configEntryId:this.configEntryId??void 0}),success:"dialog.recipe_added_success",errorKey:"error.error_adding_recipe",signal:Ja})}}onOpen(){this._date=this.date??wa(new Date),this._entryType="dinner",this._recipeId=""}render(){return this.open?U`
      <ha-dialog .open=${this.open} width="medium" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.localize("dialog.add_recipe_to_mealplan")}</span>

        <div class="dialog-body">
          <mealie-recipe-picker
            .hass=${this.hass}
            .configEntryId=${this.configEntryId}
            .imageBaseUrls=${this.imageBaseUrls}
            .showImage=${this.showImage}
            .value=${this._recipeId}
            @value-changed=${e=>{this._recipeId=e.detail.value}}
          ></mealie-recipe-picker>
          ${this.renderDateSelector(this._date,e=>this._date=e)}
          ${this.renderEntryTypeSelector(this._entryType,e=>this._entryType=e)}
        </div>

        ${this.renderPrimaryFooter("dialog.add",this._handleAdd,!this._recipeId||!this._date||!this._entryType||this._submitting)}
      </ha-dialog>
    `:H}};lo([ce()],co.prototype,"date",2),lo([ce({attribute:!1})],co.prototype,"imageBaseUrls",2),lo([ce({type:Boolean})],co.prototype,"showImage",2),lo([pe()],co.prototype,"_date",2),lo([pe()],co.prototype,"_entryType",2),lo([pe()],co.prototype,"_recipeId",2),co=lo([Us("mealie-mealplan-add-recipe-dialog")],co);var po=Object.defineProperty,_o=Object.getOwnPropertyDescriptor,ho=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?_o(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&po(t,i,r),r};let go=class extends wn{constructor(){super(...arguments),this.planRecipe=null,this.imageBaseUrls=[],this.showImage=!1,this._date="",this._entryType="dinner",this._title="",this._text="",this._replacingRecipe=!1,this._replacementRecipeId="",this._handleSave=()=>{if(!(this.planRecipe&&this._date&&this._entryType&&this.hass))return;const e={configEntryId:this.configEntryId??void 0,mealplanId:String(this.planRecipe.mealplan_id),date:this._date,entryType:this._entryType};if(this._isNote){const t=this._title.trim();if(!t)return;return void this._save({...e,noteTitle:t,noteText:this._text.trim()||void 0})}const t=this._recipeId;t&&this._save({...e,recipeId:t})}}get _isNote(){return!this.planRecipe?.recipe}onOpen(){this.planRecipe&&(this._date=this.planRecipe.mealplan_date,this._entryType=this.planRecipe.entry_type,this._title=this.planRecipe.title??"",this._text=this.planRecipe.description??"",this._replacingRecipe=!1,this._replacementRecipeId="")}get _recipeId(){return this._replacingRecipe&&this._replacementRecipeId||this.planRecipe?.recipe?.recipe_id||""}_save(e){this.submit({run:()=>function(e,t){return Ue("error.error_updating_mealplan",()=>Ke(e,"update_mealplan",{mealplan_id:t.mealplanId,...Ge(t)},t.configEntryId))}(this.hass,e),success:"dialog.mealplan_updated_success",errorKey:"error.error_updating_mealplan",signal:Ja})}_renderRecipeReplacement(){return this._replacingRecipe?U`
      <mealie-recipe-picker
        .hass=${this.hass}
        .configEntryId=${this.configEntryId}
        .imageBaseUrls=${this.imageBaseUrls}
        .showImage=${this.showImage}
        .value=${this._replacementRecipeId}
        @value-changed=${e=>{this._replacementRecipeId=e.detail.value}}
      ></mealie-recipe-picker>
    `:U`
        <ha-button
          appearance="plain"
          size="s"
          @click=${()=>{this._replacingRecipe=!0}}
        >
          <ha-icon slot="start" icon="mdi:swap-horizontal"></ha-icon>
          ${this.localize("dialog.replace_recipe")}
        </ha-button>
      `}render(){if(!this.open||!this.planRecipe)return H;const e=this._isNote?"":U`<span slot="headerTitle">${this.planRecipe.recipe?.name??""}</span>`;return U`
      <ha-dialog .open=${this.open} width=${this._replacingRecipe?"medium":"small"} .hass=${this.hass} @closed=${this._close}>
        ${e}
        <span slot="headerSubtitle">${this.localize("dialog.edit_mealplan")}</span>

        <div class="dialog-body">
          ${this.renderDateSelector(this._date,e=>this._date=e)} ${this.renderEntryTypeSelector(this._entryType,e=>this._entryType=e)}
          ${this._isNote?U`
                ${this.renderTextSelector(this._title,"dialog.note_title",e=>this._title=e)}
                ${this.renderTextSelector(this._text,"dialog.note_text",e=>this._text=e,!0)}
              `:this._renderRecipeReplacement()}
        </div>

        ${this.renderPrimaryFooter("dialog.save",this._handleSave,!this._date||!this._entryType||(this._isNote?!this._title.trim():!this._recipeId)||this._submitting)}
      </ha-dialog>
    `}};ho([ce({attribute:!1})],go.prototype,"planRecipe",2),ho([ce({attribute:!1})],go.prototype,"imageBaseUrls",2),ho([ce({type:Boolean})],go.prototype,"showImage",2),ho([pe()],go.prototype,"_date",2),ho([pe()],go.prototype,"_entryType",2),ho([pe()],go.prototype,"_title",2),ho([pe()],go.prototype,"_text",2),ho([pe()],go.prototype,"_replacingRecipe",2),ho([pe()],go.prototype,"_replacementRecipeId",2),go=ho([Us("mealie-mealplan-edit-dialog")],go);var uo=Object.defineProperty,mo=Object.getOwnPropertyDescriptor,fo=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?mo(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&uo(t,i,r),r};let vo=class extends wn{constructor(){super(...arguments),this.entry=null,this._handleDelete=()=>{this.entry&&this.hass&&this.submit({run:()=>{return e=this.hass,t=String(this.entry.id),i=this.configEntryId??void 0,Ue("error.error_deleting_mealplan",()=>Ke(e,"delete_mealplan",{mealplan_id:t},i));var e,t,i},success:"dialog.mealplan_deleted_success",errorKey:"error.error_deleting_mealplan",signal:Ja})}}render(){return this.open&&this.entry?U`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.entry.name}</span>
        <span slot="headerSubtitle">${this.localize("dialog.confirm_delete_title")}</span>

        <div class="dialog-body-recipe">
          <span class="dialog-type">${Ka(this.entry.entryType,this.hass?.locale?.language)}</span>
          <span class="dialog-label">${xa(this.entry.date,this.hass)}</span>
        </div>

        <ha-dialog-footer slot="footer">
          <ha-button size="s" variant="danger" appearance="accent" slot="secondaryAction" @click=${this._close}> ${this.localize("dialog.cancel")} </ha-button>
          <ha-button slot="primaryAction" size="s" variant="brand" appearance="accent" @click=${this._handleDelete} ?disabled=${this._submitting}>
            ${this._submitting?"...":this.localize("dialog.confirm")}
          </ha-button>
        </ha-dialog-footer>
      </ha-dialog>
    `:H}};fo([ce({attribute:!1})],vo.prototype,"entry",2),vo=fo([Us("mealie-mealplan-delete-dialog")],vo);var yo=Object.defineProperty,bo=Object.getOwnPropertyDescriptor,wo=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?bo(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&yo(t,i,r),r};let $o=class extends wn{constructor(){super(...arguments),this.entries=[],this.defaultShoppingListId=null,this._recipes=[],this._excluded=new Set,this._addedIngredients=new Map,this._shoppingLists=new ln(this),this._handleAdd=()=>{const e=this._shoppingLists.selected,t=this._selectedRecipes;e&&t.length&&this.submit({run:()=>this._addAll(e,t),success:()=>this.localize("dialog.plan_added_to_shopping_list","{count}",String(t.length)),errorKey:"error.error_updating_shopping_list",signal:Ya,signalOnFailure:!0})}}get _selectedRecipes(){return this._recipes.filter(e=>!this._excluded.has(e.recipeId))}onOpen(){this._recipes=function(e){const t=new Map;for(const{recipe:i}of e){const e=i?.recipe_id;if(!e)continue;const a=t.get(e);a?a.count+=1:t.set(e,{recipeId:e,slug:i.slug,name:i.name,count:1})}return[...t.values()]}(this.entries),this._excluded=new Set,this._addedIngredients.clear(),this._shoppingLists.load(this.hass,this.configEntryId,this.defaultShoppingListId)}_toggleRecipe(e){const t=new Set(this._excluded);t.delete(e)||t.add(e),this._excluded=t}async _addAll(e,t){const i=xs(this.hass,"add_whole_recipe")?this._addWholeRecipe:this._addRecipeIngredients;for(const a of t)await i.call(this,e,a),this._excluded=new Set(this._excluded).add(a.recipeId)}_addWholeRecipe(e,t){return Ye(this.hass,{configEntryId:this.configEntryId??void 0,shoppingListId:e.id,recipeId:t.recipeId,quantity:t.count})}async _addRecipeIngredients(e,t){const i=await Je(this.hass,t.slug||t.recipeId,this.configEntryId??void 0),a=pn(i?.ingredients??[]),s={scale:t.count,language:this.hass.locale?.language??"en"},r=`${e.id}|${t.recipeId}`;for(let t=this._addedIngredients.get(r)??0;t<a.length;t+=1)await _n(this.hass,e.entity_id,a[t],s),this._addedIngredients.set(r,t+1);this._addedIngredients.delete(r)}_renderRecipe(e){const t=!this._excluded.has(e.recipeId);return U`
      <label class="ingredient-item">
        <ha-checkbox .checked=${t} @change=${()=>this._toggleRecipe(e.recipeId)}></ha-checkbox>
        <span class="ingredient-item-text">${e.name}${e.count>1?U` <strong>× ${e.count}</strong>`:H}</span>
      </label>
    `}_renderRecipes(){return this._recipes.length?U`
      <div class="ingredient-list-header">
        <span class="ingredient-list-title">${this.localize("dialog.planned_recipes")}</span>
      </div>
      <div class="ingredient-list">${this._recipes.map(e=>this._renderRecipe(e))}</div>
    `:U`<ha-alert alert-type="info">${this.localize("common.no_mealplan")}</ha-alert>`}render(){if(!this.open)return H;const e=!this._shoppingLists.selectedId||!this._selectedRecipes.length||this._submitting;return U`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.localize("dialog.add_plan_to_shopping_list")}</span>
        <div class="dialog-body">${this.renderShoppingListSelector(this._shoppingLists)} ${this._renderRecipes()}</div>
        ${this.renderPrimaryFooter("dialog.add",this._handleAdd,e)}
      </ha-dialog>
    `}};wo([ce({attribute:!1})],$o.prototype,"entries",2),wo([ce()],$o.prototype,"defaultShoppingListId",2),wo([pe()],$o.prototype,"_recipes",2),wo([pe()],$o.prototype,"_excluded",2),$o=wo([Us("mealie-mealplan-shopping-dialog")],$o);var ko=Object.defineProperty,zo=(e,t,i,a)=>{for(var s,r=void 0,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(t,i,r)||r);return r&&ko(t,i,r),r};const xo=["view_recipe","add_to_shopping_list","edit_mealplan","delete_mealplan"];class Ao extends kr{constructor(){super(...arguments),this.recipes=[],this._dialogRecipe=null,this._confirmDeleteEntry=null,this._noteDialogDate=null,this._randomDialogDate=null,this._addRecipeDate=null,this._editDialogEntry=null,this._shoppingRecipe=null,this._planShoppingOpen=!1,this._pageOffset=0}get _showAddRecipeButton(){return this.config.show_add_recipe_button??!0}get _showRandomButton(){return this.supports("random_mealplan")&&(this.config.show_random_button??!0)}get _showNoteButton(){return this.config.show_note_button??!0}get _dateRange(){const{start:e,count:t}=function(e,t){const i=Math.max(1,Math.floor(t||1));if("number"==typeof e)return{start:Math.max(0,Math.floor(e)),count:i};if("string"!=typeof e)return{start:0,count:i};const a=e.trim(),s=$a.exec(a);if(s){const e=Number(s[1]),t=Number(s[2]);return{start:Math.min(e,t),count:Math.min(31,Math.abs(t-e)+1)}}return ka.test(a)?{start:Number(a),count:i}:{start:0,count:i}}(this.config.day_offset,this.config.days_to_show??1);return function(e,t=0){const i=Math.max(1,Math.floor(e)),a=Math.floor(t),s=new Date;return Array.from({length:i},(e,t)=>wa(new Date(s.getFullYear(),s.getMonth(),s.getDate()+a+t)))}(t,e+this._pageOffset*t)}get _showNavigation(){return!!this.config.show_navigation}get _showPlanShoppingButton(){return!!this.config.show_plan_shopping_button&&this.supports("shopping_list")}_goToPage(e){e!==this._pageOffset&&(this._pageOffset=e,this._reload())}get _daysHorizontal(){return"horizontal"===this.config.days_layout}get _recipesHorizontal(){return"horizontal"===this.config.recipes_layout}_columnStyle(e,t,i){return e?ye({[t]:String(Math.max(1,Math.floor(i??2)))}):H}_groupByDate(){const e=new Map;for(const t of this.recipes){const i=e.get(t.mealplan_date);i?i.push(t):e.set(t.mealplan_date,[t])}return e}_scheduleMidnightRefresh(){this._clearMidnightTimer();const e=new Date,t=new Date(e.getFullYear(),e.getMonth(),e.getDate()+1,0,0,5,0);this._midnightTimer=setTimeout(()=>{this._reload(),this._scheduleMidnightRefresh()},t.getTime()-e.getTime())}_clearMidnightTimer(){this._midnightTimer&&(clearTimeout(this._midnightTimer),this._midnightTimer=void 0)}watchedEntityIds(){return this.findMealieEntities("calendar")}itemCount(){return this.recipes.length}hasOpenDialog(){return!!this._dialogRecipe||!!this._shoppingRecipe||!!this._editDialogEntry||!!this._confirmDeleteEntry||!!this._noteDialogDate||!!this._randomDialogDate||!!this._addRecipeDate||this._planShoppingOpen}refreshSignal(){return Ja}subscribeExtras(){return[ns(Xa,({slug:e,rating:t})=>{this.recipes=this.recipes.map(i=>i.recipe?.slug===e?{...i,recipe:{...i.recipe,rating:t}}:i)})]}connectedCallback(){super.connectedCallback(),this._scheduleMidnightRefresh()}disconnectedCallback(){super.disconnectedCallback(),this._clearMidnightTimer()}setConfig(e){this.config=function(e){return Ce(e,Re)}(e),this._reload()}static getConfigElement(){return document.createElement("mealie-card-editor")}static getStubConfig(){return{...Re}}async fetchData(){const e=this._dateRange,t=await(i=this.hass,a={configEntryId:this.config.config_entry_id??void 0,startDate:e[0],endDate:e[e.length-1]},Ue("error.error_loading",async()=>{const e=await qe(i,"get_mealplan",{start_date:a.startDate,end_date:a.endDate},a.configEntryId);return(e?.mealplan??[]).sort((e,t)=>Ve(e.entry_type)-Ve(t.entry_type))}));var i,a;const s=this.config.entry_types;this.recipes=s?.length?t.filter(e=>s.includes(e.entry_type)):t}render(){return this.hass&&this.config?this.config.config_entry_id?U`<ha-card>${this.renderCookTimers()} ${this._renderPlanToolbar()} ${this._renderContent()} ${this._renderDialogs()}</ha-card>`:this.renderEmptyState(this.localize("error.no_integration")):this.renderLoading()}_renderNavigation(e){return U`
      <div class="plan-navigation">
        <ha-icon-button .label=${this.localize("cards.previous_period")} @click=${()=>this._goToPage(this._pageOffset-1)}>
          <ha-icon icon="mdi:chevron-left"></ha-icon>
        </ha-icon-button>
        <span class="plan-range-label">${za(e[0],e[e.length-1],this.hass)}</span>
        <ha-icon-button .label=${this.localize("cards.next_period")} @click=${()=>this._goToPage(this._pageOffset+1)}>
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </ha-icon-button>
        ${0!==this._pageOffset?U`<ha-icon-button .label=${this.localize("common.today")} @click=${()=>this._goToPage(0)}>
              <ha-icon icon="mdi:calendar-today"></ha-icon>
            </ha-icon-button>`:H}
      </div>
    `}_renderPlanToolbar(){const e=this._showNavigation,t=this._showPlanShoppingButton;return e||t?U`
      <div class="plan-toolbar">
        ${e?this._renderNavigation(this._dateRange):H}
        ${t?U`<ha-icon-button
              class="plan-shopping-button"
              .label=${this.localize("dialog.add_plan_to_shopping_list")}
              .disabled=${!this.recipes.some(e=>!!e.recipe)}
              @click=${()=>{this._planShoppingOpen=!0}}
            >
              <ha-icon icon="mdi:cart-arrow-down"></ha-icon>
            </ha-icon-button>`:H}
      </div>
    `:H}_renderContent(){if(this.error)return U`<div class="card-content">${this.renderErrorAlert()}</div>`;if((this._loading||!this._initialized)&&!this.recipes.length)return U`<div class="card-content">${this.renderLoadingIndicator()}</div>`;const e=this._groupByDate();return U`
      <div class="days-wrapper" aria-busy=${this._loading?"true":"false"}>
        <div
          class="${this._daysHorizontal?"days-horizontal":"days-vertical"}"
          style=${this._columnStyle(this._daysHorizontal,"--mealie-day-columns",this.config.days_columns)}
        >
          ${this._dateRange.map(t=>this._renderDaySection(t,e.get(t)??[]))}
        </div>
      </div>
    `}_renderDialogs(){return U`
      <mealie-recipe-dialog
        .hass=${this.hass}
        .recipe=${this._dialogRecipe}
        .configEntryId=${this.config.config_entry_id}
        .config=${this.config}
        .defaultShoppingListId=${this.config.default_shopping_list_id??null}
        .timerStore=${this.timerStore}
        ?open=${!!this._dialogRecipe}
        @dialog-closed=${()=>{this._dialogRecipe=null}}
      ></mealie-recipe-dialog>
      <mealie-mealplan-note-dialog
        .hass=${this.hass}
        .configEntryId=${this.config.config_entry_id}
        .date=${this._noteDialogDate}
        ?open=${!!this._noteDialogDate}
        @dialog-closed=${()=>{this._noteDialogDate=null}}
      ></mealie-mealplan-note-dialog>
      <mealie-mealplan-random-dialog
        .hass=${this.hass}
        .configEntryId=${this.config.config_entry_id}
        .targetDate=${this._randomDialogDate}
        ?open=${!!this._randomDialogDate}
        @dialog-closed=${()=>{this._randomDialogDate=null}}
      ></mealie-mealplan-random-dialog>
      <mealie-mealplan-add-recipe-dialog
        .hass=${this.hass}
        .configEntryId=${this.config.config_entry_id}
        .date=${this._addRecipeDate}
        .imageBaseUrls=${dt(this.config)}
        .showImage=${this.config.show_image}
        ?open=${!!this._addRecipeDate}
        @dialog-closed=${()=>{this._addRecipeDate=null}}
      ></mealie-mealplan-add-recipe-dialog>
      <mealie-mealplan-edit-dialog
        .hass=${this.hass}
        .planRecipe=${this._editDialogEntry}
        .configEntryId=${this.config.config_entry_id}
        .imageBaseUrls=${dt(this.config)}
        .showImage=${this.config.show_image}
        ?open=${!!this._editDialogEntry}
        @dialog-closed=${()=>{this._editDialogEntry=null}}
      ></mealie-mealplan-edit-dialog>
      <mealie-shopping-list-dialog
        .hass=${this.hass}
        .recipe=${this._shoppingRecipe}
        .configEntryId=${this.config.config_entry_id}
        .defaultShoppingListId=${this.config.default_shopping_list_id??null}
        ?open=${!!this._shoppingRecipe}
        @dialog-closed=${()=>{this._shoppingRecipe=null}}
      ></mealie-shopping-list-dialog>
      <mealie-mealplan-shopping-dialog
        .hass=${this.hass}
        .entries=${this.recipes}
        .configEntryId=${this.config.config_entry_id}
        .defaultShoppingListId=${this.config.default_shopping_list_id??null}
        ?open=${this._planShoppingOpen}
        @dialog-closed=${()=>{this._planShoppingOpen=!1}}
      ></mealie-mealplan-shopping-dialog>
      <mealie-mealplan-delete-dialog
        .hass=${this.hass}
        .entry=${this._confirmDeleteEntry}
        .configEntryId=${this.config.config_entry_id}
        ?open=${!!this._confirmDeleteEntry}
        @dialog-closed=${()=>{this._confirmDeleteEntry=null}}
      ></mealie-mealplan-delete-dialog>
    `}_renderDaySection(e,t){return U`
      <div class="day-section">
        ${this._renderDayHeader(e)}
        <div class="card-content">
          ${t.length?U`<div
                class="${this._recipesHorizontal?"recipes-horizontal":"recipes-vertical"}"
                style=${this._columnStyle(this._recipesHorizontal,"--mealie-recipe-columns",this.config.recipes_columns)}
              >
                ${t.map(e=>this._renderRecipeCard(e))}
              </div>`:U`<ha-alert alert-type="info">${this.localize("common.no_mealplan")}</ha-alert>`}
        </div>
      </div>
    `}_renderDayHeader(e){return U`
      <div class="card-header-row">
        <div class="date-label">${xa(e,this.hass,this.config.day_header_format)}</div>
        <div class="header-actions">${this.renderActionsMenu(this._dayActions(e),"cards.day_actions")}</div>
      </div>
    `}_dayActions(e){const t=[];return this._showAddRecipeButton&&t.push({labelKey:"dialog.add_recipe_to_mealplan",icon:"mdi:calendar-plus",onClick:()=>{this._addRecipeDate=e}}),this._showRandomButton&&t.push({labelKey:"cards.random_mealplan",icon:"mdi:dice-6",onClick:()=>{this._randomDialogDate=e}}),this._showNoteButton&&t.push({labelKey:"dialog.add_note_to_mealplan",icon:"mdi:note-plus-outline",onClick:()=>{this._noteDialogDate=e}}),t}_planHandlers(e){const t=e.recipe;return{view_recipe:t?()=>{this.openRecipe(t)&&(this._dialogRecipe=t)}:void 0,add_to_shopping_list:t&&this.supports("shopping_list")?()=>{this._shoppingRecipe=t}:void 0,edit_mealplan:this.supports("edit_mealplan")?()=>{this._editDialogEntry=e}:void 0,delete_mealplan:this.supports("delete_mealplan")?()=>{this._confirmDeleteEntry={id:e.mealplan_id,name:e.recipe?.name??e.title??"",entryType:e.entry_type,date:e.mealplan_date}}:void 0}}_renderRecipeCard(e){const t=this._planHandlers(e),i=Er(t,this.config),a=Rr(Sr(xo,this.config),t);return U`
      <div class="recipe-card ${Os(i)?"pressable":""}">
        ${this.renderPressSurface(e.recipe?.name??e.title,i)}
        <div class="recipe-card-body">
          <div class="recipe-type">${Ka(e.entry_type,this.hass?.locale?.language)}</div>
          ${e.recipe?this._renderRecipeWithData(e.recipe,a):this._renderRecipeWithoutData(e,a)}
        </div>
      </div>
    `}_renderRecipeWithData(e,t){return U`
      ${this.renderRecipeMedia(e,this.config.show_image,t)}
      <div class="recipe-title">${this.renderRecipeName(e)}</div>
      <div class="recipe-meta">
        ${this._renderInteractiveRating(e,this.config.show_rating,this.config.config_entry_id)}
        ${this.renderServings(e,this.config.show_servings)}
      </div>
      ${this.renderRecipeDescription(e.description??"",this.config.show_description)}
      ${this.renderRecipeTags(e,this.config)}
      ${this.renderRecipeTimes(e,this.config.show_prep_time,this.config.show_perform_time,this.config.show_total_time)}
    `}_renderRecipeWithoutData(e,t){return U`
      ${this.renderRecipeMedia(e,!1,t)}
      <div class="recipe-title">${this.renderRecipeName(e)}</div>
      ${this.renderRecipeDescription(e.description??"",!0)}
    `}}zo([pe()],Ao.prototype,"config"),zo([pe()],Ao.prototype,"recipes"),zo([pe()],Ao.prototype,"_dialogRecipe"),zo([pe()],Ao.prototype,"_confirmDeleteEntry"),zo([pe()],Ao.prototype,"_noteDialogDate"),zo([pe()],Ao.prototype,"_randomDialogDate"),zo([pe()],Ao.prototype,"_addRecipeDate"),zo([pe()],Ao.prototype,"_editDialogEntry"),zo([pe()],Ao.prototype,"_shoppingRecipe"),zo([pe()],Ao.prototype,"_planShoppingOpen"),zo([pe()],Ao.prototype,"_pageOffset");var So=Object.getOwnPropertyDescriptor;const Mo=["view_recipe","add_to_mealplan","add_to_shopping_list"],Io={recipe_tap_action:$e,recipe_double_tap_action:Ae,recipe_hold_action:ke};let Ro=class extends en{get _favoritesSupported(){return xs(this.hass,"favorites")}renderInfosDisplayFields(){return U`
      ${super.renderInfosDisplayFields()}
      ${this._favoritesSupported?Cr(!!this.config.show_favorite,this.localize("editor.show_favorite"),e=>this._setValue("show_favorite",e)):H}
    `}supportsFavoriteInRecipe(){return this._favoritesSupported}_sortOptions(){return De.map(e=>({value:e,label:this.localize(`editor.sort_${e}`)}))}render(){return this.hass&&this.config?U`
      ${this.renderTopForm()} ${this.renderImageDisplayOptions()} ${this.renderInfosDisplayOptions()} ${this.renderTimesDisplayOptions()} ${this.renderTimerOptions()}
      ${this.renderRecipeActionsPanel(Mo,Io)} ${this.renderRecipeViewOptions()} ${this.renderLanguageOptions()}

      <ha-expansion-panel outlined .header=${this.localize("editor.settings_recipes_card")}>
        <ha-icon slot="leading-icon" icon="mdi:tune"></ha-icon>
        <div class="settings-fields">
          ${jr(this.hass,this.config.page_size??0,this.localize("editor.page_size"),0,100,e=>this._setValue("page_size",e))}
          ${this.config.page_size?H:jr(this.hass,this.config.result_limit,this.localize("editor.number_of_recipes"),1,100,e=>this._setValue("result_limit",e))}
          ${Cr(!!this.config.show_search,this.localize("editor.show_search"),e=>this._setValue("show_search",e))}
          ${this._favoritesSupported?Cr(!!this.config.show_favorites_only,this.localize("editor.show_favorites_only"),e=>this._setValue("show_favorites_only",e)):H}
          ${Cr(!!this.config.show_import_button,this.localize("editor.show_import_button"),e=>this._setValue("show_import_button",e))}
          ${Cr(!!this.config.show_category_filters,this.localize("editor.show_category_filters"),e=>this._setValue("show_category_filters",e))}
          ${Cr(!!this.config.show_tag_filters,this.localize("editor.show_tag_filters"),e=>this._setValue("show_tag_filters",e))}
          ${Cr(!!this.config.show_surprise_button,this.localize("editor.show_surprise_button"),e=>this._setValue("show_surprise_button",e))}
          ${Lr(this.hass,this.config.sort_by??"none",this.localize("editor.sort_by"),this._sortOptions(),e=>this._setValue("sort_by",e||"none"))}
        </div>
      </ha-expansion-panel>
      ${this.renderVersion()}
    `:this.renderEditorLoading()}};Ro=((e,t,i,a)=>{for(var s,r=a>1?void 0:a?So(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(r)||r);return r})([Us("mealie-recipe-card-editor")],Ro);var To=Object.defineProperty,Eo=Object.getOwnPropertyDescriptor,Co=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Eo(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&To(t,i,r),r};let jo=class extends wn{constructor(){super(...arguments),this.recipe=null,this.imageBaseUrls=[],this._date="",this._entryType="dinner",this._imageMissing=!1,this._handleAdd=()=>{const e=this.recipe?.recipe_id;e&&this._date&&this._entryType&&this.hass&&this.submit({run:()=>Qe(this.hass,{date:this._date,entryType:this._entryType,recipeId:e,configEntryId:this.configEntryId??void 0}),success:"dialog.recipe_added_success",errorKey:"error.error_adding_recipe",signal:Ja})}}onOpen(){this._date=wa(new Date),this._entryType="dinner",this._imageMissing=!1}_renderImage(){return!this.recipe||this._imageMissing?H:Xs(this.hass,this.recipe,{urls:this.imageBaseUrls,...Ys,onImageMissing:()=>{this._imageMissing=!0}})}render(){return this.recipe?U`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.recipe.name}</span>
        <span slot="headerSubtitle">${this.localize("dialog.add_recipe_to_mealplan")}</span>

        <div class="dialog-body">
          ${this._renderImage()} ${this.renderDateSelector(this._date,e=>this._date=e)}
          ${this.renderEntryTypeSelector(this._entryType,e=>this._entryType=e)}
        </div>

        ${this.renderPrimaryFooter("dialog.add",this._handleAdd,!this.recipe.recipe_id||!this._date||!this._entryType||this._submitting)}
      </ha-dialog>
    `:H}};Co([ce({attribute:!1})],jo.prototype,"recipe",2),Co([ce({attribute:!1})],jo.prototype,"imageBaseUrls",2),Co([pe()],jo.prototype,"_date",2),Co([pe()],jo.prototype,"_entryType",2),Co([pe()],jo.prototype,"_imageMissing",2),jo=Co([Us("mealie-mealplan-dialog")],jo);var Do=Object.defineProperty,Lo=Object.getOwnPropertyDescriptor,Po=(e,t,i,a)=>{for(var s,r=a>1?void 0:a?Lo(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=(a?s(t,i,r):s(r))||r);return a&&r&&Do(t,i,r),r};let Oo=class extends wn{constructor(){super(...arguments),this._url="",this._includeTags=!1,this._importedName=null,this._handleImport=()=>{this._url.trim()&&this.hass&&(this._importedName=null,this.submit({run:async()=>{const e=await(t=this.hass,i={url:this._url.trim(),includeTags:this._includeTags,configEntryId:this.configEntryId??void 0},Ue("error.error_loading",async()=>We(await qe(t,"import_recipe",{url:i.url,...i.includeTags&&{include_tags:!0}},i.configEntryId))));var t,i;this._importedName=e?.name??e?.slug??""},success:()=>`${this.localize("dialog.recipe_imported_success")}${this._importedName?`: ${this._importedName}`:""}`,errorKey:"error.error_loading",signal:Qa,closeOnSuccess:!1}))}}onOpen(){this._url="",this._includeTags=!1,this._importedName=null}render(){return this.open?U`
      <ha-dialog .open=${this.open} width="small" .hass=${this.hass} @closed=${this._close}>
        <span slot="headerTitle">${this.localize("dialog.import_recipe")}</span>

        <div class="dialog-body">
          <ha-selector
            .hass=${this.hass}
            .selector=${{text:{type:"url"}}}
            .value=${this._url}
            .label=${this.localize("dialog.import_url")}
            .required=${!1}
            @value-changed=${e=>{this._url=e.detail.value}}
          ></ha-selector>

          <ha-selector
            .hass=${this.hass}
            .selector=${{boolean:{}}}
            .value=${this._includeTags}
            .label=${this.localize("dialog.import_include_tags")}
            .required=${!1}
            @value-changed=${e=>{this._includeTags=e.detail.value}}
          ></ha-selector>

          ${this._importedName?U`<ha-alert alert-type="success">${this.localize("dialog.recipe_imported_success")}: <strong>${this._importedName}</strong></ha-alert>`:H}
        </div>

        ${this.renderPrimaryFooter("dialog.import",this._handleImport,!this._url.trim()||this._submitting)}
      </ha-dialog>
    `:H}};Po([pe()],Oo.prototype,"_url",2),Po([pe()],Oo.prototype,"_includeTags",2),Po([pe()],Oo.prototype,"_importedName",2),Oo=Po([Us("mealie-recipe-import-dialog")],Oo);var No=Object.defineProperty,Fo=(e,t,i,a)=>{for(var s,r=void 0,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(t,i,r)||r);return r&&No(t,i,r),r};const Vo="recipes",Uo=["add_to_mealplan","add_to_shopping_list","view_recipe"];function Bo(e,t){return(e.name??"").localeCompare(t.name??"")}function Ho(e,t){return(t.rating??0)-(e.rating??0)||Bo(e,t)}class Ko extends kr{constructor(){super(...arguments),this.recipes=[],this._mealplanRecipe=null,this._dialogRecipe=null,this._searchQuery="",this._importDialogOpen=!1,this._shoppingRecipe=null,this._selectedLabels=new Set,this._pageIndex=0,this._filtersExpanded=!1,this._availableLabels=[],this._visibleRecipes=[],this._pageRecipes=[],this._randomRanks=new Map,this._searchDebounce=null,this._favoriteRecipesCache=null,this._favoriteIdsCache=null}refreshSignal(){return Qa}subscribeExtras(){return[ns(Xa,({slug:e,rating:t})=>{this.recipes=this.recipes.map(i=>i.slug===e?{...i,rating:t}:i)}),ns(es,({slug:e,favorite:t})=>{this._favoriteIdsCache=null,this._favorites.get(e)!==t&&(this._favorites=new Map(this._favorites).set(e,t)),this.config?.show_favorites_only&&this._favoriteRecipesCache&&(this.recipes=this._visibleFavoriteRecipes())}),ns(ts,({slug:e,favorite:t})=>{t&&this._isMissingFromFavorites(e)&&this._reload()})]}disconnectedCallback(){super.disconnectedCallback(),this._searchDebounce&&(clearTimeout(this._searchDebounce),this._searchDebounce=null)}setConfig(e){this.config=function(e){return Ce(e,Te)}(e),this._reload()}watchedEntityIds(){return this.findMealieEntities("sensor").filter(e=>this._isRecipeCountSensor(e))}_isRecipeCountSensor(e){const t=this.hass?.entities?.[e]?.translation_key;return t?t===Vo:e.endsWith(`_${Vo}`)}_isMissingFromFavorites(e){return!!this.config?.show_favorites_only&&!this._favoriteRecipesCache?.some(t=>t.slug===e)}itemCount(){return this._pageRecipes.length||this.recipes.length}get _pageSize(){return Math.max(0,Math.floor(this.config?.page_size??0))}get _pageCount(){return this._pageSize?Math.max(1,Math.ceil(this._visibleRecipes.length/this._pageSize)):1}hasOpenDialog(){return!!this._dialogRecipe||!!this._mealplanRecipe||!!this._shoppingRecipe||this._importDialogOpen}_invalidateFavoriteCaches(){this._favoriteRecipesCache=null,this._favoriteIdsCache=null}_reload(){this._invalidateFavoriteCaches(),super._reload()}async fetchData(){this.recipes=this.config.show_favorites_only&&this.supports("favorites")?await this._loadFavoriteRecipes():await this._loadAllRecipes()}async _favoriteIds(){if(!this.supports("favorites"))return new Set;if(!this._favoriteIdsCache){const i=await(e=this.hass,t=this.config.config_entry_id??void 0,Ue("error.error_loading",async()=>{const i=await qe(e,"get_recipe_favorites",{},t);return i?.favorites??[]}));this._favoriteIdsCache=new Set(i.map(e=>e.recipe_id))}var e,t;return this._favoriteIdsCache}async _loadFavoriteRecipes(){if(!this._favoriteRecipesCache){const e=await this._favoriteIds(),t=await Ze(this.hass,{configEntryId:this.config.config_entry_id??void 0,resultLimit:9999});this._favoriteRecipesCache=t.filter(t=>e.has(t.recipe_id??"")),this.config.show_favorite&&(this._favorites=new Map(this._favoriteRecipesCache.map(e=>[e.slug,!0])))}return this._visibleFavoriteRecipes()}_visibleFavoriteRecipes(){const e=this._favoriteRecipesCache??[];return this._applyFavoriteSearch(e.filter(e=>!1!==this._favorites.get(e.slug)))}async _loadAllRecipes(){const e=this.config.show_favorite&&this.supports("favorites"),[t,i]=await Promise.all([Ze(this.hass,{configEntryId:this.config.config_entry_id??void 0,resultLimit:this._pageSize?we:this.config.result_limit??we,search:this._searchQuery||void 0}),e?this._favoriteIds():null]);return i&&(this._favorites=new Map(t.map(e=>[e.slug,i.has(e.recipe_id??"")]))),t}_applyFavoriteSearch(e){const t=this._searchQuery.toLowerCase();return t?e.filter(e=>e.name?.toLowerCase().includes(t)):e}_onSearch(e){this._searchQuery=e,this._pageIndex=0,this.config.show_favorites_only&&this._favoriteRecipesCache?this.recipes=this._visibleFavoriteRecipes():(this._searchDebounce&&clearTimeout(this._searchDebounce),this._searchDebounce=setTimeout(()=>this._reload(),300))}willUpdate(e){super.willUpdate(e),(e.has("recipes")||e.has("config"))&&this._refreshLabels(),(e.has("config")||e.has("_selectedLabels"))&&(this._pageIndex=0),(e.has("recipes")||e.has("config")||e.has("_selectedLabels"))&&(this._visibleRecipes=this._sortRecipes(this.recipes.filter(e=>function(e,t){if(!t.size)return!0;const i=new Set(ys(e).map(e=>e.key));return[...t].every(e=>i.has(e))}(e,this._selectedLabels)))),this._pageIndex=Math.min(this._pageIndex,this._pageCount-1),this._pageRecipes=this._pageSize?this._visibleRecipes.slice(this._pageIndex*this._pageSize,(this._pageIndex+1)*this._pageSize):this._visibleRecipes}_goToPage(e){this._pageIndex=Math.min(Math.max(0,e),this._pageCount-1),this.getBoundingClientRect().top<0&&this.scrollIntoView({block:"start"})}_renderPagination(){if(this._pageCount<=1)return H;const e=this._pageIndex*this._pageSize+1,t=e+this._pageRecipes.length-1;return U`
      <div class="recipe-pagination">
        <ha-icon-button .label=${this.localize("cards.previous_page")} .disabled=${this._pageIndex<=0} @click=${()=>this._goToPage(this._pageIndex-1)}>
          <ha-icon icon="mdi:chevron-left"></ha-icon>
        </ha-icon-button>
        <span class="plan-range-label" aria-live="polite">${e}–${t} / ${this._visibleRecipes.length}</span>
        <ha-icon-button
          .label=${this.localize("cards.next_page")}
          .disabled=${this._pageIndex>=this._pageCount-1}
          @click=${()=>this._goToPage(this._pageIndex+1)}
        >
          <ha-icon icon="mdi:chevron-right"></ha-icon>
        </ha-icon-button>
      </div>
    `}_refreshLabels(){this._availableLabels=function(e,t){const i=new Map;if(!t.size)return[];for(const a of e)for(const e of ys(a))t.has(e.kind)&&!i.has(e.key)&&i.set(e.key,e);return[...i.values()].sort(ws)}(this.recipes,bs(this.config?.show_category_filters,this.config?.show_tag_filters));const e=new Set(this._availableLabels.map(e=>e.key)),t=[...this._selectedLabels].filter(t=>e.has(t));t.length!==this._selectedLabels.size&&(this._selectedLabels=new Set(t))}_sortRecipes(e){const t=this.config?.sort_by??"none";return"name"===t?[...e].sort(Bo):"rating"===t?[...e].sort(Ho):"random"===t?[...e].sort((e,t)=>this._randomRank(e)-this._randomRank(t)):e}_randomRank(e){let t=this._randomRanks.get(e.slug);return void 0===t&&(t=Math.random(),this._randomRanks.set(e.slug,t)),t}_toggleLabel(e){const t=new Set(this._selectedLabels);t.delete(e)||t.add(e),this._selectedLabels=t}_clearLabels(){this._selectedLabels=new Set}_toggleFilters(){this._filtersExpanded=!this._filtersExpanded}_openSurpriseRecipe(){const e=(t=this._visibleRecipes)[Math.floor(Math.random()*t.length)];var t;e&&this._recipeHandlers(e).view_recipe?.()}static getConfigElement(){return document.createElement("mealie-recipe-card-editor")}static getStubConfig(){return{...Te,page_size:24}}render(){return this.config?this.config.config_entry_id?U`${this._renderCardShell(this._renderContent())} ${this._renderDialogs()}`:this.renderEmptyState(this.localize("error.no_integration")):this.renderLoading()}_renderContent(){if(this.error)return this.renderErrorAlert();const e=!!this.recipes?.length;return!this._loading&&this._initialized||e?this._visibleRecipes.length?U`<div class="recipes-wrapper" aria-busy=${this._loading?"true":"false"}>
      <div class="recipes-container">${this._pageRecipes.map(e=>this._renderRecipe(e))}</div>
      ${this._renderPagination()}
    </div>`:U`<ha-alert alert-type="info">${this.localize("common.no_recipe")}</ha-alert>`:this.renderLoadingIndicator()}_renderDialogs(){return U`
      <mealie-mealplan-dialog
        .hass=${this.hass}
        .recipe=${this._mealplanRecipe}
        .configEntryId=${this.config.config_entry_id}
        .imageBaseUrls=${dt(this.config)}
        ?open=${!!this._mealplanRecipe}
        @dialog-closed=${()=>{this._mealplanRecipe=null}}
      ></mealie-mealplan-dialog>
      <mealie-recipe-dialog
        .hass=${this.hass}
        .recipe=${this._dialogRecipe}
        .configEntryId=${this.config.config_entry_id}
        .config=${this.config}
        .isFavorite=${this._dialogRecipe?.slug?this._favorites.get(this._dialogRecipe.slug)??!1:null}
        .defaultShoppingListId=${this.config.default_shopping_list_id??null}
        .timerStore=${this.timerStore}
        ?open=${!!this._dialogRecipe}
        @dialog-closed=${()=>{this._dialogRecipe=null}}
      ></mealie-recipe-dialog>
      <mealie-recipe-import-dialog
        .hass=${this.hass}
        .configEntryId=${this.config.config_entry_id}
        ?open=${this._importDialogOpen}
        @dialog-closed=${()=>{this._importDialogOpen=!1}}
      ></mealie-recipe-import-dialog>
      <mealie-shopping-list-dialog
        .hass=${this.hass}
        .recipe=${this._shoppingRecipe}
        .configEntryId=${this.config.config_entry_id}
        .defaultShoppingListId=${this.config.default_shopping_list_id??null}
        ?open=${!!this._shoppingRecipe}
        @dialog-closed=${()=>{this._shoppingRecipe=null}}
      ></mealie-shopping-list-dialog>
    `}_renderCardShell(e){return U`
      <ha-card>
        ${this.renderCookTimers()}
        <div class="card-content">${this._renderFavoritesNotice()} ${this._renderToolbar()} ${this._renderFilters()} ${e}</div>
      </ha-card>
    `}_renderFavoritesNotice(){return this.hass&&this.config.show_favorites_only&&!this.supports("favorites")?U`<ha-alert alert-type="info">${this.localize("error.favorites_unavailable")}</ha-alert>`:H}_renderToolbar(){const e=this.config.show_search??!1,t=this.config.show_import_button&&this.supports("import_recipe"),i=!!this.config.show_surprise_button,a=this._availableLabels.length>0;return e||t||i||a?U`
      <div class="card-toolbar">
        ${e?U`<mealie-recipe-search
              .value=${this._searchQuery}
              .placeholder=${this.localize("common.search_placeholder")}
              @search-changed=${e=>this._onSearch(e.detail.value)}
            ></mealie-recipe-search>`:H}
        ${a?this._renderFilterToggle():H}
        ${t?U`<ha-icon-button
                    .label=${this.localize("dialog.import_recipe")}
                    @click=${()=>{this._importDialogOpen=!0}}
                  >
                    <ha-icon icon="mdi:cloud-download"></ha-icon>
                  </ha-icon-button>`:H}
        ${i?U`<ha-icon-button .label=${this.localize("cards.surprise_recipe")} .disabled=${!this._visibleRecipes.length} @click=${()=>this._openSurpriseRecipe()}>
              <ha-icon icon="mdi:dice-5"></ha-icon>
            </ha-icon-button>`:H}
      </div>
    `:H}_renderFilterToggle(){const e=this._selectedLabels.size;return U`
      <div class="filter-toggle">
        <ha-icon-button
          .label=${this.localize(this._filtersExpanded?"cards.hide_filters":"cards.show_filters")}
          aria-expanded=${this._filtersExpanded?"true":"false"}
          aria-controls="recipe-filters"
          @click=${()=>this._toggleFilters()}
        >
          <ha-icon icon=${this._filtersExpanded?"mdi:filter-variant-minus":"mdi:filter-variant"}></ha-icon>
        </ha-icon-button>
        ${e?U`<span class="filter-badge" aria-hidden="true">${e}</span>`:H}
      </div>
    `}_shownFilterLabels(){return this._filtersExpanded?this._availableLabels:this._availableLabels.filter(e=>this._selectedLabels.has(e.key))}_renderFilters(){const e=this._shownFilterLabels();return e.length?U`
      <div id="recipe-filters" class="recipe-filters" role="group" aria-label=${this.localize("cards.filter_recipes")}>
        ${e.map(e=>{const t=this._selectedLabels.has(e.key);return U`<button
            type="button"
            class="recipe-tag filter-chip ${e.kind} ${t?"selected":""}"
            aria-pressed=${t?"true":"false"}
            @click=${()=>this._toggleLabel(e.key)}
          >
            ${e.name}
          </button>`})}
        ${this._selectedLabels.size?U`<button type="button" class="filter-clear" @click=${()=>this._clearLabels()}>${this.localize("cards.clear_filters")}</button>`:H}
      </div>
    `:H}_recipeHandlers(e){return{add_to_mealplan:()=>{this._mealplanRecipe=e},add_to_shopping_list:this.supports("shopping_list")?()=>{this._shoppingRecipe=e}:void 0,view_recipe:()=>{this.openRecipe(e)&&(this._dialogRecipe=e)}}}_renderRecipeInfo(e){return U`
      <div class="recipe-title">${this.renderRecipeName(e)}</div>
      <div class="recipe-meta">
        ${this.renderFavoriteButton(e,this.config.show_favorite??!1,this.config.config_entry_id)}
        ${this._renderInteractiveRating(e,this.config.show_rating,this.config.config_entry_id)}
        ${this.renderServings(e,this.config.show_servings)}
      </div>
      ${this.renderRecipeDescription(e.description??"",this.config.show_description)}
      ${this.renderRecipeTags(e,this.config)}
    `}_renderRecipe(e){const t=this._recipeHandlers(e),i=Er(t,this.config);return U`
      <div class="recipe-card ${Os(i)?"pressable":""}">
        ${this.renderPressSurface(e.name,i)}
        ${this.renderRecipeMedia(e,this.config.show_image,Rr(Sr(Uo,this.config),t))}
        ${this._renderRecipeInfo(e)}
        ${this.renderRecipeTimes(e,this.config.show_prep_time,this.config.show_perform_time,this.config.show_total_time)}
      </div>
    `}}Fo([pe()],Ko.prototype,"config"),Fo([pe()],Ko.prototype,"recipes"),Fo([pe()],Ko.prototype,"_mealplanRecipe"),Fo([pe()],Ko.prototype,"_dialogRecipe"),Fo([pe()],Ko.prototype,"_searchQuery"),Fo([pe()],Ko.prototype,"_importDialogOpen"),Fo([pe()],Ko.prototype,"_shoppingRecipe"),Fo([pe()],Ko.prototype,"_selectedLabels"),Fo([pe()],Ko.prototype,"_pageIndex"),Fo([pe()],Ko.prototype,"_filtersExpanded");class qo{constructor(e){this._onItems=e}follow(e,t){t!==this._entityId&&(this.stop(),t&&(this._entityId=t,this._cancel=function(e,t,i){let a=!0;const s=e.connection?.subscribeMessage(({items:e})=>{a&&i(e)},{type:"todo/item/subscribe",entity_id:t});return s?.catch(()=>{}),()=>{a=!1,s?.then(e=>e()).catch(()=>{})}}(e,t,this._onItems)))}stop(){this._cancel?.(),this._cancel=void 0,this._entityId=void 0}}var Wo=Object.getOwnPropertyDescriptor;let Go=class extends Qr{integrationFields(){return[...super.integrationFields(),{name:"entity",selector:{entity:{filter:{domain:"todo",integration:"mealie"}}}}]}fieldLabels(){return{...super.fieldLabels(),entity:this.localize("editor.shopping_list_entity")}}render(){return this.hass&&this.config?U`
      ${this.renderTopForm()}
      <ha-expansion-panel outlined .header=${this.localize("editor.settings_shopping_list_card")}>
        <ha-icon slot="leading-icon" icon="mdi:tune"></ha-icon>
        <div class="settings-fields">
          ${Dr(this.hass,this.config.title,this.localize("editor.title"),e=>this._setValue("title",e||void 0))}
          ${Cr(this.config.show_add_item??!0,this.localize("editor.show_add_item"),e=>this._setValue("show_add_item",e))}
          ${Cr(this.config.show_completed??!0,this.localize("editor.show_completed"),e=>this._setValue("show_completed",e))}
        </div>
      </ha-expansion-panel>
      ${this.renderLanguageOptions()} ${this.renderVersion()}
    `:this.renderEditorLoading()}};Go=((e,t,i,a)=>{for(var s,r=a>1?void 0:a?Wo(t,i):t,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(r)||r);return r})([Us("mealie-shopping-list-card-editor")],Go);var Zo=Object.defineProperty,Jo=(e,t,i,a)=>{for(var s,r=void 0,n=e.length-1;n>=0;n--)(s=e[n])&&(r=s(t,i,r)||r);return r&&Zo(t,i,r),r};function Qo(e){return"completed"===e.status}class Yo extends kr{constructor(){super(...arguments),this._items=[],this._newItem="",this._adding=!1,this._pending=new Set,this._liveItems=new qo(e=>{!this._initialized||this._pending.size||function(e,t){const i=e=>JSON.stringify(e.map(({uid:e,summary:t,status:i,description:a})=>[e,t,i,a??""]));return i(e)===i(t)}(e,this._items)||this._reload()}),this._onAddKeyDown=e=>{"Enter"===e.key&&(e.preventDefault(),this._addItem())}}setConfig(e){this.config=function(e){return Ce(e,Ee)}(e),this._items=[],this._reload()}static getConfigElement(){return document.createElement("mealie-shopping-list-card-editor")}static getStubConfig(){return{...Ee}}getCardSize(){return 2+this._openItems.length}get _entityId(){if(this.config?.entity)return this.config.entity;const e=this.hass?.entities??this.hass?.states;return this._resolvedEntity?.registry===e&&this._resolvedEntity.config===this.config||(this._resolvedEntity={registry:e,config:this.config,entityId:this.findMealieEntities("todo")[0]}),this._resolvedEntity.entityId}connectedCallback(){super.connectedCallback(),this._followList()}disconnectedCallback(){super.disconnectedCallback(),this._liveItems.stop()}updated(e){super.updated(e),this.isConnected&&this._followList()}_followList(){if(!this.hass)return;const e=this._entityId,t=e?this.hass.states[e]?.state:void 0;this._liveItems.follow(this.hass,t&&"unavailable"!==t?e:void 0)}get _openItems(){return this._items.filter(e=>!Qo(e))}get _completedItems(){return this._items.filter(Qo)}get _title(){const e=this._entityId,t=e?this.hass?.states[e]?.attributes.friendly_name:void 0;return this.config.title||("string"==typeof t?t:"")||this.localize("cards.name_shopping_list")}canLoad(){return!!this._entityId}refreshSignal(){return Ya}watchedEntityIds(){const e=this._entityId;return e?[e]:[]}itemCount(){return this._items.length}async fetchData(){const e=this._entityId;if(!e)throw new Fe("error.no_shopping_list");this._items=await function(e,t){return Ue("error.error_loading",async()=>{const i=await at(e,"get_items",t,{status:["needs_action","completed"]},!0);return i?.response?.[t]?.items??[]})}(this.hass,e)}_setPending(e,t){const i=new Set(this._pending);e.forEach(e=>t?i.add(e):i.delete(e)),this._pending=i}async _mutate(e,t,i){const a=this._entityId;if(a&&!e.some(e=>this._pending.has(e))){this._items=t,this._setPending(e,!0);try{await i(a)}catch(e){ls(this,"hass-notification",{message:this.localizeError(e,"error.error_updating_shopping_list")})}finally{this._setPending(e,!1),this._reload()}}}_toggleItem(e){const t=!Qo(e),i=t?"completed":"needs_action";this._mutate([e.uid],this._items.map(t=>t.uid===e.uid?{...t,status:i}:t),i=>function(e,t,i,a){return Ue("error.error_updating_shopping_list",async()=>{await at(e,"update_item",t,{item:i,status:a?"completed":"needs_action"})})}(this.hass,i,e.uid,t))}_removeItem(e){this._mutate([e.uid],this._items.filter(t=>t.uid!==e.uid),t=>function(e,t,i){return Ue("error.error_updating_shopping_list",async()=>{await at(e,"remove_item",t,{item:i})})}(this.hass,t,[e.uid]))}_clearCompleted(){const e=this._completedItems.map(e=>e.uid);e.length&&this._mutate(e,this._openItems,e=>function(e,t){return Ue("error.error_updating_shopping_list",async()=>{await at(e,"remove_completed_items",t)})}(this.hass,e))}async _addItem(){const e=this._entityId,t=this._newItem.trim();if(e&&t&&!this._adding){this._adding=!0;try{await st(this.hass,e,t),this._newItem="",this._reload()}catch(e){ls(this,"hass-notification",{message:this.localizeError(e,"error.error_updating_shopping_list")})}finally{this._adding=!1}}}_renderHeader(){return U`
      <div class="card-header-row">
        <div class="date-label">${this._title}</div>
      </div>
    `}_renderAddRow(){return this.config.show_add_item?U`
      <div class="shopping-add-row">
        <ha-selector
          .hass=${this.hass}
          .selector=${{text:{}}}
          .value=${this._newItem}
          .label=${this.localize("dialog.item_name")}
          .required=${!1}
          .disabled=${this._adding}
          @value-changed=${e=>{this._newItem=e.detail.value??""}}
          @keydown=${this._onAddKeyDown}
        ></ha-selector>
        <ha-icon-button .label=${this.localize("dialog.add_item")} .disabled=${this._adding||!this._newItem.trim()} @click=${()=>{this._addItem()}}>
          <ha-icon icon="mdi:plus"></ha-icon>
        </ha-icon-button>
      </div>
    `:H}_renderItem(e){const t=this._pending.has(e.uid);return U`
      <li class="shopping-item ${Qo(e)?"completed":""}">
        <ha-checkbox .checked=${Qo(e)} .disabled=${t} @change=${()=>this._toggleItem(e)}></ha-checkbox>
        <div class="shopping-item-text">
          <span class="shopping-item-summary">${e.summary}</span>
          ${e.description?U`<span class="shopping-item-description">${e.description}</span>`:H}
        </div>
        <ha-icon-button class="shopping-item-remove" .label=${this.localize("dialog.remove_item")} .disabled=${t} @click=${()=>this._removeItem(e)}>
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </ha-icon-button>
      </li>
    `}_renderOpenItems(){const e=this._openItems;return e.length?U`<ul class="shopping-items">
      ${e.map(e=>this._renderItem(e))}
    </ul>`:U`<ha-alert alert-type="info">${this.localize("dialog.empty_shopping_list")}</ha-alert>`}_renderCompletedItems(){const e=this._completedItems;return this.config.show_completed&&e.length?U`
      <ha-expansion-panel outlined>
        <span slot="header" class="details-title">${this.localize("dialog.completed_items")} (${e.length})</span>
        <div class="shopping-completed">
          <ul class="shopping-items">
            ${e.map(e=>this._renderItem(e))}
          </ul>
          <ha-button size="s" appearance="plain" variant="danger" @click=${()=>this._clearCompleted()}>
            <ha-icon slot="start" icon="mdi:broom"></ha-icon>
            ${this.localize("dialog.clear_completed")}
          </ha-button>
        </div>
      </ha-expansion-panel>
    `:H}_renderContent(){return this.error?U`<div class="card-content">${this.renderErrorAlert()}</div>`:this._initialized||this._items.length?U`<div class="card-content">${this._renderAddRow()} ${this._renderOpenItems()} ${this._renderCompletedItems()}</div>`:U`<div class="card-content">${this.renderLoadingIndicator()}</div>`}render(){return this.hass&&this.config?this._entityId?U`<ha-card>${this._renderHeader()} ${this._renderContent()}</ha-card>`:this.renderEmptyState(this.localize("error.no_shopping_list")):this.renderLoading()}}Jo([pe()],Yo.prototype,"config"),Jo([pe()],Yo.prototype,"_items"),Jo([pe()],Yo.prototype,"_newItem"),Jo([pe()],Yo.prototype,"_adding"),Jo([pe()],Yo.prototype,"_pending"),customElements.get("mealie-mealplan-card")||customElements.define("mealie-mealplan-card",Ao),customElements.get("mealie-recipe-card")||customElements.define("mealie-recipe-card",Ko),customElements.get("mealie-shopping-list-card")||customElements.define("mealie-shopping-list-card",Yo),window.customCards=window.customCards||[];[{type:"mealie-mealplan-card",name:ma("en","cards.name_mealplan"),description:ma("en","cards.description_mealplan"),configurable:!0,preview:!0,documentationURL:"https://github.com/domodom30/mealie-card"},{type:"mealie-recipe-card",name:ma("en","cards.name_recipes"),description:ma("en","cards.description_recipes"),configurable:!0,preview:!0,documentationURL:"https://github.com/domodom30/mealie-card"},{type:"mealie-shopping-list-card",name:ma("en","cards.name_shopping_list"),description:ma("en","cards.description_shopping_list"),getEntitySuggestion:function(e,t){return t.startsWith("todo.")&&"mealie"===e.entities?.[t]?.platform?{config:{type:"custom:mealie-shopping-list-card",entity:t}}:null},configurable:!0,preview:!0,documentationURL:"https://github.com/domodom30/mealie-card"}].forEach(e=>{window.customCards?.some(t=>t.type===e.type)||window.customCards?.push(e)}),console.info(`%c MEALIE-CARD %c ${Gr}`,"color: white; background: orange; font-weight: 700;","color: orange; background: white; font-weight: 700;");export{Ao as MealieMealplanCard,Ko as MealieRecipeCard,Yo as MealieShoppingListCard};
