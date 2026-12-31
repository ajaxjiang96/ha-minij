// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t5, e5, o5) {
    if (this._$cssResult$ = true, o5 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t5, this.t = e5;
  }
  get styleSheet() {
    let t5 = this.o;
    const s4 = this.t;
    if (e && void 0 === t5) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t5 = o.get(s4)), void 0 === t5 && ((this.o = t5 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t5));
    }
    return t5;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t5) => new n("string" == typeof t5 ? t5 : t5 + "", void 0, s);
var i = (t5, ...e5) => {
  const o5 = 1 === t5.length ? t5[0] : e5.reduce((e6, s4, o6) => e6 + ((t6) => {
    if (true === t6._$cssResult$) return t6.cssText;
    if ("number" == typeof t6) return t6;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t6 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t5[o6 + 1], t5[0]);
  return new n(o5, t5, s);
};
var S = (s4, o5) => {
  if (e) s4.adoptedStyleSheets = o5.map((t5) => t5 instanceof CSSStyleSheet ? t5 : t5.styleSheet);
  else for (const e5 of o5) {
    const o6 = document.createElement("style"), n4 = t.litNonce;
    void 0 !== n4 && o6.setAttribute("nonce", n4), o6.textContent = e5.cssText, s4.appendChild(o6);
  }
};
var c = e ? (t5) => t5 : (t5) => t5 instanceof CSSStyleSheet ? ((t6) => {
  let e5 = "";
  for (const s4 of t6.cssRules) e5 += s4.cssText;
  return r(e5);
})(t5) : t5;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t5, s4) => t5;
var u = { toAttribute(t5, s4) {
  switch (s4) {
    case Boolean:
      t5 = t5 ? l : null;
      break;
    case Object:
    case Array:
      t5 = null == t5 ? t5 : JSON.stringify(t5);
  }
  return t5;
}, fromAttribute(t5, s4) {
  let i6 = t5;
  switch (s4) {
    case Boolean:
      i6 = null !== t5;
      break;
    case Number:
      i6 = null === t5 ? null : Number(t5);
      break;
    case Object:
    case Array:
      try {
        i6 = JSON.parse(t5);
      } catch (t6) {
        i6 = null;
      }
  }
  return i6;
} };
var f = (t5, s4) => !i2(t5, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), a.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var y = class extends HTMLElement {
  static addInitializer(t5) {
    this._$Ei(), (this.l ??= []).push(t5);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t5, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t5) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t5, s4), !s4.noAccessor) {
      const i6 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t5, i6, s4);
      void 0 !== h3 && e2(this.prototype, t5, h3);
    }
  }
  static getPropertyDescriptor(t5, s4, i6) {
    const { get: e5, set: r5 } = h(this.prototype, t5) ?? { get() {
      return this[s4];
    }, set(t6) {
      this[s4] = t6;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r5?.call(this, s5), this.requestUpdate(t5, h3, i6);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t5) {
    return this.elementProperties.get(t5) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t5 = n2(this);
    t5.finalize(), void 0 !== t5.l && (this.l = [...t5.l]), this.elementProperties = new Map(t5.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t6 = this.properties, s4 = [...r2(t6), ...o2(t6)];
      for (const i6 of s4) this.createProperty(i6, t6[i6]);
    }
    const t5 = this[Symbol.metadata];
    if (null !== t5) {
      const s4 = litPropertyMetadata.get(t5);
      if (void 0 !== s4) for (const [t6, i6] of s4) this.elementProperties.set(t6, i6);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t6, s4] of this.elementProperties) {
      const i6 = this._$Eu(t6, s4);
      void 0 !== i6 && this._$Eh.set(i6, t6);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i6 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i6.unshift(c(s5));
    } else void 0 !== s4 && i6.push(c(s4));
    return i6;
  }
  static _$Eu(t5, s4) {
    const i6 = s4.attribute;
    return false === i6 ? void 0 : "string" == typeof i6 ? i6 : "string" == typeof t5 ? t5.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t5) => this.enableUpdating = t5), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t5) => t5(this));
  }
  addController(t5) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t5), void 0 !== this.renderRoot && this.isConnected && t5.hostConnected?.();
  }
  removeController(t5) {
    this._$EO?.delete(t5);
  }
  _$E_() {
    const t5 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i6 of s4.keys()) this.hasOwnProperty(i6) && (t5.set(i6, this[i6]), delete this[i6]);
    t5.size > 0 && (this._$Ep = t5);
  }
  createRenderRoot() {
    const t5 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t5, this.constructor.elementStyles), t5;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(true), this._$EO?.forEach((t5) => t5.hostConnected?.());
  }
  enableUpdating(t5) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t5) => t5.hostDisconnected?.());
  }
  attributeChangedCallback(t5, s4, i6) {
    this._$AK(t5, i6);
  }
  _$ET(t5, s4) {
    const i6 = this.constructor.elementProperties.get(t5), e5 = this.constructor._$Eu(t5, i6);
    if (void 0 !== e5 && true === i6.reflect) {
      const h3 = (void 0 !== i6.converter?.toAttribute ? i6.converter : u).toAttribute(s4, i6.type);
      this._$Em = t5, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t5, s4) {
    const i6 = this.constructor, e5 = i6._$Eh.get(t5);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t6 = i6.getPropertyOptions(e5), h3 = "function" == typeof t6.converter ? { fromAttribute: t6.converter } : void 0 !== t6.converter?.fromAttribute ? t6.converter : u;
      this._$Em = e5;
      const r5 = h3.fromAttribute(s4, t6.type);
      this[e5] = r5 ?? this._$Ej?.get(e5) ?? r5, this._$Em = null;
    }
  }
  requestUpdate(t5, s4, i6, e5 = false, h3) {
    if (void 0 !== t5) {
      const r5 = this.constructor;
      if (false === e5 && (h3 = this[t5]), i6 ??= r5.getPropertyOptions(t5), !((i6.hasChanged ?? f)(h3, s4) || i6.useDefault && i6.reflect && h3 === this._$Ej?.get(t5) && !this.hasAttribute(r5._$Eu(t5, i6)))) return;
      this.C(t5, s4, i6);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t5, s4, { useDefault: i6, reflect: e5, wrapped: h3 }, r5) {
    i6 && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t5) && (this._$Ej.set(t5, r5 ?? s4 ?? this[t5]), true !== h3 || void 0 !== r5) || (this._$AL.has(t5) || (this.hasUpdated || i6 || (s4 = void 0), this._$AL.set(t5, s4)), true === e5 && this._$Em !== t5 && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t5));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t6) {
      Promise.reject(t6);
    }
    const t5 = this.scheduleUpdate();
    return null != t5 && await t5, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [t7, s5] of this._$Ep) this[t7] = s5;
        this._$Ep = void 0;
      }
      const t6 = this.constructor.elementProperties;
      if (t6.size > 0) for (const [s5, i6] of t6) {
        const { wrapped: t7 } = i6, e5 = this[s5];
        true !== t7 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i6, e5);
      }
    }
    let t5 = false;
    const s4 = this._$AL;
    try {
      t5 = this.shouldUpdate(s4), t5 ? (this.willUpdate(s4), this._$EO?.forEach((t6) => t6.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t5 = false, this._$EM(), s5;
    }
    t5 && this._$AE(s4);
  }
  willUpdate(t5) {
  }
  _$AE(t5) {
    this._$EO?.forEach((t6) => t6.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t5)), this.updated(t5);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t5) {
    return true;
  }
  update(t5) {
    this._$Eq &&= this._$Eq.forEach((t6) => this._$ET(t6, this[t6])), this._$EM();
  }
  updated(t5) {
  }
  firstUpdated(t5) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ??= []).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t5) => t5;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t5) => t5 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t5) => null === t5 || "object" != typeof t5 && "function" != typeof t5;
