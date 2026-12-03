import * as e from "three";
import { BoxGeometry as t, BufferGeometry as n, CanvasTexture as r, Color as i, DoubleSide as a, Float32BufferAttribute as o, FogExp2 as s, Group as c, Line as l, LineBasicMaterial as u, MathUtils as d, Matrix4 as f, Mesh as p, MeshBasicMaterial as m, Object3D as h, PMREMGenerator as g, PlaneGeometry as _, Points as v, PointsMaterial as y, Quaternion as b, RingGeometry as x, Scene as S, Vector3 as C } from "three";
import { RoomEnvironment as w } from "hud/vendor/RoomEnvironment.js";
import { GLTFLoader as ee } from "hud/vendor/loaders/GLTFLoader.js";
import { mountAvatar as te } from "hud/avatar.js";
import { catalogs as ne, loadEquipment as re } from "hud/equipment.js";
// \0rolldown/runtime.js
var ie = Object.create, ae = Object.defineProperty, oe = Object.getOwnPropertyDescriptor, se = Object.getOwnPropertyNames, T = Object.getPrototypeOf, E = Object.prototype.hasOwnProperty, D = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), ce = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = se(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !E.call(e, s) && s !== n && ae(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = oe(t, s)) || r.enumerable
	});
	return e;
}, le = (e, t, n) => (n = e == null ? {} : ie(T(e)), ce(t || !e || !e.__esModule || !E.call(e, "default") ? ae(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), ue = /* @__PURE__ */ D(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, ee = Object.prototype.hasOwnProperty;
	function te(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function ne(e, t) {
		return te(e.type, t, e.props);
	}
	function re(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ie(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ae = /\/+/g;
	function oe(e, t) {
		return typeof e == "object" && e && e.key != null ? ie("" + e.key) : t.toString(36);
	}
	function se(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function T(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, T(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + oe(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(ae, "$&/") + "/"), T(o, r, i, "", function(e) {
			return e;
		})) : o != null && (re(o) && (o = ne(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ae, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + oe(a, u), c += T(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + oe(a, u++), c += T(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return T(se(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function E(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return T(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function D(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ce = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, le = {
		map: E,
		forEach: function(e, t, n) {
			E(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return E(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return E(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!re(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = le, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !ee.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return te(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) ee.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return te(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = re, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: D
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, ce);
		} catch (e) {
			ce(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.8";
})), de = /* @__PURE__ */ D(((e, t) => {
	t.exports = ue();
})), fe = /* @__PURE__ */ D(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, re());
			else {
				var t = n(l);
				t !== null && oe(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, ee = -1;
	function te() {
		return g ? !0 : !(e.unstable_now() - ee < w);
	}
	function ne() {
		if (g = !1, S) {
			var t = e.unstable_now();
			ee = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && oe(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? re() : S = !1;
			}
		}
	}
	var re;
	if (typeof y == "function") re = function() {
		y(ne);
	};
	else if (typeof MessageChannel < "u") {
		var ie = new MessageChannel(), ae = ie.port2;
		ie.port1.onmessage = ne, re = function() {
			ae.postMessage(null);
		};
	} else re = function() {
		_(ne, 0);
	};
	function oe(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, oe(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, re()))), r;
	}, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), pe = /* @__PURE__ */ D(((e, t) => {
	t.exports = fe();
})), me = /* @__PURE__ */ D(((e) => {
	var t = de();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = c(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = c(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.8";
})), he = /* @__PURE__ */ D(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = me();
})), ge = /* @__PURE__ */ D(((e) => {
	var t = pe(), n = de(), r = he();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var f = Object.assign, p = Symbol.for("react.element"), m = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), g = Symbol.for("react.fragment"), _ = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), y = Symbol.for("react.consumer"), b = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), S = Symbol.for("react.suspense"), C = Symbol.for("react.suspense_list"), w = Symbol.for("react.memo"), ee = Symbol.for("react.lazy"), te = Symbol.for("react.activity"), ne = Symbol.for("react.memo_cache_sentinel"), re = Symbol.iterator;
	function ie(e) {
		return typeof e != "object" || !e ? null : (e = re && e[re] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var ae = Symbol.for("react.client.reference");
	function oe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === ae ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case g: return "Fragment";
			case v: return "Profiler";
			case _: return "StrictMode";
			case S: return "Suspense";
			case C: return "SuspenseList";
			case te: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case h: return "Portal";
			case b: return e.displayName || "Context";
			case y: return (e._context.displayName || "Context") + ".Consumer";
			case x:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case w: return t = e.displayName || null, t === null ? oe(e.type) || "Memo" : t;
			case ee:
				t = e._payload, e = e._init;
				try {
					return oe(e(t));
				} catch {}
		}
		return null;
	}
	var se = Array.isArray, T = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, E = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, ce = [], le = -1;
	function ue(e) {
		return { current: e };
	}
	function fe(e) {
		0 > le || (e.current = ce[le], ce[le] = null, le--);
	}
	function me(e, t) {
		le++, ce[le] = e.current, e.current = t;
	}
	var ge = ue(null), _e = ue(null), ve = ue(null), ye = ue(null);
	function be(e, t) {
		switch (me(ve, t), me(_e, e), me(ge, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Gd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Gd(t), e = Kd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		fe(ge), me(ge, e);
	}
	function xe() {
		fe(ge), fe(_e), fe(ve);
	}
	function Se(e) {
		e.memoizedState !== null && me(ye, e);
		var t = ge.current, n = Kd(t, e.type);
		t !== n && (me(_e, e), me(ge, n));
	}
	function Ce(e) {
		_e.current === e && (fe(ge), fe(_e)), ye.current === e && (fe(ye), Qf._currentValue = D);
	}
	var O, we;
	function k(e) {
		if (O === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			O = t && t[1] || "", we = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + O + e + we;
	}
	var Te = !1;
	function Ee(e, t) {
		if (!e || Te) return "";
		Te = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Te = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? k(n) : "";
	}
	function De(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return k(e.type);
			case 16: return k("Lazy");
			case 13: return e.child !== t && t !== null ? k("Suspense Fallback") : k("Suspense");
			case 19: return k("SuspenseList");
			case 0:
			case 15: return Ee(e.type, !1);
			case 11: return Ee(e.type.render, !1);
			case 1: return Ee(e.type, !0);
			case 31: return k("Activity");
			default: return "";
		}
	}
	function Oe(e) {
		try {
			var t = "", n = null;
			do
				t += De(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var ke = Object.prototype.hasOwnProperty, Ae = t.unstable_scheduleCallback, je = t.unstable_cancelCallback, Me = t.unstable_shouldYield, Ne = t.unstable_requestPaint, Pe = t.unstable_now, Fe = t.unstable_getCurrentPriorityLevel, Ie = t.unstable_ImmediatePriority, Le = t.unstable_UserBlockingPriority, Re = t.unstable_NormalPriority, ze = t.unstable_LowPriority, Be = t.unstable_IdlePriority, Ve = t.log, He = t.unstable_setDisableYieldValue, Ue = null, We = null;
	function Ge(e) {
		if (typeof Ve == "function" && He(e), We && typeof We.setStrictMode == "function") try {
			We.setStrictMode(Ue, e);
		} catch {}
	}
	var Ke = Math.clz32 ? Math.clz32 : Ye, qe = Math.log, Je = Math.LN2;
	function Ye(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (qe(e) / Je | 0) | 0;
	}
	var Xe = 256, Ze = 262144, Qe = 4194304;
	function $e(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function et(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = $e(n))) : i = $e(o) : i = $e(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = $e(n))) : i = $e(o)) : i = $e(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function tt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function nt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function rt() {
		var e = Qe;
		return Qe <<= 1, !(Qe & 62914560) && (Qe = 4194304), e;
	}
	function it(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function at(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function ot(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ke(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && st(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function st(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ke(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function ct(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ke(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function lt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : ut(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function ut(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function dt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function ft() {
		var e = E.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function pt(e, t) {
		var n = E.p;
		try {
			return E.p = e, t();
		} finally {
			E.p = n;
		}
	}
	var mt = Math.random().toString(36).slice(2), ht = "__reactFiber$" + mt, gt = "__reactProps$" + mt, _t = "__reactContainer$" + mt, vt = "__reactEvents$" + mt, yt = "__reactListeners$" + mt, bt = "__reactHandles$" + mt, xt = "__reactResources$" + mt, St = "__reactMarker$" + mt;
	function Ct(e) {
		delete e[ht], delete e[gt], delete e[vt], delete e[yt], delete e[bt];
	}
	function wt(e) {
		var t = e[ht];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[_t] || n[ht]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[ht]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Tt(e) {
		if (e = e[ht] || e[_t]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Et(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Dt(e) {
		var t = e[xt];
		return t ||= e[xt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Ot(e) {
		e[St] = !0;
	}
	var kt = /* @__PURE__ */ new Set(), At = {};
	function jt(e, t) {
		Mt(e, t), Mt(e + "Capture", t);
	}
	function Mt(e, t) {
		for (At[e] = t, e = 0; e < t.length; e++) kt.add(t[e]);
	}
	var Nt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Pt = {}, Ft = {};
	function It(e) {
		return ke.call(Ft, e) ? !0 : ke.call(Pt, e) ? !1 : Nt.test(e) ? Ft[e] = !0 : (Pt[e] = !0, !1);
	}
	function Lt(e, t, n) {
		if (It(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, "" + n);
			}
		}
	}
	function Rt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function zt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function A(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Bt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Vt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Ht(e) {
		if (!e._valueTracker) {
			var t = Bt(e) ? "checked" : "value";
			e._valueTracker = Vt(e, t, "" + e[t]);
		}
	}
	function Ut(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Bt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function Wt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Gt = /[\n"\\]/g;
	function Kt(e) {
		return e.replace(Gt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function qt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + A(t)) : e.value !== "" + A(t) && (e.value = "" + A(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Yt(e, o, A(n)) : Yt(e, o, A(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + A(s) : e.removeAttribute("name");
	}
	function Jt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Ht(e);
				return;
			}
			n = n == null ? "" : "" + A(n), t = t == null ? n : "" + A(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Ht(e);
	}
	function Yt(e, t, n) {
		t === "number" && Wt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Xt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + A(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Zt(e, t, n) {
		t != null && (t = "" + A(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + A(n);
	}
	function Qt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (se(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = A(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Ht(e);
	}
	function $t(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var en = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function tn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || en.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function nn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && tn(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && tn(e, o, t[o]);
	}
	function rn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var an = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), on = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function sn(e) {
		return on.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function cn() {}
	var ln = null;
	function un(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var dn = null, fn = null;
	function pn(e) {
		var t = Tt(e);
		if (t && (e = t.stateNode)) {
			var n = e[gt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (qt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Kt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[gt] || null;
								if (!a) throw Error(i(90));
								qt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Ut(r);
					}
					break a;
				case "textarea":
					Zt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Xt(e, !!n.multiple, t, !1);
			}
		}
	}
	var mn = !1;
	function hn(e, t, n) {
		if (mn) return e(t, n);
		mn = !0;
		try {
			return e(t);
		} finally {
			if (mn = !1, (dn !== null || fn !== null) && (Du(), dn && (t = dn, e = fn, fn = dn = null, pn(t), e))) for (t = 0; t < e.length; t++) pn(e[t]);
		}
	}
	function gn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[gt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var _n = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, vn = !1;
	if (_n) try {
		var yn = {};
		Object.defineProperty(yn, "passive", { get: function() {
			vn = !0;
		} }), window.addEventListener("test", yn, yn), window.removeEventListener("test", yn, yn);
	} catch {
		vn = !1;
	}
	var bn = null, xn = null, Sn = null;
	function Cn() {
		if (Sn) return Sn;
		var e, t = xn, n = t.length, r, i = "value" in bn ? bn.value : bn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Sn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function wn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Tn() {
		return !0;
	}
	function En() {
		return !1;
	}
	function Dn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Tn : En, this.isPropagationStopped = En, this;
		}
		return f(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Tn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Tn);
			},
			persist: function() {},
			isPersistent: Tn
		}), t;
	}
	var On = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, kn = Dn(On), An = f({}, On, {
		view: 0,
		detail: 0
	}), jn = Dn(An), Mn, Nn, Pn, Fn = f({}, An, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Kn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Pn && (Pn && e.type === "mousemove" ? (Mn = e.screenX - Pn.screenX, Nn = e.screenY - Pn.screenY) : Nn = Mn = 0, Pn = e), Mn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : Nn;
		}
	}), In = Dn(Fn), Ln = Dn(f({}, Fn, { dataTransfer: 0 })), Rn = Dn(f({}, An, { relatedTarget: 0 })), zn = Dn(f({}, On, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Bn = Dn(f({}, On, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), Vn = Dn(f({}, On, { data: 0 })), Hn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, Un = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, Wn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Gn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Wn[e]) ? !!t[e] : !1;
	}
	function Kn() {
		return Gn;
	}
	var qn = Dn(f({}, An, {
		key: function(e) {
			if (e.key) {
				var t = Hn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = wn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Un[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Kn,
		charCode: function(e) {
			return e.type === "keypress" ? wn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? wn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Jn = Dn(f({}, Fn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), Yn = Dn(f({}, An, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Kn
	})), Xn = Dn(f({}, On, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Zn = Dn(f({}, Fn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Qn = Dn(f({}, On, {
		newState: 0,
		oldState: 0
	})), $n = [
		9,
		13,
		27,
		32
	], er = _n && "CompositionEvent" in window, tr = null;
	_n && "documentMode" in document && (tr = document.documentMode);
	var nr = _n && "TextEvent" in window && !tr, rr = _n && (!er || tr && 8 < tr && 11 >= tr), ir = " ", ar = !1;
	function or(e, t) {
		switch (e) {
			case "keyup": return $n.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function sr(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var cr = !1;
	function lr(e, t) {
		switch (e) {
			case "compositionend": return sr(t);
			case "keypress": return t.which === 32 ? (ar = !0, ir) : null;
			case "textInput": return e = t.data, e === ir && ar ? null : e;
			default: return null;
		}
	}
	function ur(e, t) {
		if (cr) return e === "compositionend" || !er && or(e, t) ? (e = Cn(), Sn = xn = bn = null, cr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return rr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var dr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function fr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!dr[e.type] : t === "textarea";
	}
	function pr(e, t, n, r) {
		dn ? fn ? fn.push(r) : fn = [r] : dn = r, t = Ad(t, "onChange"), 0 < t.length && (n = new kn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var mr = null, hr = null;
	function gr(e) {
		wd(e, 0);
	}
	function _r(e) {
		if (Ut(Et(e))) return e;
	}
	function vr(e, t) {
		if (e === "change") return t;
	}
	var yr = !1;
	if (_n) {
		var br;
		if (_n) {
			var xr = "oninput" in document;
			if (!xr) {
				var Sr = document.createElement("div");
				Sr.setAttribute("oninput", "return;"), xr = typeof Sr.oninput == "function";
			}
			br = xr;
		} else br = !1;
		yr = br && (!document.documentMode || 9 < document.documentMode);
	}
	function Cr() {
		mr && (mr.detachEvent("onpropertychange", wr), hr = mr = null);
	}
	function wr(e) {
		if (e.propertyName === "value" && _r(hr)) {
			var t = [];
			pr(t, hr, e, un(e)), hn(gr, t);
		}
	}
	function Tr(e, t, n) {
		e === "focusin" ? (Cr(), mr = t, hr = n, mr.attachEvent("onpropertychange", wr)) : e === "focusout" && Cr();
	}
	function Er(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return _r(hr);
	}
	function Dr(e, t) {
		if (e === "click") return _r(t);
	}
	function Or(e, t) {
		if (e === "input" || e === "change") return _r(t);
	}
	function kr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Ar = typeof Object.is == "function" ? Object.is : kr;
	function jr(e, t) {
		if (Ar(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!ke.call(t, i) || !Ar(e[i], t[i])) return !1;
		}
		return !0;
	}
	function Mr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Nr(e, t) {
		var n = Mr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = Mr(n);
		}
	}
	function Pr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Pr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Fr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Wt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Wt(e.document);
		}
		return t;
	}
	function Ir(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Lr = _n && "documentMode" in document && 11 >= document.documentMode, Rr = null, zr = null, Br = null, Vr = !1;
	function Hr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Vr || Rr == null || Rr !== Wt(r) || (r = Rr, "selectionStart" in r && Ir(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Br && jr(Br, r) || (Br = r, r = Ad(zr, "onSelect"), 0 < r.length && (t = new kn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Rr)));
	}
	function Ur(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Wr = {
		animationend: Ur("Animation", "AnimationEnd"),
		animationiteration: Ur("Animation", "AnimationIteration"),
		animationstart: Ur("Animation", "AnimationStart"),
		transitionrun: Ur("Transition", "TransitionRun"),
		transitionstart: Ur("Transition", "TransitionStart"),
		transitioncancel: Ur("Transition", "TransitionCancel"),
		transitionend: Ur("Transition", "TransitionEnd")
	}, Gr = {}, Kr = {};
	_n && (Kr = document.createElement("div").style, "AnimationEvent" in window || (delete Wr.animationend.animation, delete Wr.animationiteration.animation, delete Wr.animationstart.animation), "TransitionEvent" in window || delete Wr.transitionend.transition);
	function qr(e) {
		if (Gr[e]) return Gr[e];
		if (!Wr[e]) return e;
		var t = Wr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Kr) return Gr[e] = t[n];
		return e;
	}
	var Jr = qr("animationend"), Yr = qr("animationiteration"), Xr = qr("animationstart"), Zr = qr("transitionrun"), Qr = qr("transitionstart"), $r = qr("transitioncancel"), ei = qr("transitionend"), ti = /* @__PURE__ */ new Map(), ni = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	ni.push("scrollEnd");
	function ri(e, t) {
		ti.set(e, t), jt(t, [e]);
	}
	var ii = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ai = [], oi = 0, si = 0;
	function ci() {
		for (var e = oi, t = si = oi = 0; t < e;) {
			var n = ai[t];
			ai[t++] = null;
			var r = ai[t];
			ai[t++] = null;
			var i = ai[t];
			ai[t++] = null;
			var a = ai[t];
			if (ai[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && di(n, i, a);
		}
	}
	function j(e, t, n, r) {
		ai[oi++] = e, ai[oi++] = t, ai[oi++] = n, ai[oi++] = r, si |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function li(e, t, n, r) {
		return j(e, t, n, r), fi(e);
	}
	function ui(e, t) {
		return j(e, null, null, t), fi(e);
	}
	function di(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ke(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function fi(e) {
		if (50 < yu) throw yu = 0, U = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var pi = {};
	function mi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function hi(e, t, n, r) {
		return new mi(e, t, n, r);
	}
	function gi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function _i(e, t) {
		var n = e.alternate;
		return n === null ? (n = hi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function vi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function yi(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") gi(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, ge.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case te: return e = hi(31, n, t, a), e.elementType = te, e.lanes = o, e;
			case g: return bi(n.children, a, o, t);
			case _:
				s = 8, a |= 24;
				break;
			case v: return e = hi(12, n, t, a | 2), e.elementType = v, e.lanes = o, e;
			case S: return e = hi(13, n, t, a), e.elementType = S, e.lanes = o, e;
			case C: return e = hi(19, n, t, a), e.elementType = C, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case b:
						s = 10;
						break a;
					case y:
						s = 9;
						break a;
					case x:
						s = 11;
						break a;
					case w:
						s = 14;
						break a;
					case ee:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = hi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function bi(e, t, n, r) {
		return e = hi(7, e, r, t), e.lanes = n, e;
	}
	function xi(e, t, n) {
		return e = hi(6, e, null, t), e.lanes = n, e;
	}
	function Si(e) {
		var t = hi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Ci(e, t, n) {
		return t = hi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var wi = /* @__PURE__ */ new WeakMap();
	function Ti(e, t) {
		if (typeof e == "object" && e) {
			var n = wi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: Oe(t)
			}, wi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: Oe(t)
		};
	}
	var Ei = [], Di = 0, Oi = null, ki = 0, Ai = [], ji = 0, Mi = null, Ni = 1, Pi = "";
	function Fi(e, t) {
		Ei[Di++] = ki, Ei[Di++] = Oi, Oi = e, ki = t;
	}
	function Ii(e, t, n) {
		Ai[ji++] = Ni, Ai[ji++] = Pi, Ai[ji++] = Mi, Mi = e;
		var r = Ni;
		e = Pi;
		var i = 32 - Ke(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ke(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, Ni = 1 << 32 - Ke(t) + i | n << i | r, Pi = a + e;
		} else Ni = 1 << a | n << i | r, Pi = e;
	}
	function Li(e) {
		e.return !== null && (Fi(e, 1), Ii(e, 1, 0));
	}
	function Ri(e) {
		for (; e === Oi;) Oi = Ei[--Di], Ei[Di] = null, ki = Ei[--Di], Ei[Di] = null;
		for (; e === Mi;) Mi = Ai[--ji], Ai[ji] = null, Pi = Ai[--ji], Ai[ji] = null, Ni = Ai[--ji], Ai[ji] = null;
	}
	function zi(e, t) {
		Ai[ji++] = Ni, Ai[ji++] = Pi, Ai[ji++] = Mi, Ni = t.id, Pi = t.overflow, Mi = e;
	}
	var Bi = null, Vi = null, M = !1, Hi = null, Ui = !1, Wi = Error(i(519));
	function Gi(e) {
		throw Zi(Ti(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Wi;
	}
	function Ki(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ht] = e, t[gt] = r, n) {
			case "dialog":
				q("cancel", t), q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < Sd.length; n++) q(Sd[n], t);
				break;
			case "source":
				q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				q("error", t), q("load", t);
				break;
			case "details":
				q("toggle", t);
				break;
			case "input":
				q("invalid", t), Jt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				q("invalid", t);
				break;
			case "textarea": q("invalid", t), Qt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Id(t.textContent, n) ? (r.popover != null && (q("beforetoggle", t), q("toggle", t)), r.onScroll != null && q("scroll", t), r.onScrollEnd != null && q("scrollend", t), r.onClick != null && (t.onclick = cn), t = !0) : t = !1, t || Gi(e, !0);
	}
	function qi(e) {
		for (Bi = e.return; Bi;) switch (Bi.tag) {
			case 5:
			case 31:
			case 13:
				Ui = !1;
				return;
			case 27:
			case 3:
				Ui = !0;
				return;
			default: Bi = Bi.return;
		}
	}
	function Ji(e) {
		if (e !== Bi) return !1;
		if (!M) return qi(e), M = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || qd(e.type, e.memoizedProps)), n = !n), n && Vi && Gi(e), qi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Vi = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			Vi = uf(e);
		} else t === 27 ? (t = Vi, Zd(e.type) ? (e = lf, lf = null, Vi = e) : Vi = t) : Vi = Bi ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Yi() {
		Vi = Bi = null, M = !1;
	}
	function Xi() {
		var e = Hi;
		return e !== null && (au === null ? au = e : au.push.apply(au, e), Hi = null), e;
	}
	function Zi(e) {
		Hi === null ? Hi = [e] : Hi.push(e);
	}
	var Qi = ue(null), $i = null, ea = null;
	function ta(e, t, n) {
		me(Qi, t._currentValue), t._currentValue = n;
	}
	function na(e) {
		e._currentValue = Qi.current, fe(Qi);
	}
	function ra(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ia(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ra(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ra(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function aa(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Ar(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === ye.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && ia(t, e, n, r), t.flags |= 262144;
	}
	function oa(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Ar(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function sa(e) {
		$i = e, ea = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function ca(e) {
		return ua($i, e);
	}
	function la(e, t) {
		return $i === null && sa(e), ua(e, t);
	}
	function ua(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, ea === null) {
			if (e === null) throw Error(i(308));
			ea = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else ea = ea.next = t;
		return n;
	}
	var da = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, fa = t.unstable_scheduleCallback, pa = t.unstable_NormalPriority, ma = {
		$$typeof: b,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ha() {
		return {
			controller: new da(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ga(e) {
		e.refCount--, e.refCount === 0 && fa(pa, function() {
			e.controller.abort();
		});
	}
	var _a = null, va = 0, ya = 0, ba = null;
	function xa(e, t) {
		if (_a === null) {
			var n = _a = [];
			va = 0, ya = gd(), ba = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return va++, t.then(Sa, Sa), t;
	}
	function Sa() {
		if (--va === 0 && _a !== null) {
			ba !== null && (ba.status = "fulfilled");
			var e = _a;
			_a = null, ya = 0, ba = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function Ca(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var wa = T.S;
	T.S = function(e, t) {
		cu = Pe(), typeof t == "object" && t && typeof t.then == "function" && xa(e, t), wa !== null && wa(e, t);
	};
	var Ta = ue(null);
	function Ea() {
		var e = Ta.current;
		return e === null ? Kl.pooledCache : e;
	}
	function Da(e, t) {
		t === null ? me(Ta, Ta.current) : me(Ta, t.pool);
	}
	function Oa() {
		var e = Ea();
		return e === null ? null : {
			parent: ma._currentValue,
			pool: e
		};
	}
	var ka = Error(i(460)), Aa = Error(i(474)), ja = Error(i(542)), Ma = { then: function() {} };
	function Na(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Pa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(cn, cn), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ra(e), e;
			default:
				if (typeof t.status == "string") t.then(cn, cn);
				else {
					if (e = Kl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ra(e), e;
				}
				throw Ia = t, ka;
		}
	}
	function Fa(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Ia = e, ka) : e;
		}
	}
	var Ia = null;
	function La() {
		if (Ia === null) throw Error(i(459));
		var e = Ia;
		return Ia = null, e;
	}
	function Ra(e) {
		if (e === ka || e === ja) throw Error(i(483));
	}
	var za = null, Ba = 0;
	function Va(e) {
		var t = Ba;
		return Ba += 1, za === null && (za = []), Pa(za, e, t);
	}
	function Ha(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Ua(e, t) {
		throw t.$$typeof === p ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Wa(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = _i(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = xi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === g ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === ee && Fa(i) === t.type) ? (t = a(t, n.props), Ha(t, n), t.return = e, t) : (t = yi(n.type, n.key, n.props, null, e.mode, r), Ha(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Ci(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = bi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = xi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case m: return n = yi(t.type, t.key, t.props, null, e.mode, n), Ha(n, t), n.return = e, n;
					case h: return t = Ci(t, e.mode, n), t.return = e, t;
					case ee: return t = Fa(t), f(e, t, n);
				}
				if (se(t) || ie(t)) return t = bi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, Va(t), n);
				if (t.$$typeof === b) return f(e, la(e, t), n);
				Ua(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case m: return n.key === i ? l(e, t, n, r) : null;
					case h: return n.key === i ? u(e, t, n, r) : null;
					case ee: return n = Fa(n), p(e, t, n, r);
				}
				if (se(n) || ie(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, Va(n), r);
				if (n.$$typeof === b) return p(e, t, la(e, n), r);
				Ua(e, n);
			}
			return null;
		}
		function _(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case m: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case h: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case ee: return r = Fa(r), _(e, t, n, r, i);
				}
				if (se(r) || ie(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return _(e, t, n, Va(r), i);
				if (r.$$typeof === b) return _(e, t, n, la(t, r), i);
				Ua(t, r);
			}
			return null;
		}
		function v(i, a, s, c) {
			for (var l = null, u = null, d = a, m = a = 0, h = null; d !== null && m < s.length; m++) {
				d.index > m ? (h = d, d = null) : h = d.sibling;
				var g = p(i, d, s[m], c);
				if (g === null) {
					d === null && (d = h);
					break;
				}
				e && d && g.alternate === null && t(i, d), a = o(g, a, m), u === null ? l = g : u.sibling = g, u = g, d = h;
			}
			if (m === s.length) return n(i, d), M && Fi(i, m), l;
			if (d === null) {
				for (; m < s.length; m++) d = f(i, s[m], c), d !== null && (a = o(d, a, m), u === null ? l = d : u.sibling = d, u = d);
				return M && Fi(i, m), l;
			}
			for (d = r(d); m < s.length; m++) h = _(d, i, m, s[m], c), h !== null && (e && h.alternate !== null && d.delete(h.key === null ? m : h.key), a = o(h, a, m), u === null ? l = h : u.sibling = h, u = h);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), M && Fi(i, m), l;
		}
		function y(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, m = s, h = s = 0, g = null, v = c.next(); m !== null && !v.done; h++, v = c.next()) {
				m.index > h ? (g = m, m = null) : g = m.sibling;
				var y = p(a, m, v.value, l);
				if (y === null) {
					m === null && (m = g);
					break;
				}
				e && m && y.alternate === null && t(a, m), s = o(y, s, h), d === null ? u = y : d.sibling = y, d = y, m = g;
			}
			if (v.done) return n(a, m), M && Fi(a, h), u;
			if (m === null) {
				for (; !v.done; h++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, h), d === null ? u = v : d.sibling = v, d = v);
				return M && Fi(a, h), u;
			}
			for (m = r(m); !v.done; h++, v = c.next()) v = _(m, a, h, v.value, l), v !== null && (e && v.alternate !== null && m.delete(v.key === null ? h : v.key), s = o(v, s, h), d === null ? u = v : d.sibling = v, d = v);
			return e && m.forEach(function(e) {
				return t(a, e);
			}), M && Fi(a, h), u;
		}
		function x(e, r, o, c) {
			if (typeof o == "object" && o && o.type === g && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case m:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === g) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === ee && Fa(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ha(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === g ? (c = bi(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = yi(o.type, o.key, o.props, null, e.mode, c), Ha(c, o), c.return = e, e = c);
						}
						return s(e);
					case h:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Ci(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case ee: return o = Fa(o), x(e, r, o, c);
				}
				if (se(o)) return v(e, r, o, c);
				if (ie(o)) {
					if (l = ie(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), y(e, r, o, c);
				}
				if (typeof o.then == "function") return x(e, r, Va(o), c);
				if (o.$$typeof === b) return x(e, r, la(e, o), c);
				Ua(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = xi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ba = 0;
				var i = x(e, t, n, r);
				return za = null, i;
			} catch (t) {
				if (t === ka || t === ja) throw t;
				var a = hi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ga = Wa(!0), Ka = Wa(!1), qa = !1;
	function Ja(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Ya(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Xa(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Za(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, z & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = fi(e), di(e, null, n), t;
		}
		return j(e, r, t, n), fi(e);
	}
	function Qa(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n);
		}
	}
	function $a(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var eo = !1;
	function to() {
		if (eo) {
			var e = ba;
			if (e !== null) throw e;
		}
	}
	function no(e, t, n, r) {
		eo = !1;
		var i = e.updateQueue;
		qa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var p = s.lane & -536870913, m = p !== s.lane;
				if (m ? (V & p) === p : (r & p) === p) {
					p !== 0 && p === ya && (eo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var h = e, g = s;
						p = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (h = g.payload, typeof h == "function") {
									d = h.call(_, d, p);
									break a;
								}
								d = h;
								break a;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, p = typeof h == "function" ? h.call(_, d, p) : h, p == null) break a;
								d = f({}, d, p);
								break a;
							case 2: qa = !0;
						}
					}
					p = s.callback, p !== null && (e.flags |= 64, m && (e.flags |= 8192), m = i.callbacks, m === null ? i.callbacks = [p] : m.push(p));
				} else m = {
					lane: p,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = m, c = d) : u = u.next = m, o |= p;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), $l |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function ro(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function io(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) ro(n[e], t);
	}
	var ao = ue(null), N = ue(0);
	function oo(e, t) {
		e = Ql, me(N, e), me(ao, t), Ql = e | t.baseLanes;
	}
	function so() {
		me(N, Ql), me(ao, ao.current);
	}
	function co() {
		Ql = N.current, fe(ao), fe(N);
	}
	var lo = ue(null), uo = null;
	function fo(e) {
		var t = e.alternate;
		me(_o, _o.current & 1), me(lo, e), uo === null && (t === null || ao.current !== null || t.memoizedState !== null) && (uo = e);
	}
	function po(e) {
		me(_o, _o.current), me(lo, e), uo === null && (uo = e);
	}
	function mo(e) {
		e.tag === 22 ? (me(_o, _o.current), me(lo, e), uo === null && (uo = e)) : ho(e);
	}
	function ho() {
		me(_o, _o.current), me(lo, lo.current);
	}
	function go(e) {
		fe(lo), uo === e && (uo = null), fe(_o);
	}
	var _o = ue(0);
	function vo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var yo = 0, P = null, F = null, bo = null, xo = !1, So = !1, Co = !1, wo = 0, To = 0, Eo = null, I = 0;
	function Do() {
		throw Error(i(321));
	}
	function Oo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Ar(e[n], t[n])) return !1;
		return !0;
	}
	function ko(e, t, n, r, i, a) {
		return yo = a, P = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? Gs : Ks, Co = !1, a = n(r, i), Co = !1, So && (a = jo(t, n, r, i)), Ao(e), a;
	}
	function Ao(e) {
		T.H = Ws;
		var t = F !== null && F.next !== null;
		if (yo = 0, bo = F = P = null, xo = !1, To = 0, Eo = null, t) throw Error(i(300));
		e === null || lc || (e = e.dependencies, e !== null && oa(e) && (lc = !0));
	}
	function jo(e, t, n, r) {
		P = e;
		var a = 0;
		do {
			if (So && (Eo = null), To = 0, So = !1, 25 <= a) throw Error(i(301));
			if (a += 1, bo = F = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			T.H = qs, o = t(n, r);
		} while (So);
		return o;
	}
	function Mo() {
		var e = T.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? zo(t) : t, e = e.useState()[0], (F === null ? null : F.memoizedState) !== e && (P.flags |= 1024), t;
	}
	function No() {
		var e = wo !== 0;
		return wo = 0, e;
	}
	function Po(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Fo(e) {
		if (xo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			xo = !1;
		}
		yo = 0, bo = F = P = null, So = !1, To = wo = 0, Eo = null;
	}
	function Io() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return bo === null ? P.memoizedState = bo = e : bo = bo.next = e, bo;
	}
	function Lo() {
		if (F === null) {
			var e = P.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = F.next;
		var t = bo === null ? P.memoizedState : bo.next;
		if (t !== null) bo = t, F = e;
		else {
			if (e === null) throw P.alternate === null ? Error(i(467)) : Error(i(310));
			F = e, e = {
				memoizedState: F.memoizedState,
				baseState: F.baseState,
				baseQueue: F.baseQueue,
				queue: F.queue,
				next: null
			}, bo === null ? P.memoizedState = bo = e : bo = bo.next = e;
		}
		return bo;
	}
	function Ro() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function zo(e) {
		var t = To;
		return To += 1, Eo === null && (Eo = []), e = Pa(Eo, e, t), t = P, (bo === null ? t.memoizedState : bo.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? Gs : Ks), e;
	}
	function Bo(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return zo(e);
			if (e.$$typeof === b) return ca(e);
		}
		throw Error(i(438, String(e)));
	}
	function Vo(e) {
		var t = null, n = P.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = P.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Ro(), P.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ne;
		return t.index++, n;
	}
	function Ho(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Uo(e) {
		return Wo(Lo(), F, e);
	}
	function Wo(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (yo & f) === f : (V & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === ya && (d = !0);
					else if ((yo & p) === p) {
						u = u.next, p === ya && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, P.lanes |= p, $l |= p;
					f = u.action, Co && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, P.lanes |= f, $l |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Ar(o, e.memoizedState) && (lc = !0, d && (n = ba, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Go(e) {
		var t = Lo(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Ar(o, t.memoizedState) || (lc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Ko(e, t, n) {
		var r = P, a = Lo(), o = M;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Ar((F || a).memoizedState, n);
		if (s && (a.memoizedState = n, lc = !0), a = a.queue, gs(Yo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || bo !== null && bo.memoizedState.tag & 1) {
			if (r.flags |= 2048, ds(9, { destroy: void 0 }, Jo.bind(null, r, a, n, t), null), Kl === null) throw Error(i(349));
			o || yo & 127 || qo(r, t, n);
		}
		return n;
	}
	function qo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = P.updateQueue, t === null ? (t = Ro(), P.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Jo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Xo(t) && Zo(e);
	}
	function Yo(e, t, n) {
		return n(function() {
			Xo(t) && Zo(e);
		});
	}
	function Xo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Ar(e, n);
		} catch {
			return !0;
		}
	}
	function Zo(e) {
		var t = ui(e, 2);
		t !== null && Su(t, e, 2);
	}
	function L(e) {
		var t = Io();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), Co) {
				Ge(!0);
				try {
					n();
				} finally {
					Ge(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Ho,
			lastRenderedState: e
		}, t;
	}
	function Qo(e, t, n, r) {
		return e.baseState = n, Wo(e, F, typeof r == "function" ? r : Ho);
	}
	function $o(e, t, n, r, a) {
		if (Vs(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			T.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, es(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function es(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = T.T, o = {};
			T.T = o;
			try {
				var s = n(i, r), c = T.S;
				c !== null && c(o, s), ts(e, t, s);
			} catch (n) {
				rs(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), T.T = a;
			}
		} else try {
			a = n(i, r), ts(e, t, a);
		} catch (n) {
			rs(e, t, n);
		}
	}
	function ts(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ns(e, t, n);
		}, function(n) {
			return rs(e, t, n);
		}) : ns(e, t, n);
	}
	function ns(e, t, n) {
		t.status = "fulfilled", t.value = n, is(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, es(e, n)));
	}
	function rs(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, is(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function is(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function as(e, t) {
		return t;
	}
	function os(e, t) {
		if (M) {
			var n = Kl.formState;
			if (n !== null) {
				a: {
					var r = P;
					if (M) {
						if (Vi) {
							b: {
								for (var i = Vi, a = Ui; i.nodeType !== 8;) if (!a || (i = cf(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								Vi = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Gi(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Io(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: as,
			lastRenderedState: t
		}, n.queue = r, n = Rs.bind(null, P, r), r.dispatch = n, r = L(!1), a = Bs.bind(null, P, !1, r.queue), r = Io(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = $o.bind(null, P, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function ss(e) {
		return cs(Lo(), F, e);
	}
	function cs(e, t, n) {
		if (t = Wo(e, t, as)[0], e = Uo(Ho)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = zo(t);
		} catch (e) {
			throw e === ka ? ja : e;
		}
		else r = t;
		t = Lo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (P.flags |= 2048, ds(9, { destroy: void 0 }, ls.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ls(e, t) {
		e.action = t;
	}
	function us(e) {
		var t = Lo(), n = F;
		if (n !== null) return cs(t, n, e);
		Lo(), t = t.memoizedState, n = Lo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ds(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = P.updateQueue, t === null && (t = Ro(), P.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function fs() {
		return Lo().memoizedState;
	}
	function ps(e, t, n, r) {
		var i = Io();
		P.flags |= e, i.memoizedState = ds(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ms(e, t, n, r) {
		var i = Lo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		F !== null && r !== null && Oo(r, F.memoizedState.deps) ? i.memoizedState = ds(t, a, n, r) : (P.flags |= e, i.memoizedState = ds(1 | t, a, n, r));
	}
	function hs(e, t) {
		ps(8390656, 8, e, t);
	}
	function gs(e, t) {
		ms(2048, 8, e, t);
	}
	function _s(e) {
		P.flags |= 4;
		var t = P.updateQueue;
		if (t === null) t = Ro(), P.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function vs(e) {
		var t = Lo().memoizedState;
		return _s({
			ref: t,
			nextImpl: e
		}), function() {
			if (z & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ys(e, t) {
		return ms(4, 2, e, t);
	}
	function bs(e, t) {
		return ms(4, 4, e, t);
	}
	function xs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function Ss(e, t, n) {
		n = n == null ? null : n.concat([e]), ms(4, 4, xs.bind(null, t, e), n);
	}
	function Cs() {}
	function ws(e, t) {
		var n = Lo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Oo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function Ts(e, t) {
		var n = Lo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Oo(t, r[1])) return r[0];
		if (r = e(), Co) {
			Ge(!0);
			try {
				e();
			} finally {
				Ge(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Es(e, t, n) {
		return n === void 0 || yo & 1073741824 && !(V & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = xu(), P.lanes |= e, $l |= e, n);
	}
	function Ds(e, t, n, r) {
		return Ar(n, t) ? n : ao.current === null ? !(yo & 42) || yo & 1073741824 && !(V & 261930) ? (lc = !0, e.memoizedState = n) : (e = xu(), P.lanes |= e, $l |= e, t) : (e = Es(e, n, r), Ar(e, t) || (lc = !0), e);
	}
	function Os(e, t, n, r, i) {
		var a = E.p;
		E.p = a !== 0 && 8 > a ? a : 8;
		var o = T.T, s = {};
		T.T = s, Bs(e, !1, t, n);
		try {
			var c = i(), l = T.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? zs(e, t, Ca(c, r), bu(e)) : zs(e, t, r, bu(e));
		} catch (n) {
			zs(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, bu());
		} finally {
			E.p = a, o !== null && s.types !== null && (o.types = s.types), T.T = o;
		}
	}
	function ks() {}
	function As(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = js(e).queue;
		Os(e, a, t, D, n === null ? ks : function() {
			return Ms(e), n(r);
		});
	}
	function js(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: D,
			baseState: D,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Ho,
				lastRenderedState: D
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Ho,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Ms(e) {
		var t = js(e);
		t.next === null && (t = e.alternate.memoizedState), zs(e, t.next.queue, {}, bu());
	}
	function Ns() {
		return ca(Qf);
	}
	function Ps() {
		return Lo().memoizedState;
	}
	function Fs() {
		return Lo().memoizedState;
	}
	function Is(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = bu();
					e = Xa(n);
					var r = Za(t, e, n);
					r !== null && (Su(r, t, n), Qa(r, t, n)), t = { cache: ha() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Ls(e, t, n) {
		var r = bu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Vs(e) ? Hs(t, n) : (n = li(e, t, n, r), n !== null && (Su(n, e, r), Us(n, t, r)));
	}
	function Rs(e, t, n) {
		zs(e, t, n, bu());
	}
	function zs(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Vs(e)) Hs(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Ar(s, o)) return j(e, t, i, 0), Kl === null && ci(), !1;
			} catch {}
			if (n = li(e, t, i, r), n !== null) return Su(n, e, r), Us(n, t, r), !0;
		}
		return !1;
	}
	function Bs(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: gd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Vs(e)) {
			if (t) throw Error(i(479));
		} else t = li(e, n, r, 2), t !== null && Su(t, e, 2);
	}
	function Vs(e) {
		var t = e.alternate;
		return e === P || t !== null && t === P;
	}
	function Hs(e, t) {
		So = xo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Us(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n);
		}
	}
	var Ws = {
		readContext: ca,
		use: Bo,
		useCallback: Do,
		useContext: Do,
		useEffect: Do,
		useImperativeHandle: Do,
		useLayoutEffect: Do,
		useInsertionEffect: Do,
		useMemo: Do,
		useReducer: Do,
		useRef: Do,
		useState: Do,
		useDebugValue: Do,
		useDeferredValue: Do,
		useTransition: Do,
		useSyncExternalStore: Do,
		useId: Do,
		useHostTransitionStatus: Do,
		useFormState: Do,
		useActionState: Do,
		useOptimistic: Do,
		useMemoCache: Do,
		useCacheRefresh: Do
	};
	Ws.useEffectEvent = Do;
	var Gs = {
		readContext: ca,
		use: Bo,
		useCallback: function(e, t) {
			return Io().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: ca,
		useEffect: hs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), ps(4194308, 4, xs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return ps(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			ps(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Io();
			t = t === void 0 ? null : t;
			var r = e();
			if (Co) {
				Ge(!0);
				try {
					e();
				} finally {
					Ge(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Io();
			if (n !== void 0) {
				var i = n(t);
				if (Co) {
					Ge(!0);
					try {
						n(t);
					} finally {
						Ge(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Ls.bind(null, P, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Io();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = L(e);
			var t = e.queue, n = Rs.bind(null, P, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Cs,
		useDeferredValue: function(e, t) {
			return Es(Io(), e, t);
		},
		useTransition: function() {
			var e = L(!1);
			return e = Os.bind(null, P, e.queue, !0, !1), Io().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = P, a = Io();
			if (M) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Kl === null) throw Error(i(349));
				V & 127 || qo(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, hs(Yo.bind(null, r, o, e), [e]), r.flags |= 2048, ds(9, { destroy: void 0 }, Jo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Io(), t = Kl.identifierPrefix;
			if (M) {
				var n = Pi, r = Ni;
				n = (r & ~(1 << 32 - Ke(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = wo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = I++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Ns,
		useFormState: os,
		useActionState: os,
		useOptimistic: function(e) {
			var t = Io();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Bs.bind(null, P, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Vo,
		useCacheRefresh: function() {
			return Io().memoizedState = Is.bind(null, P);
		},
		useEffectEvent: function(e) {
			var t = Io(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (z & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ks = {
		readContext: ca,
		use: Bo,
		useCallback: ws,
		useContext: ca,
		useEffect: gs,
		useImperativeHandle: Ss,
		useInsertionEffect: ys,
		useLayoutEffect: bs,
		useMemo: Ts,
		useReducer: Uo,
		useRef: fs,
		useState: function() {
			return Uo(Ho);
		},
		useDebugValue: Cs,
		useDeferredValue: function(e, t) {
			return Ds(Lo(), F.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Uo(Ho)[0], t = Lo().memoizedState;
			return [typeof e == "boolean" ? e : zo(e), t];
		},
		useSyncExternalStore: Ko,
		useId: Ps,
		useHostTransitionStatus: Ns,
		useFormState: ss,
		useActionState: ss,
		useOptimistic: function(e, t) {
			return Qo(Lo(), F, e, t);
		},
		useMemoCache: Vo,
		useCacheRefresh: Fs
	};
	Ks.useEffectEvent = vs;
	var qs = {
		readContext: ca,
		use: Bo,
		useCallback: ws,
		useContext: ca,
		useEffect: gs,
		useImperativeHandle: Ss,
		useInsertionEffect: ys,
		useLayoutEffect: bs,
		useMemo: Ts,
		useReducer: Go,
		useRef: fs,
		useState: function() {
			return Go(Ho);
		},
		useDebugValue: Cs,
		useDeferredValue: function(e, t) {
			var n = Lo();
			return F === null ? Es(n, e, t) : Ds(n, F.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Go(Ho)[0], t = Lo().memoizedState;
			return [typeof e == "boolean" ? e : zo(e), t];
		},
		useSyncExternalStore: Ko,
		useId: Ps,
		useHostTransitionStatus: Ns,
		useFormState: us,
		useActionState: us,
		useOptimistic: function(e, t) {
			var n = Lo();
			return F === null ? (n.baseState = e, [e, n.queue.dispatch]) : Qo(n, F, e, t);
		},
		useMemoCache: Vo,
		useCacheRefresh: Fs
	};
	qs.useEffectEvent = vs;
	function Js(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : f({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Ys = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = bu(), i = Xa(r);
			i.payload = t, n != null && (i.callback = n), t = Za(e, i, r), t !== null && (Su(t, e, r), Qa(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = bu(), i = Xa(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Za(e, i, r), t !== null && (Su(t, e, r), Qa(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = bu(), r = Xa(n);
			r.tag = 2, t != null && (r.callback = t), t = Za(e, r, n), t !== null && (Su(t, e, n), Qa(t, e, n));
		}
	};
	function Xs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !jr(n, r) || !jr(i, a) : !0;
	}
	function Zs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Ys.enqueueReplaceState(t, t.state, null);
	}
	function Qs(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = f({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function $s(e) {
		ii(e);
	}
	function ec(e) {
		console.error(e);
	}
	function tc(e) {
		ii(e);
	}
	function nc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function rc(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function ic(e, t, n) {
		return n = Xa(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			nc(e, t);
		}, n;
	}
	function ac(e) {
		return e = Xa(e), e.tag = 3, e;
	}
	function oc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				rc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			rc(t, n, r), typeof i != "function" && (du === null ? du = /* @__PURE__ */ new Set([this]) : du.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function sc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && aa(t, n, a, !0), n = lo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return uo === null ? Pu() : n.alternate === null && H === 0 && (H = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Ma ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Qu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Ma ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Qu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Qu(e, r, a), Pu(), !1;
		}
		if (M) return t = lo.current, t === null ? (r !== Wi && (t = Error(i(423), { cause: r }), Zi(Ti(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Ti(r, n), a = ic(e.stateNode, r, a), $a(e, a), H !== 4 && (H = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Wi && (e = Error(i(422), { cause: r }), Zi(Ti(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Ti(o, n), iu === null ? iu = [o] : iu.push(o), H !== 4 && (H = 2), t === null) return !0;
		r = Ti(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = ic(n.stateNode, r, e), $a(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (du === null || !du.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = ac(a), oc(a, e, n, r), $a(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var cc = Error(i(461)), lc = !1;
	function uc(e, t, n, r) {
		t.child = e === null ? Ka(t, null, n, r) : Ga(t, e.child, n, r);
	}
	function dc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return sa(t), r = ko(e, t, n, o, a, i), s = No(), e !== null && !lc ? (Po(e, t, i), Fc(e, t, i)) : (M && s && Li(t), t.flags |= 1, uc(e, t, r, i), t.child);
	}
	function fc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !gi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, pc(e, t, a, r, i)) : (e = yi(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Ic(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? jr : n, n(o, r) && e.ref === t.ref) return Fc(e, t, i);
		}
		return t.flags |= 1, e = _i(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function pc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (jr(a, r) && e.ref === t.ref) {
				if (lc = !1, t.pendingProps = r = a, Ic(e, i)) e.flags & 131072 && (lc = !0);
				else return t.lanes = e.lanes, Fc(e, t, i);
			}
		}
		return xc(e, t, n, r, i);
	}
	function mc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return gc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Da(t, a === null ? null : a.cachePool), a === null ? so() : oo(t, a), mo(t);
			else return r = t.lanes = 536870912, gc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Da(t, null), so(), ho(t)) : (Da(t, a.cachePool), oo(t, a), ho(t), t.memoizedState = null);
		return uc(e, t, i, n), t.child;
	}
	function hc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function gc(e, t, n, r, i) {
		var a = Ea();
		return a = a === null ? null : {
			parent: ma._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Da(t, null), so(), mo(t), e !== null && aa(e, t, r, !0), t.childLanes = i, null;
	}
	function _c(e, t) {
		return t = Ac({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function vc(e, t, n) {
		return Ga(t, e.child, null, n), e = _c(t, t.pendingProps), e.flags |= 2, go(t), t.memoizedState = null, e;
	}
	function yc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (M) {
				if (r.mode === "hidden") return e = _c(t, r), t.lanes = 536870912, hc(null, e);
				if (po(t), (e = Vi) ? (e = rf(e, Ui), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Mi === null ? null : {
						id: Ni,
						overflow: Pi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Si(e), n.return = t, t.child = n, Bi = t, Vi = null)) : e = null, e === null) throw Gi(t);
				return t.lanes = 536870912, null;
			}
			return _c(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (po(t), a) {
				if (t.flags & 256) t.flags &= -257, t = vc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (lc || aa(e, t, n, !1), a = (n & e.childLanes) !== 0, lc || a) {
				if (r = Kl, r !== null && (s = lt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, ui(e, s), Su(r, e, s), cc;
				Pu(), t = vc(e, t, n);
			} else e = o.treeContext, Vi = cf(s.nextSibling), Bi = t, M = !0, Hi = null, Ui = !1, e !== null && zi(t, e), t = _c(t, r), t.flags |= 4096;
			return t;
		}
		return e = _i(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function bc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function xc(e, t, n, r, i) {
		return sa(t), n = ko(e, t, n, r, void 0, i), r = No(), e !== null && !lc ? (Po(e, t, i), Fc(e, t, i)) : (M && r && Li(t), t.flags |= 1, uc(e, t, n, i), t.child);
	}
	function Sc(e, t, n, r, i, a) {
		return sa(t), t.updateQueue = null, n = jo(t, r, n, i), Ao(e), r = No(), e !== null && !lc ? (Po(e, t, a), Fc(e, t, a)) : (M && r && Li(t), t.flags |= 1, uc(e, t, n, a), t.child);
	}
	function Cc(e, t, n, r, i) {
		if (sa(t), t.stateNode === null) {
			var a = pi, o = n.contextType;
			typeof o == "object" && o && (a = ca(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Ys, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ja(t), o = n.contextType, a.context = typeof o == "object" && o ? ca(o) : pi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Js(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Ys.enqueueReplaceState(a, a.state, null), no(t, r, a, i), to(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Qs(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = pi, typeof u == "object" && u && (o = ca(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Zs(t, a, r, o), qa = !1;
			var f = t.memoizedState;
			a.state = f, no(t, r, a, i), to(), l = t.memoizedState, s || f !== l || qa ? (typeof d == "function" && (Js(t, n, d, r), l = t.memoizedState), (c = qa || Xs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Ya(e, t), o = t.memoizedProps, u = Qs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = pi, typeof l == "object" && l && (c = ca(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Zs(t, a, r, c), qa = !1, f = t.memoizedState, a.state = f, no(t, r, a, i), to();
			var p = t.memoizedState;
			o !== d || f !== p || qa || e !== null && e.dependencies !== null && oa(e.dependencies) ? (typeof s == "function" && (Js(t, n, s, r), p = t.memoizedState), (u = qa || Xs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && oa(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, bc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ga(t, e.child, null, i), t.child = Ga(t, null, n, i)) : uc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Fc(e, t, i), e;
	}
	function wc(e, t, n, r) {
		return Yi(), t.flags |= 256, uc(e, t, n, r), t.child;
	}
	var Tc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Ec(e) {
		return {
			baseLanes: e,
			cachePool: Oa()
		};
	}
	function Dc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= nu), e;
	}
	function Oc(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(_o.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (M) {
				if (a ? fo(t) : ho(t), (e = Vi) ? (e = rf(e, Ui), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Mi === null ? null : {
						id: Ni,
						overflow: Pi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Si(e), n.return = t, t.child = n, Bi = t, Vi = null)) : e = null, e === null) throw Gi(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (ho(t), a = t.mode, c = Ac({
				mode: "hidden",
				children: c
			}, a), r = bi(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = Ec(n), r.childLanes = Dc(e, s, n), t.memoizedState = Tc, hc(null, r)) : (fo(t), kc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (fo(t), t.flags &= -257, t = jc(e, t, n)) : t.memoizedState === null ? (ho(t), c = r.fallback, a = t.mode, r = Ac({
				mode: "visible",
				children: r.children
			}, a), c = bi(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ga(t, e.child, null, n), r = t.child, r.memoizedState = Ec(n), r.childLanes = Dc(e, s, n), t.memoizedState = Tc, t = hc(null, r)) : (ho(t), t.child = e.child, t.flags |= 128, t = null);
			else if (fo(t), of(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Zi({
					value: r,
					source: null,
					stack: null
				}), t = jc(e, t, n);
			} else if (lc || aa(e, t, n, !1), s = (n & e.childLanes) !== 0, lc || s) {
				if (s = Kl, s !== null && (r = lt(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ui(e, r), Su(s, e, r), cc;
				af(c) || Pu(), t = jc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Vi = cf(c.nextSibling), Bi = t, M = !0, Hi = null, Ui = !1, e !== null && zi(t, e), t = kc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (ho(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = _i(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = bi(c, a, n, null), c.flags |= 2) : c = _i(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, hc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = Ec(n) : (a = c.cachePool, a === null ? a = Oa() : (l = ma._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = Dc(e, s, n), t.memoizedState = Tc, hc(e.child, r)) : (fo(t), n = e.child, e = n.sibling, n = _i(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function kc(e, t) {
		return t = Ac({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Ac(e, t) {
		return e = hi(22, e, null, t), e.lanes = 0, e;
	}
	function jc(e, t, n) {
		return Ga(t, e.child, null, n), e = kc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Mc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ra(e.return, t, n);
	}
	function Nc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Pc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = _o.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, me(_o, o), uc(e, t, r, n), r = M ? ki : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Mc(e, n, t);
			else if (e.tag === 19) Mc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && vo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Nc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && vo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Nc(t, !0, n, null, a, r);
				break;
			case "together":
				Nc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Fc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), $l |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (aa(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = _i(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = _i(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Ic(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && oa(e)));
	}
	function Lc(e, t, n) {
		switch (t.tag) {
			case 3:
				be(t, t.stateNode.containerInfo), ta(t, ma, e.memoizedState.cache), Yi();
				break;
			case 27:
			case 5:
				Se(t);
				break;
			case 4:
				be(t, t.stateNode.containerInfo);
				break;
			case 10:
				ta(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, po(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (fo(t), e = Fc(e, t, n), e === null ? null : e.sibling) : Oc(e, t, n) : (fo(t), t.flags |= 128, null);
				fo(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (aa(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Pc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), me(_o, _o.current), r) break;
				return null;
			case 22: return t.lanes = 0, mc(e, t, n, t.pendingProps);
			case 24: ta(t, ma, e.memoizedState.cache);
		}
		return Fc(e, t, n);
	}
	function Rc(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) lc = !0;
			else {
				if (!Ic(e, n) && !(t.flags & 128)) return lc = !1, Lc(e, t, n);
				lc = !!(e.flags & 131072);
			}
		} else lc = !1, M && t.flags & 1048576 && Ii(t, ki, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Fa(t.elementType), t.type = e, typeof e == "function") gi(e) ? (r = Qs(e, r), t.tag = 1, t = Cc(null, t, e, r, n)) : (t.tag = 0, t = xc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === x) {
								t.tag = 11, t = dc(null, t, e, r, n);
								break a;
							}
							if (a === w) {
								t.tag = 14, t = fc(null, t, e, r, n);
								break a;
							}
						}
						throw t = oe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return xc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Qs(r, t.pendingProps), Cc(e, t, r, a, n);
			case 3:
				a: {
					if (be(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Ya(e, t), no(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, ta(t, ma, r), r !== o.cache && ia(t, [ma], n, !0), to(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = wc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Ti(Error(i(424)), t), Zi(a), t = wc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (Vi = cf(e.firstChild), Bi = t, M = !0, Hi = null, Ui = !0, n = Ka(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Yi(), r === a) {
							t = Fc(e, t, n);
							break a;
						}
						uc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return bc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : M || (n = t.type, e = t.pendingProps, r = Wd(ve.current).createElement(n), r[ht] = t, r[gt] = e, Rd(r, n, e), Ot(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Se(t), e === null && M && (r = t.stateNode = ff(t.type, t.pendingProps, ve.current), Bi = t, Ui = !0, a = Vi, Zd(t.type) ? (lf = a, Vi = cf(r.firstChild)) : Vi = a), uc(e, t, t.pendingProps.children, n), bc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && M && ((a = r = Vi) && (r = tf(r, t.type, t.pendingProps, Ui), r === null ? a = !1 : (t.stateNode = r, Bi = t, Vi = cf(r.firstChild), Ui = !1, a = !0)), a || Gi(t)), Se(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, qd(a, o) ? r = null : s !== null && qd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = ko(e, t, Mo, null, null, n), Qf._currentValue = a), bc(e, t), uc(e, t, r, n), t.child;
			case 6: return e === null && M && ((e = n = Vi) && (n = nf(n, t.pendingProps, Ui), n === null ? e = !1 : (t.stateNode = n, Bi = t, Vi = null, e = !0)), e || Gi(t)), null;
			case 13: return Oc(e, t, n);
			case 4: return be(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ga(t, null, r, n) : uc(e, t, r, n), t.child;
			case 11: return dc(e, t, t.type, t.pendingProps, n);
			case 7: return uc(e, t, t.pendingProps, n), t.child;
			case 8: return uc(e, t, t.pendingProps.children, n), t.child;
			case 12: return uc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, ta(t, t.type, r.value), uc(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, sa(t), a = ca(a), r = r(a), t.flags |= 1, uc(e, t, r, n), t.child;
			case 14: return fc(e, t, t.type, t.pendingProps, n);
			case 15: return pc(e, t, t.type, t.pendingProps, n);
			case 19: return Pc(e, t, n);
			case 31: return yc(e, t, n);
			case 22: return mc(e, t, n, t.pendingProps);
			case 24: return sa(t), r = ca(ma), e === null ? (a = Ea(), a === null && (a = Kl, o = ha(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Ja(t), ta(t, ma, a)) : ((e.lanes & n) !== 0 && (Ya(e, t), no(t, null, null, n), to()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, ta(t, ma, r), r !== a.cache && ia(t, [ma], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), ta(t, ma, r))), uc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function zc(e) {
		e.flags |= 4;
	}
	function Bc(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (ju()) e.flags |= 8192;
				else throw Ia = Ma, Aa;
			}
		} else e.flags &= -16777217;
	}
	function Vc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) {
			if (ju()) e.flags |= 8192;
			else throw Ia = Ma, Aa;
		}
	}
	function Hc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : rt(), e.lanes |= t, ru |= t);
	}
	function Uc(e, t) {
		if (!M) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Wc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Gc(e, t, n) {
		var r = t.pendingProps;
		switch (Ri(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Wc(t), null;
			case 1: return Wc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), na(ma), xe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ji(t) ? zc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Xi())), Wc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (zc(t), o === null ? (Wc(t), Bc(t, a, null, r, n)) : (Wc(t), Vc(t, o))) : o ? o === e.memoizedState ? (Wc(t), t.flags &= -16777217) : (zc(t), Wc(t), Vc(t, o)) : (e = e.memoizedProps, e !== r && zc(t), Wc(t), Bc(t, a, e, r, n)), null;
			case 27:
				if (Ce(t), n = ve.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && zc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Wc(t), null;
					}
					e = ge.current, Ji(t) ? Ki(t, e) : (e = ff(a, r, n), t.stateNode = e, zc(t));
				}
				return Wc(t), null;
			case 5:
				if (Ce(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && zc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Wc(t), null;
					}
					if (o = ge.current, Ji(t)) Ki(t, o);
					else {
						var s = Wd(ve.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[ht] = t, o[gt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Rd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && zc(t);
					}
				}
				return Wc(t), Bc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && zc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = ve.current, Ji(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Bi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[ht] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Id(e.nodeValue, n)), e || Gi(t, !0);
					} else e = Wd(e).createTextNode(r), e[ht] = t, t.stateNode = e;
				}
				return Wc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ji(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[ht] = t;
						} else Yi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Wc(t), e = !1;
					} else n = Xi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (go(t), t) : (go(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Wc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Ji(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[ht] = t;
						} else Yi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Wc(t), a = !1;
					} else a = Xi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (go(t), t) : (go(t), null);
				}
				return go(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Hc(t, t.updateQueue), Wc(t), null);
			case 4: return xe(), e === null && Dd(t.stateNode.containerInfo), Wc(t), null;
			case 10: return na(t.type), Wc(t), null;
			case 19:
				if (fe(_o), r = t.memoizedState, r === null) return Wc(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Uc(r, !1);
					else {
						if (H !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = vo(e), o !== null) {
								for (t.flags |= 128, Uc(r, !1), e = o.updateQueue, t.updateQueue = e, Hc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) vi(n, e), n = n.sibling;
								return me(_o, _o.current & 1 | 2), M && Fi(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Pe() > lu && (t.flags |= 128, a = !0, Uc(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = vo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Hc(t, e), Uc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !M) return Wc(t), null;
						} else 2 * Pe() - r.renderingStartTime > lu && n !== 536870912 && (t.flags |= 128, a = !0, Uc(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Wc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Pe(), e.sibling = null, n = _o.current, me(_o, a ? n & 1 | 2 : n & 1), M && Fi(t, r.treeForkCount), e);
			case 22:
			case 23: return go(t), co(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Wc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Wc(t), n = t.updateQueue, n !== null && Hc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && fe(Ta), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), na(ma), Wc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Kc(e, t) {
		switch (Ri(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return na(ma), xe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Ce(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (go(t), t.alternate === null) throw Error(i(340));
					Yi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (go(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Yi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return fe(_o), null;
			case 4: return xe(), null;
			case 10: return na(t.type), null;
			case 22:
			case 23: return go(t), co(), e !== null && fe(Ta), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return na(ma), null;
			case 25: return null;
			default: return null;
		}
	}
	function qc(e, t) {
		switch (Ri(t), t.tag) {
			case 3:
				na(ma), xe();
				break;
			case 26:
			case 27:
			case 5:
				Ce(t);
				break;
			case 4:
				xe();
				break;
			case 31:
				t.memoizedState !== null && go(t);
				break;
			case 13:
				go(t);
				break;
			case 19:
				fe(_o);
				break;
			case 10:
				na(t.type);
				break;
			case 22:
			case 23:
				go(t), co(), e !== null && fe(Ta);
				break;
			case 24: na(ma);
		}
	}
	function Jc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			W(t, t.return, e);
		}
	}
	function Yc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								W(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			W(t, t.return, e);
		}
	}
	function Xc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				io(t, n);
			} catch (t) {
				W(e, e.return, t);
			}
		}
	}
	function Zc(e, t, n) {
		n.props = Qs(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			W(e, t, n);
		}
	}
	function Qc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			W(e, t, n);
		}
	}
	function $c(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				W(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				W(e, t, n);
			}
			else n.current = null;
		}
	}
	function el(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			W(e, e.return, t);
		}
	}
	function tl(e, t, n) {
		try {
			var r = e.stateNode;
			zd(r, e.type, n, t), r[gt] = t;
		} catch (t) {
			W(e, e.return, t);
		}
	}
	function nl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function rl(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || nl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function il(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = cn));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (il(e, t, n), e = e.sibling; e !== null;) il(e, t, n), e = e.sibling;
	}
	function al(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (al(e, t, n), e = e.sibling; e !== null;) al(e, t, n), e = e.sibling;
	}
	function ol(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Rd(t, r, n), t[ht] = e, t[gt] = n;
		} catch (t) {
			W(e, e.return, t);
		}
	}
	var sl = !1, cl = !1, ll = !1, ul = typeof WeakSet == "function" ? WeakSet : Set, dl = null;
	function fl(e, t) {
		if (e = e.containerInfo, Hd = sp, e = Fr(e), Ir(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Ud = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, dl = t; dl !== null;) if (t = dl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, dl = e;
		else for (; dl !== null;) {
			switch (t = dl, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Qs(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							W(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								ef(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, dl = e;
				break;
			}
			dl = t.return;
		}
	}
	function pl(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				R(e, n), r & 4 && Jc(5, n);
				break;
			case 1:
				if (R(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						W(n, n.return, e);
					}
					else {
						var i = Qs(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							W(n, n.return, e);
						}
					}
				}
				r & 64 && Xc(n), r & 512 && Qc(n, n.return);
				break;
			case 3:
				if (R(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						io(e, t);
					} catch (e) {
						W(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && ol(n);
			case 26:
			case 5:
				R(e, n), t === null && r & 4 && el(n), r & 512 && Qc(n, n.return);
				break;
			case 12:
				R(e, n);
				break;
			case 31:
				R(e, n), r & 4 && yl(e, n);
				break;
			case 13:
				R(e, n), r & 4 && bl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = td.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || sl, !r) {
					t = t !== null && t.memoizedState !== null || cl, i = sl;
					var a = cl;
					sl = r, (cl = t) && !a ? kl(e, n, !!(n.subtreeFlags & 8772)) : R(e, n), sl = i, cl = a;
				}
				break;
			case 30: break;
			default: R(e, n);
		}
	}
	function ml(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, ml(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Ct(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var hl = null, gl = !1;
	function _l(e, t, n) {
		for (n = n.child; n !== null;) vl(e, t, n), n = n.sibling;
	}
	function vl(e, t, n) {
		if (We && typeof We.onCommitFiberUnmount == "function") try {
			We.onCommitFiberUnmount(Ue, n);
		} catch {}
		switch (n.tag) {
			case 26:
				cl || $c(n, t), _l(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				cl || $c(n, t);
				var r = hl, i = gl;
				Zd(n.type) && (hl = n.stateNode, gl = !1), _l(e, t, n), pf(n.stateNode), hl = r, gl = i;
				break;
			case 5: cl || $c(n, t);
			case 6:
				if (r = hl, i = gl, hl = null, _l(e, t, n), hl = r, gl = i, hl !== null) {
					if (gl) try {
						(hl.nodeType === 9 ? hl.body : hl.nodeName === "HTML" ? hl.ownerDocument.body : hl).removeChild(n.stateNode);
					} catch (e) {
						W(n, t, e);
					}
					else try {
						hl.removeChild(n.stateNode);
					} catch (e) {
						W(n, t, e);
					}
				}
				break;
			case 18:
				hl !== null && (gl ? (e = hl, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(hl, n.stateNode));
				break;
			case 4:
				r = hl, i = gl, hl = n.stateNode.containerInfo, gl = !0, _l(e, t, n), hl = r, gl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Yc(2, n, t), cl || Yc(4, n, t), _l(e, t, n);
				break;
			case 1:
				cl || ($c(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Zc(n, t, r)), _l(e, t, n);
				break;
			case 21:
				_l(e, t, n);
				break;
			case 22:
				cl = (r = cl) || n.memoizedState !== null, _l(e, t, n), cl = r;
				break;
			default: _l(e, t, n);
		}
	}
	function yl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				W(t, t.return, e);
			}
		}
	}
	function bl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			W(t, t.return, e);
		}
	}
	function xl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new ul()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ul()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Sl(e, t) {
		var n = xl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = nd.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Cl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							hl = c.stateNode, gl = !1;
							break a;
						}
						break;
					case 5:
						hl = c.stateNode, gl = !1;
						break a;
					case 3:
					case 4:
						hl = c.stateNode.containerInfo, gl = !0;
						break a;
				}
				c = c.return;
			}
			if (hl === null) throw Error(i(160));
			vl(o, s, a), hl = null, gl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Tl(t, e), t = t.sibling;
	}
	var wl = null;
	function Tl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				Cl(t, e), El(e), r & 4 && (Yc(3, e, e.return), Jc(3, e), Yc(5, e, e.return));
				break;
			case 1:
				Cl(t, e), El(e), r & 512 && (cl || n === null || $c(n, n.return)), r & 64 && sl && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = wl;
				if (Cl(t, e), El(e), r & 512 && (cl || n === null || $c(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								a: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									b: switch (r) {
										case "title":
											o = a.getElementsByTagName("title")[0], (!o || o[St] || o[ht] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Rd(o, r, n), o[ht] = e, Ot(o), r = o;
											break a;
										case "link":
											var s = Vf("link", "href", a).get(r + (n.href || ""));
											if (s) {
												for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Rd(o, r, n), a.head.appendChild(o);
											break;
										case "meta":
											if (s = Vf("meta", "content", a).get(r + (n.content || ""))) {
												for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Rd(o, r, n), a.head.appendChild(o);
											break;
										default: throw Error(i(468, r));
									}
									o[ht] = e, Ot(o), r = o;
								}
								e.stateNode = r;
							} else Hf(a, e.type, e.stateNode);
						} else e.stateNode = If(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && tl(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				Cl(t, e), El(e), r & 512 && (cl || n === null || $c(n, n.return)), n !== null && r & 4 && tl(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (Cl(t, e), El(e), r & 512 && (cl || n === null || $c(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						$t(a, "");
					} catch (t) {
						W(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, tl(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (ll = !0);
				break;
			case 6:
				if (Cl(t, e), El(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						W(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, a = wl, wl = gf(t.containerInfo), Cl(t, e), wl = a, El(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					W(e, e.return, t);
				}
				ll && (ll = !1, Dl(e));
				break;
			case 4:
				r = wl, wl = gf(e.stateNode.containerInfo), Cl(t, e), El(e), wl = r;
				break;
			case 12:
				Cl(t, e), El(e);
				break;
			case 31:
				Cl(t, e), El(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Sl(e, r)));
				break;
			case 13:
				Cl(t, e), El(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (su = Pe()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Sl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = sl, d = cl;
				if (sl = u || a, cl = d || l, Cl(t, e), cl = d, sl = u, El(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || sl || cl || Ol(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								W(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								W(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? $d(m, !0) : $d(l.stateNode, !1);
							} catch (e) {
								W(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, Sl(e, n))));
				break;
			case 19:
				Cl(t, e), El(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, Sl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: Cl(t, e), El(e);
		}
	}
	function El(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (nl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						al(e, rl(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && ($t(o, ""), n.flags &= -33), al(e, rl(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						il(e, rl(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				W(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Dl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Dl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function R(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) pl(e, t.alternate, t), t = t.sibling;
	}
	function Ol(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Yc(4, t, t.return), Ol(t);
					break;
				case 1:
					$c(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Zc(t, t.return, n), Ol(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					$c(t, t.return), Ol(t);
					break;
				case 22:
					t.memoizedState === null && Ol(t);
					break;
				case 30:
					Ol(t);
					break;
				default: Ol(t);
			}
			e = e.sibling;
		}
	}
	function kl(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					kl(i, a, n), Jc(4, a);
					break;
				case 1:
					if (kl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						W(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) ro(c[i], s);
						} catch (e) {
							W(r, r.return, e);
						}
					}
					n && o & 64 && Xc(a), Qc(a, a.return);
					break;
				case 27: ol(a);
				case 26:
				case 5:
					kl(i, a, n), n && r === null && o & 4 && el(a), Qc(a, a.return);
					break;
				case 12:
					kl(i, a, n);
					break;
				case 31:
					kl(i, a, n), n && o & 4 && yl(i, a);
					break;
				case 13:
					kl(i, a, n), n && o & 4 && bl(i, a);
					break;
				case 22:
					a.memoizedState === null && kl(i, a, n), Qc(a, a.return);
					break;
				case 30: break;
				default: kl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Al(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ga(n));
	}
	function jl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ga(e));
	}
	function Ml(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Nl(e, t, n, r), t = t.sibling;
	}
	function Nl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Ml(e, t, n, r), i & 2048 && Jc(9, t);
				break;
			case 1:
				Ml(e, t, n, r);
				break;
			case 3:
				Ml(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ga(e)));
				break;
			case 12:
				if (i & 2048) {
					Ml(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						W(t, t.return, e);
					}
				} else Ml(e, t, n, r);
				break;
			case 31:
				Ml(e, t, n, r);
				break;
			case 13:
				Ml(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? Ml(e, t, n, r) : (a._visibility |= 2, Pl(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? Ml(e, t, n, r) : Fl(e, t), i & 2048 && Al(o, t);
				break;
			case 24:
				Ml(e, t, n, r), i & 2048 && jl(t.alternate, t);
				break;
			default: Ml(e, t, n, r);
		}
	}
	function Pl(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Pl(a, o, s, c, i), Jc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Pl(a, o, s, c, i)) : u._visibility & 2 ? Pl(a, o, s, c, i) : Fl(a, o), i && l & 2048 && Al(o.alternate, o);
					break;
				case 24:
					Pl(a, o, s, c, i), i && l & 2048 && jl(o.alternate, o);
					break;
				default: Pl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Fl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Fl(n, r), i & 2048 && Al(r.alternate, r);
					break;
				case 24:
					Fl(n, r), i & 2048 && jl(r.alternate, r);
					break;
				default: Fl(n, r);
			}
			t = t.sibling;
		}
	}
	var Il = 8192;
	function Ll(e, t, n) {
		if (e.subtreeFlags & Il) for (e = e.child; e !== null;) Rl(e, t, n), e = e.sibling;
	}
	function Rl(e, t, n) {
		switch (e.tag) {
			case 26:
				Ll(e, t, n), e.flags & Il && e.memoizedState !== null && Gf(n, wl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Ll(e, t, n);
				break;
			case 3:
			case 4:
				var r = wl;
				wl = gf(e.stateNode.containerInfo), Ll(e, t, n), wl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Il, Il = 16777216, Ll(e, t, n), Il = r) : Ll(e, t, n));
				break;
			default: Ll(e, t, n);
		}
	}
	function zl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Bl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				dl = r, Ul(r, e);
			}
			zl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Vl(e), e = e.sibling;
	}
	function Vl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Bl(e), e.flags & 2048 && Yc(9, e, e.return);
				break;
			case 3:
				Bl(e);
				break;
			case 12:
				Bl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Hl(e)) : Bl(e);
				break;
			default: Bl(e);
		}
	}
	function Hl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				dl = r, Ul(r, e);
			}
			zl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Yc(8, t, t.return), Hl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Hl(t));
					break;
				default: Hl(t);
			}
			e = e.sibling;
		}
	}
	function Ul(e, t) {
		for (; dl !== null;) {
			var n = dl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Yc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ga(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, dl = r;
			else a: for (n = e; dl !== null;) {
				r = dl;
				var i = r.sibling, a = r.return;
				if (ml(r), r === n) {
					dl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, dl = i;
					break a;
				}
				dl = a;
			}
		}
	}
	var Wl = {
		getCacheForType: function(e) {
			var t = ca(ma), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return ca(ma).controller.signal;
		}
	}, Gl = typeof WeakMap == "function" ? WeakMap : Map, z = 0, Kl = null, B = null, V = 0, ql = 0, Jl = null, Yl = !1, Xl = !1, Zl = !1, Ql = 0, H = 0, $l = 0, eu = 0, tu = 0, nu = 0, ru = 0, iu = null, au = null, ou = !1, su = 0, cu = 0, lu = Infinity, uu = null, du = null, fu = 0, pu = null, mu = null, hu = 0, gu = 0, _u = null, vu = null, yu = 0, U = null;
	function bu() {
		return z & 2 && V !== 0 ? V & -V : T.T === null ? ft() : gd();
	}
	function xu() {
		if (nu === 0) {
			if (!(V & 536870912) || M) {
				var e = Ze;
				Ze <<= 1, !(Ze & 3932160) && (Ze = 262144), nu = e;
			} else nu = 536870912;
		}
		return e = lo.current, e !== null && (e.flags |= 32), nu;
	}
	function Su(e, t, n) {
		(e === Kl && (ql === 2 || ql === 9) || e.cancelPendingCommit !== null) && (ku(e, 0), Eu(e, V, nu, !1)), at(e, n), z & 2 && e === Kl || (e === Kl && (!(z & 2) && (eu |= n), H === 4 && Eu(e, V, nu, !1)), cd(e));
	}
	function Cu(e, t, n) {
		if (z & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || tt(e, t), a = r ? Lu(e, t) : Fu(e, t, !0), o = r;
		do {
			if (a === 0) {
				Xl && !r && Eu(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !Tu(n)) a = Fu(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = iu;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (ku(c, s).flags |= 256), s = Fu(c, s, !1), s !== 2) {
								if (Zl && !l) {
									c.errorRecoveryDisabledLanes |= o, eu |= o, a = 4;
									break a;
								}
								o = au, au = a, o !== null && (au === null ? au = o : au.push.apply(au, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					ku(e, 0), Eu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							Eu(r, t, nu, !Yl);
							break a;
						case 2:
							au = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = su + 300 - Pe(), 10 < a)) {
						if (Eu(r, t, nu, !Yl), et(r, 0, !0) !== 0) break a;
						hu = t, r.timeoutHandle = Z(wu.bind(null, r, n, au, uu, ou, t, nu, eu, ru, Yl, o, "Throttled", -0, 0), a);
						break a;
					}
					wu(r, n, au, uu, ou, t, nu, eu, ru, Yl, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		cd(e);
	}
	function wu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: cn
			}, Rl(t, a, d);
			var m = (a & 62914560) === a ? su - Pe() : (a & 4194048) === a ? cu - Pe() : 0;
			if (m = qf(d, m), m !== null) {
				hu = a, e.cancelPendingCommit = m(Wu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), Eu(e, a, o, !l);
				return;
			}
		}
		Wu(e, t, a, n, r, i, o, s, c);
	}
	function Tu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Ar(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function Eu(e, t, n, r) {
		t &= ~tu, t &= ~eu, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ke(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && st(e, n, t);
	}
	function Du() {
		return z & 6 ? !0 : (ld(0, !1), !1);
	}
	function Ou() {
		if (B !== null) {
			if (ql === 0) var e = B.return;
			else e = B, ea = $i = null, Fo(e), za = null, Ba = 0, e = B;
			for (; e !== null;) qc(e.alternate, e), e = e.return;
			B = null;
		}
	}
	function ku(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, Q(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), hu = 0, Ou(), Kl = e, B = n = _i(e.current, null), V = t, ql = 0, Jl = null, Yl = !1, Xl = tt(e, t), Zl = !1, ru = nu = tu = eu = $l = H = 0, au = iu = null, ou = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ke(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Ql = t, ci(), n;
	}
	function Au(e, t) {
		P = null, T.H = Ws, t === ka || t === ja ? (t = La(), ql = 3) : t === Aa ? (t = La(), ql = 4) : ql = t === cc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Jl = t, B === null && (H = 1, nc(e, Ti(t, e.current)));
	}
	function ju() {
		var e = lo.current;
		return e === null ? !0 : (V & 4194048) === V ? uo === null : (V & 62914560) === V || V & 536870912 ? e === uo : !1;
	}
	function Mu() {
		var e = T.H;
		return T.H = Ws, e === null ? Ws : e;
	}
	function Nu() {
		var e = T.A;
		return T.A = Wl, e;
	}
	function Pu() {
		H = 4, Yl || (V & 4194048) !== V && lo.current !== null || (Xl = !0), !($l & 134217727) && !(eu & 134217727) || Kl === null || Eu(Kl, V, nu, !1);
	}
	function Fu(e, t, n) {
		var r = z;
		z |= 2;
		var i = Mu(), a = Nu();
		(Kl !== e || V !== t) && (uu = null, ku(e, t)), t = !1;
		var o = H;
		a: do
			try {
				if (ql !== 0 && B !== null) {
					var s = B, c = Jl;
					switch (ql) {
						case 8:
							Ou(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							lo.current === null && (t = !0);
							var l = ql;
							if (ql = 0, Jl = null, Vu(e, s, c, l), n && Xl) {
								o = 0;
								break a;
							}
							break;
						default: l = ql, ql = 0, Jl = null, Vu(e, s, c, l);
					}
				}
				Iu(), o = H;
				break;
			} catch (t) {
				Au(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, ea = $i = null, z = r, T.H = i, T.A = a, B === null && (Kl = null, V = 0, ci()), o;
	}
	function Iu() {
		for (; B !== null;) zu(B);
	}
	function Lu(e, t) {
		var n = z;
		z |= 2;
		var r = Mu(), a = Nu();
		Kl !== e || V !== t ? (uu = null, lu = Pe() + 500, ku(e, t)) : Xl = tt(e, t);
		a: do
			try {
				if (ql !== 0 && B !== null) {
					t = B;
					var o = Jl;
					b: switch (ql) {
						case 1:
							ql = 0, Jl = null, Vu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (Na(o)) {
								ql = 0, Jl = null, Bu(t);
								break;
							}
							t = function() {
								ql !== 2 && ql !== 9 || Kl !== e || (ql = 7), cd(e);
							}, o.then(t, t);
							break a;
						case 3:
							ql = 7;
							break a;
						case 4:
							ql = 5;
							break a;
						case 7:
							Na(o) ? (ql = 0, Jl = null, Bu(t)) : (ql = 0, Jl = null, Vu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (B.tag) {
								case 26: s = B.memoizedState;
								case 5:
								case 27:
									var c = B;
									if (s ? Wf(s) : c.stateNode.complete) {
										ql = 0, Jl = null;
										var l = c.sibling;
										if (l !== null) B = l;
										else {
											var u = c.return;
											u === null ? B = null : (B = u, Hu(u));
										}
										break b;
									}
							}
							ql = 0, Jl = null, Vu(e, t, o, 5);
							break;
						case 6:
							ql = 0, Jl = null, Vu(e, t, o, 6);
							break;
						case 8:
							Ou(), H = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Ru();
				break;
			} catch (t) {
				Au(e, t);
			}
		while (1);
		return ea = $i = null, T.H = r, T.A = a, z = n, B === null ? (Kl = null, V = 0, ci(), H) : 0;
	}
	function Ru() {
		for (; B !== null && !Me();) zu(B);
	}
	function zu(e) {
		var t = Rc(e.alternate, e, Ql);
		e.memoizedProps = e.pendingProps, t === null ? Hu(e) : B = t;
	}
	function Bu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = Sc(n, t, t.pendingProps, t.type, void 0, V);
				break;
			case 11:
				t = Sc(n, t, t.pendingProps, t.type.render, t.ref, V);
				break;
			case 5: Fo(t);
			default: qc(n, t), t = B = vi(t, Ql), t = Rc(n, t, Ql);
		}
		e.memoizedProps = e.pendingProps, t === null ? Hu(e) : B = t;
	}
	function Vu(e, t, n, r) {
		ea = $i = null, Fo(t), za = null, Ba = 0;
		var i = t.return;
		try {
			if (sc(e, i, t, n, V)) {
				H = 1, nc(e, Ti(n, e.current)), B = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw B = i, t;
			H = 1, nc(e, Ti(n, e.current)), B = null;
			return;
		}
		t.flags & 32768 ? (M || r === 1 ? e = !0 : Xl || V & 536870912 ? e = !1 : (Yl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = lo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Uu(t, e)) : Hu(t);
	}
	function Hu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Uu(t, Yl);
				return;
			}
			e = t.return;
			var n = Gc(t.alternate, t, Ql);
			if (n !== null) {
				B = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				B = t;
				return;
			}
			B = t = e;
		} while (t !== null);
		H === 0 && (H = 5);
	}
	function Uu(e, t) {
		do {
			var n = Kc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, B = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				B = e;
				return;
			}
			B = e = n;
		} while (e !== null);
		H = 6, B = null;
	}
	function Wu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Yu();
		while (fu !== 0);
		if (z & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= si, ot(e, n, o, s, c, l), e === Kl && (B = Kl = null, V = 0), mu = t, pu = e, hu = n, gu = o, _u = a, vu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, rd(Re, function() {
				return Xu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = T.T, T.T = null, a = E.p, E.p = 2, s = z, z |= 4;
				try {
					fl(e, t, n);
				} finally {
					z = s, E.p = a, T.T = r;
				}
			}
			fu = 1, Gu(), Ku(), qu();
		}
	}
	function Gu() {
		if (fu === 1) {
			fu = 0;
			var e = pu, t = mu, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = T.T, T.T = null;
				var r = E.p;
				E.p = 2;
				var i = z;
				z |= 4;
				try {
					Tl(t, e);
					var a = Ud, o = Fr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && Pr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Ir(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Nr(s, h), v = Nr(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Hd, Ud = Hd = null;
				} finally {
					z = i, E.p = r, T.T = n;
				}
			}
			e.current = t, fu = 2;
		}
	}
	function Ku() {
		if (fu === 2) {
			fu = 0;
			var e = pu, t = mu, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = T.T, T.T = null;
				var r = E.p;
				E.p = 2;
				var i = z;
				z |= 4;
				try {
					pl(e, t.alternate, t);
				} finally {
					z = i, E.p = r, T.T = n;
				}
			}
			fu = 3;
		}
	}
	function qu() {
		if (fu === 4 || fu === 3) {
			fu = 0, Ne();
			var e = pu, t = mu, n = hu, r = vu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? fu = 5 : (fu = 0, mu = pu = null, Ju(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (du = null), dt(n), t = t.stateNode, We && typeof We.onCommitFiberRoot == "function") try {
				We.onCommitFiberRoot(Ue, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = T.T, i = E.p, E.p = 2, T.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					T.T = t, E.p = i;
				}
			}
			hu & 3 && Yu(), cd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === U ? yu++ : (yu = 0, U = e) : yu = 0, ld(0, !1);
		}
	}
	function Ju(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ga(t)));
	}
	function Yu() {
		return Gu(), Ku(), qu(), Xu();
	}
	function Xu() {
		if (fu !== 5) return !1;
		var e = pu, t = gu;
		gu = 0;
		var n = dt(hu), r = T.T, a = E.p;
		try {
			E.p = 32 > n ? 32 : n, T.T = null, n = _u, _u = null;
			var o = pu, s = hu;
			if (fu = 0, mu = pu = null, hu = 0, z & 6) throw Error(i(331));
			var c = z;
			if (z |= 4, Vl(o.current), Nl(o, o.current, s, n), z = c, ld(0, !1), We && typeof We.onPostCommitFiberRoot == "function") try {
				We.onPostCommitFiberRoot(Ue, o);
			} catch {}
			return !0;
		} finally {
			E.p = a, T.T = r, Ju(e, t);
		}
	}
	function Zu(e, t, n) {
		t = Ti(n, t), t = ic(e.stateNode, t, 2), e = Za(e, t, 2), e !== null && (at(e, 2), cd(e));
	}
	function W(e, t, n) {
		if (e.tag === 3) Zu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Zu(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (du === null || !du.has(r))) {
					e = Ti(n, e), n = ac(2), r = Za(t, n, 2), r !== null && (oc(n, r, t, e), at(r, 2), cd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Qu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Gl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Zl = !0, i.add(n), e = $u.bind(null, e, t, n), t.then(e, e));
	}
	function $u(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Kl === e && (V & n) === n && (H === 4 || H === 3 && (V & 62914560) === V && 300 > Pe() - su ? !(z & 2) && ku(e, 0) : tu |= n, ru === V && (ru = 0)), cd(e);
	}
	function ed(e, t) {
		t === 0 && (t = rt()), e = ui(e, t), e !== null && (at(e, t), cd(e));
	}
	function td(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), ed(e, n);
	}
	function nd(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), ed(e, n);
	}
	function rd(e, t) {
		return Ae(e, t);
	}
	var id = null, ad = null, od = !1, sd = !1, G = !1, K = 0;
	function cd(e) {
		e !== ad && e.next === null && (ad === null ? id = ad = e : ad = ad.next = e), sd = !0, od || (od = !0, hd());
	}
	function ld(e, t) {
		if (!G && sd) {
			G = !0;
			do
				for (var n = !1, r = id; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ke(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, md(r, a));
						} else a = V, a = et(r, r === Kl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || tt(r, a) || (n = !0, md(r, a));
					}
					r = r.next;
				}
			while (n);
			G = !1;
		}
	}
	function ud() {
		dd();
	}
	function dd() {
		sd = od = !1;
		var e = 0;
		K !== 0 && Jd() && (e = K);
		for (var t = Pe(), n = null, r = id; r !== null;) {
			var i = r.next, a = fd(r, t);
			a === 0 ? (r.next = null, n === null ? id = i : n.next = i, i === null && (ad = n)) : (n = r, (e !== 0 || a & 3) && (sd = !0)), r = i;
		}
		fu !== 0 && fu !== 5 || ld(e, !1), K !== 0 && (K = 0);
	}
	function fd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ke(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = nt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Kl, n = V, n = et(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (ql === 2 || ql === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && je(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || tt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && je(r), dt(n)) {
				case 2:
				case 8:
					n = Le;
					break;
				case 32:
					n = Re;
					break;
				case 268435456:
					n = Be;
					break;
				default: n = Re;
			}
			return r = pd.bind(null, e), n = Ae(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && je(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function pd(e, t) {
		if (fu !== 0 && fu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Yu() && e.callbackNode !== n) return null;
		var r = V;
		return r = et(e, e === Kl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Cu(e, r, t), fd(e, Pe()), e.callbackNode != null && e.callbackNode === n ? pd.bind(null, e) : null);
	}
	function md(e, t) {
		if (Yu()) return null;
		Cu(e, t, !0);
	}
	function hd() {
		Yd(function() {
			z & 6 ? Ae(Ie, ud) : dd();
		});
	}
	function gd() {
		if (K === 0) {
			var e = ya;
			e === 0 && (e = Xe, Xe <<= 1, !(Xe & 261888) && (Xe = 256)), K = e;
		}
		return K;
	}
	function _d(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : sn("" + e);
	}
	function vd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function yd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = _d((i[gt] || null).action), o = r.submitter;
			o && (t = (t = o[gt] || null) ? _d(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new kn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (K !== 0) {
								var e = o ? vd(i, o) : new FormData(i);
								As(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? vd(i, o) : new FormData(i), As(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var bd = 0; bd < ni.length; bd++) {
		var xd = ni[bd];
		ri(xd.toLowerCase(), "on" + (xd[0].toUpperCase() + xd.slice(1)));
	}
	ri(Jr, "onAnimationEnd"), ri(Yr, "onAnimationIteration"), ri(Xr, "onAnimationStart"), ri("dblclick", "onDoubleClick"), ri("focusin", "onFocus"), ri("focusout", "onBlur"), ri(Zr, "onTransitionRun"), ri(Qr, "onTransitionStart"), ri($r, "onTransitionCancel"), ri(ei, "onTransitionEnd"), Mt("onMouseEnter", ["mouseout", "mouseover"]), Mt("onMouseLeave", ["mouseout", "mouseover"]), Mt("onPointerEnter", ["pointerout", "pointerover"]), Mt("onPointerLeave", ["pointerout", "pointerover"]), jt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), jt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), jt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), jt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), jt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), jt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var Sd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Cd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Sd));
	function wd(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ii(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ii(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function q(e, t) {
		var n = t[vt];
		n === void 0 && (n = t[vt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Od(t, e, 2, !1), n.add(r));
	}
	function Td(e, t, n) {
		var r = 0;
		t && (r |= 4), Od(n, e, r, t);
	}
	var Ed = "_reactListening" + Math.random().toString(36).slice(2);
	function Dd(e) {
		if (!e[Ed]) {
			e[Ed] = !0, kt.forEach(function(t) {
				t !== "selectionchange" && (Cd.has(t) || Td(t, !1, e), Td(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Ed] || (t[Ed] = !0, Td("selectionchange", !1, t));
		}
	}
	function Od(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !vn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function J(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = wt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		hn(function() {
			var r = a, i = un(n), s = [];
			a: {
				var c = ti.get(e);
				if (c !== void 0) {
					var l = kn, u = e;
					switch (e) {
						case "keypress": if (wn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = qn;
							break;
						case "focusin":
							u = "focus", l = Rn;
							break;
						case "focusout":
							u = "blur", l = Rn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Rn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = In;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Ln;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = Yn;
							break;
						case Jr:
						case Yr:
						case Xr:
							l = zn;
							break;
						case ei:
							l = Xn;
							break;
						case "scroll":
						case "scrollend":
							l = jn;
							break;
						case "wheel":
							l = Zn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Bn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Jn;
							break;
						case "toggle":
						case "beforetoggle": l = Qn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = gn(m, p), g != null && d.push(kd(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== ln && (u = n.relatedTarget || n.fromElement) && (wt(u) || u[_t])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? wt(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = In, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Jn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : Et(l), h = u == null ? c : Et(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, wt(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = jd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Md(s, c, l, d, !1), u !== null && f !== null && Md(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? Et(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = vr;
					else if (fr(c)) {
						if (yr) v = Or;
						else {
							v = Er;
							var y = Tr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && rn(r.elementType) && (v = vr) : v = Dr;
					if (v &&= v(e, r)) {
						pr(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Yt(c, "number", c.value);
				}
				switch (y = r ? Et(r) : window, e) {
					case "focusin":
						(fr(y) || y.contentEditable === "true") && (Rr = y, zr = r, Br = null);
						break;
					case "focusout":
						Br = zr = Rr = null;
						break;
					case "mousedown":
						Vr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Vr = !1, Hr(s, n, i);
						break;
					case "selectionchange": if (Lr) break;
					case "keydown":
					case "keyup": Hr(s, n, i);
				}
				var b;
				if (er) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else cr ? or(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (rr && n.locale !== "ko" && (cr || x !== "onCompositionStart" ? x === "onCompositionEnd" && cr && (b = Cn()) : (bn = i, xn = "value" in bn ? bn.value : bn.textContent, cr = !0)), y = Ad(r, x), 0 < y.length && (x = new Vn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = sr(n), b !== null && (x.data = b)))), (b = nr ? lr(e, n) : ur(e, n)) && (x = Ad(r, "onBeforeInput"), 0 < x.length && (y = new Vn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), yd(s, e, r, n, i);
			}
			wd(s, t);
		});
	}
	function kd(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Ad(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = gn(e, n), i != null && r.unshift(kd(e, i, a)), i = gn(e, t), i != null && r.push(kd(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function jd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Md(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = gn(n, a), l != null && o.unshift(kd(n, l, c))) : i || (l = gn(n, a), l != null && o.push(kd(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Nd = /\r\n?/g, Pd = /\u0000|\uFFFD/g;
	function Fd(e) {
		return (typeof e == "string" ? e : "" + e).replace(Nd, "\n").replace(Pd, "");
	}
	function Id(e, t) {
		return t = Fd(t), Fd(e) === t;
	}
	function Y(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || $t(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && $t(e, "" + r);
				break;
			case "className":
				Rt(e, "class", r);
				break;
			case "tabIndex":
				Rt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				Rt(e, n, r);
				break;
			case "style":
				nn(e, r, o);
				break;
			case "data": if (t !== "object") {
				Rt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = sn("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && Y(e, t, "name", a.name, a, null), Y(e, t, "formEncType", a.formEncType, a, null), Y(e, t, "formMethod", a.formMethod, a, null), Y(e, t, "formTarget", a.formTarget, a, null)) : (Y(e, t, "encType", a.encType, a, null), Y(e, t, "method", a.method, a, null), Y(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = sn("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = cn);
				break;
			case "onScroll":
				r != null && q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && q("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = sn("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				q("beforetoggle", e), q("toggle", e), Lt(e, "popover", r);
				break;
			case "xlinkActuate":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				zt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				zt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				zt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				zt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Lt(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = an.get(n) || n, Lt(e, n, r));
		}
	}
	function Ld(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				nn(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? $t(e, r) : (typeof r == "number" || typeof r == "bigint") && $t(e, "" + r);
				break;
			case "onScroll":
				r != null && q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && q("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = cn);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!At.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[gt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Lt(e, n, r);
			}
		}
	}
	function Rd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				q("error", e), q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: Y(e, t, o, s, n, null);
					}
				}
				a && Y(e, t, "srcSet", n.srcSet, n, null), r && Y(e, t, "src", n.src, n, null);
				return;
			case "input":
				q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: Y(e, t, r, d, n, null);
					}
				}
				Jt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Y(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Xt(e, !!r, n, !0) : Xt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: Y(e, t, s, c, n, null);
				}
				Qt(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Y(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				q("beforetoggle", e), q("toggle", e), q("cancel", e), q("close", e);
				break;
			case "iframe":
			case "object":
				q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < Sd.length; r++) q(Sd[r], e);
				break;
			case "image":
				q("error", e), q("load", e);
				break;
			case "details":
				q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": q("error", e), q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: Y(e, t, u, r, n, null);
				}
				return;
			default: if (rn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Ld(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Y(e, t, c, r, n, null));
	}
	function zd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Y(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && Y(e, t, p, m, r, f);
					}
				}
				qt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Y(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Y(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Xt(e, !!n, n ? [] : "", !1) : Xt(e, !!n, t, !0)) : Xt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Y(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && Y(e, t, s, a, r, o);
				}
				Zt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Y(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Y(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Y(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: Y(e, t, u, p, r, m);
				}
				return;
			default: if (rn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Ld(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Ld(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Y(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Y(e, t, f, p, r, m);
	}
	function Bd(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Vd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Bd(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Bd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Hd = null, Ud = null;
	function Wd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Gd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Kd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function qd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var X = null;
	function Jd() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== X && (X = e, !0) : (X = null, !1);
	}
	var Z = typeof setTimeout == "function" ? setTimeout : void 0, Q = typeof clearTimeout == "function" ? clearTimeout : void 0, $ = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : $ === void 0 ? Z : function(e) {
		return $.resolve(null).then(e).catch(Xd);
	};
	function Xd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Zd(e) {
		return e === "head";
	}
	function Qd(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Np(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") pf(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, pf(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[St] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && pf(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Np(t);
	}
	function $d(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function ef(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					ef(n), Ct(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function tf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[St]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = cf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function nf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function rf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function of(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function sf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function cf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var lf = null;
	function uf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return cf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function df(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ff(e, t, n) {
		switch (t = Wd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function pf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Ct(e);
	}
	var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
	function gf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var _f = E.d;
	E.d = {
		f: vf,
		r: yf,
		D: Sf,
		C: Cf,
		L: wf,
		m: Tf,
		X: Df,
		S: Ef,
		M: Of
	};
	function vf() {
		var e = _f.f(), t = Du();
		return e || t;
	}
	function yf(e) {
		var t = Tt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Ms(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Kt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Rd(t, "link", e), Ot(t), r.head.appendChild(t)));
		}
	}
	function Sf(e) {
		_f.D(e), xf("dns-prefetch", e, null);
	}
	function Cf(e, t) {
		_f.C(e, t), xf("preconnect", e, t);
	}
	function wf(e, t, n) {
		_f.L(e, t, n);
		var r = bf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Kt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Kt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Kt(n.imageSizes) + "\"]")) : i += "[href=\"" + Kt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			mf.has(a) || (e = f({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Rd(t, "link", e), Ot(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Kt(r) + "\"][href=\"" + Kt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!mf.has(a) && (e = f({
				rel: "modulepreload",
				href: e
			}, t), mf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Rd(r, "link", e), Ot(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = Dt(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = f({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = mf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					Ot(c), Rd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Df(e, t) {
		_f.X(e, t);
		var n = bf;
		if (n && e) {
			var r = Dt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), Ot(a), Rd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Of(e, t) {
		_f.M(e, t);
		var n = bf;
		if (n && e) {
			var r = Dt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), Ot(a), Rd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var a = (a = ve.current) ? gf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = Dt(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var o = Dt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), mf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, mf.set(e, n), o || Nf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = Dt(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + Kt(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return f({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Rd(t, "link", n), Ot(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Kt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Kt(n.href) + "\"]");
				if (r) return t.instance = r, Ot(r), r;
				var a = f({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Ot(r), Rd(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, Ot(o), o;
				r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), Ot(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Rd(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, Ot(a), a) : (r = n, (a = mf.get(o)) && (r = f({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Ot(a), Rd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Rf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Bf = null;
	function Vf(e, t, n) {
		if (Bf === null) {
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[St] || a[ht] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Ot(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), Ot(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Rd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Kf = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Vd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Kf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: b,
		Provider: null,
		Consumer: null,
		_currentValue: D,
		_currentValue2: D,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = it(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = it(0), this.hiddenUpdates = it(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = hi(3, null, null, t), e.current = a, a.stateNode = e, t = ha(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ja(a), e;
	}
	function tp(e) {
		return e ? (e = pi, e) : pi;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Xa(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Za(e, r, t), n !== null && (Su(n, e, t), Qa(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = ui(e, 67108864);
			t !== null && Su(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = bu();
			t = ut(t);
			var n = ui(e, t);
			n !== null && Su(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = T.T;
		T.T = null;
		var a = E.p;
		try {
			E.p = 2, up(e, t, n, r);
		} finally {
			E.p = a, T.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = T.T;
		T.T = null;
		var a = E.p;
		try {
			E.p = 8, up(e, t, n, r);
		} finally {
			E.p = a, T.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) J(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = Tt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = $e(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ke(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									cd(a), !(z & 6) && (lu = Pe() + 500, ld(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = ui(a, 2), s !== null && Su(s, a, 2), Du(), ip(a, 2);
					}
					if (a = dp(r), a === null && J(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else J(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = un(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = wt(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Fe()) {
				case Ie: return 2;
				case Le: return 8;
				case Re:
				case ze: return 32;
				case Be: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Tt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = wt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, pt(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, pt(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				ln = r, n.target.dispatchEvent(r), ln = null;
			} else return t = Tt(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, n) {
		e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = Tt(n);
				a !== null && (e.splice(t, 3), t -= 3, As(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[gt] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[gt] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		np(n, bu(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), Du(), t[_t] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = ft();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = n.version;
	if (Lp !== "19.2.8") throw Error(i(527, Lp, "19.2.8"));
	E.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.8",
		rendererPackageName: "react-dom",
		currentDispatcherRef: T,
		reconcilerVersion: "19.2.8"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Ue = zp.inject(Rp), We = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = $s, s = ec, c = tc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[_t] = t.current, Dd(e), new Fp(t);
	};
})), _e = /* @__PURE__ */ D(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = ge();
})), ve = /* @__PURE__ */ D(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), ye = /* @__PURE__ */ D(((e, t) => {
	t.exports = ve();
})), be = /* @__PURE__ */ D(((e) => {
	var t = de();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, u = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, l(c) && u({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return l(c) && u({ inst: c }), e(function() {
				l(c) && u({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function l(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function u(e, t) {
		return t();
	}
	var d = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? u : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? d : t.useSyncExternalStore;
})), xe = /* @__PURE__ */ D(((e, t) => {
	t.exports = be();
})), Se = /* @__PURE__ */ D(((e) => {
	var t = de(), n = xe();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, u) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return u !== void 0 && u(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			r,
			u
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), Ce = /* @__PURE__ */ D(((e, t) => {
	t.exports = Se();
})), O = /* @__PURE__ */ le(de(), 1), we = _e(), k = ye(), Te = /* @__PURE__ */ le(Ce(), 1), Ee = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e))
	}, o = t = e(r, i, a);
	return a;
}, De = ((e) => e ? Ee(e) : Ee), { useSyncExternalStoreWithSelector: Oe } = Te.default, ke = (e) => e;
function Ae(e, t = ke, n) {
	let r = Oe(e.subscribe, e.getState, e.getInitialState, t, n);
	return O.useDebugValue(r), r;
}
var je = (e, t) => {
	let n = De(e), r = (e, r = t) => Ae(n, e, r);
	return Object.assign(r, n), r;
}, Me = ((e, t) => e ? je(e, t) : je);
typeof window < "u" && (window.document?.createElement || window.navigator?.product === "ReactNative") ? O.useLayoutEffect : O.useEffect;
function Ne(e, t, n) {
	if (!e) return;
	if (n(e) === !0) return e;
	let r = t ? e.return : e.child;
	for (; r;) {
		let e = Ne(r, t, n);
		if (e) return e;
		r = t ? null : r.sibling;
	}
}
function Pe(e) {
	try {
		return Object.defineProperties(e, {
			_currentRenderer: {
				get() {
					return null;
				},
				set() {}
			},
			_currentRenderer2: {
				get() {
					return null;
				},
				set() {}
			}
		});
	} catch {
		return e;
	}
}
var Fe = /* @__PURE__ */ Pe(/* @__PURE__ */ O.createContext(null)), Ie = class extends O.Component {
	render() {
		return /* @__PURE__ */ O.createElement(Fe.Provider, { value: this._reactInternals }, this.props.children);
	}
};
function Le() {
	let e = O.useContext(Fe);
	if (e === null) throw Error("its-fine: useFiber must be called within a <FiberProvider />!");
	let t = O.useId();
	return O.useMemo(() => {
		for (let n of [e, e?.alternate]) {
			if (!n) continue;
			let e = Ne(n, !1, (e) => {
				let n = e.memoizedState;
				for (; n;) {
					if (n.memoizedState === t) return !0;
					n = n.next;
				}
			});
			if (e) return e;
		}
	}, [e, t]);
}
var Re = Symbol.for("react.context"), ze = (e) => typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === Re;
function Be() {
	let e = Le(), [t] = O.useState(() => /* @__PURE__ */ new Map());
	t.clear();
	let n = e;
	for (; n;) {
		let e = n.type;
		ze(e) && e !== Fe && !t.has(e) && t.set(e, O.use(Pe(e))), n = n.return;
	}
	return t;
}
function Ve() {
	let e = Be();
	return O.useMemo(() => Array.from(e.keys()).reduce((t, n) => (r) => /* @__PURE__ */ O.createElement(t, null, /* @__PURE__ */ O.createElement(n.Provider, {
		...r,
		value: e.get(n)
	})), (e) => /* @__PURE__ */ O.createElement(Ie, { ...e })), [e]);
}
function He(e) {
	if (typeof requestAnimationFrame == "function") {
		let t = requestAnimationFrame(e);
		return () => cancelAnimationFrame(t);
	}
	let t = setTimeout(e, 16);
	return () => clearTimeout(t);
}
function Ue() {
	if (!O.Activity) throw Error("its-fine: useActivityBridge requires React 19.2 or later!");
	let e = Le(), [t] = O.useState(() => {
		let t = [], n = !1;
		Ne(e, !0, (e) => {
			if (e.elementType === O.Activity) {
				let n = e.child?.tag === 22 ? e.child.stateNode : null;
				if (typeof n?._visibility != "number") throw Error("its-fine: unsupported React Activity internals!");
				t.push(n);
			} else e.tag === 22 && e.return?.elementType !== O.Activity && (n = !0);
		});
		let r = "hidden", i = /* @__PURE__ */ new Set(), a, o = {
			mounted: !1,
			connected: !1,
			subscribe(e) {
				return i.add(e), () => {
					i.delete(e);
				};
			},
			sync(e) {
				o.mounted && !o.connected && n && t.length > 0 ? a ||= He(() => {
					a = void 0, o.sync(!0);
				}) : (a?.(), a = void 0);
				let s = r;
				if (o.mounted ? o.connected ? s = "visible" : e && (s = t.every((e) => !!(e._visibility & 1)) ? "visible" : "hidden") : s = "hidden", r !== s) {
					r = s;
					for (let e of i) e();
				}
			},
			Bridge({ children: e }) {
				return /* @__PURE__ */ O.createElement(O.Activity, { mode: O.useSyncExternalStore(o.subscribe, () => r, () => "hidden") }, e);
			}
		};
		return o;
	});
	return O.useInsertionEffect(() => (t.mounted = !0, queueMicrotask(() => t.sync(!1)), () => {
		t.mounted = !1, queueMicrotask(() => t.sync(!1));
	}), [t]), O.useLayoutEffect(() => (t.connected = !0, t.sync(!1), () => {
		t.connected = !1, t.sync(!0);
	}), [t]), t.Bridge;
}
// node_modules/scheduler/cjs/scheduler.production.js
var We = /* @__PURE__ */ D(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, re());
			else {
				var t = n(l);
				t !== null && oe(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, ee = -1;
	function te() {
		return g ? !0 : !(e.unstable_now() - ee < w);
	}
	function ne() {
		if (g = !1, S) {
			var t = e.unstable_now();
			ee = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && oe(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? re() : S = !1;
			}
		}
	}
	var re;
	if (typeof y == "function") re = function() {
		y(ne);
	};
	else if (typeof MessageChannel < "u") {
		var ie = new MessageChannel(), ae = ie.port2;
		ie.port1.onmessage = ne, re = function() {
			ae.postMessage(null);
		};
	} else re = function() {
		_(ne, 0);
	};
	function oe(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, oe(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, re()))), r;
	}, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), Ge = /* @__PURE__ */ le((/* @__PURE__ */ D(((e, t) => {
	t.exports = We();
})))()), Ke = /* @__PURE__ */ ((e, t) => typeof window < "u" && ((e = window.document)?.createElement || (t = window.navigator)?.product === "ReactNative"))() ? O.useLayoutEffect : O.useEffect;
function qe(e) {
	let t = O.useRef(e);
	return Ke(() => void (t.current = e), [e]), t;
}
function Je({ promise: e, onSettled: t }) {
	return O.use(e), Ke(t, [t]), null;
}
function Ye() {
	let [e, t] = O.useState(null), n = O.useCallback(() => t(null), []), r = O.useCallback((e) => t((t) => t ?? Promise.resolve(e).then(() => {}, () => {})), []);
	return [e ? /*#__PURE__*/ (0, k.jsx)(O.Suspense, {
		fallback: null,
		children: /*#__PURE__*/ (0, k.jsx)(Je, {
			promise: e,
			onSettled: n
		})
	}) : null, r];
}
var Xe = O.Activity ? Ue : () => O.Fragment;
function Ze() {
	let e = Le(), t = Ve(), n = Xe();
	return O.useMemo(() => ({ children: r }) => {
		let i = Ne(e, !0, (e) => e.type === O.StrictMode) ? O.StrictMode : O.Fragment;
		return /*#__PURE__*/ (0, k.jsx)(i, { children: /*#__PURE__*/ (0, k.jsx)(n, { children: /*#__PURE__*/ (0, k.jsx)(t, { children: r }) }) });
	}, [
		e,
		t,
		n
	]);
}
function Qe({ set: e }) {
	return Ke(() => (e(new Promise(() => null)), () => e(!1)), [e]), null;
}
var $e = /* @__PURE__ */ ((e) => (e = class extends O.Component {
	constructor(...e) {
		super(...e), this.state = { error: !1 };
	}
	componentDidCatch(e) {
		this.props.set(e);
	}
	render() {
		return this.state.error ? null : this.props.children;
	}
}, e.getDerivedStateFromError = () => ({ error: !0 }), e))();
function et(e) {
	let t = e.root;
	for (; t.getState().previousRoot;) t = t.getState().previousRoot;
	return t;
}
var tt = (e) => e && e.isOrthographicCamera, nt = (e) => e && e.hasOwnProperty("current"), rt = (e) => e != null && (typeof e == "string" || typeof e == "number" || e.isColor), it = () => {};
function at(e) {
	let t = typeof window < "u" ? window.devicePixelRatio ?? 2 : 1;
	return Array.isArray(e) ? Math.min(Math.max(e[0], t), e[1]) : e;
}
function ot(e) {
	if (typeof window > "u" || typeof window.matchMedia != "function" || !window.devicePixelRatio) return () => {};
	let t, n = () => {
		try {
			var e;
			t = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`), typeof t?.addEventListener == "function" ? t.addEventListener("change", i) : (e = t) == null || e.addListener == null || e.addListener(i);
		} catch {
			t = void 0;
		}
	}, r = () => {
		var e;
		typeof t?.removeEventListener == "function" ? t.removeEventListener("change", i) : (e = t) == null || e.removeListener == null || e.removeListener(i), t = void 0;
	}, i = () => {
		r(), n(), e();
	};
	return n(), r;
}
function st(e) {
	return e.__r3f?.root.getState();
}
var ct = {
	obj: (e) => e === Object(e) && !ct.arr(e) && typeof e != "function",
	fun: (e) => typeof e == "function",
	str: (e) => typeof e == "string",
	num: (e) => typeof e == "number",
	boo: (e) => typeof e == "boolean",
	und: (e) => e === void 0,
	nul: (e) => e === null,
	arr: (e) => Array.isArray(e),
	equ(e, t, { arrays: n = "shallow", objects: r = "reference", strict: i = !0 } = {}) {
		if (typeof e != typeof t || !!e != !!t) return !1;
		if (ct.str(e) || ct.num(e) || ct.boo(e)) return e === t;
		let a = ct.obj(e);
		if (a && r === "reference") return e === t;
		let o = ct.arr(e);
		if (o && n === "reference") return e === t;
		if ((o || a) && e === t) return !0;
		let s;
		for (s in e) if (!(s in t)) return !1;
		if (a && n === "shallow" && r === "shallow") {
			for (s in i ? t : e) if (!ct.equ(e[s], t[s], {
				strict: i,
				objects: "reference"
			})) return !1;
		} else for (s in i ? t : e) if (e[s] !== t[s]) return !1;
		if (ct.und(s)) {
			if (o && e.length === 0 && t.length === 0 || a && Object.keys(e).length === 0 && Object.keys(t).length === 0) return !0;
			if (e !== t) return !1;
		}
		return !0;
	}
};
function lt(e) {
	e.type !== "Scene" && (e.dispose == null || e.dispose());
	for (let t in e) {
		let n = e[t];
		n?.type !== "Scene" && (n == null || n.dispose == null || n.dispose());
	}
}
var ut = [
	"children",
	"key",
	"ref"
];
function dt(e) {
	let t = {};
	for (let n in e) ut.includes(n) || (t[n] = e[n]);
	return t;
}
function ft(e, t, n, r) {
	let i = e, a = i?.__r3f;
	return a || (a = {
		root: t,
		type: n,
		parent: null,
		children: [],
		props: dt(r),
		object: i,
		eventCount: 0,
		handlers: {},
		previousVisible: void 0,
		isHidden: !1
	}, i && (i.__r3f = a)), a;
}
function pt(e, t) {
	if (!t.includes("-") || t in e) return {
		root: e,
		key: t,
		target: e[t]
	};
	let n = e, r = t.split("-");
	for (let i of r) {
		if (typeof n != "object" || !n) {
			if (n !== void 0) {
				let e = r.slice(r.indexOf(i)).join("-");
				return {
					root: n,
					key: e,
					target: void 0
				};
			}
			return {
				root: e,
				key: t,
				target: void 0
			};
		}
		t = i, e = n, n = n[t];
	}
	return {
		root: e,
		key: t,
		target: n
	};
}
var mt = /-\d+$/;
function ht(e, t) {
	if (ct.str(t.props.attach)) {
		if (mt.test(t.props.attach)) {
			let n = t.props.attach.replace(mt, ""), { root: r, key: i } = pt(e.object, n);
			Array.isArray(r[i]) || (r[i] = []);
		}
		let { root: n, key: r } = pt(e.object, t.props.attach);
		t.previousAttach = n[r], n[r] = t.object;
	} else ct.fun(t.props.attach) && (t.previousAttach = t.props.attach(e.object, t.object));
}
function gt(e, t) {
	if (ct.str(t.props.attach)) {
		let { root: n, key: r } = pt(e.object, t.props.attach), i = t.previousAttach;
		i === void 0 ? delete n[r] : n[r] = i;
	} else t.previousAttach == null || t.previousAttach(e.object, t.object);
	delete t.previousAttach;
}
var _t = [
	...ut,
	"args",
	"dispose",
	"attach",
	"object",
	"onUpdate",
	"dispose"
], vt = /* @__PURE__ */ new Map();
function yt(e) {
	let t = vt.get(e.constructor);
	try {
		t || (t = new e.constructor(), vt.set(e.constructor, t));
	} catch {}
	return t;
}
function bt(e, t) {
	let n = {};
	for (let r in t) if (!_t.includes(r) && !ct.equ(t[r], e.props[r])) {
		n[r] = t[r];
		for (let e in t) e.startsWith(`${r}-`) && (n[e] = t[e]);
	}
	for (let r in e.props) {
		if (_t.includes(r) || t.hasOwnProperty(r)) continue;
		let { root: i, key: a } = pt(e.object, r);
		if (i.constructor && i.constructor.length === 0) {
			let e = yt(i);
			ct.und(e) || (n[r] = e[a]);
		} else n[r] = 0;
	}
	return n;
}
var xt = [
	"map",
	"emissiveMap",
	"sheenColorMap",
	"specularColorMap",
	"envMap"
], St = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;
function Ct(t, n) {
	var r;
	let i = t.__r3f, a = i && et(i).getState(), o = i?.eventCount;
	for (let r in n) {
		let o = n[r];
		if (_t.includes(r)) continue;
		if (i && St.test(r)) {
			typeof o == "function" ? i.handlers[r] = o : delete i.handlers[r], i.eventCount = Object.keys(i.handlers).length;
			continue;
		}
		if (o === void 0) continue;
		if (r === "visible" && i != null && i.isHidden && i.previousVisible !== void 0) {
			i.previousVisible = o;
			continue;
		}
		let { root: c, key: l, target: u } = pt(t, r);
		if (u === void 0 && (typeof c != "object" || !c)) throw Error(`R3F: Cannot set "${r}". Ensure it is an object before setting "${l}".`);
		if (u instanceof e.Layers && o instanceof e.Layers) u.mask = o.mask;
		else if (u instanceof e.Color && rt(o)) u.set(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof u.copy == "function" && o != null && o.constructor && u.constructor === o.constructor) u.copy(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && Array.isArray(o)) typeof u.fromArray == "function" ? u.fromArray(o) : u.set(...o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof o == "number") typeof u.setScalar == "function" ? u.setScalar(o) : u.set(o);
		else if (c instanceof e.ShaderMaterial && l === "uniforms" && ct.obj(o)) {
			ct.obj(c.uniforms) || (c.uniforms = {});
			let e = c.uniforms, t = o;
			for (let n in t) {
				let r = t[n], i = e[n];
				i ? Object.assign(i, r) : e[n] = { ...r };
			}
		} else {
			var s;
			c[l] = o, a && !a.linear && xt.includes(l) && (s = c[l]) != null && s.isTexture && c[l].format === e.RGBAFormat && c[l].type === e.UnsignedByteType && (c[l].colorSpace = e.SRGBColorSpace);
		}
	}
	if (i != null && i.parent && a != null && a.internal && (r = i.object) != null && r.isObject3D && o !== i.eventCount) {
		let e = i.object, t = a.internal.interaction.indexOf(e);
		t > -1 && a.internal.interaction.splice(t, 1), i.eventCount && e.raycast !== null && a.internal.interaction.push(e);
	}
	return i && i.props.attach === void 0 && (i.object.isBufferGeometry ? i.props.attach = "geometry" : i.object.isMaterial && (i.props.attach = "material")), i && wt(i), t;
}
function wt(e) {
	var t;
	if (!e.parent) return;
	e.props.onUpdate == null || e.props.onUpdate(e.object);
	let n = (t = e.root) == null || t.getState == null ? void 0 : t.getState();
	n && n.internal.frames === 0 && n.invalidate();
}
function Tt(e, t) {
	e.manual || (tt(e) ? (e.left = t.width / -2, e.right = t.width / 2, e.top = t.height / 2, e.bottom = t.height / -2) : e.aspect = t.width / t.height, e.updateProjectionMatrix());
}
var Et = (e) => e?.isObject3D;
function Dt(e) {
	return (e.eventObject || e.object).uuid + "/" + e.index + e.instanceId;
}
function Ot(e, t, n, r) {
	let i = n.get(t);
	i && (n.delete(t), n.size === 0 && (e.delete(r), i.target.releasePointerCapture(r)));
}
function kt(e, t, n) {
	let { internal: r } = e.getState();
	for (let e = 0; e < r.interaction.length; e++) r.interaction[e] === t && (r.interaction[e] = n);
	for (let e = 0; e < r.initialHits.length; e++) r.initialHits[e] === t && (r.initialHits[e] = n);
	r.hovered.forEach((e, i) => {
		if (e.eventObject === t || e.object === t) {
			r.hovered.delete(i);
			let a = {
				...e,
				eventObject: e.eventObject === t ? n : e.eventObject,
				object: e.object === t ? n : e.object
			};
			r.hovered.set(Dt(a), a);
		}
	}), r.capturedMap.forEach((e) => {
		for (let [r, i] of Array.from(e)) {
			let { intersection: a } = i;
			(r === t || a.object === t || a.eventObject === t) && (r === t && e.delete(r), e.set(r === t ? n : r, {
				...i,
				intersection: {
					...a,
					object: a.object === t ? n : a.object,
					eventObject: a.eventObject === t ? n : a.eventObject
				}
			}));
		}
	});
}
function At(e, t) {
	let { internal: n } = e.getState();
	n.interaction = n.interaction.filter((e) => e !== t), n.initialHits = n.initialHits.filter((e) => e !== t), n.hovered.forEach((e, r) => {
		(e.eventObject === t || e.object === t) && n.hovered.delete(r);
	}), n.capturedMap.forEach((e, r) => {
		Ot(n.capturedMap, t, e, r);
	});
}
function jt(t) {
	function n(e) {
		let { internal: n } = t.getState(), r = e.offsetX - n.initialClick[0], i = e.offsetY - n.initialClick[1];
		return Math.round(Math.sqrt(r * r + i * i));
	}
	function r(e) {
		return e.filter((e) => [
			"Move",
			"Over",
			"Enter",
			"Out",
			"Leave"
		].some((t) => e.__r3f?.handlers["onPointer" + t]));
	}
	function i(e, n) {
		let r = t.getState(), i = /* @__PURE__ */ new Set(), a = [], o = n ? n(r.internal.interaction) : r.internal.interaction;
		for (let e = 0; e < o.length; e++) {
			let t = st(o[e]);
			t && (t.raycaster.camera = void 0);
		}
		r.previousRoot || r.events.compute == null || r.events.compute(e, r);
		function s(t) {
			let n = st(t);
			return !n || !n.events.enabled || n.raycaster.camera === null ? [] : (n.raycaster.camera === void 0 && (n.events.compute == null || n.events.compute(e, n, n.previousRoot?.getState()), n.raycaster.camera === void 0 && (n.raycaster.camera = null)), n.raycaster.camera ? n.raycaster.intersectObject(t, !0) : []);
		}
		let c = o.flatMap(s).sort((e, t) => {
			let n = st(e.object), r = st(t.object);
			return !n || !r ? e.distance - t.distance : r.events.priority - n.events.priority || e.distance - t.distance;
		}).filter((e) => {
			let t = Dt(e);
			return !i.has(t) && (i.add(t), !0);
		});
		r.events.filter && (c = r.events.filter(c, r));
		for (let e of c) {
			let t = e.object;
			for (; t;) {
				var l;
				(l = t.__r3f) != null && l.eventCount && a.push({
					...e,
					eventObject: t
				}), t = t.parent;
			}
		}
		if ("pointerId" in e && r.internal.capturedMap.has(e.pointerId)) for (let t of r.internal.capturedMap.get(e.pointerId).values()) i.has(Dt(t.intersection)) || a.push(t.intersection);
		return a;
	}
	function a(t, n, r, i) {
		if (t.length) {
			let a = { stopped: !1 };
			for (let s of t) {
				let c = st(s.object);
				if (c || s.object.traverseAncestors((e) => {
					let t = st(e);
					if (t) return c = t, !1;
				}), c) {
					let { raycaster: l, pointer: u, camera: d, internal: f } = c, p = new e.Vector3(u.x, u.y, 0).unproject(d), m = (e) => f.capturedMap.get(e)?.has(s.eventObject) ?? !1, h = (e) => {
						let t = {
							intersection: s,
							target: n.target
						};
						f.capturedMap.has(e) ? f.capturedMap.get(e).set(s.eventObject, t) : f.capturedMap.set(e, /* @__PURE__ */ new Map([[s.eventObject, t]])), n.target.setPointerCapture(e);
					}, g = (e) => {
						let t = f.capturedMap.get(e);
						t && Ot(f.capturedMap, s.eventObject, t, e);
					}, _ = {};
					for (let e in n) {
						let t = n[e];
						typeof t != "function" && (_[e] = t);
					}
					let v = {
						...s,
						..._,
						pointer: u,
						intersections: t,
						stopped: a.stopped,
						delta: r,
						unprojectedPoint: p,
						ray: l.ray,
						camera: d,
						stopPropagation() {
							let e = "pointerId" in n && f.capturedMap.get(n.pointerId);
							(!e || e.has(s.eventObject)) && (v.stopped = a.stopped = !0, f.hovered.size && Array.from(f.hovered.values()).find((e) => e.eventObject === s.eventObject) && o([...t.slice(0, t.indexOf(s)), s]));
						},
						target: {
							hasPointerCapture: m,
							setPointerCapture: h,
							releasePointerCapture: g
						},
						currentTarget: {
							hasPointerCapture: m,
							setPointerCapture: h,
							releasePointerCapture: g
						},
						nativeEvent: n
					};
					if (i(v), a.stopped === !0) break;
				}
			}
		}
		return t;
	}
	function o(e) {
		let { internal: n } = t.getState();
		for (let t of n.hovered.values()) if (!e.length || !e.find((e) => e.object === t.object && e.index === t.index && e.instanceId === t.instanceId)) {
			let r = t.eventObject.__r3f;
			if (n.hovered.delete(Dt(t)), r != null && r.eventCount) {
				let n = r.handlers, i = {
					...t,
					intersections: e
				};
				n.onPointerOut == null || n.onPointerOut(i), n.onPointerLeave == null || n.onPointerLeave(i);
			}
		}
	}
	function s(e, t) {
		for (let n = 0; n < t.length; n++) {
			let r = t[n].__r3f;
			r == null || r.handlers.onPointerMissed == null || r.handlers.onPointerMissed(e);
		}
	}
	function c(e) {
		switch (e) {
			case "onPointerLeave":
			case "onPointerCancel": return () => o([]);
			case "onLostPointerCapture": return (e) => {
				let { internal: n } = t.getState();
				"pointerId" in e && n.capturedMap.has(e.pointerId) && requestAnimationFrame(() => {
					n.capturedMap.has(e.pointerId) && (n.capturedMap.delete(e.pointerId), o([]));
				});
			};
		}
		return function(c) {
			let { onPointerMissed: l, internal: u } = t.getState();
			u.lastEvent.current = c;
			let d = e === "onPointerMove", f = e === "onClick" || e === "onContextMenu" || e === "onDoubleClick", p = i(c, d ? r : void 0), m = f ? n(c) : 0;
			e === "onPointerDown" && (u.initialClick = [c.offsetX, c.offsetY], u.initialHits = p.map((e) => e.eventObject)), f && !p.length && m <= 2 && (s(c, u.interaction), l && l(c)), d && o(p);
			function h(t) {
				let n = t.eventObject, r = n.__r3f;
				if (!(r != null && r.eventCount)) return;
				let i = r.handlers;
				if (d) {
					if (i.onPointerOver || i.onPointerEnter || i.onPointerOut || i.onPointerLeave) {
						let e = Dt(t), n = u.hovered.get(e);
						n ? n.stopped && t.stopPropagation() : (u.hovered.set(e, t), i.onPointerOver == null || i.onPointerOver(t), i.onPointerEnter == null || i.onPointerEnter(t));
					}
					i.onPointerMove == null || i.onPointerMove(t);
				} else {
					let r = i[e];
					r ? (!f || u.initialHits.includes(n)) && (s(c, u.interaction.filter((e) => !u.initialHits.includes(e))), r(t)) : f && u.initialHits.includes(n) && s(c, u.interaction.filter((e) => !u.initialHits.includes(e)));
				}
			}
			a(p, c, m, h);
		};
	}
	return { handlePointer: c };
}
var Mt = (e) => typeof e?.then == "function", Nt = (e) => Object.assign(Promise.resolve(e), {
	status: "fulfilled",
	value: e
}), Pt = (e) => {
	let t = Promise.reject(e);
	return t.catch(() => {}), Object.assign(t, {
		status: "rejected",
		reason: e
	});
}, Ft = () => {
	let e, t, n = new Promise((r, i) => {
		e = (e) => {
			Object.assign(n, {
				status: "fulfilled",
				value: e
			}), r(e);
		}, t = (e) => {
			Object.assign(n, {
				status: "rejected",
				reason: e
			}), i(e);
		};
	});
	return n.status = "pending", n.catch(() => {}), {
		promise: n,
		resolve: e,
		reject: t
	};
}, It = (e) => !!(e != null && e.render);
function Lt(t, n) {
	let r = {
		canvas: t,
		powerPreference: "high-performance",
		antialias: !0,
		alpha: !0
	};
	return typeof n == "function" ? n(r) : It(n) ? n : new e.WebGLRenderer({
		...r,
		...n
	});
}
function Rt(e) {
	if ((e.hasInitialized == null ? void 0 : e.hasInitialized()) === !1) return;
	let t = A(() => {
		var t;
		return e.dispose ? e.dispose() : (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
	});
	if (Mt(t)) return Promise.resolve(t).catch((e) => console.warn("[R3F] Error disposing renderer", e)).then(() => A(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss()));
	A(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
}
function zt(e, t) {
	if (e) {
		if (t) return Rt(e);
		A(() => {
			var t;
			return (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
		}), A(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
	}
}
function A(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
var Bt = /* @__PURE__ */ O.createContext(null), Vt = (t, n) => {
	let r = Me((r, i) => {
		let a = new e.Vector3(), o = new e.Vector3(), s = new e.Vector3();
		function c(e = i().camera, t = o, n = i().size) {
			let { width: r, height: c, top: l, left: u } = n, d = r / c;
			t.isVector3 ? s.copy(t) : s.set(...t);
			let f = e.getWorldPosition(a).distanceTo(s);
			if (tt(e)) return {
				width: r / e.zoom,
				height: c / e.zoom,
				top: l,
				left: u,
				factor: 1,
				distance: f,
				aspect: d
			};
			{
				let t = e.fov * Math.PI / 180, n = 2 * Math.tan(t / 2) * f, i = r / c * n;
				return {
					width: i,
					height: n,
					top: l,
					left: u,
					factor: r / i,
					distance: f,
					aspect: d
				};
			}
		}
		let l, u = (e) => r((t) => ({ performance: {
			...t.performance,
			current: e
		} })), d = new e.Vector2();
		return {
			set: r,
			get: i,
			gl: null,
			camera: null,
			raycaster: null,
			events: {
				priority: 1,
				enabled: !0,
				connected: !1
			},
			scene: null,
			xr: null,
			invalidate: (e = 1) => t(i(), e),
			advance: (e, t) => n(e, t, i()),
			legacy: !1,
			linear: !1,
			flat: !1,
			controls: null,
			clock: new e.Clock(),
			pointer: d,
			mouse: d,
			frameloop: "always",
			onPointerMissed: void 0,
			performance: {
				current: 1,
				min: .5,
				max: 1,
				debounce: 200,
				regress: () => {
					let e = i();
					l && clearTimeout(l), e.performance.current !== e.performance.min && u(e.performance.min), l = setTimeout(() => u(i().performance.max), e.performance.debounce);
				}
			},
			size: {
				width: 0,
				height: 0,
				top: 0,
				left: 0
			},
			viewport: {
				initialDpr: 0,
				dpr: 0,
				width: 0,
				height: 0,
				top: 0,
				left: 0,
				aspect: 0,
				distance: 0,
				factor: 0,
				getCurrentViewport: c
			},
			setEvents: (e) => r((t) => ({
				...t,
				events: {
					...t.events,
					...e
				}
			})),
			setSize: (e, t, n = 0, a = 0) => {
				let s = i().camera, l = {
					width: e,
					height: t,
					top: n,
					left: a
				};
				r((e) => ({
					size: l,
					viewport: {
						...e.viewport,
						...c(s, o, l)
					}
				}));
			},
			setDpr: (e) => r((t) => {
				let n = at(e);
				return { viewport: {
					...t.viewport,
					dpr: n,
					initialDpr: t.viewport.initialDpr || n
				} };
			}),
			setFrameloop: (e = "always") => {
				let t = i().clock;
				t.stop(), t.elapsedTime = 0, e !== "never" && (t.start(), t.elapsedTime = 0), r(() => ({ frameloop: e }));
			},
			previousRoot: void 0,
			internal: {
				interaction: [],
				hovered: /* @__PURE__ */ new Map(),
				subscribers: [],
				initialClick: [0, 0],
				initialHits: [],
				capturedMap: /* @__PURE__ */ new Map(),
				lastEvent: /*#__PURE__*/ O.createRef(),
				active: !1,
				frames: 0,
				priority: 0,
				subscribe: (e, t, n) => {
					let r = i().internal;
					return r.priority += +(t > 0), r.subscribers.push({
						ref: e,
						priority: t,
						store: n
					}), r.subscribers = r.subscribers.sort((e, t) => e.priority - t.priority), () => {
						let n = i().internal;
						n != null && n.subscribers && (n.priority -= +(t > 0), n.subscribers = n.subscribers.filter((t) => t.ref !== e));
					};
				}
			}
		};
	}), i = r.getState(), a = i.size, o = i.viewport.dpr, s = i.camera;
	return r.subscribe(() => {
		let { camera: e, size: t, viewport: n, gl: i, set: c } = r.getState();
		if (t.width !== a.width || t.height !== a.height || n.dpr !== o) {
			a = t, o = n.dpr, Tt(e, t), n.dpr > 0 && i.setPixelRatio(n.dpr);
			let r = typeof HTMLCanvasElement < "u" && i.domElement instanceof HTMLCanvasElement;
			i.setSize(t.width, t.height, r);
		}
		e !== s && (s = e, c((t) => ({ viewport: {
			...t.viewport,
			...t.viewport.getCurrentViewport(e)
		} })));
	}), r.subscribe((e) => t(e)), r;
};
function Ht() {
	let e = O.useContext(Bt);
	if (!e) throw Error("R3F: Hooks can only be used within the Canvas component!");
	return e;
}
function Ut(e = (e) => e, t) {
	return Ht()(e, t);
}
function Wt(e, t = 0) {
	let n = Ht(), r = n.getState().internal.subscribe, i = qe(e);
	return Ke(() => r(i, t, n), [
		t,
		r,
		n
	]), null;
}
var Gt = 1, Kt = 8, qt = 32, Jt = 2, Yt = 268435456, Xt = { objects: "shallow" };
function Zt(e, t) {
	if (!t && typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement && e.parentElement) {
		let { width: t, height: n, top: r, left: i } = e.parentElement.getBoundingClientRect();
		return {
			width: t,
			height: n,
			top: r,
			left: i
		};
	}
	return !t && typeof OffscreenCanvas < "u" && e instanceof OffscreenCanvas ? {
		width: e.width,
		height: e.height,
		top: 0,
		left: 0
	} : {
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		...t
	};
}
function Qt({ store: t, configuration: n }, r, i) {
	let { gl: a, scene: o, camera: s, shadows: c = !1, linear: l = !1, flat: u = !1, legacy: d = !1, frameloop: f = "always", dpr: p = [1, 2], performance: m, onPointerMissed: h } = i, g = Zt(r, i.size), _ = {
		...i,
		shadows: c,
		linear: l,
		flat: u,
		legacy: d,
		frameloop: f,
		size: g
	}, v = t.getState(), y = v.gl, b = n.previous, x = (e) => !b || !ct.equ(_[e], b[e], Xt);
	n.previous = void 0;
	let S = v.raycaster;
	if (S || v.set({ raycaster: S = new e.Raycaster() }), x("raycaster")) {
		let { params: e, ...t } = i.raycaster ?? {};
		Ct(S, {
			...t,
			params: {
				...S.params,
				...e
			}
		});
	}
	if (!v.camera || v.camera === n.camera && x("camera")) {
		n.camera = s;
		let t = s?.isCamera, r = t ? s : i.orthographic ? new e.OrthographicCamera(0, 0, 0, 0, .1, 1e3) : new e.PerspectiveCamera(75, 0, .1, 1e3);
		t || (r.position.z = 5, s && (Ct(r, s), r.manual || ("aspect" in s || "left" in s || "right" in s || "bottom" in s || "top" in s) && (r.manual = !0, r.updateProjectionMatrix())), !v.camera && !(s != null && s.rotation) && r.lookAt(0, 0, 0)), v.set({ camera: r }), S.camera = r;
	}
	if (!v.scene) {
		let n;
		o != null && o.isScene ? (n = o, ft(n, t, "", {})) : (n = new e.Scene(), ft(n, t, "", {}), o && Ct(n, o)), v.set({ scene: n });
	}
	if (i.events && !v.events.handlers && v.set({ events: i.events(t) }), x("size") && v.setSize(g.width, g.height, g.top, g.left), v.viewport.dpr !== at(p) && v.setDpr(p), x("frameloop") && v.setFrameloop(f), x("onPointerMissed") && v.set({ onPointerMissed: h }), m && x("performance") && v.set((e) => ({ performance: {
		...e.performance,
		...m
	} })), !v.xr) {
		let e = (e, n) => {
			let r = t.getState();
			r.frameloop !== "never" && ar(e, !0, r, n);
		}, n = () => {
			let n = t.getState();
			n.gl.xr.enabled = n.gl.xr.isPresenting, n.gl.xr.setAnimationLoop(n.gl.xr.isPresenting ? e : null), n.gl.xr.isPresenting || ir(n);
		}, r = {
			connect() {
				let e = t.getState().gl;
				e.xr.addEventListener("sessionstart", n), e.xr.addEventListener("sessionend", n);
			},
			disconnect() {
				let e = t.getState().gl;
				e.xr.removeEventListener("sessionstart", n), e.xr.removeEventListener("sessionend", n);
			}
		};
		typeof y.xr?.addEventListener == "function" && r.connect(), v.set({ xr: r });
	}
	if (y.shadowMap && x("shadows")) {
		let t = y.shadowMap.enabled, n = y.shadowMap.type;
		if (y.shadowMap.enabled = !!c, ct.boo(c)) y.shadowMap.type = e.PCFSoftShadowMap;
		else if (ct.str(c)) {
			let t = {
				basic: e.BasicShadowMap,
				percentage: e.PCFShadowMap,
				soft: e.PCFSoftShadowMap,
				variance: e.VSMShadowMap
			};
			y.shadowMap.type = t[c] ?? e.PCFSoftShadowMap;
		} else ct.obj(c) && Object.assign(y.shadowMap, c);
		(t !== y.shadowMap.enabled || n !== y.shadowMap.type) && (y.shadowMap.needsUpdate = !0);
	}
	let C = a && !ct.fun(a) && !It(a) ? a : void 0;
	x("legacy") && (e.ColorManagement.enabled = !d, v.set({ legacy: d })), x("linear") && (C?.outputColorSpace === void 0 && (y.outputColorSpace = l ? e.LinearSRGBColorSpace : e.SRGBColorSpace), v.set({ linear: l })), x("flat") && (C?.toneMapping === void 0 && (y.toneMapping = u ? e.NoToneMapping : e.ACESFilmicToneMapping), v.set({ flat: u })), C && x("gl") && Ct(y, C), n.previous = _;
}
function $t(e) {
	let t = () => e.store.getState().gl?.xr, n = () => {
		var r, i, a;
		let o = e.store.getState();
		if ((r = t()) != null && r.isPresenting || (i = t()) != null && i.getSession != null && i.getSession()) {
			t().addEventListener("sessionend", n);
			return;
		}
		(a = t()) == null || a.removeEventListener == null || a.removeEventListener("sessionend", n);
		let s = e.configuration.previous;
		if (!s) return;
		let c = s.dpr ?? [1, 2];
		o.viewport.dpr !== at(c) && o.setDpr(c);
	}, r = ot(n);
	return () => {
		var e;
		r(), (e = t()) == null || e.removeEventListener == null || e.removeEventListener("sessionend", n);
	};
}
var en = {
	name: "@react-three/fiber",
	version: "9.8.2",
	description: "A React renderer for Threejs",
	keywords: [
		"react",
		"renderer",
		"fiber",
		"three",
		"threejs"
	],
	author: "Paul Henschel (https://github.com/drcmda)",
	license: "MIT",
	maintainers: [
		"Josh Ellis (https://github.com/joshuaellis)",
		"Cody Bennett (https://github.com/codyjasonbennett)",
		"Kris Baumgarter (https://github.com/krispya)"
	],
	bugs: { url: "https://github.com/pmndrs/react-three-fiber/issues" },
	homepage: "https://github.com/pmndrs/react-three-fiber#readme",
	repository: {
		type: "git",
		url: "git+https://github.com/pmndrs/react-three-fiber.git"
	},
	collective: {
		type: "opencollective",
		url: "https://opencollective.com/react-three-fiber"
	},
	main: "dist/react-three-fiber.cjs.js",
	module: "dist/react-three-fiber.esm.js",
	types: "dist/react-three-fiber.cjs.d.ts",
	"react-native": "native/dist/react-three-fiber-native.cjs.js",
	files: [
		"dist",
		"native",
		"react-reconciler",
		"CHANGELOG.md"
	],
	sideEffects: !1,
	preconstruct: { entrypoints: ["index.tsx", "native.tsx"] },
	scripts: { prebuild: "cp ../../readme.md readme.md" },
	devDependencies: {
		"@types/react-reconciler": "^0.33.0",
		"react-reconciler": "^0.34.0"
	},
	dependencies: {
		"@babel/runtime": "^7.17.8",
		"@types/webxr": "*",
		"base64-js": "^1.5.1",
		buffer: "^6.0.3",
		"its-fine": "^2.1.1",
		"react-use-measure": "^2.1.7",
		scheduler: "^0.28.0",
		"suspend-react": "^0.1.3",
		"use-sync-external-store": "^1.4.0",
		zustand: "^5.0.3"
	},
	peerDependencies: {
		expo: ">=43.0",
		"expo-asset": ">=8.4",
		"expo-file-system": ">=11.0",
		"expo-gl": ">=11.0",
		react: ">=19 <19.4",
		"react-dom": ">=19 <19.4",
		"react-native": ">=0.78",
		three: ">=0.156"
	},
	peerDependenciesMeta: {
		"react-dom": { optional: !0 },
		"react-native": { optional: !0 },
		expo: { optional: !0 },
		"expo-asset": { optional: !0 },
		"expo-file-system": { optional: !0 },
		"expo-gl": { optional: !0 }
	}
};
function tn(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var nn = { exports: {} }, rn = { exports: {} };
rn.exports;
var an;
function on() {
	return an || (an = 1, function(e) {
		e.exports = function(e) {
			function t(e, t, n, r) {
				return new po(e, t, n, r);
			}
			function n() {}
			function r(e) {
				var t = "https://react.dev/errors/" + e;
				if (1 < arguments.length) {
					t += "?args[]=" + encodeURIComponent(arguments[1]);
					for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
				}
				return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
			}
			function i(e) {
				for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
				for (; t.return;) t = t.return;
				return t.tag === 3 ? e : null;
			}
			function a(e) {
				if (i(e) !== e) throw Error(r(188));
			}
			function o(e) {
				var t = e.alternate;
				if (!t) {
					if (t = i(e), t === null) throw Error(r(188));
					return t === e ? e : null;
				}
				for (var n = e, o = t;;) {
					var s = n.return;
					if (s === null) break;
					var c = s.alternate;
					if (c === null) {
						if (o = s.return, o !== null) {
							n = o;
							continue;
						}
						break;
					}
					if (s.child === c.child) {
						for (c = s.child; c;) {
							if (c === n) return a(s), e;
							if (c === o) return a(s), t;
							c = c.sibling;
						}
						throw Error(r(188));
					}
					if (n.return !== o.return) n = s, o = c;
					else {
						for (var l = !1, u = s.child; u;) {
							if (u === n) {
								l = !0, n = s, o = c;
								break;
							}
							if (u === o) {
								l = !0, o = s, n = c;
								break;
							}
							u = u.sibling;
						}
						if (!l) {
							for (u = c.child; u;) {
								if (u === n) {
									l = !0, n = c, o = s;
									break;
								}
								if (u === o) {
									l = !0, o = c, n = s;
									break;
								}
								u = u.sibling;
							}
							if (!l) throw Error(r(189));
						}
					}
					if (n.alternate !== o) throw Error(r(190));
				}
				if (n.tag !== 3) throw Error(r(188));
				return n.stateNode.current === n ? e : t;
			}
			function s(e) {
				var t = e.tag;
				if (t === 5 || t === 26 || t === 27 || t === 6) return e;
				for (e = e.child; e !== null;) {
					if (t = s(e), t !== null) return t;
					e = e.sibling;
				}
				return null;
			}
			function c(e) {
				var t = e.tag;
				if (t === 5 || t === 26 || t === 27 || t === 6) return e;
				for (e = e.child; e !== null;) {
					if (e.tag !== 4 && (t = c(e), t !== null)) return t;
					e = e.sibling;
				}
				return null;
			}
			function l(e) {
				return typeof e != "object" || !e ? null : (e = Jo && e[Jo] || e["@@iterator"], typeof e == "function" ? e : null);
			}
			function u(e) {
				if (e == null) return null;
				if (typeof e == "function") return e.$$typeof === Xo ? null : e.displayName || e.name || null;
				if (typeof e == "string") return e;
				switch (e) {
					case No: return "Fragment";
					case Fo: return "Profiler";
					case Po: return "StrictMode";
					case zo: return "Suspense";
					case Bo: return "SuspenseList";
					case Uo: return "Activity";
					case Ko: return "ViewTransition";
				}
				if (typeof e == "object") switch (e.$$typeof) {
					case Mo: return "Portal";
					case Lo: return e.displayName || "Context";
					case Io: return (e._context.displayName || "Context") + ".Consumer";
					case Ro:
						var t = e.render;
						return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
					case Vo: return t = e.displayName || null, t === null ? u(e.type) || "Memo" : t;
					case Ho:
						t = e._payload, e = e._init;
						try {
							return u(e(t));
						} catch {}
				}
				return null;
			}
			function d(e) {
				return { current: e };
			}
			function f(e) {
				0 > Pl || (e.current = Nl[Pl], Nl[Pl] = null, Pl--);
			}
			function p(e, t) {
				Pl++, Nl[Pl] = e.current, e.current = t;
			}
			function m(e) {
				return e >>>= 0, e === 0 ? 32 : 31 - (Ll(e) / Rl | 0) | 0;
			}
			function h(e) {
				var t = e & 42;
				if (t !== 0) return t;
				switch (e & -e) {
					case 1: return 1;
					case 2: return 2;
					case 4: return 4;
					case 8: return 8;
					case 16: return 16;
					case 32: return 32;
					case 64: return 64;
					case 128: return 128;
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072: return e & -e;
					case 262144:
					case 524288:
					case 1048576:
					case 2097152: return e & 3932160;
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432: return e & 62914560;
					case 67108864: return 67108864;
					case 134217728: return 134217728;
					case 268435456: return 268435456;
					case 536870912: return 536870912;
					case 1073741824: return 0;
					default: return e;
				}
			}
			function g(e, t, n) {
				var r = e.pendingLanes;
				if (r === 0) return 0;
				var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
				e = e.warmLanes;
				var s = r & 134217727;
				return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = h(n))) : i = h(o) : i = h(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = h(n))) : i = h(o)) : i = h(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
			}
			function _(e, t) {
				return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
			}
			function v(e, t) {
				t & 8 && (t |= t & 32);
				var n = e.entangledLanes;
				if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
					var r = 31 - Il(n), i = 1 << r;
					t |= e[r], n &= ~i;
				}
				return t;
			}
			function y(e, t) {
				switch (e) {
					case 1:
					case 2:
					case 4:
					case 8:
					case 64: return t + 250;
					case 16:
					case 32:
					case 128:
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072:
					case 262144:
					case 524288:
					case 1048576:
					case 2097152: return t + 5e3;
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432: return -1;
					case 67108864:
					case 134217728:
					case 268435456:
					case 536870912:
					case 1073741824: return -1;
					default: return -1;
				}
			}
			function b() {
				var e = Vl;
				return Vl <<= 1, !(Vl & 62914560) && (Vl = 4194304), e;
			}
			function x(e) {
				for (var t = [], n = 0; 31 > n; n++) t.push(e);
				return t;
			}
			function S(e, t) {
				e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
			}
			function C(e, t, n, r, i, a) {
				var o = e.pendingLanes;
				e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
				var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
				for (n = o & ~n; 0 < n;) {
					var u = 31 - Il(n), d = 1 << u;
					s[u] = 0, c[u] = -1;
					var f = l[u];
					if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
						var p = f[u];
						p !== null && (p.lane &= -536870913);
					}
					n &= ~d;
				}
				r !== 0 && w(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
			}
			function w(e, t, n) {
				e.pendingLanes |= t, e.suspendedLanes &= ~t;
				var r = 31 - Il(t);
				e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
			}
			function ee(e, t) {
				var n = e.entangledLanes |= t;
				for (e = e.entanglements; n;) {
					var r = 31 - Il(n), i = 1 << r;
					i & t | e[r] & t && (e[r] |= t), n &= ~i;
				}
			}
			function te(e, t) {
				var n = t & -t;
				return n = n & 42 ? 1 : ne(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
			}
			function ne(e) {
				switch (e) {
					case 2:
						e = 1;
						break;
					case 8:
						e = 4;
						break;
					case 32:
						e = 16;
						break;
					case 256:
					case 512:
					case 1024:
					case 2048:
					case 4096:
					case 8192:
					case 16384:
					case 32768:
					case 65536:
					case 131072:
					case 262144:
					case 524288:
					case 1048576:
					case 2097152:
					case 4194304:
					case 8388608:
					case 16777216:
					case 33554432:
						e = 128;
						break;
					case 268435456:
						e = 134217728;
						break;
					default: e = 0;
				}
				return e;
			}
			function re(e) {
				return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
			}
			function ie(e) {
				if (typeof Jl == "function" && Yl(e), Zl && typeof Zl.setStrictMode == "function") try {
					Zl.setStrictMode(Xl, e);
				} catch {}
			}
			function ae(e, t) {
				if (e.name != null && e.name !== "auto") return e.name;
				if (t.autoName !== null) return t.autoName;
				e = gf.identifierPrefix;
				var n = Ql++;
				return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
			}
			function oe(e) {
				if (e == null || typeof e == "string") return e;
				var t = null, n = wf;
				if (n !== null) for (var r = 0; r < n.length; r++) {
					var i = e[n[r]];
					if (i != null) {
						if (i === "none") return "none";
						t = t == null ? i : t + (" " + i);
					}
				}
				return t ?? e.default;
			}
			function se(e, t) {
				return e = oe(e), t = oe(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
			}
			function T(e, t) {
				return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
			}
			function E(e) {
				if (tu === void 0) try {
					throw Error();
				} catch (e) {
					var t = e.stack.trim().match(/\n( *(at )?)/);
					tu = t && t[1] || "", nu = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
				}
				return "\n" + tu + e + nu;
			}
			function D(e, t) {
				if (!e || ru) return "";
				ru = !0;
				var n = Error.prepareStackTrace;
				Error.prepareStackTrace = void 0;
				try {
					var r = { DetermineComponentFrameRoot: function() {
						try {
							if (t) {
								var n = function() {
									throw Error();
								};
								if (Object.defineProperty(n.prototype, "props", { set: function() {
									throw Error();
								} }), typeof Reflect == "object" && Reflect.construct) {
									try {
										Reflect.construct(n, []);
									} catch (e) {
										var r = e;
									}
									Reflect.construct(e, [], n);
								} else {
									try {
										n.call();
									} catch (e) {
										r = e;
									}
									n = !1;
									try {
										var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
										Object.defineProperty(e.prototype, "props", {
											configurable: !0,
											set: function() {
												throw Error();
											}
										}), n = !0, new e();
									} finally {
										n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
									}
								}
							} else {
								try {
									throw Error();
								} catch (e) {
									r = e;
								}
								(n = e()) && typeof n.catch == "function" && n.catch(function() {});
							}
						} catch (e) {
							if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
						}
						return [null, null];
					} };
					r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
					var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
					i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
					var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
					if (o && s) {
						var c = o.split("\n"), l = s.split("\n");
						for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
						for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
						if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
						for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
							if (r !== 1 || i !== 1) do
								if (r--, i--, 0 > i || c[r] !== l[i]) {
									var u = "\n" + c[r].replace(" at new ", " at ");
									return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
								}
							while (1 <= r && 0 <= i);
							break;
						}
					}
				} finally {
					ru = !1, Error.prepareStackTrace = n;
				}
				return (n = e ? e.displayName || e.name : "") ? E(n) : "";
			}
			function ce(e, t) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5: return E(e.type);
					case 16: return E("Lazy");
					case 13: return e.child !== t && t !== null ? E("Suspense Fallback") : E("Suspense");
					case 19: return E("SuspenseList");
					case 0:
					case 15: return D(e.type, !1);
					case 11: return D(e.type.render, !1);
					case 1: return D(e.type, !0);
					case 31: return E("Activity");
					case 30: return E("ViewTransition");
					default: return "";
				}
			}
			function le(e) {
				try {
					var t = "", n = null;
					do
						t += ce(e, n), n = e, e = e.return;
					while (e);
					return t;
				} catch (e) {
					return "\nError generating stack: " + e.message + "\n" + e.stack;
				}
			}
			function ue(e, t) {
				if (typeof e == "object" && e) {
					var n = iu.get(e);
					return n === void 0 ? (t = {
						value: e,
						source: t,
						stack: le(t)
					}, iu.set(e, t), t) : n;
				}
				return {
					value: e,
					source: t,
					stack: le(t)
				};
			}
			function de(e, t) {
				au[ou++] = cu, au[ou++] = su, su = e, cu = t;
			}
			function fe(e, t, n) {
				lu[uu++] = fu, lu[uu++] = pu, lu[uu++] = du, du = e;
				var r = fu;
				e = pu;
				var i = 32 - Il(r) - 1;
				r &= ~(1 << i), n += 1;
				var a = 32 - Il(t) + i;
				if (30 < a) {
					var o = i - i % 5;
					a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, fu = 1 << 32 - Il(t) + i | n << i | r, pu = a + e;
				} else fu = 1 << a | n << i | r, pu = e;
			}
			function pe(e) {
				e.return !== null && (de(e, 1), fe(e, 1, 0));
			}
			function me(e) {
				for (; e === su;) su = au[--ou], au[ou] = null, cu = au[--ou], au[ou] = null;
				for (; e === du;) du = lu[--uu], lu[uu] = null, pu = lu[--uu], lu[uu] = null, fu = lu[--uu], lu[uu] = null;
			}
			function he(e, t) {
				lu[uu++] = fu, lu[uu++] = pu, lu[uu++] = du, fu = t.id, pu = t.overflow, du = e;
			}
			function ge(e, t) {
				p(gu, t), p(hu, e), p(mu, null), e = ns(t), f(mu), p(mu, e);
			}
			function _e() {
				f(mu), f(hu), f(gu);
			}
			function ve(e) {
				var t = e.memoizedState;
				t !== null && (t = t.memoizedState, ms ? Ps._currentValue = t : Ps._currentValue2 = t, p(_u, e)), t = mu.current;
				var n = rs(t, e.type);
				t !== n && (p(hu, e), p(mu, n));
			}
			function ye(e) {
				hu.current === e && (f(mu), f(hu)), _u.current === e && (f(_u), ms ? Ps._currentValue = Ns : Ps._currentValue2 = Ns);
			}
			function be(e) {
				throw Te(ue(Error(r(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Su;
			}
			function xe(e, t) {
				if (!_s) throw Error(r(175));
				Yc(e.stateNode, e.type, e.memoizedProps, t, e) || be(e, !0);
			}
			function Se(e) {
				for (vu = e.return; vu;) switch (vu.tag) {
					case 5:
					case 31:
					case 13:
						xu = !1;
						return;
					case 27:
					case 3:
						xu = !0;
						return;
					default: vu = vu.return;
				}
			}
			function Ce(e) {
				if (!_s || e !== vu) return !1;
				if (!U) return Se(e), U = !0, !1;
				var t = e.tag;
				if (R ? t !== 3 && t !== 27 && (t !== 5 || dl(e.type) && !ls(e.type, e.memoizedProps)) && yu && be(e) : t !== 3 && (t !== 5 || dl(e.type) && !ls(e.type, e.memoizedProps)) && yu && be(e), Se(e), t === 13) {
					if (!_s) throw Error(r(316));
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					yu = el(e);
				} else if (t === 31) {
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					yu = $c(e);
				} else yu = R && t === 27 ? zc(e.type, yu) : vu ? Rc(e.stateNode) : null;
				return !0;
			}
			function we() {
				_s && (yu = vu = null, U = !1);
			}
			function k() {
				var e = bu;
				return e !== null && (cf === null ? cf = e : cf.push.apply(cf, e), bu = null), e;
			}
			function Te(e) {
				bu === null ? bu = [e] : bu.push(e);
			}
			function Ee(e, t, n) {
				ms ? (p(Cu, t._currentValue), t._currentValue = n) : (p(Cu, t._currentValue2), t._currentValue2 = n);
			}
			function De(e) {
				var t = Cu.current;
				ms ? e._currentValue = t : e._currentValue2 = t, f(Cu);
			}
			function Oe(e, t, n) {
				for (; e !== null;) {
					var r = e.alternate;
					if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
					e = e.return;
				}
			}
			function ke(e, t, n, i) {
				var a = e.child;
				for (a !== null && (a.return = e); a !== null;) {
					var o = a.dependencies;
					if (o !== null) {
						var s = a.child;
						o = o.firstContext;
						e: for (; o !== null;) {
							var c = o;
							o = a;
							for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
								o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Oe(o.return, n, e), i || (s = null);
								break e;
							}
							o = c.next;
						}
					} else if (a.tag === 18) {
						if (s = a.return, s === null) throw Error(r(341));
						s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Oe(s, n, e), s = null;
					} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Oe(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
					if (s !== null) s.return = a;
					else for (s = a; s !== null;) {
						if (s === e) {
							s = null;
							break;
						}
						if (a = s.sibling, a !== null) {
							a.return = s.return, s = a;
							break;
						}
						s = s.return;
					}
					a = s;
				}
			}
			function Ae(e, t, n, i) {
				e = null;
				for (var a = t, o = !1; a !== null;) {
					if (!o) {
						if (a.flags & 524288) o = !0;
						else if (a.flags & 262144) break;
					}
					if (a.tag === 10) {
						var s = a.alternate;
						if (s === null) throw Error(r(387));
						if (s = s.memoizedProps, s !== null) {
							var c = a.type;
							H(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
						}
					} else if (a === _u.current) {
						if (s = a.alternate, s === null) throw Error(r(387));
						s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Ps] : e.push(Ps));
					}
					a = a.return;
				}
				return e !== null && ke(t, e, n, i), t.flags |= 262144, e !== null;
			}
			function je(e) {
				for (e = e.firstContext; e !== null;) {
					var t = e.context;
					if (!H(ms ? t._currentValue : t._currentValue2, e.memoizedValue)) return !0;
					e = e.next;
				}
				return !1;
			}
			function Me(e) {
				wu = e, Tu = null, e = e.dependencies, e !== null && (e.firstContext = null);
			}
			function Ne(e) {
				return Fe(wu, e);
			}
			function Pe(e, t) {
				return wu === null && Me(e), Fe(e, t);
			}
			function Fe(e, t) {
				var n = ms ? t._currentValue : t._currentValue2;
				if (t = {
					context: t,
					memoizedValue: n,
					next: null
				}, Tu === null) {
					if (e === null) throw Error(r(308));
					Tu = t, e.dependencies = {
						lanes: 0,
						firstContext: t
					}, e.flags |= 524288;
				} else Tu = Tu.next = t;
				return n;
			}
			function Ie() {
				return {
					controller: new Eu(),
					data: /* @__PURE__ */ new Map(),
					refCount: 0
				};
			}
			function Le(e) {
				e.refCount--, e.refCount === 0 && Du(Ou, function() {
					e.controller.abort();
				});
			}
			function Re(e, t) {
				if (e.pendingLanes & 4194048) {
					var n = e.transitionTypes;
					for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
						var r = t[e];
						n.indexOf(r) === -1 && n.push(r);
					}
				}
			}
			function ze(e) {
				var t = e.transitionTypes;
				return e.transitionTypes = null, t;
			}
			function Be() {}
			function Ve(e) {
				e !== Mu && e.next === null && (Mu === null ? ju = Mu = e : Mu = Mu.next = e), Pu = !0, Nu || (Nu = !0, Ye());
			}
			function He(e, t) {
				if (!Fu && Pu) {
					Fu = !0;
					do
						for (var n = !1, r = ju; r !== null;) {
							if (!t) {
								if (e !== 0) {
									var i = r.pendingLanes;
									if (i === 0) var a = 0;
									else {
										var o = r.suspendedLanes, s = r.pingedLanes;
										a = (1 << 31 - Il(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
									}
									a !== 0 && (n = !0, Je(r, a));
								} else a = Q, a = g(r, r === Jd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== ps), !(a & 3) || _(r, a) || (n = !0, Je(r, a));
							}
							r = r.next;
						}
					while (n);
					Fu = !1;
				}
			}
			function Ue() {
				We();
			}
			function We() {
				Pu = Nu = !1;
				var e = 0;
				Iu !== 0 && Cs() && (e = Iu);
				for (var t = z(), n = null, r = ju; r !== null;) {
					var i = r.next, a = Ke(r, t);
					a === 0 ? (r.next = null, n === null ? ju = i : n.next = i, i === null && (Mu = n)) : (n = r, (e !== 0 || a & 3) && (Pu = !0)), r = i;
				}
				hf !== 0 && hf !== 5 || He(e, !1), Iu !== 0 && (Iu = 0);
			}
			function Ke(e, t) {
				for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
					var o = 31 - Il(a), s = 1 << o, c = i[o];
					c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = y(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
				}
				if (t = Jd, n = Q, n = g(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== ps), r = e.callbackNode, n === 0 || e === t && ($ === 2 || $ === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ul(r), e.callbackNode = null, e.callbackPriority = 0;
				if (!(n & 3) || _(e, n)) {
					if (t = n & -n, t === e.callbackPriority) return t;
					switch (r !== null && Ul(r), re(n)) {
						case 2:
						case 8:
							n = B;
							break;
						case 32:
							n = V;
							break;
						case 268435456:
							n = ql;
							break;
						default: n = V;
					}
					return r = qe.bind(null, e), n = Hl(n, r), e.callbackPriority = t, e.callbackNode = n, t;
				}
				return r !== null && r !== null && Ul(r), e.callbackPriority = 2, e.callbackNode = null, 2;
			}
			function qe(e, t) {
				if (hf !== 0 && hf !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
				var n = e.callbackNode;
				if (ro() && e.callbackNode !== n) return null;
				var r = Q;
				return r = g(e, e === Jd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== ps), r === 0 ? null : (Oa(e, r, t), Ke(e, z()), e.callbackNode != null && e.callbackNode === n ? qe.bind(null, e) : null);
			}
			function Je(e, t) {
				if (ro()) return null;
				Oa(e, t, !0);
			}
			function Ye() {
				Is ? Ls(function() {
					X & 6 ? Hl(Kl, Ue) : We();
				}) : Hl(Kl, Ue);
			}
			function Xe() {
				if (Iu === 0) {
					var e = zu;
					e === 0 && (e = zl, zl <<= 1, !(zl & 261888) && (zl = 256)), Iu = e;
				}
				return Iu;
			}
			function Ze(e, t) {
				if (Lu === null) {
					var n = Lu = [];
					Ru = 0, zu = Xe(), Bu = {
						status: "pending",
						value: void 0,
						then: function(e) {
							n.push(e);
						}
					};
				}
				return Ru++, t.then(Qe, Qe), t;
			}
			function Qe() {
				if (--Ru === 0 && (Au = null, Lu !== null)) {
					Bu !== null && (Bu.status = "fulfilled");
					var e = Lu;
					Lu = null, zu = 0, Bu = null;
					for (var t = 0; t < e.length; t++) (0, e[t])();
				}
			}
			function $e(e, t) {
				var n = [], r = {
					status: "pending",
					value: null,
					reason: null,
					then: function(e) {
						n.push(e);
					}
				};
				return e.then(function() {
					r.status = "fulfilled", r.value = t;
					for (var e = 0; e < n.length; e++) (0, n[e])(t);
				}, function(e) {
					for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
				}), r;
			}
			function et() {
				var e = Hu.current;
				return e === null ? Jd.pooledCache : e;
			}
			function tt(e, t) {
				t === null ? p(Hu, Hu.current) : p(Hu, t.pool);
			}
			function nt() {
				var e = et();
				return e === null ? null : {
					parent: ms ? ku._currentValue : ku._currentValue2,
					pool: e
				};
			}
			function rt(e, t) {
				if (H(e, t)) return !0;
				if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
				var n = Object.keys(e), r = Object.keys(t);
				if (n.length !== r.length) return !1;
				for (r = 0; r < n.length; r++) {
					var i = n[r];
					if (!eu.call(t, i) || !H(e[i], t[i])) return !1;
				}
				return !0;
			}
			function it(e) {
				return e = e.status, e === "fulfilled" || e === "rejected";
			}
			function at(e, t, n) {
				switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Be, Be), t = n), t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ct(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
					default:
						if (typeof t.status == "string") t.then(Be, Be);
						else {
							if (e = Jd, e !== null && 100 < e.shellSuspendCounter) throw Error(r(482));
							e = t, e.status = "pending", e.then(function(e) {
								if (t.status === "pending") {
									var n = t;
									n.status = "fulfilled", n.value = e;
								}
							}, function(e) {
								if (t.status === "pending") {
									var n = t;
									n.status = "rejected", n.reason = e;
								}
							});
						}
						switch (t.status) {
							case "fulfilled": return t.value;
							case "rejected": throw e = t.reason, ct(e), e;
						}
						throw qu = t, Uu;
				}
			}
			function ot(e) {
				try {
					var t = e._init;
					return t(e._payload);
				} catch (e) {
					throw typeof e == "object" && e && typeof e.then == "function" ? (qu = e, Uu) : e;
				}
			}
			function st() {
				if (qu === null) throw Error(r(459));
				var e = qu;
				return qu = null, e;
			}
			function ct(e) {
				if (e === Uu || e === Gu) throw Error(r(483));
			}
			function lt(e) {
				var t = Yu;
				return Yu += 1, Ju === null && (Ju = []), at(Ju, e, t);
			}
			function ut(e, t) {
				t = t.props.ref, e.ref = t === void 0 ? null : t;
			}
			function dt(e, t) {
				throw t.$$typeof === Ao ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
			}
			function ft(e) {
				function n(t, n) {
					if (e) {
						var r = t.deletions;
						r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
					}
				}
				function i(t, r) {
					if (!e) return null;
					for (; r !== null;) n(t, r), r = r.sibling;
					return null;
				}
				function a(e) {
					for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
					return t;
				}
				function o(e, t) {
					return e = ho(e, t), e.index = 0, e.sibling = null, e;
				}
				function s(t, n, r) {
					return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
				}
				function c(t) {
					return e && t.alternate === null && (t.flags |= 134217730), t;
				}
				function u(e, t, n, r) {
					return t === null || t.tag !== 6 ? (t = yo(n, e.mode, r), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function d(e, t, n, r) {
					var i = n.type;
					return i === No ? (e = p(e, t, n.props.children, r, n.key), ut(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === Ho && ot(i) === t.type) ? (t = o(t, n.props), ut(t, n), t.return = e, t) : (t = _o(n.type, n.key, n.props, null, e.mode, r), ut(t, n), t.return = e, t);
				}
				function f(e, t, n, r) {
					return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = F(n, e.mode, r), t.return = e, t) : (t = o(t, n.children || []), t.return = e, t);
				}
				function p(e, t, n, r, i) {
					return t === null || t.tag !== 7 ? (t = vo(n, e.mode, r, i), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function m(e, t, n) {
					if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = yo("" + t, e.mode, n), t.return = e, t;
					if (typeof t == "object" && t) {
						switch (t.$$typeof) {
							case jo: return n = _o(t.type, t.key, t.props, null, e.mode, n), ut(n, t), n.return = e, n;
							case Mo: return t = F(t, e.mode, n), t.return = e, t;
							case Ho: return t = ot(t), m(e, t, n);
						}
						if (Zo(t) || l(t)) return t = vo(t, e.mode, n, null), t.return = e, t;
						if (typeof t.then == "function") return m(e, lt(t), n);
						if (t.$$typeof === Lo) return m(e, Pe(e, t), n);
						dt(e, t);
					}
					return null;
				}
				function h(e, t, n, r) {
					var i = t === null ? null : t.key;
					if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? u(e, t, "" + n, r) : null;
					if (typeof n == "object" && n) {
						switch (n.$$typeof) {
							case jo: return n.key === i ? d(e, t, n, r) : null;
							case Mo: return n.key === i ? f(e, t, n, r) : null;
							case Ho: return n = ot(n), h(e, t, n, r);
						}
						if (Zo(n) || l(n)) return i === null ? p(e, t, n, r, null) : null;
						if (typeof n.then == "function") return h(e, t, lt(n), r);
						if (n.$$typeof === Lo) return h(e, t, Pe(e, n), r);
						dt(e, n);
					}
					return null;
				}
				function g(e, t, n, r, i) {
					if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, u(t, e, "" + r, i);
					if (typeof r == "object" && r) {
						switch (r.$$typeof) {
							case jo: return e = e.get(r.key === null ? n : r.key) || null, d(t, e, r, i);
							case Mo: return e = e.get(r.key === null ? n : r.key) || null, f(t, e, r, i);
							case Ho: return r = ot(r), g(e, t, n, r, i);
						}
						if (Zo(r) || l(r)) return e = e.get(n) || null, p(t, e, r, i, null);
						if (typeof r.then == "function") return g(e, t, n, lt(r), i);
						if (r.$$typeof === Lo) return g(e, t, n, Pe(t, r), i);
						dt(t, r);
					}
					return null;
				}
				function _(t, r, o, c) {
					for (var l = null, u = null, d = r, f = r = 0, p = null; d !== null && f < o.length; f++) {
						d.index > f ? (p = d, d = null) : p = d.sibling;
						var _ = h(t, d, o[f], c);
						if (_ === null) {
							d === null && (d = p);
							break;
						}
						e && d && _.alternate === null && n(t, d), r = s(_, r, f), u === null ? l = _ : u.sibling = _, u = _, d = p;
					}
					if (f === o.length) return i(t, d), U && de(t, f), l;
					if (d === null) {
						for (; f < o.length; f++) d = m(t, o[f], c), d !== null && (r = s(d, r, f), u === null ? l = d : u.sibling = d, u = d);
						return U && de(t, f), l;
					}
					for (d = a(d); f < o.length; f++) p = g(d, t, f, o[f], c), p !== null && (e && (_ = p.alternate, _ !== null && d.delete(_.key === null ? f : _.key)), r = s(p, r, f), u === null ? l = p : u.sibling = p, u = p);
					return e && d.forEach(function(e) {
						return n(t, e);
					}), U && de(t, f), l;
				}
				function v(t, o, c, l) {
					if (c == null) throw Error(r(151));
					for (var u = null, d = null, f = o, p = o = 0, _ = null, v = c.next(); f !== null && !v.done; p++, v = c.next()) {
						f.index > p ? (_ = f, f = null) : _ = f.sibling;
						var y = h(t, f, v.value, l);
						if (y === null) {
							f === null && (f = _);
							break;
						}
						e && f && y.alternate === null && n(t, f), o = s(y, o, p), d === null ? u = y : d.sibling = y, d = y, f = _;
					}
					if (v.done) return i(t, f), U && de(t, p), u;
					if (f === null) {
						for (; !v.done; p++, v = c.next()) v = m(t, v.value, l), v !== null && (o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
						return U && de(t, p), u;
					}
					for (f = a(f); !v.done; p++, v = c.next()) v = g(f, t, p, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && f.delete(_.key === null ? p : _.key)), o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
					return e && f.forEach(function(e) {
						return n(t, e);
					}), U && de(t, p), u;
				}
				function y(e, t, a, s) {
					if (typeof a == "object" && a && a.type === No && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
						switch (a.$$typeof) {
							case jo:
								e: {
									for (var u = a.key; t !== null;) {
										if (t.key === u) {
											if (u = a.type, u === No) {
												if (t.tag === 7) {
													i(e, t.sibling), s = o(t, a.props.children), ut(s, a), s.return = e, e = s;
													break e;
												}
											} else if (t.elementType === u || typeof u == "object" && u && u.$$typeof === Ho && ot(u) === t.type) {
												i(e, t.sibling), s = o(t, a.props), ut(s, a), s.return = e, e = s;
												break e;
											}
											i(e, t);
											break;
										}
										n(e, t), t = t.sibling;
									}
									a.type === No ? (s = vo(a.props.children, e.mode, s, a.key), ut(s, a), s.return = e, e = s) : (s = _o(a.type, a.key, a.props, null, e.mode, s), ut(s, a), s.return = e, e = s);
								}
								return c(e);
							case Mo:
								e: {
									for (u = a.key; t !== null;) {
										if (t.key === u) {
											if (t.tag === 4 && t.stateNode.containerInfo === a.containerInfo && t.stateNode.implementation === a.implementation) {
												i(e, t.sibling), s = o(t, a.children || []), s.return = e, e = s;
												break e;
											}
											i(e, t);
											break;
										}
										n(e, t), t = t.sibling;
									}
									s = F(a, e.mode, s), s.return = e, e = s;
								}
								return c(e);
							case Ho: return a = ot(a), y(e, t, a, s);
						}
						if (Zo(a)) return _(e, t, a, s);
						if (l(a)) {
							if (u = l(a), typeof u != "function") throw Error(r(150));
							return a = u.call(a), v(e, t, a, s);
						}
						if (typeof a.then == "function") return y(e, t, lt(a), s);
						if (a.$$typeof === Lo) return y(e, t, Pe(e, a), s);
						dt(e, a);
					}
					return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, t !== null && t.tag === 6 ? (i(e, t.sibling), s = o(t, a), s.return = e, e = s) : (i(e, t), s = yo(a, e.mode, s), s.return = e, e = s), c(e)) : i(e, t);
				}
				return function(e, n, r, i) {
					try {
						Yu = 0;
						var a = y(e, n, r, i);
						return Ju = null, a;
					} catch (n) {
						if (n === Uu || n === Gu) throw n;
						var o = t(29, n, null, e.mode);
						return o.lanes = i, o.return = e, o;
					}
				};
			}
			function pt() {
				for (var e = Qu, t = $u = Qu = 0; t < e;) {
					var n = W[t];
					W[t++] = null;
					var r = W[t];
					W[t++] = null;
					var i = W[t];
					W[t++] = null;
					var a = W[t];
					if (W[t++] = null, r !== null && i !== null) {
						var o = r.pending;
						o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
					}
					a !== 0 && _t(n, i, a);
				}
			}
			function mt(e, t, n, r) {
				W[Qu++] = e, W[Qu++] = t, W[Qu++] = n, W[Qu++] = r, $u |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
			}
			function ht(e, t, n, r) {
				return mt(e, t, n, r), vt(e);
			}
			function gt(e, t) {
				return mt(e, null, null, t), vt(e);
			}
			function _t(e, t, n) {
				e.lanes |= n;
				var r = e.alternate;
				r !== null && (r.lanes |= n);
				for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
				return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Il(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
			}
			function vt(e) {
				if (50 < Tf) throw Tf = 0, Ef = null, Error(r(185));
				for (var t = e.return; t !== null;) e = t, t = e.return;
				return e.tag === 3 ? e.stateNode : null;
			}
			function yt(e) {
				e.updateQueue = {
					baseState: e.memoizedState,
					firstBaseUpdate: null,
					lastBaseUpdate: null,
					shared: {
						pending: null,
						lanes: 0,
						hiddenCallbacks: null
					},
					callbacks: null
				};
			}
			function bt(e, t) {
				e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
					baseState: e.baseState,
					firstBaseUpdate: e.firstBaseUpdate,
					lastBaseUpdate: e.lastBaseUpdate,
					shared: e.shared,
					callbacks: null
				});
			}
			function xt(e) {
				return {
					lane: e,
					tag: 0,
					payload: null,
					callback: null,
					next: null
				};
			}
			function St(e, t, n) {
				var r = e.updateQueue;
				if (r === null) return null;
				if (r = r.shared, X & 2) {
					var i = r.pending;
					return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = vt(e), _t(e, null, n), t;
				}
				return mt(e, r, t, n), vt(e);
			}
			function Ct(e, t, n) {
				if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, ee(e, n);
				}
			}
			function wt(e, t) {
				var n = e.updateQueue, r = e.alternate;
				if (r !== null && (r = r.updateQueue, n === r)) {
					var i = null, a = null;
					if (n = n.firstBaseUpdate, n !== null) {
						do {
							var o = {
								lane: n.lane,
								tag: n.tag,
								payload: n.payload,
								callback: null,
								next: null
							};
							a === null ? i = a = o : a = a.next = o, n = n.next;
						} while (n !== null);
						a === null ? i = a = t : a = a.next = t;
					} else i = a = t;
					n = {
						baseState: r.baseState,
						firstBaseUpdate: i,
						lastBaseUpdate: a,
						shared: r.shared,
						callbacks: r.callbacks
					}, e.updateQueue = n;
				} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
			}
			function Tt() {
				if (td) {
					var e = Bu;
					if (e !== null) throw e;
				}
			}
			function Et(e, t, n, r) {
				td = !1;
				var i = e.updateQueue;
				ed = !1;
				var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
				if (s !== null) {
					i.shared.pending = null;
					var c = s, l = c.next;
					c.next = null, o === null ? a = l : o.next = l, o = c;
					var u = e.alternate;
					u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
				}
				if (a !== null) {
					var d = i.baseState;
					o = 0, u = l = c = null, s = a;
					do {
						var f = s.lane & -536870913, p = f !== s.lane;
						if (p ? (Q & f) === f : (r & f) === f) {
							f !== 0 && f === zu && (td = !0), u !== null && (u = u.next = {
								lane: 0,
								tag: s.tag,
								payload: s.payload,
								callback: null,
								next: null
							});
							e: {
								var m = e, h = s;
								f = t;
								var g = n;
								switch (h.tag) {
									case 1:
										if (m = h.payload, typeof m == "function") {
											d = m.call(g, d, f);
											break e;
										}
										d = m;
										break e;
									case 3: m.flags = m.flags & -65537 | 128;
									case 0:
										if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break e;
										d = ko({}, d, f);
										break e;
									case 2: ed = !0;
								}
							}
							f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
						} else p = {
							lane: f,
							tag: s.tag,
							payload: s.payload,
							callback: s.callback,
							next: null
						}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
						if (s = s.next, s === null) {
							if (s = i.shared.pending, s === null) break;
							p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
						}
					} while (1);
					u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), tf |= o, e.lanes = o, e.memoizedState = d;
				}
			}
			function Dt(e, t) {
				if (typeof e != "function") throw Error(r(191, e));
				e.call(t);
			}
			function Ot(e, t) {
				var n = e.callbacks;
				if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Dt(n[e], t);
			}
			function kt(e, t) {
				e = $d, p(rd, e), p(nd, t), $d = e | t.baseLanes;
			}
			function At() {
				p(rd, $d), p(nd, nd.current);
			}
			function jt() {
				$d = rd.current, f(nd), f(rd);
			}
			function Mt(e) {
				var t = e.alternate;
				p(od, od.current & 1), p(id, e), ad === null && (t === null || nd.current !== null || t.memoizedState !== null) && (ad = e);
			}
			function Nt(e) {
				p(od, od.current), p(id, e), ad === null && (ad = e);
			}
			function Pt(e) {
				e.tag === 22 ? (p(od, od.current), p(id, e), ad === null && (ad = e)) : Ft();
			}
			function Ft() {
				p(od, od.current), p(id, id.current);
			}
			function It(e) {
				f(id), ad === e && (ad = null), f(od);
			}
			function Lt(e, t) {
				p(id, id.current), p(od, t);
			}
			function Rt(e) {
				f(od), f(id), ad === e && (ad = null);
			}
			function zt(e) {
				for (var t = e; t !== null;) {
					if (t.tag === 13) {
						var n = t.memoizedState;
						if (n !== null && (n = n.dehydrated, n === null || Mc(n) || Nc(n))) return t;
					} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
						if (t.flags & 128) return t;
					} else if (t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) return null;
						t = t.return;
					}
					t.sibling.return = t.return, t = t.sibling;
				}
				return null;
			}
			function A() {
				throw Error(r(321));
			}
			function Bt(e, t) {
				if (t === null) return !1;
				for (var n = 0; n < t.length && n < e.length; n++) if (!H(e[n], t[n])) return !1;
				return !0;
			}
			function Vt(e, t, n, r, i, a) {
				return sd = a, G = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, L.H = e === null || e.memoizedState === null ? _d : vd, dd = !1, a = n(r, i), dd = !1, ud && (a = Ut(t, n, r, i)), Ht(e), a;
			}
			function Ht(e) {
				L.H = gd;
				var t = K !== null && K.next !== null;
				if (sd = 0, cd = K = G = null, ld = !1, pd = 0, md = null, t) throw Error(r(300));
				e === null || Sd || (e = e.dependencies, e !== null && je(e) && (Sd = !0));
			}
			function Ut(e, t, n, i) {
				G = e;
				var a = 0;
				do {
					if (ud && (md = null), pd = 0, ud = !1, 25 <= a) throw Error(r(301));
					if (a += 1, cd = K = null, e.updateQueue != null) {
						var o = e.updateQueue;
						o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
					}
					L.H = yd, o = t(n, i);
				} while (ud);
				return o;
			}
			function Wt() {
				var e = L.H, t = e.useState()[0];
				return t = typeof t.then == "function" ? Zt(t) : t, e = e.useState()[0], (K === null ? null : K.memoizedState) !== e && (G.flags |= 1024), t;
			}
			function Gt() {
				var e = fd !== 0;
				return fd = 0, e;
			}
			function Kt(e, t, n) {
				t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
			}
			function qt(e) {
				if (ld) {
					for (e = e.memoizedState; e !== null;) {
						var t = e.queue;
						t !== null && (t.pending = null), e = e.next;
					}
					ld = !1;
				}
				sd = 0, cd = K = G = null, ud = !1, pd = fd = 0, md = null;
			}
			function Jt() {
				var e = {
					memoizedState: null,
					baseState: null,
					baseQueue: null,
					queue: null,
					next: null
				};
				return cd === null ? G.memoizedState = cd = e : cd = cd.next = e, cd;
			}
			function Yt() {
				if (K === null) {
					var e = G.alternate;
					e = e === null ? null : e.memoizedState;
				} else e = K.next;
				var t = cd === null ? G.memoizedState : cd.next;
				if (t !== null) cd = t, K = e;
				else {
					if (e === null) throw G.alternate === null ? Error(r(467)) : Error(r(310));
					K = e, e = {
						memoizedState: K.memoizedState,
						baseState: K.baseState,
						baseQueue: K.baseQueue,
						queue: K.queue,
						next: null
					}, cd === null ? G.memoizedState = cd = e : cd = cd.next = e;
				}
				return cd;
			}
			function Xt() {
				return {
					lastEffect: null,
					events: null,
					stores: null,
					memoCache: null
				};
			}
			function Zt(e) {
				var t = pd;
				return pd += 1, md === null && (md = []), e = at(md, e, t), t = G, (cd === null ? t.memoizedState : cd.next) === null && (t = t.alternate, L.H = t === null || t.memoizedState === null ? _d : vd), e;
			}
			function Qt(e) {
				if (typeof e == "object" && e) {
					if (typeof e.then == "function") return Zt(e);
					if (e.$$typeof === qo) return;
					if (e.$$typeof === Lo) return Ne(e);
				}
				throw Error(r(438, String(e)));
			}
			function $t(e) {
				var t = null, n = G.updateQueue;
				if (n !== null && (t = n.memoCache), t == null) {
					var r = G.alternate;
					r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
						data: r.data.map(function(e) {
							return e.slice();
						}),
						index: 0
					})));
				}
				if (t ??= {
					data: [],
					index: 0
				}, n === null && (n = Xt(), G.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Go;
				return t.index++, n;
			}
			function en(e, t) {
				return typeof t == "function" ? t(e) : t;
			}
			function tn(e) {
				return nn(Yt(), K, e);
			}
			function nn(e, t, n) {
				var i = e.queue;
				if (i === null) throw Error(r(311));
				i.lastRenderedReducer = n;
				var a = e.baseQueue, o = i.pending;
				if (o !== null) {
					if (a !== null) {
						var s = a.next;
						a.next = o.next, o.next = s;
					}
					t.baseQueue = a = o, i.pending = null;
				}
				if (o = e.baseState, a === null) e.memoizedState = o;
				else {
					t = a.next;
					var c = s = null, l = null, u = t, d = !1;
					do {
						var f = u.lane & -536870913;
						if (f === u.lane ? (sd & f) === f : (Q & f) === f) {
							var p = u.revertLane;
							if (p === 0) l !== null && (l = l.next = {
								lane: 0,
								revertLane: 0,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}), f === zu && (d = !0);
							else if ((sd & p) === p) {
								u = u.next, p === zu && (d = !0);
								continue;
							} else f = {
								lane: 0,
								revertLane: u.revertLane,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}, l === null ? (c = l = f, s = o) : l = l.next = f, G.lanes |= p, tf |= p;
							f = u.action, dd && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
						} else p = {
							lane: f,
							revertLane: u.revertLane,
							gesture: u.gesture,
							action: u.action,
							hasEagerState: u.hasEagerState,
							eagerState: u.eagerState,
							next: null
						}, l === null ? (c = l = p, s = o) : l = l.next = p, G.lanes |= f, tf |= f;
						u = u.next;
					} while (u !== null && u !== t);
					if (l === null ? s = o : l.next = c, !H(o, e.memoizedState) && (Sd = !0, d && (n = Bu, n !== null))) throw n;
					e.memoizedState = o, e.baseState = s, e.baseQueue = l, i.lastRenderedState = o;
				}
				return a === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
			}
			function rn(e) {
				var t = Yt(), n = t.queue;
				if (n === null) throw Error(r(311));
				n.lastRenderedReducer = e;
				var i = n.dispatch, a = n.pending, o = t.memoizedState;
				if (a !== null) {
					n.pending = null;
					var s = a = a.next;
					do
						o = e(o, s.action), s = s.next;
					while (s !== a);
					H(o, t.memoizedState) || (Sd = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
				}
				return [o, i];
			}
			function an(e, t, n) {
				var i = G, a = Yt(), o = U;
				if (o) {
					if (n === void 0) throw Error(r(407));
					n = n();
				} else n = t();
				var s = !H((K || a).memoizedState, n);
				if (s && (a.memoizedState = n, Sd = !0), a = a.queue, An(cn.bind(null, i, a, e), [e]), e = a.getSnapshot !== t || s || cd !== null && !!(cd.memoizedState.tag & 1), Tn(e ? 9 : 8, { destroy: void 0 }, sn.bind(null, i, a, n, t), null), e) {
					if (i.flags |= 2048, Jd === null) throw Error(r(349));
					o || sd & 127 || on(i, t, n);
				}
				return n;
			}
			function on(e, t, n) {
				e.flags |= 16384, e = {
					getSnapshot: t,
					value: n
				}, t = G.updateQueue, t === null ? (t = Xt(), G.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
			}
			function sn(e, t, n, r) {
				t.value = n, t.getSnapshot = r, ln(t) && un(e);
			}
			function cn(e, t, n) {
				return n(function() {
					ln(t) && un(e);
				});
			}
			function ln(e) {
				var t = e.getSnapshot;
				e = e.value;
				try {
					var n = t();
					return !H(e, n);
				} catch {
					return !0;
				}
			}
			function un(e) {
				var t = gt(e, 2);
				t !== null && Da(t, e, 2);
			}
			function dn(e) {
				var t = Jt();
				if (typeof e == "function") {
					var n = e;
					if (e = n(), dd) {
						ie(!0);
						try {
							n();
						} finally {
							ie(!1);
						}
					}
				}
				return t.memoizedState = t.baseState = e, t.queue = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: en,
					lastRenderedState: e
				}, t;
			}
			function fn(e, t, n, r) {
				return e.baseState = n, nn(e, K, typeof r == "function" ? r : en);
			}
			function pn(e, t, n, i, a) {
				if (Qn(e)) throw Error(r(485));
				if (e = t.action, e !== null) {
					var o = {
						payload: a,
						action: e,
						next: null,
						isTransition: !0,
						status: "pending",
						value: null,
						reason: null,
						listeners: [],
						then: function(e) {
							o.listeners.push(e);
						}
					};
					L.T === null ? o.isTransition = !1 : n(!0), i(o), n = t.pending, n === null ? (o.next = t.pending = o, mn(t, o)) : (o.next = n.next, t.pending = n.next = o);
				}
			}
			function mn(e, t) {
				var n = t.action, r = t.payload, i = e.state;
				if (t.isTransition) {
					var a = L.T, o = {};
					o.types = a === null ? null : a.types, L.T = o;
					try {
						var s = n(i, r), c = L.S;
						c !== null && c(o, s), hn(e, t, s);
					} catch (n) {
						_n(e, t, n);
					} finally {
						a !== null && o.types !== null && (a.types = o.types), L.T = a;
					}
				} else try {
					a = n(i, r), hn(e, t, a);
				} catch (n) {
					_n(e, t, n);
				}
			}
			function hn(e, t, n) {
				typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
					gn(e, t, n);
				}, function(n) {
					return _n(e, t, n);
				}) : gn(e, t, n);
			}
			function gn(e, t, n) {
				t.status = "fulfilled", t.value = n, vn(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, mn(e, n)));
			}
			function _n(e, t, n) {
				var r = e.pending;
				if (e.pending = null, r !== null) {
					r = r.next;
					do
						t.status = "rejected", t.reason = n, vn(t), t = t.next;
					while (t !== r);
				}
				e.action = null;
			}
			function vn(e) {
				e = e.listeners;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
			function yn(e, t) {
				return t;
			}
			function bn(e, t) {
				if (U) {
					var n = Jd.formState;
					if (n !== null) {
						e: {
							var r = G;
							if (U) {
								if (yu) {
									var i = Ic(yu, xu);
									if (i) {
										yu = Rc(i), r = Lc(i);
										break e;
									}
								}
								be(r);
							}
							r = !1;
						}
						r && (t = n[0]);
					}
				}
				n = Jt(), n.memoizedState = n.baseState = t, r = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: yn,
					lastRenderedState: t
				}, n.queue = r, n = Yn.bind(null, G, r), r.dispatch = n, r = dn(!1);
				var a = Zn.bind(null, G, !1, r.queue);
				return r = Jt(), i = {
					state: t,
					dispatch: null,
					action: e,
					pending: null
				}, r.queue = i, n = pn.bind(null, G, i, a, n), i.dispatch = n, r.memoizedState = e, [
					t,
					n,
					!1
				];
			}
			function xn(e) {
				return Sn(Yt(), K, e);
			}
			function Sn(e, t, n) {
				if (t = nn(e, t, yn)[0], e = tn(en)[0], typeof t == "object" && t && typeof t.then == "function") try {
					var r = Zt(t);
				} catch (e) {
					throw e === Uu ? Gu : e;
				}
				else r = t;
				t = Yt();
				var i = t.queue, a = i.dispatch;
				return n !== t.memoizedState && (G.flags |= 2048, Tn(9, { destroy: void 0 }, Cn.bind(null, i, n), null)), [
					r,
					a,
					e
				];
			}
			function Cn(e, t) {
				e.action = t;
			}
			function wn(e) {
				var t = Yt(), n = K;
				if (n !== null) return Sn(t, n, e);
				Yt(), t = t.memoizedState, n = Yt();
				var r = n.queue.dispatch;
				return n.memoizedState = e, [
					t,
					r,
					!1
				];
			}
			function Tn(e, t, n, r) {
				return e = {
					tag: e,
					create: n,
					deps: r,
					inst: t,
					next: null
				}, t = G.updateQueue, t === null && (t = Xt(), G.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
			}
			function En() {
				return Yt().memoizedState;
			}
			function Dn(e, t, n, r) {
				var i = Jt();
				G.flags |= e, i.memoizedState = Tn(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
			}
			function On(e, t, n, r) {
				var i = Yt();
				r = r === void 0 ? null : r;
				var a = i.memoizedState.inst;
				K !== null && r !== null && Bt(r, K.memoizedState.deps) ? i.memoizedState = Tn(t, a, n, r) : (G.flags |= e, i.memoizedState = Tn(1 | t, a, n, r));
			}
			function kn(e, t) {
				Dn(8390656, 8, e, t);
			}
			function An(e, t) {
				On(2048, 8, e, t);
			}
			function jn(e) {
				G.flags |= 4;
				var t = G.updateQueue;
				if (t === null) t = Xt(), G.updateQueue = t, t.events = [e];
				else {
					var n = t.events;
					n === null ? t.events = [e] : n.push(e);
				}
			}
			function Mn(e) {
				var t = Yt().memoizedState;
				return jn({
					ref: t,
					nextImpl: e
				}), function() {
					if (X & 2) throw Error(r(440));
					return t.impl.apply(void 0, arguments);
				};
			}
			function Nn(e, t) {
				return On(4, 2, e, t);
			}
			function Pn(e, t) {
				return On(4, 4, e, t);
			}
			function Fn(e, t) {
				if (typeof t == "function") {
					e = e();
					var n = t(e);
					return function() {
						typeof n == "function" ? n() : t(null);
					};
				}
				if (t != null) return e = e(), t.current = e, function() {
					t.current = null;
				};
			}
			function In(e, t, n) {
				n = n == null ? null : n.concat([e]), On(4, 4, Fn.bind(null, t, e), n);
			}
			function Ln() {}
			function Rn(e, t) {
				var n = Yt();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				return t !== null && Bt(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
			}
			function zn(e, t) {
				var n = Yt();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				if (t !== null && Bt(t, r[1])) return r[0];
				if (r = e(), dd) {
					ie(!0);
					try {
						e();
					} finally {
						ie(!1);
					}
				}
				return n.memoizedState = [r, t], r;
			}
			function Bn(e, t, n) {
				return n === void 0 || sd & 1073741824 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ta(), G.lanes |= e, tf |= e, n);
			}
			function Vn(e, t, n, r) {
				return H(n, t) ? n : nd.current === null ? !(sd & 106) || sd & 1073741824 && !(Q & 261930) ? (Sd = !0, e.memoizedState = n) : (e = Ta(), G.lanes |= e, tf |= e, t) : (e = Bn(e, n, r), H(e, t) || (Sd = !0), e);
			}
			function Hn(e, t, n, r, i) {
				var a = xs();
				bs(a !== 0 && 8 > a ? a : 8);
				var o = L.T, s = {};
				s.types = o === null ? null : o.types, L.T = s, Zn(e, !1, t, n);
				try {
					var c = i(), l = L.S;
					l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Xn(e, t, $e(c, r), wa(e)) : Xn(e, t, r, wa(e));
				} catch (n) {
					Xn(e, t, {
						then: function() {},
						status: "rejected",
						reason: n
					}, wa());
				} finally {
					bs(a), o !== null && s.types !== null && (o.types = s.types), L.T = o;
				}
			}
			function Un(e) {
				var t = e.memoizedState;
				if (t !== null) return t;
				t = {
					memoizedState: Ns,
					baseState: Ns,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: en,
						lastRenderedState: Ns
					},
					next: null
				};
				var n = {};
				return t.next = {
					memoizedState: n,
					baseState: n,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: en,
						lastRenderedState: n
					},
					next: null
				}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
			}
			function Wn() {
				return Ne(Ps);
			}
			function Gn() {
				return Yt().memoizedState;
			}
			function Kn() {
				return Yt().memoizedState;
			}
			function qn(e) {
				for (var t = e.return; t !== null;) {
					switch (t.tag) {
						case 24:
						case 3:
							var n = wa();
							e = xt(n);
							var r = St(t, e, n);
							r !== null && (Da(r, t, n), Ct(r, t, n)), t = { cache: Ie() }, e.payload = t;
							return;
					}
					t = t.return;
				}
			}
			function Jn(e, t, n) {
				var r = wa();
				n = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Qn(e) ? $n(t, n) : (n = ht(e, t, n, r), n !== null && (Da(n, e, r), er(n, t, r)));
			}
			function Yn(e, t, n) {
				Xn(e, t, n, wa());
			}
			function Xn(e, t, n, r) {
				var i = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				};
				if (Qn(e)) $n(t, i);
				else {
					var a = e.alternate;
					if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
						var o = t.lastRenderedState, s = a(o, n);
						if (i.hasEagerState = !0, i.eagerState = s, H(s, o)) return mt(e, t, i, 0), Jd === null && pt(), !1;
					} catch {}
					if (n = ht(e, t, i, r), n !== null) return Da(n, e, r), er(n, t, r), !0;
				}
				return !1;
			}
			function Zn(e, t, n, i) {
				if (i = {
					lane: 2,
					revertLane: Xe(),
					gesture: null,
					action: i,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Qn(e)) {
					if (t) throw Error(r(479));
				} else t = ht(e, n, i, 2), t !== null && Da(t, e, 2);
			}
			function Qn(e) {
				var t = e.alternate;
				return e === G || t !== null && t === G;
			}
			function $n(e, t) {
				ud = ld = !0;
				var n = e.pending;
				n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
			}
			function er(e, t, n) {
				if (n & 4194048) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, ee(e, n);
				}
			}
			function tr(e, t, n, r) {
				t = e.memoizedState, n = n(r, t), n = n == null ? t : ko({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
			}
			function nr(e, t, n, r, i, a, o) {
				return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !rt(n, r) || !rt(i, a) : !0;
			}
			function rr(e, t, n, r) {
				e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && bd.enqueueReplaceState(t, t.state, null);
			}
			function ir(e, t) {
				var n = t;
				if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
				if (e = e.defaultProps) for (var i in n === t && (n = ko({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
				return n;
			}
			function ar(e, t) {
				try {
					var n = e.onUncaughtError;
					n(t.value, { componentStack: t.stack });
				} catch (e) {
					setTimeout(function() {
						throw e;
					});
				}
			}
			function or(e, t, n) {
				try {
					var r = e.onCaughtError;
					r(n.value, {
						componentStack: n.stack,
						errorBoundary: t.tag === 1 ? t.stateNode : null
					});
				} catch (e) {
					setTimeout(function() {
						throw e;
					});
				}
			}
			function sr(e, t, n) {
				return n = xt(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
					ar(e, t);
				}, n;
			}
			function cr(e) {
				return e = xt(e), e.tag = 3, e;
			}
			function lr(e, t, n, r) {
				var i = n.type.getDerivedStateFromError;
				if (typeof i == "function") {
					var a = r.value;
					e.payload = function() {
						return i(a);
					}, e.callback = function() {
						or(t, n, r);
					};
				}
				var o = n.stateNode;
				o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
					or(t, n, r), typeof i != "function" && (mf === null ? mf = /* @__PURE__ */ new Set([this]) : mf.add(this));
					var e = r.stack;
					this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
				});
			}
			function ur(e, t, n, i, a) {
				if (n.flags |= 32768, typeof i == "object" && i && typeof i.then == "function") {
					if (t = n.alternate, t !== null && Ae(t, n, a, !0), n = id.current, n !== null) {
						switch (n.tag) {
							case 31:
							case 13:
							case 19: return ad === null ? za() : n.alternate === null && ef === 0 && (ef = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, i === Ku ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), oo(e, i, a)), !1;
							case 22: return n.flags |= 65536, i === Ku ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
								transitions: null,
								markerInstances: null,
								retryQueue: /* @__PURE__ */ new Set([i])
							}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), oo(e, i, a)), !1;
						}
						throw Error(r(435, n.tag));
					}
					return oo(e, i, a), za(), !1;
				}
				if (U) return t = id.current, t === null ? (i !== Su && (t = Error(r(423), { cause: i }), Te(ue(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, i = ue(i, n), a = sr(e.stateNode, i, a), wt(e, a), ef !== 4 && (ef = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, i !== Su && (e = Error(r(422), { cause: i }), Te(ue(e, n)))), !1;
				var o = Error(r(520), { cause: i });
				if (o = ue(o, n), sf === null ? sf = [o] : sf.push(o), ef !== 4 && (ef = 2), t === null) return !0;
				i = ue(i, n), n = t;
				do {
					switch (n.tag) {
						case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = sr(n.stateNode, i, e), wt(n, e), !1;
						case 1:
							if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (mf === null || !mf.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = cr(a), lr(a, e, n, i), wt(n, a), !1;
							break;
						case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
					}
					n = n.return;
				} while (n !== null);
				return !1;
			}
			function dr(e, t, n, r) {
				t.child = e === null ? Zu(t, null, n, r) : Xu(t, e.child, n, r);
			}
			function fr(e, t, n, r, i) {
				n = n.render;
				var a = t.ref;
				if ("ref" in r) {
					var o = {};
					for (var s in r) s !== "ref" && (o[s] = r[s]);
				} else o = r;
				return Me(t), r = Vt(e, t, n, o, a, i), s = Gt(), e !== null && !Sd ? (Kt(e, t, i), zr(e, t, i)) : (U && s && pe(t), t.flags |= 1, dr(e, t, r, i), t.child);
			}
			function pr(e, t, n, r, i) {
				if (e === null) {
					var a = n.type;
					return typeof a == "function" && !mo(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, mr(e, t, a, r, i)) : (e = _o(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
				}
				if (a = e.child, !Br(e, i)) {
					var o = a.memoizedProps;
					if (n = n.compare, n = n === null ? rt : n, n(o, r) && e.ref === t.ref) return zr(e, t, i);
				}
				return t.flags |= 1, e = ho(a, r), e.ref = t.ref, e.return = t, t.child = e;
			}
			function mr(e, t, n, r, i) {
				if (e !== null) {
					var a = e.memoizedProps;
					if (rt(a, r) && e.ref === t.ref) {
						if (Sd = !1, t.pendingProps = r = a, Br(e, i)) e.flags & 131072 && (Sd = !0);
						else return t.lanes = e.lanes, zr(e, t, i);
					}
				}
				return Sr(e, t, n, r, i);
			}
			function hr(e, t, n, r) {
				var i = r.children, a = e === null ? null : e.memoizedState;
				if (e === null && t.stateNode === null && (t.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), r.mode === "hidden") {
					if (t.flags & 128) {
						if (a = a === null ? n : a.baseLanes | n, e !== null) {
							for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
							r = i & ~a;
						} else r = 0, t.child = null;
						return _r(e, t, a, n, r);
					}
					if (n & 536870912) t.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, e !== null && tt(t, a === null ? null : a.cachePool), a === null ? At() : kt(t, a), Pt(t);
					else return r = t.lanes = 536870912, _r(e, t, a === null ? n : a.baseLanes | n, n, r);
				} else a === null ? (e !== null && tt(t, null), At(), Ft()) : (tt(t, a.cachePool), kt(t, a), Ft(), t.memoizedState = null);
				return dr(e, t, i, n), t.child;
			}
			function gr(e, t) {
				return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), t.sibling;
			}
			function _r(e, t, n, r, i) {
				var a = et();
				return a = a === null ? null : {
					parent: ms ? ku._currentValue : ku._currentValue2,
					pool: a
				}, t.memoizedState = {
					baseLanes: n,
					cachePool: a
				}, e !== null && tt(t, null), At(), Pt(t), e !== null && Ae(e, t, r, !0), t.childLanes = i, null;
			}
			function vr(e, t) {
				return t = Ar({
					mode: t.mode,
					children: t.children
				}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
			}
			function yr(e, t, n) {
				return Xu(t, e.child, null, n), e = vr(t, t.pendingProps), e.flags |= 2, It(t), t.memoizedState = null, e;
			}
			function br(e, t, n) {
				var i = t.pendingProps, a = !!(t.flags & 128);
				if (t.flags &= -129, e === null) {
					if (U) {
						if (i.mode === "hidden") return e = vr(t, i), t.lanes = 536870912, e.memoizedState = {
							baseLanes: 0,
							cachePool: null
						}, gr(null, e);
						if (Nt(t), (e = yu) ? (e = qc(e, xu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: du === null ? null : {
								id: fu,
								overflow: pu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = P(e), n.return = t, t.child = n, vu = t, yu = null)) : e = null, e === null) throw be(t);
						return t.lanes = 536870912, null;
					}
					return vr(t, i);
				}
				var o = e.memoizedState;
				if (o !== null) {
					var s = o.dehydrated;
					if (Nt(t), a) {
						if (t.flags & 256) t.flags &= -257, t = yr(e, t, n);
						else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
						else throw Error(r(558));
					} else if (Sd || Ae(e, t, n, !1), a = (n & e.childLanes) !== 0, Sd || a) {
						if (nd.current === null) {
							if (i = Jd, i !== null && (s = te(i, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, gt(e, s), Da(i, e, s), xd;
							za();
						}
						t = yr(e, t, n);
					} else e = o.treeContext, _s && (yu = Hc(s), vu = t, U = !0, bu = null, xu = !1, e !== null && he(t, e)), t = vr(t, i), t.flags |= 134221824;
					return t;
				}
				return e = ho(e.child, {
					mode: i.mode,
					children: i.children
				}), e.ref = t.ref, t.child = e, e.return = t, e;
			}
			function xr(e, t) {
				var n = t.ref;
				if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
				else {
					if (typeof n != "function" && typeof n != "object") throw Error(r(284));
					(e === null || e.ref !== n) && (t.flags |= 4194816);
				}
			}
			function Sr(e, t, n, r, i) {
				return Me(t), n = Vt(e, t, n, r, void 0, i), r = Gt(), e !== null && !Sd ? (Kt(e, t, i), zr(e, t, i)) : (U && r && pe(t), t.flags |= 1, dr(e, t, n, i), t.child);
			}
			function Cr(e, t, n, r, i, a) {
				return Me(t), t.updateQueue = null, n = Ut(t, r, n, i), Ht(e), r = Gt(), e !== null && !Sd ? (Kt(e, t, a), zr(e, t, a)) : (U && r && pe(t), t.flags |= 1, dr(e, t, n, a), t.child);
			}
			function wr(e, t, n, r, i) {
				if (Me(t), t.stateNode === null) {
					var a = Fl, o = n.contextType;
					typeof o == "object" && o && (a = Ne(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = bd, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, yt(t), o = n.contextType, a.context = typeof o == "object" && o ? Ne(o) : Fl, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (tr(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && bd.enqueueReplaceState(a, a.state, null), Et(t, r, a, i), Tt(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
				} else if (e === null) {
					a = t.stateNode;
					var s = t.memoizedProps, c = ir(n, s);
					a.props = c;
					var l = a.context, u = n.contextType;
					o = Fl, typeof u == "object" && u && (o = Ne(u));
					var d = n.getDerivedStateFromProps;
					u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && rr(t, a, r, o), ed = !1;
					var f = t.memoizedState;
					a.state = f, Et(t, r, a, i), Tt(), l = t.memoizedState, s || f !== l || ed ? (typeof d == "function" && (tr(t, n, d, r), l = t.memoizedState), (c = ed || nr(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
				} else {
					a = t.stateNode, bt(e, t), o = t.memoizedProps, u = ir(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Fl, typeof l == "object" && l && (c = Ne(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && rr(t, a, r, c), ed = !1, f = t.memoizedState, a.state = f, Et(t, r, a, i), Tt();
					var p = t.memoizedState;
					o !== d || f !== p || ed || e !== null && e.dependencies !== null && je(e.dependencies) ? (typeof s == "function" && (tr(t, n, s, r), p = t.memoizedState), (u = ed || nr(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && je(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
				}
				return a = r, xr(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Xu(t, e.child, null, i), t.child = Xu(t, null, n, i)) : dr(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = zr(e, t, i), e;
			}
			function Tr(e, t, n, r) {
				return we(), t.flags |= 256, dr(e, t, n, r), t.child;
			}
			function Er(e) {
				return {
					baseLanes: e,
					cachePool: nt()
				};
			}
			function Dr(e, t, n) {
				return e = e === null ? 0 : e.childLanes & ~n, t && (e |= af), e;
			}
			function Or(e, t, n) {
				var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
				if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(od.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
					if (U) {
						if (i ? Mt(t) : Ft(), (e = yu) ? (e = Jc(e, xu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: du === null ? null : {
								id: fu,
								overflow: pu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = P(e), n.return = t, t.child = n, vu = t, yu = null)) : e = null, e === null) throw be(t);
						return t.lanes = Nc(e) ? 32 : 536870912, null;
					}
					return a = r.children, r = r.fallback, i ? (Ft(), i = t.mode, a = Ar({
						mode: "hidden",
						children: a
					}, i), r = vo(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = Er(n), r.childLanes = Dr(e, o, n), t.memoizedState = Cd, gr(null, r)) : (Mt(t), kr(t, a));
				}
				var s = e.memoizedState;
				if (s !== null) {
					var c = s.dehydrated;
					if (c !== null) return Mr(e, t, a, o, r, c, s, n);
				}
				return i ? (Ft(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = ho(s, {
					mode: "hidden",
					children: r.children
				}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = vo(i, a, n, null), i.flags |= 2) : i = ho(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, gr(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = Er(n) : (a = i.cachePool, a === null ? a = nt() : (s = ms ? ku._currentValue : ku._currentValue2, a = a.parent === s ? a : {
					parent: s,
					pool: s
				}), i = {
					baseLanes: i.baseLanes | n,
					cachePool: a
				}), r.memoizedState = i, r.childLanes = Dr(e, o, n), t.memoizedState = Cd, gr(e.child, r)) : (Mt(t), n = e.child, e = n.sibling, n = ho(n, {
					mode: "visible",
					children: r.children
				}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
			}
			function kr(e, t) {
				return t = Ar({
					mode: "visible",
					children: t
				}, e.mode), t.return = e, e.child = t;
			}
			function Ar(e, n) {
				return e = t(22, e, null, n), e.lanes = 0, e;
			}
			function jr(e, t, n) {
				return Xu(t, e.child, null, n), e = kr(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
			}
			function Mr(e, t, n, i, a, o, s, c) {
				if (n) return t.flags & 256 ? (Mt(t), t.flags &= -257, jr(e, t, c)) : t.memoizedState === null ? (Ft(), o = a.fallback, s = t.mode, a = Ar({
					mode: "visible",
					children: a.children
				}, s), o = vo(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, Xu(t, e.child, null, c), a = t.child, a.memoizedState = Er(c), a.childLanes = Dr(e, i, c), t.memoizedState = Cd, gr(null, a)) : (Ft(), t.child = e.child, t.flags |= 128, null);
				if (Mt(t), Nc(o)) return i = Pc(o).digest, i !== "" && (a = Error(r(419)), a.stack = "", a.digest = i, Te({
					value: a,
					source: null,
					stack: null
				})), jr(e, t, c);
				if (Sd || Ae(e, t, c, !1), i = (c & e.childLanes) !== 0, Sd || i) {
					if (nd.current !== null) return jr(e, t, c);
					if (i = Jd, i !== null && (a = te(i, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, gt(e, a), Da(i, e, a), xd;
					return Mc(o) || za(), jr(e, t, c);
				}
				return Mc(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, _s && (yu = Uc(o), vu = t, U = !0, bu = null, xu = !1, e !== null && he(t, e)), t = kr(t, a.children), t.flags |= 134221824, t);
			}
			function Nr(e, t, n) {
				e.lanes |= t;
				var r = e.alternate;
				r !== null && (r.lanes |= t), Oe(e.return, t, n);
			}
			function Pr(e) {
				for (var t = null; e !== null;) {
					var n = e.alternate;
					n !== null && zt(n) === null && (t = e), e = e.sibling;
				}
				return t;
			}
			function Fr(e, t, n, r, i, a) {
				var o = e.memoizedState;
				o === null ? e.memoizedState = {
					isBackwards: t,
					rendering: null,
					renderingStartTime: 0,
					last: r,
					tail: n,
					tailMode: i,
					treeForkCount: a
				} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
			}
			function Ir(e) {
				var t = e.child;
				for (e.child = null; t !== null;) {
					var n = t.sibling;
					t.sibling = e.child, e.child = t, t = n;
				}
			}
			function Lr(e, t, n) {
				var r = t.pendingProps, i = r.revealOrder, a = r.tail;
				r = r.children;
				var o = od.current;
				if (t.flags & 128) return Lt(t, o), null;
				var s = !!(o & 2);
				if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Lt(t, o), i === "backwards" && e !== null ? (Ir(e), dr(e, t, r, n), Ir(e)) : dr(e, t, r, n), r = U ? cu : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
					if (e.tag === 13) e.memoizedState !== null && Nr(e, n, t);
					else if (e.tag === 19) Nr(e, n, t);
					else if (e.child !== null) {
						e.child.return = e, e = e.child;
						continue;
					}
					if (e === t) break e;
					for (; e.sibling === null;) {
						if (e.return === null || e.return === t) break e;
						e = e.return;
					}
					e.sibling.return = e.return, e = e.sibling;
				}
				switch (i) {
					case "backwards":
						n = Pr(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Ir(t)), Fr(t, !0, i, null, a, r);
						break;
					case "unstable_legacy-backwards":
						for (n = null, i = t.child, t.child = null; i !== null;) {
							if (e = i.alternate, e !== null && zt(e) === null) {
								t.child = i;
								break;
							}
							e = i.sibling, i.sibling = n, n = i, i = e;
						}
						Fr(t, !0, n, null, a, r);
						break;
					case "together":
						Fr(t, !1, null, null, void 0, r);
						break;
					case "independent":
						t.memoizedState = null;
						break;
					default: n = Pr(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Fr(t, !1, i, n, a, r);
				}
				return t.child;
			}
			function Rr(e, t, n) {
				var r = t.pendingProps;
				return Ee(t, t.type, r.value), dr(e, t, r.children, n), t.child;
			}
			function zr(e, t, n) {
				if (e !== null && (t.dependencies = e.dependencies), tf |= t.lanes, (n & t.childLanes) === 0) {
					if (e !== null) {
						if (Ae(e, t, n, !1), (n & t.childLanes) === 0) return null;
					} else return null;
				}
				if (e !== null && t.child !== e.child) throw Error(r(153));
				if (t.child !== null) {
					for (e = t.child, n = ho(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ho(e, e.pendingProps), n.return = t;
					n.sibling = null;
				}
				return t.child;
			}
			function Br(e, t) {
				return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && je(e)));
			}
			function Vr(e, t, n) {
				switch (t.tag) {
					case 3:
						ge(t, t.stateNode.containerInfo), Ee(t, ku, e.memoizedState.cache), we();
						break;
					case 27:
					case 5:
						ve(t);
						break;
					case 4:
						ge(t, t.stateNode.containerInfo);
						break;
					case 10:
						Ee(t, t.type, t.memoizedProps.value);
						break;
					case 31:
						if (t.memoizedState !== null) return t.flags |= 128, Nt(t), null;
						break;
					case 13:
						var r = t.memoizedState;
						if (r !== null) {
							if (r.dehydrated !== null) return Mt(t), t.flags |= 128, null;
							r = Ae(e, t, n, !1);
							var i = t.child.childLanes;
							return r || (n & i) !== 0 ? Or(e, t, n) : (Mt(t), e = zr(e, t, n), e === null ? null : e.sibling);
						}
						Mt(t);
						break;
					case 19:
						if (t.flags & 128) return Lr(e, t, n);
						if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Ae(e, t, n, !1), (n & t.childLanes) !== 0), i) {
							if (r) return Lr(e, t, n);
							t.flags |= 128;
						}
						if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Lt(t, od.current), r) break;
						return null;
					case 22: return t.lanes = 0, hr(e, t, n, t.pendingProps);
					case 24: Ee(t, ku, e.memoizedState.cache);
				}
				return zr(e, t, n);
			}
			function Hr(e, t, n) {
				if (e !== null) {
					if (e.memoizedProps !== t.pendingProps) Sd = !0;
					else {
						if (!Br(e, n) && !(t.flags & 128)) return Sd = !1, Vr(e, t, n);
						Sd = !!(e.flags & 131072);
					}
				} else Sd = !1, U && t.flags & 1048576 && fe(t, cu, t.index);
				switch (t.lanes = 0, t.tag) {
					case 16:
						e: {
							var i = t.pendingProps;
							if (e = ot(t.elementType), t.type = e, typeof e == "function") mo(e) ? (i = ir(e, i), t.tag = 1, t = wr(null, t, e, i, n)) : (t.tag = 0, t = Sr(null, t, e, i, n));
							else {
								if (e != null) {
									var a = e.$$typeof;
									if (a === Ro) {
										t.tag = 11, t = fr(null, t, e, i, n);
										break e;
									}
									if (a === Vo) {
										t.tag = 14, t = pr(null, t, e, i, n);
										break e;
									}
									if (a === Lo) {
										t.tag = 10, t.type = e, t = Rr(null, t, n);
										break e;
									}
								}
								throw t = u(e) || e, Error(r(306, t, ""));
							}
						}
						return t;
					case 0: return Sr(e, t, t.type, t.pendingProps, n);
					case 1: return i = t.type, a = ir(i, t.pendingProps), wr(e, t, i, a, n);
					case 3:
						e: {
							if (ge(t, t.stateNode.containerInfo), e === null) throw Error(r(387));
							var o = t.pendingProps;
							a = t.memoizedState, i = a.element, bt(e, t), Et(t, o, null, n);
							var s = t.memoizedState;
							if (o = s.cache, Ee(t, ku, o), o !== a.cache && ke(t, [ku], n, !0), Tt(), o = s.element, _s && a.isDehydrated) {
								if (a = {
									element: o,
									isDehydrated: !1,
									cache: s.cache
								}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
									t = Tr(e, t, o, n);
									break e;
								}
								if (o !== i) {
									i = ue(Error(r(424)), t), Te(i), t = Tr(e, t, o, n);
									break e;
								}
								for (_s && (yu = Vc(t.stateNode.containerInfo), vu = t, U = !0, bu = null, xu = !0), n = Zu(t, null, o, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
							} else {
								if (we(), o === i) {
									t = zr(e, t, n);
									break e;
								}
								dr(e, t, o, n);
							}
							t = t.child;
						}
						return t;
					case 26: if (ml) return xr(e, t), e === null ? (n = _l(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : U || (t.stateNode = Cl(t.type, t.pendingProps, gu.current, t)) : t.memoizedState = _l(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
					case 27: if (R) return ve(t), e === null && R && U && (i = t.stateNode = Ol(t.type, t.pendingProps, gu.current, mu.current, !1), vu = t, xu = !0, yu = Wc(t.type, i, yu)), dr(e, t, t.pendingProps.children, n), xr(e, t), e === null && (t.flags |= 4194304), t.child;
					case 5: return e === null && U && (fl(t.type, t.pendingProps, mu.current), (a = i = yu) && (i = Gc(i, t.type, t.pendingProps, xu), i === null ? a = !1 : (t.stateNode = i, vu = t, yu = Bc(i), xu = !1, a = !0)), a || be(t)), ve(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, i = o.children, ls(a, o) ? i = null : s !== null && ls(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Vt(e, t, Wt, null, null, n), ms ? Ps._currentValue = a : Ps._currentValue2 = a), xr(e, t), dr(e, t, i, n), t.child;
					case 6: return e === null && U && (pl(t.pendingProps, mu.current), (e = n = yu) && (n = Kc(n, t.pendingProps, xu), n === null ? e = !1 : (t.stateNode = n, vu = t, yu = null, e = !0)), e || be(t)), null;
					case 13: return Or(e, t, n);
					case 4: return ge(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Xu(t, null, i, n) : dr(e, t, i, n), t.child;
					case 11: return fr(e, t, t.type, t.pendingProps, n);
					case 7: return i = t.pendingProps, xr(e, t), dr(e, t, i, n), t.child;
					case 8: return dr(e, t, t.pendingProps.children, n), t.child;
					case 12: return dr(e, t, t.pendingProps.children, n), t.child;
					case 10: return Rr(e, t, n);
					case 9: return a = t.type._context, i = t.pendingProps.children, Me(t), a = Ne(a), i = i(a), t.flags |= 1, dr(e, t, i, n), t.child;
					case 14: return pr(e, t, t.type, t.pendingProps, n);
					case 15: return mr(e, t, t.type, t.pendingProps, n);
					case 19: return Lr(e, t, n);
					case 31: return br(e, t, n);
					case 22: return hr(e, t, n, t.pendingProps);
					case 24: return Me(t), i = Ne(ku), e === null ? (a = et(), a === null && (a = Jd, o = Ie(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
						parent: i,
						cache: a
					}, yt(t), Ee(t, ku, a)) : ((e.lanes & n) !== 0 && (bt(e, t), Et(t, null, null, n), Tt()), a = e.memoizedState, o = t.memoizedState, a.parent === i ? (i = o.cache, Ee(t, ku, i), i !== a.cache && ke(t, [ku], n, !0)) : (a = {
						parent: i,
						cache: i
					}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ee(t, ku, i))), dr(e, t, t.pendingProps.children, n), t.child;
					case 30: return t.stateNode === null && (t.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : U && pe(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : xr(e, t), dr(e, t, i.children, n), t.child;
					case 29: throw t.pendingProps;
				}
				throw Error(r(156, t.tag));
			}
			function Ur(e) {
				e.flags |= 4;
			}
			function Wr(e) {
				gs && (e.flags |= 8);
			}
			function Gr(e, t) {
				if (e !== null && e.child === t.child) return !1;
				if (t.flags & 16) return !0;
				for (e = t.child; e !== null;) {
					if (e.flags & 8218 || e.subtreeFlags & 8218) return !0;
					e = e.sibling;
				}
				return !1;
			}
			function Kr(e, t, n, r) {
				if (hs) for (n = t.child; n !== null;) {
					if (n.tag === 5 || n.tag === 6) ss(e, n.stateNode);
					else if (!(n.tag === 4 || R && n.tag === 27) && n.child !== null) {
						n.child.return = n, n = n.child;
						continue;
					}
					if (n === t) break;
					for (; n.sibling === null;) {
						if (n.return === null || n.return === t) return;
						n = n.return;
					}
					n.sibling.return = n.return, n = n.sibling;
				}
				else if (gs) for (var i = t.child; i !== null;) {
					if (i.tag === 5) {
						var a = i.stateNode;
						n && r && (a = Ac(a, i.type, i.memoizedProps)), ss(e, a);
					} else if (i.tag === 6) a = i.stateNode, n && r && (a = jc(a, i.memoizedProps)), ss(e, a);
					else if (i.tag !== 4) {
						if (i.tag === 22 && i.memoizedState !== null) a = i.child, a !== null && (a.return = i), Kr(e, i, !0, !0);
						else if (i.child !== null) {
							i.child.return = i, i = i.child;
							continue;
						}
					}
					if (i === t) break;
					for (; i.sibling === null;) {
						if (i.return === null || i.return === t) return;
						i = i.return;
					}
					i.sibling.return = i.return, i = i.sibling;
				}
			}
			function qr(e, t, n, r) {
				var i = !1;
				if (gs) for (var a = t.child; a !== null;) {
					if (a.tag === 5) {
						var o = a.stateNode;
						n && r && (o = Ac(o, a.type, a.memoizedProps)), Dc(e, o);
					} else if (a.tag === 6) o = a.stateNode, n && r && (o = jc(o, a.memoizedProps)), Dc(e, o);
					else if (a.tag !== 4) {
						if (a.tag === 22 && a.memoizedState !== null) i = a.child, i !== null && (i.return = a), qr(e, a, !0, !0), i = !0;
						else if (a.child !== null) {
							a.child.return = a, a = a.child;
							continue;
						}
					}
					if (a === t) break;
					for (; a.sibling === null;) {
						if (a.return === null || a.return === t) return i;
						a = a.return;
					}
					a.sibling.return = a.return, a = a.sibling;
				}
				return i;
			}
			function Jr(e, t) {
				if (gs && Gr(e, t)) {
					e = t.stateNode;
					var n = e.containerInfo, r = Ec();
					qr(r, t, !1, !1), e.pendingChildren = r, Ur(t), Oc(n, r);
				}
			}
			function Yr(e, t, n, r) {
				if (hs) e.memoizedProps !== r && Ur(t);
				else if (gs) {
					var i = e.stateNode, a = e.memoizedProps;
					if ((e = Gr(e, t)) || a !== r) {
						var o = mu.current;
						a = Tc(i, n, a, r, !e, null), a === i ? t.stateNode = i : (Wr(t), cs(a, n, r, o) && Ur(t), t.stateNode = a, e && Kr(a, t, !1, !1));
					} else t.stateNode = i;
				}
			}
			function Xr(e, t, n, r, i) {
				if (e.mode & 32 && (n === null ? Ts(t, r) : Es(t, n, r))) {
					if (e.flags |= 16777216, (i & 335544128) === i || Ds(t, r)) {
						if (Os(e.stateNode, t, r)) e.flags |= 8192;
						else if (Ia()) e.flags |= 8192;
						else throw qu = Ku, Wu;
					}
				} else e.flags &= -16777217;
			}
			function Zr(e, t) {
				if (Tl(t)) {
					if (e.flags |= 16777216, !El(t)) {
						if (Ia()) e.flags |= 8192;
						else throw qu = Ku, Wu;
					}
				} else e.flags &= -16777217;
			}
			function Qr(e, t) {
				t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : b(), e.lanes |= t, of |= t);
			}
			function $r(e, t) {
				if (!U) switch (e.tailMode) {
					case "visible": break;
					case "collapsed":
						for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
						r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
						break;
					default:
						for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
						n === null ? e.tail = null : n.sibling = null;
				}
			}
			function ei(e) {
				var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
				if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
				else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
				return e.subtreeFlags |= r, e.childLanes = n, t;
			}
			function ti(e, t, n) {
				var i = t.pendingProps;
				switch (me(t), t.tag) {
					case 16:
					case 15:
					case 0:
					case 11:
					case 7:
					case 8:
					case 12:
					case 9:
					case 14: return ei(t), null;
					case 1: return ei(t), null;
					case 3: return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), De(ku), _e(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ce(t) ? Ur(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, k())), Jr(e, t), ei(t), null;
					case 26: if (ml) {
						var a = t.type, o = t.memoizedState;
						return e === null ? (Ur(t), o === null ? (ei(t), Xr(t, a, null, i, n)) : (ei(t), Zr(t, o))) : o ? o === e.memoizedState ? (ei(t), t.flags &= -16777217) : (Ur(t), ei(t), Zr(t, o)) : (o = e.memoizedProps, hs ? o !== i && Ur(t) : Yr(e, t, a, i), ei(t), Xr(t, a, o, i, n)), null;
					}
					case 27: if (R) {
						if (ye(t), n = gu.current, a = t.type, e !== null && t.stateNode != null) hs ? e.memoizedProps !== i && Ur(t) : Yr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return ei(t), t.subtreeFlags &= -33554433, null;
							}
							e = mu.current, Ce(t) ? xe(t, e) : (e = Ol(a, i, n, e, !0), t.stateNode = e, Ur(t));
						}
						return ei(t), t.subtreeFlags &= -33554433, null;
					}
					case 5:
						if (ye(t), a = t.type, e !== null && t.stateNode != null) Yr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return ei(t), t.subtreeFlags &= -33554433, null;
							}
							if (o = mu.current, Ce(t)) xe(t, o), al(t.stateNode, a, i, o) && (t.flags |= 64);
							else {
								var s = os(a, i, gu.current, o, t);
								Wr(t), Kr(s, t, !1, !1), t.stateNode = s, cs(s, a, i, o) && Ur(t);
							}
						}
						return ei(t), t.subtreeFlags &= -33554433, Xr(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
					case 6:
						if (e && t.stateNode != null) n = e.memoizedProps, hs ? n !== i && Ur(t) : gs && (n === i ? t.stateNode = e.stateNode : (e = gu.current, n = mu.current, Wr(t), t.stateNode = us(i, e, n, t)));
						else {
							if (typeof i != "string" && t.stateNode === null) throw Error(r(166));
							if (e = gu.current, n = mu.current, Ce(t)) {
								if (!_s) throw Error(r(176));
								if (e = t.stateNode, n = t.memoizedProps, i = null, a = vu, a !== null) switch (a.tag) {
									case 27:
									case 5: i = a.memoizedProps;
								}
								Xc(e, n, t, i) || be(t, !0);
							} else Wr(t), t.stateNode = us(i, e, n, t);
						}
						return ei(t), null;
					case 31:
						if (n = t.memoizedState, e === null || e.memoizedState !== null) {
							if (i = Ce(t), n !== null) {
								if (e === null) {
									if (!i) throw Error(r(318));
									if (!_s) throw Error(r(556));
									if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(557));
									Zc(e, t);
								} else we(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								ei(t), e = !1;
							} else n = k(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
							if (!e) return t.flags & 256 ? (It(t), t) : (It(t), null);
							if (t.flags & 128) throw Error(r(558));
						}
						return ei(t), null;
					case 13:
						if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
							if (a = Ce(t), i !== null && i.dehydrated !== null) {
								if (e === null) {
									if (!a) throw Error(r(318));
									if (!_s) throw Error(r(344));
									if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(r(317));
									Qc(a, t);
								} else we(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								ei(t), a = !1;
							} else a = k(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
							if (!a) return t.flags & 256 ? (It(t), t) : (It(t), null);
						}
						return It(t), t.flags & 128 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, a = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (a = i.alternate.memoizedState.cachePool.pool), o = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool), o !== a && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Qr(t, t.updateQueue), ei(t), null);
					case 4: return _e(), Jr(e, t), e === null && ys(t.stateNode.containerInfo), t.flags |= 67108864, ei(t), null;
					case 10: return De(t.type), ei(t), null;
					case 19:
						if (Rt(t), i = t.memoizedState, i === null) return ei(t), null;
						if (a = !!(t.flags & 128), o = i.rendering, o === null) {
							if (a) $r(i, !1);
							else {
								if (ef !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
									if (o = zt(e), o !== null) {
										for (t.flags |= 128, $r(i, !1), e = o.updateQueue, t.updateQueue = e, Qr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) go(n, e), n = n.sibling;
										return Lt(t, od.current & 1 | 2), U && de(t, i.treeForkCount), t.child;
									}
									e = e.sibling;
								}
								i.tail !== null && z() > ff && (t.flags |= 128, a = !0, $r(i, !1), t.lanes = 4194304);
							}
						} else {
							if (!a) {
								if (e = zt(o), e !== null) {
									if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Qr(t, e), $r(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !o.alternate && !U) return ei(t), null;
								} else 2 * z() - i.renderingStartTime > ff && n !== 536870912 && (t.flags |= 128, a = !0, $r(i, !1), t.lanes = 4194304);
							}
							i.isBackwards ? (o.sibling = t.child, t.child = o) : (e = i.last, e === null ? t.child = o : e.sibling = o, i.last = o);
						}
						if (i.tail !== null) {
							e = i.tail;
							e: {
								for (n = e; n !== null;) {
									if (n.alternate !== null) {
										n = !1;
										break e;
									}
									n = n.sibling;
								}
								n = !0;
							}
							return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = z(), e.sibling = null, o = od.current, o = a ? o & 1 | 2 : o & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || U ? Lt(t, o) : (n = o, p(id, t), p(od, n), ad === null && (ad = t)), U && de(t, i.treeForkCount), e;
						}
						return ei(t), null;
					case 22:
					case 23: return It(t), jt(), i = t.memoizedState !== null, e === null ? i && (t.flags |= 8192) : e.memoizedState !== null !== i && (t.flags |= 8192), i ? n & 536870912 && !(t.flags & 128) && (ei(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ei(t), n = t.updateQueue, n !== null && Qr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && f(Hu), null;
					case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), De(ku), ei(t), null;
					case 25: return null;
					case 30: return t.flags |= 33554432, ei(t), null;
				}
				throw Error(r(156, t.tag));
			}
			function ni(e, t) {
				switch (me(t), t.tag) {
					case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 3: return De(ku), _e(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
					case 26:
					case 27:
					case 5: return ye(t), null;
					case 31:
						if (t.memoizedState !== null) {
							if (It(t), t.alternate === null) throw Error(r(340));
							we();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 13:
						if (It(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
							if (t.alternate === null) throw Error(r(340));
							we();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 19: return Rt(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
					case 4: return _e(), null;
					case 10: return De(t.type), null;
					case 22:
					case 23: return It(t), jt(), e !== null && f(Hu), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 24: return De(ku), null;
					case 25: return null;
					default: return null;
				}
			}
			function ri(e, t) {
				switch (me(t), t.tag) {
					case 3:
						De(ku), _e();
						break;
					case 26:
					case 27:
					case 5:
						ye(t);
						break;
					case 4:
						_e();
						break;
					case 31:
						t.memoizedState !== null && It(t);
						break;
					case 13:
						It(t);
						break;
					case 19:
						Rt(t);
						break;
					case 10:
						De(t.type);
						break;
					case 22:
					case 23:
						It(t), jt(), e !== null && f(Hu);
						break;
					case 24: De(ku);
				}
			}
			function ii(e, t) {
				try {
					var n = t.updateQueue, r = n === null ? null : n.lastEffect;
					if (r !== null) {
						var i = r.next;
						n = i;
						do {
							if ((n.tag & e) === e) {
								r = void 0;
								var a = n.create, o = n.inst;
								r = a(), o.destroy = r;
							}
							n = n.next;
						} while (n !== i);
					}
				} catch (e) {
					N(t, t.return, e);
				}
			}
			function ai(e, t, n) {
				try {
					var r = t.updateQueue, i = r === null ? null : r.lastEffect;
					if (i !== null) {
						var a = i.next;
						r = a;
						do {
							if ((r.tag & e) === e) {
								var o = r.inst, s = o.destroy;
								if (s !== void 0) {
									o.destroy = void 0, i = t;
									var c = n, l = s;
									try {
										l();
									} catch (e) {
										N(i, c, e);
									}
								}
							}
							r = r.next;
						} while (r !== a);
					}
				} catch (e) {
					N(t, t.return, e);
				}
			}
			function oi(e) {
				var t = e.updateQueue;
				if (t !== null) {
					var n = e.stateNode;
					try {
						Ot(t, n);
					} catch (t) {
						N(e, e.return, t);
					}
				}
			}
			function si(e, t, n) {
				n.props = ir(e.type, e.memoizedProps), n.state = e.memoizedState;
				try {
					n.componentWillUnmount();
				} catch (n) {
					N(e, t, n);
				}
			}
			function ci(e, t) {
				try {
					var n = e.ref;
					if (n !== null) {
						switch (e.tag) {
							case 26:
							case 27:
							case 5:
								var r = ts(e.stateNode);
								break;
							case 30:
								var i = e.stateNode, a = ae(e.memoizedProps, i);
								(i.ref === null || i.ref.name !== a) && (i.ref = yc(a)), r = i.ref;
								break;
							case 7:
								e.stateNode === null && (e.stateNode = xc(e)), r = e.stateNode;
								break;
							default: r = e.stateNode;
						}
						typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
					}
				} catch (n) {
					N(e, t, n);
				}
			}
			function j(e, t) {
				var n = e.ref, r = e.refCleanup;
				if (n !== null) {
					if (typeof r == "function") try {
						r();
					} catch (n) {
						N(e, t, n);
					} finally {
						e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
					}
					else if (typeof n == "function") try {
						n(null);
					} catch (n) {
						N(e, t, n);
					}
					else n.current = null;
				}
			}
			function li() {
				var e = wd;
				return wd = !1, e;
			}
			function ui(e, t) {
				if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) Cc(e.stateNode, t[n]);
			}
			function di(e) {
				for (var t = e.return; t !== null && (mi(t) && Cc(e.stateNode, t.stateNode), !pi(t));) t = t.return;
			}
			function fi(e) {
				for (var t = e.return; t !== null && (mi(t) && wc(e.stateNode, t.stateNode), !pi(t));) t = t.return;
			}
			function pi(e) {
				return e.tag === 5 || e.tag === 3 || (R ? e.tag === 27 : !1);
			}
			function mi(e) {
				return e && e.tag === 7 && e.stateNode !== null;
			}
			function hi(e) {
				var t = e.type, n = e.memoizedProps, r = e.stateNode;
				try {
					Ys(r, t, n, e);
				} catch (t) {
					N(e, e.return, t);
				}
			}
			function gi(e, t, n) {
				try {
					Xs(e.stateNode, e.type, n, t, e);
				} catch (t) {
					N(e, e.return, t);
				}
			}
			function _i(e) {
				return e.tag === 5 || e.tag === 3 || (ml ? e.tag === 26 : !1) || (R ? e.tag === 27 && Ml(e.type) : !1) || e.tag === 4;
			}
			function vi(e) {
				e: for (;;) {
					for (; e.sibling === null;) {
						if (e.return === null || _i(e.return)) return null;
						e = e.return;
					}
					for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
						if (R && e.tag === 27 && Ml(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
						e.child.return = e, e = e.child;
					}
					if (!(e.flags & 2)) return e.stateNode;
				}
			}
			function yi(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Qs(n, i, t) : qs(n, i), ui(e, r), wd = !0;
				else if (i !== 4 && (R && i === 27 && (ui(e, r), r = null, Ml(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (yi(e, t, n, r), e = e.sibling; e !== null;) yi(e, t, n, r), e = e.sibling;
			}
			function bi(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Zs(n, i, t) : Ks(n, i), ui(e, r), wd = !0;
				else if (i !== 4 && (R && i === 27 && (ui(e, r), r = null, Ml(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (bi(e, t, n, r), e = e.sibling; e !== null;) bi(e, t, n, r), e = e.sibling;
			}
			function xi(e, t) {
				if (e.tag === 5 || R && e.tag === 27) ui(e, t);
				else if (e.tag !== 4 && (e = e.child, e !== null)) for (xi(e, t), e = e.sibling; e !== null;) xi(e, t), e = e.sibling;
			}
			function Si(e, t, n) {
				e = e.containerInfo;
				try {
					kc(e, n);
				} catch (e) {
					N(t, t.return, e);
				}
			}
			function Ci(e) {
				var t = e.stateNode, n = e.memoizedProps;
				try {
					kl(e.type, n, t, e);
				} catch (t) {
					N(e, e.return, t);
				}
			}
			function wi(e) {
				(e.tag === 30 || e.subtreeFlags & 33554432) && (q = !0);
			}
			function Ti() {
				var e = Ed;
				return Ed = null, e;
			}
			function Ei(e, t, n, r, i) {
				return Dd = 0, Di(e.child, t, n, r, i);
			}
			function Di(e, t, n, r, i) {
				if (!hs) return !1;
				for (var a = !1; e !== null;) {
					if (e.tag === 5) {
						var o = e.stateNode;
						if (r !== null) {
							var s = dc(o);
							r.push(s), pc(s) && (a = !0);
						} else a || pc(dc(o)) && (a = !0);
						q = !0, oc(o, Dd === 0 ? t : t + "_" + Dd, n), Dd++;
					} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Di(e.child, t, n, r, i) && (a = !0);
					e = e.sibling;
				}
				return a;
			}
			function Oi(e, t) {
				if (hs) for (; e !== null;) e.tag === 5 ? sc(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Oi(e.child, t), e = e.sibling;
			}
			function ki(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if ((e.tag !== 22 || e.memoizedState === null) && (ki(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
						var t = e.memoizedProps;
						if (t.name == null || t.name === "auto") throw Error(r(544));
						var n = t.name;
						t = se(t.default, t.share), t !== "none" && (Ei(e, n, t, null, !1) || Oi(e.child, !1));
					}
					e = e.sibling;
				}
			}
			function Ai(e, t) {
				if (e.tag === 30) {
					var n = e.stateNode, r = e.memoizedProps, i = ae(r, n), a = se(r.default, n.paired ? r.share : r.enter);
					a === "none" ? ki(e) : Ei(e, i, a, null, !1) ? (ki(e), n.paired || t || Ea(e, r.onEnter)) : Oi(e.child, !1);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ai(e, t), e = e.sibling;
				else ki(e);
			}
			function ji(e) {
				if (Td !== null && Td.size !== 0) {
					var t = Td;
					if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
						if (e.tag !== 22 || e.memoizedState === null) {
							if (e.tag === 30 && e.flags & 18874368) {
								var n = e.memoizedProps, r = n.name;
								if (r != null && r !== "auto") {
									var i = t.get(r);
									if (i !== void 0) {
										var a = se(n.default, n.share);
										if (a !== "none" && (Ei(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Ea(e, n.onShare)) : Oi(e.child, !1)), t.delete(r), t.size === 0) break;
									}
								}
							}
							ji(e);
						}
						e = e.sibling;
					}
				}
			}
			function Mi(e) {
				if (e.tag === 30) {
					var t = e.memoizedProps, n = ae(t, e.stateNode), r = Td === null ? void 0 : Td.get(n), i = se(t.default, r === void 0 ? t.exit : t.share);
					i !== "none" && (Ei(e, n, i, null, !1) ? r === void 0 ? Ea(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Td.delete(n), Ea(e, t.onShare)) : Oi(e.child, !1)), Td !== null && ji(e);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Mi(e), e = e.sibling;
				else Td !== null && ji(e);
			}
			function Ni(e) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var t = e.memoizedProps, n = ae(t, e.stateNode);
						t = se(t.default, t.update), e.flags &= -5, t !== "none" && Ei(e, n, t, e.memoizedState = [], !1);
					} else e.subtreeFlags & 33554432 && Ni(e);
					e = e.sibling;
				}
			}
			function Pi(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var t = e.stateNode;
							t.paired !== null && (t.paired = null, Oi(e.child, !1));
						}
						Pi(e);
					}
					e = e.sibling;
				}
			}
			function Fi(e) {
				if (e.tag === 30) e.stateNode.paired = null, Oi(e.child, !1), Pi(e);
				else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Fi(e), e = e.sibling;
				else Pi(e);
			}
			function Ii(e) {
				for (e = e.child; e !== null;) e.tag === 30 ? Oi(e.child, !1) : e.subtreeFlags & 33554432 && Ii(e), e = e.sibling;
			}
			function Li(e, t, n, r, i, a, o) {
				if (!hs) return !1;
				for (var s = !1; t !== null;) {
					if (t.tag === 5) {
						var c = t.stateNode;
						if (a !== null && Dd < a.length) {
							var l = a[Dd], u = dc(c);
							(pc(l) || pc(u)) && (s = !0), !(e.flags & 4) && mc(l, u) && (e.flags |= 4), hc(l, u) && (e.flags |= 32);
						} else e.flags |= 32;
						e.flags & 4 && oc(c, Dd === 0 ? n : n + "_" + Dd, i), s && e.flags & 4 || (Ed === null && (Ed = []), Ed.push(c, Dd === 0 ? r : r + "_" + Dd, t.memoizedProps)), Dd++;
					} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Li(e, t.child, n, r, i, a, o) && (s = !0));
					t = t.sibling;
				}
				return s;
			}
			function Ri(e, t) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var n = e.memoizedProps, r = e.stateNode, i = ae(n, r), a = se(n.default, n.update);
						if (t) {
							r = r.clones;
							var o = r === null ? null : r.map(fc);
						} else o = e.memoizedState, e.memoizedState = null;
						r = e;
						var s = e.child;
						Dd = 0, i = Li(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Ea(e, n.onUpdate));
					} else e.subtreeFlags & 33554432 && Ri(e, t);
					e = e.sibling;
				}
			}
			function zi(e, t, n) {
				for (is(e.containerInfo), e = (n & 335544064) === n, Md = t, t = e ? 9270 : 1024; Md !== null;) {
					if (n = Md, e) {
						var r = n.deletions;
						if (r !== null) for (var i = 0; i < r.length; i++) e && Mi(r[i]);
					}
					if (n.alternate === null && n.flags & 2) e && wi(n), Bi(e);
					else {
						if (n.tag === 22) {
							if (r = n.alternate, n.memoizedState !== null) {
								r !== null && r.memoizedState === null && e && Mi(r), Bi(e);
								continue;
							}
							if (r !== null && r.memoizedState !== null) {
								e && wi(n), Bi(e);
								continue;
							}
						}
						r = n.child, (n.subtreeFlags & t) !== 0 && r !== null ? (r.return = n, Md = r) : (e && Ni(n), Bi(e));
					}
				}
				Td = null;
			}
			function Bi(e) {
				for (; Md !== null;) {
					var t = Md, n = e, i = t.alternate, a = t.flags;
					switch (t.tag) {
						case 0:
						case 11:
						case 15: break;
						case 1:
							if (a & 1024 && i !== null) {
								n = void 0, a = i.memoizedProps, i = i.memoizedState;
								var o = t.stateNode;
								try {
									var s = ir(t.type, a);
									n = o.getSnapshotBeforeUpdate(s, i), o.__reactInternalSnapshotBeforeUpdate = n;
								} catch (e) {
									N(t, t.return, e);
								}
							}
							break;
						case 3:
							a & 1024 && hs && bc(t.stateNode.containerInfo);
							break;
						case 5:
						case 26:
						case 27:
						case 6:
						case 4:
						case 17: break;
						case 30:
							n && i !== null && (n = ae(i.memoizedProps, i.stateNode), a = t.memoizedProps, a = se(a.default, a.update), a !== "none" && Ei(i, n, a, i.memoizedState = [], !0));
							break;
						default: if (a & 1024) throw Error(r(163));
					}
					if (i = t.sibling, i !== null) {
						i.return = t.return, Md = i;
						break;
					}
					Md = t.return;
				}
			}
			function Vi(e, t, n) {
				var r = n.flags;
				switch (n.tag) {
					case 0:
					case 11:
					case 15:
						ra(e, n), r & 4 && ii(5, n);
						break;
					case 1:
						if (ra(e, n), r & 4) {
							if (e = n.stateNode, t === null) try {
								e.componentDidMount();
							} catch (e) {
								N(n, n.return, e);
							}
							else {
								var i = ir(n.type, t.memoizedProps);
								t = t.memoizedState;
								try {
									e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
								} catch (e) {
									N(n, n.return, e);
								}
							}
						}
						r & 64 && oi(n), r & 512 && ci(n, n.return);
						break;
					case 3:
						if (ra(e, n), r & 64 && (r = n.updateQueue, r !== null)) {
							if (e = null, n.child !== null) switch (n.child.tag) {
								case 27:
								case 5:
									e = ts(n.child.stateNode);
									break;
								case 1: e = n.child.stateNode;
							}
							try {
								Ot(r, e);
							} catch (e) {
								N(n, n.return, e);
							}
						}
						break;
					case 27: R && t === null && r & 4 && Ci(n);
					case 26:
					case 5:
						if (ra(e, n), t === null) {
							if (r & 4) hi(n);
							else if (r & 64) {
								e = n.type, t = n.memoizedProps, i = n.stateNode;
								try {
									tl(i, e, t, n);
								} catch (e) {
									N(n, n.return, e);
								}
							}
						}
						r & 512 && ci(n, n.return);
						break;
					case 12:
						ra(e, n);
						break;
					case 31:
						ra(e, n), r & 4 && qi(e, n);
						break;
					case 13:
						ra(e, n), r & 4 && Ji(e, n), r & 64 && (r = n.memoizedState, r !== null && (r = r.dehydrated, r !== null && (n = lo.bind(null, n), Fc(r, n))));
						break;
					case 22:
						if (r = n.memoizedState !== null || Od, !r) {
							var a = t !== null && t.memoizedState !== null || J;
							t = Od, i = J, Od = r, (J = a) && !i ? (r = R ? 2 : 0, n.subtreeFlags & 8772 && (r |= 1), aa(e, n, r)) : ra(e, n), Od = t, J = i;
						}
						break;
					case 30:
						ra(e, n), r & 512 && ci(n, n.return);
						break;
					case 7: r & 512 && ci(n, n.return);
					default: ra(e, n);
				}
			}
			function M(e, t) {
				if (hs) for (e = e.child; e !== null;) Hi(e, t), e = e.sibling;
			}
			function Hi(e, t) {
				if (hs) switch (e.tag) {
					case 5:
					case 26:
						try {
							var n = e.stateNode;
							t ? nc(n) : ic(e.stateNode, e.memoizedProps);
						} catch (t) {
							N(e, e.return, t);
						}
						Ui(e, t);
						break;
					case 6:
						try {
							var r = e.stateNode;
							t ? rc(r) : ac(r, e.memoizedProps), wd = !0;
						} catch (t) {
							N(e, e.return, t);
						}
						break;
					case 18:
						try {
							var i = e.stateNode;
							t ? ll(i) : ul(e.stateNode);
						} catch (t) {
							N(e, e.return, t);
						}
						break;
					case 22:
					case 23:
						e.memoizedState === null && M(e, t);
						break;
					default: M(e, t);
				}
			}
			function Ui(e, t) {
				if (hs && e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
					var n = e, r = t;
					if (hs) switch (n.tag) {
						case 4:
							Hi(n, r);
							break;
						case 22:
							n.memoizedState === null && Ui(n, r);
							break;
						default: Ui(n, r);
					}
					e = e.sibling;
				}
			}
			function Wi(e) {
				var t = e.alternate;
				t !== null && (e.alternate = null, Wi(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ws(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
			}
			function Gi(e, t, n) {
				for (n = n.child; n !== null;) Ki(e, t, n), n = n.sibling;
			}
			function Ki(e, t, n) {
				if (Zl && typeof Zl.onCommitFiberUnmount == "function") try {
					Zl.onCommitFiberUnmount(Xl, n);
				} catch {}
				switch (n.tag) {
					case 26: if (ml) {
						J || j(n, t), Gi(e, t, n), n.memoizedState ? yl(n.memoizedState) : n.stateNode && (J || Sl(n.stateNode));
						break;
					}
					case 27: if (R) {
						J || j(n, t), fi(n);
						var r = Y, i = Ld;
						Ml(n.type) && (Y = n.stateNode, Ld = !1), Gi(e, t, n), Al(n.stateNode, n.type, n.memoizedProps), Y = r, Ld = i;
						break;
					}
					case 5: J || j(n, t), fi(n);
					case 6:
						if (n.tag === 6 && fi(n), hs) {
							if (r = Y, i = Ld, Y = null, Gi(e, t, n), Y = r, Ld = i, Y !== null) {
								if (Ld) try {
									ec(Y, n.stateNode), wd = !0;
								} catch (e) {
									N(n, t, e);
								}
								else try {
									$s(Y, n.stateNode), wd = !0;
								} catch (e) {
									N(n, t, e);
								}
							}
						} else Gi(e, t, n);
						break;
					case 18:
						hs && Y !== null && (Ld ? cl(Y, n.stateNode) : sl(Y, n.stateNode));
						break;
					case 4:
						hs ? (r = Y, i = Ld, Y = n.stateNode.containerInfo, Ld = !0, Gi(e, t, n), Y = r, Ld = i) : (gs && Si(n.stateNode, n, Ec()), Gi(e, t, n));
						break;
					case 0:
					case 11:
					case 14:
					case 15:
						ai(2, n, t), J || ai(4, n, t), Gi(e, t, n);
						break;
					case 1:
						J || (j(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && si(n, t, r)), Gi(e, t, n);
						break;
					case 21:
						Gi(e, t, n);
						break;
					case 22:
						J = (r = J) || n.memoizedState !== null, Gi(e, t, n), J = r;
						break;
					case 30:
						j(n, t), Gi(e, t, n);
						break;
					case 7:
						J || j(n, t), Gi(e, t, n);
						break;
					default: Gi(e, t, n);
				}
			}
			function qi(e, t) {
				if (_s && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
					e = e.dehydrated;
					try {
						rl(e);
					} catch (e) {
						N(t, t.return, e);
					}
				}
			}
			function Ji(e, t) {
				if (_s && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
					il(e);
				} catch (e) {
					N(t, t.return, e);
				}
			}
			function Yi(e) {
				switch (e.tag) {
					case 31:
					case 13:
					case 19:
						var t = e.stateNode;
						return t === null && (t = e.stateNode = new jd()), t;
					case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new jd()), t;
					default: throw Error(r(435, e.tag));
				}
			}
			function Xi(e, t) {
				var n = Yi(e);
				t.forEach(function(t) {
					if (!n.has(t)) {
						n.add(t);
						var r = uo.bind(null, e, t);
						t.then(r, r);
					}
				});
			}
			function Zi(e, t, n) {
				var i = t.deletions;
				if (i !== null) for (var a = 0; a < i.length; a++) {
					var o = i[a], s = e, c = t;
					if (hs) {
						var l = c;
						e: for (; l !== null;) {
							switch (l.tag) {
								case 27: if (R) {
									if (Ml(l.type)) {
										Y = l.stateNode, Ld = !1;
										break e;
									}
									break;
								}
								case 5:
									Y = l.stateNode, Ld = !1;
									break e;
								case 3:
								case 4:
									Y = l.stateNode.containerInfo, Ld = !0;
									break e;
							}
							l = l.return;
						}
						if (Y === null) throw Error(r(160));
						Ki(s, c, o), Y = null, Ld = !1;
					} else Ki(s, c, o);
					s = o.alternate, s !== null && (s.return = null), o.return = null;
				}
				if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Qi(t, e, n), t = t.sibling;
			}
			function Qi(e, t, n) {
				var i = e.alternate, a = e.flags;
				switch (e.tag) {
					case 0:
					case 11:
					case 14:
					case 15:
						if (a & 4 && (i = e.updateQueue, i = i === null ? null : i.events, i !== null)) for (var o = 0; o < i.length; o++) {
							var s = i[o];
							s.ref.impl = s.nextImpl;
						}
						Zi(t, e, n), $i(e), a & 4 && (ai(3, e, e.return), ii(3, e), ai(5, e, e.return));
						break;
					case 1:
						Zi(t, e, n), $i(e), a & 512 && (J || i === null || j(i, i.return)), a & 64 && Od && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
						break;
					case 26: if (ml) {
						o = Rd, Zi(t, e, n), $i(e), a & 512 && (J || i === null || j(i, i.return)), a & 4 && (n = i === null ? null : i.memoizedState, a = e.memoizedState, i === null ? a === null ? e.stateNode === null ? e.stateNode = Od ? Cl(e.type, e.memoizedProps, t.containerInfo, e) : bl(o, e.type, e.memoizedProps, e) : Od || xl(o, e.type, e.stateNode) : e.stateNode = vl(o, a, e.memoizedProps) : n === a ? a === null && e.stateNode !== null && gi(e, e.memoizedProps, i.memoizedProps) : (n === null ? (t = i.stateNode, t === null || J || Sl(t)) : yl(n), a === null ? Od || xl(o, e.type, e.stateNode) : vl(o, a, e.memoizedProps)));
						break;
					}
					case 27: if (R) {
						Zi(t, e, n), $i(e), a & 512 && (J || i === null || j(i, i.return)), i !== null && a & 4 && gi(e, e.memoizedProps, i.memoizedProps);
						break;
					}
					case 5:
						if (o = kd, kd = !1, Zi(t, e, n), kd = o, $i(e), a & 512 && (J || i === null || j(i, i.return)), hs) {
							if (e.flags & 32) {
								t = e.stateNode;
								try {
									tc(t), wd = !0;
								} catch (t) {
									N(e, e.return, t);
								}
							}
							a & 4 && e.stateNode != null && (t = e.memoizedProps, gi(e, t, i === null ? t : i.memoizedProps)), a & 1024 && (Ad = !0);
						} else gs && e.alternate !== null && (e.alternate.stateNode = e.stateNode);
						break;
					case 6:
						if (Zi(t, e, n), $i(e), a & 4 && hs) {
							if (e.stateNode === null) throw Error(r(162));
							t = e.memoizedProps, a = i === null ? t : i.memoizedProps, n = e.stateNode;
							try {
								Js(n, a, t), wd = !0;
							} catch (t) {
								N(e, e.return, t);
							}
						}
						break;
					case 3:
						if (wd = !1, ml ? (wl(), o = Rd, Rd = gl(t.containerInfo), Zi(t, e, n), Rd = o) : Zi(t, e, n), $i(e), a & 4) {
							if (hs && _s && i !== null && i.memoizedState.isDehydrated) try {
								nl(t.containerInfo);
							} catch (t) {
								N(e, e.return, t);
							}
							if (gs) {
								a = t.containerInfo, t = t.pendingChildren;
								try {
									kc(a, t), wd = !0;
								} catch (t) {
									N(e, e.return, t);
								}
							}
						}
						Ad && (Ad = !1, ea(e)), wd = !1;
						break;
					case 4:
						i = kd, kd = Od, o = li(), ml ? (s = Rd, Rd = gl(e.stateNode.containerInfo), Zi(t, e, n), $i(e), Rd = s) : (Zi(t, e, n), $i(e)), wd && Pd && (Fd = !0), wd = o, kd = i, a & 4 && gs && Si(e.stateNode, e, e.stateNode.pendingChildren);
						break;
					case 12:
						Zi(t, e, n), $i(e);
						break;
					case 31:
						Zi(t, e, n), $i(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Xi(e, t)));
						break;
					case 13:
						Zi(t, e, n), $i(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (uf = z()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Xi(e, t)));
						break;
					case 22:
						o = e.memoizedState !== null, s = i !== null && i.memoizedState !== null;
						var c = Od, l = J, u = kd;
						Od = c || o, kd = u || o, J = l || s, Zi(t, e, n), J = l, kd = u, Od = c, $i(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || i === null || s || Od || J || (t = R ? 2 : 0, n = s || J, i = Od, s = J, Od = o || Od, J = n, ia(e, t), Od = i, J = s), hs && (o || !kd) && M(e, o)), a & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, Xi(e, a))));
						break;
					case 19:
						Zi(t, e, n), $i(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Xi(e, t)));
						break;
					case 30:
						a & 512 && (J || i === null || j(i, i.return)), a = li(), o = Pd, s = (n & 335544064) === n, c = e.memoizedProps, Pd = s && se(c.default, c.update) !== "none", Zi(t, e, n), $i(e), s && i !== null && wd && (e.flags |= 4), Pd = o, wd = a;
						break;
					case 21: break;
					case 7: a & 512 && (J || i === null || j(i, i.return)), i && i.stateNode !== null && Sc(e, i.stateNode);
					default: Zi(t, e, n), $i(e);
				}
			}
			function $i(e) {
				var t = e.flags;
				if (t & 2) {
					try {
						for (var n, i = e.return; i !== null;) {
							if (_i(i)) {
								n = i;
								break;
							}
							i = i.return;
						}
						i = null;
						for (var a = e.return; a !== null;) {
							if (mi(a)) {
								var o = a.stateNode;
								i === null ? i = [o] : i.push(o);
							}
							if (pi(a)) break;
							a = a.return;
						}
						var s = i;
						if (hs) {
							if (n == null) throw Error(r(160));
							switch (n.tag) {
								case 27: if (R) {
									var c = n.stateNode;
									bi(e, vi(e), c, s);
									break;
								}
								case 5:
									var l = n.stateNode;
									n.flags & 32 && (tc(l), n.flags &= -33), bi(e, vi(e), l, s);
									break;
								case 3:
								case 4:
									var u = n.stateNode.containerInfo;
									yi(e, vi(e), u, s);
									break;
								default: throw Error(r(161));
							}
						} else xi(e, s);
					} catch (t) {
						N(e, e.return, t);
					}
					e.flags &= -3;
				}
				t & 4096 && (e.flags &= -4097);
			}
			function ea(e) {
				if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
					var t = e;
					ea(t), t.tag === 5 && t.flags & 1024 && Fs(t.stateNode), e = e.sibling;
				}
			}
			function ta(e, t) {
				if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) na(t, e), t = t.sibling;
				else Ri(t, !1);
			}
			function na(e, t) {
				var n = e.alternate;
				if (n === null) Ai(e, !1);
				else switch (e.tag) {
					case 3:
						if (Id = Nd = !1, Ti(), ta(t, e), !Nd && !Fd) {
							if (e = Ed, e !== null) for (var r = 0; r < e.length; r += 3) cc(e[r], e[r + 1], e[r + 2]);
							lc(t.containerInfo), Id = !0;
						}
						Ed = null;
						break;
					case 5:
						ta(t, e);
						break;
					case 4:
						r = Nd, Nd = !1, ta(t, e), Nd && (Fd = !0), Nd = r;
						break;
					case 22:
						e.memoizedState === null && (n.memoizedState === null ? ta(t, e) : Ai(e, !1));
						break;
					case 30:
						r = Nd;
						var i = Ti();
						Nd = !1, ta(t, e), Nd && (e.flags |= 4);
						var a = e.memoizedProps, o = e.stateNode;
						t = ae(a, o), o = ae(n.memoizedProps, o);
						var s = se(a.default, a.update);
						s === "none" ? n = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Dd = 0, n = Li(e, n, t, o, s, a, !0), Dd !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && n ? (Ea(e, e.memoizedProps.onUpdate), Ed = i) : i !== null && (i.push.apply(i, Ed), Ed = i), Nd = e.flags & 32 ? !0 : r;
						break;
					default: ta(t, e);
				}
			}
			function ra(e, t) {
				if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) Vi(e, t.alternate, t), t = t.sibling;
			}
			function ia(e, t) {
				for (e = e.child; e !== null;) {
					var n = e, r = t;
					switch (n.tag) {
						case 0:
						case 11:
						case 14:
						case 15:
							ai(4, n, n.return), ia(n, r);
							break;
						case 1:
							j(n, n.return);
							var i = n.stateNode;
							typeof i.componentWillUnmount == "function" && si(n, n.return, i), ia(n, r);
							break;
						case 27: R && r & 2 && Al(n.stateNode, n.type, n.memoizedProps);
						case 5:
							j(n, n.return), n.tag !== 5 && n.tag !== 27 || fi(n), ia(n, r);
							break;
						case 6:
							fi(n);
							break;
						case 26:
							j(n, n.return), ml && (i = n.stateNode, n.memoizedState !== null || i === null || J || Sl(i)), ia(n, r);
							break;
						case 22:
							n.memoizedState === null && ia(n, r);
							break;
						case 30:
							j(n, n.return), ia(n, r);
							break;
						case 7: j(n, n.return);
						default: ia(n, r);
					}
					e = e.sibling;
				}
			}
			function aa(e, t, n) {
				for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
					var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
					switch (a.tag) {
						case 0:
						case 11:
						case 15:
							aa(i, a, n), ii(4, a);
							break;
						case 1:
							if (aa(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
								i.componentDidMount();
							} catch (e) {
								N(r, r.return, e);
							}
							if (r = a, i = r.updateQueue, i !== null) {
								var c = r.stateNode;
								try {
									var l = i.shared.hiddenCallbacks;
									if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Dt(l[i], c);
								} catch (e) {
									N(r, r.return, e);
								}
							}
							s && o & 64 && oi(a), ci(a, a.return);
							break;
						case 27: R && n & 2 && Ci(a);
						case 5:
							a.tag !== 5 && a.tag !== 27 || di(a), aa(i, a, n), s && r === null && o & 4 && hi(a), ci(a, a.return);
							break;
						case 6:
							di(a);
							break;
						case 26:
							ml && (c = a.stateNode, a.memoizedState !== null || c === null || Od || xl(gl(c.ownerDocument), a.type, c)), aa(i, a, n), s && r === null && o & 4 && hi(a), ci(a, a.return);
							break;
						case 12:
							aa(i, a, n);
							break;
						case 31:
							aa(i, a, n), s && o & 4 && qi(i, a);
							break;
						case 13:
							aa(i, a, n), s && o & 4 && Ji(i, a);
							break;
						case 22:
							a.memoizedState === null && aa(i, a, n), ci(a, a.return);
							break;
						case 30:
							aa(i, a, n), ci(a, a.return);
							break;
						case 7: ci(a, a.return);
						default: aa(i, a, n);
					}
					t = t.sibling;
				}
			}
			function oa(e, t) {
				var n = null;
				e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Le(n));
			}
			function sa(e, t) {
				e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Le(e));
			}
			function ca(e, t, n, r) {
				var i = (n & 335544064) === n;
				if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) la(e, t, n, r), t = t.sibling;
				else i && Ii(t);
			}
			function la(e, t, n, r) {
				var i = (n & 335544064) === n;
				i && t.alternate === null && t.return !== null && t.return.alternate !== null && Fi(t);
				var a = t.flags;
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						ca(e, t, n, r), a & 2048 && ii(9, t);
						break;
					case 1:
						ca(e, t, n, r);
						break;
					case 3:
						ca(e, t, n, r), i && hs && Id && uc(e.containerInfo), a & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Le(e)));
						break;
					case 12:
						if (a & 2048) {
							ca(e, t, n, r), e = t.stateNode;
							try {
								var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
								typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
							} catch (e) {
								N(t, t.return, e);
							}
						} else ca(e, t, n, r);
						break;
					case 31:
						ca(e, t, n, r);
						break;
					case 13:
						ca(e, t, n, r);
						break;
					case 23: break;
					case 22:
						o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Fi(t), o._visibility & 2 ? ca(e, t, n, r) : (o._visibility |= 2, ua(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Fi(s), o._visibility & 2 ? ca(e, t, n, r) : da(e, t)), a & 2048 && oa(s, t);
						break;
					case 24:
						ca(e, t, n, r), a & 2048 && sa(t.alternate, t);
						break;
					case 30:
						i && (i = t.alternate, i !== null && (Oi(i.child, !0), Oi(t.child, !0))), ca(e, t, n, r);
						break;
					default: ca(e, t, n, r);
				}
			}
			function ua(e, t, n, r, i) {
				for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
					var a = e, o = t, s = n, c = r, l = o.flags;
					switch (o.tag) {
						case 0:
						case 11:
						case 15:
							ua(a, o, s, c, i), ii(8, o);
							break;
						case 23: break;
						case 22:
							var u = o.stateNode;
							o.memoizedState === null ? (u._visibility |= 2, ua(a, o, s, c, i)) : u._visibility & 2 ? ua(a, o, s, c, i) : da(a, o), i && l & 2048 && oa(o.alternate, o);
							break;
						case 24:
							ua(a, o, s, c, i), i && l & 2048 && sa(o.alternate, o);
							break;
						default: ua(a, o, s, c, i);
					}
					t = t.sibling;
				}
			}
			function da(e, t) {
				if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
					var n = e, r = t, i = r.flags;
					switch (r.tag) {
						case 22:
							da(n, r), i & 2048 && oa(r.alternate, r);
							break;
						case 24:
							da(n, r), i & 2048 && sa(r.alternate, r);
							break;
						default: da(n, r);
					}
					t = t.sibling;
				}
			}
			function fa(e, t, n) {
				if (e.subtreeFlags & zd) for (e = e.child; e !== null;) pa(e, t, n), e = e.sibling;
			}
			function pa(e, t, n) {
				switch (e.tag) {
					case 26:
						if (fa(e, t, n), e.flags & zd) {
							if (e.memoizedState !== null) Dl(n, Rd, e.memoizedState, e.memoizedProps);
							else {
								var r = e.stateNode, i = e.type;
								e = e.memoizedProps, ((t & 335544128) === t || Ds(i, e)) && As(n, r, i, e);
							}
						}
						break;
					case 5:
						fa(e, t, n), e.flags & zd && (r = e.stateNode, i = e.type, e = e.memoizedProps, ((t & 335544128) === t || Ds(i, e)) && As(n, r, i, e));
						break;
					case 3:
					case 4:
						ml ? (r = Rd, Rd = gl(e.stateNode.containerInfo), fa(e, t, n), Rd = r) : fa(e, t, n);
						break;
					case 22:
						e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = zd, zd = 16777216, fa(e, t, n), zd = r) : fa(e, t, n));
						break;
					case 30:
						(e.flags & zd) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto" && (i = e.stateNode, i.paired = null, Td === null && (Td = /* @__PURE__ */ new Map()), Td.set(r, i))), fa(e, t, n);
						break;
					default: fa(e, t, n);
				}
			}
			function ma(e) {
				var t = e.alternate;
				if (t !== null && (e = t.child, e !== null)) {
					t.child = null;
					do
						t = e.sibling, e.sibling = null, e = t;
					while (e !== null);
				}
			}
			function ha(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						Md = r, va(r, e);
					}
					ma(e);
				}
				if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) ga(e), e = e.sibling;
			}
			function ga(e) {
				switch (e.tag) {
					case 0:
					case 11:
					case 15:
						ha(e), e.flags & 2048 && ai(9, e, e.return);
						break;
					case 3:
						ha(e);
						break;
					case 12:
						ha(e);
						break;
					case 22:
						var t = e.stateNode;
						e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, _a(e)) : ha(e);
						break;
					default: ha(e);
				}
			}
			function _a(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						Md = r, va(r, e);
					}
					ma(e);
				}
				for (e = e.child; e !== null;) {
					switch (t = e, t.tag) {
						case 0:
						case 11:
						case 15:
							ai(8, t, t.return), _a(t);
							break;
						case 22:
							n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, _a(t));
							break;
						default: _a(t);
					}
					e = e.sibling;
				}
			}
			function va(e, t) {
				for (; Md !== null;) {
					var n = Md;
					switch (n.tag) {
						case 0:
						case 11:
						case 15:
							ai(8, n, t);
							break;
						case 23:
						case 22:
							if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
								var r = n.memoizedState.cachePool.pool;
								r != null && r.refCount++;
							}
							break;
						case 24: Le(n.memoizedState.cache);
					}
					if (r = n.child, r !== null) r.return = n, Md = r;
					else e: for (n = e; Md !== null;) {
						r = Md;
						var i = r.sibling, a = r.return;
						if (Wi(r), r === n) {
							Md = null;
							break e;
						}
						if (i !== null) {
							i.return = a, Md = i;
							break e;
						}
						Md = a;
					}
				}
			}
			function ya(e) {
				var t = vs(e);
				if (t != null) {
					if (typeof t.memoizedProps["data-testname"] != "string") throw Error(r(364));
					return t;
				}
				if (e = zs(e), e === null) throw Error(r(362));
				return e.stateNode.current;
			}
			function ba(e, t) {
				var n = e.tag;
				switch (t.$$typeof) {
					case Vd:
						if (e.type === t.value) return !0;
						break;
					case Hd:
						e: {
							for (t = t.value, e = [e, 0], n = 0; n < e.length;) {
								var i = e[n++], a = i.tag, o = e[n++], s = t[o];
								if (a !== 5 && a !== 26 && a !== 27 || !Hs(i)) {
									for (; s != null && ba(i, s);) o++, s = t[o];
									if (o === t.length) {
										t = !0;
										break e;
									}
									for (i = i.child; i !== null;) e.push(i, o), i = i.sibling;
								}
							}
							t = !1;
						}
						return t;
					case Ud:
						if ((n === 5 || n === 26 || n === 27) && Us(e.stateNode, t.value)) return !0;
						break;
					case Gd:
						if ((n === 5 || n === 6 || n === 26 || n === 27) && (e = Vs(e), e !== null && 0 <= e.indexOf(t.value))) return !0;
						break;
					case Wd:
						if ((n === 5 || n === 26 || n === 27) && (e = e.memoizedProps["data-testname"], typeof e == "string" && e.toLowerCase() === t.value.toLowerCase())) return !0;
						break;
					default: throw Error(r(365));
				}
				return !1;
			}
			function xa(e) {
				switch (e.$$typeof) {
					case Vd: return "<" + (u(e.value) || "Unknown") + ">";
					case Hd: return ":has(" + (xa(e) || "") + ")";
					case Ud: return "[role=\"" + e.value + "\"]";
					case Gd: return "\"" + e.value + "\"";
					case Wd: return "[data-testname=\"" + e.value + "\"]";
					default: throw Error(r(365));
				}
			}
			function Sa(e, t) {
				var n = [];
				e = [e, 0];
				for (var r = 0; r < e.length;) {
					var i = e[r++], a = i.tag, o = e[r++], s = t[o];
					if (a !== 5 && a !== 26 && a !== 27 || !Hs(i)) {
						for (; s != null && ba(i, s);) o++, s = t[o];
						if (o === t.length) n.push(i);
						else for (i = i.child; i !== null;) e.push(i, o), i = i.sibling;
					}
				}
				return n;
			}
			function Ca(e, t) {
				if (!Rs) throw Error(r(363));
				e = ya(e), e = Sa(e, t), t = [], e = Array.from(e);
				for (var n = 0; n < e.length;) {
					var i = e[n++], a = i.tag;
					if (a === 5 || a === 26 || a === 27) Hs(i) || t.push(i.stateNode);
					else for (i = i.child; i !== null;) e.push(i), i = i.sibling;
				}
				return t;
			}
			function wa() {
				return X & 2 && Q !== 0 ? Q & -Q : L.T === null ? Ss() : Xe();
			}
			function Ta() {
				if (af === 0) {
					if (!(Q & 536870912) || U) {
						var e = Bl;
						Bl <<= 1, !(Bl & 3932160) && (Bl = 262144), af = e;
					} else af = 536870912;
				}
				return e = id.current, e !== null && (e.flags |= 32), af;
			}
			function Ea(e, t) {
				if (t != null) {
					var n = e.stateNode, r = n.ref;
					r === null && (r = n.ref = yc(ae(e.memoizedProps, n))), Cf === null && (Cf = []), Cf.push(t.bind(null, r));
				}
			}
			function Da(e, t, n) {
				(e === Jd && ($ === 2 || $ === 9) || e.cancelPendingCommit !== null) && (Pa(e, 0), ja(e, Q, af, !1)), S(e, n), X & 2 && e === Jd || (e === Jd && (!(X & 2) && (nf |= n), ef === 4 && ja(e, Q, af, !1)), Ve(e));
			}
			function Oa(e, t, n) {
				if (X & 6) throw Error(r(327));
				var i = !n && !(t & 127) && (t & e.expiredLanes) === 0 || _(e, t), a = i ? Ha(e, t) : Ba(e, t, !0), o = i;
				do {
					if (a === 0) {
						Zd && !i && ja(e, t, 0, !1);
						break;
					}
					if (n = e.current.alternate, o && !Aa(n)) a = Ba(e, t, !1), o = !1;
					else {
						if (a === 2) {
							if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
							else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
							if (s !== 0) {
								t = s;
								e: {
									var c = e;
									a = sf;
									var l = _s && c.current.memoizedState.isDehydrated;
									if (l && (Pa(c, s).flags |= 256), s = Ba(c, s, !1), s !== 2 && s !== 6) {
										if (Qd && !l) {
											c.errorRecoveryDisabledLanes |= o, nf |= o, a = 4;
											break e;
										}
										o = cf, cf = a, o !== null && (cf === null ? cf = o : cf.push.apply(cf, o));
									}
									a = s;
								}
								if (o = !1, a !== 2) continue;
							}
						}
						if (a === 1) {
							Pa(e, 0), ja(e, t, 0, !0);
							break;
						}
						e: {
							switch (i = e, o = a, o) {
								case 0:
								case 1: throw Error(r(345));
								case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
								case 6:
									ja(i, t, af, !Xd);
									break e;
								case 2:
									cf = null;
									break;
								case 3:
								case 5: break;
								default: throw Error(r(329));
							}
							if ((t & 62914560) === t && (a = uf + 300 - z(), 10 < a)) {
								if (ja(i, t, af, !Xd), g(i, 0, !0) !== 0) break e;
								vf = t, i.timeoutHandle = ds(ka.bind(null, i, n, cf, pf, lf, t, af, nf, of, Xd, o, "Throttled", -0, 0), a);
								break e;
							}
							ka(i, n, cf, pf, lf, t, af, nf, of, Xd, o, null, -0, 0);
						}
						break;
					}
				} while (1);
				Ve(e);
			}
			function ka(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				e.timeoutHandle = ps;
				var m = t.subtreeFlags, h = (a & 335544064) === a;
				d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = ks(), Td = null, pa(t, a, d), h && js(d, e.containerInfo), m = (a & 62914560) === a ? uf - z() : (a & 4194048) === a ? df - z() : 0, m = Ms(d, m), m !== null) ? (vf = a, e.cancelPendingCommit = m(Ya.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), ja(e, a, o, !l)) : Ya(e, t, a, n, r, i, o, s, c, l, u, d);
			}
			function Aa(e) {
				for (var t = e;;) {
					var n = t.tag;
					if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
						var i = n[r], a = i.getSnapshot;
						i = i.value;
						try {
							if (!H(a(), i)) return !1;
						} catch {
							return !1;
						}
					}
					if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
					else {
						if (t === e) break;
						for (; t.sibling === null;) {
							if (t.return === null || t.return === e) return !0;
							t = t.return;
						}
						t.sibling.return = t.return, t = t.sibling;
					}
				}
				return !0;
			}
			function ja(e, t, n, r) {
				t = v(e, t), t &= ~rf, t &= ~nf, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
				for (var i = t; 0 < i;) {
					var a = 31 - Il(i), o = 1 << a;
					r[a] = -1, i &= ~o;
				}
				n !== 0 && w(e, n, t);
			}
			function Ma() {
				return X & 6 ? !0 : (He(0, !1), !1);
			}
			function Na() {
				if (Z !== null) {
					if ($ === 0) var e = Z.return;
					else e = Z, Tu = wu = null, qt(e), Ju = null, Yu = 0, e = Z;
					for (; e !== null;) ri(e.alternate, e), e = e.return;
					Z = null;
				}
			}
			function Pa(e, t) {
				var n = e.timeoutHandle;
				return n !== ps && (e.timeoutHandle = ps, fs(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), vf = 0, Na(), Jd = e, Z = n = ho(e.current, null), Q = t, $ = 0, Yd = null, Xd = !1, Zd = _(e, t), Qd = !1, of = af = rf = nf = tf = ef = 0, cf = sf = null, lf = !1, $d = v(e, t), pt(), n;
			}
			function Fa(e, t) {
				G = null, L.H = gd, t === Uu || t === Gu ? (t = st(), $ = 3) : t === Wu ? (t = st(), $ = 4) : $ = t === xd ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Yd = t, Z === null && (ef = 1, ar(e, ue(t, e.current)));
			}
			function Ia() {
				var e = id.current;
				return e === null ? !0 : (Q & 4194048) === Q ? ad === null : (Q & 62914560) === Q || Q & 536870912 ? e === ad : !1;
			}
			function La() {
				var e = L.H;
				return L.H = gd, e === null ? gd : e;
			}
			function Ra() {
				var e = L.A;
				return L.A = Bd, e;
			}
			function za() {
				ef = 4, Xd || (Q & 4194048) !== Q && id.current !== null || (Zd = !0), !(tf & 134217727) && !(nf & 134217727) || Jd === null || ja(Jd, Q, af, !1);
			}
			function Ba(e, t, n) {
				var r = X;
				X |= 2;
				var i = La(), a = Ra();
				(Jd !== e || Q !== t) && (pf = null, Pa(e, t)), t = !1;
				var o = ef;
				e: do
					try {
						if ($ !== 0 && Z !== null) {
							var s = Z, c = Yd;
							switch ($) {
								case 8:
									Na(), o = 6;
									break e;
								case 3:
								case 2:
								case 9:
								case 6:
									id.current === null && (t = !0);
									var l = $;
									if ($ = 0, Yd = null, Ka(e, s, c, l), n && Zd) {
										o = 0;
										break e;
									}
									break;
								default: l = $, $ = 0, Yd = null, Ka(e, s, c, l);
							}
						}
						Va(), o = ef;
						break;
					} catch (t) {
						Fa(e, t);
					}
				while (1);
				return t && e.shellSuspendCounter++, Tu = wu = null, X = r, L.H = i, L.A = a, Z === null && (Jd = null, Q = 0, pt()), o;
			}
			function Va() {
				for (; Z !== null;) Wa(Z);
			}
			function Ha(e, t) {
				var n = X;
				X |= 2;
				var i = La(), a = Ra();
				Jd !== e || Q !== t ? (pf = null, ff = z() + 500, Pa(e, t)) : Zd = _(e, t);
				e: do
					try {
						if ($ !== 0 && Z !== null) {
							t = Z;
							var o = Yd;
							n: switch ($) {
								case 1:
									$ = 0, Yd = null, Ka(e, t, o, 1);
									break;
								case 2:
								case 9:
									if (it(o)) {
										$ = 0, Yd = null, Ga(t);
										break;
									}
									t = function() {
										$ !== 2 && $ !== 9 || Jd !== e || ($ = 7), Ve(e);
									}, o.then(t, t);
									break e;
								case 3:
									$ = 7;
									break e;
								case 4:
									$ = 5;
									break e;
								case 7:
									it(o) ? ($ = 0, Yd = null, Ga(t)) : ($ = 0, Yd = null, Ka(e, t, o, 7));
									break;
								case 5:
									var s = null;
									switch (Z.tag) {
										case 26: s = Z.memoizedState;
										case 5:
										case 27:
											var c = Z, l = c.type, u = c.pendingProps;
											if (s ? El(s) : Os(c.stateNode, l, u)) {
												$ = 0, Yd = null;
												var d = c.sibling;
												if (d !== null) Z = d;
												else {
													var f = c.return;
													f === null ? Z = null : (Z = f, qa(f));
												}
												break n;
											}
									}
									$ = 0, Yd = null, Ka(e, t, o, 5);
									break;
								case 6:
									$ = 0, Yd = null, Ka(e, t, o, 6);
									break;
								case 8:
									Na(), ef = 6;
									break e;
								default: throw Error(r(462));
							}
						}
						Ua();
						break;
					} catch (t) {
						Fa(e, t);
					}
				while (1);
				return Tu = wu = null, L.H = i, L.A = a, X = n, Z === null ? (Jd = null, Q = 0, pt(), ef) : 0;
			}
			function Ua() {
				for (; Z !== null && !Wl();) Wa(Z);
			}
			function Wa(e) {
				var t = Hr(e.alternate, e, $d);
				e.memoizedProps = e.pendingProps, t === null ? qa(e) : Z = t;
			}
			function Ga(e) {
				var t = e, n = t.alternate;
				switch (t.tag) {
					case 15:
					case 0:
						t = Cr(n, t, t.pendingProps, t.type, void 0, Q);
						break;
					case 11:
						t = Cr(n, t, t.pendingProps, t.type.render, t.ref, Q);
						break;
					case 5:
						qt(t);
						var r = t;
						_s && r === vu && (U ? (Se(r), r.tag === 5 && r.stateNode != null && (yu = r.stateNode)) : (Se(r), U = !0));
					default: ri(n, t), t = Z = go(t, $d), t = Hr(n, t, $d);
				}
				e.memoizedProps = e.pendingProps, t === null ? qa(e) : Z = t;
			}
			function Ka(e, t, n, r) {
				Tu = wu = null, qt(t), Ju = null, Yu = 0;
				var i = t.return;
				try {
					if (ur(e, i, t, n, Q)) {
						ef = 1, ar(e, ue(n, e.current)), Z = null;
						return;
					}
				} catch (t) {
					if (i !== null) throw Z = i, t;
					ef = 1, ar(e, ue(n, e.current)), Z = null;
					return;
				}
				t.flags & 32768 ? (U || r === 1 ? e = !0 : Zd || Q & 536870912 ? e = !1 : (Xd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = id.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Ja(t, e)) : qa(t);
			}
			function qa(e) {
				var t = e;
				do {
					if (t.flags & 32768) {
						Ja(t, Xd);
						return;
					}
					e = t.return;
					var n = ti(t.alternate, t, $d);
					if (n !== null) {
						Z = n;
						return;
					}
					if (t = t.sibling, t !== null) {
						Z = t;
						return;
					}
					Z = t = e;
				} while (t !== null);
				ef === 0 && (ef = 5);
			}
			function Ja(e, t) {
				do {
					var n = ni(e.alternate, e);
					if (n !== null) {
						n.flags &= 32767, Z = n;
						return;
					}
					if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
						Z = e;
						return;
					}
					Z = e = n;
				} while (e !== null);
				ef = 6, Z = null;
			}
			function Ya(e, t, n, i, a, o, s, c, l, u, d, f) {
				e.cancelPendingCommit = null;
				do
					ro();
				while (hf !== 0);
				if (X & 6) throw Error(r(327));
				if (t !== null) {
					if (t === e.current) throw Error(r(177));
					e === Jd && (Z = Jd = null, Q = 0), _f = t, gf = e, vf = n, bf = a, xf = i, Xa(e, t, n, s, c, l, f);
				}
			}
			function Xa(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (yf = s, s |= $u, C(e, n, s, r, i, a), Cf = null, (n & 335544064) === n ? (wf = ze(e), r = 10262) : (wf = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, fo(V, function() {
					return io(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), q = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = L.T, L.T = null, i = xs(), bs(2), a = X, X |= 4;
					try {
						zi(e, t, n);
					} finally {
						X = a, bs(i), L.T = r;
					}
				}
				hf = 1, q ? Sf = gc(o, e.containerInfo, wf, $a, eo, Qa, to, io, Za, null, null) : ($a(), eo(), to());
			}
			function Za(e) {
				if (hf !== 0) {
					var t = gf.onRecoverableError;
					t(e, { componentStack: null });
				}
			}
			function Qa() {
				hf === 3 && (hf = 0, na(_f, gf), hf = 4);
			}
			function $a() {
				if (hf === 1) {
					hf = 0;
					var e = gf, t = _f, n = vf, r = !!(t.flags & 13878);
					if (t.subtreeFlags & 13878 || r) {
						r = L.T, L.T = null;
						var i = xs();
						bs(2);
						var a = X;
						X |= 4;
						try {
							Pd = Fd = !1, Qi(t, e, n), as(e.containerInfo);
						} finally {
							X = a, bs(i), L.T = r;
						}
					}
					e.current = t, hf = 2;
				}
			}
			function eo() {
				if (hf === 2) {
					hf = 0;
					var e = gf, t = _f, n = !!(t.flags & 8772);
					if (t.subtreeFlags & 8772 || n) {
						n = L.T, L.T = null;
						var r = xs();
						bs(2);
						var i = X;
						X |= 4;
						try {
							Vi(e, t.alternate, t);
						} finally {
							X = i, bs(r), L.T = n;
						}
					}
					hf = 3;
				}
			}
			function to() {
				if (hf === 4 || hf === 3) {
					hf = 0;
					var e = Sf;
					Sf = null, Gl();
					var t = gf, n = _f, r = vf, i = xf, a = (r & 335544064) === r ? 10262 : 10256;
					if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? hf = 5 : (hf = 0, _f = gf = null, no(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (mf = null), re(r), n = n.stateNode, Zl && typeof Zl.onCommitFiberRoot == "function") try {
						Zl.onCommitFiberRoot(Xl, n, void 0, (n.current.flags & 128) == 128);
					} catch {}
					if (i !== null) {
						n = L.T, a = xs(), bs(2), L.T = null;
						try {
							for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
								var c = i[s];
								o(c.value, { componentStack: c.stack });
							}
						} finally {
							L.T = n, bs(a);
						}
					}
					if (i = Cf, o = wf, wf = null, i !== null && (Cf = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && vc(e, n);
					vf & 3 && ro(), Ve(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ef ? Tf++ : (Tf = 0, Ef = t) : (Tf = 0, Ef = null), _s && ol(), He(0, !1);
				}
			}
			function no(e, t) {
				(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Le(t)));
			}
			function ro() {
				return Sf !== null && (_c(Sf), Sf = null), $a(), eo(), to(), io();
			}
			function io() {
				if (hf !== 5) return !1;
				var e = gf, t = yf;
				yf = 0;
				var n = re(vf), i = 32 > n ? 32 : n;
				n = L.T;
				var a = xs();
				try {
					bs(i), L.T = null, i = bf, bf = null;
					var o = gf, s = vf;
					if (hf = 0, _f = gf = null, vf = 0, X & 6) throw Error(r(331));
					var c = X;
					if (X |= 4, ga(o.current), la(o, o.current, s, i), X = c, He(0, !1), Zl && typeof Zl.onPostCommitFiberRoot == "function") try {
						Zl.onPostCommitFiberRoot(Xl, o);
					} catch {}
					return !0;
				} finally {
					bs(a), L.T = n, no(e, t);
				}
			}
			function ao(e, t, n) {
				t = ue(n, t), t = sr(e.stateNode, t, 2), e = St(e, t, 2), e !== null && (S(e, 2), Ve(e));
			}
			function N(e, t, n) {
				if (e.tag === 3) ao(e, e, n);
				else for (; t !== null;) {
					if (t.tag === 3) {
						ao(t, e, n);
						break;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (mf === null || !mf.has(r))) {
							e = ue(n, e), n = cr(2), r = St(t, n, 2), r !== null && (lr(n, r, t, e), S(r, 2), Ve(r));
							break;
						}
					}
					t = t.return;
				}
			}
			function oo(e, t, n) {
				var r = e.pingCache;
				if (r === null) {
					r = e.pingCache = new qd();
					var i = /* @__PURE__ */ new Set();
					r.set(t, i);
				} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
				i.has(n) || (Qd = !0, i.add(n), e = so.bind(null, e, t, n), t.then(e, e));
			}
			function so(e, t, n) {
				var r = e.pingCache;
				r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Jd === e && (Q & n) === n && ((ef === 4 || ef === 3 && (Q & 62914560) === Q && 300 > z() - uf) && !(X & 2) ? Pa(e, 0) : rf |= n, of === Q && (of = 0)), Ve(e);
			}
			function co(e, t) {
				t === 0 && (t = b()), e = gt(e, t), e !== null && (S(e, t), Ve(e));
			}
			function lo(e) {
				var t = e.memoizedState, n = 0;
				t !== null && (n = t.retryLane), co(e, n);
			}
			function uo(e, t) {
				var n = 0;
				switch (e.tag) {
					case 31:
					case 13:
						var i = e.stateNode, a = e.memoizedState;
						a !== null && (n = a.retryLane);
						break;
					case 19:
						i = e.stateNode;
						break;
					case 22:
						i = e.stateNode._retryCache;
						break;
					default: throw Error(r(314));
				}
				i !== null && i.delete(t), co(e, n);
			}
			function fo(e, t) {
				return Hl(e, t);
			}
			function po(e, t, n, r) {
				this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
			}
			function mo(e) {
				return e = e.prototype, !(!e || !e.isReactComponent);
			}
			function ho(e, n) {
				var r = e.alternate;
				return r === null ? (r = t(e.tag, n, e.key, e.mode), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = n, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 1206910976, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, n = e.dependencies, r.dependencies = n === null ? null : {
					lanes: n.lanes,
					firstContext: n.firstContext
				}, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r.refCleanup = e.refCleanup, r;
			}
			function go(e, t) {
				e.flags &= 1206910978;
				var n = e.alternate;
				return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
					lanes: t.lanes,
					firstContext: t.firstContext
				}), e;
			}
			function _o(e, n, i, a, o, s) {
				var c = 0;
				if (a = e, typeof a == "function") mo(a) && (c = 1);
				else if (typeof a == "string") c = ml && R ? hl(e, i, mu.current) ? 26 : jl(e) ? 27 : 5 : ml ? hl(e, i, mu.current) ? 26 : 5 : R && jl(e) ? 27 : 5;
				else e: switch (a) {
					case Uo: return e = t(31, i, n, o), e.elementType = Uo, e.lanes = s, e;
					case No: return vo(i.children, o, s, n);
					case Po:
						c = 8, o |= 24;
						break;
					case Fo: return e = t(12, i, n, o | 2), e.elementType = Fo, e.lanes = s, e;
					case zo: return e = t(13, i, n, o), e.elementType = zo, e.lanes = s, e;
					case Bo: return e = t(19, i, n, o), e.elementType = Bo, e.lanes = s, e;
					case Wo:
					case Ko: return e = o | 32, e = t(30, i, n, e), e.elementType = Ko, e.lanes = s, e.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}, e;
					default:
						if (typeof a == "object" && a) switch (a.$$typeof) {
							case Lo:
								c = 10;
								break e;
							case Io:
								c = 9;
								break e;
							case Ro:
								c = 11;
								break e;
							case Vo:
								c = 14;
								break e;
							case Ho:
								c = 16, a = null;
								break e;
						}
						c = 29, i = Error(r(130, e === null ? "null" : typeof e, "")), a = null;
				}
				return n = t(c, i, n, o), n.elementType = e, n.type = a, n.lanes = s, n;
			}
			function vo(e, n, r, i) {
				return e = t(7, e, i, n), e.lanes = r, e;
			}
			function yo(e, n, r) {
				return e = t(6, e, null, n), e.lanes = r, e;
			}
			function P(e) {
				var n = t(18, null, null, 0);
				return n.stateNode = e, n;
			}
			function F(e, n, r) {
				return n = t(4, e.children === null ? [] : e.children, e.key, n), n.lanes = r, n.stateNode = {
					containerInfo: e.containerInfo,
					pendingChildren: null,
					implementation: e.implementation
				}, n;
			}
			function bo(e, t, n, r, i, a, o, s, c) {
				this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = ps, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = x(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = x(0), this.hiddenUpdates = x(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
			}
			function xo(e, n, r, i, a, o, s, c, l, u, d, f) {
				return e = new bo(e, n, r, s, l, u, d, f, c), n = 1, o === !0 && (n |= 24), o = t(3, null, null, n), e.current = o, o.stateNode = e, n = Ie(), n.refCount++, e.pooledCache = n, n.refCount++, o.memoizedState = {
					element: i,
					isDehydrated: r,
					cache: n
				}, yt(o), e;
			}
			function So(e) {
				return e ? (e = Fl, e) : Fl;
			}
			function Co(e) {
				var t = e._reactInternals;
				if (t === void 0) throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
				return e = o(t), e = e === null ? null : s(e), e === null ? null : ts(e.stateNode);
			}
			function wo(e, t, n, r, i, a) {
				i = So(i), r.context === null ? r.context = i : r.pendingContext = i, r = xt(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = St(e, r, t), n !== null && (Da(n, e, t), Ct(n, e, t));
			}
			function To(e, t) {
				if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
					var n = e.retryLane;
					e.retryLane = n !== 0 && n < t ? n : t;
				}
			}
			function Eo(e, t) {
				To(e, t), (e = e.alternate) && To(e, t);
			}
			var I = {}, Do = O.default, Oo = Ge.default, ko = Object.assign, Ao = Symbol.for("react.element"), jo = Symbol.for("react.transitional.element"), Mo = Symbol.for("react.portal"), No = Symbol.for("react.fragment"), Po = Symbol.for("react.strict_mode"), Fo = Symbol.for("react.profiler"), Io = Symbol.for("react.consumer"), Lo = Symbol.for("react.context"), Ro = Symbol.for("react.forward_ref"), zo = Symbol.for("react.suspense"), Bo = Symbol.for("react.suspense_list"), Vo = Symbol.for("react.memo"), Ho = Symbol.for("react.lazy"), Uo = Symbol.for("react.activity"), Wo = Symbol.for("react.legacy_hidden"), Go = Symbol.for("react.memo_cache_sentinel"), Ko = Symbol.for("react.view_transition"), qo = Symbol.for("react.recoverable"), Jo = Symbol.iterator, Yo = Symbol.for("react.optimistic_key"), Xo = Symbol.for("react.client.reference"), Zo = Array.isArray, L = Do.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Qo = e.rendererVersion, $o = e.rendererPackageName, es = e.extraDevToolsConfig, ts = e.getPublicInstance, ns = e.getRootHostContext, rs = e.getChildHostContext, is = e.prepareForCommit, as = e.resetAfterCommit, os = e.createInstance;
			e.cloneMutableInstance;
			var ss = e.appendInitialChild, cs = e.finalizeInitialChildren, ls = e.shouldSetTextContent, us = e.createTextInstance;
			e.cloneMutableTextInstance;
			var ds = e.scheduleTimeout, fs = e.cancelTimeout, ps = e.noTimeout, ms = e.isPrimaryRenderer;
			e.warnsIfNotActing;
			var hs = e.supportsMutation, gs = e.supportsPersistence, _s = e.supportsHydration, vs = e.getInstanceFromNode;
			e.beforeActiveInstanceBlur;
			var ys = e.preparePortalMount;
			e.prepareScopeUpdate, e.getInstanceFromScope;
			var bs = e.setCurrentUpdatePriority, xs = e.getCurrentUpdatePriority, Ss = e.resolveUpdatePriority;
			e.trackSchedulerEvent, e.resolveEventType, e.resolveEventTimeStamp;
			var Cs = e.shouldAttemptEagerTransition, ws = e.detachDeletedInstance;
			e.requestPostPaintCallback;
			var Ts = e.maySuspendCommit, Es = e.maySuspendCommitOnUpdate, Ds = e.maySuspendCommitInSyncRender, Os = e.preloadInstance, ks = e.startSuspendingCommit, As = e.suspendInstance, js = e.suspendOnActiveViewTransition, Ms = e.waitForCommitToBeReady;
			e.getSuspendedCommitReason;
			var Ns = e.NotPendingTransition, Ps = e.HostTransitionContext, Fs = e.resetFormInstance;
			e.bindToConsole;
			var Is = e.supportsMicrotasks, Ls = e.scheduleMicrotask, Rs = e.supportsTestSelectors, zs = e.findFiberRoot, Bs = e.getBoundingRect, Vs = e.getTextContent, Hs = e.isHiddenSubtree, Us = e.matchAccessibilityRole, Ws = e.setFocusIfFocusable, Gs = e.setupIntersectionObserver, Ks = e.appendChild, qs = e.appendChildToContainer, Js = e.commitTextUpdate, Ys = e.commitMount, Xs = e.commitUpdate, Zs = e.insertBefore, Qs = e.insertInContainerBefore, $s = e.removeChild, ec = e.removeChildFromContainer, tc = e.resetTextContent, nc = e.hideInstance, rc = e.hideTextInstance, ic = e.unhideInstance, ac = e.unhideTextInstance, oc = e.applyViewTransitionName, sc = e.restoreViewTransitionName, cc = e.cancelViewTransitionName, lc = e.cancelRootViewTransitionName, uc = e.restoreRootViewTransitionName;
			e.cloneRootViewTransitionContainer, e.removeRootViewTransitionClone;
			var dc = e.measureInstance, fc = e.measureClonedInstance, pc = e.wasInstanceInViewport, mc = e.hasInstanceChanged, hc = e.hasInstanceAffectedParent, gc = e.startViewTransition;
			e.startGestureTransition;
			var _c = e.stopViewTransition, vc = e.addViewTransitionFinishedListener;
			e.getCurrentGestureOffset;
			var yc = e.createViewTransitionInstance, bc = e.clearContainer, xc = e.createFragmentInstance, Sc = e.updateFragmentInstanceFiber, Cc = e.commitNewChildToFragmentInstance, wc = e.deleteChildFromFragmentInstance, Tc = e.cloneInstance, Ec = e.createContainerChildSet, Dc = e.appendChildToContainerChildSet, Oc = e.finalizeContainerChildren, kc = e.replaceContainerChildren, Ac = e.cloneHiddenInstance, jc = e.cloneHiddenTextInstance, Mc = e.isSuspenseInstancePending, Nc = e.isSuspenseInstanceFallback, Pc = e.getSuspenseInstanceFallbackErrorDetails, Fc = e.registerSuspenseInstanceRetry, Ic = e.canHydrateFormStateMarker, Lc = e.isFormStateMarkerMatching, Rc = e.getNextHydratableSibling, zc = e.getNextHydratableSiblingAfterSingleton, Bc = e.getFirstHydratableChild, Vc = e.getFirstHydratableChildWithinContainer, Hc = e.getFirstHydratableChildWithinActivityInstance, Uc = e.getFirstHydratableChildWithinSuspenseInstance, Wc = e.getFirstHydratableChildWithinSingleton, Gc = e.canHydrateInstance, Kc = e.canHydrateTextInstance, qc = e.canHydrateActivityInstance, Jc = e.canHydrateSuspenseInstance, Yc = e.hydrateInstance, Xc = e.hydrateTextInstance, Zc = e.hydrateActivityInstance, Qc = e.hydrateSuspenseInstance, $c = e.getNextHydratableInstanceAfterActivityInstance, el = e.getNextHydratableInstanceAfterSuspenseInstance, tl = e.commitHydratedInstance, nl = e.commitHydratedContainer, rl = e.commitHydratedActivityInstance, il = e.commitHydratedSuspenseInstance, al = e.finalizeHydratedChildren, ol = e.flushHydrationEvents;
			e.clearActivityBoundary;
			var sl = e.clearSuspenseBoundary;
			e.clearActivityBoundaryFromContainer;
			var cl = e.clearSuspenseBoundaryFromContainer, ll = e.hideDehydratedBoundary, ul = e.unhideDehydratedBoundary, dl = e.shouldDeleteUnhydratedTailInstances;
			e.diffHydratedPropsForDevWarnings, e.diffHydratedTextForDevWarnings, e.describeHydratableInstanceForDevWarnings;
			var fl = e.validateHydratableInstance, pl = e.validateHydratableTextInstance, ml = e.supportsResources, hl = e.isHostHoistableType, gl = e.getHoistableRoot, _l = e.getResource, vl = e.acquireResource, yl = e.releaseResource, bl = e.hydrateHoistable, xl = e.mountHoistable, Sl = e.unmountHoistable, Cl = e.createHoistableInstance, wl = e.prepareToCommitHoistables, Tl = e.mayResourceSuspendCommit, El = e.preloadResource, Dl = e.suspendResource, R = e.supportsSingletons, Ol = e.resolveSingletonInstance, kl = e.acquireSingletonInstance, Al = e.releaseSingletonInstance, jl = e.isHostSingletonType, Ml = e.isSingletonScope, Nl = [], Pl = -1, Fl = {}, Il = Math.clz32 ? Math.clz32 : m, Ll = Math.log, Rl = Math.LN2, zl = 256, Bl = 262144, Vl = 4194304, Hl = Oo.unstable_scheduleCallback, Ul = Oo.unstable_cancelCallback, Wl = Oo.unstable_shouldYield, Gl = Oo.unstable_requestPaint, z = Oo.unstable_now, Kl = Oo.unstable_ImmediatePriority, B = Oo.unstable_UserBlockingPriority, V = Oo.unstable_NormalPriority, ql = Oo.unstable_IdlePriority, Jl = Oo.log, Yl = Oo.unstable_setDisableYieldValue, Xl = null, Zl = null, Ql = 0, H = typeof Object.is == "function" ? Object.is : T, $l = typeof reportError == "function" ? reportError : function(e) {
				if (typeof window == "object" && typeof window.ErrorEvent == "function") {
					var t = new window.ErrorEvent("error", {
						bubbles: !0,
						cancelable: !0,
						message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
						error: e
					});
					if (!window.dispatchEvent(t)) return;
				} else if (typeof process == "object" && typeof process.emit == "function") {
					process.emit("uncaughtException", e);
					return;
				}
				console.error(e);
			}, eu = Object.prototype.hasOwnProperty, tu, nu, ru = !1, iu = /* @__PURE__ */ new WeakMap(), au = [], ou = 0, su = null, cu = 0, lu = [], uu = 0, du = null, fu = 1, pu = "", mu = d(null), hu = d(null), gu = d(null), _u = d(null), vu = null, yu = null, U = !1, bu = null, xu = !1, Su = Error(r(519)), Cu = d(null), wu = null, Tu = null, Eu = typeof AbortController < "u" ? AbortController : function() {
				var e = [], t = this.signal = {
					aborted: !1,
					addEventListener: function(t, n) {
						e.push(n);
					}
				};
				this.abort = function() {
					t.aborted = !0, e.forEach(function(e) {
						return e();
					});
				};
			}, Du = Oo.unstable_scheduleCallback, Ou = Oo.unstable_NormalPriority, ku = {
				$$typeof: Lo,
				Consumer: null,
				Provider: null,
				_currentValue: null,
				_currentValue2: null,
				_threadCount: 0
			}, Au = null, ju = null, Mu = null, Nu = !1, Pu = !1, Fu = !1, Iu = 0, Lu = null, Ru = 0, zu = 0, Bu = null, Vu = L.S;
			L.S = function(e, t) {
				if (df = z(), typeof t == "object" && t && typeof t.then == "function" && Ze(e, t), Au !== null) for (var n = ju; n !== null;) Re(n, Au), n = n.next;
				if (n = e.types, n != null) {
					for (var r = ju; r !== null;) Re(r, n), r = r.next;
					if (zu !== 0) {
						r = Au, r === null && (r = Au = []);
						for (var i = 0; i < n.length; i++) {
							var a = n[i];
							r.indexOf(a) === -1 && r.push(a);
						}
					}
				}
				Vu !== null && Vu(e, t);
			};
			var Hu = d(null), Uu = Error(r(460)), Wu = Error(r(474)), Gu = Error(r(542)), Ku = { then: function() {} }, qu = null, Ju = null, Yu = 0, Xu = ft(!0), Zu = ft(!1), W = [], Qu = 0, $u = 0, ed = !1, td = !1, nd = d(null), rd = d(0), id = d(null), ad = null, od = d(0), sd = 0, G = null, K = null, cd = null, ld = !1, ud = !1, dd = !1, fd = 0, pd = 0, md = null, hd = 0, gd = {
				readContext: Ne,
				use: Qt,
				useCallback: A,
				useContext: A,
				useEffect: A,
				useImperativeHandle: A,
				useLayoutEffect: A,
				useInsertionEffect: A,
				useMemo: A,
				useReducer: A,
				useRef: A,
				useState: A,
				useDebugValue: A,
				useDeferredValue: A,
				useTransition: A,
				useSyncExternalStore: A,
				useId: A,
				useHostTransitionStatus: A,
				useFormState: A,
				useActionState: A,
				useOptimistic: A,
				useMemoCache: A,
				useCacheRefresh: A,
				useEffectEvent: A
			}, _d = {
				readContext: Ne,
				use: Qt,
				useCallback: function(e, t) {
					return Jt().memoizedState = [e, t === void 0 ? null : t], e;
				},
				useContext: Ne,
				useEffect: kn,
				useImperativeHandle: function(e, t, n) {
					n = n == null ? null : n.concat([e]), Dn(4194308, 4, Fn.bind(null, t, e), n);
				},
				useLayoutEffect: function(e, t) {
					return Dn(4194308, 4, e, t);
				},
				useInsertionEffect: function(e, t) {
					Dn(4, 2, e, t);
				},
				useMemo: function(e, t) {
					var n = Jt();
					t = t === void 0 ? null : t;
					var r = e();
					if (dd) {
						ie(!0);
						try {
							e();
						} finally {
							ie(!1);
						}
					}
					return n.memoizedState = [r, t], r;
				},
				useReducer: function(e, t, n) {
					var r = Jt();
					if (n !== void 0) {
						var i = n(t);
						if (dd) {
							ie(!0);
							try {
								n(t);
							} finally {
								ie(!1);
							}
						}
					} else i = t;
					return r.memoizedState = r.baseState = i, e = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: e,
						lastRenderedState: i
					}, r.queue = e, e = e.dispatch = Jn.bind(null, G, e), [r.memoizedState, e];
				},
				useRef: function(e) {
					var t = Jt();
					return e = { current: e }, t.memoizedState = e;
				},
				useState: function(e) {
					e = dn(e);
					var t = e.queue, n = Yn.bind(null, G, t);
					return t.dispatch = n, [e.memoizedState, n];
				},
				useDebugValue: Ln,
				useDeferredValue: function(e, t) {
					return Bn(Jt(), e, t);
				},
				useTransition: function() {
					var e = dn(!1);
					return e = Hn.bind(null, G, e.queue, !0, !1), Jt().memoizedState = e, [!1, e];
				},
				useSyncExternalStore: function(e, t, n) {
					var i = G, a = Jt();
					if (U) {
						if (n === void 0) throw Error(r(407));
						n = n();
					} else {
						if (n = t(), Jd === null) throw Error(r(349));
						Q & 127 || on(i, t, n);
					}
					a.memoizedState = n;
					var o = {
						value: n,
						getSnapshot: t
					};
					return a.queue = o, kn(cn.bind(null, i, o, e), [e]), i.flags |= 2048, Tn(9, { destroy: void 0 }, sn.bind(null, i, o, n, t), null), n;
				},
				useId: function() {
					var e = Jt(), t = Jd.identifierPrefix;
					if (U) {
						var n = pu, r = fu;
						n = (r & ~(1 << 32 - Il(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = fd++, 0 < n && (t += "H" + n.toString(32)), t += "_";
					} else n = hd++, t = "_" + t + "r_" + n.toString(32) + "_";
					return e.memoizedState = t;
				},
				useHostTransitionStatus: Wn,
				useFormState: bn,
				useActionState: bn,
				useOptimistic: function(e) {
					var t = Jt();
					t.memoizedState = t.baseState = e;
					var n = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: null,
						lastRenderedState: null
					};
					return t.queue = n, t = Zn.bind(null, G, !0, n), n.dispatch = t, [e, t];
				},
				useMemoCache: $t,
				useCacheRefresh: function() {
					return Jt().memoizedState = qn.bind(null, G);
				},
				useEffectEvent: function(e) {
					var t = Jt(), n = { impl: e };
					return t.memoizedState = n, function() {
						if (X & 2) throw Error(r(440));
						return n.impl.apply(void 0, arguments);
					};
				}
			}, vd = {
				readContext: Ne,
				use: Qt,
				useCallback: Rn,
				useContext: Ne,
				useEffect: An,
				useImperativeHandle: In,
				useInsertionEffect: Nn,
				useLayoutEffect: Pn,
				useMemo: zn,
				useReducer: tn,
				useRef: En,
				useState: function() {
					return tn(en);
				},
				useDebugValue: Ln,
				useDeferredValue: function(e, t) {
					return Vn(Yt(), K.memoizedState, e, t);
				},
				useTransition: function() {
					var e = tn(en)[0], t = Yt().memoizedState;
					return [typeof e == "boolean" ? e : Zt(e), t];
				},
				useSyncExternalStore: an,
				useId: Gn,
				useHostTransitionStatus: Wn,
				useFormState: xn,
				useActionState: xn,
				useOptimistic: function(e, t) {
					return fn(Yt(), K, e, t);
				},
				useMemoCache: $t,
				useCacheRefresh: Kn,
				useEffectEvent: Mn
			}, yd = {
				readContext: Ne,
				use: Qt,
				useCallback: Rn,
				useContext: Ne,
				useEffect: An,
				useImperativeHandle: In,
				useInsertionEffect: Nn,
				useLayoutEffect: Pn,
				useMemo: zn,
				useReducer: rn,
				useRef: En,
				useState: function() {
					return rn(en);
				},
				useDebugValue: Ln,
				useDeferredValue: function(e, t) {
					var n = Yt();
					return K === null ? Bn(n, e, t) : Vn(n, K.memoizedState, e, t);
				},
				useTransition: function() {
					var e = rn(en)[0], t = Yt().memoizedState;
					return [typeof e == "boolean" ? e : Zt(e), t];
				},
				useSyncExternalStore: an,
				useId: Gn,
				useHostTransitionStatus: Wn,
				useFormState: wn,
				useActionState: wn,
				useOptimistic: function(e, t) {
					var n = Yt();
					return K === null ? (n.baseState = e, [e, n.queue.dispatch]) : fn(n, K, e, t);
				},
				useMemoCache: $t,
				useCacheRefresh: Kn,
				useEffectEvent: Mn
			}, bd = {
				enqueueSetState: function(e, t, n) {
					e = e._reactInternals;
					var r = wa(), i = xt(r);
					i.payload = t, n != null && (i.callback = n), t = St(e, i, r), t !== null && (Da(t, e, r), Ct(t, e, r));
				},
				enqueueReplaceState: function(e, t, n) {
					e = e._reactInternals;
					var r = wa(), i = xt(r);
					i.tag = 1, i.payload = t, n != null && (i.callback = n), t = St(e, i, r), t !== null && (Da(t, e, r), Ct(t, e, r));
				},
				enqueueForceUpdate: function(e, t) {
					e = e._reactInternals;
					var n = wa(), r = xt(n);
					r.tag = 2, t != null && (r.callback = t), t = St(e, r, n), t !== null && (Da(t, e, n), Ct(t, e, n));
				}
			}, xd = Error(r(461)), Sd = !1, Cd = {
				dehydrated: null,
				treeContext: null,
				retryLane: 0,
				hydrationErrors: null
			}, wd = !1, q = !1, Td = null, Ed = null, Dd = 0, Od = !1, J = !1, kd = !1, Ad = !1, jd = typeof WeakSet == "function" ? WeakSet : Set, Md = null, Nd = !1, Pd = !1, Fd = !1, Id = !1, Y = null, Ld = !1, Rd = null, zd = 8192, Bd = {
				getCacheForType: function(e) {
					var t = Ne(ku), n = t.data.get(e);
					return n === void 0 && (n = e(), t.data.set(e, n)), n;
				},
				cacheSignal: function() {
					return Ne(ku).controller.signal;
				}
			}, Vd = 0, Hd = 1, Ud = 2, Wd = 3, Gd = 4;
			if (typeof Symbol == "function" && Symbol.for) {
				var Kd = Symbol.for;
				Vd = Kd("selector.component"), Hd = Kd("selector.has_pseudo_class"), Ud = Kd("selector.role"), Wd = Kd("selector.test_id"), Gd = Kd("selector.text");
			}
			var qd = typeof WeakMap == "function" ? WeakMap : Map, X = 0, Jd = null, Z = null, Q = 0, $ = 0, Yd = null, Xd = !1, Zd = !1, Qd = !1, $d = 0, ef = 0, tf = 0, nf = 0, rf = 0, af = 0, of = 0, sf = null, cf = null, lf = !1, uf = 0, df = 0, ff = 1 / 0, pf = null, mf = null, hf = 0, gf = null, _f = null, vf = 0, yf = 0, bf = null, xf = null, Sf = null, Cf = null, wf = null, Tf = 0, Ef = null;
			return I.attemptContinuousHydration = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = gt(e, 67108864);
					t !== null && Da(t, e, 67108864), Eo(e, 67108864);
				}
			}, I.attemptHydrationAtCurrentPriority = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = wa();
					t = ne(t);
					var n = gt(e, t);
					n !== null && Da(n, e, t), Eo(e, t);
				}
			}, I.attemptSynchronousHydration = function(e) {
				switch (e.tag) {
					case 3:
						if (e = e.stateNode, e.current.memoizedState.isDehydrated) {
							var t = h(e.pendingLanes);
							if (t !== 0) {
								for (e.pendingLanes |= 2, e.entangledLanes |= 2; t;) {
									var n = 1 << 31 - Il(t);
									e.entanglements[1] |= n, t &= ~n;
								}
								Ve(e), !(X & 6) && (ff = z() + 500, He(0, !1));
							}
						}
						break;
					case 31:
					case 13: t = gt(e, 2), t !== null && Da(t, e, 2), Ma(), Eo(e, 2);
				}
			}, I.batchedUpdates = function(e, t) {
				return e(t);
			}, I.createComponentSelector = function(e) {
				return {
					$$typeof: Vd,
					value: e
				};
			}, I.createContainer = function(e, t, n, r, i, a, o, s, c, l) {
				return xo(e, t, !1, null, n, r, a, null, o, s, c, l);
			}, I.createHasPseudoClassSelector = function(e) {
				return {
					$$typeof: Hd,
					value: e
				};
			}, I.createHydrationContainer = function(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				return e = xo(n, r, !0, e, i, a, s, p, c, l, u, d), e.context = So(null), n = e.current, r = wa(), r = ne(r), i = xt(r), i.callback = t ?? null, St(n, i, r), t = r, e.current.lanes = t, S(e, t), Ve(e), e;
			}, I.createPortal = function(e, t, n) {
				var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
				return {
					$$typeof: Mo,
					key: r == null ? null : r === Yo ? Yo : "" + r,
					children: e,
					containerInfo: t,
					implementation: n
				};
			}, I.createRoleSelector = function(e) {
				return {
					$$typeof: Ud,
					value: e
				};
			}, I.createTestNameSelector = function(e) {
				return {
					$$typeof: Wd,
					value: e
				};
			}, I.createTextSelector = function(e) {
				return {
					$$typeof: Gd,
					value: e
				};
			}, I.defaultOnCaughtError = function(e) {
				console.error(e);
			}, I.defaultOnRecoverableError = function(e) {
				$l(e);
			}, I.defaultOnUncaughtError = function(e) {
				$l(e);
			}, I.deferredUpdates = function(e) {
				var t = L.T, n = xs();
				try {
					return bs(32), L.T = null, e();
				} finally {
					bs(n), L.T = t;
				}
			}, I.discreteUpdates = function(e, t, n, r, i) {
				var a = L.T, o = xs();
				try {
					return bs(2), L.T = null, e(t, n, r, i);
				} finally {
					bs(o), L.T = a, X === 0 && (ff = z() + 500);
				}
			}, I.findAllNodes = Ca, I.findBoundingRects = function(e, t) {
				if (!Rs) throw Error(r(363));
				t = Ca(e, t), e = [];
				for (var n = 0; n < t.length; n++) e.push(Bs(t[n]));
				for (t = e.length - 1; 0 < t; t--) {
					n = e[t];
					for (var i = n.x, a = i + n.width, o = n.y, s = o + n.height, c = t - 1; 0 <= c; c--) if (t !== c) {
						var l = e[c], u = l.x, d = u + l.width, f = l.y, p = f + l.height;
						if (i >= u && o >= f && a <= d && s <= p) {
							e.splice(t, 1);
							break;
						}
						if (i !== u || n.width !== l.width || p < o || f > s) {
							if (!(o !== f || n.height !== l.height || d < i || u > a)) {
								u > i && (l.width += u - i, l.x = i), d < a && (l.width = a - u), e.splice(t, 1);
								break;
							}
						} else {
							f > o && (l.height += f - o, l.y = o), p < s && (l.height = s - f), e.splice(t, 1);
							break;
						}
					}
				}
				return e;
			}, I.findHostInstance = Co, I.findHostInstanceWithNoPortals = function(e) {
				return e = o(e), e = e === null ? null : c(e), e === null ? null : ts(e.stateNode);
			}, I.findHostInstanceWithWarning = function(e) {
				return Co(e);
			}, I.flushPassiveEffects = ro, I.flushSyncFromReconciler = function(e) {
				var t = X;
				X |= 1;
				var n = L.T, r = xs();
				try {
					if (bs(2), L.T = null, e) return e();
				} finally {
					bs(r), L.T = n, X = t, !(X & 6) && He(0, !1);
				}
			}, I.flushSyncWork = Ma, I.focusWithin = function(e, t) {
				if (!Rs) throw Error(r(363));
				for (e = ya(e), t = Sa(e, t), t = Array.from(t), e = 0; e < t.length;) {
					var n = t[e++], i = n.tag;
					if (!Hs(n)) {
						if ((i === 5 || i === 26 || i === 27) && Ws(n.stateNode)) return !0;
						for (n = n.child; n !== null;) t.push(n), n = n.sibling;
					}
				}
				return !1;
			}, I.getFindAllNodesFailureDescription = function(e, t) {
				if (!Rs) throw Error(r(363));
				var n = 0, i = [];
				e = [ya(e), 0];
				for (var a = 0; a < e.length;) {
					var o = e[a++], s = o.tag, c = e[a++], l = t[c];
					if ((s !== 5 && s !== 26 && s !== 27 || !Hs(o)) && (ba(o, l) && (i.push(xa(l)), c++, c > n && (n = c)), c < t.length)) for (o = o.child; o !== null;) e.push(o, c), o = o.sibling;
				}
				if (n < t.length) {
					for (e = []; n < t.length; n++) e.push(xa(t[n]));
					return "findAllNodes was able to match part of the selector:\n  " + (i.join(" > ") + "\n\nNo matching component was found for:\n  ") + e.join(" > ");
				}
				return null;
			}, I.getPublicRootInstance = function(e) {
				if (e = e.current, !e.child) return null;
				switch (e.child.tag) {
					case 27:
					case 5: return ts(e.child.stateNode);
					default: return e.child.stateNode;
				}
			}, I.injectIntoDevTools = function() {
				var e = {
					bundleType: 0,
					version: Qo,
					rendererPackageName: $o,
					currentDispatcherRef: L,
					reconcilerVersion: "19.3.0"
				};
				if (es !== null && (e.rendererConfig = es), typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") e = !1;
				else {
					var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
					if (t.isDisabled || !t.supportsFiber) e = !0;
					else {
						try {
							Xl = t.inject(e), Zl = t;
						} catch {}
						e = !!t.checkDCE;
					}
				}
				return e;
			}, I.isAlreadyRendering = function() {
				return !!(X & 6);
			}, I.observeVisibleRects = function(e, t, n, i) {
				if (!Rs) throw Error(r(363));
				e = Ca(e, t);
				var a = Gs(e, n, i).disconnect;
				return { disconnect: function() {
					a();
				} };
			}, I.shouldError = function() {
				return null;
			}, I.shouldSuspend = function() {
				return !1;
			}, I.startHostTransition = function(e, t, i, a) {
				if (e.tag !== 5) throw Error(r(476));
				var o = Un(e).queue;
				Hn(e, o, t, Ns, i === null ? n : function() {
					var t = Un(e);
					return t.next === null && (t = e.alternate.memoizedState), Xn(e, t.next.queue, {}, wa()), i(a);
				});
			}, I.updateContainer = function(e, t, n, r) {
				var i = t.current, a = wa();
				return wo(i, a, e, t, n, r), a;
			}, I.updateContainerSync = function(e, t, n, r) {
				return wo(t.current, 2, e, t, n, r), 2;
			}, I;
		}, e.exports.default = e.exports, Object.defineProperty(e.exports, "__esModule", { value: !0 });
	}(rn)), rn.exports;
}
({ exports: {} }).exports;
var sn;
function cn() {
	return sn || (sn = 1, nn.exports = on()), nn.exports;
}
var ln = tn(cn()), un = {}, dn = 0, fn = (e) => `${e[0].toUpperCase()}${e.slice(1)}`;
function pn(e) {
	return e in un;
}
function mn(e) {
	return un[e];
}
function hn(e) {
	if (typeof e == "function") {
		let t = `${dn++}`;
		return un[t] = e, t;
	}
	Object.assign(un, e);
}
function gn(e) {
	let t = ln(e);
	return t.injectIntoDevTools(), t;
}
var _n = 0, vn = /^three(?=[A-Z])/;
function yn(e, t) {
	let n = fn(e), r = mn(n);
	if (e !== "primitive" && !r) throw Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);
	if (e === "primitive" && !t.object) throw Error("R3F: Primitives without 'object' are invalid!");
	if (t.args !== void 0 && !Array.isArray(t.args)) throw Error("R3F: The args prop must be an array!");
}
function bn(e, t, n) {
	var r;
	return e = pn(fn(e)) ? e : e.replace(vn, ""), yn(e, t), e === "primitive" && (r = t.object) != null && r.__r3f && delete t.object.__r3f, ft(t.object, n, e, t);
}
function xn(e) {
	if (!e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? gt(e.parent, e) : Et(e.object) && (e.previousVisible = e.object.visible, e.object.visible = !1), e.isHidden = !0, wt(e);
	}
}
function Sn(e) {
	if (e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? ht(e.parent, e) : Et(e.object) && (e.object.visible = e.previousVisible ?? !0), e.previousVisible = void 0, e.isHidden = !1, wt(e);
	}
}
function Cn(e, t, n) {
	let r = t.root.getState();
	if (e.parent || e.object === r.scene) {
		if (!t.object) {
			let e = mn(fn(t.type));
			t.object = t.props.object ?? new e(...t.props.args ?? []), t.object.__r3f = t;
		}
		if (Ct(t.object, t.props), t.props.attach) ht(e, t);
		else if (Et(t.object) && Et(e.object)) {
			let r = e.object.children.indexOf(n?.object);
			if (n && r !== -1) {
				let n = e.object.children.indexOf(t.object);
				if (n !== -1) {
					e.object.children.splice(n, 1);
					let i = n < r ? r - 1 : r;
					e.object.children.splice(i, 0, t.object);
				} else t.object.parent = e.object, e.object.children.splice(r, 0, t.object), t.object.dispatchEvent({ type: "added" }), e.object.dispatchEvent({
					type: "childadded",
					child: t.object
				});
			} else e.object.add(t.object);
		}
		for (let e of t.children) Cn(t, e);
		wt(t);
	}
}
function wn(e, t) {
	if (t) {
		if (t.parent === e) {
			let n = e.children.indexOf(t);
			n !== -1 && e.children.splice(n, 1);
		}
		t.parent = e, e.children.push(t), Cn(e, t);
	}
}
function Tn(e, t, n) {
	if (!t || !n) return;
	if (t.parent === e) {
		let n = e.children.indexOf(t);
		n !== -1 && e.children.splice(n, 1);
	}
	t.parent = e;
	let r = e.children.indexOf(n);
	r === -1 ? e.children.push(t) : e.children.splice(r, 0, t), Cn(e, t, n);
}
function En(e) {
	if (typeof e.dispose == "function") {
		let t = () => {
			try {
				e.dispose();
			} catch {}
		};
		typeof IS_REACT_ACT_ENVIRONMENT < "u" ? t() : (0, Ge.unstable_scheduleCallback)(Ge.unstable_IdlePriority, t);
	}
}
function Dn(e, t, n) {
	if (!t) return;
	let r = !!t.parent;
	t.parent = null;
	let i = e.children.indexOf(t);
	i !== -1 && e.children.splice(i, 1), t.props.attach ? gt(e, t) : Et(t.object) && Et(e.object) && (e.object.remove(t.object), At(et(t), t.object));
	let a = t.props.dispose !== null && n !== !1;
	for (let e = t.children.length - 1; e >= 0; e--) {
		let n = t.children[e];
		Dn(t, n, a);
	}
	if (t.children.length = 0, delete t.object.__r3f, a && t.type !== "primitive" && t.object.type !== "Scene" && En(t.object), n === void 0 && r) {
		var o;
		let e = (o = t.root) == null || o.getState == null ? void 0 : o.getState();
		e && e.internal.frames === 0 && e.invalidate();
	}
}
function On(e, t) {
	for (let n of [e, e.alternate]) if (n !== null) {
		if (typeof n.ref == "function") {
			n.refCleanup == null || n.refCleanup();
			let e = n.ref(t);
			typeof e == "function" && (n.refCleanup = e);
		} else n.ref && (n.ref.current = t);
	}
}
var kn = [];
function An() {
	if (kn.length !== 0) try {
		jn();
	} finally {
		kn.length = 0;
	}
}
function jn() {
	for (let [e] of kn) {
		let t = e.parent;
		if (t) {
			e.props.attach ? gt(t, e) : Et(e.object) && Et(t.object) && t.object.remove(e.object);
			for (let t of e.children) t.props.attach ? gt(e, t) : Et(t.object) && Et(e.object) && e.object.remove(t.object);
		}
		e.isHidden && Sn(e), e.object.__r3f && delete e.object.__r3f, e.type !== "primitive" && En(e.object);
	}
	for (let [e, t, n] of kn) {
		e.props = t;
		let r = e.parent;
		if (r) {
			let t = mn(fn(e.type)), i = e.object;
			e.object = e.props.object ?? new t(...e.props.args ?? []), e.object.__r3f = e, On(n, e.object), kt(et(e), i, e.object), Ct(e.object, e.props), e.props.attach ? ht(r, e) : Et(e.object) && Et(r.object) && r.object.add(e.object);
			for (let t of e.children) t.props.attach ? ht(e, t) : Et(t.object) && Et(e.object) && e.object.add(t.object);
			wt(e);
		}
	}
}
var Mn = () => {}, Nn = {}, Pn = _n;
function Fn(e) {
	switch (e) {
		case "beforetoggle":
		case "cancel":
		case "click":
		case "close":
		case "contextmenu":
		case "copy":
		case "cut":
		case "auxclick":
		case "dblclick":
		case "dragend":
		case "dragstart":
		case "drop":
		case "focusin":
		case "focusout":
		case "input":
		case "invalid":
		case "keydown":
		case "keypress":
		case "keyup":
		case "mousedown":
		case "mouseup":
		case "paste":
		case "pause":
		case "play":
		case "pointercancel":
		case "pointerdown":
		case "pointerup":
		case "ratechange":
		case "reset":
		case "resize":
		case "seeked":
		case "submit":
		case "touchcancel":
		case "touchend":
		case "touchstart":
		case "volumechange":
		case "change":
		case "selectionchange":
		case "compositionstart":
		case "compositionend":
		case "compositionupdate":
		case "beforeinput":
		case "blur":
		case "fullscreenchange":
		case "focus":
		case "hashchange":
		case "popstate":
		case "select":
		case "selectstart": return Jt;
		case "drag":
		case "dragenter":
		case "dragexit":
		case "dragleave":
		case "dragover":
		case "mousemove":
		case "mouseout":
		case "mouseover":
		case "pointermove":
		case "pointerout":
		case "pointerover":
		case "scroll":
		case "touchmove":
		case "wheel":
		case "mouseenter":
		case "mouseleave":
		case "pointerenter":
		case "pointerleave": return Kt;
		case "message": switch ((0, Ge.unstable_getCurrentPriorityLevel)()) {
			case Ge.unstable_ImmediatePriority: return Jt;
			case Ge.unstable_UserBlockingPriority: return Kt;
			case Ge.unstable_NormalPriority:
			case Ge.unstable_LowPriority: return qt;
			case Ge.unstable_IdlePriority: return Yt;
			default: return qt;
		}
		default: return qt;
	}
}
function In(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : typeof Promise < "u" ? Promise.resolve().then(e).catch((e) => {
		setTimeout(() => {
			throw e;
		});
	}) : setTimeout(e);
}
var Ln = /* @__PURE__ */ gn({
	isPrimaryRenderer: !1,
	warnsIfNotActing: !1,
	supportsMutation: !0,
	supportsPersistence: !1,
	supportsHydration: !1,
	createInstance: bn,
	removeChild: Dn,
	appendChild: wn,
	appendInitialChild: wn,
	insertBefore: Tn,
	appendChildToContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && wn(n, t);
	},
	removeChildFromContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && Dn(n, t);
	},
	insertInContainerBefore(e, t, n) {
		let r = e.getState().scene.__r3f;
		t && n && r && Tn(r, t, n);
	},
	getRootHostContext: () => Nn,
	getChildHostContext: () => Nn,
	commitUpdate(e, t, n, r, i) {
		var a;
		yn(t, r);
		let o = !1;
		if (e.type === "primitive" && n.object !== r.object ? o = !0 : r.args?.length === n.args?.length ? (a = r.args) != null && a.some((e, t) => e !== n.args?.[t]) && (o = !0) : o = !0, o) kn.push([
			e,
			dt(r),
			i
		]);
		else {
			let t = bt(e, r), n = e.props.attach;
			e.props = dt(r), n === void 0 ? delete e.props.attach : e.props.attach = n, Object.keys(t).length && Ct(e.object, t);
		}
	},
	finalizeInitialChildren: () => !1,
	commitMount() {},
	getPublicInstance: (e) => e?.object,
	prepareForCommit: () => null,
	preparePortalMount: (e) => ft(e.getState().scene, e, "", {}),
	resetAfterCommit: An,
	shouldSetTextContent: () => !1,
	clearContainer: () => !1,
	hideInstance: xn,
	unhideInstance: Sn,
	createTextInstance: Mn,
	hideTextInstance: Mn,
	unhideTextInstance: Mn,
	supportsMicrotasks: !0,
	scheduleMicrotask: In,
	scheduleTimeout: typeof setTimeout == "function" ? setTimeout : void 0,
	cancelTimeout: typeof clearTimeout == "function" ? clearTimeout : void 0,
	noTimeout: -1,
	getInstanceFromNode: () => null,
	beforeActiveInstanceBlur() {},
	afterActiveInstanceBlur() {},
	detachDeletedInstance() {},
	prepareScopeUpdate() {},
	getInstanceFromScope: () => null,
	shouldAttemptEagerTransition: () => !1,
	trackSchedulerEvent: () => {},
	resolveEventType: () => null,
	resolveEventTimeStamp: () => -1.1,
	requestPostPaintCallback() {},
	maySuspendCommit: () => !1,
	preloadInstance: () => !0,
	suspendInstance() {},
	waitForCommitToBeReady: () => null,
	NotPendingTransition: null,
	HostTransitionContext: /* @__PURE__ */ O.createContext(null),
	setCurrentUpdatePriority(e) {
		Pn = e;
	},
	getCurrentUpdatePriority() {
		return Pn;
	},
	resolveUpdatePriority() {
		if (Pn !== _n) return Pn;
		let e = typeof window < "u" ? window.event?.type : void 0;
		return e === void 0 ? qt : Fn(e);
	},
	resetFormInstance() {},
	rendererPackageName: "@react-three/fiber",
	rendererVersion: en.version,
	applyViewTransitionName(e, t, n) {},
	restoreViewTransitionName(e, t) {},
	cancelViewTransitionName(e, t, n) {},
	cancelRootViewTransitionName(e) {},
	restoreRootViewTransitionName(e) {},
	InstanceMeasurement: null,
	measureInstance: (e) => null,
	wasInstanceInViewport: (e) => !0,
	hasInstanceChanged: (e, t) => !1,
	hasInstanceAffectedParent: (e, t) => !1,
	suspendOnActiveViewTransition(e, t) {},
	startViewTransition(e, t, n, r, i, a, o, s, c, l, u) {
		return r(), i(), u?.(), o(), null;
	},
	startGestureTransition(e, t, n, r, i, a, o, s, c, l) {
		return o(), s(), l?.(), null;
	},
	stopViewTransition(e) {},
	addViewTransitionFinishedListener(e, t) {
		t();
	},
	createViewTransitionInstance: (e) => null,
	getCurrentGestureOffset(e) {
		throw Error("startGestureTransition is not yet supported in react-three-fiber.");
	},
	cloneMutableInstance(e, t) {
		return e;
	},
	cloneMutableTextInstance(e) {
		return e;
	},
	cloneRootViewTransitionContainer(e) {
		throw Error("Not implemented.");
	},
	removeRootViewTransitionClone(e, t) {
		throw Error("Not implemented.");
	},
	createFragmentInstance: (e) => null,
	updateFragmentInstanceFiber(e, t) {},
	commitNewChildToFragmentInstance(e, t) {},
	deleteChildFromFragmentInstance(e, t) {},
	measureClonedInstance: (e) => null,
	maySuspendCommitOnUpdate: (e, t, n) => !1,
	maySuspendCommitInSyncRender: (e, t) => !1,
	startSuspendingCommit: () => null,
	getSuspendedCommitReason: (e, t) => null
}), Rn = /* @__PURE__ */ new Map();
function zn(e, t) {
	let n = e.state;
	switch (t.type) {
		case "use": return n.status !== "disposed" && (e.state = { status: "open" }, !0);
		case "unmount": return n.status !== "disposed" && (e.state = {
			status: "closing",
			token: t.token
		}, !0);
		case "dispose": return n.status !== "closing" || n.token !== t.token ? !1 : (e.state = { status: "disposed" }, !0);
	}
}
function Bn(e) {
	let t = Rn.get(e), n = t?.fiber, r = t?.store;
	t && console.warn("R3F.createRoot should only be called once!");
	let i = typeof reportError == "function" ? reportError : console.error, a = r || Vt(ir, ar), o = n || Ln.createContainer(a, Gt, null, !1, null, "", i, i, i, null), s = t || {
		fiber: o,
		store: a,
		state: { status: "open" },
		ready: Nt(void 0),
		configuration: {},
		ownsRenderer: !1
	};
	t || Rn.set(e, s);
	let c = !1;
	return {
		get ready() {
			return s.ready;
		},
		configure(t = {}) {
			if (!zn(s, { type: "use" })) return Pt(/* @__PURE__ */ Error("R3F: Cannot configure a root after disposal has started."));
			let n = s.ready, { promise: r, resolve: i, reject: o } = Ft();
			s.ready = r;
			let c = (n) => {
				let r = a.getState();
				r.gl || (s.ownsRenderer = !It(t.gl), r.set({ gl: n })), Qt(s, e, t), !s.unwatchDpr && (t.dpr === void 0 || Array.isArray(t.dpr)) && (s.unwatchDpr = $t(s)), i(this);
			}, l = () => {
				try {
					let n = a.getState().gl ?? Lt(e, t.gl);
					Mt(n) ? Promise.resolve(n).then(c).catch(o) : c(n);
				} catch (e) {
					o(e);
				}
			};
			return n.status === "pending" ? n.then(l, o) : l(), r;
		},
		render(t) {
			if (!zn(s, { type: "use" })) return a;
			if (!a.getState().gl && s.ready.status === "fulfilled" && this.configure(), s.ready.status === "rejected") throw s.ready.reason;
			let n = () => {
				if (s.state.status !== "open" || s.ready.status === "rejected") return;
				if (s.ready.status === "pending") {
					s.ready.then(n, i);
					return;
				}
				let r = s.configuration.previous?.onCreated, l = /*#__PURE__*/ (0, k.jsx)(Vn, {
					store: a,
					children: t,
					onCreated: r,
					rootElement: e
				});
				c ? Ln.updateContainer(l, o, null, it) : (c = !0, Ln.updateContainerSync(l, o, null, it), Ln.flushSyncWork());
			};
			return n(), a;
		},
		unmount() {
			Rn.get(e) === s && Un(e);
		}
	};
}
function Vn({ store: e, children: t, onCreated: n, rootElement: r }) {
	return Ke(() => {
		let t = e.getState();
		t.set((e) => ({ internal: {
			...e.internal,
			active: !0
		} })), n && n(t), e.getState().events.connected || t.events.connect == null || t.events.connect(r);
	}, []), /*#__PURE__*/ (0, k.jsx)(Bt.Provider, {
		value: e,
		children: t
	});
}
function Hn(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
function Un(e, t) {
	let n = Rn.get(e), r = Symbol("unmount");
	if (!n || !zn(n, {
		type: "unmount",
		token: r
	})) return;
	let i = () => {
		var a;
		if (n.ready.status === "pending") {
			n.ready.then(i, i);
			return;
		}
		if (!zn(n, {
			type: "dispose",
			token: r
		})) return;
		Rn.delete(e);
		let o = n.store.getState();
		o.internal.active = !1, Hn(() => n.unwatchDpr == null ? void 0 : n.unwatchDpr()), Hn(() => o.events.disconnect == null ? void 0 : o.events.disconnect()), (a = o.gl) != null && a.xr && Hn(() => o.xr.disconnect()), o.scene && Hn(() => lt(o.scene));
		let s = Hn(() => zt(o.gl, n.ownsRenderer));
		Mt(s) ? s.then(() => t?.(e)) : t?.(e);
	};
	Ln.updateContainer(null, n.fiber, null, () => {
		n.state.status === "closing" && n.state.token === r && Ln.updateContainer(null, n.fiber, null, i);
	});
}
var Wn = /* @__PURE__ */ new Set(), Gn = /* @__PURE__ */ new Set(), Kn = /* @__PURE__ */ new Set();
function qn(e, t) {
	if (e.size) for (let { callback: n } of e.values()) n(t);
}
function Jn(e, t) {
	switch (e) {
		case "before": return qn(Wn, t);
		case "after": return qn(Gn, t);
		case "tail": return qn(Kn, t);
	}
}
var Yn, Xn;
function Zn(e, t, n) {
	let r = t.clock.getDelta();
	t.frameloop === "never" && typeof e == "number" && (r = e - t.clock.elapsedTime, t.clock.oldTime = t.clock.elapsedTime, t.clock.elapsedTime = e), Yn = t.internal.subscribers;
	for (let e = 0; e < Yn.length; e++) Xn = Yn[e], Xn.ref.current(Xn.store.getState(), r, n);
	return !t.internal.priority && t.gl.render && t.gl.render(t.scene, t.camera), t.internal.frames = Math.max(0, t.internal.frames - 1), t.frameloop === "always" ? 1 : t.internal.frames;
}
var Qn = !1, $n = !1, er, tr, nr;
function rr(e) {
	tr = requestAnimationFrame(rr), Qn = !0, er = 0, Jn("before", e), $n = !0;
	for (let n of Rn.values()) {
		var t;
		nr = n.store.getState(), nr.internal.active && (nr.frameloop === "always" || nr.internal.frames > 0) && !((t = nr.gl.xr) != null && t.isPresenting) && (er += Zn(e, nr));
	}
	if ($n = !1, Jn("after", e), er === 0) return Jn("tail", e), Qn = !1, cancelAnimationFrame(tr);
}
function ir(e, t = 1) {
	var n;
	if (!e) return Rn.forEach((e) => ir(e.store.getState(), t));
	(n = e.gl.xr) != null && n.isPresenting || !e.internal.active || e.frameloop === "never" || (t > 1 ? e.internal.frames = Math.min(60, e.internal.frames + t) : $n ? e.internal.frames = 2 : e.internal.frames = 1, Qn || (Qn = !0, requestAnimationFrame(rr)));
}
function ar(e, t = !0, n, r) {
	if (t && Jn("before", e), n) Zn(e, n, r);
	else for (let t of Rn.values()) Zn(e, t.store.getState());
	t && Jn("after", e);
}
var or = {
	onClick: ["click", !1],
	onContextMenu: ["contextmenu", !1],
	onDoubleClick: ["dblclick", !1],
	onWheel: ["wheel", !0],
	onPointerDown: ["pointerdown", !0],
	onPointerUp: ["pointerup", !0],
	onPointerLeave: ["pointerleave", !0],
	onPointerMove: ["pointermove", !0],
	onPointerCancel: ["pointercancel", !0],
	onLostPointerCapture: ["lostpointercapture", !0]
};
function sr(e) {
	let { handlePointer: t } = jt(e);
	return {
		priority: 1,
		enabled: !0,
		compute(e, t, n) {
			t.pointer.set(e.offsetX / t.size.width * 2 - 1, -(e.offsetY / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
		},
		connected: void 0,
		handlers: Object.keys(or).reduce((e, n) => ({
			...e,
			[n]: t(n)
		}), {}),
		update: () => {
			var t;
			let { events: n, internal: r } = e.getState();
			(t = r.lastEvent) != null && t.current && n.handlers && n.handlers.onPointerMove(r.lastEvent.current);
		},
		connect: (t) => {
			let { set: n, events: r } = e.getState();
			if (r.disconnect == null || r.disconnect(), n((e) => ({ events: {
				...e.events,
				connected: t
			} })), r.handlers) for (let e in r.handlers) {
				let n = r.handlers[e], [i, a] = or[e];
				t.addEventListener(i, n, { passive: a });
			}
		},
		disconnect: () => {
			let { set: t, events: n } = e.getState();
			if (n.connected) {
				if (n.handlers) for (let e in n.handlers) {
					let t = n.handlers[e], [r] = or[e];
					n.connected.removeEventListener(r, t);
				}
				t((e) => ({ events: {
					...e.events,
					connected: void 0
				} }));
			}
		}
	};
}
// node_modules/react-use-measure/dist/index.js
function cr(e, t) {
	let n;
	return (...r) => {
		window.clearTimeout(n), n = window.setTimeout(() => e(...r), t);
	};
}
function lr({ debounce: e, scroll: t, polyfill: n, offsetSize: r } = {
	debounce: 0,
	scroll: !1,
	offsetSize: !1
}) {
	let i = n || (typeof window > "u" ? class {} : window.ResizeObserver);
	if (!i) throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
	let [a, o] = (0, O.useState)({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		bottom: 0,
		right: 0,
		x: 0,
		y: 0
	}), s = (0, O.useRef)({
		element: null,
		scrollContainers: null,
		resizeObserver: null,
		lastBounds: a,
		orientationHandler: null
	}), c = e ? typeof e == "number" ? e : e.scroll : null, l = e ? typeof e == "number" ? e : e.resize : null, u = (0, O.useRef)(!1);
	(0, O.useEffect)(() => (u.current = !0, () => void (u.current = !1)));
	let [d, f, p] = (0, O.useMemo)(() => {
		let e = () => {
			if (!s.current.element) return;
			let { left: e, top: t, width: n, height: i, bottom: a, right: c, x: l, y: d } = s.current.element.getBoundingClientRect(), f = {
				left: e,
				top: t,
				width: n,
				height: i,
				bottom: a,
				right: c,
				x: l,
				y: d
			};
			s.current.element instanceof HTMLElement && r && (f.height = s.current.element.offsetHeight, f.width = s.current.element.offsetWidth), Object.freeze(f), u.current && !mr(s.current.lastBounds, f) && o(s.current.lastBounds = f);
		};
		return [
			e,
			l ? cr(e, l) : e,
			c ? cr(e, c) : e
		];
	}, [
		o,
		r,
		c,
		l
	]);
	function m() {
		s.current.scrollContainers && (s.current.scrollContainers.forEach((e) => e.removeEventListener("scroll", p, !0)), s.current.scrollContainers = null), s.current.resizeObserver && (s.current.resizeObserver.disconnect(), s.current.resizeObserver = null), s.current.orientationHandler && ("orientation" in screen && "removeEventListener" in screen.orientation ? screen.orientation.removeEventListener("change", s.current.orientationHandler) : "onorientationchange" in window && window.removeEventListener("orientationchange", s.current.orientationHandler));
	}
	function h() {
		s.current.element && (s.current.resizeObserver = new i(p), s.current.resizeObserver.observe(s.current.element), t && s.current.scrollContainers && s.current.scrollContainers.forEach((e) => e.addEventListener("scroll", p, {
			capture: !0,
			passive: !0
		})), s.current.orientationHandler = () => {
			p();
		}, "orientation" in screen && "addEventListener" in screen.orientation ? screen.orientation.addEventListener("change", s.current.orientationHandler) : "onorientationchange" in window && window.addEventListener("orientationchange", s.current.orientationHandler));
	}
	return dr(p, !!t), ur(f), (0, O.useEffect)(() => {
		m(), h();
	}, [
		t,
		p,
		f
	]), (0, O.useEffect)(() => m, []), [
		(e) => {
			!e || e === s.current.element || (m(), s.current.element = e, s.current.scrollContainers = fr(e), h());
		},
		a,
		d
	];
}
function ur(e) {
	(0, O.useEffect)(() => {
		let t = e;
		return window.addEventListener("resize", t), () => void window.removeEventListener("resize", t);
	}, [e]);
}
function dr(e, t) {
	(0, O.useEffect)(() => {
		if (t) {
			let t = e;
			return window.addEventListener("scroll", t, {
				capture: !0,
				passive: !0
			}), () => void window.removeEventListener("scroll", t, !0);
		}
	}, [e, t]);
}
function fr(e) {
	let t = [];
	if (!e || e === document.body) return t;
	let { overflow: n, overflowX: r, overflowY: i } = window.getComputedStyle(e);
	return [
		n,
		r,
		i
	].some((e) => e === "auto" || e === "scroll") && t.push(e), [...t, ...fr(e.parentElement)];
}
var pr = [
	"x",
	"y",
	"top",
	"bottom",
	"left",
	"right",
	"width",
	"height"
], mr = (e, t) => pr.every((n) => e[n] === t[n]);
// node_modules/@react-three/fiber/dist/react-three-fiber.esm.js
function hr({ ref: t, children: n, fallback: r, resize: i, style: a, gl: o, events: s = sr, eventSource: c, eventPrefix: l, shadows: u, linear: d, flat: f, legacy: p, orthographic: m, frameloop: h, dpr: g, performance: _, raycaster: v, camera: y, scene: b, onPointerMissed: x, onCreated: S, ...C }) {
	O.useMemo(() => hn(e), []);
	let w = Ze(), [ee, te] = lr({
		scroll: !0,
		debounce: {
			scroll: 50,
			resize: 0
		},
		...i
	}), ne = O.useRef(null), re = O.useRef(null);
	O.useImperativeHandle(t, () => ne.current);
	let ie = qe(x), ae = O.useCallback((e) => ie.current == null ? void 0 : ie.current(e), [ie]), [oe, se] = O.useState(!1), [T, E] = O.useState(!1);
	if (oe) throw oe;
	if (T) throw T;
	let D = O.useRef(null), [ce, le] = Ye(), ue = O.useRef(null), de = () => c ? nt(c) ? c.current : c : re.current;
	return O.useInsertionEffect(() => () => {
		let e = D.current;
		D.current = null, e?.unmount();
	}, []), Ke(() => {
		let e = ne.current;
		te.width > 0 && te.height > 0 && e && (D.current ||= Bn(e), D.current.configure({
			gl: o,
			scene: b,
			events: s,
			shadows: u,
			linear: d,
			flat: f,
			legacy: p,
			orthographic: m,
			frameloop: h,
			dpr: g,
			performance: _,
			raycaster: v,
			camera: y,
			size: te,
			onPointerMissed: ae,
			onCreated: (e) => {
				ue.current = e, e.events.connect == null || e.events.connect(de() ?? re.current), l && e.setEvents({ compute: (e, t) => {
					let n = e[l + "X"], r = e[l + "Y"];
					t.pointer.set(n / t.size.width * 2 - 1, -(r / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
				} }), S?.(e);
			}
		}).catch(E), D.current.ready.status === "fulfilled" ? D.current.render(/*#__PURE__*/ (0, k.jsx)(w, { children: /*#__PURE__*/ (0, k.jsx)($e, {
			set: E,
			children: /*#__PURE__*/ (0, k.jsx)(O.Suspense, {
				fallback: /*#__PURE__*/ (0, k.jsx)(Qe, { set: se }),
				children: n ?? null
			})
		}) })) : D.current.ready.status === "pending" && le(D.current.ready));
	}), O.useEffect(() => {
		let e = ue.current?.get(), t = de();
		e && t && e.events.connected !== t && (e.events.connect == null || e.events.connect(t));
	}), O.useEffect(() => {
		let e = ne.current;
		return () => {
			var t;
			e.isConnected || (t = D.current) == null || t.unmount();
		};
	}, []), /*#__PURE__*/ (0, k.jsxs)("div", {
		ref: re,
		style: {
			position: "relative",
			width: "100%",
			height: "100%",
			overflow: "hidden",
			pointerEvents: c ? "none" : "auto",
			...a
		},
		...C,
		children: [/*#__PURE__*/ (0, k.jsx)("div", {
			ref: ee,
			style: {
				width: "100%",
				height: "100%"
			},
			children: /*#__PURE__*/ (0, k.jsx)("canvas", {
				ref: ne,
				style: { display: "block" },
				children: r
			})
		}), ce]
	});
}
function gr(e) {
	return /*#__PURE__*/ (0, k.jsx)(Ie, { children: /*#__PURE__*/ (0, k.jsx)(hr, { ...e }) });
}
// src/environment/worldBuilder.js
var _r = new e.Vector3(0, 1, 0);
function vr() {
	let t = new e.Group();
	t.name = "Snowbound street";
	let n = {
		box: new e.BoxGeometry(),
		cylinder: new e.CylinderGeometry(.5, .5, 1, 9),
		drift: new e.IcosahedronGeometry(.5, 1)
	}, r = /* @__PURE__ */ new Map(), i = new e.Object3D();
	function a(e, t, a, o, s, c = !1) {
		let l = `${e}:${t.uuid}:${c}`;
		r.has(l) || r.set(l, {
			geometry: n[e],
			material: t,
			shadow: c,
			matrices: []
		}), i.position.set(...a), i.scale.set(...o), s?.isQuaternion ? i.quaternion.copy(s) : i.rotation.set(...s ?? [
			0,
			0,
			0
		]), i.updateMatrix(), r.get(l).matrices.push(i.matrix.clone());
	}
	function o(t, n, r, i, o = 1) {
		let s = new e.Vector3(...t), c = new e.Vector3(...n), l = c.clone().sub(s), u = new e.Quaternion().setFromUnitVectors(_r, l.clone().normalize());
		a("cylinder", i, s.lerp(c, .5).toArray(), [
			r * 2,
			l.length(),
			r * 2 * o
		], u);
	}
	function s(n, r, i, a = null) {
		let o = new e.Mesh(n, r);
		return o.position.set(...i), a && o.rotation.set(...a), t.add(o), o;
	}
	function c() {
		for (let { geometry: n, material: i, shadow: a, matrices: o } of r.values()) {
			let r = new e.InstancedMesh(n, i, o.length);
			r.receiveShadow = a;
			for (let [e, t] of o.entries()) r.setMatrixAt(e, t);
			r.instanceMatrix.needsUpdate = !0, r.computeBoundingSphere(), t.add(r);
		}
		return t;
	}
	return {
		group: t,
		box: (e, t, n, r, i) => a("box", e, t, n, r, i),
		cylinder: (e, t, n, r) => a("cylinder", e, t, n, r),
		drift: (e, t, n, r) => a("drift", e, t, n, r, !0),
		pole: o,
		mesh: s,
		finish: c
	};
}
// src/environment/surfaces.js
function yr(e) {
	let t = e >>> 0;
	return () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0, t / 4294967296);
}
function br(t, n, r, i = [1, 1]) {
	let a = document.createElement("canvas");
	a.width = t, a.height = n, r(a.getContext("2d"), t, n);
	let o = new e.CanvasTexture(a);
	return o.colorSpace = e.SRGBColorSpace, o.wrapS = o.wrapT = e.RepeatWrapping, o.repeat.set(...i), o.anisotropy = 4, o;
}
function xr(e, t, n, r, i) {
	let a = e.getImageData(0, 0, t, n);
	for (let e = 0; e < a.data.length; e += 4) {
		let t = (r() - .5) * i;
		a.data[e] += t, a.data[e + 1] += t, a.data[e + 2] += t;
	}
	e.putImageData(a, 0, 0);
}
function Sr(e, t, n) {
	let r = Float32Array.from({ length: e * t }, n), i = (e, t, n) => e + (t - e) * n, a = (e) => e * e * (3 - 2 * e);
	return (n, o) => {
		let s = Math.floor(n), c = Math.floor(o), l = (s % e + e) % e, u = (l + 1) % e, d = (c % t + t) % t * e, f = (d + e) % r.length, p = a(n - s), m = a(o - c);
		return i(i(r[d + l], r[d + u], p), i(r[f + l], r[f + u], p), m);
	};
}
function Cr(e, t, n) {
	let r = yr(88), i = Sr(10, 18, r), a = Sr(43, 83, r), o = Sr(135, 241, r), s = e.createImageData(t, n), c = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
	for (let e = 0; e < n; e++) {
		let l = e / n, u = .022 * Math.sin(l * Math.PI * 4) + .011 * Math.sin(l * Math.PI * 8);
		for (let n = 0; n < t; n++) {
			let d = n / t, f = Math.abs(d - .5 + u), p = c((f - .302) * 6.1), m = c((.103 - f) * 3.1), h = Math.exp(-((f - .19) ** 2) * 445), g = Math.exp(-((f - .253) ** 2) * 640), _ = i(d * 10, l * 18), v = a(d * 43, l * 83), y = o(d * 135, l * 241), b = c(p * .62 + m + (_ + v * .61 - .7) * .45 + (y - .5) * .14 - h * .129 - g * .08 + .097) ** .88, x = (r() - .5) * 13 + (y - .5) * 8, S = (e * t + n) * 4;
			s.data[S] = 29 + b * 124 + x, s.data[S + 1] = 37 + b * 129 + x, s.data[S + 2] = 44 + b * 136 + x, s.data[S + 3] = 255;
		}
	}
	e.putImageData(s, 0, 0);
	for (let i of [
		.225,
		.27,
		.342,
		.667,
		.742,
		.787
	]) {
		e.strokeStyle = "#10162036", e.lineWidth = 1 + r() * 6, e.beginPath();
		for (let r = 0; r <= n; r += 32) {
			let a = r / n * Math.PI * 4, o = t * i + Math.sin(a) * 6 + Math.sin(a * 2) * 1.2;
			r === 0 ? e.moveTo(o, r) : e.lineTo(o, r);
		}
		e.stroke();
	}
	for (let i = 70; i < n; i += 362) {
		e.fillStyle = "#c1b1843d", e.fillRect(t * .496, i, t * .007, 83);
		for (let n = 0; n < 42; n++) e.fillStyle = "#617282", e.fillRect(t * .493 + r() * 9, i + r() * 83, r() * 3, 1 + r() * 3);
	}
}
function wr(e, t, n) {
	let r = yr(501);
	e.fillStyle = "#9eb3c3", e.fillRect(0, 0, t, n);
	for (let i = 0; i < 320; i++) {
		let a = r() * t, o = r() * n, s = 4 + r() * 63, c = e.createRadialGradient(a, o, 0, a, o, s);
		c.addColorStop(0, i % 3 == 0 ? "#536d81ad" : "#c7d8e16b"), c.addColorStop(1, "#8097a300"), e.fillStyle = c, e.fillRect(a - s, o - s, s * 2, s * 2);
	}
	xr(e, t, n, r, 18);
}
function Tr(e, t, n) {
	let r = yr(219);
	e.fillStyle = "#414851", e.fillRect(0, 0, t, n);
	for (let i = 0; i * 19 < n; i++) for (let n = i % 2 ? -24 : 0; n < t; n += 48) {
		let t = i * 19, a = 74 + r() * 27;
		e.fillStyle = `rgb(${a + 9} ${a + 4} ${a + 1})`, e.fillRect(n + 1, t + 1, 46, 17), e.fillStyle = "#16171935", e.fillRect(n + 1, t + 19 - 4, 46, 2), e.fillStyle = "#eeeef127", e.fillRect(n + 1, t + 1, 46, 1);
	}
	for (let i = 0; i < t; i += 17) {
		if (r() < .65) continue;
		let t = r() * n, a = e.createLinearGradient(0, t, 0, n);
		a.addColorStop(0, "#161a2100"), a.addColorStop(1, "#1519206a"), e.fillStyle = a, e.fillRect(i, t, 4 + r() * 28, n - t);
	}
	xr(e, t, n, r, 25);
}
function Er(e, t, n, r) {
	let i = yr(301 + r), a = r !== 0, o = e.createLinearGradient(0, 0, t * .8, n);
	o.addColorStop(0, a ? "#5a4039" : "#131d2e"), o.addColorStop(.43, [
		"#283c55",
		"#e69b55",
		"#ad623a",
		"#c8aa77",
		"#8c9faa"
	][r]), o.addColorStop(1, a ? "#563e3b" : "#111c2a"), e.fillStyle = o, e.fillRect(0, 0, t, n);
	for (let r = 0; r < 5; r++) {
		let r = i() * t;
		e.fillStyle = a ? "#40282a40" : "#0318294f", e.fillRect(r, 0, 3 + i() * 14, n);
	}
	if (r >= 2) {
		e.fillStyle = "#241c255d", e.fillRect(0, 0, t, n * .47);
		for (let r = 6; r < n * .45; r += 12) e.fillStyle = "#17121752", e.fillRect(0, r, t, 1.5);
	}
	e.fillStyle = a ? "#19162478" : "#1227375c", e.fillRect(0, n * .78, t, n * .23), xr(e, t, n, i, 12);
}
function Dr(e) {
	return br(128, 128, (t, n, r) => {
		let i = [n / 2, r / 2], a = t.createRadialGradient(...i, 1, ...i, n / 2);
		if (a.addColorStop(0, e ? "#fff6dcaf" : "#ffffffaf"), a.addColorStop(.25, e ? "#fff1ce57" : "#ffffff30"), a.addColorStop(.68, e ? "#fce4bc19" : "#ffffff07"), a.addColorStop(1, "#ffffff00"), t.fillStyle = a, t.fillRect(0, 0, n, r), !e) return;
		let o = yr(124);
		t.globalCompositeOperation = "destination-out";
		for (let e = 0; e < 210; e++) t.fillStyle = `rgba(0,0,0,${.08 + o() * .55})`, t.fillRect(o() * n, o() * r, 2 + o() * 8, 1 + o() * 2);
	});
}
function Or(e, t, n, r = "#22252a", i = "#e0cda0") {
	return br(640, 190, (a, o, s) => {
		a.fillStyle = r, a.fillRect(0, 0, o, s), a.strokeStyle = "#78837b95", a.lineWidth = 3, a.strokeRect(8, 8, o - 16, s - 16), a.strokeRect(16, 16, o - 32, s - 32);
		for (let e of [24, o - 24]) {
			a.fillStyle = "#909d9a";
			for (let t of [24, s - 24]) a.fillRect(e - 2, t - 2, 4, 4);
		}
		a.fillStyle = i, a.textAlign = "center", a.font = "bold 25px monospace", a.fillText(e, o / 2, 52), a.font = "bold 54px Georgia", a.fillText(t, o / 2, 111, o - 64), a.font = "bold 23px monospace", a.fillText(n, o / 2, 151), xr(a, o, s, yr(86), 11);
	});
}
function kr() {
	let t = br(512, 1536, Cr), n = br(512, 512, wr, [1.5, 1.5]), r = br(768, 768, Tr), i = (t, n = .9, r = {}) => new e.MeshStandardMaterial({
		color: t,
		roughness: n,
		...r
	}), a = Array.from({ length: 5 }, (e, t) => {
		let n = br(96, 130, (e, n, r) => Er(e, n, r, t));
		return i(t ? "#ddd4c7" : "#849bb6", .41, {
			map: n,
			emissive: t ? "#f3c19a" : "#8bb9fa",
			emissiveIntensity: [
				.05,
				1.95,
				1.35,
				1.4,
				1.1
			][t],
			emissiveMap: n,
			metalness: .07
		});
	});
	return {
		road: i("#becbd1", .72, {
			map: t,
			bumpMap: t,
			bumpScale: .014,
			metalness: .14
		}),
		snow: i("#ecf5f8", .98, {
			map: n,
			bumpMap: n,
			bumpScale: .04
		}),
		frost: i("#a9bdcc", .94, {
			map: n,
			bumpMap: n,
			bumpScale: .021
		}),
		asphalt: i("#263039", .92),
		concrete: i("#66707a", .94),
		walls: [
			"#b7a7a5",
			"#9fadb5",
			"#a58b82",
			"#bdc4bb",
			"#a0a8b3",
			"#949196"
		].map((e) => i(e, .95, {
			map: r,
			bumpMap: r,
			bumpScale: .045
		})),
		granite: i("#545c5f", .95, {
			map: r,
			bumpMap: r,
			bumpScale: .025
		}),
		rail: i("#272d33", .64, { metalness: .43 }),
		seam: i("#151a1d", .86),
		nickel: i("#65717c", .7, { metalness: .25 }),
		wood: i("#342e2e", .92),
		awning: i("#33434b", .83),
		maroon: i("#534044", .87),
		window: a,
		amber: i("#e2be8d", .57, {
			emissive: "#ffc178",
			emissiveIntensity: 3.2
		}),
		blue: i("#9cdfff", .42, {
			emissive: "#5caeff",
			emissiveIntensity: 1.4
		}),
		red: i("#b24735", .46, {
			emissive: "#852729",
			emissiveIntensity: 1.6
		}),
		stripe: i("#797f80", .96),
		warning: i("#bb945a", .76),
		rubber: i("#161922", .96),
		vehicle: [
			i("#526f70", .42, { metalness: .3 }),
			i("#3d4658", .46, { metalness: .31 }),
			i("#6a5a58", .55, { metalness: .25 })
		],
		signs: [
			Or("SECTOR TRANSIT", "HALCYON", "NORTH STATION", "#273534", "#d2d7ba"),
			Or("LOCAL STATION", "KESTREL", "UTILITY SUPPLY", "#202c36", "#eee0b4"),
			Or("HOT DRINKS", "MOOR CAFÉ", "BAKERY & GROCERY", "#473431", "#efe0bb"),
			Or("NEIGHBORHOOD", "FARADAY", "HARDWARE", "#2a3035", "#cee1e9")
		].map((e) => i("#ddd5c0", .72, {
			map: e,
			emissive: "#989d9c",
			emissiveMap: e,
			emissiveIntensity: .78
		}))
	};
}
// src/environment/buildings.js
function Ar(e, t) {
	let n = [
		{
			side: -1,
			z: 22,
			width: 11.3,
			height: 14.4,
			tone: 1,
			front: 7.3
		},
		{
			side: -1,
			z: 7.1,
			width: 14.8,
			height: 13.6,
			tone: 0,
			front: 6.8,
			fire: !0
		},
		{
			side: -1,
			z: -9.2,
			width: 14.9,
			height: 11.8,
			tone: 2,
			front: 6.9,
			shop: 0
		},
		{
			side: -1,
			z: -26,
			width: 15,
			height: 16.9,
			tone: 3,
			front: 7.18,
			fire: !0
		},
		{
			side: -1,
			z: -44.4,
			width: 16.7,
			height: 13.3,
			tone: 2,
			front: 7.9,
			shop: 3
		},
		{
			side: -1,
			z: -62.8,
			width: 16.1,
			height: 15.4,
			tone: 4,
			front: 7.35,
			fire: !0
		},
		{
			side: -1,
			z: -79.5,
			width: 13.3,
			height: 18.6,
			tone: 1,
			front: 7.2
		},
		{
			side: -1,
			z: -99,
			width: 18.1,
			height: 25.5,
			tone: 5,
			front: 11.1
		},
		{
			side: 1,
			z: 24.4,
			width: 13.5,
			height: 16.4,
			tone: 5,
			front: 7.2
		},
		{
			side: 1,
			z: 8.4,
			width: 16.5,
			height: 12.6,
			tone: 2,
			front: 6.9,
			shop: 2,
			shopOffset: -2.4
		},
		{
			side: 1,
			z: -6.8,
			width: 12.7,
			height: 17.8,
			tone: 1,
			front: 7.1,
			fire: !0
		},
		{
			side: 1,
			z: -21.2,
			width: 14.2,
			height: 13.8,
			tone: 0,
			front: 6.92,
			shop: 1
		},
		{
			side: 1,
			z: -37.8,
			width: 15.5,
			height: 12.5,
			tone: 2,
			front: 7.7
		},
		{
			side: 1,
			z: -55.8,
			width: 16.8,
			height: 19.1,
			tone: 4,
			front: 7.4,
			fire: !0
		},
		{
			side: 1,
			z: -75.1,
			width: 16.9,
			height: 15.9,
			tone: 3,
			front: 7.3
		},
		{
			side: 1,
			z: -95,
			width: 17,
			height: 24.1,
			tone: 4,
			front: 10.6
		}
	], r = yr(7);
	for (let i of n) (i.side !== 1 || i.z !== -6.8) && jr(e, t, i, r);
	for (let [n, i, a, o] of [
		[
			-15,
			-107,
			9.2,
			33
		],
		[
			-8.1,
			-120,
			14,
			22
		],
		[
			2.2,
			-128,
			7.1,
			28
		],
		[
			12.7,
			-114,
			9.4,
			37
		],
		[
			22,
			-103,
			8,
			24
		],
		[
			-28,
			-75,
			11.8,
			25
		],
		[
			26,
			-69,
			13.2,
			24
		]
	]) {
		e.box(t.walls[4], [
			n,
			o / 2,
			i
		], [
			a,
			o,
			11
		]), e.box(t.nickel, [
			n,
			o + .3,
			i
		], [
			a + .4,
			.64,
			11.4
		]);
		for (let s = 2; s < o - 4; s += 3.25) for (let o = -a / 2 + 1.3; o < a / 2 - .5; o += 1.87) r() < .38 && e.box(t.window[r() < .6 ? 2 : 4], [
			n + o,
			s,
			i + 5.52
		], [
			.8,
			1.17,
			.065
		]);
	}
}
function jr(e, t, n, r) {
	let { side: i, z: a, width: o, height: s, tone: c, front: l, fire: u, shop: d, shopOffset: f = 0 } = n, p = t.walls[c], m = 7.4 + r() * 2.65, h = .16, g = 3.19, _ = l * i, v = (t, n, r, o, s, c = 0, l = .09, u = null) => e.box(t, [
		_ - i * c,
		r,
		a + n
	], [
		l,
		s,
		o
	], u, !0);
	e.box(p, [
		i * (l + m / 2),
		s / 2 + h,
		a
	], [
		m,
		s,
		o
	], null, !0), e.box(t.granite, [
		i * (l + m / 2),
		1.46,
		a
	], [
		m + .12,
		2.7,
		o + .11
	], null, !0), e.box(t.seam, [
		i * (l + m / 2),
		s - .04,
		a
	], [
		m + .62,
		.29,
		o + .5
	], null, !0), e.box(t.nickel, [
		i * (l + m / 2),
		s + .24,
		a
	], [
		m + .58,
		.18,
		o + .48
	], null, !0), e.box(t.snow, [
		i * (l + m / 2),
		s + .36,
		a
	], [
		m + .56,
		.13,
		o + .49
	], null, !0), e.box(t.granite, [
		i * (l + m * .8),
		s + .65,
		a + o * .21
	], [
		1.58,
		1.17,
		2.02
	]), e.box(t.snow, [
		i * (l + m * .8),
		s + 1.28,
		a + o * .21
	], [
		1.67,
		.13,
		2.11
	]), e.box(t.rail, [
		i * (l + m * .3),
		s + .71,
		a - o * .31
	], [
		.41,
		1.03,
		.45
	]), e.box(t.nickel, [
		i * (l + m * .3),
		s + 1.23,
		a - o * .31
	], [
		.62,
		.1,
		.62
	]), e.pole([
		i * (l + m * .3),
		s + 1.21,
		a - o * .31
	], [
		i * (l + m * .3),
		s + 2.15,
		a - o * .31
	], .023, t.rail), v(t.seam, 0, .35, o + .08, .39, .04, .16), v(t.nickel, 0, g, o + .32, .17, .17, .28), v(t.seam, 0, 3.31, o + .31, .081, .17, .3), v(t.snow, 0, 3.39, o + .15, .061, .17, .31), v(t.nickel, 0, s - .43, o + .15, .19, .08, .1);
	let y = Math.floor((o - .8) / 2.25), b = o / (y + 1), x = Math.floor((s - 3.83) / 2.58);
	for (let e = 1; e <= y; e++) {
		let n = e * b - o / 2, i = e === 2 || e === y - 1;
		i && o > 13 && v(p, n - b * .42, (s + g) / 2, .18, s - g - .31, .07, .18);
		for (let e = 0; e < x; e++) {
			let a = 4.29 + 2.61 * e, o = r(), s = o > .69 ? 0 : o > .48 ? 1 : o > .24 ? 2 : o > .08 ? 3 : 4, l = (c === 1 ? 1.1 : .94) + (i ? .16 : 0), u = e === 0 ? 1.45 : 1.34;
			v(t.seam, n, a, l + .18, u + .21, .025, .1), v(t.nickel, n, a, l + .065, u + .063, .07, .073), v(t.window[s], n, a, l, u - .02, .115, .041), v(t.rail, n, a, .046, u + .024, .152, .05), v(t.rail, n, a - .095, l, .035, .152, .05), v(t.granite, n, a + u * .53, l + .23, .12, .151, .17), v(t.nickel, n, a - u * .5 - .095, l + .26, .09, .17, .21), o > .22 && v(t.snow, n + .02, a - u * .5 - .042, l * .93, .027, .185, .232);
		}
		if (d == null || Math.abs(n - f) > 2.75) {
			let e = r() > .72 ? 3 : 0;
			v(t.seam, n, 1.52, 1.25, 2.24, .082, .15), v(t.window[e], n, 1.6, 1.02, 1.67, .162, .081), v(t.rail, n, 1.6, .046, 1.71, .217, .041), v(t.rail, n, 1.6, 1.02, .049, .217, .041), v(t.nickel, n, .73, 1.17, .1, .175, .21);
		}
	}
	for (let n of [-1, 1]) {
		v(t.granite, n * (o / 2 - .23), (s + h) / 2, .44, s - .28, .12, .17), v(t.nickel, n * (o / 2 - .23), s - 1.05, .52, .17, .13, .25), e.pole([
			_ - i * .13,
			.55,
			a + n * (o / 2 - .58)
		], [
			_ - i * .13,
			s - .42,
			a + n * (o / 2 - .58)
		], .04, t.rail);
		let r = a + n * (o / 2 + .03);
		for (let a = 0; a < x; a++) {
			let o = 4.51 + a * 2.57;
			for (let s = 1; s < 3; s++) {
				let c = _ + i * (m / 3 * s);
				e.box(t.seam, [
					c,
					o,
					r
				], [
					1.09,
					1.44,
					.12
				]), e.box(t.window[(a + s) % 5 == 0 ? 2 : 0], [
					c,
					o,
					r + n * .066
				], [
					.93,
					1.3,
					.034
				]), e.box(t.nickel, [
					c,
					o - .79,
					r + n * .063
				], [
					1.24,
					.098,
					.23
				]);
			}
		}
	}
	d != null && Mr(e, t, n, v), u && Nr(e, t, n, x);
}
function Mr(e, t, n, r) {
	let { side: i, front: a, z: o, shop: s, shopOffset: c = 0 } = n, l = o + c, u = a * i, d = s === 2 ? t.maroon : t.awning, f = s === 0 ? 4.92 : 4.3;
	r(t.seam, c, 1.5, 5.13, 2.59, .11, .18), r(t.wood, c, 1.63, 4.86, 2.36, .207, .113), r(t.rail, c, 1.42, 4.8, 2.24, .254, .102);
	for (let e of [
		-1.58,
		-.77,
		.76,
		1.59
	]) {
		let n = c + e;
		r(t.window[s === 1 ? 3 : 1], n, 1.7, .72, 1.62, .322, .047), r(t.seam, n, 1.23, .75, .061, .351, .046), r(t.wood, n, .63, .72, .49, .326, .073), r(t.nickel, n, .875, .81, .061, .363, .107);
	}
	r(t.window[2], c, 1.51, .63, 1.77, .324, .042), r(t.rail, c, 1.1, .69, .069, .362, .055), r(t.nickel, c + .23, 1.13, .055, .19, .397, .069), r(t.window[1], c, 2.52, 4.47, .24, .329, .051), r(t.seam, c, 2.67, 4.48, .04, .362, .068), r(t.nickel, c, .28, 4.91, .14, .46, .62), r(t.snow, c, .357, 4.36, .035, .43, .36), r(t.rail, c, 3.34, f + .2, 1.01, .32, .3), r(t.nickel, c, 3.34, f + .09, .92, .463, .071), r(t.signs[s], c, 3.34, f, .84, .513, .071), r(t.snow, c, 3.85, f + .17, .093, .42, .27), e.box(d, [
		u - i * .57,
		2.85,
		l
	], [
		1.18,
		.079,
		5.05
	], [
		0,
		0,
		i * .13
	], !0), e.box(t.frost, [
		u - i * .57,
		2.912,
		l
	], [
		1.155,
		.052,
		5.09
	], [
		0,
		0,
		i * .13
	], !0), e.box(d, [
		u - i * 1.15,
		2.747,
		l
	], [
		.046,
		.19,
		5.05
	], null, !0);
	for (let n of [-2.17, 2.17]) e.pole([
		u - i * .1,
		2.42,
		l + n
	], [
		u - i * .94,
		2.757,
		l + n
	], .035, t.rail), e.box(t.rail, [
		u - i * .37,
		2.06,
		l + n
	], [
		.14,
		.25,
		.09
	]), e.box(t.amber, [
		u - i * .42,
		2.07,
		l + n
	], [
		.11,
		.12,
		.112
	]);
	if (e.box(t.amber, [
		u - i * .53,
		2.751,
		l
	], [
		.086,
		.038,
		4.24
	]), s === 0 || s === 1) {
		let n = l + (s === 0 ? 1 : -1) * 2.66;
		e.box(t.rail, [
			u - i * .74,
			2.58,
			n
		], [
			1.23,
			.06,
			.072
		]), e.box(t.rail, [
			u - i * 1.02,
			2.246,
			n
		], [
			.84,
			.58,
			.11
		]), e.box(t.signs[s], [
			u - i * 1.02,
			2.246,
			n
		], [
			.755,
			.49,
			.121
		]), e.box(t.snow, [
			u - i * 1.02,
			2.555,
			n
		], [
			.89,
			.043,
			.16
		]);
	}
}
function Nr(e, t, n, r) {
	let { side: i, z: a, front: o } = n, s = i * (o - .11), c = i * (o - .99), l = a + 2.7;
	for (let n = 0; n < r; n++) {
		let a = 3.77 + n * 2.62, u = 2.9;
		e.box(t.rail, [
			(s + c) / 2,
			a,
			l
		], [
			1.02,
			.091,
			u
		]), e.box(t.frost, [
			i * (o - .46),
			a + .062,
			l - .21
		], [
			.49,
			.031,
			2.28
		]), e.pole([
			c,
			a + .84,
			l - u / 2
		], [
			c,
			a + .84,
			l + u / 2
		], .035, t.rail), e.pole([
			c,
			a + .41,
			l - u / 2
		], [
			c,
			a + .41,
			l + u / 2
		], .022, t.rail);
		for (let n = 0; n <= 7; n++) {
			let r = l - u / 2 + n * u / 7;
			e.pole([
				c,
				a + .04,
				r
			], [
				c,
				a + .85,
				r
			], .027, t.rail);
		}
		for (let n of [-1, 1]) e.pole([
			s,
			a + .81,
			l + n * u / 2
		], [
			c,
			a + .81,
			l + n * u / 2
		], .024, t.rail), e.pole([
			s,
			a - .46,
			l + n * u * .35
		], [
			c,
			a - .035,
			l + n * u * .35
		], .035, t.rail);
		if (n === r - 1) continue;
		let d = n % 2 ? 1 : -1, f = l - d * 1.18, p = l + d * 1.18;
		for (let n of [c, c + i * .53]) e.pole([
			n,
			a + .05,
			f
		], [
			n,
			a + 2.62,
			p
		], .052, t.rail), e.pole([
			n,
			a + .81,
			f
		], [
			n,
			a + 3.36,
			p
		], .029, t.rail);
		for (let n = 1; n <= 11; n++) {
			let r = n / 12, o = f + (p - f) * r;
			e.box(t.rail, [
				c + i * .24,
				a + 2.62 * r,
				o
			], [
				.57,
				.043,
				.2
			]);
		}
	}
}
// node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js
var Pr = new C();
function Fr(e, t, n, r, i, a) {
	let o = 2 * Math.PI * i / 4, s = Math.max(a - 2 * i, 0), c = Math.PI / 4;
	Pr.copy(t), Pr[r] = 0, Pr.normalize();
	let l = .5 * o / (o + s), u = 1 - Pr.angleTo(e) / c;
	return Math.sign(Pr[n]) === 1 ? u * l : s / (o + s) + l + l * (1 - u);
}
var Ir = class e extends t {
	constructor(e = 1, t = 1, n = 1, r = 2, i = .1) {
		let a = r * 2 + 1;
		if (i = Math.min(e / 2, t / 2, n / 2, i), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			segments: r,
			radius: i
		}, a === 1) return;
		let o = this.toNonIndexed();
		this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
		let s = new C(), c = new C(), l = new C(e, t, n).divideScalar(2).subScalar(i), u = this.attributes.position.array, d = this.attributes.normal.array, f = this.attributes.uv.array, p = u.length / 6, m = new C(), h = .5 / a;
		for (let r = 0, a = 0; r < u.length; r += 3, a += 2) switch (s.fromArray(u, r), c.copy(s), c.x -= Math.sign(c.x) * h, c.y -= Math.sign(c.y) * h, c.z -= Math.sign(c.z) * h, c.normalize(), u[r + 0] = l.x * Math.sign(s.x) + c.x * i, u[r + 1] = l.y * Math.sign(s.y) + c.y * i, u[r + 2] = l.z * Math.sign(s.z) + c.z * i, d[r + 0] = c.x, d[r + 1] = c.y, d[r + 2] = c.z, Math.floor(r / p)) {
			case 0:
				m.set(1, 0, 0), f[a + 0] = Fr(m, c, "z", "y", i, n), f[a + 1] = 1 - Fr(m, c, "y", "z", i, t);
				break;
			case 1:
				m.set(-1, 0, 0), f[a + 0] = 1 - Fr(m, c, "z", "y", i, n), f[a + 1] = 1 - Fr(m, c, "y", "z", i, t);
				break;
			case 2:
				m.set(0, 1, 0), f[a + 0] = 1 - Fr(m, c, "x", "z", i, e), f[a + 1] = Fr(m, c, "z", "x", i, n);
				break;
			case 3:
				m.set(0, -1, 0), f[a + 0] = 1 - Fr(m, c, "x", "z", i, e), f[a + 1] = 1 - Fr(m, c, "z", "x", i, n);
				break;
			case 4:
				m.set(0, 0, 1), f[a + 0] = 1 - Fr(m, c, "x", "y", i, e), f[a + 1] = 1 - Fr(m, c, "y", "x", i, t);
				break;
			case 5: m.set(0, 0, -1), f[a + 0] = Fr(m, c, "x", "y", i, e), f[a + 1] = 1 - Fr(m, c, "y", "x", i, t);
		}
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.segments, t.radius);
	}
}, Lr = [
	{
		x: -3.39,
		z: -1.7,
		width: 2.02,
		length: 4.63
	},
	{
		x: 3.51,
		z: -13.8,
		width: 2.06,
		length: 4.57
	},
	{
		x: -3.52,
		z: -30.2,
		width: 2.09,
		length: 5.23
	},
	{
		x: 3.48,
		z: -55.8,
		width: 2.09,
		length: 4.48
	},
	{
		x: 3.71,
		z: -37.1,
		width: 1.98,
		length: 1.07
	}
];
function Rr(t, n) {
	let r = yr(84021), i = new e.PlaneGeometry(9.74, 37);
	for (let e of [
		11.5,
		-25.5,
		-62.5,
		-99.5
	]) {
		let r = t.mesh(i, n.road, [
			0,
			.002,
			e
		], [
			-Math.PI / 2,
			0,
			0
		]);
		r.receiveShadow = !0;
	}
	for (let e of [-1, 1]) {
		for (let r = 0; r < 15; r++) {
			let i = 25.1 - 9.8 * r;
			t.box(n.concrete, [
				e * 6.38,
				.025,
				i
			], [
				2.99,
				.274,
				9.8
			], null, !0), t.box(n.snow, [
				e * 6.34,
				.166,
				i
			], [
				2.91,
				.051,
				9.8
			], null, !0), t.box(n.frost, [
				e * 4.947,
				.1,
				i
			], [
				.286,
				.212,
				9.8
			], null, !0);
		}
		for (let i = 30; i > -113; i -= 1.22) {
			if (t.box(n.seam, [
				e * 5.77,
				.191,
				i
			], [
				1.79,
				.006,
				.012
			]), r() > .34) {
				let a = .05 + r() * .18, o = .39 + r() * .66;
				t.drift(r() > .2 ? n.snow : n.frost, [
					e * (4.91 + r() * .21),
					.145,
					i
				], [
					o,
					a,
					.72 + r() * 1.4
				], [
					0,
					r() * .45,
					0
				]);
			}
			r() > .4 && t.drift(n.frost, [
				e * (4.45 + r() * .39),
				.024,
				i + .44
			], [
				.12 + r() * .32,
				.05,
				.39 + r() * .87
			], [
				0,
				r() * .68,
				0
			]), r() > .76 && t.drift(n.snow, [
				e * (6.91 + r() * .31),
				.225,
				i
			], [
				.47 + r() * .35,
				.11 + r() * .13,
				1 + r() * .75
			], [
				0,
				r() * .2,
				0
			]);
		}
	}
	for (let e of [
		3.45,
		-36.9,
		-69.45
	]) for (let i = 0; i < 10; i++) {
		let a = -4.21 + i * .934, o = i % 3 == 1 ? n.frost : n.stripe;
		t.box(o, [
			a,
			.013,
			e
		], [
			.43,
			.017,
			1.63
		], [
			0,
			r() * .04 - .018,
			0
		], !0), r() > .41 && t.drift(n.frost, [
			a + r() * .21 - .105,
			.022,
			e + r() * 1.66 - .8
		], [
			.16,
			.014 + r() * .011,
			.2 + r() * .49
		], [
			0,
			r() * .4,
			0
		]);
	}
	let a = new e.PlaneGeometry(1, 1), o = Dr(!0), s = Dr(!1), c = (t, n) => new e.MeshBasicMaterial({
		color: t,
		map: o,
		transparent: !0,
		depthWrite: !1,
		opacity: n,
		blending: e.AdditiveBlending,
		polygonOffset: !0,
		polygonOffsetFactor: -1,
		toneMapped: !1
	}), l = c("#ffbe86", .47), u = c("#8bc5ff", .22);
	function d(e, n, r, i, o, s = .023) {
		let c = t.mesh(a, o, [
			e,
			s,
			n
		], [
			-Math.PI / 2,
			0,
			0
		]);
		c.scale.set(r, i, 1), c.renderOrder = 1;
	}
	let f = new e.SpriteMaterial({
		color: "#ffc384",
		map: s,
		transparent: !0,
		opacity: .53,
		depthWrite: !1,
		blending: e.AdditiveBlending,
		toneMapped: !1
	});
	function p(n, r, i, a) {
		let o = new e.Sprite(f);
		o.position.set(n, r, i), o.scale.set(a, a, 1), t.group.add(o);
	}
	for (let [r, i] of [
		[-1, 9.5],
		[1, 1],
		[-1, -9.8],
		[1, -17.5],
		[-1, -28.6],
		[1, -38.6],
		[-1, -49.3],
		[1, -60.4],
		[-1, -71.3],
		[1, -81.8],
		[-1, -94.1]
	]) if (zr(t, n, r, i), d(r * 3.4, i - 2.05, 6.8, 11.8, l), d(r * 4.7, i + .17, 3.1, 5.4, l), p(r * 3.913, 5.24, i - .145, 3.39), i >= -38.7) {
		let n = new e.PointLight("#ffb779", 43, 15.5, 2);
		n.position.set(r * 3.91, 5.25, i - .13), t.group.add(n);
	}
	for (let [n, r] of [
		[-6.05, -9.2],
		[6.05, -21.2],
		[6.05, 6],
		[-7.07, -44.4]
	]) if (d(.77 * n, r, 5.1, 8.2, l), d(.99 * n, r, 3.8, 5.9, l, .201), p(n, 2.11, r + 1.98, 1.24), p(n, 2.11, r - 1.98, 1.24), r > -23) {
		let i = new e.PointLight("#ffd49a", 23, 8.8, 2);
		i.position.set(n, 2.46, r), t.group.add(i);
	}
	Lr.slice(0, 4).forEach(({ x: e, z: r, length: i }, a) => {
		Br(t, n, e, r, i, a), d(e, a % 2 ? r - i * .53 : r + i * .53, 2.3, 4.5, a % 2 ? u : l);
	}), Vr(t, n, p), Hr(t, n, -5.8, -8.9), Hr(t, n, 6.12, -16.2), Hr(t, n, -5.85, 9.6), Ur(t, n, 5.44, -21.7), Ur(t, n, -5.58, -10.9);
	for (let [e, i, a] of [
		[
			5.79,
			8.9,
			1.16
		],
		[
			-5.94,
			2.95,
			.87
		],
		[
			5.62,
			-8.9,
			.89
		],
		[
			-5.96,
			-16.3,
			1.18
		],
		[
			5.87,
			-30.2,
			.97
		],
		[
			-5.8,
			-50.2,
			.88
		],
		[
			5.74,
			-61.9,
			1.13
		]
	]) Wr(t, n, e, i, a, r);
	for (let [e, r] of [
		[-5.45, -3.7],
		[5.58, -1.01],
		[-5.61, -20.71],
		[5.35, -18.49],
		[-5.55, -36.2],
		[5.23, -43.3],
		[5.45, -57.41]
	]) t.box(n.rail, [
		e,
		.49,
		r
	], [
		.47,
		.66,
		.52
	]), t.box(n.nickel, [
		e,
		.81,
		r
	], [
		.54,
		.053,
		.59
	]), t.drift(n.snow, [
		e,
		.856,
		r
	], [
		.48,
		.087,
		.53
	], [
		0,
		.2,
		0
	]), t.box(n.seam, [
		e,
		.64,
		r + .268
	], [
		.38,
		.14,
		.028
	]);
	for (let [e, r] of [
		[-4.34, .43],
		[4.33, -12.12],
		[-4.29, -11.42],
		[4.34, -34.37]
	]) {
		t.box(n.nickel, [
			e,
			.032,
			r
		], [
			.38,
			.037,
			.72
		], null, !0);
		for (let i = 0; i < 5; i++) t.box(n.seam, [
			e,
			.053,
			r - .28 + i * .13
		], [
			.329,
			.016,
			.052
		], null, !0);
	}
	let m = [
		2.04,
		.026,
		5.46
	];
	t.cylinder(n.seam, m, [
		.65,
		.035,
		.65
	]), t.cylinder(n.nickel, [
		m[0],
		.051,
		m[2]
	], [
		.54,
		.016,
		.54
	]);
	for (let e of [
		-2,
		-1,
		0,
		1,
		2
	]) t.box(n.rail, [
		m[0] + e * .083,
		.062,
		m[2]
	], [
		.022,
		.006,
		.35 - Math.abs(e) * .048
	]);
}
function zr(e, t, n, r) {
	let i = n * 5.105, a = n * 3.897;
	e.box(t.granite, [
		i,
		.277,
		r
	], [
		.61,
		.226,
		.61
	]), e.cylinder(t.rail, [
		i,
		.536,
		r
	], [
		.36,
		.43,
		.36
	]), e.cylinder(t.nickel, [
		i,
		.734,
		r
	], [
		.24,
		.08,
		.24
	]), e.pole([
		i,
		.762,
		r
	], [
		i,
		4.76,
		r
	], .074, t.rail), e.pole([
		i,
		1.03,
		r
	], [
		i,
		2.34,
		r
	], .107, t.rail), e.cylinder(t.nickel, [
		i,
		2.35,
		r
	], [
		.242,
		.12,
		.242
	]);
	let o = [
		[
			i,
			4.75,
			r
		],
		[
			n * 5.07,
			4.98,
			r
		],
		[
			n * 4.96,
			5.2,
			r
		],
		[
			n * 4.75,
			5.34,
			r
		],
		[
			n * 4.48,
			5.404,
			r
		],
		[
			n * 4.23,
			5.426,
			r
		],
		[
			a,
			5.425,
			r
		]
	];
	for (let n = 1; n < o.length; n++) e.pole(o[n - 1], o[n], .068, t.rail);
	e.box(t.rail, [
		a,
		5.435,
		r
	], [
		.59,
		.16,
		.38
	], [
		0,
		0,
		n * .1
	]), e.box(t.amber, [
		a - n * .034,
		5.334,
		r - .022
	], [
		.454,
		.061,
		.287
	], [
		0,
		0,
		n * .1
	]), e.box(t.frost, [
		a,
		5.523,
		r
	], [
		.58,
		.042,
		.33
	], [
		0,
		0,
		n * .1
	]), e.box(t.nickel, [
		i,
		1.3,
		r + .095
	], [
		.142,
		.32,
		.041
	]);
}
function Br(e, t, n, r, i, a) {
	let o = a % 2 ? -1 : 1, s = i / 4.58, c = (e, t, i) => [
		n + e * o,
		t,
		r + i * s * o
	], l = t.vehicle[a % 3], u = (t, n, r, i, a = !1) => {
		let o = e.mesh(new Ir(r[0], r[1], r[2] * s, 3, i), t, c(...n));
		return a && (o.receiveShadow = !0), o;
	};
	u(t.seam, [
		0,
		.435,
		0
	], [
		1.88,
		.28,
		4.45
	], .12), u(l, [
		0,
		.724,
		.043
	], [
		1.84,
		.57,
		4.51
	], .2, !0), u(l, [
		0,
		.99,
		-1.405
	], [
		1.73,
		.12,
		1.1
	], .083), u(t.window[0], [
		0,
		1.126,
		.23
	], [
		1.69,
		.58,
		2.61
	], .18), u(l, [
		0,
		1.473,
		.397
	], [
		1.58,
		.16,
		2.23
	], .081, !0), u(t.frost, [
		0,
		1.562,
		.411
	], [
		1.5,
		.085,
		2.17
	], .041, !0), u(t.frost, [
		0,
		1.077,
		-1.31
	], [
		1.65,
		.053,
		.94
	], .024), u(t.frost, [
		0,
		.999,
		1.864
	], [
		1.62,
		.069,
		.49
	], .032);
	for (let n of [-1, 1]) {
		for (let r of [-1.39, 1.45]) e.cylinder(t.rubber, c(n * .868, .337, r), [
			.66,
			.265,
			.66
		], [
			0,
			0,
			Math.PI / 2
		]), e.cylinder(t.nickel, c(n * 1.009, .336, r), [
			.347,
			.048,
			.347
		], [
			0,
			0,
			Math.PI / 2
		]), e.cylinder(t.seam, c(n * 1.036, .336, r), [
			.122,
			.018,
			.122
		], [
			0,
			0,
			Math.PI / 2
		]), e.drift(t.frost, c(n * .893, .106, r + .1), [
			.39,
			.13,
			.73
		], [
			0,
			.15 * n,
			0
		]);
		e.box(l, c(n * .841, 1.087, .518), [
			.071,
			.55,
			.084
		]), e.box(l, c(n * .842, 1.087, -.27), [
			.071,
			.55,
			.074
		]), e.box(l, c(n * .843, 1.087, 1.14), [
			.071,
			.49,
			.108
		]), e.box(t.rail, c(n * .864, .75, .21), [
			.026,
			.032,
			2.17 * s
		]), e.box(t.nickel, c(n * .881, .841, .739), [
			.028,
			.047,
			.153
		]), e.box(t.nickel, c(n * .881, .841, -.172), [
			.028,
			.047,
			.153
		]), e.box(t.rail, c(n * .988, 1.031, -.829), [
			.28,
			.13,
			.21
		]), e.box(a % 2 ? t.warning : t.red, c(n * .72, .826, 2.259), [
			.331,
			.178,
			.09
		]), e.box(t.frost, c(n * .72, .82, -2.206), [
			.34,
			.137,
			.071
		]);
	}
	if (e.box(t.seam, c(0, .487, 2.263), [
		1.75,
		.122,
		.12
	]), e.box(t.nickel, c(0, .672, 2.309), [
		.42,
		.132,
		.057
	]), e.box(t.rail, c(0, .492, -2.268), [
		1.69,
		.136,
		.114
	]), a === 2) {
		u(t.frost, [
			0,
			1.52,
			.411
		], [
			1.41,
			.23,
			2.13
		], .112);
		for (let n of [-1, 1]) e.box(t.rail, c(n * .629, 1.665, .38), [
			.069,
			.071,
			1.47
		]);
	}
}
function Vr(e, t, n) {
	for (let [r, i] of [[-1, -35.95], [1, -39.49]]) {
		let a = r * 4.93;
		e.pole([
			a,
			.19,
			i
		], [
			a,
			4.67,
			i
		], .08, t.rail), e.pole([
			a,
			4.65,
			i
		], [
			r * .76,
			4.65,
			i + .06
		], .059, t.nickel), e.box(t.rail, [
			r * .85,
			4.33,
			i + .043
		], [
			.36,
			.79,
			.29
		]);
		for (let [n, a] of [
			[0, t.red],
			[1, t.seam],
			[2, t.seam]
		]) {
			let o = 4.6 - n * .244;
			e.cylinder(a, [
				r * .85,
				o,
				i + .203
			], [
				.176,
				.032,
				.176
			], [
				Math.PI / 2,
				0,
				0
			]), e.box(t.rail, [
				r * .85,
				o + .1,
				i + .249
			], [
				.235,
				.057,
				.193
			], [
				.25,
				0,
				0
			]);
		}
		n(r * .85, 4.6, i + .225, 1.08), e.box(t.rail, [
			a,
			2.64,
			i + .101
		], [
			.27,
			.45,
			.25
		]), e.box(t.red, [
			a,
			2.69,
			i + .249
		], [
			.17,
			.164,
			.061
		]), e.box(t.seam, [
			a,
			2.53,
			i + .249
		], [
			.17,
			.132,
			.061
		]);
	}
	for (let n of [
		0,
		1,
		2
	]) {
		let r = -37.15 + n * .39;
		e.box(t.nickel, [
			3.57,
			.36,
			r
		], [
			1.64,
			.235,
			.24
		], [
			.05,
			.04,
			.01
		]), e.box(t.rail, [
			3.02,
			.205,
			r
		], [
			.135,
			.4,
			.138
		]), e.box(t.rail, [
			4.09,
			.205,
			r
		], [
			.135,
			.4,
			.138
		]);
		for (let n of [
			3,
			3.4,
			3.8,
			4.2
		]) e.box(t.warning, [
			n,
			.39,
			r + .138
		], [
			.143,
			.142,
			.022
		], [
			0,
			0,
			-.35
		]);
		e.drift(t.snow, [
			3.65,
			.497,
			r
		], [
			1.27,
			.104,
			.24
		], [
			0,
			.02,
			0
		]);
	}
	for (let n of [
		-16,
		-29.8,
		-49
	]) for (let r of [6.86, 7.28]) for (let i = 0; i < 12; i++) {
		let a = -7.1 + i * 14.2 / 12, o = a + 14.2 / 12;
		e.pole([
			a,
			r - .84 * (1 - (a / 7.1) ** 2),
			n
		], [
			o,
			r - .84 * (1 - (o / 7.1) ** 2),
			n
		], .014, t.rail);
	}
}
function Hr(e, t, n, r) {
	let i = Math.sign(n);
	for (let a of [-1, 1]) {
		let o = r + a * .91;
		e.box(t.rail, [
			n,
			.316,
			o
		], [
			.084,
			.395,
			.09
		]), e.box(t.rail, [
			n + i * .28,
			.56,
			o
		], [
			.095,
			.79,
			.094
		], [
			0,
			0,
			i * .09
		]), e.box(t.rail, [
			n + i * .09,
			.4,
			o
		], [
			.56,
			.088,
			.122
		]), e.drift(t.frost, [
			n,
			.203,
			o
		], [
			.3,
			.066,
			.27
		], [
			0,
			.26,
			0
		]);
	}
	for (let a = 0; a < 5; a++) e.box(t.wood, [
		n + i * (-.23 + a * .101),
		.488,
		r
	], [
		.085,
		.05,
		2.1
	]);
	for (let a = 0; a < 3; a++) e.box(t.wood, [
		n + i * (.281 + .012 * a),
		.66 + .143 * a,
		r
	], [
		.055,
		.117,
		2.11
	]);
	e.box(t.frost, [
		n + i * .1,
		.52,
		r - .26
	], [
		.251,
		.052,
		1.28
	]), e.box(t.frost, [
		n + i * .306,
		1,
		r + .498
	], [
		.053,
		.032,
		1.06
	]);
}
function Ur(e, t, n, r) {
	let i = Math.sign(n);
	e.box(t.granite, [
		n,
		.45,
		r
	], [
		.52,
		.55,
		.47
	]), e.box(t.rail, [
		n,
		1.29,
		r
	], [
		.232,
		1.81,
		.67
	]), e.box(t.nickel, [
		n - i * .158,
		1.69,
		r
	], [
		.117,
		.9,
		.73
	]), e.box(t.window[4], [
		n - i * .224,
		1.67,
		r
	], [
		.033,
		.77,
		.62
	]), e.box(t.blue, [
		n - i * .241,
		1.92,
		r
	], [
		.026,
		.019,
		.51
	]), e.box(t.frost, [
		n,
		2.21,
		r
	], [
		.31,
		.07,
		.75
	]), e.box(t.amber, [
		n - i * .143,
		1.21,
		r + .149
	], [
		.069,
		.062,
		.098
	]);
	for (let i of [-.39, .43]) e.drift(t.snow, [
		n,
		.215,
		r + i
	], [
		.56,
		.101,
		.61
	], [
		0,
		.12,
		0
	]);
}
function Wr(e, t, n, r, i, a) {
	e.box(t.seam, [
		n,
		.174,
		r
	], [
		.84,
		.074,
		.84
	]), e.box(t.granite, [
		n,
		.208,
		r
	], [
		.74,
		.077,
		.74
	]), e.drift(t.frost, [
		n,
		.264,
		r
	], [
		.71,
		.118,
		.75
	], [
		0,
		a(),
		0
	]);
	let o = [
		[
			n,
			.205,
			r
		],
		[
			n - .067 * i,
			1.32 * i,
			r + .149
		],
		[
			n + .087 * i,
			2.54 * i,
			r - .013
		],
		[
			n - .27 * i,
			3.42 * i,
			r + .184
		],
		[
			n - .15 * i,
			4.36 * i,
			r + .24
		]
	];
	for (let n = 1; n < o.length; n++) e.pole(o[n - 1], o[n], [
		.121,
		.082,
		.061,
		.038
	][n - 1] * i, t.wood, .82);
	for (let n = 0; n < 19; n++) {
		let r = n % 3 + 1, s = o[r], c = n * 2.399963, l = (.7 + a() * .93) * i * (1.12 - r * .12), u = [Math.cos(c), Math.sin(c)], d = [
			s[0] + u[0] * l * .49,
			s[1] + (.31 + a() * .6) * i,
			s[2] + u[1] * l * .55
		], f = [
			s[0] + u[0] * l,
			d[1] + (.4 + a() * .53) * i,
			s[2] + u[1] * l
		], p = [
			d[0] + l * (u[1] * .28 + u[0] * .19),
			d[1] + (.45 + a() * .52) * i,
			d[2] + l * (-u[0] * .29 + u[1] * .19)
		];
		if (e.pole(s, d, .048 * i, t.wood, .82), e.pole(d, f, .021 * i, t.wood, .68), e.pole(d, p, .017 * i, t.wood, .65), n % 3 != 1) {
			let n = [
				s[0],
				s[1] + .042,
				s[2]
			], r = [
				d[0],
				d[1] + .039,
				d[2]
			];
			e.pole(n, r, .016 * i, t.frost, .74);
		}
	}
}
// src/environment/ruins.js
function Gr() {
	let e = vr(), t = kr(), n = yr(1956), r = [], i = (e, t, n, i, a) => r.push({
		x: e,
		z: t,
		width: n,
		length: i,
		height: a
	});
	Ar(e, t), Rr(e, t), e.box(t.asphalt, [
		0,
		-.09,
		54
	], [
		18,
		.16,
		51
	]);
	for (let [n, r, i, a] of [
		[
			-10,
			38,
			9,
			14
		],
		[
			10,
			40,
			8,
			11
		],
		[
			-6,
			55,
			13,
			18
		],
		[
			9,
			60,
			14,
			23
		],
		[
			0,
			73,
			14,
			12
		]
	]) {
		e.box(t.walls[3], [
			n,
			a / 2,
			r
		], [
			i,
			a,
			10
		]), e.box(t.frost, [
			n,
			a + .08,
			r
		], [
			i + .24,
			.17,
			10.25
		]);
		for (let o = 2; o < a - 1; o += 2.8) for (let a = -i / 2 + 1; a < i / 2 - .3; a += 2.3) e.box(t.window[(Math.floor(o + a) + 12) % 5], [
			n + a,
			o,
			r - 5.06
		], [
			1.05,
			1.5,
			.09
		]);
	}
	Lr.forEach(({ x: e, z: t, width: n, length: r }) => i(e, t, n, r, 1.55));
	for (let [e, t] of [
		[-5.8, -8.9],
		[6.12, -16.2],
		[-5.85, 9.6],
		[5.44, -21.7],
		[-5.58, -10.9]
	]) i(e, t, 1.2, 2.3, 1.6);
	i(-13, -27, 12, 110, 25), i(13, 11.5, 12, 24, 25), i(13, -46, 12, 69, 25), i(16, -6.25, 1, 13, 11);
	for (let n of [-.8, -11.7]) e.box(t.walls[3], [
		11.2,
		2.3,
		n
	], [
		9.3,
		4.6,
		.54
	]), i(11.2, n, 9.3, .54, 4.6);
	e.box(t.granite, [
		11.5,
		.025,
		-6.25
	], [
		10,
		.12,
		11.1
	]), e.box(t.walls[1], [
		16,
		4.9,
		-6.25
	], [
		.72,
		9.8,
		11.8
	]);
	function a(r, a, o) {
		for (let s = 0; s < 4; s++) {
			let c = a + s * 2.6, l = s === 2 ? 2.7 : s === 1 ? 5.9 : 8 + n() * 2;
			for (let a of [0, 3.2]) {
				let s = r + o * a;
				e.box(t.concrete, [
					s,
					l / 2,
					c
				], [
					.46,
					l,
					.48
				]), i(s, c, .5, .5, l);
				for (let r of [-1, 1]) e.pole([
					s + r * .13,
					l - .1,
					c
				], [
					s + r * .18,
					l + .42 + n() * .55,
					c + .13
				], .035, t.rail);
			}
			s !== 2 && (e.box(t.granite, [
				r + o * 1.58,
				3.34,
				c + .34
			], [
				3.67,
				.44,
				1.44
			], [
				.055 * s,
				0,
				.035
			]), e.box(t.frost, [
				r + o * 1.58,
				3.57,
				c + .34
			], [
				3.67,
				.045,
				1.42
			], [
				.055 * s,
				0,
				.035
			])), (s === 0 || s === 3) && e.box(t.granite, [
				r + o * 1.6,
				l - .42,
				c
			], [
				3.76,
				.55,
				.61
			]);
		}
	}
	a(7.25, -10.28, 1), a(-7.15, -30, -1);
	for (let [r, a, o] of [
		[
			4.9,
			-.8,
			1.25
		],
		[
			-4.8,
			-12.6,
			1.3
		],
		[
			8.2,
			-9.7,
			1.3
		],
		[
			-2.9,
			-24,
			1.5
		],
		[
			4.3,
			-40,
			1.2
		]
	]) {
		for (let i = 0; i < 32; i++) {
			let s = n() * Math.PI * 2, c = n() * o, l = r + Math.sin(s) * c, u = a + Math.cos(s) * c, d = .15 + n() * .48, f = d * .62;
			e.drift(i % 4 ? t.concrete : t.frost, [
				l,
				.08 + f * .43,
				u
			], [
				d * 1.7,
				f,
				d
			], [
				n() * .55,
				s,
				n() * .5
			]);
		}
		i(r, a, o * 1.15, o * 1.15, .62);
	}
	for (let r of [-1, 1]) {
		let i = r < 0 ? 6 : 4.2, a = r * (7 - i / 2);
		e.box(t.granite, [
			a,
			5.85,
			-17
		], [
			i,
			.48,
			2.24
		], [
			0,
			0,
			r * .055
		]), e.box(t.snow, [
			a,
			6.11,
			-17
		], [
			i,
			.06,
			2.2
		], [
			0,
			0,
			r * .055
		]);
		for (let a of [-1, 1]) {
			let o = -17 + a;
			e.pole([
				r * 7,
				7.19,
				o
			], [
				r * (7 - i),
				6.9,
				o
			], .073, t.warning);
			for (let n = 0; n < i; n += 1.14) e.pole([
				r * (7 - n),
				5.99,
				o
			], [
				r * (7 - n),
				7.14 - n * .04,
				o
			], .037, t.rail);
			for (let a = 0; a < 3; a++) e.pole([
				r * (7 - i + .34),
				5.86,
				o + a * .13
			], [
				r * (7 - i - .47 - n() * .5),
				5.3 - n() * .7,
				o + a * .13
			], .035, t.rail);
		}
	}
	return e.box(t.warning, [
		-2.9,
		.43,
		-24
	], [
		2.5,
		.75,
		.62
	], [
		0,
		.23,
		.12
	]), {
		object: e.finish(),
		solids: r
	};
}
function Kr(e, t, n) {
	return e < -6.53 || e > 15.2 || t < -66 || t > 18 || n.some((n) => Math.abs(e - n.x) < n.width / 2 + .24 && Math.abs(t - n.z) < n.length / 2 + .24);
}
function qr(e, t, n, r = .14) {
	let i = 1;
	for (let a of n) {
		let n = 0, o = i;
		for (let [i, s, c] of [
			[
				"x",
				a.x - a.width / 2 - r,
				a.x + a.width / 2 + r
			],
			[
				"z",
				a.z - a.length / 2 - r,
				a.z + a.length / 2 + r
			],
			[
				"y",
				-.35,
				a.height + r
			]
		]) {
			let r = t[i] - e[i], a = e[i];
			if (Math.abs(r) < 1e-5) {
				if (a < s || a > c) {
					o = -1;
					break;
				}
				continue;
			}
			let l = (s - a) / r, u = (c - a) / r;
			if (n = Math.max(n, Math.min(l, u)), o = Math.min(o, Math.max(l, u)), n > o) break;
		}
		n <= o && (i = n);
	}
	return i;
}
// src/crew.js
var Jr = {
	inh3nu: "inh3nu-material-preview.glb",
	eno3d: "eno3d-assembled.glb"
}, Yr = (e) => new URL("../assets/" + e, document.baseURI).href;
function Xr() {
	let e = new c(), t = new ee(), n = /* @__PURE__ */ new Map(), i = document.createElement("canvas");
	i.width = i.height = 96;
	let a = i.getContext("2d"), o = a.createRadialGradient(48, 48, 1, 48, 48, 47);
	o.addColorStop(0, "rgba(24,28,28,.55)"), o.addColorStop(.48, "rgba(24,28,28,.29)"), o.addColorStop(1, "rgba(24,28,28,0)"), a.fillStyle = o, a.fillRect(0, 0, 96, 96);
	let s = new p(new _(1.18, .83), new m({
		map: new r(i),
		transparent: !0,
		depthWrite: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -2
	}));
	s.rotation.x = -Math.PI / 2, s.position.y = .038, e.add(s);
	let l, u, f, h, g, v, y, x = 0, S = !1, w = new b(), ie = new b(), ae = new b(), oe = new b(), se = new C(), T = new C(), E = new C(), D = new b();
	function ce(e) {
		return n.has(e) || (l ??= t.loadAsync(Yr("quaternius-ual.glb")).catch((e) => {
			throw l = null, e;
		}), n.set(e, Promise.all([t.loadAsync(Yr(Jr[e])), l]).then(([t, n]) => ({
			rig: te(t, n, [], e),
			key: e
		})).catch((t) => {
			throw n.delete(e), t;
		}))), n.get(e);
	}
	function le() {
		S &&= (g.quaternion.copy(w), v.quaternion.copy(ie), !1);
	}
	function ue({ rig: t, key: n }) {
		le(), u && e.remove(u.object), u = t, f = n, e.add(t.object), h = null, g = t.object.getObjectByName("enoR_LeftUpperArm"), v = t.object.getObjectByName("enoR_LeftLowerArm"), y = t.object.getObjectByName("enoR_LeftHand"), t.equip(re(n)), t.cables?.reset(), document.querySelector("#identity").textContent = ne[n].alias + " / " + ne[n].name;
		try {
			localStorage.setItem("endfield.city.crew", n);
		} catch {}
	}
	function de(t, n, r, i, a) {
		t.getWorldPosition(se), n.getWorldPosition(T).sub(se).normalize(), E.set(r, i, a).applyQuaternion(e.quaternion).normalize(), D.setFromUnitVectors(T, E), t.getWorldQuaternion(ae).premultiply(D), t.parent.getWorldQuaternion(oe).invert(), t.quaternion.slerp(ae.premultiply(oe), x), t.updateWorldMatrix(!1, !0);
	}
	function fe(e, t, n) {
		if (!u) return;
		le();
		let r = t > 3 ? "Jog_Fwd_Loop" : t > .13 ? "Walk_Loop" : "Idle_Loop";
		if (r !== h) {
			let e = u.preview.modes.findIndex((e) => e.clip.name === r);
			e >= 0 && u.preview.choose(e), h = r;
		}
		u.preview.advance(e), x = d.damp(x, +!!n, 9, e), x > .002 && g && v && y && (w.copy(g.quaternion), ie.copy(v.quaternion), S = !0, de(g, v, .56, -.48, .67), de(v, y, -.68, .64, .36)), u.cables?.update(e);
	}
	return {
		group: e,
		prepare: ce,
		activate: ue,
		update: fe,
		get id() {
			return f;
		},
		get wrist() {
			return y;
		},
		get preview() {
			return u?.preview;
		},
		equip(e) {
			u?.equip(e);
		},
		palette(e) {
			return u?.palette?.(e);
		},
		resetClock() {
			u?.cables?.reset();
		},
		reset() {},
		turn() {},
		draw() {}
	};
}
// node_modules/three/examples/jsm/renderers/CSS3DRenderer.js
var Zr = new C(), Qr = new b(), $r = new C(), ei = class extends h {
	constructor(e = document.createElement("div")) {
		super(), this.isCSS3DObject = !0, this.element = e, this.element.style.position = "absolute", this.element.style.pointerEvents = "auto", this.element.style.userSelect = "none", this.element.setAttribute("draggable", !1), this.addEventListener("removed", function() {
			this.traverse(function(e) {
				e.element && e.element instanceof e.element.ownerDocument.defaultView.Element && e.element.parentNode !== null && e.element.remove();
			});
		});
	}
	copy(e, t) {
		return super.copy(e, t), this.element = e.element.cloneNode(!0), this;
	}
}, ti = new f(), ni = new f(), ri = class {
	constructor(e = {}) {
		let t = this, n, r, i, a, o = {
			camera: { style: "" },
			objects: /* @__PURE__ */ new WeakMap()
		}, s = e.element === void 0 ? document.createElement("div") : e.element;
		s.style.overflow = "hidden", this.domElement = s;
		let c = document.createElement("div");
		c.style.transformOrigin = "0 0", c.style.pointerEvents = "none", s.appendChild(c);
		let l = document.createElement("div");
		l.style.transformStyle = "preserve-3d", c.appendChild(l), this.getSize = function() {
			return {
				width: n,
				height: r
			};
		}, this.render = function(e, t) {
			let s = t.projectionMatrix.elements[5] * a;
			t.view && t.view.enabled ? (c.style.transform = `translate( ${-t.view.offsetX * (n / t.view.width)}px, ${-t.view.offsetY * (r / t.view.height)}px )`, c.style.transform += `scale( ${t.view.fullWidth / t.view.width}, ${t.view.fullHeight / t.view.height} )`) : c.style.transform = "", e.matrixWorldAutoUpdate === !0 && e.updateMatrixWorld(), t.parent === null && t.matrixWorldAutoUpdate === !0 && t.updateMatrixWorld();
			let f, p;
			t.isOrthographicCamera && (f = -(t.right + t.left) / 2, p = (t.top + t.bottom) / 2);
			let h = t.view && t.view.enabled ? t.view.height / t.view.fullHeight : 1, g = t.isOrthographicCamera ? `scale( ${h} )scale(` + s + ")translate(" + u(f) + "px," + u(p) + "px)" + d(t.matrixWorldInverse) : `scale( ${h} )translateZ(` + s + "px)" + d(t.matrixWorldInverse), _ = (t.isPerspectiveCamera ? "perspective(" + s + "px) " : "") + g + "translate(" + i + "px," + a + "px)";
			o.camera.style !== _ && (l.style.transform = _, o.camera.style = _), m(e, e, t, g);
		}, this.setSize = function(e, t) {
			n = e, r = t, i = n / 2, a = r / 2, s.style.width = e + "px", s.style.height = t + "px", c.style.width = e + "px", c.style.height = t + "px", l.style.width = e + "px", l.style.height = t + "px";
		};
		function u(e) {
			return Math.abs(e) < 1e-10 ? 0 : e;
		}
		function d(e) {
			let t = e.elements;
			return "matrix3d(" + u(t[0]) + "," + u(-t[1]) + "," + u(t[2]) + "," + u(t[3]) + "," + u(t[4]) + "," + u(-t[5]) + "," + u(t[6]) + "," + u(t[7]) + "," + u(t[8]) + "," + u(-t[9]) + "," + u(t[10]) + "," + u(t[11]) + "," + u(t[12]) + "," + u(-t[13]) + "," + u(t[14]) + "," + u(t[15]) + ")";
		}
		function f(e) {
			let t = e.elements;
			return "translate(-50%,-50%)" + ("matrix3d(" + u(t[0]) + "," + u(t[1]) + "," + u(t[2]) + "," + u(t[3]) + "," + u(-t[4]) + "," + u(-t[5]) + "," + u(-t[6]) + "," + u(-t[7]) + "," + u(t[8]) + "," + u(t[9]) + "," + u(t[10]) + "," + u(t[11]) + "," + u(t[12]) + "," + u(t[13]) + "," + u(t[14]) + "," + u(t[15]) + ")");
		}
		function p(e) {
			e.isCSS3DObject && (e.element.style.display = "none");
			for (let t = 0, n = e.children.length; t < n; t++) p(e.children[t]);
		}
		function m(e, n, r, i) {
			if (e.visible === !1) p(e);
			else {
				if (e.isCSS3DObject) {
					let i = e.layers.test(r.layers) === !0, a = e.element;
					if (a.style.display = i === !0 ? "" : "none", i === !0) {
						e.onBeforeRender(t, n, r);
						let i;
						e.isCSS3DSprite ? (ti.copy(r.matrixWorldInverse), ti.transpose(), e.rotation2D !== 0 && ti.multiply(ni.makeRotationZ(e.rotation2D)), e.matrixWorld.decompose(Zr, Qr, $r), ti.setPosition(Zr), ti.scale($r), ti.elements[3] = 0, ti.elements[7] = 0, ti.elements[11] = 0, ti.elements[15] = 1, i = f(ti)) : i = f(e.matrixWorld);
						let s = o.objects.get(e);
						if (s === void 0 || s.style !== i) {
							a.style.transform = i;
							let t = { style: i };
							o.objects.set(e, t);
						}
						a.parentNode !== l && l.appendChild(a), e.onAfterRender(t, n, r);
					}
				}
				for (let t = 0, a = e.children.length; t < a; t++) m(e.children[t], n, r, i);
			}
		}
	}
};
// src/projector.js
function ii(e, t) {
	let r = document.querySelector("#street"), i = document.querySelector("#link"), s = new ri({ element: document.querySelector("#projection") }), c = new S(), d = document.createElement("div"), f = document.createElement("iframe");
	f.title = "腕部投影 · 角色配装", d.append(f);
	let h = new ei(d);
	c.add(h), h.visible = !1;
	let g = new n().setAttribute("position", new o(/* @__PURE__ */ new Float32Array(6), 3)), _ = new l(g, new u({
		color: 16767542,
		transparent: !0,
		opacity: .87,
		toneMapped: !1
	}));
	_.frustumCulled = !1;
	let v = new p(new x(.026, .038, 32), new m({
		color: 16767542,
		side: a,
		toneMapped: !1
	})), y = new S();
	y.add(_, v), y.visible = !1;
	let w = new C(), ee = new C(), te = new C(), ne = new C(), re = new C(), ie = new b(), ae = new C(0, 1, 0), oe = !1, se = !1, T = 0, E = 0, D = 0, ce = matchMedia("(prefers-reduced-motion: reduce)"), le = {
		get actor() {
			return e.id;
		},
		get open() {
			return oe;
		},
		character: e,
		close: () => ue(!1)
	};
	f.loadoutSession = le;
	function ue(t) {
		e.id && t !== oe && (oe = t, h.visible = t, y.visible = t, t && !se && (f.src = "../index.html?wrist=1", se = !0), t ? (D = performance.now(), le.wake?.()) : (d.style.visibility = "hidden", r.focus({ preventScroll: !0 })), r.classList.toggle("projecting", t), i.querySelector("span").textContent = t ? "收起腕部配装" : "展开腕部配装", i.setAttribute("aria-expanded", String(t)));
	}
	function de(n, r, i) {
		if ((T !== r || E !== i) && (s.setSize(r, i), T = r, E = i), !oe) {
			d.style.visibility = "hidden";
			return;
		}
		d.style.visibility = "visible";
		let a = r / i < .83, o = a ? 500 : 1200, l = a ? 740 : 760;
		f.style.width = o + "px", f.style.height = l + "px", d.style.width = o + "px", d.style.height = l + "px", n.updateMatrixWorld(), e.wrist.getWorldPosition(w);
		let u = Math.tan(n.fov * Math.PI / 360), p = r / i, m = Math.max(.55, -re.copy(w).applyMatrix4(n.matrixWorldInverse).z - .23), _ = Math.min(a ? .93 : .7, o / l * (a ? .79 : .82) / p), y = a ? 0 : .1, b = a ? .025 : .055, x = _ * p * l / o, S = 1;
		for (let e of [
			-1,
			0,
			1
		]) for (let r of [
			-1,
			0,
			1
		]) ee.set((y + e * _) * u * p * m, (b + r * x) * u * m, -m).applyMatrix4(n.matrixWorld), S = Math.min(S, qr(n.position, ee, t, .025));
		let C = Math.max(.19, m * S - .05);
		ne.set(y * u * p * C, b * u * C, -C).applyMatrix4(n.matrixWorld);
		let se = 1 - (1 - (ce.matches ? 1 : Math.min(1, (performance.now() - D) / 360))) ** 3;
		h.position.lerpVectors(w, ne, se), h.quaternion.copy(n.quaternion).multiply(ie.setFromAxisAngle(ae, a ? -.025 : -.13)), h.scale.setScalar(2 * _ * u * p * C / o * (.035 + .965 * se)), d.style.opacity = String(se), h.updateMatrixWorld(), te.set(-o * .46, -l * .31, 0).applyMatrix4(h.matrixWorld);
		let le = g.attributes.position;
		le.setXYZ(0, w.x, w.y, w.z), le.setXYZ(1, te.x, te.y, te.z), le.needsUpdate = !0, v.position.copy(w), v.quaternion.copy(n.quaternion), s.render(c, n);
	}
	return {
		effects: y,
		set: ue,
		update: de,
		get open() {
			return oe;
		}
	};
}
// src/app.jsx
document.querySelector("#street");
var ai = document.querySelector("#world"), oi = document.querySelector("#loading"), si = document.querySelector("#link"), ci = document.querySelector("#heading"), j = /* @__PURE__ */ new Set(), li = {
	yaw: 0,
	pitch: .035,
	drag: null
}, ui = (e, t) => Math.atan2(Math.sin(t - e), Math.cos(t - e));
function di(e) {
	function t() {
		si.disabled || (j.clear(), li.drag = null, e.set(!e.open));
	}
	si.onclick = t;
	function n(n) {
		n.ctrlKey || n.altKey || n.metaKey || (n.code === "KeyE" || n.code === "Escape" && e.open ? (n.preventDefault(), n.repeat || t()) : !e.open && /^(Key[WASD]|Shift(Left|Right)|Arrow(Left|Right|Up|Down))$/.test(n.code) && (n.preventDefault(), j.add(n.code)));
	}
	let r = (e) => j.delete(e.code), i = () => {
		j.clear(), li.drag = null;
	};
	function a(t) {
		!e.open && t.button === 0 && (li.drag = {
			id: t.pointerId,
			x: t.clientX,
			y: t.clientY
		}, ai.setPointerCapture(t.pointerId));
	}
	function o(e) {
		let t = li.drag;
		t && t.id === e.pointerId && (li.yaw -= (e.clientX - t.x) * .004, li.pitch = d.clamp(li.pitch + (e.clientY - t.y) * .003, -.29, .33), t.x = e.clientX, t.y = e.clientY);
	}
	let s = () => {
		li.drag = null;
	};
	window.addEventListener("keydown", n), window.addEventListener("keyup", r), window.addEventListener("blur", i), document.addEventListener("visibilitychange", i), ai.addEventListener("pointerdown", a), ai.addEventListener("pointermove", o), ai.addEventListener("lostpointercapture", s);
	let c = document.querySelector("#pad"), l = (t) => {
		let n = t.target.closest("button");
		n && !e.open && (t.preventDefault(), n.setPointerCapture(t.pointerId), j.add(n.dataset.key));
	}, u = (e) => {
		j.delete(e.target.dataset.key);
	};
	return c.addEventListener("pointerdown", l), c.addEventListener("lostpointercapture", u), () => {
		si.onclick = null, i(), window.removeEventListener("keydown", n), window.removeEventListener("keyup", r), window.removeEventListener("blur", i), document.removeEventListener("visibilitychange", i), ai.removeEventListener("pointerdown", a), ai.removeEventListener("pointermove", o), ai.removeEventListener("lostpointercapture", s), c.removeEventListener("pointerdown", l), c.removeEventListener("lostpointercapture", u);
	};
}
function fi() {
	let e = yr(2016), t = [];
	for (let n = 0; n < 980; n++) t.push((e() - .5) * 34, e() * 15, (e() - .5) * 38);
	let r = new n().setAttribute("position", new o(t, 3));
	return new v(r, new y({
		color: 15265255,
		size: .028,
		transparent: !0,
		opacity: .62,
		depthWrite: !1
	}));
}
function pi() {
	let { scene: e, gl: t } = Ut(), n = (0, O.useMemo)(Gr, []), r = (0, O.useMemo)(Xr, []), a = (0, O.useMemo)(() => ii(r, n.solids), [r, n]), o = (0, O.useMemo)(fi, []), c = (0, O.useMemo)(() => ({
		player: new C(-.85, 0, 5.8),
		velocity: new C(),
		wish: new C(),
		heading: Math.PI,
		cameraAim: new C(),
		cameraWish: new C(),
		look: new C(),
		origin: new C(),
		openBlend: 0,
		lastBearing: -1,
		first: !0
	}), []);
	return (0, O.useEffect)(() => {
		e.background = new i("#9aa8ad"), e.fog = new s("#969fa2", .026);
		let n = new w(), o = new g(t), c = o.fromScene(n, .05);
		e.environment = c.texture, e.environmentIntensity = .35, n.dispose(), o.dispose();
		let l = di(a), u = !1;
		async function d() {
			let e = "inh3nu";
			try {
				localStorage.getItem("endfield.city.crew") === "eno3d" && (e = "eno3d");
			} catch {}
			try {
				let t = await r.prepare(e);
				if (u) return;
				if (r.activate(t), e === "eno3d") {
					let e;
					try {
						e = localStorage.getItem("endfield.eno3d.palette");
					} catch {}
					e && await r.palette(e);
				}
				si.disabled = !1, oi.replaceChildren();
			} catch (e) {
				oi.textContent = "无法载入巡线角色 · " + e.message;
				let t = document.createElement("button");
				t.textContent = "重试", t.onclick = d, oi.append(t);
			}
		}
		return d(), () => {
			u = !0, l(), c.dispose();
		};
	}, [
		e,
		t,
		r,
		a
	]), Wt(({ camera: e, size: t }, i) => {
		let s = c, l = Math.min(.08, i), u = a.open, f = t.width / t.height < .83;
		s.openBlend = d.damp(s.openBlend, +!!u, 7, l), u || (li.yaw += (+j.has("ArrowLeft") - j.has("ArrowRight")) * l * 1.65);
		let p = Math.sin(li.yaw), m = Math.cos(li.yaw), h = Number(j.has("KeyD")) - Number(j.has("KeyA")), g = Number(j.has("KeyW") || j.has("ArrowUp")) - Number(j.has("KeyS") || j.has("ArrowDown")), _ = j.has("ShiftLeft") || j.has("ShiftRight") ? 4.1 : 1.85;
		s.wish.set(h * m - g * p, 0, -g * m - h * p).normalize().multiplyScalar(_), s.velocity.lerp(s.wish, 1 - Math.exp(-l * 13)), (u || !r.id || s.velocity.lengthSq() < .001) && s.velocity.set(0, 0, 0);
		let v = s.player.x, y = s.player.z;
		Kr(v + s.velocity.x * l, y, n.solids) || (s.player.x += s.velocity.x * l), Kr(s.player.x, y + s.velocity.z * l, n.solids) || (s.player.z += s.velocity.z * l);
		let b = s.player.x - v, x = s.player.z - y, S = Math.hypot(b, x) / Math.max(l, 1e-4);
		S > .12 && (s.heading += ui(s.heading, Math.atan2(b, x)) * (1 - Math.exp(-l * 12)));
		let C = Math.abs(s.player.x) > 4.96 && Math.abs(s.player.x) < 7 ? .17 : .015;
		r.group.position.set(s.player.x, d.damp(r.group.position.y, C, 15, l), s.player.z), r.group.rotation.y = s.heading, r.update(l, S, u);
		let w = s.openBlend, ee = li.yaw + ui(li.yaw, s.heading + .58) * w, te = Math.cos(ee), ne = Math.sin(ee), re = (f ? .16 : .39) * (1 - w) - w * (f ? .06 : .32), ie = (f ? 3.65 : 3.4) + w * .31;
		s.origin.copy(r.group.position), s.origin.y += 1.35, s.cameraWish.copy(s.origin), s.cameraWish.x += ne * ie + te * re, s.cameraWish.z += te * ie - ne * re, s.cameraWish.y += .58 + li.pitch * 2;
		let ae = qr(s.origin, s.cameraWish, n.solids, .18);
		s.cameraWish.lerpVectors(s.origin, s.cameraWish, Math.max(.045, ae - .025)), s.cameraAim.copy(s.origin), s.cameraAim.x += te * re - ne * (1 - w) * 1.8, s.cameraAim.z -= ne * re + te * (1 - w) * 1.8, s.cameraAim.y -= .09 + li.pitch * 2.4, s.first &&= (e.position.copy(s.cameraWish), s.look.copy(s.cameraAim), !1);
		let oe = 1 - Math.exp(-l * 12);
		e.position.lerp(s.cameraWish, oe), ae = qr(s.origin, e.position, n.solids, .14), ae < 1 && e.position.lerpVectors(s.origin, e.position, Math.max(.03, ae - .015)), s.look.lerp(s.cameraAim, oe), e.lookAt(s.look), a.update(e, t.width, t.height), o.position.copy(s.player);
		let se = o.geometry.attributes.position;
		for (let e = 0; e < se.count; e++) {
			let t = se.getY(e) - l * (.4 + e % 5 * .085);
			se.setY(e, t < 0 ? 15 : t);
		}
		se.needsUpdate = !0;
		let T = Math.round(d.euclideanModulo(-li.yaw * 180 / Math.PI, 360)) % 360;
		s.lastBearing !== T && (ci.value = [
			"N",
			"NE",
			"E",
			"SE",
			"S",
			"SW",
			"W",
			"NW"
		][Math.round(T / 45) % 8] + " · " + String(T).padStart(3, "0") + "°", s.lastBearing = T);
	}), /* @__PURE__ */ (0, k.jsxs)(k.Fragment, { children: [
		/* @__PURE__ */ (0, k.jsx)("hemisphereLight", { args: [
			"#faf1df",
			"#80909b",
			1.52
		] }),
		/* @__PURE__ */ (0, k.jsx)("directionalLight", {
			color: "#fff0c8",
			intensity: 2.65,
			position: [
				-9,
				13,
				-15
			]
		}),
		/* @__PURE__ */ (0, k.jsx)("directionalLight", {
			color: "#bfd7e6",
			intensity: .78,
			position: [
				3,
				5,
				7
			]
		}),
		/* @__PURE__ */ (0, k.jsx)("primitive", { object: n.object }),
		/* @__PURE__ */ (0, k.jsx)("primitive", { object: r.group }),
		/* @__PURE__ */ (0, k.jsx)("primitive", { object: a.effects }),
		/* @__PURE__ */ (0, k.jsx)("primitive", { object: o })
	] });
}
(0, we.createRoot)(ai).render(/* @__PURE__ */ (0, k.jsx)(gr, {
	camera: {
		fov: 49,
		near: .035,
		far: 170
	},
	dpr: [1, 1.5],
	gl: {
		antialias: !0,
		alpha: !1,
		powerPreference: "high-performance"
	},
	children: /* @__PURE__ */ (0, k.jsx)(pi, {})
}));