var u2 = Array.isArray;
var d2 = (t5) => u2(t5) || "function" == typeof t5?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t5) => (i6, ...s4) => ({ _$litType$: t5, strings: i6, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t5, i6) {
  if (!u2(t5) || !t5.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i6) : i6;
}
var N = (t5, i6) => {
  const s4 = t5.length - 1, e5 = [];
  let n4, l4 = 2 === i6 ? "<svg>" : 3 === i6 ? "<math>" : "", c4 = v;
  for (let i7 = 0; i7 < s4; i7++) {
    const s5 = t5[i7];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n4 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n4 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n4 = void 0);
    const x2 = c4 === p2 && t5[i7 + 1].startsWith("/>") ? " " : "";
    l4 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i7 : x2);
  }
  return [V(t5, l4 + (t5[s4] || "<?>") + (2 === i6 ? "</svg>" : 3 === i6 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t5, _$litType$: i6 }, e5) {
    let r5;
    this.parts = [];
    let l4 = 0, a3 = 0;
    const u3 = t5.length - 1, d3 = this.parts, [f3, v2] = N(t5, i6);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i6 || 3 === i6) {
      const t6 = this.el.content.firstChild;
      t6.replaceWith(...t6.childNodes);
    }
    for (; null !== (r5 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r5.nodeType) {
        if (r5.hasAttributes()) for (const t6 of r5.getAttributeNames()) if (t6.endsWith(h2)) {
          const i7 = v2[a3++], s4 = r5.getAttribute(t6).split(o3), e6 = /([.?@])?(.*)/.exec(i7);
          d3.push({ type: 1, index: l4, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r5.removeAttribute(t6);
        } else t6.startsWith(o3) && (d3.push({ type: 6, index: l4 }), r5.removeAttribute(t6));
        if (y2.test(r5.tagName)) {
          const t6 = r5.textContent.split(o3), i7 = t6.length - 1;
          if (i7 > 0) {
            r5.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i7; s4++) r5.append(t6[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l4 });
            r5.append(t6[i7], c3());
          }
        }
      } else if (8 === r5.nodeType) if (r5.data === n3) d3.push({ type: 2, index: l4 });
      else {
        let t6 = -1;
        for (; -1 !== (t6 = r5.data.indexOf(o3, t6 + 1)); ) d3.push({ type: 7, index: l4 }), t6 += o3.length - 1;
      }
      l4++;
    }
  }
  static createElement(t5, i6) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t5, s4;
  }
};
function M(t5, i6, s4 = t5, e5) {
  if (i6 === E) return i6;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o5 = a2(i6) ? void 0 : i6._$litDirective$;
  return h3?.constructor !== o5 && (h3?._$AO?.(false), void 0 === o5 ? h3 = void 0 : (h3 = new o5(t5), h3._$AT(t5, s4, e5)), void 0 !== e5 ? (s4._$Co ??= [])[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i6 = M(t5, h3._$AS(t5, i6.values), h3, e5)), i6;
}
var R = class {
  constructor(t5, i6) {
    this._$AV = [], this._$AN = void 0, this._$AD = t5, this._$AM = i6;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t5) {
    const { el: { content: i6 }, parts: s4 } = this._$AD, e5 = (t5?.creationScope ?? l2).importNode(i6, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o5 = 0, n4 = 0, r5 = s4[0];
    for (; void 0 !== r5; ) {
      if (o5 === r5.index) {
        let i7;
        2 === r5.type ? i7 = new k(h3, h3.nextSibling, this, t5) : 1 === r5.type ? i7 = new r5.ctor(h3, r5.name, r5.strings, this, t5) : 6 === r5.type && (i7 = new Z(h3, this, t5)), this._$AV.push(i7), r5 = s4[++n4];
      }
      o5 !== r5?.index && (h3 = P.nextNode(), o5++);
    }
    return P.currentNode = l2, e5;
  }
  p(t5) {
    let i6 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t5, s4, i6), i6 += s4.strings.length - 2) : s4._$AI(t5[i6])), i6++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t5, i6, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t5, this._$AB = i6, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t5 = this._$AA.parentNode;
    const i6 = this._$AM;
    return void 0 !== i6 && 11 === t5?.nodeType && (t5 = i6.parentNode), t5;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t5, i6 = this) {
    t5 = M(this, t5, i6), a2(t5) ? t5 === A || null == t5 || "" === t5 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t5 !== this._$AH && t5 !== E && this._(t5) : void 0 !== t5._$litType$ ? this.$(t5) : void 0 !== t5.nodeType ? this.T(t5) : d2(t5) ? this.k(t5) : this._(t5);
  }
  O(t5) {
    return this._$AA.parentNode.insertBefore(t5, this._$AB);
  }
  T(t5) {
    this._$AH !== t5 && (this._$AR(), this._$AH = this.O(t5));
  }
  _(t5) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t5 : this.T(l2.createTextNode(t5)), this._$AH = t5;
  }
  $(t5) {
    const { values: i6, _$litType$: s4 } = t5, e5 = "number" == typeof s4 ? this._$AC(t5) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i6);
    else {
      const t6 = new R(e5, this), s5 = t6.u(this.options);
      t6.p(i6), this.T(s5), this._$AH = t6;
    }
  }
  _$AC(t5) {
    let i6 = C.get(t5.strings);
    return void 0 === i6 && C.set(t5.strings, i6 = new S2(t5)), i6;
  }
  k(t5) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i6 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t5) e5 === i6.length ? i6.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i6[e5], s4._$AI(h3), e5++;
    e5 < i6.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i6.length = e5);
  }
  _$AR(t5 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t5 !== this._$AB; ) {
      const s5 = i3(t5).nextSibling;
      i3(t5).remove(), t5 = s5;
    }
  }
  setConnected(t5) {
    void 0 === this._$AM && (this._$Cv = t5, this._$AP?.(t5));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t5, i6, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t5, this.name = i6, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t5, i6 = this, s4, e5) {
    const h3 = this.strings;
    let o5 = false;
    if (void 0 === h3) t5 = M(this, t5, i6, 0), o5 = !a2(t5) || t5 !== this._$AH && t5 !== E, o5 && (this._$AH = t5);
    else {
      const e6 = t5;
      let n4, r5;
      for (t5 = h3[0], n4 = 0; n4 < h3.length - 1; n4++) r5 = M(this, e6[s4 + n4], i6, n4), r5 === E && (r5 = this._$AH[n4]), o5 ||= !a2(r5) || r5 !== this._$AH[n4], r5 === A ? t5 = A : t5 !== A && (t5 += (r5 ?? "") + h3[n4 + 1]), this._$AH[n4] = r5;
    }
    o5 && !e5 && this.j(t5);
  }
  j(t5) {
    t5 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t5 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t5) {
    this.element[this.name] = t5 === A ? void 0 : t5;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t5) {
    this.element.toggleAttribute(this.name, !!t5 && t5 !== A);
  }
};
var z = class extends H {
  constructor(t5, i6, s4, e5, h3) {
    super(t5, i6, s4, e5, h3), this.type = 5;
  }
  _$AI(t5, i6 = this) {
    if ((t5 = M(this, t5, i6, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t5 === A && s4 !== A || t5.capture !== s4.capture || t5.once !== s4.once || t5.passive !== s4.passive, h3 = t5 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t5), this._$AH = t5;
  }
  handleEvent(t5) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t5) : this._$AH.handleEvent(t5);
  }
};
var Z = class {
  constructor(t5, i6, s4) {
    this.element = t5, this.type = 6, this._$AN = void 0, this._$AM = i6, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t5) {
    M(this, t5);
  }
};
var j = { M: h2, P: o3, A: n3, C: 1, L: N, R, D: d2, V: M, I: k, H, N: L, U: z, B: I, F: Z };
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ??= []).push("3.3.3");
var D = (t5, i6, s4) => {
  const e5 = s4?.renderBefore ?? i6;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t6 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i6.insertBefore(c3(), t6), t6, void 0, s4 ?? {});
  }
  return h3._$AI(t5), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t5 = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t5.firstChild, t5;
  }
  update(t5) {
    const r5 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t5), this._$Do = D(r5, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ??= []).push("4.2.2");

// node_modules/lit-html/directive.js
var t3 = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4, EVENT: 5, ELEMENT: 6 };
var e4 = (t5) => (...e5) => ({ _$litDirective$: t5, values: e5 });
var i5 = class {
  constructor(t5) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t5, e5, i6) {
    this._$Ct = t5, this._$AM = e5, this._$Ci = i6;
  }
  _$AS(t5, e5) {
    return this.update(t5, e5);
  }
  update(t5, e5) {
    return this.render(...e5);
  }
};

// node_modules/lit-html/directive-helpers.js
var { I: t4 } = j;
var r4 = (o5) => void 0 === o5.strings;
var m2 = {};
var p3 = (o5, t5 = m2) => o5._$AH = t5;

// node_modules/lit-html/directives/live.js
var l3 = e4(class extends i5 {
  constructor(r5) {
    if (super(r5), r5.type !== t3.PROPERTY && r5.type !== t3.ATTRIBUTE && r5.type !== t3.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!r4(r5)) throw Error("`live` bindings can only contain a single expression");
  }
  render(r5) {
    return r5;
  }
  update(i6, [t5]) {
    if (t5 === E || t5 === A) return t5;
    const o5 = i6.element, l4 = i6.name;
    if (i6.type === t3.PROPERTY) {
      if (t5 === o5[l4]) return E;
    } else if (i6.type === t3.BOOLEAN_ATTRIBUTE) {
      if (!!t5 === o5.hasAttribute(l4)) return E;
    } else if (i6.type === t3.ATTRIBUTE && o5.getAttribute(l4) === t5 + "") return E;
    return p3(i6), t5;
  }
});

// frontend/src/model.js
var ROLES = {
  current_status_alias: "status",
  current_mode: "reportedProgram",
  current_process: "process",
  program_remain_time: "remaining",
  program: "program",
  wake: "wake",
  start_program: "start",
  pause: "pause",
  resume: "resume",
  power_off: "stop",
  prompt_tone: "tone",
  child_lock_control: "lock",
  start_cleaning: "clean",
  cleaning_reminder: "reminder",
  cleaning_threshold: "threshold",
  cleaning_trusteeship: "trusteeship"
};
function discover(entries, entity) {
  const source = entries.find(
    (e5) => e5.entity_id === entity && e5.platform === "minij"
  );
  if (!source?.device_id || source.disabled_by || !source.unique_id.endsWith("_current_status_alias") || !entity.startsWith("sensor.")) {
    throw new Error("invalid_device");
  }
  const prefix = source.unique_id.slice(0, -"_current_status_alias".length) + "_";
  const roles = {}, parameters = [], runningParameters = [];
  for (const entry of entries) {
    if (entry.device_id !== source.device_id || entry.platform !== "minij" || entry.disabled_by)
      continue;
    if (!entry.unique_id.startsWith(prefix)) continue;
    const key = entry.unique_id.slice(prefix.length);
    if (ROLES[key]) roles[ROLES[key]] = entry.entity_id;
    if (/^parameter_[a-zA-Z0-9]+$/.test(key) && entry.entity_id.startsWith("select."))
      parameters.push(entry);
    if (/^running_parameter_[a-zA-Z0-9]+$/.test(key) && entry.entity_id.startsWith("select."))
      runningParameters.push(entry);
  }
  return { roles, parameters, runningParameters, deviceId: source.device_id };
}
function available(state) {
  return !!state && !["unknown", "unavailable"].includes(state.state);
}
function selectable(state) {
  return !!state && state.state !== "unavailable" && Array.isArray(state.attributes.options) && state.attributes.options.length > 0;
}
function remainingTime(status, state) {
  if (status !== "working" || !available(state) || state.attributes.unit_of_measurement !== "min" || !/^\d+$/.test(state.state))
    return null;
  const minutes = Number(state.state);
  if (!Number.isSafeInteger(minutes)) return null;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}
function primaryAction(status) {
  return { resting: "wake", waiting: "start", working: "pause", paused: "resume" }[status] ?? null;
}
function statusLabel(hass, state, chinese) {
  if (!state) return chinese ? "\u627E\u4E0D\u5230\u72B6\u6001\u5B9E\u4F53" : "Status entity not found";
  if (hass.formatEntityState) return hass.formatEntityState(state);
  return ({
    resting: ["\u5F85\u673A", "Standby"],
    waiting: ["\u5DF2\u5524\u9192", "Ready"],
    working: ["\u5DE5\u4F5C\u4E2D", "Working"],
    paused: ["\u5DF2\u6682\u505C", "Paused"],
    unavailable: ["\u4E0D\u53EF\u7528", "Unavailable"],
    unknown: ["\u672A\u77E5", "Unknown"],
    device_exception: ["\u8BBE\u5907\u4E0A\u62A5\u5F02\u5E38", "Reported exception"]
  }[state.state] ?? [state.state, state.state])[chinese ? 0 : 1];
}
var isChinese = (hass) => (hass?.locale?.language ?? hass?.language ?? "en").startsWith("zh");

// frontend/src/visual.js
var icons = {
  power: "M12 3v9 M6.3 5.8a8 8 0 1 0 11.4 0",
  play: "M8 5l11 7-11 7Z",
  pause: "M8 5v14 M16 5v14",
  stop: "M6 6h12v12H6Z",
  settings: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1Z",
  arrow: "M9 5l7 7-7 7",
  close: "M6 6l12 12 M18 6L6 18"
};
var icon = (name) => b2`<svg
    class="icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width=${name === "pause" ? "3.2" : "1.8"}
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path
      fill=${name === "stop" ? "currentColor" : "none"}
      d=${icons[name] ?? icons.settings}
    ></path>
  </svg>`;
function appliance(running) {
  return w`<svg class="appliance ${running ? "running" : ""}" viewBox="0 0 300 360" role="img" aria-label="MiniJ V6-XNB" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
    <path class="shell" d="M150 10C68 10 6 72 6 150C6 230 91 344 150 344S294 230 294 150C294 72 232 10 150 10Z"/>
    <circle cx="150" cy="149" r="113"/><circle cx="150" cy="149" r="107"/>
    <path d="M150 48a101 101 0 0 1 62 181c-13 10-111 10-124 0A101 101 0 0 1 150 48Z"/>
    <g class="drum"><circle cx="150" cy="149" r="82" opacity=".28"/>
      <path d="M150 67c-6 7-6 29 0 48 6-19 6-41 0-48Zm-71 123c10 2 29-9 43-24-20 4-39 15-43 24Zm142 0c-4-9-23-20-43-24 14 15 33 26 43 24Z" opacity=".38"/>
    </g>
    <text x="150" y="153" text-anchor="middle" stroke="none" fill="currentColor" font-size="12" font-family="system-ui,sans-serif" letter-spacing="1">minij</text>
  </svg>`;
}
var styles = i`
  :host {
    display: block;
    color: var(--primary-text-color, #181818);
    font-family: var(
      --paper-font-body1_-_font-family,
      Roboto,
      system-ui,
      sans-serif
    );
  }
  * {
    box-sizing: border-box;
  }
  ha-card {
    display: block;
    border-radius: var(--ha-card-border-radius, 20px);
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: inherit;
    border: 1px solid var(--ha-card-border-color, var(--divider-color, #e5e5e5));
    box-shadow: var(--ha-card-box-shadow, none);
    overflow: hidden;
  }
  .card {
    padding: 24px 22px 0;
  }
  header {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }
  h2 {
    font-size: 22px;
    line-height: 1.35;
    letter-spacing: -0.5px;
    margin: 0;
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  header .heading {
    flex: 1;
  }
  .subtitle {
    color: var(--secondary-text-color, #777);
    font-size: 14px;
    line-height: 1.5;
    margin: 7px 0 0;
  }
  button,
  select,
  input {
    font: inherit;
    color: inherit;
  }
  button {
    cursor: pointer;
    border: 0;
    background: none;
  }
  button:disabled,
  select:disabled {
    cursor: default;
    opacity: 0.4;
  }
  button:focus-visible,
  select:focus-visible,
  input:focus-visible,
  summary:focus-visible {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: 3px;
  }
  .icon {
    width: 24px;
    height: 24px;
    flex: none;
  }
  .quiet {
    display: grid;
    place-items: center;
    padding: 6px;
    border-radius: 50%;
    flex: none;
  }
  .quiet:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }
  .hero {
    text-align: center;
    padding-top: 0;
  }
  .appliance {
    display: block;
    width: min(100%, 255px);
    height: 282px;
    margin: 0 auto 8px;
    stroke-width: 1.3;
  }
  .appliance .shell {
    stroke-width: 1.4;
  }
  .drum {
    transform-origin: 150px 149px;
  }
  .animate .running .drum {
    animation: tumble 9s linear infinite;
  }
  @keyframes tumble {
    to {
      transform: rotate(360deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .animate .running .drum {
      animation: none;
    }
  }
  .state {
    font-size: 17px;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  .time {
    font-size: 42px;
    line-height: 1.1;
    font-weight: 500;
    letter-spacing: -1px;
    font-variant-numeric: tabular-nums;
    margin-top: 5px;
  }
  .time-label {
    font-size: 13px;
    color: var(--secondary-text-color, #777);
    margin-top: 5px;
  }
  .status-context {
    font-size: 12px;
    line-height: 1.4;
    color: var(--secondary-text-color, #777);
    margin: 8px 0;
  }
  .program-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
    margin-top: 16px;
    padding: 13px 15px;
    border: 1px solid var(--divider-color, #e5e5e5);
    border-radius: 12px;
    text-align: start;
    font-size: 14px;
  }
  .program-value {
    display: flex;
    align-items: center;
    gap: 7px;
    font-weight: 500;
  }
  .summary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    margin: 14px 0 18px;
    color: var(--secondary-text-color, #777);
    font-size: 13px;
    min-height: 18px;
  }
  .summary span {
    padding: 0 10px;
    text-align: center;
  }
  .summary span + span {
    border-left: 1px solid var(--divider-color, #ddd);
  }
  .controls {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .round {
    border: 1px solid var(--divider-color, #e5e5e5);
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    flex: none;
  }
  .primary {
    height: 48px;
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    background: var(--primary-text-color, #181818);
    color: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: 30px;
    font-size: 16px;
    font-weight: 500;
  }
  .primary:disabled {
    opacity: 0.35;
  }
  .feedback {
    font-size: 12px;
    line-height: 1.5;
    margin: 14px 0 0;
    overflow-wrap: anywhere;
  }
  .error {
    color: var(--error-color, #db4437);
  }
  .preview-note {
    color: var(--secondary-text-color, #777);
    font-size: 12px;
    margin: 12px 0 0;
    text-align: center;
  }
  details {
    margin-top: 18px;
    border-top: 1px solid var(--divider-color, #e5e5e5);
  }
  summary {
    list-style: none;
    cursor: pointer;
    padding: 15px 0;
    font-size: 14px;
    color: var(--secondary-text-color, #777);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  summary .icon {
    width: 18px;
    height: 18px;
  }
  details[open] summary .icon {
    transform: rotate(90deg);
  }
  .panel {
    padding-bottom: 18px;
  }
  .hint {
    font-size: 12px;
    line-height: 1.6;
    color: var(--secondary-text-color, #777);
    margin: 0 0 12px;
  }
  .field {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 0;
    font-size: 14px;
  }
  .field > span {
    max-width: 48%;
    overflow-wrap: anywhere;
  }
  select,
  input[type="text"] {
    min-width: 0;
    max-width: 55%;
    border: 1px solid var(--divider-color, #ddd);
    padding: 7px 9px;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: 8px;
    font-size: 14px;
  }
  .field select {
    flex: 1;
  }
  input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: var(--primary-text-color, #181818);
  }
  .empty {
    padding: 22px;
    font-size: 14px;
    line-height: 1.6;
  }
  .inline-action {
    border: 1px solid var(--divider-color, #ddd);
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 13px;
  }
  dialog {
    background: var(--ha-card-background, var(--card-background-color, #fff));
    color: var(--primary-text-color, #181818);
    border: 1px solid var(--divider-color, #ddd);
    border-radius: 18px;
    padding: 24px;
    max-width: min(420px, calc(100vw - 32px));
    box-shadow: 0 14px 50px #0004;
  }
  dialog::backdrop {
    background: #0007;
  }
  dialog h3 {
    font-size: 20px;
    margin: 0 0 12px;
  }
  dialog p {
    font-size: 15px;
    line-height: 1.6;
    margin: 0 0 20px;
  }
  dialog .buttons {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
  }
  dialog button {
    padding: 9px 16px;
    border: 1px solid var(--divider-color, #ddd);
    border-radius: 8px;
  }
  dialog .confirm {
    background: var(--primary-text-color, #181818);
    color: var(--ha-card-background, var(--card-background-color, #fff));
  }
  @media (max-width: 360px) {
    .card {
      padding: 20px 16px 0;
    }
    h2 {
      font-size: 19px;
    }
    .appliance {
      height: 250px;
      width: 220px;
    }
    .summary span {
      padding: 0 7px;
    }
    .controls {
      gap: 10px;
    }
  }
`;

// frontend/src/minij-card.js
var TEXT = {
  configure: [
    "\u8BF7\u5728\u5361\u7247\u7F16\u8F91\u5668\u9009\u62E9\u5C0F\u5409\u72B6\u6001\u5B9E\u4F53\u3002",
    "Choose a MiniJ status entity in the card editor."
  ],
  invalid_device: [
    "\u8BF7\u9009\u62E9 MiniJ \u7684\u72B6\u6001\u5B9E\u4F53\u3002",
    "Select a MiniJ status entity."
  ],
  registry: [
    "\u65E0\u6CD5\u8BFB\u53D6\u5B9E\u4F53\u6CE8\u518C\u8868\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u5361\u7247\u3002",
    "Unable to load entity registry. Reload the card."
  ],
  loading: ["\u6B63\u5728\u8BFB\u53D6\u6D17\u8863\u673A\u5B9E\u4F53\u2026", "Loading washer entities\u2026"],
  name: ["\u5C0F\u5409\u6D17\u8863\u673A", "MiniJ washer"],
  remaining: ["\u4E91\u7AEF\u5269\u4F59\u65F6\u95F4", "Cloud remaining time"],
  pending: ["\u5F85\u542F\u52A8\u7A0B\u5E8F", "Pending program"],
  parameters: ["\u7A0B\u5E8F\u4E0E\u53C2\u6570", "Program & parameters"],
  pending_settings: [
    "\u5F85\u542F\u52A8\u8BBE\u7F6E\uFF08\u672C\u5730\u8349\u7A3F\uFF09",
    "Pending settings (local draft)"
  ],
  running_settings: [
    "\u8FD0\u884C\u4E2D\u8BBE\u7F6E\uFF08\u7ACB\u5373\u63D0\u4EA4\uFF09",
    "Running settings (sent immediately)"
  ],
  update_backend: [
    "\u8BF7\u540C\u65F6\u66F4\u65B0 MiniJ \u96C6\u6210\uFF0C\u4EE5\u4F7F\u7528\u5F85\u542F\u52A8\u53C2\u6570\u8349\u7A3F\u3002",
    "Update the MiniJ integration to use pending parameter drafts."
  ],
  settings: ["\u8BBE\u5907\u8BBE\u7F6E", "Device settings"],
  unknown: ["\u672A\u77E5", "Unknown"],
  wake: ["\u5524\u9192", "Wake"],
  start: ["\u542F\u52A8", "Start"],
  pause: ["\u6682\u505C", "Pause"],
  resume: ["\u7EE7\u7EED", "Resume"],
  stop: ["\u505C\u6B62\uFF0F\u5173\u673A", "Stop / power off"],
  clean: ["\u7B52\u6E05\u6D01", "Drum cleaning"],
  tone: ["\u63D0\u793A\u97F3", "Prompt tone"],
  lock: ["\u7AE5\u9501\uFF08\u5B9E\u9A8C\uFF09", "Child lock (experimental)"],
  reminder: ["\u6E05\u6D01\u63D0\u9192", "Cleaning reminder"],
  threshold: ["\u63D0\u9192\u8FD0\u884C\u6B21\u6570", "Reminder interval"],
  trusteeship: ["\u81EA\u52A8\u7B52\u6E05\u6D01", "Automatic drum cleaning"],
  cancel: ["\u53D6\u6D88", "Cancel"],
  confirm: ["\u786E\u8BA4", "Confirm"],
  sending: ["\u6B63\u5728\u53D1\u9001\u2026", "Sending\u2026"],
  draft: [
    "\u5F85\u542F\u52A8\u8BBE\u7F6E\u5DF2\u4FDD\u5B58\u4E3A\u672C\u5730\u8349\u7A3F\uFF0C\u5C1A\u672A\u53D1\u9001\u81F3\u673A\u5668\u3002",
    "Pending settings saved as a local draft, not yet sent to the appliance."
  ],
  rinse: ["\u6F02\u6D17", "Rinse"],
  accepted: [
    "\u8BF7\u6C42\u5DF2\u63A5\u53D7\uFF0C\u7B49\u5F85\u8BBE\u5907\u56DE\u62A5\u3002",
    "Request accepted. Waiting for device report."
  ],
  reported: ["\u8BBE\u5907\u5DF2\u4E0A\u62A5\u76EE\u6807\u72B6\u6001\u3002", "Device reported the target state."],
  failed: [
    "\u8BF7\u6C42\u5931\u8D25\u6216\u7ED3\u679C\u4E0D\u786E\u5B9A\uFF0C\u8BF7\u67E5\u770B\u673A\u5668\u53CA App\uFF1B\u672A\u81EA\u52A8\u91CD\u8BD5\u3002",
    "Request failed or its result is uncertain. Check the appliance and App; no automatic retry."
  ],
  changed: [
    "\u8BBE\u5907\u6216\u7A0B\u5E8F\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u786E\u8BA4\u3002",
    "Device or program changed. Review it again."
  ],
  preview: ["\u7F16\u8F91\u9884\u89C8\uFF1A\u63A7\u5236\u5DF2\u505C\u7528", "Editor preview: controls disabled"],
  hint: [
    "\u5F85\u542F\u52A8\u8BBE\u7F6E\u5728\u542F\u52A8\u65F6\u4E00\u5E76\u63D0\u4EA4\uFF1B\u8FD0\u884C\u4E2D\u8BBE\u7F6E\u4F1A\u7ACB\u5373\u63D0\u4EA4\u4E91\u7AEF\u3002\u72B6\u6001\u901A\u5E38\u6BCF 60 \u79D2\u66F4\u65B0\uFF0C\u8BF7\u52FF\u56E0\u5EF6\u8FDF\u91CD\u590D\u70B9\u51FB\u3002",
    "Pending settings are submitted together on start; running settings are sent immediately. Cloud status normally refreshes every 60 seconds. Avoid repeated taps while waiting."
  ],
  idle: [
    "\u5F85\u673A\u65F6\u7A0B\u5E8F\u4E0E\u9636\u6BB5\u53EF\u80FD\u4FDD\u7559\u4E0A\u6B21\u503C\u3002",
    "Program and stage may retain the previous report while idle."
  ],
  confirm_start: [
    "\u542F\u52A8\u6240\u9009\u7A0B\u5E8F\uFF1F\u8BF7\u5148\u6838\u5BF9\u53C2\u6570\u5E76\u786E\u8BA4\u673A\u5668\u5DF2\u51C6\u5907\u597D\u3002",
    "Start the selected program? Check its parameters and prepare the appliance first."
  ],
  confirm_stop: [
    "\u505C\u6B62\u5F53\u524D\u7A0B\u5E8F\u5E76\u5173\u673A\uFF1F\u6B64\u64CD\u4F5C\u53EF\u80FD\u4E2D\u65AD\u6D17\u6DA4\u3002",
    "Stop the current program and power off? This may interrupt the wash."
  ],
  confirm_clean: [
    "\u542F\u52A8\u7B52\u6E05\u6D01\uFF1F\u8BF7\u5148\u786E\u8BA4\u7A7A\u7B52\u5E76\u6309\u673A\u5668\u8981\u6C42\u51C6\u5907\u3002",
    "Start drum cleaning? Empty the drum and prepare it as instructed by the appliance."
  ],
  entity: ["\u6D17\u8863\u673A\u72B6\u6001\u5B9E\u4F53", "Washer status entity"],
  title: ["\u5361\u7247\u540D\u79F0\uFF08\u53EF\u9009\uFF09", "Card name (optional)"],
  subtitle: ["\u526F\u6807\u9898\uFF0F\u533A\u57DF\uFF08\u53EF\u9009\uFF09", "Subtitle / area (optional)"],
  animation: ["\u6EDA\u7B52\u52A8\u753B", "Drum animation"],
  show_remaining: ["\u663E\u793A\u5269\u4F59\u65F6\u95F4", "Show remaining time"],
  show_settings: ["\u663E\u793A\u8BBE\u5907\u8BBE\u7F6E", "Show device settings"]
};
var MinijCard = class extends i4 {
  static styles = styles;
  static properties = {
    hass: { attribute: false },
    preview: { type: Boolean },
    _config: { state: true },
    _map: { state: true },
    _error: { state: true },
    _busy: { state: true },
    _feedback: { state: true },
    _dialog: { state: true }
  };
  constructor() {
    super();
    this._epoch = 0;
    this._feedback = "";
    this._busy = false;
    this._registry = [];
  }
  t(key) {
    return TEXT[key]?.[isChinese(this.hass) ? 0 : 1] ?? key;
  }
  setConfig(config) {
    if (config.entity && (typeof config.entity !== "string" || !config.entity.startsWith("sensor.")))
      throw new Error("MiniJ card requires a sensor entity");
    if (config.name != null && typeof config.name !== "string")
      throw new Error("name must be a string");
    if (config.subtitle != null && typeof config.subtitle !== "string")
      throw new Error("subtitle must be a string");
    for (const key of ["animation", "show_remaining", "show_settings"]) {
      if (config[key] != null && typeof config[key] !== "boolean")
        throw new Error(`${key} must be a boolean`);
    }
    this._config = {
      animation: true,
      show_remaining: true,
      show_settings: true,
      ...config
    };
    this._epoch++;
    this._busy = false;
    this._feedback = "";
    this._observation = null;
    this._resolveConfirmation?.(false);
    this._resolveConfirmation = null;
    this._dialog = null;
    this._map = null;
    this._error = null;
    if (this.hass) this._resolveMap();
  }
  connectedCallback() {
    super.connectedCallback();
    this._ensureRegistry();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._epoch++;
    this._unsubscribe?.();
    this._unsubscribe = null;
    this._connection = null;
    this._loading = false;
    this._busy = false;
    this._resolveConfirmation?.(false);
    this._resolveConfirmation = null;
    this._dialog = null;
  }
  willUpdate(changed) {
    if (changed.has("hass")) {
      this._ensureRegistry();
      const watch = this._observation;
      const state = watch && this.hass?.states[watch.entity];
      if (state && state !== watch.before && state.state === watch.expected) {
        this._feedback = "reported";
        this._observation = null;
      }
    }
  }
  updated() {
    for (const select of this.renderRoot.querySelectorAll(
      "select[data-entity]"
    )) {
      const state = this.hass?.states[select.dataset.entity];
      const value = state?.attributes.options?.includes(state.state) ? state.state : "";
      if (select.value !== value) select.value = value;
    }
  }
  _ensureRegistry() {
    if (!this.isConnected || !this.hass?.connection || this._connection === this.hass.connection)
      return;
    this._unsubscribe?.();
    this._unsubscribe = null;
    this._connection = this.hass.connection;
    this._map = null;
    this._registry = [];
    this._loadRegistry();
    const connection = this._connection;
    connection.subscribeEvents(() => this._loadRegistry(), "entity_registry_updated").then((unsubscribe) => {
      if (this.isConnected && this._connection === connection)
        this._unsubscribe = unsubscribe;
      else unsubscribe();
    }).catch(() => {
    });
  }
  async _loadRegistry() {
    const connection = this._connection;
    const sequence = (this._loadSequence ?? 0) + 1;
    this._loadSequence = sequence;
    this._loading = true;
    try {
      const entries = await this.hass.callWS({
        type: "config/entity_registry/list"
      });
      if (!this.isConnected || this._connection !== connection || sequence !== this._loadSequence)
        return;
      this._registry = entries;
      this._resolveMap();
    } catch {
      if (this.isConnected && this._connection === connection && sequence === this._loadSequence) {
        this._error = "registry";
        this._map = null;
      }
    } finally {
      if (sequence === this._loadSequence) {
        this._loading = false;
        this.requestUpdate();
      }
    }
  }
  _resolveMap() {
    if (!this._config?.entity) return;
    if (!this._registry.length && this._loading) return;
    try {
      this._map = discover(this._registry, this._config.entity);
      this._error = null;
    } catch {
      this._map = null;
      this._error = "invalid_device";
    }
  }
  _state(role) {
    return this.hass?.states[this._map?.roles[role]];
  }
  _disabled(role) {
    return role === "start" && this._state("program")?.attributes.parameter_context !== "pending" || this._busy || this.preview || !this.isConnected || !available(this._state("status")) || !(this._map?.roles[role]?.startsWith("button.") ? this._state(role) && this._state(role).state !== "unavailable" : this._map?.roles[role]?.startsWith("select.") ? selectable(this._state(role)) : available(this._state(role)));
  }
  _name() {
    if (this._config.name) return this._config.name;
    const device = this.hass?.devices?.[this._map?.deviceId];
    return device?.name_by_user || device?.name || this.t("name");
  }
  _subtitle() {
    if (this._config.subtitle !== void 0) return this._config.subtitle;
    const device = this.hass?.devices?.[this._map?.deviceId];
    return this.hass?.areas?.[device?.area_id]?.name ?? "";
  }
  _display(state) {
    return state ? this.hass.formatEntityState?.(state) ?? state.state : this.t("unknown");
  }
  _label(entry) {
    return entry.name || entry.original_name || this.hass?.states[entry.entity_id]?.attributes.friendly_name || this.t("unknown");
  }
  _showPanel() {
    const details = this.renderRoot.querySelector("details");
    if (details) {
      details.open = true;
      details.querySelector("select")?.focus();
    }
  }
  async _confirmation(role) {
    this._dialog = role;
    const result = new Promise((resolve) => {
      this._resolveConfirmation = resolve;
    });
    await this.updateComplete;
    if (!this.isConnected || this._dialog !== role) return result;
    const dialog = this.renderRoot.querySelector("dialog");
    dialog?.showModal();
    return result;
  }
  _finishConfirmation(value) {
    this.renderRoot.querySelector("dialog")?.close();
    this._dialog = null;
    this._resolveConfirmation?.(value);
    this._resolveConfirmation = null;
  }
  _pendingSignature() {
    return JSON.stringify(
      [
        this._state("program"),
        ...this._map.parameters.map(
          (entry) => this.hass.states[entry.entity_id]
        )
      ].map((state) => [
        state?.entity_id,
        state?.state,
        state?.attributes.options,
        state?.attributes.draft_revision
      ])
    );
  }
  _pendingUnsupported(entity) {
    return (entity === this._map.roles.program || this._map.parameters.some((entry) => entry.entity_id === entity)) && this.hass.states[entity]?.attributes.parameter_context !== "pending";
  }
  async _request(role, option) {
    if (this._dialog || this._disabled(role)) return;
    const epoch = this._epoch, entity = this._map.roles[role], program = this._pendingSignature(), status = this._state("status")?.state;
    if (["start", "stop", "clean"].includes(role) && !await this._confirmation(role))
      return;
    if (epoch !== this._epoch || this._disabled(role) || this._map.roles[role] !== entity || this._state("status")?.state !== status || role === "start" && this._pendingSignature() !== program) {
      this._feedback = "changed";
      return;
    }
    await this._send(entity, option, epoch);
  }
  async _send(entity, option, epoch = this._epoch) {
    if (this._busy || this.preview || !this.isConnected) return;
    const state = this.hass.states[entity], domain = entity.split(".")[0];
    if (!this._map || ![
      ...Object.values(this._map.roles),
      ...this._map.parameters.map((p4) => p4.entity_id),
      ...this._map.runningParameters.map((p4) => p4.entity_id)
    ].includes(entity))
      return;
    if (!(domain === "button" ? state && state.state !== "unavailable" : domain === "select" ? selectable(state) : available(state)) || !available(this._state("status")) || this._pendingUnsupported(entity))
      return;
    if (domain === "select" && !state.attributes.options?.includes(option)) {
      this._feedback = "changed";
      return;
    }
    const service = domain === "select" ? "select_option" : domain === "switch" ? state.state === "on" ? "turn_off" : "turn_on" : "press";
    const data = domain === "select" ? { entity_id: entity, option } : { entity_id: entity };
    const status = this._state("status");
    const role = Object.keys(this._map.roles).find(
      (key) => this._map.roles[key] === entity
    );
    const expected = domain === "select" ? option : domain === "switch" ? state.state === "on" ? "off" : "on" : {
      wake: "waiting",
      start: "working",
      pause: "paused",
      resume: "working",
      stop: "resting"
    }[role];
    this._busy = true;
    this._feedback = "sending";
    this._observation = null;
    try {
      await this.hass.callService(domain, service, data);
      if (epoch !== this._epoch || !this.isConnected) return;
      const draft = state.attributes.parameter_context === "pending";
      this._feedback = draft ? "draft" : "accepted";
      if (expected && !draft) {
        const observedEntity = domain === "button" ? this._map.roles.status : entity;
        const before = domain === "button" ? status : state;
        this._observation = { entity: observedEntity, expected, before };
        const current = this.hass.states[observedEntity];
        if (current && current !== before && current.state === expected) {
          this._feedback = "reported";
          this._observation = null;
        }
      }
    } catch {
      if (epoch === this._epoch && this.isConnected) this._feedback = "failed";
    } finally {
      if (epoch === this._epoch) this._busy = false;
    }
  }
  _select(entity, label) {
    const state = this.hass.states[entity];
    return b2`<label class="field"
      ><span>${label}</span
      ><select
        aria-label=${label}
        data-entity=${entity}
        ?disabled=${this._pendingUnsupported(entity) || this._busy || this.preview || !selectable(state) || !available(this._state("status"))}
        @change=${(e5) => this._send(entity, e5.target.value)}
      >
        ${!state?.attributes.options?.includes(state.state) ? b2`<option value="">${this.t("unknown")}</option>` : A}
        ${(state?.attributes.options ?? []).map((option) => b2`<option value=${option} ?selected=${state.state === option}>${option}</option>`)}
      </select></label
    >`;
  }
  render() {
    if (!this.hass || !this._config) return A;
    if (!this._config.entity)
      return b2`<ha-card class="empty">${this.t("configure")}</ha-card>`;
    if (!this._map)
      return b2`<ha-card class="empty" role="status"
        >${this.t(this._error ?? "loading")}</ha-card
      >`;
    const status = this._state("status"), value = status?.state, primary = primaryAction(value);
    const running = value === "working" && available(status);
    const time = remainingTime(value, this._state("remaining"));
    const summary = [
      "washWaterTemperature",
      "bleachWashTimes",
      "dryingCompoundOption"
    ].map(
      (code) => this._map.parameters.find(
        (e5) => e5.unique_id.endsWith(`_parameter_${code}`)
      )
    ).filter(Boolean);
    return b2`<ha-card
        ><div class="card ${this._config.animation ? "animate" : ""}">
          <header>
            <div class="heading">
              <h2>${this._name()}</h2>
              ${this._subtitle() ? b2`<p class="subtitle">${this._subtitle()}</p>` : A}
            </div>
            <button
              class="quiet"
              aria-label=${this.t("parameters")}
              @click=${this._showPanel}
            >
              ${icon("settings")}
            </button>
          </header>
          <section class="hero">
            ${appliance(running)}
            <div class="state">
              ${statusLabel(this.hass, status, isChinese(this.hass))}${["working", "paused"].includes(value) && available(this._state("process")) ? b2` · ${this._state("process").state}` : A}
            </div>
            ${this._config.show_remaining ? b2`<div class="time">${time ?? "\u2014"}</div>
                    <div class="time-label">${this.t("remaining")}</div>` : A}
            ${["resting", "waiting"].includes(value) ? b2`<p class="status-context">${this.t("idle")}</p>` : A}
          </section>
          <button class="program-row" @click=${this._showPanel}>
            <span>${this.t("pending")}</span
            ><span class="program-value"
              >${this._display(this._state("program"))}${icon("arrow")}</span
            >
          </button>
          <div class="summary">
            ${summary.slice(0, 3).map((entry) => b2`<span>${entry.unique_id.endsWith("_parameter_bleachWashTimes") ? this.t("rinse") + " " : ""}${this._display(this.hass.states[entry.entity_id])}</span>`)}
          </div>
          <div class="controls">
            ${primary !== "wake" ? b2`<button class="round" aria-label=${this.t("wake")} ?disabled=${this._disabled("wake")} @click=${() => this._request("wake")}>${icon("power")}</button>` : A}
            <button
              class="primary"
              ?disabled=${!primary || this._disabled(primary)}
              @click=${() => this._request(primary)}
            >
              ${icon(primary === "pause" ? "pause" : primary === "wake" ? "power" : "play")}${this._busy ? this.t("sending") : primary ? this.t(primary) : this.t("unknown")}
            </button>
            <button
              class="round"
              aria-label=${this.t("stop")}
              ?disabled=${this._disabled("stop")}
              @click=${() => this._request("stop")}
            >
              ${icon("stop")}
            </button>
          </div>
          ${this._feedback ? b2`<p class="feedback ${["failed", "changed"].includes(this._feedback) ? "error" : ""}" role="status" aria-live="polite">${this.t(this._feedback)}</p>` : A}
          ${this.preview ? b2`<p class="preview-note">${this.t("preview")}</p>` : A}
          <details>
            <summary>${this.t("parameters")}${icon("arrow")}</summary>
            <div class="panel">
              <p class="hint">${this.t("hint")}</p>
              ${this._state("program")?.attributes.parameter_context !== "pending" ? b2`<p class="hint">${this.t("update_backend")}</p>` : A}
              <h3>${this.t("pending_settings")}</h3>
              ${this._map.roles.program ? this._select(this._map.roles.program, this.t("pending")) : A}
              ${this._map.parameters.map((entry) => this._select(entry.entity_id, this._label(entry)))}
              ${this._map.runningParameters.some(
      (entry) => selectable(this.hass.states[entry.entity_id])
    ) ? b2`<h3>${this.t("running_settings")}</h3>
                      ${this._map.runningParameters.filter((entry) => selectable(this.hass.states[entry.entity_id])).map((entry) => this._select(entry.entity_id, this._label(entry)))}` : A}
              ${this._config.show_settings ? b2`<h3>${this.t("settings")}</h3>
                      ${["tone", "lock", "reminder", "trusteeship"].filter((role) => this._map.roles[role]).map((role) => b2`<label class="field"><span>${this.t(role)}</span><input type="checkbox" aria-label=${this.t(role)} .checked=${l3(this._state(role)?.state === "on")} ?disabled=${this._disabled(role)} @change=${() => this._request(role)} /></label>`)}
                      ${this._map.roles.threshold ? this._select(this._map.roles.threshold, this.t("threshold")) : A}
                      ${this._map.roles.clean ? b2`<button class="inline-action" ?disabled=${this._disabled("clean")} @click=${() => this._request("clean")}>${this.t("clean")}</button>` : A}` : A}
            </div>
          </details>
        </div></ha-card
      >
      ${this._dialog ? b2`<dialog
              @cancel=${(e5) => {
      e5.preventDefault();
      this._finishConfirmation(false);
    }}
            >
              <h3>${this.t(this._dialog)}</h3>
              <p>
                ${this._dialog === "start" ? b2`${this._display(this._state("program"))} · ` : A}${this.t(`confirm_${this._dialog}`)}
              </p>
              ${this._dialog === "start" ? b2`<ul>
                      ${this._map.parameters.map((entry) => b2`<li>${this._label(entry)}：${this._display(this.hass.states[entry.entity_id])}</li>`)}
                    </ul>` : A}
              <div class="buttons">
                <button @click=${() => this._finishConfirmation(false)}>
                  ${this.t("cancel")}</button
                ><button
                  class="confirm"
                  @click=${() => this._finishConfirmation(true)}
                >
                  ${this.t("confirm")}
                </button>
              </div>
            </dialog>` : A}`;
  }
  getCardSize() {
    return 13;
  }
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6 };
  }
  static getConfigElement() {
    return document.createElement("minij-card-editor");
  }
  static getStubConfig(hass) {
    const entity = Object.keys(hass.states).find(
      (id) => hass.entities?.[id]?.platform === "minij" && hass.states[id].attributes.device_class === "enum" && id.startsWith("sensor.")
    );
    return { entity };
  }
};
var MinijCardEditor = class extends i4 {
  static styles = styles;
  static properties = { hass: { attribute: false }, _config: { state: true } };
  setConfig(config) {
    this._config = { ...config };
  }
  _changed(key, value) {
    this._config = { ...this._config, [key]: value };
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true
      })
    );
  }
  render() {
    if (!this.hass || !this._config) return A;
    const t5 = (key) => TEXT[key][isChinese(this.hass) ? 0 : 1];
    const candidates = Object.values(this.hass.states).filter(
      (s4) => s4.entity_id.startsWith("sensor.") && s4.attributes.device_class === "enum" && this.hass.entities?.[s4.entity_id]?.platform === "minij"
    );
    return b2`<div class="panel">
      <label class="field"
        ><span>${t5("entity")}</span
        ><select
          aria-label=${t5("entity")}
          @change=${(e5) => this._changed("entity", e5.target.value)}
        >
          <option value="">—</option>
          ${candidates.map((s4) => b2`<option value=${s4.entity_id} ?selected=${s4.entity_id === this._config.entity}>${s4.attributes.friendly_name ?? s4.entity_id}</option>`)}
        </select></label
      >
      ${["name", "subtitle"].map((key) => b2`<label class="field"><span>${t5(key === "name" ? "title" : key)}</span><input type="text" aria-label=${t5(key === "name" ? "title" : key)} .value=${this._config[key] ?? ""} @change=${(e5) => this._changed(key, e5.target.value)} /></label>`)}
      ${["animation", "show_remaining", "show_settings"].map((key) => b2`<label class="field"><span>${t5(key)}</span><input type="checkbox" aria-label=${t5(key)} .checked=${this._config[key] !== false} @change=${(e5) => this._changed(key, e5.target.checked)} /></label>`)}
    </div>`;
  }
};
customElements.define("minij-card", MinijCard);
customElements.define("minij-card-editor", MinijCardEditor);
window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "minij-card",
  name: "MiniJ",
  description: "\u5C0F\u5409\u6D17\u8863\u673A \xB7 \u7A0B\u5E8F\u4E0E\u63A7\u5236 / MiniJ washer controls",
  preview: true,
  documentationURL: "https://github.com/ajaxjiang96/ha-minij/blob/main/docs/dashboard.md"
});
export {
  MinijCard,
  MinijCardEditor
};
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
lit-html/directive.js:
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

lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
