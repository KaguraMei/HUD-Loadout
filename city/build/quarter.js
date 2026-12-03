import * as e from "three";
import { AnimationClip as t, Box3 as n, BufferGeometry as r, CanvasTexture as i, Color as a, DoubleSide as o, Float32BufferAttribute as s, FogExp2 as c, Group as l, Layers as u, Line as d, Line3 as f, LineBasicMaterial as p, MathUtils as m, Matrix4 as h, Mesh as g, MeshBasicMaterial as _, Object3D as v, PMREMGenerator as y, Plane as b, PlaneGeometry as x, Points as S, PointsMaterial as ee, Quaternion as C, Ray as te, RingGeometry as ne, Scene as re, Sphere as ie, Triangle as ae, Vector3 as w } from "three";
import { RoomEnvironment as oe } from "hud/vendor/RoomEnvironment.js";
import { GLTFLoader as se } from "hud/vendor/loaders/GLTFLoader.js";
import { mountAvatar as T } from "hud/avatar.js";
import { catalogs as E, loadEquipment as ce } from "hud/equipment.js";
// \0rolldown/runtime.js
var le = Object.create, ue = Object.defineProperty, de = Object.getOwnPropertyDescriptor, D = Object.getOwnPropertyNames, O = Object.getPrototypeOf, fe = Object.prototype.hasOwnProperty, pe = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), me = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = D(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !fe.call(e, s) && s !== n && ue(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = de(t, s)) || r.enumerable
	});
	return e;
}, he = (e, t, n) => (n = e == null ? {} : le(O(e)), me(t || !e || !e.__esModule || !fe.call(e, "default") ? ue(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), ge = /* @__PURE__ */ pe(((e) => {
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
	function ee() {}
	var C = {
		H: null,
		A: null,
		T: null,
		S: null
	}, te = Object.prototype.hasOwnProperty;
	function ne(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function re(e, t) {
		return ne(e.type, t, e.props);
	}
	function ie(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ae(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var w = /\/+/g;
	function oe(e, t) {
		return typeof e == "object" && e && e.key != null ? ae("" + e.key) : t.toString(36);
	}
	function se(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(ee, ee) : (e.status = "pending", e.then(function(t) {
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
		if (c) return o = o(e), c = a === "" ? "." + oe(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(w, "$&/") + "/"), T(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ie(o) && (o = re(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(w, "$&/") + "/") + c)), r.push(o)), 1;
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
	function ce(e) {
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
	var le = typeof reportError == "function" ? reportError : function(e) {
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
	}, ue = {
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
			if (!ie(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = ue, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = C, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return C.H.useMemoCache(e);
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
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !te.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return ne(e.type, i, r);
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
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) te.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return ne(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ie, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ce
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = C.T, n = {};
		C.T = n;
		try {
			var r = e(), i = C.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ee, le);
		} catch (e) {
			le(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), C.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return C.H.useCacheRefresh();
	}, e.use = function(e) {
		return C.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return C.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return C.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return C.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return C.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return C.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return C.H.useEffectEvent(e);
	}, e.useId = function() {
		return C.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return C.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return C.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return C.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return C.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return C.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return C.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return C.H.useRef(e);
	}, e.useState = function(e) {
		return C.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return C.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return C.H.useTransition();
	}, e.version = "19.2.8";
})), _e = /* @__PURE__ */ pe(((e, t) => {
	t.exports = ge();
})), ve = /* @__PURE__ */ pe(((e) => {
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
			if (n(c) !== null) m = !0, S || (S = !0, ie());
			else {
				var t = n(l);
				t !== null && oe(x, t.startTime - e);
			}
		}
	}
	var S = !1, ee = -1, C = 5, te = -1;
	function ne() {
		return g ? !0 : !(e.unstable_now() - te < C);
	}
	function re() {
		if (g = !1, S) {
			var t = e.unstable_now();
			te = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(ee), ee = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ne());) {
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
				i ? ie() : S = !1;
			}
		}
	}
	var ie;
	if (typeof y == "function") ie = function() {
		y(re);
	};
	else if (typeof MessageChannel < "u") {
		var ae = new MessageChannel(), w = ae.port2;
		ae.port1.onmessage = re, ie = function() {
			w.postMessage(null);
		};
	} else ie = function() {
		_(re, 0);
	};
	function oe(t, n) {
		ee = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : C = 0 < e ? Math.floor(1e3 / e) : 5;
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ee), ee = -1) : h = !0, oe(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, ie()))), r;
	}, e.unstable_shouldYield = ne, e.unstable_wrapCallback = function(e) {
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
})), ye = /* @__PURE__ */ pe(((e, t) => {
	t.exports = ve();
})), be = /* @__PURE__ */ pe(((e) => {
	var t = _e();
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
})), xe = /* @__PURE__ */ pe(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = be();
})), Se = /* @__PURE__ */ pe(((e) => {
	var t = ye(), n = _e(), r = xe();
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
	var f = Object.assign, p = Symbol.for("react.element"), m = Symbol.for("react.transitional.element"), h = Symbol.for("react.portal"), g = Symbol.for("react.fragment"), _ = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), y = Symbol.for("react.consumer"), b = Symbol.for("react.context"), x = Symbol.for("react.forward_ref"), S = Symbol.for("react.suspense"), ee = Symbol.for("react.suspense_list"), C = Symbol.for("react.memo"), te = Symbol.for("react.lazy"), ne = Symbol.for("react.activity"), re = Symbol.for("react.memo_cache_sentinel"), ie = Symbol.iterator;
	function ae(e) {
		return typeof e != "object" || !e ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var w = Symbol.for("react.client.reference");
	function oe(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === w ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case g: return "Fragment";
			case v: return "Profiler";
			case _: return "StrictMode";
			case S: return "Suspense";
			case ee: return "SuspenseList";
			case ne: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case h: return "Portal";
			case b: return e.displayName || "Context";
			case y: return (e._context.displayName || "Context") + ".Consumer";
			case x:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case C: return t = e.displayName || null, t === null ? oe(e.type) || "Memo" : t;
			case te:
				t = e._payload, e = e._init;
				try {
					return oe(e(t));
				} catch {}
		}
		return null;
	}
	var se = Array.isArray, T = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, E = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, le = [], ue = -1;
	function de(e) {
		return { current: e };
	}
	function D(e) {
		0 > ue || (e.current = le[ue], le[ue] = null, ue--);
	}
	function O(e, t) {
		ue++, le[ue] = e.current, e.current = t;
	}
	var fe = de(null), pe = de(null), me = de(null), he = de(null);
	function ge(e, t) {
		switch (O(me, t), O(pe, e), O(fe, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Wd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Wd(t), e = Gd(t, e);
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
		D(fe), O(fe, e);
	}
	function ve() {
		D(fe), D(pe), D(me);
	}
	function be(e) {
		e.memoizedState !== null && O(he, e);
		var t = fe.current, n = Gd(t, e.type);
		t !== n && (O(pe, e), O(fe, n));
	}
	function Se(e) {
		pe.current === e && (D(fe), D(pe)), he.current === e && (D(he), Qf._currentValue = ce);
	}
	var Ce, we;
	function Te(e) {
		if (Ce === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Ce = t && t[1] || "", we = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Ce + e + we;
	}
	var Ee = !1;
	function De(e, t) {
		if (!e || Ee) return "";
		Ee = !0;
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
			Ee = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Te(n) : "";
	}
	function Oe(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Te(e.type);
			case 16: return Te("Lazy");
			case 13: return e.child !== t && t !== null ? Te("Suspense Fallback") : Te("Suspense");
			case 19: return Te("SuspenseList");
			case 0:
			case 15: return De(e.type, !1);
			case 11: return De(e.type.render, !1);
			case 1: return De(e.type, !0);
			case 31: return Te("Activity");
			default: return "";
		}
	}
	function ke(e) {
		try {
			var t = "", n = null;
			do
				t += Oe(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var k = Object.prototype.hasOwnProperty, Ae = t.unstable_scheduleCallback, A = t.unstable_cancelCallback, je = t.unstable_shouldYield, Me = t.unstable_requestPaint, Ne = t.unstable_now, Pe = t.unstable_getCurrentPriorityLevel, Fe = t.unstable_ImmediatePriority, Ie = t.unstable_UserBlockingPriority, Le = t.unstable_NormalPriority, Re = t.unstable_LowPriority, ze = t.unstable_IdlePriority, Be = t.log, Ve = t.unstable_setDisableYieldValue, He = null, Ue = null;
	function We(e) {
		if (typeof Be == "function" && Ve(e), Ue && typeof Ue.setStrictMode == "function") try {
			Ue.setStrictMode(He, e);
		} catch {}
	}
	var Ge = Math.clz32 ? Math.clz32 : Je, Ke = Math.log, qe = Math.LN2;
	function Je(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Ke(e) / qe | 0) | 0;
	}
	var Ye = 256, Xe = 262144, Ze = 4194304;
	function Qe(e) {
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
	function $e(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Qe(n))) : i = Qe(o) : i = Qe(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Qe(n))) : i = Qe(o)) : i = Qe(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function et(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function tt(e, t) {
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
	function nt() {
		var e = Ze;
		return Ze <<= 1, !(Ze & 62914560) && (Ze = 4194304), e;
	}
	function rt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function it(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function at(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ge(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && ot(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function ot(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ge(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function st(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ge(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function ct(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : lt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function lt(e) {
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
	function ut(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function dt() {
		var e = E.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function ft(e, t) {
		var n = E.p;
		try {
			return E.p = e, t();
		} finally {
			E.p = n;
		}
	}
	var pt = Math.random().toString(36).slice(2), j = "__reactFiber$" + pt, mt = "__reactProps$" + pt, ht = "__reactContainer$" + pt, gt = "__reactEvents$" + pt, _t = "__reactListeners$" + pt, vt = "__reactHandles$" + pt, yt = "__reactResources$" + pt, bt = "__reactMarker$" + pt;
	function xt(e) {
		delete e[j], delete e[mt], delete e[gt], delete e[_t], delete e[vt];
	}
	function St(e) {
		var t = e[j];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ht] || n[j]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[j]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ct(e) {
		if (e = e[j] || e[ht]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function wt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Tt(e) {
		var t = e[yt];
		return t ||= e[yt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Et(e) {
		e[bt] = !0;
	}
	var Dt = /* @__PURE__ */ new Set(), Ot = {};
	function kt(e, t) {
		At(e, t), At(e + "Capture", t);
	}
	function At(e, t) {
		for (Ot[e] = t, e = 0; e < t.length; e++) Dt.add(t[e]);
	}
	var jt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Mt = {}, Nt = {};
	function Pt(e) {
		return k.call(Nt, e) ? !0 : k.call(Mt, e) ? !1 : jt.test(e) ? Nt[e] = !0 : (Mt[e] = !0, !1);
	}
	function Ft(e, t, n) {
		if (Pt(t)) {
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
	function It(e, t, n) {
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
	function Lt(e, t, n, r) {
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
	function M(e) {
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
	function Rt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function zt(e, t, n) {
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
	function Bt(e) {
		if (!e._valueTracker) {
			var t = Rt(e) ? "checked" : "value";
			e._valueTracker = zt(e, t, "" + e[t]);
		}
	}
	function Vt(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Rt(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function Ht(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Ut = /[\n"\\]/g;
	function Wt(e) {
		return e.replace(Ut, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Gt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + M(t)) : e.value !== "" + M(t) && (e.value = "" + M(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : qt(e, o, M(n)) : qt(e, o, M(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + M(s) : e.removeAttribute("name");
	}
	function Kt(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Bt(e);
				return;
			}
			n = n == null ? "" : "" + M(n), t = t == null ? n : "" + M(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Bt(e);
	}
	function qt(e, t, n) {
		t === "number" && Ht(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Jt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + M(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Yt(e, t, n) {
		t != null && (t = "" + M(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + M(n);
	}
	function Xt(e, t, n, r) {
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
		n = M(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Bt(e);
	}
	function Zt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Qt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function $t(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Qt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function en(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && $t(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && $t(e, o, t[o]);
	}
	function tn(e) {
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
	var nn = /* @__PURE__ */ new Map([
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
	]), rn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function an(e) {
		return rn.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function on() {}
	var sn = null;
	function cn(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var ln = null, un = null;
	function dn(e) {
		var t = Ct(e);
		if (t && (e = t.stateNode)) {
			var n = e[mt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Gt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Wt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[mt] || null;
								if (!a) throw Error(i(90));
								Gt(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Vt(r);
					}
					break a;
				case "textarea":
					Yt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Jt(e, !!n.multiple, t, !1);
			}
		}
	}
	var fn = !1;
	function pn(e, t, n) {
		if (fn) return e(t, n);
		fn = !0;
		try {
			return e(t);
		} finally {
			if (fn = !1, (ln !== null || un !== null) && (Eu(), ln && (t = ln, e = un, un = ln = null, dn(t), e))) for (t = 0; t < e.length; t++) dn(e[t]);
		}
	}
	function mn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[mt] || null;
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
	var hn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, gn = !1;
	if (hn) try {
		var _n = {};
		Object.defineProperty(_n, "passive", { get: function() {
			gn = !0;
		} }), window.addEventListener("test", _n, _n), window.removeEventListener("test", _n, _n);
	} catch {
		gn = !1;
	}
	var vn = null, yn = null, bn = null;
	function xn() {
		if (bn) return bn;
		var e, t = yn, n = t.length, r, i = "value" in vn ? vn.value : vn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return bn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Sn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Cn() {
		return !0;
	}
	function wn() {
		return !1;
	}
	function Tn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Cn : wn, this.isPropagationStopped = wn, this;
		}
		return f(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Cn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Cn);
			},
			persist: function() {},
			isPersistent: Cn
		}), t;
	}
	var En = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Dn = Tn(En), On = f({}, En, {
		view: 0,
		detail: 0
	}), kn = Tn(On), An, jn, Mn, Nn = f({}, On, {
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
		getModifierState: Wn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== Mn && (Mn && e.type === "mousemove" ? (An = e.screenX - Mn.screenX, jn = e.screenY - Mn.screenY) : jn = An = 0, Mn = e), An);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : jn;
		}
	}), Pn = Tn(Nn), Fn = Tn(f({}, Nn, { dataTransfer: 0 })), In = Tn(f({}, On, { relatedTarget: 0 })), Ln = Tn(f({}, En, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Rn = Tn(f({}, En, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), zn = Tn(f({}, En, { data: 0 })), Bn = {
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
	}, Vn = {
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
	}, Hn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Un(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = Hn[e]) ? !!t[e] : !1;
	}
	function Wn() {
		return Un;
	}
	var Gn = Tn(f({}, On, {
		key: function(e) {
			if (e.key) {
				var t = Bn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Sn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Vn[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Wn,
		charCode: function(e) {
			return e.type === "keypress" ? Sn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Sn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Kn = Tn(f({}, Nn, {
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
	})), qn = Tn(f({}, On, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Wn
	})), Jn = Tn(f({}, En, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Yn = Tn(f({}, Nn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), Xn = Tn(f({}, En, {
		newState: 0,
		oldState: 0
	})), Zn = [
		9,
		13,
		27,
		32
	], Qn = hn && "CompositionEvent" in window, $n = null;
	hn && "documentMode" in document && ($n = document.documentMode);
	var er = hn && "TextEvent" in window && !$n, tr = hn && (!Qn || $n && 8 < $n && 11 >= $n), nr = " ", rr = !1;
	function ir(e, t) {
		switch (e) {
			case "keyup": return Zn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function ar(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var or = !1;
	function sr(e, t) {
		switch (e) {
			case "compositionend": return ar(t);
			case "keypress": return t.which === 32 ? (rr = !0, nr) : null;
			case "textInput": return e = t.data, e === nr && rr ? null : e;
			default: return null;
		}
	}
	function cr(e, t) {
		if (or) return e === "compositionend" || !Qn && ir(e, t) ? (e = xn(), bn = yn = vn = null, or = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return tr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var lr = {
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
	function ur(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!lr[e.type] : t === "textarea";
	}
	function dr(e, t, n, r) {
		ln ? un ? un.push(r) : un = [r] : ln = r, t = kd(t, "onChange"), 0 < t.length && (n = new Dn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var fr = null, pr = null;
	function mr(e) {
		Cd(e, 0);
	}
	function hr(e) {
		if (Vt(wt(e))) return e;
	}
	function gr(e, t) {
		if (e === "change") return t;
	}
	var _r = !1;
	if (hn) {
		var vr;
		if (hn) {
			var yr = "oninput" in document;
			if (!yr) {
				var br = document.createElement("div");
				br.setAttribute("oninput", "return;"), yr = typeof br.oninput == "function";
			}
			vr = yr;
		} else vr = !1;
		_r = vr && (!document.documentMode || 9 < document.documentMode);
	}
	function xr() {
		fr && (fr.detachEvent("onpropertychange", Sr), pr = fr = null);
	}
	function Sr(e) {
		if (e.propertyName === "value" && hr(pr)) {
			var t = [];
			dr(t, pr, e, cn(e)), pn(mr, t);
		}
	}
	function Cr(e, t, n) {
		e === "focusin" ? (xr(), fr = t, pr = n, fr.attachEvent("onpropertychange", Sr)) : e === "focusout" && xr();
	}
	function wr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return hr(pr);
	}
	function Tr(e, t) {
		if (e === "click") return hr(t);
	}
	function Er(e, t) {
		if (e === "input" || e === "change") return hr(t);
	}
	function Dr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var N = typeof Object.is == "function" ? Object.is : Dr;
	function Or(e, t) {
		if (N(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!k.call(t, i) || !N(e[i], t[i])) return !1;
		}
		return !0;
	}
	function kr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function Ar(e, t) {
		var n = kr(e);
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
			n = kr(n);
		}
	}
	function jr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? jr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Mr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = Ht(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = Ht(e.document);
		}
		return t;
	}
	function Nr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var Pr = hn && "documentMode" in document && 11 >= document.documentMode, Fr = null, Ir = null, Lr = null, Rr = !1;
	function zr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Rr || Fr == null || Fr !== Ht(r) || (r = Fr, "selectionStart" in r && Nr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Lr && Or(Lr, r) || (Lr = r, r = kd(Ir, "onSelect"), 0 < r.length && (t = new Dn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Fr)));
	}
	function Br(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var Vr = {
		animationend: Br("Animation", "AnimationEnd"),
		animationiteration: Br("Animation", "AnimationIteration"),
		animationstart: Br("Animation", "AnimationStart"),
		transitionrun: Br("Transition", "TransitionRun"),
		transitionstart: Br("Transition", "TransitionStart"),
		transitioncancel: Br("Transition", "TransitionCancel"),
		transitionend: Br("Transition", "TransitionEnd")
	}, Hr = {}, Ur = {};
	hn && (Ur = document.createElement("div").style, "AnimationEvent" in window || (delete Vr.animationend.animation, delete Vr.animationiteration.animation, delete Vr.animationstart.animation), "TransitionEvent" in window || delete Vr.transitionend.transition);
	function Wr(e) {
		if (Hr[e]) return Hr[e];
		if (!Vr[e]) return e;
		var t = Vr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Ur) return Hr[e] = t[n];
		return e;
	}
	var Gr = Wr("animationend"), Kr = Wr("animationiteration"), qr = Wr("animationstart"), Jr = Wr("transitionrun"), Yr = Wr("transitionstart"), Xr = Wr("transitioncancel"), Zr = Wr("transitionend"), Qr = /* @__PURE__ */ new Map(), $r = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	$r.push("scrollEnd");
	function ei(e, t) {
		Qr.set(e, t), kt(t, [e]);
	}
	var ti = typeof reportError == "function" ? reportError : function(e) {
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
	}, ni = [], ri = 0, ii = 0;
	function ai() {
		for (var e = ri, t = ii = ri = 0; t < e;) {
			var n = ni[t];
			ni[t++] = null;
			var r = ni[t];
			ni[t++] = null;
			var i = ni[t];
			ni[t++] = null;
			var a = ni[t];
			if (ni[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && li(n, i, a);
		}
	}
	function oi(e, t, n, r) {
		ni[ri++] = e, ni[ri++] = t, ni[ri++] = n, ni[ri++] = r, ii |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function si(e, t, n, r) {
		return oi(e, t, n, r), ui(e);
	}
	function ci(e, t) {
		return oi(e, null, null, t), ui(e);
	}
	function li(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ge(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ui(e) {
		if (50 < vu) throw vu = 0, W = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var di = {};
	function fi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function pi(e, t, n, r) {
		return new fi(e, t, n, r);
	}
	function mi(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function hi(e, t) {
		var n = e.alternate;
		return n === null ? (n = pi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function gi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function _i(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") mi(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, fe.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ne: return e = pi(31, n, t, a), e.elementType = ne, e.lanes = o, e;
			case g: return vi(n.children, a, o, t);
			case _:
				s = 8, a |= 24;
				break;
			case v: return e = pi(12, n, t, a | 2), e.elementType = v, e.lanes = o, e;
			case S: return e = pi(13, n, t, a), e.elementType = S, e.lanes = o, e;
			case ee: return e = pi(19, n, t, a), e.elementType = ee, e.lanes = o, e;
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
					case C:
						s = 14;
						break a;
					case te:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = pi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function vi(e, t, n, r) {
		return e = pi(7, e, r, t), e.lanes = n, e;
	}
	function yi(e, t, n) {
		return e = pi(6, e, null, t), e.lanes = n, e;
	}
	function bi(e) {
		var t = pi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function xi(e, t, n) {
		return t = pi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Si = /* @__PURE__ */ new WeakMap();
	function Ci(e, t) {
		if (typeof e == "object" && e) {
			var n = Si.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ke(t)
			}, Si.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ke(t)
		};
	}
	var wi = [], Ti = 0, Ei = null, Di = 0, Oi = [], ki = 0, Ai = null, ji = 1, Mi = "";
	function Ni(e, t) {
		wi[Ti++] = Di, wi[Ti++] = Ei, Ei = e, Di = t;
	}
	function Pi(e, t, n) {
		Oi[ki++] = ji, Oi[ki++] = Mi, Oi[ki++] = Ai, Ai = e;
		var r = ji;
		e = Mi;
		var i = 32 - Ge(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ge(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, ji = 1 << 32 - Ge(t) + i | n << i | r, Mi = a + e;
		} else ji = 1 << a | n << i | r, Mi = e;
	}
	function Fi(e) {
		e.return !== null && (Ni(e, 1), Pi(e, 1, 0));
	}
	function Ii(e) {
		for (; e === Ei;) Ei = wi[--Ti], wi[Ti] = null, Di = wi[--Ti], wi[Ti] = null;
		for (; e === Ai;) Ai = Oi[--ki], Oi[ki] = null, Mi = Oi[--ki], Oi[ki] = null, ji = Oi[--ki], Oi[ki] = null;
	}
	function Li(e, t) {
		Oi[ki++] = ji, Oi[ki++] = Mi, Oi[ki++] = Ai, ji = t.id, Mi = t.overflow, Ai = e;
	}
	var Ri = null, zi = null, P = !1, Bi = null, Vi = !1, Hi = Error(i(519));
	function Ui(e) {
		throw Yi(Ci(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Hi;
	}
	function Wi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[j] = e, t[mt] = r, n) {
			case "dialog":
				J("cancel", t), J("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				J("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < xd.length; n++) J(xd[n], t);
				break;
			case "source":
				J("error", t);
				break;
			case "img":
			case "image":
			case "link":
				J("error", t), J("load", t);
				break;
			case "details":
				J("toggle", t);
				break;
			case "input":
				J("invalid", t), Kt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				J("invalid", t);
				break;
			case "textarea": J("invalid", t), Xt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Fd(t.textContent, n) ? (r.popover != null && (J("beforetoggle", t), J("toggle", t)), r.onScroll != null && J("scroll", t), r.onScrollEnd != null && J("scrollend", t), r.onClick != null && (t.onclick = on), t = !0) : t = !1, t || Ui(e, !0);
	}
	function Gi(e) {
		for (Ri = e.return; Ri;) switch (Ri.tag) {
			case 5:
			case 31:
			case 13:
				Vi = !1;
				return;
			case 27:
			case 3:
				Vi = !0;
				return;
			default: Ri = Ri.return;
		}
	}
	function Ki(e) {
		if (e !== Ri) return !1;
		if (!P) return Gi(e), P = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Kd(e.type, e.memoizedProps)), n = !n), n && zi && Ui(e), Gi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			zi = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			zi = uf(e);
		} else t === 27 ? (t = zi, Zd(e.type) ? (e = lf, lf = null, zi = e) : zi = t) : zi = Ri ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function qi() {
		zi = Ri = null, P = !1;
	}
	function Ji() {
		var e = Bi;
		return e !== null && (iu === null ? iu = e : iu.push.apply(iu, e), Bi = null), e;
	}
	function Yi(e) {
		Bi === null ? Bi = [e] : Bi.push(e);
	}
	var Xi = de(null), Zi = null, Qi = null;
	function $i(e, t, n) {
		O(Xi, t._currentValue), t._currentValue = n;
	}
	function ea(e) {
		e._currentValue = Xi.current, D(Xi);
	}
	function ta(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function na(e, t, n, r) {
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
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), ta(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), ta(s, n, e), s = null;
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
	function ra(e, t, n, r) {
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
					N(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === he.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && na(t, e, n, r), t.flags |= 262144;
	}
	function ia(e) {
		for (e = e.firstContext; e !== null;) {
			if (!N(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function aa(e) {
		Zi = e, Qi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function oa(e) {
		return ca(Zi, e);
	}
	function sa(e, t) {
		return Zi === null && aa(e), ca(e, t);
	}
	function ca(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Qi === null) {
			if (e === null) throw Error(i(308));
			Qi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Qi = Qi.next = t;
		return n;
	}
	var la = typeof AbortController < "u" ? AbortController : function() {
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
	}, ua = t.unstable_scheduleCallback, da = t.unstable_NormalPriority, fa = {
		$$typeof: b,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function pa() {
		return {
			controller: new la(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ma(e) {
		e.refCount--, e.refCount === 0 && ua(da, function() {
			e.controller.abort();
		});
	}
	var ha = null, ga = 0, _a = 0, va = null;
	function ya(e, t) {
		if (ha === null) {
			var n = ha = [];
			ga = 0, _a = hd(), va = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return ga++, t.then(ba, ba), t;
	}
	function ba() {
		if (--ga === 0 && ha !== null) {
			va !== null && (va.status = "fulfilled");
			var e = ha;
			ha = null, _a = 0, va = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function xa(e, t) {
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
	var Sa = T.S;
	T.S = function(e, t) {
		su = Ne(), typeof t == "object" && t && typeof t.then == "function" && ya(e, t), Sa !== null && Sa(e, t);
	};
	var Ca = de(null);
	function wa() {
		var e = Ca.current;
		return e === null ? Gl.pooledCache : e;
	}
	function Ta(e, t) {
		t === null ? O(Ca, Ca.current) : O(Ca, t.pool);
	}
	function Ea() {
		var e = wa();
		return e === null ? null : {
			parent: fa._currentValue,
			pool: e
		};
	}
	var Da = Error(i(460)), Oa = Error(i(474)), ka = Error(i(542)), Aa = { then: function() {} };
	function ja(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Ma(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(on, on), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ia(e), e;
			default:
				if (typeof t.status == "string") t.then(on, on);
				else {
					if (e = Gl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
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
					case "rejected": throw e = t.reason, Ia(e), e;
				}
				throw Pa = t, Da;
		}
	}
	function Na(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (Pa = e, Da) : e;
		}
	}
	var Pa = null;
	function Fa() {
		if (Pa === null) throw Error(i(459));
		var e = Pa;
		return Pa = null, e;
	}
	function Ia(e) {
		if (e === Da || e === ka) throw Error(i(483));
	}
	var La = null, Ra = 0;
	function za(e) {
		var t = Ra;
		return Ra += 1, La === null && (La = []), Ma(La, e, t);
	}
	function Ba(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function Va(e, t) {
		throw t.$$typeof === p ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Ha(e) {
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
			return e = hi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = yi(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === g ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === te && Na(i) === t.type) ? (t = a(t, n.props), Ba(t, n), t.return = e, t) : (t = _i(n.type, n.key, n.props, null, e.mode, r), Ba(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = xi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = vi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = yi("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case m: return n = _i(t.type, t.key, t.props, null, e.mode, n), Ba(n, t), n.return = e, n;
					case h: return t = xi(t, e.mode, n), t.return = e, t;
					case te: return t = Na(t), f(e, t, n);
				}
				if (se(t) || ae(t)) return t = vi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, za(t), n);
				if (t.$$typeof === b) return f(e, sa(e, t), n);
				Va(e, t);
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
					case te: return n = Na(n), p(e, t, n, r);
				}
				if (se(n) || ae(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, za(n), r);
				if (n.$$typeof === b) return p(e, t, sa(e, n), r);
				Va(e, n);
			}
			return null;
		}
		function _(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case m: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case h: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case te: return r = Na(r), _(e, t, n, r, i);
				}
				if (se(r) || ae(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return _(e, t, n, za(r), i);
				if (r.$$typeof === b) return _(e, t, n, sa(t, r), i);
				Va(t, r);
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
			if (m === s.length) return n(i, d), P && Ni(i, m), l;
			if (d === null) {
				for (; m < s.length; m++) d = f(i, s[m], c), d !== null && (a = o(d, a, m), u === null ? l = d : u.sibling = d, u = d);
				return P && Ni(i, m), l;
			}
			for (d = r(d); m < s.length; m++) h = _(d, i, m, s[m], c), h !== null && (e && h.alternate !== null && d.delete(h.key === null ? m : h.key), a = o(h, a, m), u === null ? l = h : u.sibling = h, u = h);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), P && Ni(i, m), l;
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
			if (v.done) return n(a, m), P && Ni(a, h), u;
			if (m === null) {
				for (; !v.done; h++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, h), d === null ? u = v : d.sibling = v, d = v);
				return P && Ni(a, h), u;
			}
			for (m = r(m); !v.done; h++, v = c.next()) v = _(m, a, h, v.value, l), v !== null && (e && v.alternate !== null && m.delete(v.key === null ? h : v.key), s = o(v, s, h), d === null ? u = v : d.sibling = v, d = v);
			return e && m.forEach(function(e) {
				return t(a, e);
			}), P && Ni(a, h), u;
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
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === te && Na(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Ba(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === g ? (c = vi(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = _i(o.type, o.key, o.props, null, e.mode, c), Ba(c, o), c.return = e, e = c);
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
							c = xi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case te: return o = Na(o), x(e, r, o, c);
				}
				if (se(o)) return v(e, r, o, c);
				if (ae(o)) {
					if (l = ae(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), y(e, r, o, c);
				}
				if (typeof o.then == "function") return x(e, r, za(o), c);
				if (o.$$typeof === b) return x(e, r, sa(e, o), c);
				Va(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = yi(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Ra = 0;
				var i = x(e, t, n, r);
				return La = null, i;
			} catch (t) {
				if (t === Da || t === ka) throw t;
				var a = pi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Ua = Ha(!0), Wa = Ha(!1), Ga = !1;
	function Ka(e) {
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
	function qa(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ja(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Ya(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, B & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ui(e), li(e, null, n), t;
		}
		return oi(e, r, t, n), ui(e);
	}
	function Xa(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, st(e, n);
		}
	}
	function Za(e, t) {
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
	var Qa = !1;
	function $a() {
		if (Qa) {
			var e = va;
			if (e !== null) throw e;
		}
	}
	function eo(e, t, n, r) {
		Qa = !1;
		var i = e.updateQueue;
		Ga = !1;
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
				if (m ? (H & p) === p : (r & p) === p) {
					p !== 0 && p === _a && (Qa = !0), u !== null && (u = u.next = {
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
							case 2: Ga = !0;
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
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Ql |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function to(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function no(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) to(n[e], t);
	}
	var ro = de(null), F = de(0);
	function io(e, t) {
		e = Zl, O(F, e), O(ro, t), Zl = e | t.baseLanes;
	}
	function ao() {
		O(F, Zl), O(ro, ro.current);
	}
	function oo() {
		Zl = F.current, D(ro), D(F);
	}
	var so = de(null), co = null;
	function lo(e) {
		var t = e.alternate;
		O(ho, ho.current & 1), O(so, e), co === null && (t === null || ro.current !== null || t.memoizedState !== null) && (co = e);
	}
	function uo(e) {
		O(ho, ho.current), O(so, e), co === null && (co = e);
	}
	function fo(e) {
		e.tag === 22 ? (O(ho, ho.current), O(so, e), co === null && (co = e)) : po(e);
	}
	function po() {
		O(ho, ho.current), O(so, so.current);
	}
	function mo(e) {
		D(so), co === e && (co = null), D(ho);
	}
	var ho = de(0);
	function go(e) {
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
	var _o = 0, I = null, vo = null, yo = null, bo = !1, xo = !1, So = !1, Co = 0, wo = 0, To = null, L = 0;
	function Eo() {
		throw Error(i(321));
	}
	function Do(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!N(e[n], t[n])) return !1;
		return !0;
	}
	function Oo(e, t, n, r, i, a) {
		return _o = a, I = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? Ws : Gs, So = !1, a = n(r, i), So = !1, xo && (a = Ao(t, n, r, i)), ko(e), a;
	}
	function ko(e) {
		T.H = Us;
		var t = vo !== null && vo.next !== null;
		if (_o = 0, yo = vo = I = null, bo = !1, wo = 0, To = null, t) throw Error(i(300));
		e === null || cc || (e = e.dependencies, e !== null && ia(e) && (cc = !0));
	}
	function Ao(e, t, n, r) {
		I = e;
		var a = 0;
		do {
			if (xo && (To = null), wo = 0, xo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, yo = vo = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			T.H = Ks, o = t(n, r);
		} while (xo);
		return o;
	}
	function jo() {
		var e = T.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Ro(t) : t, e = e.useState()[0], (vo === null ? null : vo.memoizedState) !== e && (I.flags |= 1024), t;
	}
	function Mo() {
		var e = Co !== 0;
		return Co = 0, e;
	}
	function No(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Po(e) {
		if (bo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			bo = !1;
		}
		_o = 0, yo = vo = I = null, xo = !1, wo = Co = 0, To = null;
	}
	function Fo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return yo === null ? I.memoizedState = yo = e : yo = yo.next = e, yo;
	}
	function Io() {
		if (vo === null) {
			var e = I.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = vo.next;
		var t = yo === null ? I.memoizedState : yo.next;
		if (t !== null) yo = t, vo = e;
		else {
			if (e === null) throw I.alternate === null ? Error(i(467)) : Error(i(310));
			vo = e, e = {
				memoizedState: vo.memoizedState,
				baseState: vo.baseState,
				baseQueue: vo.baseQueue,
				queue: vo.queue,
				next: null
			}, yo === null ? I.memoizedState = yo = e : yo = yo.next = e;
		}
		return yo;
	}
	function Lo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Ro(e) {
		var t = wo;
		return wo += 1, To === null && (To = []), e = Ma(To, e, t), t = I, (yo === null ? t.memoizedState : yo.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? Ws : Gs), e;
	}
	function zo(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Ro(e);
			if (e.$$typeof === b) return oa(e);
		}
		throw Error(i(438, String(e)));
	}
	function Bo(e) {
		var t = null, n = I.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = I.alternate;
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
		}, n === null && (n = Lo(), I.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = re;
		return t.index++, n;
	}
	function Vo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Ho(e) {
		return Uo(Io(), vo, e);
	}
	function Uo(e, t, n) {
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
				if (f === u.lane ? (_o & f) === f : (H & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === _a && (d = !0);
					else if ((_o & p) === p) {
						u = u.next, p === _a && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, I.lanes |= p, Ql |= p;
					f = u.action, So && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, I.lanes |= f, Ql |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !N(o, e.memoizedState) && (cc = !0, d && (n = va, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Wo(e) {
		var t = Io(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			N(o, t.memoizedState) || (cc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Go(e, t, n) {
		var r = I, a = Io(), o = P;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !N((vo || a).memoizedState, n);
		if (s && (a.memoizedState = n, cc = !0), a = a.queue, hs(Jo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || yo !== null && yo.memoizedState.tag & 1) {
			if (r.flags |= 2048, us(9, { destroy: void 0 }, qo.bind(null, r, a, n, t), null), Gl === null) throw Error(i(349));
			o || _o & 127 || Ko(r, t, n);
		}
		return n;
	}
	function Ko(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = I.updateQueue, t === null ? (t = Lo(), I.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function qo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Yo(t) && Xo(e);
	}
	function Jo(e, t, n) {
		return n(function() {
			Yo(t) && Xo(e);
		});
	}
	function Yo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !N(e, n);
		} catch {
			return !0;
		}
	}
	function Xo(e) {
		var t = ci(e, 2);
		t !== null && xu(t, e, 2);
	}
	function R(e) {
		var t = Fo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), So) {
				We(!0);
				try {
					n();
				} finally {
					We(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Vo,
			lastRenderedState: e
		}, t;
	}
	function Zo(e, t, n, r) {
		return e.baseState = n, Uo(e, vo, typeof r == "function" ? r : Vo);
	}
	function Qo(e, t, n, r, a) {
		if (Bs(e)) throw Error(i(485));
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
			T.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, $o(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function $o(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = T.T, o = {};
			T.T = o;
			try {
				var s = n(i, r), c = T.S;
				c !== null && c(o, s), es(e, t, s);
			} catch (n) {
				ns(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), T.T = a;
			}
		} else try {
			a = n(i, r), es(e, t, a);
		} catch (n) {
			ns(e, t, n);
		}
	}
	function es(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			ts(e, t, n);
		}, function(n) {
			return ns(e, t, n);
		}) : ts(e, t, n);
	}
	function ts(e, t, n) {
		t.status = "fulfilled", t.value = n, rs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, $o(e, n)));
	}
	function ns(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, rs(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function rs(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function is(e, t) {
		return t;
	}
	function as(e, t) {
		if (P) {
			var n = Gl.formState;
			if (n !== null) {
				a: {
					var r = I;
					if (P) {
						if (zi) {
							b: {
								for (var i = zi, a = Vi; i.nodeType !== 8;) if (!a || (i = cf(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								zi = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Ui(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Fo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: is,
			lastRenderedState: t
		}, n.queue = r, n = Ls.bind(null, I, r), r.dispatch = n, r = R(!1), a = zs.bind(null, I, !1, r.queue), r = Fo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Qo.bind(null, I, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function os(e) {
		return ss(Io(), vo, e);
	}
	function ss(e, t, n) {
		if (t = Uo(e, t, is)[0], e = Ho(Vo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Ro(t);
		} catch (e) {
			throw e === Da ? ka : e;
		}
		else r = t;
		t = Io();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (I.flags |= 2048, us(9, { destroy: void 0 }, cs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function cs(e, t) {
		e.action = t;
	}
	function ls(e) {
		var t = Io(), n = vo;
		if (n !== null) return ss(t, n, e);
		Io(), t = t.memoizedState, n = Io();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function us(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = I.updateQueue, t === null && (t = Lo(), I.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function ds() {
		return Io().memoizedState;
	}
	function fs(e, t, n, r) {
		var i = Fo();
		I.flags |= e, i.memoizedState = us(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function ps(e, t, n, r) {
		var i = Io();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		vo !== null && r !== null && Do(r, vo.memoizedState.deps) ? i.memoizedState = us(t, a, n, r) : (I.flags |= e, i.memoizedState = us(1 | t, a, n, r));
	}
	function ms(e, t) {
		fs(8390656, 8, e, t);
	}
	function hs(e, t) {
		ps(2048, 8, e, t);
	}
	function gs(e) {
		I.flags |= 4;
		var t = I.updateQueue;
		if (t === null) t = Lo(), I.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function _s(e) {
		var t = Io().memoizedState;
		return gs({
			ref: t,
			nextImpl: e
		}), function() {
			if (B & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function vs(e, t) {
		return ps(4, 2, e, t);
	}
	function ys(e, t) {
		return ps(4, 4, e, t);
	}
	function bs(e, t) {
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
	function xs(e, t, n) {
		n = n == null ? null : n.concat([e]), ps(4, 4, bs.bind(null, t, e), n);
	}
	function Ss() {}
	function Cs(e, t) {
		var n = Io();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && Do(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function ws(e, t) {
		var n = Io();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && Do(t, r[1])) return r[0];
		if (r = e(), So) {
			We(!0);
			try {
				e();
			} finally {
				We(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function Ts(e, t, n) {
		return n === void 0 || _o & 1073741824 && !(H & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = bu(), I.lanes |= e, Ql |= e, n);
	}
	function Es(e, t, n, r) {
		return N(n, t) ? n : ro.current === null ? !(_o & 42) || _o & 1073741824 && !(H & 261930) ? (cc = !0, e.memoizedState = n) : (e = bu(), I.lanes |= e, Ql |= e, t) : (e = Ts(e, n, r), N(e, t) || (cc = !0), e);
	}
	function Ds(e, t, n, r, i) {
		var a = E.p;
		E.p = a !== 0 && 8 > a ? a : 8;
		var o = T.T, s = {};
		T.T = s, zs(e, !1, t, n);
		try {
			var c = i(), l = T.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Rs(e, t, xa(c, r), yu(e)) : Rs(e, t, r, yu(e));
		} catch (n) {
			Rs(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, yu());
		} finally {
			E.p = a, o !== null && s.types !== null && (o.types = s.types), T.T = o;
		}
	}
	function Os() {}
	function ks(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = As(e).queue;
		Ds(e, a, t, ce, n === null ? Os : function() {
			return js(e), n(r);
		});
	}
	function As(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ce,
			baseState: ce,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Vo,
				lastRenderedState: ce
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
				lastRenderedReducer: Vo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function js(e) {
		var t = As(e);
		t.next === null && (t = e.alternate.memoizedState), Rs(e, t.next.queue, {}, yu());
	}
	function Ms() {
		return oa(Qf);
	}
	function Ns() {
		return Io().memoizedState;
	}
	function Ps() {
		return Io().memoizedState;
	}
	function Fs(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = yu();
					e = Ja(n);
					var r = Ya(t, e, n);
					r !== null && (xu(r, t, n), Xa(r, t, n)), t = { cache: pa() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Is(e, t, n) {
		var r = yu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Bs(e) ? Vs(t, n) : (n = si(e, t, n, r), n !== null && (xu(n, e, r), Hs(n, t, r)));
	}
	function Ls(e, t, n) {
		Rs(e, t, n, yu());
	}
	function Rs(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Bs(e)) Vs(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, N(s, o)) return oi(e, t, i, 0), Gl === null && ai(), !1;
			} catch {}
			if (n = si(e, t, i, r), n !== null) return xu(n, e, r), Hs(n, t, r), !0;
		}
		return !1;
	}
	function zs(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: hd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Bs(e)) {
			if (t) throw Error(i(479));
		} else t = si(e, n, r, 2), t !== null && xu(t, e, 2);
	}
	function Bs(e) {
		var t = e.alternate;
		return e === I || t !== null && t === I;
	}
	function Vs(e, t) {
		xo = bo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Hs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, st(e, n);
		}
	}
	var Us = {
		readContext: oa,
		use: zo,
		useCallback: Eo,
		useContext: Eo,
		useEffect: Eo,
		useImperativeHandle: Eo,
		useLayoutEffect: Eo,
		useInsertionEffect: Eo,
		useMemo: Eo,
		useReducer: Eo,
		useRef: Eo,
		useState: Eo,
		useDebugValue: Eo,
		useDeferredValue: Eo,
		useTransition: Eo,
		useSyncExternalStore: Eo,
		useId: Eo,
		useHostTransitionStatus: Eo,
		useFormState: Eo,
		useActionState: Eo,
		useOptimistic: Eo,
		useMemoCache: Eo,
		useCacheRefresh: Eo
	};
	Us.useEffectEvent = Eo;
	var Ws = {
		readContext: oa,
		use: zo,
		useCallback: function(e, t) {
			return Fo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: oa,
		useEffect: ms,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), fs(4194308, 4, bs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return fs(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			fs(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Fo();
			t = t === void 0 ? null : t;
			var r = e();
			if (So) {
				We(!0);
				try {
					e();
				} finally {
					We(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Fo();
			if (n !== void 0) {
				var i = n(t);
				if (So) {
					We(!0);
					try {
						n(t);
					} finally {
						We(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Is.bind(null, I, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Fo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = R(e);
			var t = e.queue, n = Ls.bind(null, I, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: Ss,
		useDeferredValue: function(e, t) {
			return Ts(Fo(), e, t);
		},
		useTransition: function() {
			var e = R(!1);
			return e = Ds.bind(null, I, e.queue, !0, !1), Fo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = I, a = Fo();
			if (P) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Gl === null) throw Error(i(349));
				H & 127 || Ko(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, ms(Jo.bind(null, r, o, e), [e]), r.flags |= 2048, us(9, { destroy: void 0 }, qo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Fo(), t = Gl.identifierPrefix;
			if (P) {
				var n = Mi, r = ji;
				n = (r & ~(1 << 32 - Ge(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Co++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = L++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Ms,
		useFormState: as,
		useActionState: as,
		useOptimistic: function(e) {
			var t = Fo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = zs.bind(null, I, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Bo,
		useCacheRefresh: function() {
			return Fo().memoizedState = Fs.bind(null, I);
		},
		useEffectEvent: function(e) {
			var t = Fo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (B & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Gs = {
		readContext: oa,
		use: zo,
		useCallback: Cs,
		useContext: oa,
		useEffect: hs,
		useImperativeHandle: xs,
		useInsertionEffect: vs,
		useLayoutEffect: ys,
		useMemo: ws,
		useReducer: Ho,
		useRef: ds,
		useState: function() {
			return Ho(Vo);
		},
		useDebugValue: Ss,
		useDeferredValue: function(e, t) {
			return Es(Io(), vo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Ho(Vo)[0], t = Io().memoizedState;
			return [typeof e == "boolean" ? e : Ro(e), t];
		},
		useSyncExternalStore: Go,
		useId: Ns,
		useHostTransitionStatus: Ms,
		useFormState: os,
		useActionState: os,
		useOptimistic: function(e, t) {
			return Zo(Io(), vo, e, t);
		},
		useMemoCache: Bo,
		useCacheRefresh: Ps
	};
	Gs.useEffectEvent = _s;
	var Ks = {
		readContext: oa,
		use: zo,
		useCallback: Cs,
		useContext: oa,
		useEffect: hs,
		useImperativeHandle: xs,
		useInsertionEffect: vs,
		useLayoutEffect: ys,
		useMemo: ws,
		useReducer: Wo,
		useRef: ds,
		useState: function() {
			return Wo(Vo);
		},
		useDebugValue: Ss,
		useDeferredValue: function(e, t) {
			var n = Io();
			return vo === null ? Ts(n, e, t) : Es(n, vo.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Wo(Vo)[0], t = Io().memoizedState;
			return [typeof e == "boolean" ? e : Ro(e), t];
		},
		useSyncExternalStore: Go,
		useId: Ns,
		useHostTransitionStatus: Ms,
		useFormState: ls,
		useActionState: ls,
		useOptimistic: function(e, t) {
			var n = Io();
			return vo === null ? (n.baseState = e, [e, n.queue.dispatch]) : Zo(n, vo, e, t);
		},
		useMemoCache: Bo,
		useCacheRefresh: Ps
	};
	Ks.useEffectEvent = _s;
	function qs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : f({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Js = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = yu(), i = Ja(r);
			i.payload = t, n != null && (i.callback = n), t = Ya(e, i, r), t !== null && (xu(t, e, r), Xa(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = yu(), i = Ja(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Ya(e, i, r), t !== null && (xu(t, e, r), Xa(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = yu(), r = Ja(n);
			r.tag = 2, t != null && (r.callback = t), t = Ya(e, r, n), t !== null && (xu(t, e, n), Xa(t, e, n));
		}
	};
	function Ys(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Or(n, r) || !Or(i, a) : !0;
	}
	function Xs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Js.enqueueReplaceState(t, t.state, null);
	}
	function Zs(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = f({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Qs(e) {
		ti(e);
	}
	function $s(e) {
		console.error(e);
	}
	function ec(e) {
		ti(e);
	}
	function tc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function nc(e, t, n) {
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
	function rc(e, t, n) {
		return n = Ja(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			tc(e, t);
		}, n;
	}
	function ic(e) {
		return e = Ja(e), e.tag = 3, e;
	}
	function ac(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				nc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			nc(t, n, r), typeof i != "function" && (uu === null ? uu = /* @__PURE__ */ new Set([this]) : uu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function oc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && ra(t, n, a, !0), n = so.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return co === null ? Nu() : n.alternate === null && U === 0 && (U = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === Aa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Zu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === Aa ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Zu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Zu(e, r, a), Nu(), !1;
		}
		if (P) return t = so.current, t === null ? (r !== Hi && (t = Error(i(423), { cause: r }), Yi(Ci(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Ci(r, n), a = rc(e.stateNode, r, a), Za(e, a), U !== 4 && (U = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Hi && (e = Error(i(422), { cause: r }), Yi(Ci(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Ci(o, n), ru === null ? ru = [o] : ru.push(o), U !== 4 && (U = 2), t === null) return !0;
		r = Ci(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = rc(n.stateNode, r, e), Za(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (uu === null || !uu.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = ic(a), ac(a, e, n, r), Za(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var sc = Error(i(461)), cc = !1;
	function lc(e, t, n, r) {
		t.child = e === null ? Wa(t, null, n, r) : Ua(t, e.child, n, r);
	}
	function uc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return aa(t), r = Oo(e, t, n, o, a, i), s = Mo(), e !== null && !cc ? (No(e, t, i), Pc(e, t, i)) : (P && s && Fi(t), t.flags |= 1, lc(e, t, r, i), t.child);
	}
	function dc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !mi(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, fc(e, t, a, r, i)) : (e = _i(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Fc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Or : n, n(o, r) && e.ref === t.ref) return Pc(e, t, i);
		}
		return t.flags |= 1, e = hi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function fc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Or(a, r) && e.ref === t.ref) {
				if (cc = !1, t.pendingProps = r = a, Fc(e, i)) e.flags & 131072 && (cc = !0);
				else return t.lanes = e.lanes, Pc(e, t, i);
			}
		}
		return bc(e, t, n, r, i);
	}
	function pc(e, t, n, r) {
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
				return hc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && Ta(t, a === null ? null : a.cachePool), a === null ? ao() : io(t, a), fo(t);
			else return r = t.lanes = 536870912, hc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && Ta(t, null), ao(), po(t)) : (Ta(t, a.cachePool), io(t, a), po(t), t.memoizedState = null);
		return lc(e, t, i, n), t.child;
	}
	function mc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function hc(e, t, n, r, i) {
		var a = wa();
		return a = a === null ? null : {
			parent: fa._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && Ta(t, null), ao(), fo(t), e !== null && ra(e, t, r, !0), t.childLanes = i, null;
	}
	function gc(e, t) {
		return t = kc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function _c(e, t, n) {
		return Ua(t, e.child, null, n), e = gc(t, t.pendingProps), e.flags |= 2, mo(t), t.memoizedState = null, e;
	}
	function vc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (P) {
				if (r.mode === "hidden") return e = gc(t, r), t.lanes = 536870912, mc(null, e);
				if (uo(t), (e = zi) ? (e = rf(e, Vi), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ai === null ? null : {
						id: ji,
						overflow: Mi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = bi(e), n.return = t, t.child = n, Ri = t, zi = null)) : e = null, e === null) throw Ui(t);
				return t.lanes = 536870912, null;
			}
			return gc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (uo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = _c(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (cc || ra(e, t, n, !1), a = (n & e.childLanes) !== 0, cc || a) {
				if (r = Gl, r !== null && (s = ct(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, ci(e, s), xu(r, e, s), sc;
				Nu(), t = _c(e, t, n);
			} else e = o.treeContext, zi = cf(s.nextSibling), Ri = t, P = !0, Bi = null, Vi = !1, e !== null && Li(t, e), t = gc(t, r), t.flags |= 4096;
			return t;
		}
		return e = hi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function yc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function bc(e, t, n, r, i) {
		return aa(t), n = Oo(e, t, n, r, void 0, i), r = Mo(), e !== null && !cc ? (No(e, t, i), Pc(e, t, i)) : (P && r && Fi(t), t.flags |= 1, lc(e, t, n, i), t.child);
	}
	function xc(e, t, n, r, i, a) {
		return aa(t), t.updateQueue = null, n = Ao(t, r, n, i), ko(e), r = Mo(), e !== null && !cc ? (No(e, t, a), Pc(e, t, a)) : (P && r && Fi(t), t.flags |= 1, lc(e, t, n, a), t.child);
	}
	function Sc(e, t, n, r, i) {
		if (aa(t), t.stateNode === null) {
			var a = di, o = n.contextType;
			typeof o == "object" && o && (a = oa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Js, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ka(t), o = n.contextType, a.context = typeof o == "object" && o ? oa(o) : di, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (qs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Js.enqueueReplaceState(a, a.state, null), eo(t, r, a, i), $a(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Zs(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = di, typeof u == "object" && u && (o = oa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Xs(t, a, r, o), Ga = !1;
			var f = t.memoizedState;
			a.state = f, eo(t, r, a, i), $a(), l = t.memoizedState, s || f !== l || Ga ? (typeof d == "function" && (qs(t, n, d, r), l = t.memoizedState), (c = Ga || Ys(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, qa(e, t), o = t.memoizedProps, u = Zs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = di, typeof l == "object" && l && (c = oa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Xs(t, a, r, c), Ga = !1, f = t.memoizedState, a.state = f, eo(t, r, a, i), $a();
			var p = t.memoizedState;
			o !== d || f !== p || Ga || e !== null && e.dependencies !== null && ia(e.dependencies) ? (typeof s == "function" && (qs(t, n, s, r), p = t.memoizedState), (u = Ga || Ys(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && ia(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, yc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Ua(t, e.child, null, i), t.child = Ua(t, null, n, i)) : lc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Pc(e, t, i), e;
	}
	function Cc(e, t, n, r) {
		return qi(), t.flags |= 256, lc(e, t, n, r), t.child;
	}
	var wc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function Tc(e) {
		return {
			baseLanes: e,
			cachePool: Ea()
		};
	}
	function Ec(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= tu), e;
	}
	function Dc(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(ho.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (P) {
				if (a ? lo(t) : po(t), (e = zi) ? (e = rf(e, Vi), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: Ai === null ? null : {
						id: ji,
						overflow: Mi
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = bi(e), n.return = t, t.child = n, Ri = t, zi = null)) : e = null, e === null) throw Ui(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (po(t), a = t.mode, c = kc({
				mode: "hidden",
				children: c
			}, a), r = vi(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = Tc(n), r.childLanes = Ec(e, s, n), t.memoizedState = wc, mc(null, r)) : (lo(t), Oc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (lo(t), t.flags &= -257, t = Ac(e, t, n)) : t.memoizedState === null ? (po(t), c = r.fallback, a = t.mode, r = kc({
				mode: "visible",
				children: r.children
			}, a), c = vi(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Ua(t, e.child, null, n), r = t.child, r.memoizedState = Tc(n), r.childLanes = Ec(e, s, n), t.memoizedState = wc, t = mc(null, r)) : (po(t), t.child = e.child, t.flags |= 128, t = null);
			else if (lo(t), of(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, Yi({
					value: r,
					source: null,
					stack: null
				}), t = Ac(e, t, n);
			} else if (cc || ra(e, t, n, !1), s = (n & e.childLanes) !== 0, cc || s) {
				if (s = Gl, s !== null && (r = ct(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, ci(e, r), xu(s, e, r), sc;
				af(c) || Nu(), t = Ac(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, zi = cf(c.nextSibling), Ri = t, P = !0, Bi = null, Vi = !1, e !== null && Li(t, e), t = Oc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (po(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = hi(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = vi(c, a, n, null), c.flags |= 2) : c = hi(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, mc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = Tc(n) : (a = c.cachePool, a === null ? a = Ea() : (l = fa._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = Ec(e, s, n), t.memoizedState = wc, mc(e.child, r)) : (lo(t), n = e.child, e = n.sibling, n = hi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function Oc(e, t) {
		return t = kc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function kc(e, t) {
		return e = pi(22, e, null, t), e.lanes = 0, e;
	}
	function Ac(e, t, n) {
		return Ua(t, e.child, null, n), e = Oc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function jc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), ta(e.return, t, n);
	}
	function Mc(e, t, n, r, i, a) {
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
	function Nc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ho.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, O(ho, o), lc(e, t, r, n), r = P ? Di : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && jc(e, n, t);
			else if (e.tag === 19) jc(e, n, t);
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
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && go(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Mc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && go(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Mc(t, !0, n, null, a, r);
				break;
			case "together":
				Mc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Pc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Ql |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (ra(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = hi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = hi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Fc(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && ia(e)));
	}
	function Ic(e, t, n) {
		switch (t.tag) {
			case 3:
				ge(t, t.stateNode.containerInfo), $i(t, fa, e.memoizedState.cache), qi();
				break;
			case 27:
			case 5:
				be(t);
				break;
			case 4:
				ge(t, t.stateNode.containerInfo);
				break;
			case 10:
				$i(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, uo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (lo(t), e = Pc(e, t, n), e === null ? null : e.sibling) : Dc(e, t, n) : (lo(t), t.flags |= 128, null);
				lo(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (ra(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Nc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), O(ho, ho.current), r) break;
				return null;
			case 22: return t.lanes = 0, pc(e, t, n, t.pendingProps);
			case 24: $i(t, fa, e.memoizedState.cache);
		}
		return Pc(e, t, n);
	}
	function Lc(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) cc = !0;
			else {
				if (!Fc(e, n) && !(t.flags & 128)) return cc = !1, Ic(e, t, n);
				cc = !!(e.flags & 131072);
			}
		} else cc = !1, P && t.flags & 1048576 && Pi(t, Di, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Na(t.elementType), t.type = e, typeof e == "function") mi(e) ? (r = Zs(e, r), t.tag = 1, t = Sc(null, t, e, r, n)) : (t.tag = 0, t = bc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === x) {
								t.tag = 11, t = uc(null, t, e, r, n);
								break a;
							}
							if (a === C) {
								t.tag = 14, t = dc(null, t, e, r, n);
								break a;
							}
						}
						throw t = oe(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return bc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Zs(r, t.pendingProps), Sc(e, t, r, a, n);
			case 3:
				a: {
					if (ge(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, qa(e, t), eo(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, $i(t, fa, r), r !== o.cache && na(t, [fa], n, !0), $a(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = Cc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Ci(Error(i(424)), t), Yi(a), t = Cc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (zi = cf(e.firstChild), Ri = t, P = !0, Bi = null, Vi = !0, n = Wa(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (qi(), r === a) {
							t = Pc(e, t, n);
							break a;
						}
						lc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return yc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : P || (n = t.type, e = t.pendingProps, r = Ud(me.current).createElement(n), r[j] = t, r[mt] = e, Ld(r, n, e), Et(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return be(t), e === null && P && (r = t.stateNode = ff(t.type, t.pendingProps, me.current), Ri = t, Vi = !0, a = zi, Zd(t.type) ? (lf = a, zi = cf(r.firstChild)) : zi = a), lc(e, t, t.pendingProps.children, n), yc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && P && ((a = r = zi) && (r = tf(r, t.type, t.pendingProps, Vi), r === null ? a = !1 : (t.stateNode = r, Ri = t, zi = cf(r.firstChild), Vi = !1, a = !0)), a || Ui(t)), be(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Kd(a, o) ? r = null : s !== null && Kd(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = Oo(e, t, jo, null, null, n), Qf._currentValue = a), yc(e, t), lc(e, t, r, n), t.child;
			case 6: return e === null && P && ((e = n = zi) && (n = nf(n, t.pendingProps, Vi), n === null ? e = !1 : (t.stateNode = n, Ri = t, zi = null, e = !0)), e || Ui(t)), null;
			case 13: return Dc(e, t, n);
			case 4: return ge(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Ua(t, null, r, n) : lc(e, t, r, n), t.child;
			case 11: return uc(e, t, t.type, t.pendingProps, n);
			case 7: return lc(e, t, t.pendingProps, n), t.child;
			case 8: return lc(e, t, t.pendingProps.children, n), t.child;
			case 12: return lc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, $i(t, t.type, r.value), lc(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, aa(t), a = oa(a), r = r(a), t.flags |= 1, lc(e, t, r, n), t.child;
			case 14: return dc(e, t, t.type, t.pendingProps, n);
			case 15: return fc(e, t, t.type, t.pendingProps, n);
			case 19: return Nc(e, t, n);
			case 31: return vc(e, t, n);
			case 22: return pc(e, t, n, t.pendingProps);
			case 24: return aa(t), r = oa(fa), e === null ? (a = wa(), a === null && (a = Gl, o = pa(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Ka(t), $i(t, fa, a)) : ((e.lanes & n) !== 0 && (qa(e, t), eo(t, null, null, n), $a()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, $i(t, fa, r), r !== a.cache && na(t, [fa], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), $i(t, fa, r))), lc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Rc(e) {
		e.flags |= 4;
	}
	function zc(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (Au()) e.flags |= 8192;
				else throw Pa = Aa, Oa;
			}
		} else e.flags &= -16777217;
	}
	function Bc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) {
			if (Au()) e.flags |= 8192;
			else throw Pa = Aa, Oa;
		}
	}
	function Vc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : nt(), e.lanes |= t, nu |= t);
	}
	function Hc(e, t) {
		if (!P) switch (e.tailMode) {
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
	function Uc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Wc(e, t, n) {
		var r = t.pendingProps;
		switch (Ii(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Uc(t), null;
			case 1: return Uc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ea(fa), ve(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ki(t) ? Rc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ji())), Uc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Rc(t), o === null ? (Uc(t), zc(t, a, null, r, n)) : (Uc(t), Bc(t, o))) : o ? o === e.memoizedState ? (Uc(t), t.flags &= -16777217) : (Rc(t), Uc(t), Bc(t, o)) : (e = e.memoizedProps, e !== r && Rc(t), Uc(t), zc(t, a, e, r, n)), null;
			case 27:
				if (Se(t), n = me.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Rc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Uc(t), null;
					}
					e = fe.current, Ki(t) ? Wi(t, e) : (e = ff(a, r, n), t.stateNode = e, Rc(t));
				}
				return Uc(t), null;
			case 5:
				if (Se(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Rc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Uc(t), null;
					}
					if (o = fe.current, Ki(t)) Wi(t, o);
					else {
						var s = Ud(me.current);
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
						o[j] = t, o[mt] = r;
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
						a: switch (Ld(o, a, r), a) {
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
						r && Rc(t);
					}
				}
				return Uc(t), zc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Rc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = me.current, Ki(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Ri, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[j] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Fd(e.nodeValue, n)), e || Ui(t, !0);
					} else e = Ud(e).createTextNode(r), e[j] = t, t.stateNode = e;
				}
				return Uc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ki(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[j] = t;
						} else qi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Uc(t), e = !1;
					} else n = Ji(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (mo(t), t) : (mo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Uc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Ki(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[j] = t;
						} else qi(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Uc(t), a = !1;
					} else a = Ji(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (mo(t), t) : (mo(t), null);
				}
				return mo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Vc(t, t.updateQueue), Uc(t), null);
			case 4: return ve(), e === null && Ed(t.stateNode.containerInfo), Uc(t), null;
			case 10: return ea(t.type), Uc(t), null;
			case 19:
				if (D(ho), r = t.memoizedState, r === null) return Uc(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Hc(r, !1);
					else {
						if (U !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = go(e), o !== null) {
								for (t.flags |= 128, Hc(r, !1), e = o.updateQueue, t.updateQueue = e, Vc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) gi(n, e), n = n.sibling;
								return O(ho, ho.current & 1 | 2), P && Ni(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Ne() > cu && (t.flags |= 128, a = !0, Hc(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = go(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Vc(t, e), Hc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !P) return Uc(t), null;
						} else 2 * Ne() - r.renderingStartTime > cu && n !== 536870912 && (t.flags |= 128, a = !0, Hc(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Uc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ne(), e.sibling = null, n = ho.current, O(ho, a ? n & 1 | 2 : n & 1), P && Ni(t, r.treeForkCount), e);
			case 22:
			case 23: return mo(t), oo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Uc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Uc(t), n = t.updateQueue, n !== null && Vc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && D(Ca), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ea(fa), Uc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Gc(e, t) {
		switch (Ii(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ea(fa), ve(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Se(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (mo(t), t.alternate === null) throw Error(i(340));
					qi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (mo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					qi();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return D(ho), null;
			case 4: return ve(), null;
			case 10: return ea(t.type), null;
			case 22:
			case 23: return mo(t), oo(), e !== null && D(Ca), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ea(fa), null;
			case 25: return null;
			default: return null;
		}
	}
	function Kc(e, t) {
		switch (Ii(t), t.tag) {
			case 3:
				ea(fa), ve();
				break;
			case 26:
			case 27:
			case 5:
				Se(t);
				break;
			case 4:
				ve();
				break;
			case 31:
				t.memoizedState !== null && mo(t);
				break;
			case 13:
				mo(t);
				break;
			case 19:
				D(ho);
				break;
			case 10:
				ea(t.type);
				break;
			case 22:
			case 23:
				mo(t), oo(), e !== null && D(Ca);
				break;
			case 24: ea(fa);
		}
	}
	function qc(e, t) {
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
			G(t, t.return, e);
		}
	}
	function Jc(e, t, n) {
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
								G(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			G(t, t.return, e);
		}
	}
	function Yc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				no(t, n);
			} catch (t) {
				G(e, e.return, t);
			}
		}
	}
	function Xc(e, t, n) {
		n.props = Zs(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			G(e, t, n);
		}
	}
	function Zc(e, t) {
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
			G(e, t, n);
		}
	}
	function Qc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				G(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				G(e, t, n);
			}
			else n.current = null;
		}
	}
	function $c(e) {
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
			G(e, e.return, t);
		}
	}
	function el(e, t, n) {
		try {
			var r = e.stateNode;
			Rd(r, e.type, n, t), r[mt] = t;
		} catch (t) {
			G(e, e.return, t);
		}
	}
	function tl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function nl(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || tl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function rl(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = on));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (rl(e, t, n), e = e.sibling; e !== null;) rl(e, t, n), e = e.sibling;
	}
	function il(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (il(e, t, n), e = e.sibling; e !== null;) il(e, t, n), e = e.sibling;
	}
	function al(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Ld(t, r, n), t[j] = e, t[mt] = n;
		} catch (t) {
			G(e, e.return, t);
		}
	}
	var ol = !1, sl = !1, cl = !1, ll = typeof WeakSet == "function" ? WeakSet : Set, ul = null;
	function dl(e, t) {
		if (e = e.containerInfo, Vd = sp, e = Mr(e), Nr(e)) {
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
		for (Hd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, ul = t; ul !== null;) if (t = ul, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, ul = e;
		else for (; ul !== null;) {
			switch (t = ul, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Zs(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							G(n, n.return, e);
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
				e.return = t.return, ul = e;
				break;
			}
			ul = t.return;
		}
	}
	function fl(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				z(e, n), r & 4 && qc(5, n);
				break;
			case 1:
				if (z(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						G(n, n.return, e);
					}
					else {
						var i = Zs(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							G(n, n.return, e);
						}
					}
				}
				r & 64 && Yc(n), r & 512 && Zc(n, n.return);
				break;
			case 3:
				if (z(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						no(e, t);
					} catch (e) {
						G(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && al(n);
			case 26:
			case 5:
				z(e, n), t === null && r & 4 && $c(n), r & 512 && Zc(n, n.return);
				break;
			case 12:
				z(e, n);
				break;
			case 31:
				z(e, n), r & 4 && vl(e, n);
				break;
			case 13:
				z(e, n), r & 4 && yl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = ed.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || ol, !r) {
					t = t !== null && t.memoizedState !== null || sl, i = ol;
					var a = sl;
					ol = r, (sl = t) && !a ? Ol(e, n, !!(n.subtreeFlags & 8772)) : z(e, n), ol = i, sl = a;
				}
				break;
			case 30: break;
			default: z(e, n);
		}
	}
	function pl(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, pl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && xt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var ml = null, hl = !1;
	function gl(e, t, n) {
		for (n = n.child; n !== null;) _l(e, t, n), n = n.sibling;
	}
	function _l(e, t, n) {
		if (Ue && typeof Ue.onCommitFiberUnmount == "function") try {
			Ue.onCommitFiberUnmount(He, n);
		} catch {}
		switch (n.tag) {
			case 26:
				sl || Qc(n, t), gl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				sl || Qc(n, t);
				var r = ml, i = hl;
				Zd(n.type) && (ml = n.stateNode, hl = !1), gl(e, t, n), pf(n.stateNode), ml = r, hl = i;
				break;
			case 5: sl || Qc(n, t);
			case 6:
				if (r = ml, i = hl, ml = null, gl(e, t, n), ml = r, hl = i, ml !== null) {
					if (hl) try {
						(ml.nodeType === 9 ? ml.body : ml.nodeName === "HTML" ? ml.ownerDocument.body : ml).removeChild(n.stateNode);
					} catch (e) {
						G(n, t, e);
					}
					else try {
						ml.removeChild(n.stateNode);
					} catch (e) {
						G(n, t, e);
					}
				}
				break;
			case 18:
				ml !== null && (hl ? (e = ml, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(ml, n.stateNode));
				break;
			case 4:
				r = ml, i = hl, ml = n.stateNode.containerInfo, hl = !0, gl(e, t, n), ml = r, hl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Jc(2, n, t), sl || Jc(4, n, t), gl(e, t, n);
				break;
			case 1:
				sl || (Qc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Xc(n, t, r)), gl(e, t, n);
				break;
			case 21:
				gl(e, t, n);
				break;
			case 22:
				sl = (r = sl) || n.memoizedState !== null, gl(e, t, n), sl = r;
				break;
			default: gl(e, t, n);
		}
	}
	function vl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				G(t, t.return, e);
			}
		}
	}
	function yl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			G(t, t.return, e);
		}
	}
	function bl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new ll()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new ll()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function xl(e, t) {
		var n = bl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = td.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Sl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							ml = c.stateNode, hl = !1;
							break a;
						}
						break;
					case 5:
						ml = c.stateNode, hl = !1;
						break a;
					case 3:
					case 4:
						ml = c.stateNode.containerInfo, hl = !0;
						break a;
				}
				c = c.return;
			}
			if (ml === null) throw Error(i(160));
			_l(o, s, a), ml = null, hl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) wl(t, e), t = t.sibling;
	}
	var Cl = null;
	function wl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				Sl(t, e), Tl(e), r & 4 && (Jc(3, e, e.return), qc(3, e), Jc(5, e, e.return));
				break;
			case 1:
				Sl(t, e), Tl(e), r & 512 && (sl || n === null || Qc(n, n.return)), r & 64 && ol && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = Cl;
				if (Sl(t, e), Tl(e), r & 512 && (sl || n === null || Qc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								a: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									b: switch (r) {
										case "title":
											o = a.getElementsByTagName("title")[0], (!o || o[bt] || o[j] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Ld(o, r, n), o[j] = e, Et(o), r = o;
											break a;
										case "link":
											var s = Vf("link", "href", a).get(r + (n.href || ""));
											if (s) {
												for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Ld(o, r, n), a.head.appendChild(o);
											break;
										case "meta":
											if (s = Vf("meta", "content", a).get(r + (n.content || ""))) {
												for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Ld(o, r, n), a.head.appendChild(o);
											break;
										default: throw Error(i(468, r));
									}
									o[j] = e, Et(o), r = o;
								}
								e.stateNode = r;
							} else Hf(a, e.type, e.stateNode);
						} else e.stateNode = If(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && el(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				Sl(t, e), Tl(e), r & 512 && (sl || n === null || Qc(n, n.return)), n !== null && r & 4 && el(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (Sl(t, e), Tl(e), r & 512 && (sl || n === null || Qc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						Zt(a, "");
					} catch (t) {
						G(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, el(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (cl = !0);
				break;
			case 6:
				if (Sl(t, e), Tl(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						G(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, a = Cl, Cl = gf(t.containerInfo), Sl(t, e), Cl = a, Tl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					G(e, e.return, t);
				}
				cl && (cl = !1, El(e));
				break;
			case 4:
				r = Cl, Cl = gf(e.stateNode.containerInfo), Sl(t, e), Tl(e), Cl = r;
				break;
			case 12:
				Sl(t, e), Tl(e);
				break;
			case 31:
				Sl(t, e), Tl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, xl(e, r)));
				break;
			case 13:
				Sl(t, e), Tl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (ou = Ne()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, xl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = ol, d = sl;
				if (ol = u || a, sl = d || l, Sl(t, e), sl = d, ol = u, Tl(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || ol || sl || Dl(e)), n = null, t = e;;) {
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
								G(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								G(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? $d(m, !0) : $d(l.stateNode, !1);
							} catch (e) {
								G(l, l.return, e);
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
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, xl(e, n))));
				break;
			case 19:
				Sl(t, e), Tl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, xl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: Sl(t, e), Tl(e);
		}
	}
	function Tl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (tl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						il(e, nl(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Zt(o, ""), n.flags &= -33), il(e, nl(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						rl(e, nl(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				G(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function El(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			El(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function z(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) fl(e, t.alternate, t), t = t.sibling;
	}
	function Dl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Jc(4, t, t.return), Dl(t);
					break;
				case 1:
					Qc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Xc(t, t.return, n), Dl(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Qc(t, t.return), Dl(t);
					break;
				case 22:
					t.memoizedState === null && Dl(t);
					break;
				case 30:
					Dl(t);
					break;
				default: Dl(t);
			}
			e = e.sibling;
		}
	}
	function Ol(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Ol(i, a, n), qc(4, a);
					break;
				case 1:
					if (Ol(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						G(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) to(c[i], s);
						} catch (e) {
							G(r, r.return, e);
						}
					}
					n && o & 64 && Yc(a), Zc(a, a.return);
					break;
				case 27: al(a);
				case 26:
				case 5:
					Ol(i, a, n), n && r === null && o & 4 && $c(a), Zc(a, a.return);
					break;
				case 12:
					Ol(i, a, n);
					break;
				case 31:
					Ol(i, a, n), n && o & 4 && vl(i, a);
					break;
				case 13:
					Ol(i, a, n), n && o & 4 && yl(i, a);
					break;
				case 22:
					a.memoizedState === null && Ol(i, a, n), Zc(a, a.return);
					break;
				case 30: break;
				default: Ol(i, a, n);
			}
			t = t.sibling;
		}
	}
	function kl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ma(n));
	}
	function Al(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ma(e));
	}
	function jl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Ml(e, t, n, r), t = t.sibling;
	}
	function Ml(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				jl(e, t, n, r), i & 2048 && qc(9, t);
				break;
			case 1:
				jl(e, t, n, r);
				break;
			case 3:
				jl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ma(e)));
				break;
			case 12:
				if (i & 2048) {
					jl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						G(t, t.return, e);
					}
				} else jl(e, t, n, r);
				break;
			case 31:
				jl(e, t, n, r);
				break;
			case 13:
				jl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? jl(e, t, n, r) : (a._visibility |= 2, Nl(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? jl(e, t, n, r) : Pl(e, t), i & 2048 && kl(o, t);
				break;
			case 24:
				jl(e, t, n, r), i & 2048 && Al(t.alternate, t);
				break;
			default: jl(e, t, n, r);
		}
	}
	function Nl(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Nl(a, o, s, c, i), qc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Nl(a, o, s, c, i)) : u._visibility & 2 ? Nl(a, o, s, c, i) : Pl(a, o), i && l & 2048 && kl(o.alternate, o);
					break;
				case 24:
					Nl(a, o, s, c, i), i && l & 2048 && Al(o.alternate, o);
					break;
				default: Nl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Pl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Pl(n, r), i & 2048 && kl(r.alternate, r);
					break;
				case 24:
					Pl(n, r), i & 2048 && Al(r.alternate, r);
					break;
				default: Pl(n, r);
			}
			t = t.sibling;
		}
	}
	var Fl = 8192;
	function Il(e, t, n) {
		if (e.subtreeFlags & Fl) for (e = e.child; e !== null;) Ll(e, t, n), e = e.sibling;
	}
	function Ll(e, t, n) {
		switch (e.tag) {
			case 26:
				Il(e, t, n), e.flags & Fl && e.memoizedState !== null && Gf(n, Cl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Il(e, t, n);
				break;
			case 3:
			case 4:
				var r = Cl;
				Cl = gf(e.stateNode.containerInfo), Il(e, t, n), Cl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Fl, Fl = 16777216, Il(e, t, n), Fl = r) : Il(e, t, n));
				break;
			default: Il(e, t, n);
		}
	}
	function Rl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function zl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ul = r, Hl(r, e);
			}
			Rl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Bl(e), e = e.sibling;
	}
	function Bl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				zl(e), e.flags & 2048 && Jc(9, e, e.return);
				break;
			case 3:
				zl(e);
				break;
			case 12:
				zl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Vl(e)) : zl(e);
				break;
			default: zl(e);
		}
	}
	function Vl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				ul = r, Hl(r, e);
			}
			Rl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Jc(8, t, t.return), Vl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Vl(t));
					break;
				default: Vl(t);
			}
			e = e.sibling;
		}
	}
	function Hl(e, t) {
		for (; ul !== null;) {
			var n = ul;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Jc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ma(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, ul = r;
			else a: for (n = e; ul !== null;) {
				r = ul;
				var i = r.sibling, a = r.return;
				if (pl(r), r === n) {
					ul = null;
					break a;
				}
				if (i !== null) {
					i.return = a, ul = i;
					break a;
				}
				ul = a;
			}
		}
	}
	var Ul = {
		getCacheForType: function(e) {
			var t = oa(fa), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return oa(fa).controller.signal;
		}
	}, Wl = typeof WeakMap == "function" ? WeakMap : Map, B = 0, Gl = null, V = null, H = 0, Kl = 0, ql = null, Jl = !1, Yl = !1, Xl = !1, Zl = 0, U = 0, Ql = 0, $l = 0, eu = 0, tu = 0, nu = 0, ru = null, iu = null, au = !1, ou = 0, su = 0, cu = Infinity, lu = null, uu = null, du = 0, fu = null, pu = null, mu = 0, hu = 0, gu = null, _u = null, vu = 0, W = null;
	function yu() {
		return B & 2 && H !== 0 ? H & -H : T.T === null ? dt() : hd();
	}
	function bu() {
		if (tu === 0) {
			if (!(H & 536870912) || P) {
				var e = Xe;
				Xe <<= 1, !(Xe & 3932160) && (Xe = 262144), tu = e;
			} else tu = 536870912;
		}
		return e = so.current, e !== null && (e.flags |= 32), tu;
	}
	function xu(e, t, n) {
		(e === Gl && (Kl === 2 || Kl === 9) || e.cancelPendingCommit !== null) && (Ou(e, 0), Tu(e, H, tu, !1)), it(e, n), B & 2 && e === Gl || (e === Gl && (!(B & 2) && ($l |= n), U === 4 && Tu(e, H, tu, !1)), sd(e));
	}
	function Su(e, t, n) {
		if (B & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || et(e, t), a = r ? Iu(e, t) : Pu(e, t, !0), o = r;
		do {
			if (a === 0) {
				Yl && !r && Tu(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !wu(n)) a = Pu(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = ru;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Ou(c, s).flags |= 256), s = Pu(c, s, !1), s !== 2) {
								if (Xl && !l) {
									c.errorRecoveryDisabledLanes |= o, $l |= o, a = 4;
									break a;
								}
								o = iu, iu = a, o !== null && (iu === null ? iu = o : iu.push.apply(iu, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Ou(e, 0), Tu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							Tu(r, t, tu, !Jl);
							break a;
						case 2:
							iu = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = ou + 300 - Ne(), 10 < a)) {
						if (Tu(r, t, tu, !Jl), $e(r, 0, !0) !== 0) break a;
						mu = t, r.timeoutHandle = Q(Cu.bind(null, r, n, iu, lu, au, t, tu, $l, nu, Jl, o, "Throttled", -0, 0), a);
						break a;
					}
					Cu(r, n, iu, lu, au, t, tu, $l, nu, Jl, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		sd(e);
	}
	function Cu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: on
			}, Ll(t, a, d);
			var m = (a & 62914560) === a ? ou - Ne() : (a & 4194048) === a ? su - Ne() : 0;
			if (m = qf(d, m), m !== null) {
				mu = a, e.cancelPendingCommit = m(Uu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), Tu(e, a, o, !l);
				return;
			}
		}
		Uu(e, t, a, n, r, i, o, s, c);
	}
	function wu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!N(a(), i)) return !1;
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
	function Tu(e, t, n, r) {
		t &= ~eu, t &= ~$l, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ge(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && ot(e, n, t);
	}
	function Eu() {
		return B & 6 ? !0 : (cd(0, !1), !1);
	}
	function Du() {
		if (V !== null) {
			if (Kl === 0) var e = V.return;
			else e = V, Qi = Zi = null, Po(e), La = null, Ra = 0, e = V;
			for (; e !== null;) Kc(e.alternate, e), e = e.return;
			V = null;
		}
	}
	function Ou(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, $(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), mu = 0, Du(), Gl = e, V = n = hi(e.current, null), H = t, Kl = 0, ql = null, Jl = !1, Yl = et(e, t), Xl = !1, nu = tu = eu = $l = Ql = U = 0, iu = ru = null, au = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ge(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Zl = t, ai(), n;
	}
	function ku(e, t) {
		I = null, T.H = Us, t === Da || t === ka ? (t = Fa(), Kl = 3) : t === Oa ? (t = Fa(), Kl = 4) : Kl = t === sc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, ql = t, V === null && (U = 1, tc(e, Ci(t, e.current)));
	}
	function Au() {
		var e = so.current;
		return e === null ? !0 : (H & 4194048) === H ? co === null : (H & 62914560) === H || H & 536870912 ? e === co : !1;
	}
	function ju() {
		var e = T.H;
		return T.H = Us, e === null ? Us : e;
	}
	function Mu() {
		var e = T.A;
		return T.A = Ul, e;
	}
	function Nu() {
		U = 4, Jl || (H & 4194048) !== H && so.current !== null || (Yl = !0), !(Ql & 134217727) && !($l & 134217727) || Gl === null || Tu(Gl, H, tu, !1);
	}
	function Pu(e, t, n) {
		var r = B;
		B |= 2;
		var i = ju(), a = Mu();
		(Gl !== e || H !== t) && (lu = null, Ou(e, t)), t = !1;
		var o = U;
		a: do
			try {
				if (Kl !== 0 && V !== null) {
					var s = V, c = ql;
					switch (Kl) {
						case 8:
							Du(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							so.current === null && (t = !0);
							var l = Kl;
							if (Kl = 0, ql = null, Bu(e, s, c, l), n && Yl) {
								o = 0;
								break a;
							}
							break;
						default: l = Kl, Kl = 0, ql = null, Bu(e, s, c, l);
					}
				}
				Fu(), o = U;
				break;
			} catch (t) {
				ku(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Qi = Zi = null, B = r, T.H = i, T.A = a, V === null && (Gl = null, H = 0, ai()), o;
	}
	function Fu() {
		for (; V !== null;) Ru(V);
	}
	function Iu(e, t) {
		var n = B;
		B |= 2;
		var r = ju(), a = Mu();
		Gl !== e || H !== t ? (lu = null, cu = Ne() + 500, Ou(e, t)) : Yl = et(e, t);
		a: do
			try {
				if (Kl !== 0 && V !== null) {
					t = V;
					var o = ql;
					b: switch (Kl) {
						case 1:
							Kl = 0, ql = null, Bu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (ja(o)) {
								Kl = 0, ql = null, zu(t);
								break;
							}
							t = function() {
								Kl !== 2 && Kl !== 9 || Gl !== e || (Kl = 7), sd(e);
							}, o.then(t, t);
							break a;
						case 3:
							Kl = 7;
							break a;
						case 4:
							Kl = 5;
							break a;
						case 7:
							ja(o) ? (Kl = 0, ql = null, zu(t)) : (Kl = 0, ql = null, Bu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (V.tag) {
								case 26: s = V.memoizedState;
								case 5:
								case 27:
									var c = V;
									if (s ? Wf(s) : c.stateNode.complete) {
										Kl = 0, ql = null;
										var l = c.sibling;
										if (l !== null) V = l;
										else {
											var u = c.return;
											u === null ? V = null : (V = u, Vu(u));
										}
										break b;
									}
							}
							Kl = 0, ql = null, Bu(e, t, o, 5);
							break;
						case 6:
							Kl = 0, ql = null, Bu(e, t, o, 6);
							break;
						case 8:
							Du(), U = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				Lu();
				break;
			} catch (t) {
				ku(e, t);
			}
		while (1);
		return Qi = Zi = null, T.H = r, T.A = a, B = n, V === null ? (Gl = null, H = 0, ai(), U) : 0;
	}
	function Lu() {
		for (; V !== null && !je();) Ru(V);
	}
	function Ru(e) {
		var t = Lc(e.alternate, e, Zl);
		e.memoizedProps = e.pendingProps, t === null ? Vu(e) : V = t;
	}
	function zu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = xc(n, t, t.pendingProps, t.type, void 0, H);
				break;
			case 11:
				t = xc(n, t, t.pendingProps, t.type.render, t.ref, H);
				break;
			case 5: Po(t);
			default: Kc(n, t), t = V = gi(t, Zl), t = Lc(n, t, Zl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Vu(e) : V = t;
	}
	function Bu(e, t, n, r) {
		Qi = Zi = null, Po(t), La = null, Ra = 0;
		var i = t.return;
		try {
			if (oc(e, i, t, n, H)) {
				U = 1, tc(e, Ci(n, e.current)), V = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw V = i, t;
			U = 1, tc(e, Ci(n, e.current)), V = null;
			return;
		}
		t.flags & 32768 ? (P || r === 1 ? e = !0 : Yl || H & 536870912 ? e = !1 : (Jl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = so.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Hu(t, e)) : Vu(t);
	}
	function Vu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Hu(t, Jl);
				return;
			}
			e = t.return;
			var n = Wc(t.alternate, t, Zl);
			if (n !== null) {
				V = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				V = t;
				return;
			}
			V = t = e;
		} while (t !== null);
		U === 0 && (U = 5);
	}
	function Hu(e, t) {
		do {
			var n = Gc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, V = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				V = e;
				return;
			}
			V = e = n;
		} while (e !== null);
		U = 6, V = null;
	}
	function Uu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Ju();
		while (du !== 0);
		if (B & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= ii, at(e, n, o, s, c, l), e === Gl && (V = Gl = null, H = 0), pu = t, fu = e, mu = n, hu = o, gu = a, _u = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, nd(Le, function() {
				return Yu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = T.T, T.T = null, a = E.p, E.p = 2, s = B, B |= 4;
				try {
					dl(e, t, n);
				} finally {
					B = s, E.p = a, T.T = r;
				}
			}
			du = 1, Wu(), Gu(), Ku();
		}
	}
	function Wu() {
		if (du === 1) {
			du = 0;
			var e = fu, t = pu, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = T.T, T.T = null;
				var r = E.p;
				E.p = 2;
				var i = B;
				B |= 4;
				try {
					wl(t, e);
					var a = Hd, o = Mr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && jr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Nr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = Ar(s, h), v = Ar(s, g);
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
					sp = !!Vd, Hd = Vd = null;
				} finally {
					B = i, E.p = r, T.T = n;
				}
			}
			e.current = t, du = 2;
		}
	}
	function Gu() {
		if (du === 2) {
			du = 0;
			var e = fu, t = pu, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = T.T, T.T = null;
				var r = E.p;
				E.p = 2;
				var i = B;
				B |= 4;
				try {
					fl(e, t.alternate, t);
				} finally {
					B = i, E.p = r, T.T = n;
				}
			}
			du = 3;
		}
	}
	function Ku() {
		if (du === 4 || du === 3) {
			du = 0, Me();
			var e = fu, t = pu, n = mu, r = _u;
			t.subtreeFlags & 10256 || t.flags & 10256 ? du = 5 : (du = 0, pu = fu = null, qu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (uu = null), ut(n), t = t.stateNode, Ue && typeof Ue.onCommitFiberRoot == "function") try {
				Ue.onCommitFiberRoot(He, t, void 0, (t.current.flags & 128) == 128);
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
			mu & 3 && Ju(), sd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === W ? vu++ : (vu = 0, W = e) : vu = 0, cd(0, !1);
		}
	}
	function qu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ma(t)));
	}
	function Ju() {
		return Wu(), Gu(), Ku(), Yu();
	}
	function Yu() {
		if (du !== 5) return !1;
		var e = fu, t = hu;
		hu = 0;
		var n = ut(mu), r = T.T, a = E.p;
		try {
			E.p = 32 > n ? 32 : n, T.T = null, n = gu, gu = null;
			var o = fu, s = mu;
			if (du = 0, pu = fu = null, mu = 0, B & 6) throw Error(i(331));
			var c = B;
			if (B |= 4, Bl(o.current), Ml(o, o.current, s, n), B = c, cd(0, !1), Ue && typeof Ue.onPostCommitFiberRoot == "function") try {
				Ue.onPostCommitFiberRoot(He, o);
			} catch {}
			return !0;
		} finally {
			E.p = a, T.T = r, qu(e, t);
		}
	}
	function Xu(e, t, n) {
		t = Ci(n, t), t = rc(e.stateNode, t, 2), e = Ya(e, t, 2), e !== null && (it(e, 2), sd(e));
	}
	function G(e, t, n) {
		if (e.tag === 3) Xu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Xu(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (uu === null || !uu.has(r))) {
					e = Ci(n, e), n = ic(2), r = Ya(t, n, 2), r !== null && (ac(n, r, t, e), it(r, 2), sd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Zu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Wl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Xl = !0, i.add(n), e = Qu.bind(null, e, t, n), t.then(e, e));
	}
	function Qu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Gl === e && (H & n) === n && (U === 4 || U === 3 && (H & 62914560) === H && 300 > Ne() - ou ? !(B & 2) && Ou(e, 0) : eu |= n, nu === H && (nu = 0)), sd(e);
	}
	function $u(e, t) {
		t === 0 && (t = nt()), e = ci(e, t), e !== null && (it(e, t), sd(e));
	}
	function ed(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), $u(e, n);
	}
	function td(e, t) {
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
		r !== null && r.delete(t), $u(e, n);
	}
	function nd(e, t) {
		return Ae(e, t);
	}
	var rd = null, id = null, ad = !1, od = !1, K = !1, q = 0;
	function sd(e) {
		e !== id && e.next === null && (id === null ? rd = id = e : id = id.next = e), od = !0, ad || (ad = !0, md());
	}
	function cd(e, t) {
		if (!K && od) {
			K = !0;
			do
				for (var n = !1, r = rd; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - Ge(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, pd(r, a));
						} else a = H, a = $e(r, r === Gl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || et(r, a) || (n = !0, pd(r, a));
					}
					r = r.next;
				}
			while (n);
			K = !1;
		}
	}
	function ld() {
		ud();
	}
	function ud() {
		od = ad = !1;
		var e = 0;
		q !== 0 && qd() && (e = q);
		for (var t = Ne(), n = null, r = rd; r !== null;) {
			var i = r.next, a = dd(r, t);
			a === 0 ? (r.next = null, n === null ? rd = i : n.next = i, i === null && (id = n)) : (n = r, (e !== 0 || a & 3) && (od = !0)), r = i;
		}
		du !== 0 && du !== 5 || cd(e, !1), q !== 0 && (q = 0);
	}
	function dd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ge(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = tt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Gl, n = H, n = $e(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Kl === 2 || Kl === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && A(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || et(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && A(r), ut(n)) {
				case 2:
				case 8:
					n = Ie;
					break;
				case 32:
					n = Le;
					break;
				case 268435456:
					n = ze;
					break;
				default: n = Le;
			}
			return r = fd.bind(null, e), n = Ae(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && A(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function fd(e, t) {
		if (du !== 0 && du !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Ju() && e.callbackNode !== n) return null;
		var r = H;
		return r = $e(e, e === Gl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Su(e, r, t), dd(e, Ne()), e.callbackNode != null && e.callbackNode === n ? fd.bind(null, e) : null);
	}
	function pd(e, t) {
		if (Ju()) return null;
		Su(e, t, !0);
	}
	function md() {
		Yd(function() {
			B & 6 ? Ae(Fe, ld) : ud();
		});
	}
	function hd() {
		if (q === 0) {
			var e = _a;
			e === 0 && (e = Ye, Ye <<= 1, !(Ye & 261888) && (Ye = 256)), q = e;
		}
		return q;
	}
	function gd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : an("" + e);
	}
	function _d(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function vd(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = gd((i[mt] || null).action), o = r.submitter;
			o && (t = (t = o[mt] || null) ? gd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Dn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (q !== 0) {
								var e = o ? _d(i, o) : new FormData(i);
								ks(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? _d(i, o) : new FormData(i), ks(n, {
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
	for (var yd = 0; yd < $r.length; yd++) {
		var bd = $r[yd];
		ei(bd.toLowerCase(), "on" + (bd[0].toUpperCase() + bd.slice(1)));
	}
	ei(Gr, "onAnimationEnd"), ei(Kr, "onAnimationIteration"), ei(qr, "onAnimationStart"), ei("dblclick", "onDoubleClick"), ei("focusin", "onFocus"), ei("focusout", "onBlur"), ei(Jr, "onTransitionRun"), ei(Yr, "onTransitionStart"), ei(Xr, "onTransitionCancel"), ei(Zr, "onTransitionEnd"), At("onMouseEnter", ["mouseout", "mouseover"]), At("onMouseLeave", ["mouseout", "mouseover"]), At("onPointerEnter", ["pointerout", "pointerover"]), At("onPointerLeave", ["pointerout", "pointerover"]), kt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), kt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), kt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), kt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), kt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), kt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var xd = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Sd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xd));
	function Cd(e, t) {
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
						ti(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						ti(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function J(e, t) {
		var n = t[gt];
		n === void 0 && (n = t[gt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Dd(t, e, 2, !1), n.add(r));
	}
	function wd(e, t, n) {
		var r = 0;
		t && (r |= 4), Dd(n, e, r, t);
	}
	var Td = "_reactListening" + Math.random().toString(36).slice(2);
	function Ed(e) {
		if (!e[Td]) {
			e[Td] = !0, Dt.forEach(function(t) {
				t !== "selectionchange" && (Sd.has(t) || wd(t, !1, e), wd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[Td] || (t[Td] = !0, wd("selectionchange", !1, t));
		}
	}
	function Dd(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !gn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function Y(e, t, n, r, i) {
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
					if (s = St(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		pn(function() {
			var r = a, i = cn(n), s = [];
			a: {
				var c = Qr.get(e);
				if (c !== void 0) {
					var l = Dn, u = e;
					switch (e) {
						case "keypress": if (Sn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Gn;
							break;
						case "focusin":
							u = "focus", l = In;
							break;
						case "focusout":
							u = "blur", l = In;
							break;
						case "beforeblur":
						case "afterblur":
							l = In;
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
							l = Pn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = Fn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = qn;
							break;
						case Gr:
						case Kr:
						case qr:
							l = Ln;
							break;
						case Zr:
							l = Jn;
							break;
						case "scroll":
						case "scrollend":
							l = kn;
							break;
						case "wheel":
							l = Yn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Rn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Kn;
							break;
						case "toggle":
						case "beforetoggle": l = Xn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = mn(m, p), g != null && d.push(Od(m, g, h))), f) break;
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
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== sn && (u = n.relatedTarget || n.fromElement) && (St(u) || u[ht])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? St(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Pn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Kn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : wt(l), h = u == null ? c : wt(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, St(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Ad, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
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
						l !== null && jd(s, c, l, d, !1), u !== null && f !== null && jd(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? wt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = gr;
					else if (ur(c)) {
						if (_r) v = Er;
						else {
							v = wr;
							var y = Cr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && tn(r.elementType) && (v = gr) : v = Tr;
					if (v &&= v(e, r)) {
						dr(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && qt(c, "number", c.value);
				}
				switch (y = r ? wt(r) : window, e) {
					case "focusin":
						(ur(y) || y.contentEditable === "true") && (Fr = y, Ir = r, Lr = null);
						break;
					case "focusout":
						Lr = Ir = Fr = null;
						break;
					case "mousedown":
						Rr = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Rr = !1, zr(s, n, i);
						break;
					case "selectionchange": if (Pr) break;
					case "keydown":
					case "keyup": zr(s, n, i);
				}
				var b;
				if (Qn) b: {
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
				else or ? ir(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (tr && n.locale !== "ko" && (or || x !== "onCompositionStart" ? x === "onCompositionEnd" && or && (b = xn()) : (vn = i, yn = "value" in vn ? vn.value : vn.textContent, or = !0)), y = kd(r, x), 0 < y.length && (x = new zn(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = ar(n), b !== null && (x.data = b)))), (b = er ? sr(e, n) : cr(e, n)) && (x = kd(r, "onBeforeInput"), 0 < x.length && (y = new zn("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), vd(s, e, r, n, i);
			}
			Cd(s, t);
		});
	}
	function Od(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function kd(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = mn(e, n), i != null && r.unshift(Od(e, i, a)), i = mn(e, t), i != null && r.push(Od(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Ad(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function jd(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = mn(n, a), l != null && o.unshift(Od(n, l, c))) : i || (l = mn(n, a), l != null && o.push(Od(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var Md = /\r\n?/g, Nd = /\u0000|\uFFFD/g;
	function Pd(e) {
		return (typeof e == "string" ? e : "" + e).replace(Md, "\n").replace(Nd, "");
	}
	function Fd(e, t) {
		return t = Pd(t), Pd(e) === t;
	}
	function X(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Zt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Zt(e, "" + r);
				break;
			case "className":
				It(e, "class", r);
				break;
			case "tabIndex":
				It(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				It(e, n, r);
				break;
			case "style":
				en(e, r, o);
				break;
			case "data": if (t !== "object") {
				It(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = an("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && X(e, t, "name", a.name, a, null), X(e, t, "formEncType", a.formEncType, a, null), X(e, t, "formMethod", a.formMethod, a, null), X(e, t, "formTarget", a.formTarget, a, null)) : (X(e, t, "encType", a.encType, a, null), X(e, t, "method", a.method, a, null), X(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = an("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = on);
				break;
			case "onScroll":
				r != null && J("scroll", e);
				break;
			case "onScrollEnd":
				r != null && J("scrollend", e);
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
				n = an("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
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
				J("beforetoggle", e), J("toggle", e), Ft(e, "popover", r);
				break;
			case "xlinkActuate":
				Lt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Lt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Lt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Lt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Lt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Lt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Lt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Lt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Lt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ft(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = nn.get(n) || n, Ft(e, n, r));
		}
	}
	function Id(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				en(e, r, o);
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
				typeof r == "string" ? Zt(e, r) : (typeof r == "number" || typeof r == "bigint") && Zt(e, "" + r);
				break;
			case "onScroll":
				r != null && J("scroll", e);
				break;
			case "onScrollEnd":
				r != null && J("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = on);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!Ot.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[mt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ft(e, n, r);
			}
		}
	}
	function Ld(e, t, n) {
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
				J("error", e), J("load", e);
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
						default: X(e, t, o, s, n, null);
					}
				}
				a && X(e, t, "srcSet", n.srcSet, n, null), r && X(e, t, "src", n.src, n, null);
				return;
			case "input":
				J("invalid", e);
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
						default: X(e, t, r, d, n, null);
					}
				}
				Kt(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in J("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: X(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Jt(e, !!r, n, !0) : Jt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in J("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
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
					default: X(e, t, s, c, n, null);
				}
				Xt(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: X(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				J("beforetoggle", e), J("toggle", e), J("cancel", e), J("close", e);
				break;
			case "iframe":
			case "object":
				J("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < xd.length; r++) J(xd[r], e);
				break;
			case "image":
				J("error", e), J("load", e);
				break;
			case "details":
				J("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": J("error", e), J("load", e);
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
					default: X(e, t, u, r, n, null);
				}
				return;
			default: if (tn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Id(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && X(e, t, c, r, n, null));
	}
	function Rd(e, t, n, r) {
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
						default: r.hasOwnProperty(m) || X(e, t, m, null, r, f);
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
						default: m !== f && X(e, t, p, m, r, f);
					}
				}
				Gt(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || X(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && X(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Jt(e, !!n, n ? [] : "", !1) : Jt(e, !!n, t, !0)) : Jt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: X(e, t, c, null, r, a);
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
					default: a !== o && X(e, t, s, a, r, o);
				}
				Yt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: X(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: X(e, t, l, p, r, m);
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
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && X(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: X(e, t, u, p, r, m);
				}
				return;
			default: if (tn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Id(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Id(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && X(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || X(e, t, f, p, r, m);
	}
	function zd(e) {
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
	function Bd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && zd(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && zd(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Vd = null, Hd = null;
	function Ud(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Wd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Gd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Kd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Z = null;
	function qd() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== Z && (Z = e, !0) : (Z = null, !1);
	}
	var Q = typeof setTimeout == "function" ? setTimeout : void 0, $ = typeof clearTimeout == "function" ? clearTimeout : void 0, Jd = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : Jd === void 0 ? Q : function(e) {
		return Jd.resolve(null).then(e).catch(Xd);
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
						a[bt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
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
					ef(n), xt(n);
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
			} else if (!e[bt]) switch (t) {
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
		switch (t = Ud(n), e) {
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
		xt(e);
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
		var e = _f.f(), t = Eu();
		return e || t;
	}
	function yf(e) {
		var t = Ct(e);
		t !== null && t.tag === 5 && t.type === "form" ? js(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Wt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Ld(t, "link", e), Et(t), r.head.appendChild(t)));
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
			var i = "link[rel=\"preload\"][as=\"" + Wt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Wt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Wt(n.imageSizes) + "\"]")) : i += "[href=\"" + Wt(e) + "\"]";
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
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Ld(t, "link", e), Et(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Wt(r) + "\"][href=\"" + Wt(e) + "\"]", a = i;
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
				r = n.createElement("link"), Ld(r, "link", e), Et(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = Tt(r).hoistableStyles, a = Af(e);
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
					Et(c), Ld(c, "link", e), c._p = new Promise(function(e, t) {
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
			var r = Tt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), Et(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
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
			var r = Tt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), Et(a), Ld(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var a = (a = me.current) ? gf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = Tt(a).hoistableStyles, r = n.get(t), r || (r = {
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
					var o = Tt(a).hoistableStyles, s = o.get(e);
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
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = Tt(a).hoistableScripts, r = n.get(t), r || (r = {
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
		return "href=\"" + Wt(e) + "\"";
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
		}), Ld(t, "link", n), Et(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Wt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Wt(n.href) + "\"]");
				if (r) return t.instance = r, Et(r), r;
				var a = f({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Et(r), Ld(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, Et(o), o;
				r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), Et(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Ld(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, Et(a), a) : (r = n, (a = mf.get(o)) && (r = f({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Et(a), Ld(a, "link", r), e.head.appendChild(a), t.instance = a);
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
			if (!(a[bt] || a[j] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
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
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Et(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), Et(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Ld(a, "link", r), n.instance = a;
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
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Bd());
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
		_currentValue: ce,
		_currentValue2: ce,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = rt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = rt(0), this.hiddenUpdates = rt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = pi(3, null, null, t), e.current = a, a.stateNode = e, t = pa(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ka(a), e;
	}
	function tp(e) {
		return e ? (e = di, e) : di;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ja(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Ya(e, r, t), n !== null && (xu(n, e, t), Xa(n, e, t));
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
			var t = ci(e, 67108864);
			t !== null && xu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = yu();
			t = lt(t);
			var n = ci(e, t);
			n !== null && xu(n, e, t), ip(e, t);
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
			if (i === null) Y(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = Ct(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Qe(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ge(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									sd(a), !(B & 6) && (cu = Ne() + 500, cd(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = ci(a, 2), s !== null && xu(s, a, 2), Eu(), ip(a, 2);
					}
					if (a = dp(r), a === null && Y(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else Y(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = cn(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = St(e), e !== null) {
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
			case "message": switch (Pe()) {
				case Fe: return 2;
				case Ie: return 8;
				case Le:
				case Re: return 32;
				case ze: return 268435456;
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
		}, t !== null && (t = Ct(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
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
		var t = St(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, ft(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, ft(e.priority, function() {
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
				sn = r, n.target.dispatchEvent(r), sn = null;
			} else return t = Ct(n), t !== null && ap(t), e.blockedOn = n, !1;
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
				var a = Ct(n);
				a !== null && (e.splice(t, 3), t -= 3, ks(a, {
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
			var i = n[r], a = n[r + 1], o = i[mt] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[mt] || null) s = o.formAction;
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
		np(n, yu(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), Eu(), t[ht] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = dt();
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
			He = zp.inject(Rp), Ue = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Qs, s = $s, c = ec;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[ht] = t.current, Ed(e), new Fp(t);
	};
})), Ce = /* @__PURE__ */ pe(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = Se();
})), we = /* @__PURE__ */ pe(((e) => {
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
})), Te = /* @__PURE__ */ pe(((e, t) => {
	t.exports = we();
})), Ee = /* @__PURE__ */ pe(((e) => {
	var t = _e();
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
})), De = /* @__PURE__ */ pe(((e, t) => {
	t.exports = Ee();
})), Oe = /* @__PURE__ */ pe(((e) => {
	var t = _e(), n = De();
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
})), ke = /* @__PURE__ */ pe(((e, t) => {
	t.exports = Oe();
})), k = /* @__PURE__ */ he(_e(), 1), Ae = Ce(), A = Te(), je = /* @__PURE__ */ he(ke(), 1), Me = (e) => {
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
}, Ne = ((e) => e ? Me(e) : Me), { useSyncExternalStoreWithSelector: Pe } = je.default, Fe = (e) => e;
function Ie(e, t = Fe, n) {
	let r = Pe(e.subscribe, e.getState, e.getInitialState, t, n);
	return k.useDebugValue(r), r;
}
var Le = (e, t) => {
	let n = Ne(e), r = (e, r = t) => Ie(n, e, r);
	return Object.assign(r, n), r;
}, Re = ((e, t) => e ? Le(e, t) : Le);
typeof window < "u" && (window.document?.createElement || window.navigator?.product === "ReactNative") ? k.useLayoutEffect : k.useEffect;
function ze(e, t, n) {
	if (!e) return;
	if (n(e) === !0) return e;
	let r = t ? e.return : e.child;
	for (; r;) {
		let e = ze(r, t, n);
		if (e) return e;
		r = t ? null : r.sibling;
	}
}
function Be(e) {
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
var Ve = /* @__PURE__ */ Be(/* @__PURE__ */ k.createContext(null)), He = class extends k.Component {
	render() {
		return /* @__PURE__ */ k.createElement(Ve.Provider, { value: this._reactInternals }, this.props.children);
	}
};
function Ue() {
	let e = k.useContext(Ve);
	if (e === null) throw Error("its-fine: useFiber must be called within a <FiberProvider />!");
	let t = k.useId();
	return k.useMemo(() => {
		for (let n of [e, e?.alternate]) {
			if (!n) continue;
			let e = ze(n, !1, (e) => {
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
var We = Symbol.for("react.context"), Ge = (e) => typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === We;
function Ke() {
	let e = Ue(), [t] = k.useState(() => /* @__PURE__ */ new Map());
	t.clear();
	let n = e;
	for (; n;) {
		let e = n.type;
		Ge(e) && e !== Ve && !t.has(e) && t.set(e, k.use(Be(e))), n = n.return;
	}
	return t;
}
function qe() {
	let e = Ke();
	return k.useMemo(() => Array.from(e.keys()).reduce((t, n) => (r) => /* @__PURE__ */ k.createElement(t, null, /* @__PURE__ */ k.createElement(n.Provider, {
		...r,
		value: e.get(n)
	})), (e) => /* @__PURE__ */ k.createElement(He, { ...e })), [e]);
}
function Je(e) {
	if (typeof requestAnimationFrame == "function") {
		let t = requestAnimationFrame(e);
		return () => cancelAnimationFrame(t);
	}
	let t = setTimeout(e, 16);
	return () => clearTimeout(t);
}
function Ye() {
	if (!k.Activity) throw Error("its-fine: useActivityBridge requires React 19.2 or later!");
	let e = Ue(), [t] = k.useState(() => {
		let t = [], n = !1;
		ze(e, !0, (e) => {
			if (e.elementType === k.Activity) {
				let n = e.child?.tag === 22 ? e.child.stateNode : null;
				if (typeof n?._visibility != "number") throw Error("its-fine: unsupported React Activity internals!");
				t.push(n);
			} else e.tag === 22 && e.return?.elementType !== k.Activity && (n = !0);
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
				o.mounted && !o.connected && n && t.length > 0 ? a ||= Je(() => {
					a = void 0, o.sync(!0);
				}) : (a?.(), a = void 0);
				let s = r;
				if (o.mounted ? o.connected ? s = "visible" : e && (s = t.every((e) => !!(e._visibility & 1)) ? "visible" : "hidden") : s = "hidden", r !== s) {
					r = s;
					for (let e of i) e();
				}
			},
			Bridge({ children: e }) {
				return /* @__PURE__ */ k.createElement(k.Activity, { mode: k.useSyncExternalStore(o.subscribe, () => r, () => "hidden") }, e);
			}
		};
		return o;
	});
	return k.useInsertionEffect(() => (t.mounted = !0, queueMicrotask(() => t.sync(!1)), () => {
		t.mounted = !1, queueMicrotask(() => t.sync(!1));
	}), [t]), k.useLayoutEffect(() => (t.connected = !0, t.sync(!1), () => {
		t.connected = !1, t.sync(!0);
	}), [t]), t.Bridge;
}
// node_modules/scheduler/cjs/scheduler.production.js
var Xe = /* @__PURE__ */ pe(((e) => {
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
			if (n(c) !== null) m = !0, S || (S = !0, ie());
			else {
				var t = n(l);
				t !== null && oe(x, t.startTime - e);
			}
		}
	}
	var S = !1, ee = -1, C = 5, te = -1;
	function ne() {
		return g ? !0 : !(e.unstable_now() - te < C);
	}
	function re() {
		if (g = !1, S) {
			var t = e.unstable_now();
			te = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(ee), ee = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && ne());) {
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
				i ? ie() : S = !1;
			}
		}
	}
	var ie;
	if (typeof y == "function") ie = function() {
		y(re);
	};
	else if (typeof MessageChannel < "u") {
		var ae = new MessageChannel(), w = ae.port2;
		ae.port1.onmessage = re, ie = function() {
			w.postMessage(null);
		};
	} else ie = function() {
		_(re, 0);
	};
	function oe(t, n) {
		ee = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : C = 0 < e ? Math.floor(1e3 / e) : 5;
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
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(ee), ee = -1) : h = !0, oe(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, ie()))), r;
	}, e.unstable_shouldYield = ne, e.unstable_wrapCallback = function(e) {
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
})), Ze = /* @__PURE__ */ he((/* @__PURE__ */ pe(((e, t) => {
	t.exports = Xe();
})))()), Qe = /* @__PURE__ */ ((e, t) => typeof window < "u" && ((e = window.document)?.createElement || (t = window.navigator)?.product === "ReactNative"))() ? k.useLayoutEffect : k.useEffect;
function $e(e) {
	let t = k.useRef(e);
	return Qe(() => void (t.current = e), [e]), t;
}
function et({ promise: e, onSettled: t }) {
	return k.use(e), Qe(t, [t]), null;
}
function tt() {
	let [e, t] = k.useState(null), n = k.useCallback(() => t(null), []), r = k.useCallback((e) => t((t) => t ?? Promise.resolve(e).then(() => {}, () => {})), []);
	return [e ? /*#__PURE__*/ (0, A.jsx)(k.Suspense, {
		fallback: null,
		children: /*#__PURE__*/ (0, A.jsx)(et, {
			promise: e,
			onSettled: n
		})
	}) : null, r];
}
var nt = k.Activity ? Ye : () => k.Fragment;
function rt() {
	let e = Ue(), t = qe(), n = nt();
	return k.useMemo(() => ({ children: r }) => {
		let i = ze(e, !0, (e) => e.type === k.StrictMode) ? k.StrictMode : k.Fragment;
		return /*#__PURE__*/ (0, A.jsx)(i, { children: /*#__PURE__*/ (0, A.jsx)(n, { children: /*#__PURE__*/ (0, A.jsx)(t, { children: r }) }) });
	}, [
		e,
		t,
		n
	]);
}
function it({ set: e }) {
	return Qe(() => (e(new Promise(() => null)), () => e(!1)), [e]), null;
}
var at = /* @__PURE__ */ ((e) => (e = class extends k.Component {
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
function ot(e) {
	let t = e.root;
	for (; t.getState().previousRoot;) t = t.getState().previousRoot;
	return t;
}
var st = (e) => e && e.isOrthographicCamera, ct = (e) => e && e.hasOwnProperty("current"), lt = (e) => e != null && (typeof e == "string" || typeof e == "number" || e.isColor), ut = () => {};
function dt(e) {
	let t = typeof window < "u" ? window.devicePixelRatio ?? 2 : 1;
	return Array.isArray(e) ? Math.min(Math.max(e[0], t), e[1]) : e;
}
function ft(e) {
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
function pt(e) {
	return e.__r3f?.root.getState();
}
var j = {
	obj: (e) => e === Object(e) && !j.arr(e) && typeof e != "function",
	fun: (e) => typeof e == "function",
	str: (e) => typeof e == "string",
	num: (e) => typeof e == "number",
	boo: (e) => typeof e == "boolean",
	und: (e) => e === void 0,
	nul: (e) => e === null,
	arr: (e) => Array.isArray(e),
	equ(e, t, { arrays: n = "shallow", objects: r = "reference", strict: i = !0 } = {}) {
		if (typeof e != typeof t || !!e != !!t) return !1;
		if (j.str(e) || j.num(e) || j.boo(e)) return e === t;
		let a = j.obj(e);
		if (a && r === "reference") return e === t;
		let o = j.arr(e);
		if (o && n === "reference") return e === t;
		if ((o || a) && e === t) return !0;
		let s;
		for (s in e) if (!(s in t)) return !1;
		if (a && n === "shallow" && r === "shallow") {
			for (s in i ? t : e) if (!j.equ(e[s], t[s], {
				strict: i,
				objects: "reference"
			})) return !1;
		} else for (s in i ? t : e) if (e[s] !== t[s]) return !1;
		if (j.und(s)) {
			if (o && e.length === 0 && t.length === 0 || a && Object.keys(e).length === 0 && Object.keys(t).length === 0) return !0;
			if (e !== t) return !1;
		}
		return !0;
	}
};
function mt(e) {
	e.type !== "Scene" && (e.dispose == null || e.dispose());
	for (let t in e) {
		let n = e[t];
		n?.type !== "Scene" && (n == null || n.dispose == null || n.dispose());
	}
}
var ht = [
	"children",
	"key",
	"ref"
];
function gt(e) {
	let t = {};
	for (let n in e) ht.includes(n) || (t[n] = e[n]);
	return t;
}
function _t(e, t, n, r) {
	let i = e, a = i?.__r3f;
	return a || (a = {
		root: t,
		type: n,
		parent: null,
		children: [],
		props: gt(r),
		object: i,
		eventCount: 0,
		handlers: {},
		previousVisible: void 0,
		isHidden: !1
	}, i && (i.__r3f = a)), a;
}
function vt(e, t) {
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
var yt = /-\d+$/;
function bt(e, t) {
	if (j.str(t.props.attach)) {
		if (yt.test(t.props.attach)) {
			let n = t.props.attach.replace(yt, ""), { root: r, key: i } = vt(e.object, n);
			Array.isArray(r[i]) || (r[i] = []);
		}
		let { root: n, key: r } = vt(e.object, t.props.attach);
		t.previousAttach = n[r], n[r] = t.object;
	} else j.fun(t.props.attach) && (t.previousAttach = t.props.attach(e.object, t.object));
}
function xt(e, t) {
	if (j.str(t.props.attach)) {
		let { root: n, key: r } = vt(e.object, t.props.attach), i = t.previousAttach;
		i === void 0 ? delete n[r] : n[r] = i;
	} else t.previousAttach == null || t.previousAttach(e.object, t.object);
	delete t.previousAttach;
}
var St = [
	...ht,
	"args",
	"dispose",
	"attach",
	"object",
	"onUpdate",
	"dispose"
], Ct = /* @__PURE__ */ new Map();
function wt(e) {
	let t = Ct.get(e.constructor);
	try {
		t || (t = new e.constructor(), Ct.set(e.constructor, t));
	} catch {}
	return t;
}
function Tt(e, t) {
	let n = {};
	for (let r in t) if (!St.includes(r) && !j.equ(t[r], e.props[r])) {
		n[r] = t[r];
		for (let e in t) e.startsWith(`${r}-`) && (n[e] = t[e]);
	}
	for (let r in e.props) {
		if (St.includes(r) || t.hasOwnProperty(r)) continue;
		let { root: i, key: a } = vt(e.object, r);
		if (i.constructor && i.constructor.length === 0) {
			let e = wt(i);
			j.und(e) || (n[r] = e[a]);
		} else n[r] = 0;
	}
	return n;
}
var Et = [
	"map",
	"emissiveMap",
	"sheenColorMap",
	"specularColorMap",
	"envMap"
], Dt = /^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/;
function Ot(t, n) {
	var r;
	let i = t.__r3f, a = i && ot(i).getState(), o = i?.eventCount;
	for (let r in n) {
		let o = n[r];
		if (St.includes(r)) continue;
		if (i && Dt.test(r)) {
			typeof o == "function" ? i.handlers[r] = o : delete i.handlers[r], i.eventCount = Object.keys(i.handlers).length;
			continue;
		}
		if (o === void 0) continue;
		if (r === "visible" && i != null && i.isHidden && i.previousVisible !== void 0) {
			i.previousVisible = o;
			continue;
		}
		let { root: c, key: l, target: u } = vt(t, r);
		if (u === void 0 && (typeof c != "object" || !c)) throw Error(`R3F: Cannot set "${r}". Ensure it is an object before setting "${l}".`);
		if (u instanceof e.Layers && o instanceof e.Layers) u.mask = o.mask;
		else if (u instanceof e.Color && lt(o)) u.set(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof u.copy == "function" && o != null && o.constructor && u.constructor === o.constructor) u.copy(o);
		else if (typeof u == "object" && u && typeof u.set == "function" && Array.isArray(o)) typeof u.fromArray == "function" ? u.fromArray(o) : u.set(...o);
		else if (typeof u == "object" && u && typeof u.set == "function" && typeof o == "number") typeof u.setScalar == "function" ? u.setScalar(o) : u.set(o);
		else if (c instanceof e.ShaderMaterial && l === "uniforms" && j.obj(o)) {
			j.obj(c.uniforms) || (c.uniforms = {});
			let e = c.uniforms, t = o;
			for (let n in t) {
				let r = t[n], i = e[n];
				i ? Object.assign(i, r) : e[n] = { ...r };
			}
		} else {
			var s;
			c[l] = o, a && !a.linear && Et.includes(l) && (s = c[l]) != null && s.isTexture && c[l].format === e.RGBAFormat && c[l].type === e.UnsignedByteType && (c[l].colorSpace = e.SRGBColorSpace);
		}
	}
	if (i != null && i.parent && a != null && a.internal && (r = i.object) != null && r.isObject3D && o !== i.eventCount) {
		let e = i.object, t = a.internal.interaction.indexOf(e);
		t > -1 && a.internal.interaction.splice(t, 1), i.eventCount && e.raycast !== null && a.internal.interaction.push(e);
	}
	return i && i.props.attach === void 0 && (i.object.isBufferGeometry ? i.props.attach = "geometry" : i.object.isMaterial && (i.props.attach = "material")), i && kt(i), t;
}
function kt(e) {
	var t;
	if (!e.parent) return;
	e.props.onUpdate == null || e.props.onUpdate(e.object);
	let n = (t = e.root) == null || t.getState == null ? void 0 : t.getState();
	n && n.internal.frames === 0 && n.invalidate();
}
function At(e, t) {
	e.manual || (st(e) ? (e.left = t.width / -2, e.right = t.width / 2, e.top = t.height / 2, e.bottom = t.height / -2) : e.aspect = t.width / t.height, e.updateProjectionMatrix());
}
var jt = (e) => e?.isObject3D;
function Mt(e) {
	return (e.eventObject || e.object).uuid + "/" + e.index + e.instanceId;
}
function Nt(e, t, n, r) {
	let i = n.get(t);
	i && (n.delete(t), n.size === 0 && (e.delete(r), i.target.releasePointerCapture(r)));
}
function Pt(e, t, n) {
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
			r.hovered.set(Mt(a), a);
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
function Ft(e, t) {
	let { internal: n } = e.getState();
	n.interaction = n.interaction.filter((e) => e !== t), n.initialHits = n.initialHits.filter((e) => e !== t), n.hovered.forEach((e, r) => {
		(e.eventObject === t || e.object === t) && n.hovered.delete(r);
	}), n.capturedMap.forEach((e, r) => {
		Nt(n.capturedMap, t, e, r);
	});
}
function It(t) {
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
			let t = pt(o[e]);
			t && (t.raycaster.camera = void 0);
		}
		r.previousRoot || r.events.compute == null || r.events.compute(e, r);
		function s(t) {
			let n = pt(t);
			return !n || !n.events.enabled || n.raycaster.camera === null ? [] : (n.raycaster.camera === void 0 && (n.events.compute == null || n.events.compute(e, n, n.previousRoot?.getState()), n.raycaster.camera === void 0 && (n.raycaster.camera = null)), n.raycaster.camera ? n.raycaster.intersectObject(t, !0) : []);
		}
		let c = o.flatMap(s).sort((e, t) => {
			let n = pt(e.object), r = pt(t.object);
			return !n || !r ? e.distance - t.distance : r.events.priority - n.events.priority || e.distance - t.distance;
		}).filter((e) => {
			let t = Mt(e);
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
		if ("pointerId" in e && r.internal.capturedMap.has(e.pointerId)) for (let t of r.internal.capturedMap.get(e.pointerId).values()) i.has(Mt(t.intersection)) || a.push(t.intersection);
		return a;
	}
	function a(t, n, r, i) {
		if (t.length) {
			let a = { stopped: !1 };
			for (let s of t) {
				let c = pt(s.object);
				if (c || s.object.traverseAncestors((e) => {
					let t = pt(e);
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
						t && Nt(f.capturedMap, s.eventObject, t, e);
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
			if (n.hovered.delete(Mt(t)), r != null && r.eventCount) {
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
						let e = Mt(t), n = u.hovered.get(e);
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
var Lt = (e) => typeof e?.then == "function", M = (e) => Object.assign(Promise.resolve(e), {
	status: "fulfilled",
	value: e
}), Rt = (e) => {
	let t = Promise.reject(e);
	return t.catch(() => {}), Object.assign(t, {
		status: "rejected",
		reason: e
	});
}, zt = () => {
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
}, Bt = (e) => !!(e != null && e.render);
function Vt(t, n) {
	let r = {
		canvas: t,
		powerPreference: "high-performance",
		antialias: !0,
		alpha: !0
	};
	return typeof n == "function" ? n(r) : Bt(n) ? n : new e.WebGLRenderer({
		...r,
		...n
	});
}
function Ht(e) {
	if ((e.hasInitialized == null ? void 0 : e.hasInitialized()) === !1) return;
	let t = Wt(() => {
		var t;
		return e.dispose ? e.dispose() : (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
	});
	if (Lt(t)) return Promise.resolve(t).catch((e) => console.warn("[R3F] Error disposing renderer", e)).then(() => Wt(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss()));
	Wt(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
}
function Ut(e, t) {
	if (e) {
		if (t) return Ht(e);
		Wt(() => {
			var t;
			return (t = e.renderLists) == null || t.dispose == null ? void 0 : t.dispose();
		}), Wt(() => e.forceContextLoss == null ? void 0 : e.forceContextLoss());
	}
}
function Wt(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
var Gt = /* @__PURE__ */ k.createContext(null), Kt = (t, n) => {
	let r = Re((r, i) => {
		let a = new e.Vector3(), o = new e.Vector3(), s = new e.Vector3();
		function c(e = i().camera, t = o, n = i().size) {
			let { width: r, height: c, top: l, left: u } = n, d = r / c;
			t.isVector3 ? s.copy(t) : s.set(...t);
			let f = e.getWorldPosition(a).distanceTo(s);
			if (st(e)) return {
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
				let n = dt(e);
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
				lastEvent: /*#__PURE__*/ k.createRef(),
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
			a = t, o = n.dpr, At(e, t), n.dpr > 0 && i.setPixelRatio(n.dpr);
			let r = typeof HTMLCanvasElement < "u" && i.domElement instanceof HTMLCanvasElement;
			i.setSize(t.width, t.height, r);
		}
		e !== s && (s = e, c((t) => ({ viewport: {
			...t.viewport,
			...t.viewport.getCurrentViewport(e)
		} })));
	}), r.subscribe((e) => t(e)), r;
};
function qt() {
	let e = k.useContext(Gt);
	if (!e) throw Error("R3F: Hooks can only be used within the Canvas component!");
	return e;
}
function Jt(e = (e) => e, t) {
	return qt()(e, t);
}
function Yt(e, t = 0) {
	let n = qt(), r = n.getState().internal.subscribe, i = $e(e);
	return Qe(() => r(i, t, n), [
		t,
		r,
		n
	]), null;
}
var Xt = 1, Zt = 8, Qt = 32, $t = 2, en = 268435456, tn = { objects: "shallow" };
function nn(e, t) {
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
function rn({ store: t, configuration: n }, r, i) {
	let { gl: a, scene: o, camera: s, shadows: c = !1, linear: l = !1, flat: u = !1, legacy: d = !1, frameloop: f = "always", dpr: p = [1, 2], performance: m, onPointerMissed: h } = i, g = nn(r, i.size), _ = {
		...i,
		shadows: c,
		linear: l,
		flat: u,
		legacy: d,
		frameloop: f,
		size: g
	}, v = t.getState(), y = v.gl, b = n.previous, x = (e) => !b || !j.equ(_[e], b[e], tn);
	n.previous = void 0;
	let S = v.raycaster;
	if (S || v.set({ raycaster: S = new e.Raycaster() }), x("raycaster")) {
		let { params: e, ...t } = i.raycaster ?? {};
		Ot(S, {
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
		t || (r.position.z = 5, s && (Ot(r, s), r.manual || ("aspect" in s || "left" in s || "right" in s || "bottom" in s || "top" in s) && (r.manual = !0, r.updateProjectionMatrix())), !v.camera && !(s != null && s.rotation) && r.lookAt(0, 0, 0)), v.set({ camera: r }), S.camera = r;
	}
	if (!v.scene) {
		let n;
		o != null && o.isScene ? (n = o, _t(n, t, "", {})) : (n = new e.Scene(), _t(n, t, "", {}), o && Ot(n, o)), v.set({ scene: n });
	}
	if (i.events && !v.events.handlers && v.set({ events: i.events(t) }), x("size") && v.setSize(g.width, g.height, g.top, g.left), v.viewport.dpr !== dt(p) && v.setDpr(p), x("frameloop") && v.setFrameloop(f), x("onPointerMissed") && v.set({ onPointerMissed: h }), m && x("performance") && v.set((e) => ({ performance: {
		...e.performance,
		...m
	} })), !v.xr) {
		let e = (e, n) => {
			let r = t.getState();
			r.frameloop !== "never" && ur(e, !0, r, n);
		}, n = () => {
			let n = t.getState();
			n.gl.xr.enabled = n.gl.xr.isPresenting, n.gl.xr.setAnimationLoop(n.gl.xr.isPresenting ? e : null), n.gl.xr.isPresenting || lr(n);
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
		if (y.shadowMap.enabled = !!c, j.boo(c)) y.shadowMap.type = e.PCFSoftShadowMap;
		else if (j.str(c)) {
			let t = {
				basic: e.BasicShadowMap,
				percentage: e.PCFShadowMap,
				soft: e.PCFSoftShadowMap,
				variance: e.VSMShadowMap
			};
			y.shadowMap.type = t[c] ?? e.PCFSoftShadowMap;
		} else j.obj(c) && Object.assign(y.shadowMap, c);
		(t !== y.shadowMap.enabled || n !== y.shadowMap.type) && (y.shadowMap.needsUpdate = !0);
	}
	let ee = a && !j.fun(a) && !Bt(a) ? a : void 0;
	x("legacy") && (e.ColorManagement.enabled = !d, v.set({ legacy: d })), x("linear") && (ee?.outputColorSpace === void 0 && (y.outputColorSpace = l ? e.LinearSRGBColorSpace : e.SRGBColorSpace), v.set({ linear: l })), x("flat") && (ee?.toneMapping === void 0 && (y.toneMapping = u ? e.NoToneMapping : e.ACESFilmicToneMapping), v.set({ flat: u })), ee && x("gl") && Ot(y, ee), n.previous = _;
}
function an(e) {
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
		o.viewport.dpr !== dt(c) && o.setDpr(c);
	}, r = ft(n);
	return () => {
		var e;
		r(), (e = t()) == null || e.removeEventListener == null || e.removeEventListener("sessionend", n);
	};
}
var on = {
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
function sn(e) {
	return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var cn = { exports: {} }, ln = { exports: {} };
ln.exports;
var un;
function dn() {
	return un || (un = 1, function(e) {
		e.exports = function(e) {
			function t(e, t, n, r) {
				return new uo(e, t, n, r);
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
				return typeof e != "object" || !e ? null : (e = qo && e[qo] || e["@@iterator"], typeof e == "function" ? e : null);
			}
			function u(e) {
				if (e == null) return null;
				if (typeof e == "function") return e.$$typeof === Yo ? null : e.displayName || e.name || null;
				if (typeof e == "string") return e;
				switch (e) {
					case Mo: return "Fragment";
					case Po: return "Profiler";
					case No: return "StrictMode";
					case Ro: return "Suspense";
					case zo: return "SuspenseList";
					case Ho: return "Activity";
					case Go: return "ViewTransition";
				}
				if (typeof e == "object") switch (e.$$typeof) {
					case jo: return "Portal";
					case Io: return e.displayName || "Context";
					case Fo: return (e._context.displayName || "Context") + ".Consumer";
					case Lo:
						var t = e.render;
						return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
					case Bo: return t = e.displayName || null, t === null ? u(e.type) || "Memo" : t;
					case Vo:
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
				0 > Nl || (e.current = Ml[Nl], Ml[Nl] = null, Nl--);
			}
			function p(e, t) {
				Nl++, Ml[Nl] = e.current, e.current = t;
			}
			function m(e) {
				return e >>>= 0, e === 0 ? 32 : 31 - (Il(e) / Ll | 0) | 0;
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
					var r = 31 - Fl(n), i = 1 << r;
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
				var e = Bl;
				return Bl <<= 1, !(Bl & 62914560) && (Bl = 4194304), e;
			}
			function x(e) {
				for (var t = [], n = 0; 31 > n; n++) t.push(e);
				return t;
			}
			function S(e, t) {
				e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
			}
			function ee(e, t, n, r, i, a) {
				var o = e.pendingLanes;
				e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
				var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
				for (n = o & ~n; 0 < n;) {
					var u = 31 - Fl(n), d = 1 << u;
					s[u] = 0, c[u] = -1;
					var f = l[u];
					if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
						var p = f[u];
						p !== null && (p.lane &= -536870913);
					}
					n &= ~d;
				}
				r !== 0 && C(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
			}
			function C(e, t, n) {
				e.pendingLanes |= t, e.suspendedLanes &= ~t;
				var r = 31 - Fl(t);
				e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
			}
			function te(e, t) {
				var n = e.entangledLanes |= t;
				for (e = e.entanglements; n;) {
					var r = 31 - Fl(n), i = 1 << r;
					i & t | e[r] & t && (e[r] |= t), n &= ~i;
				}
			}
			function ne(e, t) {
				var n = t & -t;
				return n = n & 42 ? 1 : re(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
			}
			function re(e) {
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
			function ie(e) {
				return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
			}
			function ae(e) {
				if (typeof ql == "function" && Jl(e), Xl && typeof Xl.setStrictMode == "function") try {
					Xl.setStrictMode(Yl, e);
				} catch {}
			}
			function w(e, t) {
				if (e.name != null && e.name !== "auto") return e.name;
				if (t.autoName !== null) return t.autoName;
				e = gf.identifierPrefix;
				var n = Zl++;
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
				if (eu === void 0) try {
					throw Error();
				} catch (e) {
					var t = e.stack.trim().match(/\n( *(at )?)/);
					eu = t && t[1] || "", tu = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
				}
				return "\n" + eu + e + tu;
			}
			function ce(e, t) {
				if (!e || nu) return "";
				nu = !0;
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
					nu = !1, Error.prepareStackTrace = n;
				}
				return (n = e ? e.displayName || e.name : "") ? E(n) : "";
			}
			function le(e, t) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5: return E(e.type);
					case 16: return E("Lazy");
					case 13: return e.child !== t && t !== null ? E("Suspense Fallback") : E("Suspense");
					case 19: return E("SuspenseList");
					case 0:
					case 15: return ce(e.type, !1);
					case 11: return ce(e.type.render, !1);
					case 1: return ce(e.type, !0);
					case 31: return E("Activity");
					case 30: return E("ViewTransition");
					default: return "";
				}
			}
			function ue(e) {
				try {
					var t = "", n = null;
					do
						t += le(e, n), n = e, e = e.return;
					while (e);
					return t;
				} catch (e) {
					return "\nError generating stack: " + e.message + "\n" + e.stack;
				}
			}
			function de(e, t) {
				if (typeof e == "object" && e) {
					var n = ru.get(e);
					return n === void 0 ? (t = {
						value: e,
						source: t,
						stack: ue(t)
					}, ru.set(e, t), t) : n;
				}
				return {
					value: e,
					source: t,
					stack: ue(t)
				};
			}
			function D(e, t) {
				iu[au++] = su, iu[au++] = ou, ou = e, su = t;
			}
			function O(e, t, n) {
				cu[lu++] = du, cu[lu++] = fu, cu[lu++] = uu, uu = e;
				var r = du;
				e = fu;
				var i = 32 - Fl(r) - 1;
				r &= ~(1 << i), n += 1;
				var a = 32 - Fl(t) + i;
				if (30 < a) {
					var o = i - i % 5;
					a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, du = 1 << 32 - Fl(t) + i | n << i | r, fu = a + e;
				} else du = 1 << a | n << i | r, fu = e;
			}
			function fe(e) {
				e.return !== null && (D(e, 1), O(e, 1, 0));
			}
			function pe(e) {
				for (; e === ou;) ou = iu[--au], iu[au] = null, su = iu[--au], iu[au] = null;
				for (; e === uu;) uu = cu[--lu], cu[lu] = null, fu = cu[--lu], cu[lu] = null, du = cu[--lu], cu[lu] = null;
			}
			function me(e, t) {
				cu[lu++] = du, cu[lu++] = fu, cu[lu++] = uu, du = t.id, fu = t.overflow, uu = e;
			}
			function he(e, t) {
				p(hu, t), p(mu, e), p(pu, null), e = ts(t), f(pu), p(pu, e);
			}
			function ge() {
				f(pu), f(mu), f(hu);
			}
			function _e(e) {
				var t = e.memoizedState;
				t !== null && (t = t.memoizedState, ps ? Ns._currentValue = t : Ns._currentValue2 = t, p(gu, e)), t = pu.current;
				var n = ns(t, e.type);
				t !== n && (p(mu, e), p(pu, n));
			}
			function ve(e) {
				mu.current === e && (f(pu), f(mu)), gu.current === e && (f(gu), ps ? Ns._currentValue = Ms : Ns._currentValue2 = Ms);
			}
			function ye(e) {
				throw Te(de(Error(r(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), xu;
			}
			function be(e, t) {
				if (!gs) throw Error(r(175));
				Jc(e.stateNode, e.type, e.memoizedProps, t, e) || ye(e, !0);
			}
			function xe(e) {
				for (_u = e.return; _u;) switch (_u.tag) {
					case 5:
					case 31:
					case 13:
						bu = !1;
						return;
					case 27:
					case 3:
						bu = !0;
						return;
					default: _u = _u.return;
				}
			}
			function Se(e) {
				if (!gs || e !== _u) return !1;
				if (!W) return xe(e), W = !0, !1;
				var t = e.tag;
				if (z ? t !== 3 && t !== 27 && (t !== 5 || ul(e.type) && !cs(e.type, e.memoizedProps)) && vu && ye(e) : t !== 3 && (t !== 5 || ul(e.type) && !cs(e.type, e.memoizedProps)) && vu && ye(e), xe(e), t === 13) {
					if (!gs) throw Error(r(316));
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					vu = $c(e);
				} else if (t === 31) {
					if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(317));
					vu = Qc(e);
				} else vu = z && t === 27 ? Rc(e.type, vu) : _u ? Lc(e.stateNode) : null;
				return !0;
			}
			function Ce() {
				gs && (vu = _u = null, W = !1);
			}
			function we() {
				var e = yu;
				return e !== null && (cf === null ? cf = e : cf.push.apply(cf, e), yu = null), e;
			}
			function Te(e) {
				yu === null ? yu = [e] : yu.push(e);
			}
			function Ee(e, t, n) {
				ps ? (p(Su, t._currentValue), t._currentValue = n) : (p(Su, t._currentValue2), t._currentValue2 = n);
			}
			function De(e) {
				var t = Su.current;
				ps ? e._currentValue = t : e._currentValue2 = t, f(Su);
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
							U(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
						}
					} else if (a === gu.current) {
						if (s = a.alternate, s === null) throw Error(r(387));
						s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Ns] : e.push(Ns));
					}
					a = a.return;
				}
				return e !== null && ke(t, e, n, i), t.flags |= 262144, e !== null;
			}
			function A(e) {
				for (e = e.firstContext; e !== null;) {
					var t = e.context;
					if (!U(ps ? t._currentValue : t._currentValue2, e.memoizedValue)) return !0;
					e = e.next;
				}
				return !1;
			}
			function je(e) {
				Cu = e, wu = null, e = e.dependencies, e !== null && (e.firstContext = null);
			}
			function Me(e) {
				return Pe(Cu, e);
			}
			function Ne(e, t) {
				return Cu === null && je(e), Pe(e, t);
			}
			function Pe(e, t) {
				var n = ps ? t._currentValue : t._currentValue2;
				if (t = {
					context: t,
					memoizedValue: n,
					next: null
				}, wu === null) {
					if (e === null) throw Error(r(308));
					wu = t, e.dependencies = {
						lanes: 0,
						firstContext: t
					}, e.flags |= 524288;
				} else wu = wu.next = t;
				return n;
			}
			function Fe() {
				return {
					controller: new Tu(),
					data: /* @__PURE__ */ new Map(),
					refCount: 0
				};
			}
			function Ie(e) {
				e.refCount--, e.refCount === 0 && Eu(Du, function() {
					e.controller.abort();
				});
			}
			function Le(e, t) {
				if (e.pendingLanes & 4194048) {
					var n = e.transitionTypes;
					for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
						var r = t[e];
						n.indexOf(r) === -1 && n.push(r);
					}
				}
			}
			function Re(e) {
				var t = e.transitionTypes;
				return e.transitionTypes = null, t;
			}
			function ze() {}
			function Be(e) {
				e !== ju && e.next === null && (ju === null ? Au = ju = e : ju = ju.next = e), Nu = !0, Mu || (Mu = !0, qe());
			}
			function Ve(e, t) {
				if (!Pu && Nu) {
					Pu = !0;
					do
						for (var n = !1, r = Au; r !== null;) {
							if (!t) {
								if (e !== 0) {
									var i = r.pendingLanes;
									if (i === 0) var a = 0;
									else {
										var o = r.suspendedLanes, s = r.pingedLanes;
										a = (1 << 31 - Fl(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
									}
									a !== 0 && (n = !0, Ke(r, a));
								} else a = $, a = g(r, r === qd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== fs), !(a & 3) || _(r, a) || (n = !0, Ke(r, a));
							}
							r = r.next;
						}
					while (n);
					Pu = !1;
				}
			}
			function He() {
				Ue();
			}
			function Ue() {
				Nu = Mu = !1;
				var e = 0;
				Fu !== 0 && Ss() && (e = Fu);
				for (var t = B(), n = null, r = Au; r !== null;) {
					var i = r.next, a = We(r, t);
					a === 0 ? (r.next = null, n === null ? Au = i : n.next = i, i === null && (ju = n)) : (n = r, (e !== 0 || a & 3) && (Nu = !0)), r = i;
				}
				hf !== 0 && hf !== 5 || Ve(e, !1), Fu !== 0 && (Fu = 0);
			}
			function We(e, t) {
				for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
					var o = 31 - Fl(a), s = 1 << o, c = i[o];
					c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = y(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
				}
				if (t = qd, n = $, n = g(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== fs), r = e.callbackNode, n === 0 || e === t && (Jd === 2 || Jd === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Hl(r), e.callbackNode = null, e.callbackPriority = 0;
				if (!(n & 3) || _(e, n)) {
					if (t = n & -n, t === e.callbackPriority) return t;
					switch (r !== null && Hl(r), ie(n)) {
						case 2:
						case 8:
							n = V;
							break;
						case 32:
							n = H;
							break;
						case 268435456:
							n = Kl;
							break;
						default: n = H;
					}
					return r = Ge.bind(null, e), n = Vl(n, r), e.callbackPriority = t, e.callbackNode = n, t;
				}
				return r !== null && r !== null && Hl(r), e.callbackPriority = 2, e.callbackNode = null, 2;
			}
			function Ge(e, t) {
				if (hf !== 0 && hf !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
				var n = e.callbackNode;
				if (to() && e.callbackNode !== n) return null;
				var r = $;
				return r = g(e, e === qd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== fs), r === 0 ? null : (Ea(e, r, t), We(e, B()), e.callbackNode != null && e.callbackNode === n ? Ge.bind(null, e) : null);
			}
			function Ke(e, t) {
				if (to()) return null;
				Ea(e, t, !0);
			}
			function qe() {
				Fs ? Is(function() {
					Z & 6 ? Vl(Gl, He) : Ue();
				}) : Vl(Gl, He);
			}
			function Je() {
				if (Fu === 0) {
					var e = Ru;
					e === 0 && (e = Rl, Rl <<= 1, !(Rl & 261888) && (Rl = 256)), Fu = e;
				}
				return Fu;
			}
			function Ye(e, t) {
				if (Iu === null) {
					var n = Iu = [];
					Lu = 0, Ru = Je(), zu = {
						status: "pending",
						value: void 0,
						then: function(e) {
							n.push(e);
						}
					};
				}
				return Lu++, t.then(Xe, Xe), t;
			}
			function Xe() {
				if (--Lu === 0 && (ku = null, Iu !== null)) {
					zu !== null && (zu.status = "fulfilled");
					var e = Iu;
					Iu = null, Ru = 0, zu = null;
					for (var t = 0; t < e.length; t++) (0, e[t])();
				}
			}
			function Qe(e, t) {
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
			function $e() {
				var e = Vu.current;
				return e === null ? qd.pooledCache : e;
			}
			function et(e, t) {
				t === null ? p(Vu, Vu.current) : p(Vu, t.pool);
			}
			function tt() {
				var e = $e();
				return e === null ? null : {
					parent: ps ? Ou._currentValue : Ou._currentValue2,
					pool: e
				};
			}
			function nt(e, t) {
				if (U(e, t)) return !0;
				if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
				var n = Object.keys(e), r = Object.keys(t);
				if (n.length !== r.length) return !1;
				for (r = 0; r < n.length; r++) {
					var i = n[r];
					if (!$l.call(t, i) || !U(e[i], t[i])) return !1;
				}
				return !0;
			}
			function rt(e) {
				return e = e.status, e === "fulfilled" || e === "rejected";
			}
			function it(e, t, n) {
				switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(ze, ze), t = n), t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, st(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
					default:
						if (typeof t.status == "string") t.then(ze, ze);
						else {
							if (e = qd, e !== null && 100 < e.shellSuspendCounter) throw Error(r(482));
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
							case "rejected": throw e = t.reason, st(e), e;
						}
						throw Ku = t, Hu;
				}
			}
			function at(e) {
				try {
					var t = e._init;
					return t(e._payload);
				} catch (e) {
					throw typeof e == "object" && e && typeof e.then == "function" ? (Ku = e, Hu) : e;
				}
			}
			function ot() {
				if (Ku === null) throw Error(r(459));
				var e = Ku;
				return Ku = null, e;
			}
			function st(e) {
				if (e === Hu || e === Wu) throw Error(r(483));
			}
			function ct(e) {
				var t = Ju;
				return Ju += 1, qu === null && (qu = []), it(qu, e, t);
			}
			function lt(e, t) {
				t = t.props.ref, e.ref = t === void 0 ? null : t;
			}
			function ut(e, t) {
				throw t.$$typeof === ko ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(r(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
			}
			function dt(e) {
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
					return e = po(e, t), e.index = 0, e.sibling = null, e;
				}
				function s(t, n, r) {
					return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
				}
				function c(t) {
					return e && t.alternate === null && (t.flags |= 134217730), t;
				}
				function u(e, t, n, r) {
					return t === null || t.tag !== 6 ? (t = _o(n, e.mode, r), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function d(e, t, n, r) {
					var i = n.type;
					return i === Mo ? (e = p(e, t, n.props.children, r, n.key), lt(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === Vo && at(i) === t.type) ? (t = o(t, n.props), lt(t, n), t.return = e, t) : (t = ho(n.type, n.key, n.props, null, e.mode, r), lt(t, n), t.return = e, t);
				}
				function f(e, t, n, r) {
					return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = vo(n, e.mode, r), t.return = e, t) : (t = o(t, n.children || []), t.return = e, t);
				}
				function p(e, t, n, r, i) {
					return t === null || t.tag !== 7 ? (t = go(n, e.mode, r, i), t.return = e, t) : (t = o(t, n), t.return = e, t);
				}
				function m(e, t, n) {
					if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = _o("" + t, e.mode, n), t.return = e, t;
					if (typeof t == "object" && t) {
						switch (t.$$typeof) {
							case Ao: return n = ho(t.type, t.key, t.props, null, e.mode, n), lt(n, t), n.return = e, n;
							case jo: return t = vo(t, e.mode, n), t.return = e, t;
							case Vo: return t = at(t), m(e, t, n);
						}
						if (Xo(t) || l(t)) return t = go(t, e.mode, n, null), t.return = e, t;
						if (typeof t.then == "function") return m(e, ct(t), n);
						if (t.$$typeof === Io) return m(e, Ne(e, t), n);
						ut(e, t);
					}
					return null;
				}
				function h(e, t, n, r) {
					var i = t === null ? null : t.key;
					if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? u(e, t, "" + n, r) : null;
					if (typeof n == "object" && n) {
						switch (n.$$typeof) {
							case Ao: return n.key === i ? d(e, t, n, r) : null;
							case jo: return n.key === i ? f(e, t, n, r) : null;
							case Vo: return n = at(n), h(e, t, n, r);
						}
						if (Xo(n) || l(n)) return i === null ? p(e, t, n, r, null) : null;
						if (typeof n.then == "function") return h(e, t, ct(n), r);
						if (n.$$typeof === Io) return h(e, t, Ne(e, n), r);
						ut(e, n);
					}
					return null;
				}
				function g(e, t, n, r, i) {
					if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, u(t, e, "" + r, i);
					if (typeof r == "object" && r) {
						switch (r.$$typeof) {
							case Ao: return e = e.get(r.key === null ? n : r.key) || null, d(t, e, r, i);
							case jo: return e = e.get(r.key === null ? n : r.key) || null, f(t, e, r, i);
							case Vo: return r = at(r), g(e, t, n, r, i);
						}
						if (Xo(r) || l(r)) return e = e.get(n) || null, p(t, e, r, i, null);
						if (typeof r.then == "function") return g(e, t, n, ct(r), i);
						if (r.$$typeof === Io) return g(e, t, n, Ne(t, r), i);
						ut(t, r);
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
					if (f === o.length) return i(t, d), W && D(t, f), l;
					if (d === null) {
						for (; f < o.length; f++) d = m(t, o[f], c), d !== null && (r = s(d, r, f), u === null ? l = d : u.sibling = d, u = d);
						return W && D(t, f), l;
					}
					for (d = a(d); f < o.length; f++) p = g(d, t, f, o[f], c), p !== null && (e && (_ = p.alternate, _ !== null && d.delete(_.key === null ? f : _.key)), r = s(p, r, f), u === null ? l = p : u.sibling = p, u = p);
					return e && d.forEach(function(e) {
						return n(t, e);
					}), W && D(t, f), l;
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
					if (v.done) return i(t, f), W && D(t, p), u;
					if (f === null) {
						for (; !v.done; p++, v = c.next()) v = m(t, v.value, l), v !== null && (o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
						return W && D(t, p), u;
					}
					for (f = a(f); !v.done; p++, v = c.next()) v = g(f, t, p, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && f.delete(_.key === null ? p : _.key)), o = s(v, o, p), d === null ? u = v : d.sibling = v, d = v);
					return e && f.forEach(function(e) {
						return n(t, e);
					}), W && D(t, p), u;
				}
				function y(e, t, a, s) {
					if (typeof a == "object" && a && a.type === Mo && a.key === null && a.props.ref === void 0 && (a = a.props.children), typeof a == "object" && a) {
						switch (a.$$typeof) {
							case Ao:
								e: {
									for (var u = a.key; t !== null;) {
										if (t.key === u) {
											if (u = a.type, u === Mo) {
												if (t.tag === 7) {
													i(e, t.sibling), s = o(t, a.props.children), lt(s, a), s.return = e, e = s;
													break e;
												}
											} else if (t.elementType === u || typeof u == "object" && u && u.$$typeof === Vo && at(u) === t.type) {
												i(e, t.sibling), s = o(t, a.props), lt(s, a), s.return = e, e = s;
												break e;
											}
											i(e, t);
											break;
										}
										n(e, t), t = t.sibling;
									}
									a.type === Mo ? (s = go(a.props.children, e.mode, s, a.key), lt(s, a), s.return = e, e = s) : (s = ho(a.type, a.key, a.props, null, e.mode, s), lt(s, a), s.return = e, e = s);
								}
								return c(e);
							case jo:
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
									s = vo(a, e.mode, s), s.return = e, e = s;
								}
								return c(e);
							case Vo: return a = at(a), y(e, t, a, s);
						}
						if (Xo(a)) return _(e, t, a, s);
						if (l(a)) {
							if (u = l(a), typeof u != "function") throw Error(r(150));
							return a = u.call(a), v(e, t, a, s);
						}
						if (typeof a.then == "function") return y(e, t, ct(a), s);
						if (a.$$typeof === Io) return y(e, t, Ne(e, a), s);
						ut(e, a);
					}
					return typeof a == "string" && a !== "" || typeof a == "number" || typeof a == "bigint" ? (a = "" + a, t !== null && t.tag === 6 ? (i(e, t.sibling), s = o(t, a), s.return = e, e = s) : (i(e, t), s = _o(a, e.mode, s), s.return = e, e = s), c(e)) : i(e, t);
				}
				return function(e, n, r, i) {
					try {
						Ju = 0;
						var a = y(e, n, r, i);
						return qu = null, a;
					} catch (n) {
						if (n === Hu || n === Wu) throw n;
						var o = t(29, n, null, e.mode);
						return o.lanes = i, o.return = e, o;
					}
				};
			}
			function ft() {
				for (var e = Zu, t = Qu = Zu = 0; t < e;) {
					var n = G[t];
					G[t++] = null;
					var r = G[t];
					G[t++] = null;
					var i = G[t];
					G[t++] = null;
					var a = G[t];
					if (G[t++] = null, r !== null && i !== null) {
						var o = r.pending;
						o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
					}
					a !== 0 && ht(n, i, a);
				}
			}
			function pt(e, t, n, r) {
				G[Zu++] = e, G[Zu++] = t, G[Zu++] = n, G[Zu++] = r, Qu |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
			}
			function j(e, t, n, r) {
				return pt(e, t, n, r), gt(e);
			}
			function mt(e, t) {
				return pt(e, null, null, t), gt(e);
			}
			function ht(e, t, n) {
				e.lanes |= n;
				var r = e.alternate;
				r !== null && (r.lanes |= n);
				for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
				return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Fl(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
			}
			function gt(e) {
				if (50 < Tf) throw Tf = 0, Ef = null, Error(r(185));
				for (var t = e.return; t !== null;) e = t, t = e.return;
				return e.tag === 3 ? e.stateNode : null;
			}
			function _t(e) {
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
			function vt(e, t) {
				e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
					baseState: e.baseState,
					firstBaseUpdate: e.firstBaseUpdate,
					lastBaseUpdate: e.lastBaseUpdate,
					shared: e.shared,
					callbacks: null
				});
			}
			function yt(e) {
				return {
					lane: e,
					tag: 0,
					payload: null,
					callback: null,
					next: null
				};
			}
			function bt(e, t, n) {
				var r = e.updateQueue;
				if (r === null) return null;
				if (r = r.shared, Z & 2) {
					var i = r.pending;
					return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = gt(e), ht(e, null, n), t;
				}
				return pt(e, r, t, n), gt(e);
			}
			function xt(e, t, n) {
				if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, te(e, n);
				}
			}
			function St(e, t) {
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
			function Ct() {
				if (ed) {
					var e = zu;
					if (e !== null) throw e;
				}
			}
			function wt(e, t, n, r) {
				ed = !1;
				var i = e.updateQueue;
				$u = !1;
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
						if (p ? ($ & f) === f : (r & f) === f) {
							f !== 0 && f === Ru && (ed = !0), u !== null && (u = u.next = {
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
										d = Oo({}, d, f);
										break e;
									case 2: $u = !0;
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
			function Tt(e, t) {
				if (typeof e != "function") throw Error(r(191, e));
				e.call(t);
			}
			function Et(e, t) {
				var n = e.callbacks;
				if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Tt(n[e], t);
			}
			function Dt(e, t) {
				e = $d, p(nd, e), p(td, t), $d = e | t.baseLanes;
			}
			function Ot() {
				p(nd, $d), p(td, td.current);
			}
			function kt() {
				$d = nd.current, f(td), f(nd);
			}
			function At(e) {
				var t = e.alternate;
				p(ad, ad.current & 1), p(rd, e), id === null && (t === null || td.current !== null || t.memoizedState !== null) && (id = e);
			}
			function jt(e) {
				p(ad, ad.current), p(rd, e), id === null && (id = e);
			}
			function Mt(e) {
				e.tag === 22 ? (p(ad, ad.current), p(rd, e), id === null && (id = e)) : Nt();
			}
			function Nt() {
				p(ad, ad.current), p(rd, rd.current);
			}
			function Pt(e) {
				f(rd), id === e && (id = null), f(ad);
			}
			function Ft(e, t) {
				p(rd, rd.current), p(ad, t);
			}
			function It(e) {
				f(ad), f(rd), id === e && (id = null);
			}
			function Lt(e) {
				for (var t = e; t !== null;) {
					if (t.tag === 13) {
						var n = t.memoizedState;
						if (n !== null && (n = n.dehydrated, n === null || jc(n) || Mc(n))) return t;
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
			function M() {
				throw Error(r(321));
			}
			function Rt(e, t) {
				if (t === null) return !1;
				for (var n = 0; n < t.length && n < e.length; n++) if (!U(e[n], t[n])) return !1;
				return !0;
			}
			function zt(e, t, n, r, i, a) {
				return od = a, K = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, R.H = e === null || e.memoizedState === null ? gd : _d, ud = !1, a = n(r, i), ud = !1, ld && (a = Vt(t, n, r, i)), Bt(e), a;
			}
			function Bt(e) {
				R.H = hd;
				var t = q !== null && q.next !== null;
				if (od = 0, sd = q = K = null, cd = !1, fd = 0, pd = null, t) throw Error(r(300));
				e === null || xd || (e = e.dependencies, e !== null && A(e) && (xd = !0));
			}
			function Vt(e, t, n, i) {
				K = e;
				var a = 0;
				do {
					if (ld && (pd = null), fd = 0, ld = !1, 25 <= a) throw Error(r(301));
					if (a += 1, sd = q = null, e.updateQueue != null) {
						var o = e.updateQueue;
						o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
					}
					R.H = vd, o = t(n, i);
				} while (ld);
				return o;
			}
			function Ht() {
				var e = R.H, t = e.useState()[0];
				return t = typeof t.then == "function" ? Yt(t) : t, e = e.useState()[0], (q === null ? null : q.memoizedState) !== e && (K.flags |= 1024), t;
			}
			function Ut() {
				var e = dd !== 0;
				return dd = 0, e;
			}
			function Wt(e, t, n) {
				t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
			}
			function Gt(e) {
				if (cd) {
					for (e = e.memoizedState; e !== null;) {
						var t = e.queue;
						t !== null && (t.pending = null), e = e.next;
					}
					cd = !1;
				}
				od = 0, sd = q = K = null, ld = !1, fd = dd = 0, pd = null;
			}
			function Kt() {
				var e = {
					memoizedState: null,
					baseState: null,
					baseQueue: null,
					queue: null,
					next: null
				};
				return sd === null ? K.memoizedState = sd = e : sd = sd.next = e, sd;
			}
			function qt() {
				if (q === null) {
					var e = K.alternate;
					e = e === null ? null : e.memoizedState;
				} else e = q.next;
				var t = sd === null ? K.memoizedState : sd.next;
				if (t !== null) sd = t, q = e;
				else {
					if (e === null) throw K.alternate === null ? Error(r(467)) : Error(r(310));
					q = e, e = {
						memoizedState: q.memoizedState,
						baseState: q.baseState,
						baseQueue: q.baseQueue,
						queue: q.queue,
						next: null
					}, sd === null ? K.memoizedState = sd = e : sd = sd.next = e;
				}
				return sd;
			}
			function Jt() {
				return {
					lastEffect: null,
					events: null,
					stores: null,
					memoCache: null
				};
			}
			function Yt(e) {
				var t = fd;
				return fd += 1, pd === null && (pd = []), e = it(pd, e, t), t = K, (sd === null ? t.memoizedState : sd.next) === null && (t = t.alternate, R.H = t === null || t.memoizedState === null ? gd : _d), e;
			}
			function Xt(e) {
				if (typeof e == "object" && e) {
					if (typeof e.then == "function") return Yt(e);
					if (e.$$typeof === Ko) return;
					if (e.$$typeof === Io) return Me(e);
				}
				throw Error(r(438, String(e)));
			}
			function Zt(e) {
				var t = null, n = K.updateQueue;
				if (n !== null && (t = n.memoCache), t == null) {
					var r = K.alternate;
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
				}, n === null && (n = Jt(), K.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = Wo;
				return t.index++, n;
			}
			function Qt(e, t) {
				return typeof t == "function" ? t(e) : t;
			}
			function $t(e) {
				return en(qt(), q, e);
			}
			function en(e, t, n) {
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
						if (f === u.lane ? (od & f) === f : ($ & f) === f) {
							var p = u.revertLane;
							if (p === 0) l !== null && (l = l.next = {
								lane: 0,
								revertLane: 0,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}), f === Ru && (d = !0);
							else if ((od & p) === p) {
								u = u.next, p === Ru && (d = !0);
								continue;
							} else f = {
								lane: 0,
								revertLane: u.revertLane,
								gesture: null,
								action: u.action,
								hasEagerState: u.hasEagerState,
								eagerState: u.eagerState,
								next: null
							}, l === null ? (c = l = f, s = o) : l = l.next = f, K.lanes |= p, tf |= p;
							f = u.action, ud && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
						} else p = {
							lane: f,
							revertLane: u.revertLane,
							gesture: u.gesture,
							action: u.action,
							hasEagerState: u.hasEagerState,
							eagerState: u.eagerState,
							next: null
						}, l === null ? (c = l = p, s = o) : l = l.next = p, K.lanes |= f, tf |= f;
						u = u.next;
					} while (u !== null && u !== t);
					if (l === null ? s = o : l.next = c, !U(o, e.memoizedState) && (xd = !0, d && (n = zu, n !== null))) throw n;
					e.memoizedState = o, e.baseState = s, e.baseQueue = l, i.lastRenderedState = o;
				}
				return a === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
			}
			function tn(e) {
				var t = qt(), n = t.queue;
				if (n === null) throw Error(r(311));
				n.lastRenderedReducer = e;
				var i = n.dispatch, a = n.pending, o = t.memoizedState;
				if (a !== null) {
					n.pending = null;
					var s = a = a.next;
					do
						o = e(o, s.action), s = s.next;
					while (s !== a);
					U(o, t.memoizedState) || (xd = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
				}
				return [o, i];
			}
			function nn(e, t, n) {
				var i = K, a = qt(), o = W;
				if (o) {
					if (n === void 0) throw Error(r(407));
					n = n();
				} else n = t();
				var s = !U((q || a).memoizedState, n);
				if (s && (a.memoizedState = n, xd = !0), a = a.queue, On(on.bind(null, i, a, e), [e]), e = a.getSnapshot !== t || s || sd !== null && !!(sd.memoizedState.tag & 1), Cn(e ? 9 : 8, { destroy: void 0 }, an.bind(null, i, a, n, t), null), e) {
					if (i.flags |= 2048, qd === null) throw Error(r(349));
					o || od & 127 || rn(i, t, n);
				}
				return n;
			}
			function rn(e, t, n) {
				e.flags |= 16384, e = {
					getSnapshot: t,
					value: n
				}, t = K.updateQueue, t === null ? (t = Jt(), K.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
			}
			function an(e, t, n, r) {
				t.value = n, t.getSnapshot = r, sn(t) && cn(e);
			}
			function on(e, t, n) {
				return n(function() {
					sn(t) && cn(e);
				});
			}
			function sn(e) {
				var t = e.getSnapshot;
				e = e.value;
				try {
					var n = t();
					return !U(e, n);
				} catch {
					return !0;
				}
			}
			function cn(e) {
				var t = mt(e, 2);
				t !== null && Ta(t, e, 2);
			}
			function ln(e) {
				var t = Kt();
				if (typeof e == "function") {
					var n = e;
					if (e = n(), ud) {
						ae(!0);
						try {
							n();
						} finally {
							ae(!1);
						}
					}
				}
				return t.memoizedState = t.baseState = e, t.queue = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: Qt,
					lastRenderedState: e
				}, t;
			}
			function un(e, t, n, r) {
				return e.baseState = n, en(e, q, typeof r == "function" ? r : Qt);
			}
			function dn(e, t, n, i, a) {
				if (Xn(e)) throw Error(r(485));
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
					R.T === null ? o.isTransition = !1 : n(!0), i(o), n = t.pending, n === null ? (o.next = t.pending = o, fn(t, o)) : (o.next = n.next, t.pending = n.next = o);
				}
			}
			function fn(e, t) {
				var n = t.action, r = t.payload, i = e.state;
				if (t.isTransition) {
					var a = R.T, o = {};
					o.types = a === null ? null : a.types, R.T = o;
					try {
						var s = n(i, r), c = R.S;
						c !== null && c(o, s), pn(e, t, s);
					} catch (n) {
						hn(e, t, n);
					} finally {
						a !== null && o.types !== null && (a.types = o.types), R.T = a;
					}
				} else try {
					a = n(i, r), pn(e, t, a);
				} catch (n) {
					hn(e, t, n);
				}
			}
			function pn(e, t, n) {
				typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
					mn(e, t, n);
				}, function(n) {
					return hn(e, t, n);
				}) : mn(e, t, n);
			}
			function mn(e, t, n) {
				t.status = "fulfilled", t.value = n, gn(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, fn(e, n)));
			}
			function hn(e, t, n) {
				var r = e.pending;
				if (e.pending = null, r !== null) {
					r = r.next;
					do
						t.status = "rejected", t.reason = n, gn(t), t = t.next;
					while (t !== r);
				}
				e.action = null;
			}
			function gn(e) {
				e = e.listeners;
				for (var t = 0; t < e.length; t++) (0, e[t])();
			}
			function _n(e, t) {
				return t;
			}
			function vn(e, t) {
				if (W) {
					var n = qd.formState;
					if (n !== null) {
						e: {
							var r = K;
							if (W) {
								if (vu) {
									var i = Fc(vu, bu);
									if (i) {
										vu = Lc(i), r = Ic(i);
										break e;
									}
								}
								ye(r);
							}
							r = !1;
						}
						r && (t = n[0]);
					}
				}
				n = Kt(), n.memoizedState = n.baseState = t, r = {
					pending: null,
					lanes: 0,
					dispatch: null,
					lastRenderedReducer: _n,
					lastRenderedState: t
				}, n.queue = r, n = qn.bind(null, K, r), r.dispatch = n, r = ln(!1);
				var a = Yn.bind(null, K, !1, r.queue);
				return r = Kt(), i = {
					state: t,
					dispatch: null,
					action: e,
					pending: null
				}, r.queue = i, n = dn.bind(null, K, i, a, n), i.dispatch = n, r.memoizedState = e, [
					t,
					n,
					!1
				];
			}
			function yn(e) {
				return bn(qt(), q, e);
			}
			function bn(e, t, n) {
				if (t = en(e, t, _n)[0], e = $t(Qt)[0], typeof t == "object" && t && typeof t.then == "function") try {
					var r = Yt(t);
				} catch (e) {
					throw e === Hu ? Wu : e;
				}
				else r = t;
				t = qt();
				var i = t.queue, a = i.dispatch;
				return n !== t.memoizedState && (K.flags |= 2048, Cn(9, { destroy: void 0 }, xn.bind(null, i, n), null)), [
					r,
					a,
					e
				];
			}
			function xn(e, t) {
				e.action = t;
			}
			function Sn(e) {
				var t = qt(), n = q;
				if (n !== null) return bn(t, n, e);
				qt(), t = t.memoizedState, n = qt();
				var r = n.queue.dispatch;
				return n.memoizedState = e, [
					t,
					r,
					!1
				];
			}
			function Cn(e, t, n, r) {
				return e = {
					tag: e,
					create: n,
					deps: r,
					inst: t,
					next: null
				}, t = K.updateQueue, t === null && (t = Jt(), K.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
			}
			function wn() {
				return qt().memoizedState;
			}
			function Tn(e, t, n, r) {
				var i = Kt();
				K.flags |= e, i.memoizedState = Cn(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
			}
			function En(e, t, n, r) {
				var i = qt();
				r = r === void 0 ? null : r;
				var a = i.memoizedState.inst;
				q !== null && r !== null && Rt(r, q.memoizedState.deps) ? i.memoizedState = Cn(t, a, n, r) : (K.flags |= e, i.memoizedState = Cn(1 | t, a, n, r));
			}
			function Dn(e, t) {
				Tn(8390656, 8, e, t);
			}
			function On(e, t) {
				En(2048, 8, e, t);
			}
			function kn(e) {
				K.flags |= 4;
				var t = K.updateQueue;
				if (t === null) t = Jt(), K.updateQueue = t, t.events = [e];
				else {
					var n = t.events;
					n === null ? t.events = [e] : n.push(e);
				}
			}
			function An(e) {
				var t = qt().memoizedState;
				return kn({
					ref: t,
					nextImpl: e
				}), function() {
					if (Z & 2) throw Error(r(440));
					return t.impl.apply(void 0, arguments);
				};
			}
			function jn(e, t) {
				return En(4, 2, e, t);
			}
			function Mn(e, t) {
				return En(4, 4, e, t);
			}
			function Nn(e, t) {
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
			function Pn(e, t, n) {
				n = n == null ? null : n.concat([e]), En(4, 4, Nn.bind(null, t, e), n);
			}
			function Fn() {}
			function In(e, t) {
				var n = qt();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				return t !== null && Rt(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
			}
			function Ln(e, t) {
				var n = qt();
				t = t === void 0 ? null : t;
				var r = n.memoizedState;
				if (t !== null && Rt(t, r[1])) return r[0];
				if (r = e(), ud) {
					ae(!0);
					try {
						e();
					} finally {
						ae(!1);
					}
				}
				return n.memoizedState = [r, t], r;
			}
			function Rn(e, t, n) {
				return n === void 0 || od & 1073741824 && !($ & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Ca(), K.lanes |= e, tf |= e, n);
			}
			function zn(e, t, n, r) {
				return U(n, t) ? n : td.current === null ? !(od & 106) || od & 1073741824 && !($ & 261930) ? (xd = !0, e.memoizedState = n) : (e = Ca(), K.lanes |= e, tf |= e, t) : (e = Rn(e, n, r), U(e, t) || (xd = !0), e);
			}
			function Bn(e, t, n, r, i) {
				var a = bs();
				ys(a !== 0 && 8 > a ? a : 8);
				var o = R.T, s = {};
				s.types = o === null ? null : o.types, R.T = s, Yn(e, !1, t, n);
				try {
					var c = i(), l = R.S;
					l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? Jn(e, t, Qe(c, r), Sa(e)) : Jn(e, t, r, Sa(e));
				} catch (n) {
					Jn(e, t, {
						then: function() {},
						status: "rejected",
						reason: n
					}, Sa());
				} finally {
					ys(a), o !== null && s.types !== null && (o.types = s.types), R.T = o;
				}
			}
			function Vn(e) {
				var t = e.memoizedState;
				if (t !== null) return t;
				t = {
					memoizedState: Ms,
					baseState: Ms,
					baseQueue: null,
					queue: {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: Qt,
						lastRenderedState: Ms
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
						lastRenderedReducer: Qt,
						lastRenderedState: n
					},
					next: null
				}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
			}
			function Hn() {
				return Me(Ns);
			}
			function Un() {
				return qt().memoizedState;
			}
			function Wn() {
				return qt().memoizedState;
			}
			function Gn(e) {
				for (var t = e.return; t !== null;) {
					switch (t.tag) {
						case 24:
						case 3:
							var n = Sa();
							e = yt(n);
							var r = bt(t, e, n);
							r !== null && (Ta(r, t, n), xt(r, t, n)), t = { cache: Fe() }, e.payload = t;
							return;
					}
					t = t.return;
				}
			}
			function Kn(e, t, n) {
				var r = Sa();
				n = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Xn(e) ? Zn(t, n) : (n = j(e, t, n, r), n !== null && (Ta(n, e, r), Qn(n, t, r)));
			}
			function qn(e, t, n) {
				Jn(e, t, n, Sa());
			}
			function Jn(e, t, n, r) {
				var i = {
					lane: r,
					revertLane: 0,
					gesture: null,
					action: n,
					hasEagerState: !1,
					eagerState: null,
					next: null
				};
				if (Xn(e)) Zn(t, i);
				else {
					var a = e.alternate;
					if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
						var o = t.lastRenderedState, s = a(o, n);
						if (i.hasEagerState = !0, i.eagerState = s, U(s, o)) return pt(e, t, i, 0), qd === null && ft(), !1;
					} catch {}
					if (n = j(e, t, i, r), n !== null) return Ta(n, e, r), Qn(n, t, r), !0;
				}
				return !1;
			}
			function Yn(e, t, n, i) {
				if (i = {
					lane: 2,
					revertLane: Je(),
					gesture: null,
					action: i,
					hasEagerState: !1,
					eagerState: null,
					next: null
				}, Xn(e)) {
					if (t) throw Error(r(479));
				} else t = j(e, n, i, 2), t !== null && Ta(t, e, 2);
			}
			function Xn(e) {
				var t = e.alternate;
				return e === K || t !== null && t === K;
			}
			function Zn(e, t) {
				ld = cd = !0;
				var n = e.pending;
				n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
			}
			function Qn(e, t, n) {
				if (n & 4194048) {
					var r = t.lanes;
					r &= e.pendingLanes, n |= r, t.lanes = n, te(e, n);
				}
			}
			function $n(e, t, n, r) {
				t = e.memoizedState, n = n(r, t), n = n == null ? t : Oo({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
			}
			function er(e, t, n, r, i, a, o) {
				return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !nt(n, r) || !nt(i, a) : !0;
			}
			function tr(e, t, n, r) {
				e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && yd.enqueueReplaceState(t, t.state, null);
			}
			function nr(e, t) {
				var n = t;
				if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
				if (e = e.defaultProps) for (var i in n === t && (n = Oo({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
				return n;
			}
			function rr(e, t) {
				try {
					var n = e.onUncaughtError;
					n(t.value, { componentStack: t.stack });
				} catch (e) {
					setTimeout(function() {
						throw e;
					});
				}
			}
			function ir(e, t, n) {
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
			function ar(e, t, n) {
				return n = yt(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
					rr(e, t);
				}, n;
			}
			function or(e) {
				return e = yt(e), e.tag = 3, e;
			}
			function sr(e, t, n, r) {
				var i = n.type.getDerivedStateFromError;
				if (typeof i == "function") {
					var a = r.value;
					e.payload = function() {
						return i(a);
					}, e.callback = function() {
						ir(t, n, r);
					};
				}
				var o = n.stateNode;
				o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
					ir(t, n, r), typeof i != "function" && (mf === null ? mf = /* @__PURE__ */ new Set([this]) : mf.add(this));
					var e = r.stack;
					this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
				});
			}
			function cr(e, t, n, i, a) {
				if (n.flags |= 32768, typeof i == "object" && i && typeof i.then == "function") {
					if (t = n.alternate, t !== null && Ae(t, n, a, !0), n = rd.current, n !== null) {
						switch (n.tag) {
							case 31:
							case 13:
							case 19: return id === null ? La() : n.alternate === null && ef === 0 && (ef = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, i === Gu ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), io(e, i, a)), !1;
							case 22: return n.flags |= 65536, i === Gu ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
								transitions: null,
								markerInstances: null,
								retryQueue: /* @__PURE__ */ new Set([i])
							}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : n.add(i)), io(e, i, a)), !1;
						}
						throw Error(r(435, n.tag));
					}
					return io(e, i, a), La(), !1;
				}
				if (W) return t = rd.current, t === null ? (i !== xu && (t = Error(r(423), { cause: i }), Te(de(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, i = de(i, n), a = ar(e.stateNode, i, a), St(e, a), ef !== 4 && (ef = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, i !== xu && (e = Error(r(422), { cause: i }), Te(de(e, n)))), !1;
				var o = Error(r(520), { cause: i });
				if (o = de(o, n), sf === null ? sf = [o] : sf.push(o), ef !== 4 && (ef = 2), t === null) return !0;
				i = de(i, n), n = t;
				do {
					switch (n.tag) {
						case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = ar(n.stateNode, i, e), St(n, e), !1;
						case 1:
							if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (mf === null || !mf.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = or(a), sr(a, e, n, i), St(n, a), !1;
							break;
						case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
					}
					n = n.return;
				} while (n !== null);
				return !1;
			}
			function lr(e, t, n, r) {
				t.child = e === null ? Xu(t, null, n, r) : Yu(t, e.child, n, r);
			}
			function ur(e, t, n, r, i) {
				n = n.render;
				var a = t.ref;
				if ("ref" in r) {
					var o = {};
					for (var s in r) s !== "ref" && (o[s] = r[s]);
				} else o = r;
				return je(t), r = zt(e, t, n, o, a, i), s = Ut(), e !== null && !xd ? (Wt(e, t, i), Ir(e, t, i)) : (W && s && fe(t), t.flags |= 1, lr(e, t, r, i), t.child);
			}
			function dr(e, t, n, r, i) {
				if (e === null) {
					var a = n.type;
					return typeof a == "function" && !fo(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, fr(e, t, a, r, i)) : (e = ho(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
				}
				if (a = e.child, !Lr(e, i)) {
					var o = a.memoizedProps;
					if (n = n.compare, n = n === null ? nt : n, n(o, r) && e.ref === t.ref) return Ir(e, t, i);
				}
				return t.flags |= 1, e = po(a, r), e.ref = t.ref, e.return = t, t.child = e;
			}
			function fr(e, t, n, r, i) {
				if (e !== null) {
					var a = e.memoizedProps;
					if (nt(a, r) && e.ref === t.ref) {
						if (xd = !1, t.pendingProps = r = a, Lr(e, i)) e.flags & 131072 && (xd = !0);
						else return t.lanes = e.lanes, Ir(e, t, i);
					}
				}
				return br(e, t, n, r, i);
			}
			function pr(e, t, n, r) {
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
						return hr(e, t, a, n, r);
					}
					if (n & 536870912) t.memoizedState = {
						baseLanes: 0,
						cachePool: null
					}, e !== null && et(t, a === null ? null : a.cachePool), a === null ? Ot() : Dt(t, a), Mt(t);
					else return r = t.lanes = 536870912, hr(e, t, a === null ? n : a.baseLanes | n, n, r);
				} else a === null ? (e !== null && et(t, null), Ot(), Nt()) : (et(t, a.cachePool), Dt(t, a), Nt(), t.memoizedState = null);
				return lr(e, t, i, n), t.child;
			}
			function mr(e, t) {
				return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
					_visibility: 1,
					_pendingMarkers: null,
					_retryCache: null,
					_transitions: null
				}), t.sibling;
			}
			function hr(e, t, n, r, i) {
				var a = $e();
				return a = a === null ? null : {
					parent: ps ? Ou._currentValue : Ou._currentValue2,
					pool: a
				}, t.memoizedState = {
					baseLanes: n,
					cachePool: a
				}, e !== null && et(t, null), Ot(), Mt(t), e !== null && Ae(e, t, r, !0), t.childLanes = i, null;
			}
			function gr(e, t) {
				return t = N({
					mode: t.mode,
					children: t.children
				}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
			}
			function _r(e, t, n) {
				return Yu(t, e.child, null, n), e = gr(t, t.pendingProps), e.flags |= 2, Pt(t), t.memoizedState = null, e;
			}
			function vr(e, t, n) {
				var i = t.pendingProps, a = !!(t.flags & 128);
				if (t.flags &= -129, e === null) {
					if (W) {
						if (i.mode === "hidden") return e = gr(t, i), t.lanes = 536870912, e.memoizedState = {
							baseLanes: 0,
							cachePool: null
						}, mr(null, e);
						if (jt(t), (e = vu) ? (e = Kc(e, bu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: uu === null ? null : {
								id: du,
								overflow: fu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = I(e), n.return = t, t.child = n, _u = t, vu = null)) : e = null, e === null) throw ye(t);
						return t.lanes = 536870912, null;
					}
					return gr(t, i);
				}
				var o = e.memoizedState;
				if (o !== null) {
					var s = o.dehydrated;
					if (jt(t), a) {
						if (t.flags & 256) t.flags &= -257, t = _r(e, t, n);
						else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
						else throw Error(r(558));
					} else if (xd || Ae(e, t, n, !1), a = (n & e.childLanes) !== 0, xd || a) {
						if (td.current === null) {
							if (i = qd, i !== null && (s = ne(i, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, mt(e, s), Ta(i, e, s), bd;
							La();
						}
						t = _r(e, t, n);
					} else e = o.treeContext, gs && (vu = Vc(s), _u = t, W = !0, yu = null, bu = !1, e !== null && me(t, e)), t = gr(t, i), t.flags |= 134221824;
					return t;
				}
				return e = po(e.child, {
					mode: i.mode,
					children: i.children
				}), e.ref = t.ref, t.child = e, e.return = t, e;
			}
			function yr(e, t) {
				var n = t.ref;
				if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
				else {
					if (typeof n != "function" && typeof n != "object") throw Error(r(284));
					(e === null || e.ref !== n) && (t.flags |= 4194816);
				}
			}
			function br(e, t, n, r, i) {
				return je(t), n = zt(e, t, n, r, void 0, i), r = Ut(), e !== null && !xd ? (Wt(e, t, i), Ir(e, t, i)) : (W && r && fe(t), t.flags |= 1, lr(e, t, n, i), t.child);
			}
			function xr(e, t, n, r, i, a) {
				return je(t), t.updateQueue = null, n = Vt(t, r, n, i), Bt(e), r = Ut(), e !== null && !xd ? (Wt(e, t, a), Ir(e, t, a)) : (W && r && fe(t), t.flags |= 1, lr(e, t, n, a), t.child);
			}
			function Sr(e, t, n, r, i) {
				if (je(t), t.stateNode === null) {
					var a = Pl, o = n.contextType;
					typeof o == "object" && o && (a = Me(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = yd, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, _t(t), o = n.contextType, a.context = typeof o == "object" && o ? Me(o) : Pl, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && ($n(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && yd.enqueueReplaceState(a, a.state, null), wt(t, r, a, i), Ct(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
				} else if (e === null) {
					a = t.stateNode;
					var s = t.memoizedProps, c = nr(n, s);
					a.props = c;
					var l = a.context, u = n.contextType;
					o = Pl, typeof u == "object" && u && (o = Me(u));
					var d = n.getDerivedStateFromProps;
					u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && tr(t, a, r, o), $u = !1;
					var f = t.memoizedState;
					a.state = f, wt(t, r, a, i), Ct(), l = t.memoizedState, s || f !== l || $u ? (typeof d == "function" && ($n(t, n, d, r), l = t.memoizedState), (c = $u || er(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
				} else {
					a = t.stateNode, vt(e, t), o = t.memoizedProps, u = nr(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Pl, typeof l == "object" && l && (c = Me(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && tr(t, a, r, c), $u = !1, f = t.memoizedState, a.state = f, wt(t, r, a, i), Ct();
					var p = t.memoizedState;
					o !== d || f !== p || $u || e !== null && e.dependencies !== null && A(e.dependencies) ? (typeof s == "function" && ($n(t, n, s, r), p = t.memoizedState), (u = $u || er(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && A(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
				}
				return a = r, yr(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Yu(t, e.child, null, i), t.child = Yu(t, null, n, i)) : lr(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ir(e, t, i), e;
			}
			function Cr(e, t, n, r) {
				return Ce(), t.flags |= 256, lr(e, t, n, r), t.child;
			}
			function wr(e) {
				return {
					baseLanes: e,
					cachePool: tt()
				};
			}
			function Tr(e, t, n) {
				return e = e === null ? 0 : e.childLanes & ~n, t && (e |= af), e;
			}
			function Er(e, t, n) {
				var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
				if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(ad.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
					if (W) {
						if (i ? At(t) : Nt(), (e = vu) ? (e = qc(e, bu), e !== null && (t.memoizedState = {
							dehydrated: e,
							treeContext: uu === null ? null : {
								id: du,
								overflow: fu
							},
							retryLane: 536870912,
							hydrationErrors: null
						}, n = I(e), n.return = t, t.child = n, _u = t, vu = null)) : e = null, e === null) throw ye(t);
						return t.lanes = Mc(e) ? 32 : 536870912, null;
					}
					return a = r.children, r = r.fallback, i ? (Nt(), i = t.mode, a = N({
						mode: "hidden",
						children: a
					}, i), r = go(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = wr(n), r.childLanes = Tr(e, o, n), t.memoizedState = Sd, mr(null, r)) : (At(t), Dr(t, a));
				}
				var s = e.memoizedState;
				if (s !== null) {
					var c = s.dehydrated;
					if (c !== null) return kr(e, t, a, o, r, c, s, n);
				}
				return i ? (Nt(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = po(s, {
					mode: "hidden",
					children: r.children
				}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = go(i, a, n, null), i.flags |= 2) : i = po(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, mr(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = wr(n) : (a = i.cachePool, a === null ? a = tt() : (s = ps ? Ou._currentValue : Ou._currentValue2, a = a.parent === s ? a : {
					parent: s,
					pool: s
				}), i = {
					baseLanes: i.baseLanes | n,
					cachePool: a
				}), r.memoizedState = i, r.childLanes = Tr(e, o, n), t.memoizedState = Sd, mr(e.child, r)) : (At(t), n = e.child, e = n.sibling, n = po(n, {
					mode: "visible",
					children: r.children
				}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
			}
			function Dr(e, t) {
				return t = N({
					mode: "visible",
					children: t
				}, e.mode), t.return = e, e.child = t;
			}
			function N(e, n) {
				return e = t(22, e, null, n), e.lanes = 0, e;
			}
			function Or(e, t, n) {
				return Yu(t, e.child, null, n), e = Dr(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
			}
			function kr(e, t, n, i, a, o, s, c) {
				if (n) return t.flags & 256 ? (At(t), t.flags &= -257, Or(e, t, c)) : t.memoizedState === null ? (Nt(), o = a.fallback, s = t.mode, a = N({
					mode: "visible",
					children: a.children
				}, s), o = go(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, Yu(t, e.child, null, c), a = t.child, a.memoizedState = wr(c), a.childLanes = Tr(e, i, c), t.memoizedState = Sd, mr(null, a)) : (Nt(), t.child = e.child, t.flags |= 128, null);
				if (At(t), Mc(o)) return i = Nc(o).digest, i !== "" && (a = Error(r(419)), a.stack = "", a.digest = i, Te({
					value: a,
					source: null,
					stack: null
				})), Or(e, t, c);
				if (xd || Ae(e, t, c, !1), i = (c & e.childLanes) !== 0, xd || i) {
					if (td.current !== null) return Or(e, t, c);
					if (i = qd, i !== null && (a = ne(i, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, mt(e, a), Ta(i, e, a), bd;
					return jc(o) || La(), Or(e, t, c);
				}
				return jc(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, gs && (vu = Hc(o), _u = t, W = !0, yu = null, bu = !1, e !== null && me(t, e)), t = Dr(t, a.children), t.flags |= 134221824, t);
			}
			function Ar(e, t, n) {
				e.lanes |= t;
				var r = e.alternate;
				r !== null && (r.lanes |= t), Oe(e.return, t, n);
			}
			function jr(e) {
				for (var t = null; e !== null;) {
					var n = e.alternate;
					n !== null && Lt(n) === null && (t = e), e = e.sibling;
				}
				return t;
			}
			function Mr(e, t, n, r, i, a) {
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
			function Nr(e) {
				var t = e.child;
				for (e.child = null; t !== null;) {
					var n = t.sibling;
					t.sibling = e.child, e.child = t, t = n;
				}
			}
			function Pr(e, t, n) {
				var r = t.pendingProps, i = r.revealOrder, a = r.tail;
				r = r.children;
				var o = ad.current;
				if (t.flags & 128) return Ft(t, o), null;
				var s = !!(o & 2);
				if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Ft(t, o), i === "backwards" && e !== null ? (Nr(e), lr(e, t, r, n), Nr(e)) : lr(e, t, r, n), r = W ? su : 0, !s && e !== null && e.flags & 128) e: for (e = t.child; e !== null;) {
					if (e.tag === 13) e.memoizedState !== null && Ar(e, n, t);
					else if (e.tag === 19) Ar(e, n, t);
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
						n = jr(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, Nr(t)), Mr(t, !0, i, null, a, r);
						break;
					case "unstable_legacy-backwards":
						for (n = null, i = t.child, t.child = null; i !== null;) {
							if (e = i.alternate, e !== null && Lt(e) === null) {
								t.child = i;
								break;
							}
							e = i.sibling, i.sibling = n, n = i, i = e;
						}
						Mr(t, !0, n, null, a, r);
						break;
					case "together":
						Mr(t, !1, null, null, void 0, r);
						break;
					case "independent":
						t.memoizedState = null;
						break;
					default: n = jr(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Mr(t, !1, i, n, a, r);
				}
				return t.child;
			}
			function Fr(e, t, n) {
				var r = t.pendingProps;
				return Ee(t, t.type, r.value), lr(e, t, r.children, n), t.child;
			}
			function Ir(e, t, n) {
				if (e !== null && (t.dependencies = e.dependencies), tf |= t.lanes, (n & t.childLanes) === 0) {
					if (e !== null) {
						if (Ae(e, t, n, !1), (n & t.childLanes) === 0) return null;
					} else return null;
				}
				if (e !== null && t.child !== e.child) throw Error(r(153));
				if (t.child !== null) {
					for (e = t.child, n = po(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = po(e, e.pendingProps), n.return = t;
					n.sibling = null;
				}
				return t.child;
			}
			function Lr(e, t) {
				return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && A(e)));
			}
			function Rr(e, t, n) {
				switch (t.tag) {
					case 3:
						he(t, t.stateNode.containerInfo), Ee(t, Ou, e.memoizedState.cache), Ce();
						break;
					case 27:
					case 5:
						_e(t);
						break;
					case 4:
						he(t, t.stateNode.containerInfo);
						break;
					case 10:
						Ee(t, t.type, t.memoizedProps.value);
						break;
					case 31:
						if (t.memoizedState !== null) return t.flags |= 128, jt(t), null;
						break;
					case 13:
						var r = t.memoizedState;
						if (r !== null) {
							if (r.dehydrated !== null) return At(t), t.flags |= 128, null;
							r = Ae(e, t, n, !1);
							var i = t.child.childLanes;
							return r || (n & i) !== 0 ? Er(e, t, n) : (At(t), e = Ir(e, t, n), e === null ? null : e.sibling);
						}
						At(t);
						break;
					case 19:
						if (t.flags & 128) return Pr(e, t, n);
						if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Ae(e, t, n, !1), (n & t.childLanes) !== 0), i) {
							if (r) return Pr(e, t, n);
							t.flags |= 128;
						}
						if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Ft(t, ad.current), r) break;
						return null;
					case 22: return t.lanes = 0, pr(e, t, n, t.pendingProps);
					case 24: Ee(t, Ou, e.memoizedState.cache);
				}
				return Ir(e, t, n);
			}
			function zr(e, t, n) {
				if (e !== null) {
					if (e.memoizedProps !== t.pendingProps) xd = !0;
					else {
						if (!Lr(e, n) && !(t.flags & 128)) return xd = !1, Rr(e, t, n);
						xd = !!(e.flags & 131072);
					}
				} else xd = !1, W && t.flags & 1048576 && O(t, su, t.index);
				switch (t.lanes = 0, t.tag) {
					case 16:
						e: {
							var i = t.pendingProps;
							if (e = at(t.elementType), t.type = e, typeof e == "function") fo(e) ? (i = nr(e, i), t.tag = 1, t = Sr(null, t, e, i, n)) : (t.tag = 0, t = br(null, t, e, i, n));
							else {
								if (e != null) {
									var a = e.$$typeof;
									if (a === Lo) {
										t.tag = 11, t = ur(null, t, e, i, n);
										break e;
									}
									if (a === Bo) {
										t.tag = 14, t = dr(null, t, e, i, n);
										break e;
									}
									if (a === Io) {
										t.tag = 10, t.type = e, t = Fr(null, t, n);
										break e;
									}
								}
								throw t = u(e) || e, Error(r(306, t, ""));
							}
						}
						return t;
					case 0: return br(e, t, t.type, t.pendingProps, n);
					case 1: return i = t.type, a = nr(i, t.pendingProps), Sr(e, t, i, a, n);
					case 3:
						e: {
							if (he(t, t.stateNode.containerInfo), e === null) throw Error(r(387));
							var o = t.pendingProps;
							a = t.memoizedState, i = a.element, vt(e, t), wt(t, o, null, n);
							var s = t.memoizedState;
							if (o = s.cache, Ee(t, Ou, o), o !== a.cache && ke(t, [Ou], n, !0), Ct(), o = s.element, gs && a.isDehydrated) {
								if (a = {
									element: o,
									isDehydrated: !1,
									cache: s.cache
								}, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
									t = Cr(e, t, o, n);
									break e;
								}
								if (o !== i) {
									i = de(Error(r(424)), t), Te(i), t = Cr(e, t, o, n);
									break e;
								}
								for (gs && (vu = Bc(t.stateNode.containerInfo), _u = t, W = !0, yu = null, bu = !0), n = Xu(t, null, o, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
							} else {
								if (Ce(), o === i) {
									t = Ir(e, t, n);
									break e;
								}
								lr(e, t, o, n);
							}
							t = t.child;
						}
						return t;
					case 26: if (pl) return yr(e, t), e === null ? (n = gl(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : W || (t.stateNode = Sl(t.type, t.pendingProps, hu.current, t)) : t.memoizedState = gl(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
					case 27: if (z) return _e(t), e === null && z && W && (i = t.stateNode = Dl(t.type, t.pendingProps, hu.current, pu.current, !1), _u = t, bu = !0, vu = Uc(t.type, i, vu)), lr(e, t, t.pendingProps.children, n), yr(e, t), e === null && (t.flags |= 4194304), t.child;
					case 5: return e === null && W && (dl(t.type, t.pendingProps, pu.current), (a = i = vu) && (i = Wc(i, t.type, t.pendingProps, bu), i === null ? a = !1 : (t.stateNode = i, _u = t, vu = zc(i), bu = !1, a = !0)), a || ye(t)), _e(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, i = o.children, cs(a, o) ? i = null : s !== null && cs(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = zt(e, t, Ht, null, null, n), ps ? Ns._currentValue = a : Ns._currentValue2 = a), yr(e, t), lr(e, t, i, n), t.child;
					case 6: return e === null && W && (fl(t.pendingProps, pu.current), (e = n = vu) && (n = Gc(n, t.pendingProps, bu), n === null ? e = !1 : (t.stateNode = n, _u = t, vu = null, e = !0)), e || ye(t)), null;
					case 13: return Er(e, t, n);
					case 4: return he(t, t.stateNode.containerInfo), i = t.pendingProps, e === null ? t.child = Yu(t, null, i, n) : lr(e, t, i, n), t.child;
					case 11: return ur(e, t, t.type, t.pendingProps, n);
					case 7: return i = t.pendingProps, yr(e, t), lr(e, t, i, n), t.child;
					case 8: return lr(e, t, t.pendingProps.children, n), t.child;
					case 12: return lr(e, t, t.pendingProps.children, n), t.child;
					case 10: return Fr(e, t, n);
					case 9: return a = t.type._context, i = t.pendingProps.children, je(t), a = Me(a), i = i(a), t.flags |= 1, lr(e, t, i, n), t.child;
					case 14: return dr(e, t, t.type, t.pendingProps, n);
					case 15: return fr(e, t, t.type, t.pendingProps, n);
					case 19: return Pr(e, t, n);
					case 31: return vr(e, t, n);
					case 22: return pr(e, t, n, t.pendingProps);
					case 24: return je(t), i = Me(Ou), e === null ? (a = $e(), a === null && (a = qd, o = Fe(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
						parent: i,
						cache: a
					}, _t(t), Ee(t, Ou, a)) : ((e.lanes & n) !== 0 && (vt(e, t), wt(t, null, null, n), Ct()), a = e.memoizedState, o = t.memoizedState, a.parent === i ? (i = o.cache, Ee(t, Ou, i), i !== a.cache && ke(t, [Ou], n, !0)) : (a = {
						parent: i,
						cache: i
					}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ee(t, Ou, i))), lr(e, t, t.pendingProps.children, n), t.child;
					case 30: return t.stateNode === null && (t.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : W && fe(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : yr(e, t), lr(e, t, i.children, n), t.child;
					case 29: throw t.pendingProps;
				}
				throw Error(r(156, t.tag));
			}
			function Br(e) {
				e.flags |= 4;
			}
			function Vr(e) {
				hs && (e.flags |= 8);
			}
			function Hr(e, t) {
				if (e !== null && e.child === t.child) return !1;
				if (t.flags & 16) return !0;
				for (e = t.child; e !== null;) {
					if (e.flags & 8218 || e.subtreeFlags & 8218) return !0;
					e = e.sibling;
				}
				return !1;
			}
			function Ur(e, t, n, r) {
				if (ms) for (n = t.child; n !== null;) {
					if (n.tag === 5 || n.tag === 6) os(e, n.stateNode);
					else if (!(n.tag === 4 || z && n.tag === 27) && n.child !== null) {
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
				else if (hs) for (var i = t.child; i !== null;) {
					if (i.tag === 5) {
						var a = i.stateNode;
						n && r && (a = kc(a, i.type, i.memoizedProps)), os(e, a);
					} else if (i.tag === 6) a = i.stateNode, n && r && (a = Ac(a, i.memoizedProps)), os(e, a);
					else if (i.tag !== 4) {
						if (i.tag === 22 && i.memoizedState !== null) a = i.child, a !== null && (a.return = i), Ur(e, i, !0, !0);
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
			function Wr(e, t, n, r) {
				var i = !1;
				if (hs) for (var a = t.child; a !== null;) {
					if (a.tag === 5) {
						var o = a.stateNode;
						n && r && (o = kc(o, a.type, a.memoizedProps)), Ec(e, o);
					} else if (a.tag === 6) o = a.stateNode, n && r && (o = Ac(o, a.memoizedProps)), Ec(e, o);
					else if (a.tag !== 4) {
						if (a.tag === 22 && a.memoizedState !== null) i = a.child, i !== null && (i.return = a), Wr(e, a, !0, !0), i = !0;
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
			function Gr(e, t) {
				if (hs && Hr(e, t)) {
					e = t.stateNode;
					var n = e.containerInfo, r = Tc();
					Wr(r, t, !1, !1), e.pendingChildren = r, Br(t), Dc(n, r);
				}
			}
			function Kr(e, t, n, r) {
				if (ms) e.memoizedProps !== r && Br(t);
				else if (hs) {
					var i = e.stateNode, a = e.memoizedProps;
					if ((e = Hr(e, t)) || a !== r) {
						var o = pu.current;
						a = wc(i, n, a, r, !e, null), a === i ? t.stateNode = i : (Vr(t), ss(a, n, r, o) && Br(t), t.stateNode = a, e && Ur(a, t, !1, !1));
					} else t.stateNode = i;
				}
			}
			function qr(e, t, n, r, i) {
				if (e.mode & 32 && (n === null ? ws(t, r) : Ts(t, n, r))) {
					if (e.flags |= 16777216, (i & 335544128) === i || Es(t, r)) {
						if (Ds(e.stateNode, t, r)) e.flags |= 8192;
						else if (Pa()) e.flags |= 8192;
						else throw Ku = Gu, Uu;
					}
				} else e.flags &= -16777217;
			}
			function Jr(e, t) {
				if (wl(t)) {
					if (e.flags |= 16777216, !Tl(t)) {
						if (Pa()) e.flags |= 8192;
						else throw Ku = Gu, Uu;
					}
				} else e.flags &= -16777217;
			}
			function Yr(e, t) {
				t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : b(), e.lanes |= t, of |= t);
			}
			function Xr(e, t) {
				if (!W) switch (e.tailMode) {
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
			function Zr(e) {
				var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
				if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
				else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
				return e.subtreeFlags |= r, e.childLanes = n, t;
			}
			function Qr(e, t, n) {
				var i = t.pendingProps;
				switch (pe(t), t.tag) {
					case 16:
					case 15:
					case 0:
					case 11:
					case 7:
					case 8:
					case 12:
					case 9:
					case 14: return Zr(t), null;
					case 1: return Zr(t), null;
					case 3: return n = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), De(Ou), ge(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Se(t) ? Br(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, we())), Gr(e, t), Zr(t), null;
					case 26: if (pl) {
						var a = t.type, o = t.memoizedState;
						return e === null ? (Br(t), o === null ? (Zr(t), qr(t, a, null, i, n)) : (Zr(t), Jr(t, o))) : o ? o === e.memoizedState ? (Zr(t), t.flags &= -16777217) : (Br(t), Zr(t), Jr(t, o)) : (o = e.memoizedProps, ms ? o !== i && Br(t) : Kr(e, t, a, i), Zr(t), qr(t, a, o, i, n)), null;
					}
					case 27: if (z) {
						if (ve(t), n = hu.current, a = t.type, e !== null && t.stateNode != null) ms ? e.memoizedProps !== i && Br(t) : Kr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return Zr(t), t.subtreeFlags &= -33554433, null;
							}
							e = pu.current, Se(t) ? be(t, e) : (e = Dl(a, i, n, e, !0), t.stateNode = e, Br(t));
						}
						return Zr(t), t.subtreeFlags &= -33554433, null;
					}
					case 5:
						if (ve(t), a = t.type, e !== null && t.stateNode != null) Kr(e, t, a, i);
						else {
							if (!i) {
								if (t.stateNode === null) throw Error(r(166));
								return Zr(t), t.subtreeFlags &= -33554433, null;
							}
							if (o = pu.current, Se(t)) be(t, o), il(t.stateNode, a, i, o) && (t.flags |= 64);
							else {
								var s = as(a, i, hu.current, o, t);
								Vr(t), Ur(s, t, !1, !1), t.stateNode = s, ss(s, a, i, o) && Br(t);
							}
						}
						return Zr(t), t.subtreeFlags &= -33554433, qr(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
					case 6:
						if (e && t.stateNode != null) n = e.memoizedProps, ms ? n !== i && Br(t) : hs && (n === i ? t.stateNode = e.stateNode : (e = hu.current, n = pu.current, Vr(t), t.stateNode = ls(i, e, n, t)));
						else {
							if (typeof i != "string" && t.stateNode === null) throw Error(r(166));
							if (e = hu.current, n = pu.current, Se(t)) {
								if (!gs) throw Error(r(176));
								if (e = t.stateNode, n = t.memoizedProps, i = null, a = _u, a !== null) switch (a.tag) {
									case 27:
									case 5: i = a.memoizedProps;
								}
								Yc(e, n, t, i) || ye(t, !0);
							} else Vr(t), t.stateNode = ls(i, e, n, t);
						}
						return Zr(t), null;
					case 31:
						if (n = t.memoizedState, e === null || e.memoizedState !== null) {
							if (i = Se(t), n !== null) {
								if (e === null) {
									if (!i) throw Error(r(318));
									if (!gs) throw Error(r(556));
									if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(r(557));
									Xc(e, t);
								} else Ce(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								Zr(t), e = !1;
							} else n = we(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
							if (!e) return t.flags & 256 ? (Pt(t), t) : (Pt(t), null);
							if (t.flags & 128) throw Error(r(558));
						}
						return Zr(t), null;
					case 13:
						if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
							if (a = Se(t), i !== null && i.dehydrated !== null) {
								if (e === null) {
									if (!a) throw Error(r(318));
									if (!gs) throw Error(r(344));
									if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(r(317));
									Zc(a, t);
								} else Ce(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
								Zr(t), a = !1;
							} else a = we(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
							if (!a) return t.flags & 256 ? (Pt(t), t) : (Pt(t), null);
						}
						return Pt(t), t.flags & 128 ? (t.lanes = n, t) : (n = i !== null, e = e !== null && e.memoizedState !== null, n && (i = t.child, a = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (a = i.alternate.memoizedState.cachePool.pool), o = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (o = i.memoizedState.cachePool.pool), o !== a && (i.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Yr(t, t.updateQueue), Zr(t), null);
					case 4: return ge(), Gr(e, t), e === null && vs(t.stateNode.containerInfo), t.flags |= 67108864, Zr(t), null;
					case 10: return De(t.type), Zr(t), null;
					case 19:
						if (It(t), i = t.memoizedState, i === null) return Zr(t), null;
						if (a = !!(t.flags & 128), o = i.rendering, o === null) {
							if (a) Xr(i, !1);
							else {
								if (ef !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
									if (o = Lt(e), o !== null) {
										for (t.flags |= 128, Xr(i, !1), e = o.updateQueue, t.updateQueue = e, Yr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) mo(n, e), n = n.sibling;
										return Ft(t, ad.current & 1 | 2), W && D(t, i.treeForkCount), t.child;
									}
									e = e.sibling;
								}
								i.tail !== null && B() > ff && (t.flags |= 128, a = !0, Xr(i, !1), t.lanes = 4194304);
							}
						} else {
							if (!a) {
								if (e = Lt(o), e !== null) {
									if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Yr(t, e), Xr(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !o.alternate && !W) return Zr(t), null;
								} else 2 * B() - i.renderingStartTime > ff && n !== 536870912 && (t.flags |= 128, a = !0, Xr(i, !1), t.lanes = 4194304);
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
							return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = B(), e.sibling = null, o = ad.current, o = a ? o & 1 | 2 : o & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !n || W ? Ft(t, o) : (n = o, p(rd, t), p(ad, n), id === null && (id = t)), W && D(t, i.treeForkCount), e;
						}
						return Zr(t), null;
					case 22:
					case 23: return Pt(t), kt(), i = t.memoizedState !== null, e === null ? i && (t.flags |= 8192) : e.memoizedState !== null !== i && (t.flags |= 8192), i ? n & 536870912 && !(t.flags & 128) && (Zr(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Zr(t), n = t.updateQueue, n !== null && Yr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== n && (t.flags |= 2048), e !== null && f(Vu), null;
					case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), De(Ou), Zr(t), null;
					case 25: return null;
					case 30: return t.flags |= 33554432, Zr(t), null;
				}
				throw Error(r(156, t.tag));
			}
			function $r(e, t) {
				switch (pe(t), t.tag) {
					case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 3: return De(Ou), ge(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
					case 26:
					case 27:
					case 5: return ve(t), null;
					case 31:
						if (t.memoizedState !== null) {
							if (Pt(t), t.alternate === null) throw Error(r(340));
							Ce();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 13:
						if (Pt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
							if (t.alternate === null) throw Error(r(340));
							Ce();
						}
						return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 19: return It(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
					case 4: return ge(), null;
					case 10: return De(t.type), null;
					case 22:
					case 23: return Pt(t), kt(), e !== null && f(Vu), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
					case 24: return De(Ou), null;
					case 25: return null;
					default: return null;
				}
			}
			function ei(e, t) {
				switch (pe(t), t.tag) {
					case 3:
						De(Ou), ge();
						break;
					case 26:
					case 27:
					case 5:
						ve(t);
						break;
					case 4:
						ge();
						break;
					case 31:
						t.memoizedState !== null && Pt(t);
						break;
					case 13:
						Pt(t);
						break;
					case 19:
						It(t);
						break;
					case 10:
						De(t.type);
						break;
					case 22:
					case 23:
						Pt(t), kt(), e !== null && f(Vu);
						break;
					case 24: De(Ou);
				}
			}
			function ti(e, t) {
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
					F(t, t.return, e);
				}
			}
			function ni(e, t, n) {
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
										F(i, c, e);
									}
								}
							}
							r = r.next;
						} while (r !== a);
					}
				} catch (e) {
					F(t, t.return, e);
				}
			}
			function ri(e) {
				var t = e.updateQueue;
				if (t !== null) {
					var n = e.stateNode;
					try {
						Et(t, n);
					} catch (t) {
						F(e, e.return, t);
					}
				}
			}
			function ii(e, t, n) {
				n.props = nr(e.type, e.memoizedProps), n.state = e.memoizedState;
				try {
					n.componentWillUnmount();
				} catch (n) {
					F(e, t, n);
				}
			}
			function ai(e, t) {
				try {
					var n = e.ref;
					if (n !== null) {
						switch (e.tag) {
							case 26:
							case 27:
							case 5:
								var r = es(e.stateNode);
								break;
							case 30:
								var i = e.stateNode, a = w(e.memoizedProps, i);
								(i.ref === null || i.ref.name !== a) && (i.ref = vc(a)), r = i.ref;
								break;
							case 7:
								e.stateNode === null && (e.stateNode = bc(e)), r = e.stateNode;
								break;
							default: r = e.stateNode;
						}
						typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
					}
				} catch (n) {
					F(e, t, n);
				}
			}
			function oi(e, t) {
				var n = e.ref, r = e.refCleanup;
				if (n !== null) {
					if (typeof r == "function") try {
						r();
					} catch (n) {
						F(e, t, n);
					} finally {
						e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
					}
					else if (typeof n == "function") try {
						n(null);
					} catch (n) {
						F(e, t, n);
					}
					else n.current = null;
				}
			}
			function si() {
				var e = Cd;
				return Cd = !1, e;
			}
			function ci(e, t) {
				if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) Sc(e.stateNode, t[n]);
			}
			function li(e) {
				for (var t = e.return; t !== null && (fi(t) && Sc(e.stateNode, t.stateNode), !di(t));) t = t.return;
			}
			function ui(e) {
				for (var t = e.return; t !== null && (fi(t) && Cc(e.stateNode, t.stateNode), !di(t));) t = t.return;
			}
			function di(e) {
				return e.tag === 5 || e.tag === 3 || (z ? e.tag === 27 : !1);
			}
			function fi(e) {
				return e && e.tag === 7 && e.stateNode !== null;
			}
			function pi(e) {
				var t = e.type, n = e.memoizedProps, r = e.stateNode;
				try {
					Js(r, t, n, e);
				} catch (t) {
					F(e, e.return, t);
				}
			}
			function mi(e, t, n) {
				try {
					Ys(e.stateNode, e.type, n, t, e);
				} catch (t) {
					F(e, e.return, t);
				}
			}
			function hi(e) {
				return e.tag === 5 || e.tag === 3 || (pl ? e.tag === 26 : !1) || (z ? e.tag === 27 && jl(e.type) : !1) || e.tag === 4;
			}
			function gi(e) {
				e: for (;;) {
					for (; e.sibling === null;) {
						if (e.return === null || hi(e.return)) return null;
						e = e.return;
					}
					for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
						if (z && e.tag === 27 && jl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
						e.child.return = e, e = e.child;
					}
					if (!(e.flags & 2)) return e.stateNode;
				}
			}
			function _i(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Zs(n, i, t) : Ks(n, i), ci(e, r), Cd = !0;
				else if (i !== 4 && (z && i === 27 && (ci(e, r), r = null, jl(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (_i(e, t, n, r), e = e.sibling; e !== null;) _i(e, t, n, r), e = e.sibling;
			}
			function vi(e, t, n, r) {
				var i = e.tag;
				if (i === 5 || i === 6) i = e.stateNode, t ? Xs(n, i, t) : Gs(n, i), ci(e, r), Cd = !0;
				else if (i !== 4 && (z && i === 27 && (ci(e, r), r = null, jl(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (vi(e, t, n, r), e = e.sibling; e !== null;) vi(e, t, n, r), e = e.sibling;
			}
			function yi(e, t) {
				if (e.tag === 5 || z && e.tag === 27) ci(e, t);
				else if (e.tag !== 4 && (e = e.child, e !== null)) for (yi(e, t), e = e.sibling; e !== null;) yi(e, t), e = e.sibling;
			}
			function bi(e, t, n) {
				e = e.containerInfo;
				try {
					Oc(e, n);
				} catch (e) {
					F(t, t.return, e);
				}
			}
			function xi(e) {
				var t = e.stateNode, n = e.memoizedProps;
				try {
					Ol(e.type, n, t, e);
				} catch (t) {
					F(e, e.return, t);
				}
			}
			function Si(e) {
				(e.tag === 30 || e.subtreeFlags & 33554432) && (J = !0);
			}
			function Ci() {
				var e = Td;
				return Td = null, e;
			}
			function wi(e, t, n, r, i) {
				return Ed = 0, Ti(e.child, t, n, r, i);
			}
			function Ti(e, t, n, r, i) {
				if (!ms) return !1;
				for (var a = !1; e !== null;) {
					if (e.tag === 5) {
						var o = e.stateNode;
						if (r !== null) {
							var s = uc(o);
							r.push(s), fc(s) && (a = !0);
						} else a || fc(uc(o)) && (a = !0);
						J = !0, ac(o, Ed === 0 ? t : t + "_" + Ed, n), Ed++;
					} else e.tag === 22 && e.memoizedState !== null || e.tag === 30 && i || Ti(e.child, t, n, r, i) && (a = !0);
					e = e.sibling;
				}
				return a;
			}
			function Ei(e, t) {
				if (ms) for (; e !== null;) e.tag === 5 ? oc(e.stateNode, e.memoizedProps) : e.tag === 22 && e.memoizedState !== null || e.tag === 30 && t || Ei(e.child, t), e = e.sibling;
			}
			function Di(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if ((e.tag !== 22 || e.memoizedState === null) && (Di(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
						var t = e.memoizedProps;
						if (t.name == null || t.name === "auto") throw Error(r(544));
						var n = t.name;
						t = se(t.default, t.share), t !== "none" && (wi(e, n, t, null, !1) || Ei(e.child, !1));
					}
					e = e.sibling;
				}
			}
			function Oi(e, t) {
				if (e.tag === 30) {
					var n = e.stateNode, r = e.memoizedProps, i = w(r, n), a = se(r.default, n.paired ? r.share : r.enter);
					a === "none" ? Di(e) : wi(e, i, a, null, !1) ? (Di(e), n.paired || t || wa(e, r.onEnter)) : Ei(e.child, !1);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Oi(e, t), e = e.sibling;
				else Di(e);
			}
			function ki(e) {
				if (wd !== null && wd.size !== 0) {
					var t = wd;
					if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
						if (e.tag !== 22 || e.memoizedState === null) {
							if (e.tag === 30 && e.flags & 18874368) {
								var n = e.memoizedProps, r = n.name;
								if (r != null && r !== "auto") {
									var i = t.get(r);
									if (i !== void 0) {
										var a = se(n.default, n.share);
										if (a !== "none" && (wi(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, wa(e, n.onShare)) : Ei(e.child, !1)), t.delete(r), t.size === 0) break;
									}
								}
							}
							ki(e);
						}
						e = e.sibling;
					}
				}
			}
			function Ai(e) {
				if (e.tag === 30) {
					var t = e.memoizedProps, n = w(t, e.stateNode), r = wd === null ? void 0 : wd.get(n), i = se(t.default, r === void 0 ? t.exit : t.share);
					i !== "none" && (wi(e, n, i, null, !1) ? r === void 0 ? wa(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, wd.delete(n), wa(e, t.onShare)) : Ei(e.child, !1)), wd !== null && ki(e);
				} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ai(e), e = e.sibling;
				else wd !== null && ki(e);
			}
			function ji(e) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var t = e.memoizedProps, n = w(t, e.stateNode);
						t = se(t.default, t.update), e.flags &= -5, t !== "none" && wi(e, n, t, e.memoizedState = [], !1);
					} else e.subtreeFlags & 33554432 && ji(e);
					e = e.sibling;
				}
			}
			function Mi(e) {
				if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
					if (e.tag !== 22 || e.memoizedState === null) {
						if (e.tag === 30 && e.flags & 18874368) {
							var t = e.stateNode;
							t.paired !== null && (t.paired = null, Ei(e.child, !1));
						}
						Mi(e);
					}
					e = e.sibling;
				}
			}
			function Ni(e) {
				if (e.tag === 30) e.stateNode.paired = null, Ei(e.child, !1), Mi(e);
				else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) Ni(e), e = e.sibling;
				else Mi(e);
			}
			function Pi(e) {
				for (e = e.child; e !== null;) e.tag === 30 ? Ei(e.child, !1) : e.subtreeFlags & 33554432 && Pi(e), e = e.sibling;
			}
			function Fi(e, t, n, r, i, a, o) {
				if (!ms) return !1;
				for (var s = !1; t !== null;) {
					if (t.tag === 5) {
						var c = t.stateNode;
						if (a !== null && Ed < a.length) {
							var l = a[Ed], u = uc(c);
							(fc(l) || fc(u)) && (s = !0), !(e.flags & 4) && pc(l, u) && (e.flags |= 4), mc(l, u) && (e.flags |= 32);
						} else e.flags |= 32;
						e.flags & 4 && ac(c, Ed === 0 ? n : n + "_" + Ed, i), s && e.flags & 4 || (Td === null && (Td = []), Td.push(c, Ed === 0 ? r : r + "_" + Ed, t.memoizedProps)), Ed++;
					} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : Fi(e, t.child, n, r, i, a, o) && (s = !0));
					t = t.sibling;
				}
				return s;
			}
			function Ii(e, t) {
				for (e = e.child; e !== null;) {
					if (e.tag === 30) {
						var n = e.memoizedProps, r = e.stateNode, i = w(n, r), a = se(n.default, n.update);
						if (t) {
							r = r.clones;
							var o = r === null ? null : r.map(dc);
						} else o = e.memoizedState, e.memoizedState = null;
						r = e;
						var s = e.child;
						Ed = 0, i = Fi(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || wa(e, n.onUpdate));
					} else e.subtreeFlags & 33554432 && Ii(e, t);
					e = e.sibling;
				}
			}
			function Li(e, t, n) {
				for (rs(e.containerInfo), e = (n & 335544064) === n, jd = t, t = e ? 9270 : 1024; jd !== null;) {
					if (n = jd, e) {
						var r = n.deletions;
						if (r !== null) for (var i = 0; i < r.length; i++) e && Ai(r[i]);
					}
					if (n.alternate === null && n.flags & 2) e && Si(n), Ri(e);
					else {
						if (n.tag === 22) {
							if (r = n.alternate, n.memoizedState !== null) {
								r !== null && r.memoizedState === null && e && Ai(r), Ri(e);
								continue;
							}
							if (r !== null && r.memoizedState !== null) {
								e && Si(n), Ri(e);
								continue;
							}
						}
						r = n.child, (n.subtreeFlags & t) !== 0 && r !== null ? (r.return = n, jd = r) : (e && ji(n), Ri(e));
					}
				}
				wd = null;
			}
			function Ri(e) {
				for (; jd !== null;) {
					var t = jd, n = e, i = t.alternate, a = t.flags;
					switch (t.tag) {
						case 0:
						case 11:
						case 15: break;
						case 1:
							if (a & 1024 && i !== null) {
								n = void 0, a = i.memoizedProps, i = i.memoizedState;
								var o = t.stateNode;
								try {
									var s = nr(t.type, a);
									n = o.getSnapshotBeforeUpdate(s, i), o.__reactInternalSnapshotBeforeUpdate = n;
								} catch (e) {
									F(t, t.return, e);
								}
							}
							break;
						case 3:
							a & 1024 && ms && yc(t.stateNode.containerInfo);
							break;
						case 5:
						case 26:
						case 27:
						case 6:
						case 4:
						case 17: break;
						case 30:
							n && i !== null && (n = w(i.memoizedProps, i.stateNode), a = t.memoizedProps, a = se(a.default, a.update), a !== "none" && wi(i, n, a, i.memoizedState = [], !0));
							break;
						default: if (a & 1024) throw Error(r(163));
					}
					if (i = t.sibling, i !== null) {
						i.return = t.return, jd = i;
						break;
					}
					jd = t.return;
				}
			}
			function zi(e, t, n) {
				var r = n.flags;
				switch (n.tag) {
					case 0:
					case 11:
					case 15:
						ta(e, n), r & 4 && ti(5, n);
						break;
					case 1:
						if (ta(e, n), r & 4) {
							if (e = n.stateNode, t === null) try {
								e.componentDidMount();
							} catch (e) {
								F(n, n.return, e);
							}
							else {
								var i = nr(n.type, t.memoizedProps);
								t = t.memoizedState;
								try {
									e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
								} catch (e) {
									F(n, n.return, e);
								}
							}
						}
						r & 64 && ri(n), r & 512 && ai(n, n.return);
						break;
					case 3:
						if (ta(e, n), r & 64 && (r = n.updateQueue, r !== null)) {
							if (e = null, n.child !== null) switch (n.child.tag) {
								case 27:
								case 5:
									e = es(n.child.stateNode);
									break;
								case 1: e = n.child.stateNode;
							}
							try {
								Et(r, e);
							} catch (e) {
								F(n, n.return, e);
							}
						}
						break;
					case 27: z && t === null && r & 4 && xi(n);
					case 26:
					case 5:
						if (ta(e, n), t === null) {
							if (r & 4) pi(n);
							else if (r & 64) {
								e = n.type, t = n.memoizedProps, i = n.stateNode;
								try {
									el(i, e, t, n);
								} catch (e) {
									F(n, n.return, e);
								}
							}
						}
						r & 512 && ai(n, n.return);
						break;
					case 12:
						ta(e, n);
						break;
					case 31:
						ta(e, n), r & 4 && Gi(e, n);
						break;
					case 13:
						ta(e, n), r & 4 && Ki(e, n), r & 64 && (r = n.memoizedState, r !== null && (r = r.dehydrated, r !== null && (n = so.bind(null, n), Pc(r, n))));
						break;
					case 22:
						if (r = n.memoizedState !== null || Dd, !r) {
							var a = t !== null && t.memoizedState !== null || Y;
							t = Dd, i = Y, Dd = r, (Y = a) && !i ? (r = z ? 2 : 0, n.subtreeFlags & 8772 && (r |= 1), ra(e, n, r)) : ta(e, n), Dd = t, Y = i;
						}
						break;
					case 30:
						ta(e, n), r & 512 && ai(n, n.return);
						break;
					case 7: r & 512 && ai(n, n.return);
					default: ta(e, n);
				}
			}
			function P(e, t) {
				if (ms) for (e = e.child; e !== null;) Bi(e, t), e = e.sibling;
			}
			function Bi(e, t) {
				if (ms) switch (e.tag) {
					case 5:
					case 26:
						try {
							var n = e.stateNode;
							t ? tc(n) : rc(e.stateNode, e.memoizedProps);
						} catch (t) {
							F(e, e.return, t);
						}
						Vi(e, t);
						break;
					case 6:
						try {
							var r = e.stateNode;
							t ? nc(r) : ic(r, e.memoizedProps), Cd = !0;
						} catch (t) {
							F(e, e.return, t);
						}
						break;
					case 18:
						try {
							var i = e.stateNode;
							t ? cl(i) : ll(e.stateNode);
						} catch (t) {
							F(e, e.return, t);
						}
						break;
					case 22:
					case 23:
						e.memoizedState === null && P(e, t);
						break;
					default: P(e, t);
				}
			}
			function Vi(e, t) {
				if (ms && e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
					var n = e, r = t;
					if (ms) switch (n.tag) {
						case 4:
							Bi(n, r);
							break;
						case 22:
							n.memoizedState === null && Vi(n, r);
							break;
						default: Vi(n, r);
					}
					e = e.sibling;
				}
			}
			function Hi(e) {
				var t = e.alternate;
				t !== null && (e.alternate = null, Hi(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Cs(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
			}
			function Ui(e, t, n) {
				for (n = n.child; n !== null;) Wi(e, t, n), n = n.sibling;
			}
			function Wi(e, t, n) {
				if (Xl && typeof Xl.onCommitFiberUnmount == "function") try {
					Xl.onCommitFiberUnmount(Yl, n);
				} catch {}
				switch (n.tag) {
					case 26: if (pl) {
						Y || oi(n, t), Ui(e, t, n), n.memoizedState ? vl(n.memoizedState) : n.stateNode && (Y || xl(n.stateNode));
						break;
					}
					case 27: if (z) {
						Y || oi(n, t), ui(n);
						var r = X, i = Id;
						jl(n.type) && (X = n.stateNode, Id = !1), Ui(e, t, n), kl(n.stateNode, n.type, n.memoizedProps), X = r, Id = i;
						break;
					}
					case 5: Y || oi(n, t), ui(n);
					case 6:
						if (n.tag === 6 && ui(n), ms) {
							if (r = X, i = Id, X = null, Ui(e, t, n), X = r, Id = i, X !== null) {
								if (Id) try {
									$s(X, n.stateNode), Cd = !0;
								} catch (e) {
									F(n, t, e);
								}
								else try {
									Qs(X, n.stateNode), Cd = !0;
								} catch (e) {
									F(n, t, e);
								}
							}
						} else Ui(e, t, n);
						break;
					case 18:
						ms && X !== null && (Id ? sl(X, n.stateNode) : ol(X, n.stateNode));
						break;
					case 4:
						ms ? (r = X, i = Id, X = n.stateNode.containerInfo, Id = !0, Ui(e, t, n), X = r, Id = i) : (hs && bi(n.stateNode, n, Tc()), Ui(e, t, n));
						break;
					case 0:
					case 11:
					case 14:
					case 15:
						ni(2, n, t), Y || ni(4, n, t), Ui(e, t, n);
						break;
					case 1:
						Y || (oi(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && ii(n, t, r)), Ui(e, t, n);
						break;
					case 21:
						Ui(e, t, n);
						break;
					case 22:
						Y = (r = Y) || n.memoizedState !== null, Ui(e, t, n), Y = r;
						break;
					case 30:
						oi(n, t), Ui(e, t, n);
						break;
					case 7:
						Y || oi(n, t), Ui(e, t, n);
						break;
					default: Ui(e, t, n);
				}
			}
			function Gi(e, t) {
				if (gs && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
					e = e.dehydrated;
					try {
						nl(e);
					} catch (e) {
						F(t, t.return, e);
					}
				}
			}
			function Ki(e, t) {
				if (gs && t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
					rl(e);
				} catch (e) {
					F(t, t.return, e);
				}
			}
			function qi(e) {
				switch (e.tag) {
					case 31:
					case 13:
					case 19:
						var t = e.stateNode;
						return t === null && (t = e.stateNode = new Ad()), t;
					case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Ad()), t;
					default: throw Error(r(435, e.tag));
				}
			}
			function Ji(e, t) {
				var n = qi(e);
				t.forEach(function(t) {
					if (!n.has(t)) {
						n.add(t);
						var r = co.bind(null, e, t);
						t.then(r, r);
					}
				});
			}
			function Yi(e, t, n) {
				var i = t.deletions;
				if (i !== null) for (var a = 0; a < i.length; a++) {
					var o = i[a], s = e, c = t;
					if (ms) {
						var l = c;
						e: for (; l !== null;) {
							switch (l.tag) {
								case 27: if (z) {
									if (jl(l.type)) {
										X = l.stateNode, Id = !1;
										break e;
									}
									break;
								}
								case 5:
									X = l.stateNode, Id = !1;
									break e;
								case 3:
								case 4:
									X = l.stateNode.containerInfo, Id = !0;
									break e;
							}
							l = l.return;
						}
						if (X === null) throw Error(r(160));
						Wi(s, c, o), X = null, Id = !1;
					} else Wi(s, c, o);
					s = o.alternate, s !== null && (s.return = null), o.return = null;
				}
				if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Xi(t, e, n), t = t.sibling;
			}
			function Xi(e, t, n) {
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
						Yi(t, e, n), Zi(e), a & 4 && (ni(3, e, e.return), ti(3, e), ni(5, e, e.return));
						break;
					case 1:
						Yi(t, e, n), Zi(e), a & 512 && (Y || i === null || oi(i, i.return)), a & 64 && Dd && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (a = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = a === null ? t : a.concat(t))));
						break;
					case 26: if (pl) {
						o = Ld, Yi(t, e, n), Zi(e), a & 512 && (Y || i === null || oi(i, i.return)), a & 4 && (n = i === null ? null : i.memoizedState, a = e.memoizedState, i === null ? a === null ? e.stateNode === null ? e.stateNode = Dd ? Sl(e.type, e.memoizedProps, t.containerInfo, e) : yl(o, e.type, e.memoizedProps, e) : Dd || bl(o, e.type, e.stateNode) : e.stateNode = _l(o, a, e.memoizedProps) : n === a ? a === null && e.stateNode !== null && mi(e, e.memoizedProps, i.memoizedProps) : (n === null ? (t = i.stateNode, t === null || Y || xl(t)) : vl(n), a === null ? Dd || bl(o, e.type, e.stateNode) : _l(o, a, e.memoizedProps)));
						break;
					}
					case 27: if (z) {
						Yi(t, e, n), Zi(e), a & 512 && (Y || i === null || oi(i, i.return)), i !== null && a & 4 && mi(e, e.memoizedProps, i.memoizedProps);
						break;
					}
					case 5:
						if (o = Od, Od = !1, Yi(t, e, n), Od = o, Zi(e), a & 512 && (Y || i === null || oi(i, i.return)), ms) {
							if (e.flags & 32) {
								t = e.stateNode;
								try {
									ec(t), Cd = !0;
								} catch (t) {
									F(e, e.return, t);
								}
							}
							a & 4 && e.stateNode != null && (t = e.memoizedProps, mi(e, t, i === null ? t : i.memoizedProps)), a & 1024 && (kd = !0);
						} else hs && e.alternate !== null && (e.alternate.stateNode = e.stateNode);
						break;
					case 6:
						if (Yi(t, e, n), Zi(e), a & 4 && ms) {
							if (e.stateNode === null) throw Error(r(162));
							t = e.memoizedProps, a = i === null ? t : i.memoizedProps, n = e.stateNode;
							try {
								qs(n, a, t), Cd = !0;
							} catch (t) {
								F(e, e.return, t);
							}
						}
						break;
					case 3:
						if (Cd = !1, pl ? (Cl(), o = Ld, Ld = hl(t.containerInfo), Yi(t, e, n), Ld = o) : Yi(t, e, n), Zi(e), a & 4) {
							if (ms && gs && i !== null && i.memoizedState.isDehydrated) try {
								tl(t.containerInfo);
							} catch (t) {
								F(e, e.return, t);
							}
							if (hs) {
								a = t.containerInfo, t = t.pendingChildren;
								try {
									Oc(a, t), Cd = !0;
								} catch (t) {
									F(e, e.return, t);
								}
							}
						}
						kd && (kd = !1, Qi(e)), Cd = !1;
						break;
					case 4:
						i = Od, Od = Dd, o = si(), pl ? (s = Ld, Ld = hl(e.stateNode.containerInfo), Yi(t, e, n), Zi(e), Ld = s) : (Yi(t, e, n), Zi(e)), Cd && Nd && (Pd = !0), Cd = o, Od = i, a & 4 && hs && bi(e.stateNode, e, e.stateNode.pendingChildren);
						break;
					case 12:
						Yi(t, e, n), Zi(e);
						break;
					case 31:
						Yi(t, e, n), Zi(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ji(e, t)));
						break;
					case 13:
						Yi(t, e, n), Zi(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (uf = B()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ji(e, t)));
						break;
					case 22:
						o = e.memoizedState !== null, s = i !== null && i.memoizedState !== null;
						var c = Dd, l = Y, u = Od;
						Dd = c || o, Od = u || o, Y = l || s, Yi(t, e, n), Y = l, Od = u, Dd = c, Zi(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || i === null || s || Dd || Y || (t = z ? 2 : 0, n = s || Y, i = Dd, s = Y, Dd = o || Dd, Y = n, na(e, t), Dd = i, Y = s), ms && (o || !Od) && P(e, o)), a & 4 && (t = e.updateQueue, t !== null && (a = t.retryQueue, a !== null && (t.retryQueue = null, Ji(e, a))));
						break;
					case 19:
						Yi(t, e, n), Zi(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ji(e, t)));
						break;
					case 30:
						a & 512 && (Y || i === null || oi(i, i.return)), a = si(), o = Nd, s = (n & 335544064) === n, c = e.memoizedProps, Nd = s && se(c.default, c.update) !== "none", Yi(t, e, n), Zi(e), s && i !== null && Cd && (e.flags |= 4), Nd = o, Cd = a;
						break;
					case 21: break;
					case 7: a & 512 && (Y || i === null || oi(i, i.return)), i && i.stateNode !== null && xc(e, i.stateNode);
					default: Yi(t, e, n), Zi(e);
				}
			}
			function Zi(e) {
				var t = e.flags;
				if (t & 2) {
					try {
						for (var n, i = e.return; i !== null;) {
							if (hi(i)) {
								n = i;
								break;
							}
							i = i.return;
						}
						i = null;
						for (var a = e.return; a !== null;) {
							if (fi(a)) {
								var o = a.stateNode;
								i === null ? i = [o] : i.push(o);
							}
							if (di(a)) break;
							a = a.return;
						}
						var s = i;
						if (ms) {
							if (n == null) throw Error(r(160));
							switch (n.tag) {
								case 27: if (z) {
									var c = n.stateNode;
									vi(e, gi(e), c, s);
									break;
								}
								case 5:
									var l = n.stateNode;
									n.flags & 32 && (ec(l), n.flags &= -33), vi(e, gi(e), l, s);
									break;
								case 3:
								case 4:
									var u = n.stateNode.containerInfo;
									_i(e, gi(e), u, s);
									break;
								default: throw Error(r(161));
							}
						} else yi(e, s);
					} catch (t) {
						F(e, e.return, t);
					}
					e.flags &= -3;
				}
				t & 4096 && (e.flags &= -4097);
			}
			function Qi(e) {
				if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
					var t = e;
					Qi(t), t.tag === 5 && t.flags & 1024 && Ps(t.stateNode), e = e.sibling;
				}
			}
			function $i(e, t) {
				if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) ea(t, e), t = t.sibling;
				else Ii(t, !1);
			}
			function ea(e, t) {
				var n = e.alternate;
				if (n === null) Oi(e, !1);
				else switch (e.tag) {
					case 3:
						if (Fd = Md = !1, Ci(), $i(t, e), !Md && !Pd) {
							if (e = Td, e !== null) for (var r = 0; r < e.length; r += 3) sc(e[r], e[r + 1], e[r + 2]);
							cc(t.containerInfo), Fd = !0;
						}
						Td = null;
						break;
					case 5:
						$i(t, e);
						break;
					case 4:
						r = Md, Md = !1, $i(t, e), Md && (Pd = !0), Md = r;
						break;
					case 22:
						e.memoizedState === null && (n.memoizedState === null ? $i(t, e) : Oi(e, !1));
						break;
					case 30:
						r = Md;
						var i = Ci();
						Md = !1, $i(t, e), Md && (e.flags |= 4);
						var a = e.memoizedProps, o = e.stateNode;
						t = w(a, o), o = w(n.memoizedProps, o);
						var s = se(a.default, a.update);
						s === "none" ? n = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, Ed = 0, n = Fi(e, n, t, o, s, a, !0), Ed !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && n ? (wa(e, e.memoizedProps.onUpdate), Td = i) : i !== null && (i.push.apply(i, Td), Td = i), Md = e.flags & 32 ? !0 : r;
						break;
					default: $i(t, e);
				}
			}
			function ta(e, t) {
				if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) zi(e, t.alternate, t), t = t.sibling;
			}
			function na(e, t) {
				for (e = e.child; e !== null;) {
					var n = e, r = t;
					switch (n.tag) {
						case 0:
						case 11:
						case 14:
						case 15:
							ni(4, n, n.return), na(n, r);
							break;
						case 1:
							oi(n, n.return);
							var i = n.stateNode;
							typeof i.componentWillUnmount == "function" && ii(n, n.return, i), na(n, r);
							break;
						case 27: z && r & 2 && kl(n.stateNode, n.type, n.memoizedProps);
						case 5:
							oi(n, n.return), n.tag !== 5 && n.tag !== 27 || ui(n), na(n, r);
							break;
						case 6:
							ui(n);
							break;
						case 26:
							oi(n, n.return), pl && (i = n.stateNode, n.memoizedState !== null || i === null || Y || xl(i)), na(n, r);
							break;
						case 22:
							n.memoizedState === null && na(n, r);
							break;
						case 30:
							oi(n, n.return), na(n, r);
							break;
						case 7: oi(n, n.return);
						default: na(n, r);
					}
					e = e.sibling;
				}
			}
			function ra(e, t, n) {
				for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
					var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
					switch (a.tag) {
						case 0:
						case 11:
						case 15:
							ra(i, a, n), ti(4, a);
							break;
						case 1:
							if (ra(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
								i.componentDidMount();
							} catch (e) {
								F(r, r.return, e);
							}
							if (r = a, i = r.updateQueue, i !== null) {
								var c = r.stateNode;
								try {
									var l = i.shared.hiddenCallbacks;
									if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Tt(l[i], c);
								} catch (e) {
									F(r, r.return, e);
								}
							}
							s && o & 64 && ri(a), ai(a, a.return);
							break;
						case 27: z && n & 2 && xi(a);
						case 5:
							a.tag !== 5 && a.tag !== 27 || li(a), ra(i, a, n), s && r === null && o & 4 && pi(a), ai(a, a.return);
							break;
						case 6:
							li(a);
							break;
						case 26:
							pl && (c = a.stateNode, a.memoizedState !== null || c === null || Dd || bl(hl(c.ownerDocument), a.type, c)), ra(i, a, n), s && r === null && o & 4 && pi(a), ai(a, a.return);
							break;
						case 12:
							ra(i, a, n);
							break;
						case 31:
							ra(i, a, n), s && o & 4 && Gi(i, a);
							break;
						case 13:
							ra(i, a, n), s && o & 4 && Ki(i, a);
							break;
						case 22:
							a.memoizedState === null && ra(i, a, n), ai(a, a.return);
							break;
						case 30:
							ra(i, a, n), ai(a, a.return);
							break;
						case 7: ai(a, a.return);
						default: ra(i, a, n);
					}
					t = t.sibling;
				}
			}
			function ia(e, t) {
				var n = null;
				e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ie(n));
			}
			function aa(e, t) {
				e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ie(e));
			}
			function oa(e, t, n, r) {
				var i = (n & 335544064) === n;
				if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) sa(e, t, n, r), t = t.sibling;
				else i && Pi(t);
			}
			function sa(e, t, n, r) {
				var i = (n & 335544064) === n;
				i && t.alternate === null && t.return !== null && t.return.alternate !== null && Ni(t);
				var a = t.flags;
				switch (t.tag) {
					case 0:
					case 11:
					case 15:
						oa(e, t, n, r), a & 2048 && ti(9, t);
						break;
					case 1:
						oa(e, t, n, r);
						break;
					case 3:
						oa(e, t, n, r), i && ms && Fd && lc(e.containerInfo), a & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ie(e)));
						break;
					case 12:
						if (a & 2048) {
							oa(e, t, n, r), e = t.stateNode;
							try {
								var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
								typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
							} catch (e) {
								F(t, t.return, e);
							}
						} else oa(e, t, n, r);
						break;
					case 31:
						oa(e, t, n, r);
						break;
					case 13:
						oa(e, t, n, r);
						break;
					case 23: break;
					case 22:
						o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && Ni(t), o._visibility & 2 ? oa(e, t, n, r) : (o._visibility |= 2, ca(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && Ni(s), o._visibility & 2 ? oa(e, t, n, r) : la(e, t)), a & 2048 && ia(s, t);
						break;
					case 24:
						oa(e, t, n, r), a & 2048 && aa(t.alternate, t);
						break;
					case 30:
						i && (i = t.alternate, i !== null && (Ei(i.child, !0), Ei(t.child, !0))), oa(e, t, n, r);
						break;
					default: oa(e, t, n, r);
				}
			}
			function ca(e, t, n, r, i) {
				for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
					var a = e, o = t, s = n, c = r, l = o.flags;
					switch (o.tag) {
						case 0:
						case 11:
						case 15:
							ca(a, o, s, c, i), ti(8, o);
							break;
						case 23: break;
						case 22:
							var u = o.stateNode;
							o.memoizedState === null ? (u._visibility |= 2, ca(a, o, s, c, i)) : u._visibility & 2 ? ca(a, o, s, c, i) : la(a, o), i && l & 2048 && ia(o.alternate, o);
							break;
						case 24:
							ca(a, o, s, c, i), i && l & 2048 && aa(o.alternate, o);
							break;
						default: ca(a, o, s, c, i);
					}
					t = t.sibling;
				}
			}
			function la(e, t) {
				if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
					var n = e, r = t, i = r.flags;
					switch (r.tag) {
						case 22:
							la(n, r), i & 2048 && ia(r.alternate, r);
							break;
						case 24:
							la(n, r), i & 2048 && aa(r.alternate, r);
							break;
						default: la(n, r);
					}
					t = t.sibling;
				}
			}
			function ua(e, t, n) {
				if (e.subtreeFlags & Rd) for (e = e.child; e !== null;) da(e, t, n), e = e.sibling;
			}
			function da(e, t, n) {
				switch (e.tag) {
					case 26:
						if (ua(e, t, n), e.flags & Rd) {
							if (e.memoizedState !== null) El(n, Ld, e.memoizedState, e.memoizedProps);
							else {
								var r = e.stateNode, i = e.type;
								e = e.memoizedProps, ((t & 335544128) === t || Es(i, e)) && ks(n, r, i, e);
							}
						}
						break;
					case 5:
						ua(e, t, n), e.flags & Rd && (r = e.stateNode, i = e.type, e = e.memoizedProps, ((t & 335544128) === t || Es(i, e)) && ks(n, r, i, e));
						break;
					case 3:
					case 4:
						pl ? (r = Ld, Ld = hl(e.stateNode.containerInfo), ua(e, t, n), Ld = r) : ua(e, t, n);
						break;
					case 22:
						e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Rd, Rd = 16777216, ua(e, t, n), Rd = r) : ua(e, t, n));
						break;
					case 30:
						(e.flags & Rd) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto" && (i = e.stateNode, i.paired = null, wd === null && (wd = /* @__PURE__ */ new Map()), wd.set(r, i))), ua(e, t, n);
						break;
					default: ua(e, t, n);
				}
			}
			function fa(e) {
				var t = e.alternate;
				if (t !== null && (e = t.child, e !== null)) {
					t.child = null;
					do
						t = e.sibling, e.sibling = null, e = t;
					while (e !== null);
				}
			}
			function pa(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						jd = r, ga(r, e);
					}
					fa(e);
				}
				if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) ma(e), e = e.sibling;
			}
			function ma(e) {
				switch (e.tag) {
					case 0:
					case 11:
					case 15:
						pa(e), e.flags & 2048 && ni(9, e, e.return);
						break;
					case 3:
						pa(e);
						break;
					case 12:
						pa(e);
						break;
					case 22:
						var t = e.stateNode;
						e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ha(e)) : pa(e);
						break;
					default: pa(e);
				}
			}
			function ha(e) {
				var t = e.deletions;
				if (e.flags & 16) {
					if (t !== null) for (var n = 0; n < t.length; n++) {
						var r = t[n];
						jd = r, ga(r, e);
					}
					fa(e);
				}
				for (e = e.child; e !== null;) {
					switch (t = e, t.tag) {
						case 0:
						case 11:
						case 15:
							ni(8, t, t.return), ha(t);
							break;
						case 22:
							n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ha(t));
							break;
						default: ha(t);
					}
					e = e.sibling;
				}
			}
			function ga(e, t) {
				for (; jd !== null;) {
					var n = jd;
					switch (n.tag) {
						case 0:
						case 11:
						case 15:
							ni(8, n, t);
							break;
						case 23:
						case 22:
							if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
								var r = n.memoizedState.cachePool.pool;
								r != null && r.refCount++;
							}
							break;
						case 24: Ie(n.memoizedState.cache);
					}
					if (r = n.child, r !== null) r.return = n, jd = r;
					else e: for (n = e; jd !== null;) {
						r = jd;
						var i = r.sibling, a = r.return;
						if (Hi(r), r === n) {
							jd = null;
							break e;
						}
						if (i !== null) {
							i.return = a, jd = i;
							break e;
						}
						jd = a;
					}
				}
			}
			function _a(e) {
				var t = _s(e);
				if (t != null) {
					if (typeof t.memoizedProps["data-testname"] != "string") throw Error(r(364));
					return t;
				}
				if (e = Rs(e), e === null) throw Error(r(362));
				return e.stateNode.current;
			}
			function va(e, t) {
				var n = e.tag;
				switch (t.$$typeof) {
					case Bd:
						if (e.type === t.value) return !0;
						break;
					case Vd:
						e: {
							for (t = t.value, e = [e, 0], n = 0; n < e.length;) {
								var i = e[n++], a = i.tag, o = e[n++], s = t[o];
								if (a !== 5 && a !== 26 && a !== 27 || !Vs(i)) {
									for (; s != null && va(i, s);) o++, s = t[o];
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
					case Hd:
						if ((n === 5 || n === 26 || n === 27) && Hs(e.stateNode, t.value)) return !0;
						break;
					case Wd:
						if ((n === 5 || n === 6 || n === 26 || n === 27) && (e = Bs(e), e !== null && 0 <= e.indexOf(t.value))) return !0;
						break;
					case Ud:
						if ((n === 5 || n === 26 || n === 27) && (e = e.memoizedProps["data-testname"], typeof e == "string" && e.toLowerCase() === t.value.toLowerCase())) return !0;
						break;
					default: throw Error(r(365));
				}
				return !1;
			}
			function ya(e) {
				switch (e.$$typeof) {
					case Bd: return "<" + (u(e.value) || "Unknown") + ">";
					case Vd: return ":has(" + (ya(e) || "") + ")";
					case Hd: return "[role=\"" + e.value + "\"]";
					case Wd: return "\"" + e.value + "\"";
					case Ud: return "[data-testname=\"" + e.value + "\"]";
					default: throw Error(r(365));
				}
			}
			function ba(e, t) {
				var n = [];
				e = [e, 0];
				for (var r = 0; r < e.length;) {
					var i = e[r++], a = i.tag, o = e[r++], s = t[o];
					if (a !== 5 && a !== 26 && a !== 27 || !Vs(i)) {
						for (; s != null && va(i, s);) o++, s = t[o];
						if (o === t.length) n.push(i);
						else for (i = i.child; i !== null;) e.push(i, o), i = i.sibling;
					}
				}
				return n;
			}
			function xa(e, t) {
				if (!Ls) throw Error(r(363));
				e = _a(e), e = ba(e, t), t = [], e = Array.from(e);
				for (var n = 0; n < e.length;) {
					var i = e[n++], a = i.tag;
					if (a === 5 || a === 26 || a === 27) Vs(i) || t.push(i.stateNode);
					else for (i = i.child; i !== null;) e.push(i), i = i.sibling;
				}
				return t;
			}
			function Sa() {
				return Z & 2 && $ !== 0 ? $ & -$ : R.T === null ? xs() : Je();
			}
			function Ca() {
				if (af === 0) {
					if (!($ & 536870912) || W) {
						var e = zl;
						zl <<= 1, !(zl & 3932160) && (zl = 262144), af = e;
					} else af = 536870912;
				}
				return e = rd.current, e !== null && (e.flags |= 32), af;
			}
			function wa(e, t) {
				if (t != null) {
					var n = e.stateNode, r = n.ref;
					r === null && (r = n.ref = vc(w(e.memoizedProps, n))), Cf === null && (Cf = []), Cf.push(t.bind(null, r));
				}
			}
			function Ta(e, t, n) {
				(e === qd && (Jd === 2 || Jd === 9) || e.cancelPendingCommit !== null) && (Ma(e, 0), ka(e, $, af, !1)), S(e, n), Z & 2 && e === qd || (e === qd && (!(Z & 2) && (nf |= n), ef === 4 && ka(e, $, af, !1)), Be(e));
			}
			function Ea(e, t, n) {
				if (Z & 6) throw Error(r(327));
				var i = !n && !(t & 127) && (t & e.expiredLanes) === 0 || _(e, t), a = i ? Ba(e, t) : Ra(e, t, !0), o = i;
				do {
					if (a === 0) {
						Zd && !i && ka(e, t, 0, !1);
						break;
					}
					if (n = e.current.alternate, o && !Oa(n)) a = Ra(e, t, !1), o = !1;
					else {
						if (a === 2) {
							if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
							else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
							if (s !== 0) {
								t = s;
								e: {
									var c = e;
									a = sf;
									var l = gs && c.current.memoizedState.isDehydrated;
									if (l && (Ma(c, s).flags |= 256), s = Ra(c, s, !1), s !== 2 && s !== 6) {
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
							Ma(e, 0), ka(e, t, 0, !0);
							break;
						}
						e: {
							switch (i = e, o = a, o) {
								case 0:
								case 1: throw Error(r(345));
								case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
								case 6:
									ka(i, t, af, !Xd);
									break e;
								case 2:
									cf = null;
									break;
								case 3:
								case 5: break;
								default: throw Error(r(329));
							}
							if ((t & 62914560) === t && (a = uf + 300 - B(), 10 < a)) {
								if (ka(i, t, af, !Xd), g(i, 0, !0) !== 0) break e;
								vf = t, i.timeoutHandle = us(Da.bind(null, i, n, cf, pf, lf, t, af, nf, of, Xd, o, "Throttled", -0, 0), a);
								break e;
							}
							Da(i, n, cf, pf, lf, t, af, nf, of, Xd, o, null, -0, 0);
						}
						break;
					}
				} while (1);
				Be(e);
			}
			function Da(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				e.timeoutHandle = fs;
				var m = t.subtreeFlags, h = (a & 335544064) === a;
				d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = Os(), wd = null, da(t, a, d), h && As(d, e.containerInfo), m = (a & 62914560) === a ? uf - B() : (a & 4194048) === a ? df - B() : 0, m = js(d, m), m !== null) ? (vf = a, e.cancelPendingCommit = m(qa.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), ka(e, a, o, !l)) : qa(e, t, a, n, r, i, o, s, c, l, u, d);
			}
			function Oa(e) {
				for (var t = e;;) {
					var n = t.tag;
					if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
						var i = n[r], a = i.getSnapshot;
						i = i.value;
						try {
							if (!U(a(), i)) return !1;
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
			function ka(e, t, n, r) {
				t = v(e, t), t &= ~rf, t &= ~nf, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
				for (var i = t; 0 < i;) {
					var a = 31 - Fl(i), o = 1 << a;
					r[a] = -1, i &= ~o;
				}
				n !== 0 && C(e, n, t);
			}
			function Aa() {
				return Z & 6 ? !0 : (Ve(0, !1), !1);
			}
			function ja() {
				if (Q !== null) {
					if (Jd === 0) var e = Q.return;
					else e = Q, wu = Cu = null, Gt(e), qu = null, Ju = 0, e = Q;
					for (; e !== null;) ei(e.alternate, e), e = e.return;
					Q = null;
				}
			}
			function Ma(e, t) {
				var n = e.timeoutHandle;
				return n !== fs && (e.timeoutHandle = fs, ds(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), vf = 0, ja(), qd = e, Q = n = po(e.current, null), $ = t, Jd = 0, Yd = null, Xd = !1, Zd = _(e, t), Qd = !1, of = af = rf = nf = tf = ef = 0, cf = sf = null, lf = !1, $d = v(e, t), ft(), n;
			}
			function Na(e, t) {
				K = null, R.H = hd, t === Hu || t === Wu ? (t = ot(), Jd = 3) : t === Uu ? (t = ot(), Jd = 4) : Jd = t === bd ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Yd = t, Q === null && (ef = 1, rr(e, de(t, e.current)));
			}
			function Pa() {
				var e = rd.current;
				return e === null ? !0 : ($ & 4194048) === $ ? id === null : ($ & 62914560) === $ || $ & 536870912 ? e === id : !1;
			}
			function Fa() {
				var e = R.H;
				return R.H = hd, e === null ? hd : e;
			}
			function Ia() {
				var e = R.A;
				return R.A = zd, e;
			}
			function La() {
				ef = 4, Xd || ($ & 4194048) !== $ && rd.current !== null || (Zd = !0), !(tf & 134217727) && !(nf & 134217727) || qd === null || ka(qd, $, af, !1);
			}
			function Ra(e, t, n) {
				var r = Z;
				Z |= 2;
				var i = Fa(), a = Ia();
				(qd !== e || $ !== t) && (pf = null, Ma(e, t)), t = !1;
				var o = ef;
				e: do
					try {
						if (Jd !== 0 && Q !== null) {
							var s = Q, c = Yd;
							switch (Jd) {
								case 8:
									ja(), o = 6;
									break e;
								case 3:
								case 2:
								case 9:
								case 6:
									rd.current === null && (t = !0);
									var l = Jd;
									if (Jd = 0, Yd = null, Wa(e, s, c, l), n && Zd) {
										o = 0;
										break e;
									}
									break;
								default: l = Jd, Jd = 0, Yd = null, Wa(e, s, c, l);
							}
						}
						za(), o = ef;
						break;
					} catch (t) {
						Na(e, t);
					}
				while (1);
				return t && e.shellSuspendCounter++, wu = Cu = null, Z = r, R.H = i, R.A = a, Q === null && (qd = null, $ = 0, ft()), o;
			}
			function za() {
				for (; Q !== null;) Ha(Q);
			}
			function Ba(e, t) {
				var n = Z;
				Z |= 2;
				var i = Fa(), a = Ia();
				qd !== e || $ !== t ? (pf = null, ff = B() + 500, Ma(e, t)) : Zd = _(e, t);
				e: do
					try {
						if (Jd !== 0 && Q !== null) {
							t = Q;
							var o = Yd;
							n: switch (Jd) {
								case 1:
									Jd = 0, Yd = null, Wa(e, t, o, 1);
									break;
								case 2:
								case 9:
									if (rt(o)) {
										Jd = 0, Yd = null, Ua(t);
										break;
									}
									t = function() {
										Jd !== 2 && Jd !== 9 || qd !== e || (Jd = 7), Be(e);
									}, o.then(t, t);
									break e;
								case 3:
									Jd = 7;
									break e;
								case 4:
									Jd = 5;
									break e;
								case 7:
									rt(o) ? (Jd = 0, Yd = null, Ua(t)) : (Jd = 0, Yd = null, Wa(e, t, o, 7));
									break;
								case 5:
									var s = null;
									switch (Q.tag) {
										case 26: s = Q.memoizedState;
										case 5:
										case 27:
											var c = Q, l = c.type, u = c.pendingProps;
											if (s ? Tl(s) : Ds(c.stateNode, l, u)) {
												Jd = 0, Yd = null;
												var d = c.sibling;
												if (d !== null) Q = d;
												else {
													var f = c.return;
													f === null ? Q = null : (Q = f, Ga(f));
												}
												break n;
											}
									}
									Jd = 0, Yd = null, Wa(e, t, o, 5);
									break;
								case 6:
									Jd = 0, Yd = null, Wa(e, t, o, 6);
									break;
								case 8:
									ja(), ef = 6;
									break e;
								default: throw Error(r(462));
							}
						}
						Va();
						break;
					} catch (t) {
						Na(e, t);
					}
				while (1);
				return wu = Cu = null, R.H = i, R.A = a, Z = n, Q === null ? (qd = null, $ = 0, ft(), ef) : 0;
			}
			function Va() {
				for (; Q !== null && !Ul();) Ha(Q);
			}
			function Ha(e) {
				var t = zr(e.alternate, e, $d);
				e.memoizedProps = e.pendingProps, t === null ? Ga(e) : Q = t;
			}
			function Ua(e) {
				var t = e, n = t.alternate;
				switch (t.tag) {
					case 15:
					case 0:
						t = xr(n, t, t.pendingProps, t.type, void 0, $);
						break;
					case 11:
						t = xr(n, t, t.pendingProps, t.type.render, t.ref, $);
						break;
					case 5:
						Gt(t);
						var r = t;
						gs && r === _u && (W ? (xe(r), r.tag === 5 && r.stateNode != null && (vu = r.stateNode)) : (xe(r), W = !0));
					default: ei(n, t), t = Q = mo(t, $d), t = zr(n, t, $d);
				}
				e.memoizedProps = e.pendingProps, t === null ? Ga(e) : Q = t;
			}
			function Wa(e, t, n, r) {
				wu = Cu = null, Gt(t), qu = null, Ju = 0;
				var i = t.return;
				try {
					if (cr(e, i, t, n, $)) {
						ef = 1, rr(e, de(n, e.current)), Q = null;
						return;
					}
				} catch (t) {
					if (i !== null) throw Q = i, t;
					ef = 1, rr(e, de(n, e.current)), Q = null;
					return;
				}
				t.flags & 32768 ? (W || r === 1 ? e = !0 : Zd || $ & 536870912 ? e = !1 : (Xd = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = rd.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Ka(t, e)) : Ga(t);
			}
			function Ga(e) {
				var t = e;
				do {
					if (t.flags & 32768) {
						Ka(t, Xd);
						return;
					}
					e = t.return;
					var n = Qr(t.alternate, t, $d);
					if (n !== null) {
						Q = n;
						return;
					}
					if (t = t.sibling, t !== null) {
						Q = t;
						return;
					}
					Q = t = e;
				} while (t !== null);
				ef === 0 && (ef = 5);
			}
			function Ka(e, t) {
				do {
					var n = $r(e.alternate, e);
					if (n !== null) {
						n.flags &= 32767, Q = n;
						return;
					}
					if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
						Q = e;
						return;
					}
					Q = e = n;
				} while (e !== null);
				ef = 6, Q = null;
			}
			function qa(e, t, n, i, a, o, s, c, l, u, d, f) {
				e.cancelPendingCommit = null;
				do
					to();
				while (hf !== 0);
				if (Z & 6) throw Error(r(327));
				if (t !== null) {
					if (t === e.current) throw Error(r(177));
					e === qd && (Q = qd = null, $ = 0), _f = t, gf = e, vf = n, bf = a, xf = i, Ja(e, t, n, s, c, l, f);
				}
			}
			function Ja(e, t, n, r, i, a, o) {
				var s = t.lanes | t.childLanes;
				if (yf = s, s |= Qu, ee(e, n, s, r, i, a), Cf = null, (n & 335544064) === n ? (wf = Re(e), r = 10262) : (wf = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, lo(H, function() {
					return no(), null;
				})) : (e.callbackNode = null, e.callbackPriority = 0), J = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
					r = R.T, R.T = null, i = bs(), ys(2), a = Z, Z |= 4;
					try {
						Li(e, t, n);
					} finally {
						Z = a, ys(i), R.T = r;
					}
				}
				hf = 1, J ? Sf = hc(o, e.containerInfo, wf, Za, Qa, Xa, $a, no, Ya, null, null) : (Za(), Qa(), $a());
			}
			function Ya(e) {
				if (hf !== 0) {
					var t = gf.onRecoverableError;
					t(e, { componentStack: null });
				}
			}
			function Xa() {
				hf === 3 && (hf = 0, ea(_f, gf), hf = 4);
			}
			function Za() {
				if (hf === 1) {
					hf = 0;
					var e = gf, t = _f, n = vf, r = !!(t.flags & 13878);
					if (t.subtreeFlags & 13878 || r) {
						r = R.T, R.T = null;
						var i = bs();
						ys(2);
						var a = Z;
						Z |= 4;
						try {
							Nd = Pd = !1, Xi(t, e, n), is(e.containerInfo);
						} finally {
							Z = a, ys(i), R.T = r;
						}
					}
					e.current = t, hf = 2;
				}
			}
			function Qa() {
				if (hf === 2) {
					hf = 0;
					var e = gf, t = _f, n = !!(t.flags & 8772);
					if (t.subtreeFlags & 8772 || n) {
						n = R.T, R.T = null;
						var r = bs();
						ys(2);
						var i = Z;
						Z |= 4;
						try {
							zi(e, t.alternate, t);
						} finally {
							Z = i, ys(r), R.T = n;
						}
					}
					hf = 3;
				}
			}
			function $a() {
				if (hf === 4 || hf === 3) {
					hf = 0;
					var e = Sf;
					Sf = null, Wl();
					var t = gf, n = _f, r = vf, i = xf, a = (r & 335544064) === r ? 10262 : 10256;
					if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? hf = 5 : (hf = 0, _f = gf = null, eo(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (mf = null), ie(r), n = n.stateNode, Xl && typeof Xl.onCommitFiberRoot == "function") try {
						Xl.onCommitFiberRoot(Yl, n, void 0, (n.current.flags & 128) == 128);
					} catch {}
					if (i !== null) {
						n = R.T, a = bs(), ys(2), R.T = null;
						try {
							for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
								var c = i[s];
								o(c.value, { componentStack: c.stack });
							}
						} finally {
							R.T = n, ys(a);
						}
					}
					if (i = Cf, o = wf, wf = null, i !== null && (Cf = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && _c(e, n);
					vf & 3 && to(), Be(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Ef ? Tf++ : (Tf = 0, Ef = t) : (Tf = 0, Ef = null), gs && al(), Ve(0, !1);
				}
			}
			function eo(e, t) {
				(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ie(t)));
			}
			function to() {
				return Sf !== null && (gc(Sf), Sf = null), Za(), Qa(), $a(), no();
			}
			function no() {
				if (hf !== 5) return !1;
				var e = gf, t = yf;
				yf = 0;
				var n = ie(vf), i = 32 > n ? 32 : n;
				n = R.T;
				var a = bs();
				try {
					ys(i), R.T = null, i = bf, bf = null;
					var o = gf, s = vf;
					if (hf = 0, _f = gf = null, vf = 0, Z & 6) throw Error(r(331));
					var c = Z;
					if (Z |= 4, ma(o.current), sa(o, o.current, s, i), Z = c, Ve(0, !1), Xl && typeof Xl.onPostCommitFiberRoot == "function") try {
						Xl.onPostCommitFiberRoot(Yl, o);
					} catch {}
					return !0;
				} finally {
					ys(a), R.T = n, eo(e, t);
				}
			}
			function ro(e, t, n) {
				t = de(n, t), t = ar(e.stateNode, t, 2), e = bt(e, t, 2), e !== null && (S(e, 2), Be(e));
			}
			function F(e, t, n) {
				if (e.tag === 3) ro(e, e, n);
				else for (; t !== null;) {
					if (t.tag === 3) {
						ro(t, e, n);
						break;
					}
					if (t.tag === 1) {
						var r = t.stateNode;
						if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (mf === null || !mf.has(r))) {
							e = de(n, e), n = or(2), r = bt(t, n, 2), r !== null && (sr(n, r, t, e), S(r, 2), Be(r));
							break;
						}
					}
					t = t.return;
				}
			}
			function io(e, t, n) {
				var r = e.pingCache;
				if (r === null) {
					r = e.pingCache = new Kd();
					var i = /* @__PURE__ */ new Set();
					r.set(t, i);
				} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
				i.has(n) || (Qd = !0, i.add(n), e = ao.bind(null, e, t, n), t.then(e, e));
			}
			function ao(e, t, n) {
				var r = e.pingCache;
				r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, qd === e && ($ & n) === n && ((ef === 4 || ef === 3 && ($ & 62914560) === $ && 300 > B() - uf) && !(Z & 2) ? Ma(e, 0) : rf |= n, of === $ && (of = 0)), Be(e);
			}
			function oo(e, t) {
				t === 0 && (t = b()), e = mt(e, t), e !== null && (S(e, t), Be(e));
			}
			function so(e) {
				var t = e.memoizedState, n = 0;
				t !== null && (n = t.retryLane), oo(e, n);
			}
			function co(e, t) {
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
				i !== null && i.delete(t), oo(e, n);
			}
			function lo(e, t) {
				return Vl(e, t);
			}
			function uo(e, t, n, r) {
				this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
			}
			function fo(e) {
				return e = e.prototype, !(!e || !e.isReactComponent);
			}
			function po(e, n) {
				var r = e.alternate;
				return r === null ? (r = t(e.tag, n, e.key, e.mode), r.elementType = e.elementType, r.type = e.type, r.stateNode = e.stateNode, r.alternate = e, e.alternate = r) : (r.pendingProps = n, r.type = e.type, r.flags = 0, r.subtreeFlags = 0, r.deletions = null), r.flags = e.flags & 1206910976, r.childLanes = e.childLanes, r.lanes = e.lanes, r.child = e.child, r.memoizedProps = e.memoizedProps, r.memoizedState = e.memoizedState, r.updateQueue = e.updateQueue, n = e.dependencies, r.dependencies = n === null ? null : {
					lanes: n.lanes,
					firstContext: n.firstContext
				}, r.sibling = e.sibling, r.index = e.index, r.ref = e.ref, r.refCleanup = e.refCleanup, r;
			}
			function mo(e, t) {
				e.flags &= 1206910978;
				var n = e.alternate;
				return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
					lanes: t.lanes,
					firstContext: t.firstContext
				}), e;
			}
			function ho(e, n, i, a, o, s) {
				var c = 0;
				if (a = e, typeof a == "function") fo(a) && (c = 1);
				else if (typeof a == "string") c = pl && z ? ml(e, i, pu.current) ? 26 : Al(e) ? 27 : 5 : pl ? ml(e, i, pu.current) ? 26 : 5 : z && Al(e) ? 27 : 5;
				else e: switch (a) {
					case Ho: return e = t(31, i, n, o), e.elementType = Ho, e.lanes = s, e;
					case Mo: return go(i.children, o, s, n);
					case No:
						c = 8, o |= 24;
						break;
					case Po: return e = t(12, i, n, o | 2), e.elementType = Po, e.lanes = s, e;
					case Ro: return e = t(13, i, n, o), e.elementType = Ro, e.lanes = s, e;
					case zo: return e = t(19, i, n, o), e.elementType = zo, e.lanes = s, e;
					case Uo:
					case Go: return e = o | 32, e = t(30, i, n, e), e.elementType = Go, e.lanes = s, e.stateNode = {
						autoName: null,
						paired: null,
						clones: null,
						ref: null
					}, e;
					default:
						if (typeof a == "object" && a) switch (a.$$typeof) {
							case Io:
								c = 10;
								break e;
							case Fo:
								c = 9;
								break e;
							case Lo:
								c = 11;
								break e;
							case Bo:
								c = 14;
								break e;
							case Vo:
								c = 16, a = null;
								break e;
						}
						c = 29, i = Error(r(130, e === null ? "null" : typeof e, "")), a = null;
				}
				return n = t(c, i, n, o), n.elementType = e, n.type = a, n.lanes = s, n;
			}
			function go(e, n, r, i) {
				return e = t(7, e, i, n), e.lanes = r, e;
			}
			function _o(e, n, r) {
				return e = t(6, e, null, n), e.lanes = r, e;
			}
			function I(e) {
				var n = t(18, null, null, 0);
				return n.stateNode = e, n;
			}
			function vo(e, n, r) {
				return n = t(4, e.children === null ? [] : e.children, e.key, n), n.lanes = r, n.stateNode = {
					containerInfo: e.containerInfo,
					pendingChildren: null,
					implementation: e.implementation
				}, n;
			}
			function yo(e, t, n, r, i, a, o, s, c) {
				this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = fs, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = x(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = x(0), this.hiddenUpdates = x(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
			}
			function bo(e, n, r, i, a, o, s, c, l, u, d, f) {
				return e = new yo(e, n, r, s, l, u, d, f, c), n = 1, o === !0 && (n |= 24), o = t(3, null, null, n), e.current = o, o.stateNode = e, n = Fe(), n.refCount++, e.pooledCache = n, n.refCount++, o.memoizedState = {
					element: i,
					isDehydrated: r,
					cache: n
				}, _t(o), e;
			}
			function xo(e) {
				return e ? (e = Pl, e) : Pl;
			}
			function So(e) {
				var t = e._reactInternals;
				if (t === void 0) throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
				return e = o(t), e = e === null ? null : s(e), e === null ? null : es(e.stateNode);
			}
			function Co(e, t, n, r, i, a) {
				i = xo(i), r.context === null ? r.context = i : r.pendingContext = i, r = yt(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = bt(e, r, t), n !== null && (Ta(n, e, t), xt(n, e, t));
			}
			function wo(e, t) {
				if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
					var n = e.retryLane;
					e.retryLane = n !== 0 && n < t ? n : t;
				}
			}
			function To(e, t) {
				wo(e, t), (e = e.alternate) && wo(e, t);
			}
			var L = {}, Eo = k.default, Do = Ze.default, Oo = Object.assign, ko = Symbol.for("react.element"), Ao = Symbol.for("react.transitional.element"), jo = Symbol.for("react.portal"), Mo = Symbol.for("react.fragment"), No = Symbol.for("react.strict_mode"), Po = Symbol.for("react.profiler"), Fo = Symbol.for("react.consumer"), Io = Symbol.for("react.context"), Lo = Symbol.for("react.forward_ref"), Ro = Symbol.for("react.suspense"), zo = Symbol.for("react.suspense_list"), Bo = Symbol.for("react.memo"), Vo = Symbol.for("react.lazy"), Ho = Symbol.for("react.activity"), Uo = Symbol.for("react.legacy_hidden"), Wo = Symbol.for("react.memo_cache_sentinel"), Go = Symbol.for("react.view_transition"), Ko = Symbol.for("react.recoverable"), qo = Symbol.iterator, Jo = Symbol.for("react.optimistic_key"), Yo = Symbol.for("react.client.reference"), Xo = Array.isArray, R = Eo.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Zo = e.rendererVersion, Qo = e.rendererPackageName, $o = e.extraDevToolsConfig, es = e.getPublicInstance, ts = e.getRootHostContext, ns = e.getChildHostContext, rs = e.prepareForCommit, is = e.resetAfterCommit, as = e.createInstance;
			e.cloneMutableInstance;
			var os = e.appendInitialChild, ss = e.finalizeInitialChildren, cs = e.shouldSetTextContent, ls = e.createTextInstance;
			e.cloneMutableTextInstance;
			var us = e.scheduleTimeout, ds = e.cancelTimeout, fs = e.noTimeout, ps = e.isPrimaryRenderer;
			e.warnsIfNotActing;
			var ms = e.supportsMutation, hs = e.supportsPersistence, gs = e.supportsHydration, _s = e.getInstanceFromNode;
			e.beforeActiveInstanceBlur;
			var vs = e.preparePortalMount;
			e.prepareScopeUpdate, e.getInstanceFromScope;
			var ys = e.setCurrentUpdatePriority, bs = e.getCurrentUpdatePriority, xs = e.resolveUpdatePriority;
			e.trackSchedulerEvent, e.resolveEventType, e.resolveEventTimeStamp;
			var Ss = e.shouldAttemptEagerTransition, Cs = e.detachDeletedInstance;
			e.requestPostPaintCallback;
			var ws = e.maySuspendCommit, Ts = e.maySuspendCommitOnUpdate, Es = e.maySuspendCommitInSyncRender, Ds = e.preloadInstance, Os = e.startSuspendingCommit, ks = e.suspendInstance, As = e.suspendOnActiveViewTransition, js = e.waitForCommitToBeReady;
			e.getSuspendedCommitReason;
			var Ms = e.NotPendingTransition, Ns = e.HostTransitionContext, Ps = e.resetFormInstance;
			e.bindToConsole;
			var Fs = e.supportsMicrotasks, Is = e.scheduleMicrotask, Ls = e.supportsTestSelectors, Rs = e.findFiberRoot, zs = e.getBoundingRect, Bs = e.getTextContent, Vs = e.isHiddenSubtree, Hs = e.matchAccessibilityRole, Us = e.setFocusIfFocusable, Ws = e.setupIntersectionObserver, Gs = e.appendChild, Ks = e.appendChildToContainer, qs = e.commitTextUpdate, Js = e.commitMount, Ys = e.commitUpdate, Xs = e.insertBefore, Zs = e.insertInContainerBefore, Qs = e.removeChild, $s = e.removeChildFromContainer, ec = e.resetTextContent, tc = e.hideInstance, nc = e.hideTextInstance, rc = e.unhideInstance, ic = e.unhideTextInstance, ac = e.applyViewTransitionName, oc = e.restoreViewTransitionName, sc = e.cancelViewTransitionName, cc = e.cancelRootViewTransitionName, lc = e.restoreRootViewTransitionName;
			e.cloneRootViewTransitionContainer, e.removeRootViewTransitionClone;
			var uc = e.measureInstance, dc = e.measureClonedInstance, fc = e.wasInstanceInViewport, pc = e.hasInstanceChanged, mc = e.hasInstanceAffectedParent, hc = e.startViewTransition;
			e.startGestureTransition;
			var gc = e.stopViewTransition, _c = e.addViewTransitionFinishedListener;
			e.getCurrentGestureOffset;
			var vc = e.createViewTransitionInstance, yc = e.clearContainer, bc = e.createFragmentInstance, xc = e.updateFragmentInstanceFiber, Sc = e.commitNewChildToFragmentInstance, Cc = e.deleteChildFromFragmentInstance, wc = e.cloneInstance, Tc = e.createContainerChildSet, Ec = e.appendChildToContainerChildSet, Dc = e.finalizeContainerChildren, Oc = e.replaceContainerChildren, kc = e.cloneHiddenInstance, Ac = e.cloneHiddenTextInstance, jc = e.isSuspenseInstancePending, Mc = e.isSuspenseInstanceFallback, Nc = e.getSuspenseInstanceFallbackErrorDetails, Pc = e.registerSuspenseInstanceRetry, Fc = e.canHydrateFormStateMarker, Ic = e.isFormStateMarkerMatching, Lc = e.getNextHydratableSibling, Rc = e.getNextHydratableSiblingAfterSingleton, zc = e.getFirstHydratableChild, Bc = e.getFirstHydratableChildWithinContainer, Vc = e.getFirstHydratableChildWithinActivityInstance, Hc = e.getFirstHydratableChildWithinSuspenseInstance, Uc = e.getFirstHydratableChildWithinSingleton, Wc = e.canHydrateInstance, Gc = e.canHydrateTextInstance, Kc = e.canHydrateActivityInstance, qc = e.canHydrateSuspenseInstance, Jc = e.hydrateInstance, Yc = e.hydrateTextInstance, Xc = e.hydrateActivityInstance, Zc = e.hydrateSuspenseInstance, Qc = e.getNextHydratableInstanceAfterActivityInstance, $c = e.getNextHydratableInstanceAfterSuspenseInstance, el = e.commitHydratedInstance, tl = e.commitHydratedContainer, nl = e.commitHydratedActivityInstance, rl = e.commitHydratedSuspenseInstance, il = e.finalizeHydratedChildren, al = e.flushHydrationEvents;
			e.clearActivityBoundary;
			var ol = e.clearSuspenseBoundary;
			e.clearActivityBoundaryFromContainer;
			var sl = e.clearSuspenseBoundaryFromContainer, cl = e.hideDehydratedBoundary, ll = e.unhideDehydratedBoundary, ul = e.shouldDeleteUnhydratedTailInstances;
			e.diffHydratedPropsForDevWarnings, e.diffHydratedTextForDevWarnings, e.describeHydratableInstanceForDevWarnings;
			var dl = e.validateHydratableInstance, fl = e.validateHydratableTextInstance, pl = e.supportsResources, ml = e.isHostHoistableType, hl = e.getHoistableRoot, gl = e.getResource, _l = e.acquireResource, vl = e.releaseResource, yl = e.hydrateHoistable, bl = e.mountHoistable, xl = e.unmountHoistable, Sl = e.createHoistableInstance, Cl = e.prepareToCommitHoistables, wl = e.mayResourceSuspendCommit, Tl = e.preloadResource, El = e.suspendResource, z = e.supportsSingletons, Dl = e.resolveSingletonInstance, Ol = e.acquireSingletonInstance, kl = e.releaseSingletonInstance, Al = e.isHostSingletonType, jl = e.isSingletonScope, Ml = [], Nl = -1, Pl = {}, Fl = Math.clz32 ? Math.clz32 : m, Il = Math.log, Ll = Math.LN2, Rl = 256, zl = 262144, Bl = 4194304, Vl = Do.unstable_scheduleCallback, Hl = Do.unstable_cancelCallback, Ul = Do.unstable_shouldYield, Wl = Do.unstable_requestPaint, B = Do.unstable_now, Gl = Do.unstable_ImmediatePriority, V = Do.unstable_UserBlockingPriority, H = Do.unstable_NormalPriority, Kl = Do.unstable_IdlePriority, ql = Do.log, Jl = Do.unstable_setDisableYieldValue, Yl = null, Xl = null, Zl = 0, U = typeof Object.is == "function" ? Object.is : T, Ql = typeof reportError == "function" ? reportError : function(e) {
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
			}, $l = Object.prototype.hasOwnProperty, eu, tu, nu = !1, ru = /* @__PURE__ */ new WeakMap(), iu = [], au = 0, ou = null, su = 0, cu = [], lu = 0, uu = null, du = 1, fu = "", pu = d(null), mu = d(null), hu = d(null), gu = d(null), _u = null, vu = null, W = !1, yu = null, bu = !1, xu = Error(r(519)), Su = d(null), Cu = null, wu = null, Tu = typeof AbortController < "u" ? AbortController : function() {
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
			}, Eu = Do.unstable_scheduleCallback, Du = Do.unstable_NormalPriority, Ou = {
				$$typeof: Io,
				Consumer: null,
				Provider: null,
				_currentValue: null,
				_currentValue2: null,
				_threadCount: 0
			}, ku = null, Au = null, ju = null, Mu = !1, Nu = !1, Pu = !1, Fu = 0, Iu = null, Lu = 0, Ru = 0, zu = null, Bu = R.S;
			R.S = function(e, t) {
				if (df = B(), typeof t == "object" && t && typeof t.then == "function" && Ye(e, t), ku !== null) for (var n = Au; n !== null;) Le(n, ku), n = n.next;
				if (n = e.types, n != null) {
					for (var r = Au; r !== null;) Le(r, n), r = r.next;
					if (Ru !== 0) {
						r = ku, r === null && (r = ku = []);
						for (var i = 0; i < n.length; i++) {
							var a = n[i];
							r.indexOf(a) === -1 && r.push(a);
						}
					}
				}
				Bu !== null && Bu(e, t);
			};
			var Vu = d(null), Hu = Error(r(460)), Uu = Error(r(474)), Wu = Error(r(542)), Gu = { then: function() {} }, Ku = null, qu = null, Ju = 0, Yu = dt(!0), Xu = dt(!1), G = [], Zu = 0, Qu = 0, $u = !1, ed = !1, td = d(null), nd = d(0), rd = d(null), id = null, ad = d(0), od = 0, K = null, q = null, sd = null, cd = !1, ld = !1, ud = !1, dd = 0, fd = 0, pd = null, md = 0, hd = {
				readContext: Me,
				use: Xt,
				useCallback: M,
				useContext: M,
				useEffect: M,
				useImperativeHandle: M,
				useLayoutEffect: M,
				useInsertionEffect: M,
				useMemo: M,
				useReducer: M,
				useRef: M,
				useState: M,
				useDebugValue: M,
				useDeferredValue: M,
				useTransition: M,
				useSyncExternalStore: M,
				useId: M,
				useHostTransitionStatus: M,
				useFormState: M,
				useActionState: M,
				useOptimistic: M,
				useMemoCache: M,
				useCacheRefresh: M,
				useEffectEvent: M
			}, gd = {
				readContext: Me,
				use: Xt,
				useCallback: function(e, t) {
					return Kt().memoizedState = [e, t === void 0 ? null : t], e;
				},
				useContext: Me,
				useEffect: Dn,
				useImperativeHandle: function(e, t, n) {
					n = n == null ? null : n.concat([e]), Tn(4194308, 4, Nn.bind(null, t, e), n);
				},
				useLayoutEffect: function(e, t) {
					return Tn(4194308, 4, e, t);
				},
				useInsertionEffect: function(e, t) {
					Tn(4, 2, e, t);
				},
				useMemo: function(e, t) {
					var n = Kt();
					t = t === void 0 ? null : t;
					var r = e();
					if (ud) {
						ae(!0);
						try {
							e();
						} finally {
							ae(!1);
						}
					}
					return n.memoizedState = [r, t], r;
				},
				useReducer: function(e, t, n) {
					var r = Kt();
					if (n !== void 0) {
						var i = n(t);
						if (ud) {
							ae(!0);
							try {
								n(t);
							} finally {
								ae(!1);
							}
						}
					} else i = t;
					return r.memoizedState = r.baseState = i, e = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: e,
						lastRenderedState: i
					}, r.queue = e, e = e.dispatch = Kn.bind(null, K, e), [r.memoizedState, e];
				},
				useRef: function(e) {
					var t = Kt();
					return e = { current: e }, t.memoizedState = e;
				},
				useState: function(e) {
					e = ln(e);
					var t = e.queue, n = qn.bind(null, K, t);
					return t.dispatch = n, [e.memoizedState, n];
				},
				useDebugValue: Fn,
				useDeferredValue: function(e, t) {
					return Rn(Kt(), e, t);
				},
				useTransition: function() {
					var e = ln(!1);
					return e = Bn.bind(null, K, e.queue, !0, !1), Kt().memoizedState = e, [!1, e];
				},
				useSyncExternalStore: function(e, t, n) {
					var i = K, a = Kt();
					if (W) {
						if (n === void 0) throw Error(r(407));
						n = n();
					} else {
						if (n = t(), qd === null) throw Error(r(349));
						$ & 127 || rn(i, t, n);
					}
					a.memoizedState = n;
					var o = {
						value: n,
						getSnapshot: t
					};
					return a.queue = o, Dn(on.bind(null, i, o, e), [e]), i.flags |= 2048, Cn(9, { destroy: void 0 }, an.bind(null, i, o, n, t), null), n;
				},
				useId: function() {
					var e = Kt(), t = qd.identifierPrefix;
					if (W) {
						var n = fu, r = du;
						n = (r & ~(1 << 32 - Fl(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = dd++, 0 < n && (t += "H" + n.toString(32)), t += "_";
					} else n = md++, t = "_" + t + "r_" + n.toString(32) + "_";
					return e.memoizedState = t;
				},
				useHostTransitionStatus: Hn,
				useFormState: vn,
				useActionState: vn,
				useOptimistic: function(e) {
					var t = Kt();
					t.memoizedState = t.baseState = e;
					var n = {
						pending: null,
						lanes: 0,
						dispatch: null,
						lastRenderedReducer: null,
						lastRenderedState: null
					};
					return t.queue = n, t = Yn.bind(null, K, !0, n), n.dispatch = t, [e, t];
				},
				useMemoCache: Zt,
				useCacheRefresh: function() {
					return Kt().memoizedState = Gn.bind(null, K);
				},
				useEffectEvent: function(e) {
					var t = Kt(), n = { impl: e };
					return t.memoizedState = n, function() {
						if (Z & 2) throw Error(r(440));
						return n.impl.apply(void 0, arguments);
					};
				}
			}, _d = {
				readContext: Me,
				use: Xt,
				useCallback: In,
				useContext: Me,
				useEffect: On,
				useImperativeHandle: Pn,
				useInsertionEffect: jn,
				useLayoutEffect: Mn,
				useMemo: Ln,
				useReducer: $t,
				useRef: wn,
				useState: function() {
					return $t(Qt);
				},
				useDebugValue: Fn,
				useDeferredValue: function(e, t) {
					return zn(qt(), q.memoizedState, e, t);
				},
				useTransition: function() {
					var e = $t(Qt)[0], t = qt().memoizedState;
					return [typeof e == "boolean" ? e : Yt(e), t];
				},
				useSyncExternalStore: nn,
				useId: Un,
				useHostTransitionStatus: Hn,
				useFormState: yn,
				useActionState: yn,
				useOptimistic: function(e, t) {
					return un(qt(), q, e, t);
				},
				useMemoCache: Zt,
				useCacheRefresh: Wn,
				useEffectEvent: An
			}, vd = {
				readContext: Me,
				use: Xt,
				useCallback: In,
				useContext: Me,
				useEffect: On,
				useImperativeHandle: Pn,
				useInsertionEffect: jn,
				useLayoutEffect: Mn,
				useMemo: Ln,
				useReducer: tn,
				useRef: wn,
				useState: function() {
					return tn(Qt);
				},
				useDebugValue: Fn,
				useDeferredValue: function(e, t) {
					var n = qt();
					return q === null ? Rn(n, e, t) : zn(n, q.memoizedState, e, t);
				},
				useTransition: function() {
					var e = tn(Qt)[0], t = qt().memoizedState;
					return [typeof e == "boolean" ? e : Yt(e), t];
				},
				useSyncExternalStore: nn,
				useId: Un,
				useHostTransitionStatus: Hn,
				useFormState: Sn,
				useActionState: Sn,
				useOptimistic: function(e, t) {
					var n = qt();
					return q === null ? (n.baseState = e, [e, n.queue.dispatch]) : un(n, q, e, t);
				},
				useMemoCache: Zt,
				useCacheRefresh: Wn,
				useEffectEvent: An
			}, yd = {
				enqueueSetState: function(e, t, n) {
					e = e._reactInternals;
					var r = Sa(), i = yt(r);
					i.payload = t, n != null && (i.callback = n), t = bt(e, i, r), t !== null && (Ta(t, e, r), xt(t, e, r));
				},
				enqueueReplaceState: function(e, t, n) {
					e = e._reactInternals;
					var r = Sa(), i = yt(r);
					i.tag = 1, i.payload = t, n != null && (i.callback = n), t = bt(e, i, r), t !== null && (Ta(t, e, r), xt(t, e, r));
				},
				enqueueForceUpdate: function(e, t) {
					e = e._reactInternals;
					var n = Sa(), r = yt(n);
					r.tag = 2, t != null && (r.callback = t), t = bt(e, r, n), t !== null && (Ta(t, e, n), xt(t, e, n));
				}
			}, bd = Error(r(461)), xd = !1, Sd = {
				dehydrated: null,
				treeContext: null,
				retryLane: 0,
				hydrationErrors: null
			}, Cd = !1, J = !1, wd = null, Td = null, Ed = 0, Dd = !1, Y = !1, Od = !1, kd = !1, Ad = typeof WeakSet == "function" ? WeakSet : Set, jd = null, Md = !1, Nd = !1, Pd = !1, Fd = !1, X = null, Id = !1, Ld = null, Rd = 8192, zd = {
				getCacheForType: function(e) {
					var t = Me(Ou), n = t.data.get(e);
					return n === void 0 && (n = e(), t.data.set(e, n)), n;
				},
				cacheSignal: function() {
					return Me(Ou).controller.signal;
				}
			}, Bd = 0, Vd = 1, Hd = 2, Ud = 3, Wd = 4;
			if (typeof Symbol == "function" && Symbol.for) {
				var Gd = Symbol.for;
				Bd = Gd("selector.component"), Vd = Gd("selector.has_pseudo_class"), Hd = Gd("selector.role"), Ud = Gd("selector.test_id"), Wd = Gd("selector.text");
			}
			var Kd = typeof WeakMap == "function" ? WeakMap : Map, Z = 0, qd = null, Q = null, $ = 0, Jd = 0, Yd = null, Xd = !1, Zd = !1, Qd = !1, $d = 0, ef = 0, tf = 0, nf = 0, rf = 0, af = 0, of = 0, sf = null, cf = null, lf = !1, uf = 0, df = 0, ff = 1 / 0, pf = null, mf = null, hf = 0, gf = null, _f = null, vf = 0, yf = 0, bf = null, xf = null, Sf = null, Cf = null, wf = null, Tf = 0, Ef = null;
			return L.attemptContinuousHydration = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = mt(e, 67108864);
					t !== null && Ta(t, e, 67108864), To(e, 67108864);
				}
			}, L.attemptHydrationAtCurrentPriority = function(e) {
				if (e.tag === 13 || e.tag === 31) {
					var t = Sa();
					t = re(t);
					var n = mt(e, t);
					n !== null && Ta(n, e, t), To(e, t);
				}
			}, L.attemptSynchronousHydration = function(e) {
				switch (e.tag) {
					case 3:
						if (e = e.stateNode, e.current.memoizedState.isDehydrated) {
							var t = h(e.pendingLanes);
							if (t !== 0) {
								for (e.pendingLanes |= 2, e.entangledLanes |= 2; t;) {
									var n = 1 << 31 - Fl(t);
									e.entanglements[1] |= n, t &= ~n;
								}
								Be(e), !(Z & 6) && (ff = B() + 500, Ve(0, !1));
							}
						}
						break;
					case 31:
					case 13: t = mt(e, 2), t !== null && Ta(t, e, 2), Aa(), To(e, 2);
				}
			}, L.batchedUpdates = function(e, t) {
				return e(t);
			}, L.createComponentSelector = function(e) {
				return {
					$$typeof: Bd,
					value: e
				};
			}, L.createContainer = function(e, t, n, r, i, a, o, s, c, l) {
				return bo(e, t, !1, null, n, r, a, null, o, s, c, l);
			}, L.createHasPseudoClassSelector = function(e) {
				return {
					$$typeof: Vd,
					value: e
				};
			}, L.createHydrationContainer = function(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
				return e = bo(n, r, !0, e, i, a, s, p, c, l, u, d), e.context = xo(null), n = e.current, r = Sa(), r = re(r), i = yt(r), i.callback = t ?? null, bt(n, i, r), t = r, e.current.lanes = t, S(e, t), Be(e), e;
			}, L.createPortal = function(e, t, n) {
				var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
				return {
					$$typeof: jo,
					key: r == null ? null : r === Jo ? Jo : "" + r,
					children: e,
					containerInfo: t,
					implementation: n
				};
			}, L.createRoleSelector = function(e) {
				return {
					$$typeof: Hd,
					value: e
				};
			}, L.createTestNameSelector = function(e) {
				return {
					$$typeof: Ud,
					value: e
				};
			}, L.createTextSelector = function(e) {
				return {
					$$typeof: Wd,
					value: e
				};
			}, L.defaultOnCaughtError = function(e) {
				console.error(e);
			}, L.defaultOnRecoverableError = function(e) {
				Ql(e);
			}, L.defaultOnUncaughtError = function(e) {
				Ql(e);
			}, L.deferredUpdates = function(e) {
				var t = R.T, n = bs();
				try {
					return ys(32), R.T = null, e();
				} finally {
					ys(n), R.T = t;
				}
			}, L.discreteUpdates = function(e, t, n, r, i) {
				var a = R.T, o = bs();
				try {
					return ys(2), R.T = null, e(t, n, r, i);
				} finally {
					ys(o), R.T = a, Z === 0 && (ff = B() + 500);
				}
			}, L.findAllNodes = xa, L.findBoundingRects = function(e, t) {
				if (!Ls) throw Error(r(363));
				t = xa(e, t), e = [];
				for (var n = 0; n < t.length; n++) e.push(zs(t[n]));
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
			}, L.findHostInstance = So, L.findHostInstanceWithNoPortals = function(e) {
				return e = o(e), e = e === null ? null : c(e), e === null ? null : es(e.stateNode);
			}, L.findHostInstanceWithWarning = function(e) {
				return So(e);
			}, L.flushPassiveEffects = to, L.flushSyncFromReconciler = function(e) {
				var t = Z;
				Z |= 1;
				var n = R.T, r = bs();
				try {
					if (ys(2), R.T = null, e) return e();
				} finally {
					ys(r), R.T = n, Z = t, !(Z & 6) && Ve(0, !1);
				}
			}, L.flushSyncWork = Aa, L.focusWithin = function(e, t) {
				if (!Ls) throw Error(r(363));
				for (e = _a(e), t = ba(e, t), t = Array.from(t), e = 0; e < t.length;) {
					var n = t[e++], i = n.tag;
					if (!Vs(n)) {
						if ((i === 5 || i === 26 || i === 27) && Us(n.stateNode)) return !0;
						for (n = n.child; n !== null;) t.push(n), n = n.sibling;
					}
				}
				return !1;
			}, L.getFindAllNodesFailureDescription = function(e, t) {
				if (!Ls) throw Error(r(363));
				var n = 0, i = [];
				e = [_a(e), 0];
				for (var a = 0; a < e.length;) {
					var o = e[a++], s = o.tag, c = e[a++], l = t[c];
					if ((s !== 5 && s !== 26 && s !== 27 || !Vs(o)) && (va(o, l) && (i.push(ya(l)), c++, c > n && (n = c)), c < t.length)) for (o = o.child; o !== null;) e.push(o, c), o = o.sibling;
				}
				if (n < t.length) {
					for (e = []; n < t.length; n++) e.push(ya(t[n]));
					return "findAllNodes was able to match part of the selector:\n  " + (i.join(" > ") + "\n\nNo matching component was found for:\n  ") + e.join(" > ");
				}
				return null;
			}, L.getPublicRootInstance = function(e) {
				if (e = e.current, !e.child) return null;
				switch (e.child.tag) {
					case 27:
					case 5: return es(e.child.stateNode);
					default: return e.child.stateNode;
				}
			}, L.injectIntoDevTools = function() {
				var e = {
					bundleType: 0,
					version: Zo,
					rendererPackageName: Qo,
					currentDispatcherRef: R,
					reconcilerVersion: "19.3.0"
				};
				if ($o !== null && (e.rendererConfig = $o), typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u") e = !1;
				else {
					var t = __REACT_DEVTOOLS_GLOBAL_HOOK__;
					if (t.isDisabled || !t.supportsFiber) e = !0;
					else {
						try {
							Yl = t.inject(e), Xl = t;
						} catch {}
						e = !!t.checkDCE;
					}
				}
				return e;
			}, L.isAlreadyRendering = function() {
				return !!(Z & 6);
			}, L.observeVisibleRects = function(e, t, n, i) {
				if (!Ls) throw Error(r(363));
				e = xa(e, t);
				var a = Ws(e, n, i).disconnect;
				return { disconnect: function() {
					a();
				} };
			}, L.shouldError = function() {
				return null;
			}, L.shouldSuspend = function() {
				return !1;
			}, L.startHostTransition = function(e, t, i, a) {
				if (e.tag !== 5) throw Error(r(476));
				var o = Vn(e).queue;
				Bn(e, o, t, Ms, i === null ? n : function() {
					var t = Vn(e);
					return t.next === null && (t = e.alternate.memoizedState), Jn(e, t.next.queue, {}, Sa()), i(a);
				});
			}, L.updateContainer = function(e, t, n, r) {
				var i = t.current, a = Sa();
				return Co(i, a, e, t, n, r), a;
			}, L.updateContainerSync = function(e, t, n, r) {
				return Co(t.current, 2, e, t, n, r), 2;
			}, L;
		}, e.exports.default = e.exports, Object.defineProperty(e.exports, "__esModule", { value: !0 });
	}(ln)), ln.exports;
}
({ exports: {} }).exports;
var fn;
function pn() {
	return fn || (fn = 1, cn.exports = dn()), cn.exports;
}
var mn = sn(pn()), hn = {}, gn = 0, _n = (e) => `${e[0].toUpperCase()}${e.slice(1)}`;
function vn(e) {
	return e in hn;
}
function yn(e) {
	return hn[e];
}
function bn(e) {
	if (typeof e == "function") {
		let t = `${gn++}`;
		return hn[t] = e, t;
	}
	Object.assign(hn, e);
}
function xn(e) {
	let t = mn(e);
	return t.injectIntoDevTools(), t;
}
var Sn = 0, Cn = /^three(?=[A-Z])/;
function wn(e, t) {
	let n = _n(e), r = yn(n);
	if (e !== "primitive" && !r) throw Error(`R3F: ${n} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);
	if (e === "primitive" && !t.object) throw Error("R3F: Primitives without 'object' are invalid!");
	if (t.args !== void 0 && !Array.isArray(t.args)) throw Error("R3F: The args prop must be an array!");
}
function Tn(e, t, n) {
	var r;
	return e = vn(_n(e)) ? e : e.replace(Cn, ""), wn(e, t), e === "primitive" && (r = t.object) != null && r.__r3f && delete t.object.__r3f, _t(t.object, n, e, t);
}
function En(e) {
	if (!e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? xt(e.parent, e) : jt(e.object) && (e.previousVisible = e.object.visible, e.object.visible = !1), e.isHidden = !0, kt(e);
	}
}
function Dn(e) {
	if (e.isHidden) {
		var t;
		e.props.attach && (t = e.parent) != null && t.object ? bt(e.parent, e) : jt(e.object) && (e.object.visible = e.previousVisible ?? !0), e.previousVisible = void 0, e.isHidden = !1, kt(e);
	}
}
function On(e, t, n) {
	let r = t.root.getState();
	if (e.parent || e.object === r.scene) {
		if (!t.object) {
			let e = yn(_n(t.type));
			t.object = t.props.object ?? new e(...t.props.args ?? []), t.object.__r3f = t;
		}
		if (Ot(t.object, t.props), t.props.attach) bt(e, t);
		else if (jt(t.object) && jt(e.object)) {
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
		for (let e of t.children) On(t, e);
		kt(t);
	}
}
function kn(e, t) {
	if (t) {
		if (t.parent === e) {
			let n = e.children.indexOf(t);
			n !== -1 && e.children.splice(n, 1);
		}
		t.parent = e, e.children.push(t), On(e, t);
	}
}
function An(e, t, n) {
	if (!t || !n) return;
	if (t.parent === e) {
		let n = e.children.indexOf(t);
		n !== -1 && e.children.splice(n, 1);
	}
	t.parent = e;
	let r = e.children.indexOf(n);
	r === -1 ? e.children.push(t) : e.children.splice(r, 0, t), On(e, t, n);
}
function jn(e) {
	if (typeof e.dispose == "function") {
		let t = () => {
			try {
				e.dispose();
			} catch {}
		};
		typeof IS_REACT_ACT_ENVIRONMENT < "u" ? t() : (0, Ze.unstable_scheduleCallback)(Ze.unstable_IdlePriority, t);
	}
}
function Mn(e, t, n) {
	if (!t) return;
	let r = !!t.parent;
	t.parent = null;
	let i = e.children.indexOf(t);
	i !== -1 && e.children.splice(i, 1), t.props.attach ? xt(e, t) : jt(t.object) && jt(e.object) && (e.object.remove(t.object), Ft(ot(t), t.object));
	let a = t.props.dispose !== null && n !== !1;
	for (let e = t.children.length - 1; e >= 0; e--) {
		let n = t.children[e];
		Mn(t, n, a);
	}
	if (t.children.length = 0, delete t.object.__r3f, a && t.type !== "primitive" && t.object.type !== "Scene" && jn(t.object), n === void 0 && r) {
		var o;
		let e = (o = t.root) == null || o.getState == null ? void 0 : o.getState();
		e && e.internal.frames === 0 && e.invalidate();
	}
}
function Nn(e, t) {
	for (let n of [e, e.alternate]) if (n !== null) {
		if (typeof n.ref == "function") {
			n.refCleanup == null || n.refCleanup();
			let e = n.ref(t);
			typeof e == "function" && (n.refCleanup = e);
		} else n.ref && (n.ref.current = t);
	}
}
var Pn = [];
function Fn() {
	if (Pn.length !== 0) try {
		In();
	} finally {
		Pn.length = 0;
	}
}
function In() {
	for (let [e] of Pn) {
		let t = e.parent;
		if (t) {
			e.props.attach ? xt(t, e) : jt(e.object) && jt(t.object) && t.object.remove(e.object);
			for (let t of e.children) t.props.attach ? xt(e, t) : jt(t.object) && jt(e.object) && e.object.remove(t.object);
		}
		e.isHidden && Dn(e), e.object.__r3f && delete e.object.__r3f, e.type !== "primitive" && jn(e.object);
	}
	for (let [e, t, n] of Pn) {
		e.props = t;
		let r = e.parent;
		if (r) {
			let t = yn(_n(e.type)), i = e.object;
			e.object = e.props.object ?? new t(...e.props.args ?? []), e.object.__r3f = e, Nn(n, e.object), Pt(ot(e), i, e.object), Ot(e.object, e.props), e.props.attach ? bt(r, e) : jt(e.object) && jt(r.object) && r.object.add(e.object);
			for (let t of e.children) t.props.attach ? bt(e, t) : jt(t.object) && jt(e.object) && e.object.add(t.object);
			kt(e);
		}
	}
}
var Ln = () => {}, Rn = {}, zn = Sn;
function Bn(e) {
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
		case "selectstart": return $t;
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
		case "pointerleave": return Zt;
		case "message": switch ((0, Ze.unstable_getCurrentPriorityLevel)()) {
			case Ze.unstable_ImmediatePriority: return $t;
			case Ze.unstable_UserBlockingPriority: return Zt;
			case Ze.unstable_NormalPriority:
			case Ze.unstable_LowPriority: return Qt;
			case Ze.unstable_IdlePriority: return en;
			default: return Qt;
		}
		default: return Qt;
	}
}
function Vn(e) {
	typeof queueMicrotask == "function" ? queueMicrotask(e) : typeof Promise < "u" ? Promise.resolve().then(e).catch((e) => {
		setTimeout(() => {
			throw e;
		});
	}) : setTimeout(e);
}
var Hn = /* @__PURE__ */ xn({
	isPrimaryRenderer: !1,
	warnsIfNotActing: !1,
	supportsMutation: !0,
	supportsPersistence: !1,
	supportsHydration: !1,
	createInstance: Tn,
	removeChild: Mn,
	appendChild: kn,
	appendInitialChild: kn,
	insertBefore: An,
	appendChildToContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && kn(n, t);
	},
	removeChildFromContainer(e, t) {
		let n = e.getState().scene.__r3f;
		t && n && Mn(n, t);
	},
	insertInContainerBefore(e, t, n) {
		let r = e.getState().scene.__r3f;
		t && n && r && An(r, t, n);
	},
	getRootHostContext: () => Rn,
	getChildHostContext: () => Rn,
	commitUpdate(e, t, n, r, i) {
		var a;
		wn(t, r);
		let o = !1;
		if (e.type === "primitive" && n.object !== r.object ? o = !0 : r.args?.length === n.args?.length ? (a = r.args) != null && a.some((e, t) => e !== n.args?.[t]) && (o = !0) : o = !0, o) Pn.push([
			e,
			gt(r),
			i
		]);
		else {
			let t = Tt(e, r), n = e.props.attach;
			e.props = gt(r), n === void 0 ? delete e.props.attach : e.props.attach = n, Object.keys(t).length && Ot(e.object, t);
		}
	},
	finalizeInitialChildren: () => !1,
	commitMount() {},
	getPublicInstance: (e) => e?.object,
	prepareForCommit: () => null,
	preparePortalMount: (e) => _t(e.getState().scene, e, "", {}),
	resetAfterCommit: Fn,
	shouldSetTextContent: () => !1,
	clearContainer: () => !1,
	hideInstance: En,
	unhideInstance: Dn,
	createTextInstance: Ln,
	hideTextInstance: Ln,
	unhideTextInstance: Ln,
	supportsMicrotasks: !0,
	scheduleMicrotask: Vn,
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
	HostTransitionContext: /* @__PURE__ */ k.createContext(null),
	setCurrentUpdatePriority(e) {
		zn = e;
	},
	getCurrentUpdatePriority() {
		return zn;
	},
	resolveUpdatePriority() {
		if (zn !== Sn) return zn;
		let e = typeof window < "u" ? window.event?.type : void 0;
		return e === void 0 ? Qt : Bn(e);
	},
	resetFormInstance() {},
	rendererPackageName: "@react-three/fiber",
	rendererVersion: on.version,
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
}), Un = /* @__PURE__ */ new Map();
function Wn(e, t) {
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
function Gn(e) {
	let t = Un.get(e), n = t?.fiber, r = t?.store;
	t && console.warn("R3F.createRoot should only be called once!");
	let i = typeof reportError == "function" ? reportError : console.error, a = r || Kt(lr, ur), o = n || Hn.createContainer(a, Xt, null, !1, null, "", i, i, i, null), s = t || {
		fiber: o,
		store: a,
		state: { status: "open" },
		ready: M(void 0),
		configuration: {},
		ownsRenderer: !1
	};
	t || Un.set(e, s);
	let c = !1;
	return {
		get ready() {
			return s.ready;
		},
		configure(t = {}) {
			if (!Wn(s, { type: "use" })) return Rt(/* @__PURE__ */ Error("R3F: Cannot configure a root after disposal has started."));
			let n = s.ready, { promise: r, resolve: i, reject: o } = zt();
			s.ready = r;
			let c = (n) => {
				let r = a.getState();
				r.gl || (s.ownsRenderer = !Bt(t.gl), r.set({ gl: n })), rn(s, e, t), !s.unwatchDpr && (t.dpr === void 0 || Array.isArray(t.dpr)) && (s.unwatchDpr = an(s)), i(this);
			}, l = () => {
				try {
					let n = a.getState().gl ?? Vt(e, t.gl);
					Lt(n) ? Promise.resolve(n).then(c).catch(o) : c(n);
				} catch (e) {
					o(e);
				}
			};
			return n.status === "pending" ? n.then(l, o) : l(), r;
		},
		render(t) {
			if (!Wn(s, { type: "use" })) return a;
			if (!a.getState().gl && s.ready.status === "fulfilled" && this.configure(), s.ready.status === "rejected") throw s.ready.reason;
			let n = () => {
				if (s.state.status !== "open" || s.ready.status === "rejected") return;
				if (s.ready.status === "pending") {
					s.ready.then(n, i);
					return;
				}
				let r = s.configuration.previous?.onCreated, l = /*#__PURE__*/ (0, A.jsx)(Kn, {
					store: a,
					children: t,
					onCreated: r,
					rootElement: e
				});
				c ? Hn.updateContainer(l, o, null, ut) : (c = !0, Hn.updateContainerSync(l, o, null, ut), Hn.flushSyncWork());
			};
			return n(), a;
		},
		unmount() {
			Un.get(e) === s && Jn(e);
		}
	};
}
function Kn({ store: e, children: t, onCreated: n, rootElement: r }) {
	return Qe(() => {
		let t = e.getState();
		t.set((e) => ({ internal: {
			...e.internal,
			active: !0
		} })), n && n(t), e.getState().events.connected || t.events.connect == null || t.events.connect(r);
	}, []), /*#__PURE__*/ (0, A.jsx)(Gt.Provider, {
		value: e,
		children: t
	});
}
function qn(e) {
	try {
		return e();
	} catch (e) {
		console.warn("[R3F] Error while unmounting root; teardown may be incomplete:", e);
	}
}
function Jn(e, t) {
	let n = Un.get(e), r = Symbol("unmount");
	if (!n || !Wn(n, {
		type: "unmount",
		token: r
	})) return;
	let i = () => {
		var a;
		if (n.ready.status === "pending") {
			n.ready.then(i, i);
			return;
		}
		if (!Wn(n, {
			type: "dispose",
			token: r
		})) return;
		Un.delete(e);
		let o = n.store.getState();
		o.internal.active = !1, qn(() => n.unwatchDpr == null ? void 0 : n.unwatchDpr()), qn(() => o.events.disconnect == null ? void 0 : o.events.disconnect()), (a = o.gl) != null && a.xr && qn(() => o.xr.disconnect()), o.scene && qn(() => mt(o.scene));
		let s = qn(() => Ut(o.gl, n.ownsRenderer));
		Lt(s) ? s.then(() => t?.(e)) : t?.(e);
	};
	Hn.updateContainer(null, n.fiber, null, () => {
		n.state.status === "closing" && n.state.token === r && Hn.updateContainer(null, n.fiber, null, i);
	});
}
var Yn = /* @__PURE__ */ new Set(), Xn = /* @__PURE__ */ new Set(), Zn = /* @__PURE__ */ new Set();
function Qn(e, t) {
	if (e.size) for (let { callback: n } of e.values()) n(t);
}
function $n(e, t) {
	switch (e) {
		case "before": return Qn(Yn, t);
		case "after": return Qn(Xn, t);
		case "tail": return Qn(Zn, t);
	}
}
var er, tr;
function nr(e, t, n) {
	let r = t.clock.getDelta();
	t.frameloop === "never" && typeof e == "number" && (r = e - t.clock.elapsedTime, t.clock.oldTime = t.clock.elapsedTime, t.clock.elapsedTime = e), er = t.internal.subscribers;
	for (let e = 0; e < er.length; e++) tr = er[e], tr.ref.current(tr.store.getState(), r, n);
	return !t.internal.priority && t.gl.render && t.gl.render(t.scene, t.camera), t.internal.frames = Math.max(0, t.internal.frames - 1), t.frameloop === "always" ? 1 : t.internal.frames;
}
var rr = !1, ir = !1, ar, or, sr;
function cr(e) {
	or = requestAnimationFrame(cr), rr = !0, ar = 0, $n("before", e), ir = !0;
	for (let n of Un.values()) {
		var t;
		sr = n.store.getState(), sr.internal.active && (sr.frameloop === "always" || sr.internal.frames > 0) && !((t = sr.gl.xr) != null && t.isPresenting) && (ar += nr(e, sr));
	}
	if (ir = !1, $n("after", e), ar === 0) return $n("tail", e), rr = !1, cancelAnimationFrame(or);
}
function lr(e, t = 1) {
	var n;
	if (!e) return Un.forEach((e) => lr(e.store.getState(), t));
	(n = e.gl.xr) != null && n.isPresenting || !e.internal.active || e.frameloop === "never" || (t > 1 ? e.internal.frames = Math.min(60, e.internal.frames + t) : ir ? e.internal.frames = 2 : e.internal.frames = 1, rr || (rr = !0, requestAnimationFrame(cr)));
}
function ur(e, t = !0, n, r) {
	if (t && $n("before", e), n) nr(e, n, r);
	else for (let t of Un.values()) nr(e, t.store.getState());
	t && $n("after", e);
}
var dr = {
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
function fr(e) {
	let { handlePointer: t } = It(e);
	return {
		priority: 1,
		enabled: !0,
		compute(e, t, n) {
			t.pointer.set(e.offsetX / t.size.width * 2 - 1, -(e.offsetY / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
		},
		connected: void 0,
		handlers: Object.keys(dr).reduce((e, n) => ({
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
				let n = r.handlers[e], [i, a] = dr[e];
				t.addEventListener(i, n, { passive: a });
			}
		},
		disconnect: () => {
			let { set: t, events: n } = e.getState();
			if (n.connected) {
				if (n.handlers) for (let e in n.handlers) {
					let t = n.handlers[e], [r] = dr[e];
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
function pr(e, t) {
	let n;
	return (...r) => {
		window.clearTimeout(n), n = window.setTimeout(() => e(...r), t);
	};
}
function mr({ debounce: e, scroll: t, polyfill: n, offsetSize: r } = {
	debounce: 0,
	scroll: !1,
	offsetSize: !1
}) {
	let i = n || (typeof window > "u" ? class {} : window.ResizeObserver);
	if (!i) throw Error("This browser does not support ResizeObserver out of the box. See: https://github.com/react-spring/react-use-measure/#resize-observer-polyfills");
	let [a, o] = (0, k.useState)({
		left: 0,
		top: 0,
		width: 0,
		height: 0,
		bottom: 0,
		right: 0,
		x: 0,
		y: 0
	}), s = (0, k.useRef)({
		element: null,
		scrollContainers: null,
		resizeObserver: null,
		lastBounds: a,
		orientationHandler: null
	}), c = e ? typeof e == "number" ? e : e.scroll : null, l = e ? typeof e == "number" ? e : e.resize : null, u = (0, k.useRef)(!1);
	(0, k.useEffect)(() => (u.current = !0, () => void (u.current = !1)));
	let [d, f, p] = (0, k.useMemo)(() => {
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
			s.current.element instanceof HTMLElement && r && (f.height = s.current.element.offsetHeight, f.width = s.current.element.offsetWidth), Object.freeze(f), u.current && !yr(s.current.lastBounds, f) && o(s.current.lastBounds = f);
		};
		return [
			e,
			l ? pr(e, l) : e,
			c ? pr(e, c) : e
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
	return gr(p, !!t), hr(f), (0, k.useEffect)(() => {
		m(), h();
	}, [
		t,
		p,
		f
	]), (0, k.useEffect)(() => m, []), [
		(e) => {
			!e || e === s.current.element || (m(), s.current.element = e, s.current.scrollContainers = _r(e), h());
		},
		a,
		d
	];
}
function hr(e) {
	(0, k.useEffect)(() => {
		let t = e;
		return window.addEventListener("resize", t), () => void window.removeEventListener("resize", t);
	}, [e]);
}
function gr(e, t) {
	(0, k.useEffect)(() => {
		if (t) {
			let t = e;
			return window.addEventListener("scroll", t, {
				capture: !0,
				passive: !0
			}), () => void window.removeEventListener("scroll", t, !0);
		}
	}, [e, t]);
}
function _r(e) {
	let t = [];
	if (!e || e === document.body) return t;
	let { overflow: n, overflowX: r, overflowY: i } = window.getComputedStyle(e);
	return [
		n,
		r,
		i
	].some((e) => e === "auto" || e === "scroll") && t.push(e), [...t, ..._r(e.parentElement)];
}
var vr = [
	"x",
	"y",
	"top",
	"bottom",
	"left",
	"right",
	"width",
	"height"
], yr = (e, t) => vr.every((n) => e[n] === t[n]);
// node_modules/@react-three/fiber/dist/react-three-fiber.esm.js
function br({ ref: t, children: n, fallback: r, resize: i, style: a, gl: o, events: s = fr, eventSource: c, eventPrefix: l, shadows: u, linear: d, flat: f, legacy: p, orthographic: m, frameloop: h, dpr: g, performance: _, raycaster: v, camera: y, scene: b, onPointerMissed: x, onCreated: S, ...ee }) {
	k.useMemo(() => bn(e), []);
	let C = rt(), [te, ne] = mr({
		scroll: !0,
		debounce: {
			scroll: 50,
			resize: 0
		},
		...i
	}), re = k.useRef(null), ie = k.useRef(null);
	k.useImperativeHandle(t, () => re.current);
	let ae = $e(x), w = k.useCallback((e) => ae.current == null ? void 0 : ae.current(e), [ae]), [oe, se] = k.useState(!1), [T, E] = k.useState(!1);
	if (oe) throw oe;
	if (T) throw T;
	let ce = k.useRef(null), [le, ue] = tt(), de = k.useRef(null), D = () => c ? ct(c) ? c.current : c : ie.current;
	return k.useInsertionEffect(() => () => {
		let e = ce.current;
		ce.current = null, e?.unmount();
	}, []), Qe(() => {
		let e = re.current;
		ne.width > 0 && ne.height > 0 && e && (ce.current ||= Gn(e), ce.current.configure({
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
			size: ne,
			onPointerMissed: w,
			onCreated: (e) => {
				de.current = e, e.events.connect == null || e.events.connect(D() ?? ie.current), l && e.setEvents({ compute: (e, t) => {
					let n = e[l + "X"], r = e[l + "Y"];
					t.pointer.set(n / t.size.width * 2 - 1, -(r / t.size.height) * 2 + 1), t.raycaster.setFromCamera(t.pointer, t.camera);
				} }), S?.(e);
			}
		}).catch(E), ce.current.ready.status === "fulfilled" ? ce.current.render(/*#__PURE__*/ (0, A.jsx)(C, { children: /*#__PURE__*/ (0, A.jsx)(at, {
			set: E,
			children: /*#__PURE__*/ (0, A.jsx)(k.Suspense, {
				fallback: /*#__PURE__*/ (0, A.jsx)(it, { set: se }),
				children: n ?? null
			})
		}) })) : ce.current.ready.status === "pending" && ue(ce.current.ready));
	}), k.useEffect(() => {
		let e = de.current?.get(), t = D();
		e && t && e.events.connected !== t && (e.events.connect == null || e.events.connect(t));
	}), k.useEffect(() => {
		let e = re.current;
		return () => {
			var t;
			e.isConnected || (t = ce.current) == null || t.unmount();
		};
	}, []), /*#__PURE__*/ (0, A.jsxs)("div", {
		ref: ie,
		style: {
			position: "relative",
			width: "100%",
			height: "100%",
			overflow: "hidden",
			pointerEvents: c ? "none" : "auto",
			...a
		},
		...ee,
		children: [/*#__PURE__*/ (0, A.jsx)("div", {
			ref: te,
			style: {
				width: "100%",
				height: "100%"
			},
			children: /*#__PURE__*/ (0, A.jsx)("canvas", {
				ref: re,
				style: { display: "block" },
				children: r
			})
		}), le]
	});
}
function xr(e) {
	return /*#__PURE__*/ (0, A.jsx)(He, { children: /*#__PURE__*/ (0, A.jsx)(br, { ...e }) });
}
// node_modules/three/examples/jsm/math/Capsule.js
var Sr = class {
	constructor(e = new w(0, 0, 0), t = new w(0, 1, 0), n = 1) {
		this.start = e, this.end = t, this.radius = n;
	}
	clone() {
		return new this.constructor().copy(this);
	}
	set(e, t, n) {
		return this.start.copy(e), this.end.copy(t), this.radius = n, this;
	}
	copy(e) {
		return this.start.copy(e.start), this.end.copy(e.end), this.radius = e.radius, this;
	}
	getCenter(e) {
		return e.copy(this.end).add(this.start).multiplyScalar(.5);
	}
	translate(e) {
		return this.start.add(e), this.end.add(e), this;
	}
	intersectsBox(e) {
		return Cr(this.start.x, this.start.y, this.end.x, this.end.y, e.min.x, e.max.x, e.min.y, e.max.y, this.radius) && Cr(this.start.x, this.start.z, this.end.x, this.end.z, e.min.x, e.max.x, e.min.z, e.max.z, this.radius) && Cr(this.start.y, this.start.z, this.end.y, this.end.z, e.min.y, e.max.y, e.min.z, e.max.z, this.radius);
	}
};
function Cr(e, t, n, r, i, a, o, s, c) {
	return (i - e < c || i - n < c) && (e - a < c || n - a < c) && (o - t < c || o - r < c) && (t - s < c || r - s < c);
}
// node_modules/three/examples/jsm/math/Octree.js
var wr = new w(), Tr = new w(), Er = new w(), Dr = new w(), N = new b(), Or = new f(), kr = new f(), Ar = new n(), jr = new ie(), Mr = new Sr(), Nr = new w(), Pr = new w(), Fr = new w(), Ir = new w(), Lr = 1e-10;
function Rr(e, t, n = null, r = null) {
	let i = Pr.copy(e.end).sub(e.start), a = Fr.copy(t.end).sub(t.start), o = Ir.copy(t.start).sub(e.start), s = i.dot(a), c = i.dot(i), l = a.dot(a), u = a.dot(o), d = i.dot(o), f, p, m = c * l - s * s;
	if (Math.abs(m) < Lr) {
		let e = -u / l, t = (s - u) / l;
		f = Math.abs(e - .5) < Math.abs(t - .5) ? 0 : 1;
	} else f = (d * l - u * s) / m;
	f = Math.max(0, Math.min(1, f)), p = (f * s - u) / l, (p < 0 || p > 1) && (p = Math.max(0, Math.min(1, p)), c > Lr && (f = Math.max(0, Math.min(1, (p * s + d) / c)))), n && n.copy(i).multiplyScalar(f).add(e.start), r && r.copy(a).multiplyScalar(p).add(t.start);
}
var zr = class e {
	constructor(e) {
		this.box = e, this.bounds = new n(), this.layers = new u(), this.trianglesPerLeaf = 8, this.maxLevel = 16, this.subTrees = [], this.triangles = [];
	}
	addTriangle(e) {
		return this.bounds.min.x = Math.min(this.bounds.min.x, e.a.x, e.b.x, e.c.x), this.bounds.min.y = Math.min(this.bounds.min.y, e.a.y, e.b.y, e.c.y), this.bounds.min.z = Math.min(this.bounds.min.z, e.a.z, e.b.z, e.c.z), this.bounds.max.x = Math.max(this.bounds.max.x, e.a.x, e.b.x, e.c.x), this.bounds.max.y = Math.max(this.bounds.max.y, e.a.y, e.b.y, e.c.y), this.bounds.max.z = Math.max(this.bounds.max.z, e.a.z, e.b.z, e.c.z), this.triangles.push(e), this;
	}
	calcBox() {
		return this.box = this.bounds.clone(), this.box.min.x -= .01, this.box.min.y -= .01, this.box.min.z -= .01, this;
	}
	split(t) {
		if (!this.box) return;
		let r = [], i = Tr.copy(this.box.max).sub(this.box.min).multiplyScalar(.5);
		for (let t = 0; t < 2; t++) for (let a = 0; a < 2; a++) for (let o = 0; o < 2; o++) {
			let s = new n(), c = wr.set(t, a, o);
			s.min.copy(this.box.min).add(c.multiply(i)), s.max.copy(s.min).add(i);
			let l = new e(s);
			l.trianglesPerLeaf = this.trianglesPerLeaf, l.maxLevel = this.maxLevel, r.push(l);
		}
		let a;
		for (; a = this.triangles.pop();) for (let e = 0; e < r.length; e++) r[e].box.intersectsTriangle(a) && r[e].triangles.push(a);
		for (let e = 0; e < r.length; e++) {
			let n = r[e].triangles.length;
			n > this.trianglesPerLeaf && t < this.maxLevel && r[e].split(t + 1), n !== 0 && this.subTrees.push(r[e]);
		}
		return this;
	}
	build() {
		return this.calcBox(), this.split(0), this;
	}
	getRayTriangles(e, t) {
		for (let n = 0; n < this.subTrees.length; n++) {
			let r = this.subTrees[n];
			if (e.intersectsBox(r.box)) {
				if (r.triangles.length > 0) for (let e = 0; e < r.triangles.length; e++) t.indexOf(r.triangles[e]) === -1 && t.push(r.triangles[e]);
				else r.getRayTriangles(e, t);
			}
		}
	}
	triangleCapsuleIntersect(e, t) {
		t.getPlane(N);
		let n = N.distanceToPoint(e.start) - e.radius, r = N.distanceToPoint(e.end) - e.radius;
		if (n > 0 && r > 0 || n < -e.radius && r < -e.radius) return !1;
		let i = Math.abs(n / (Math.abs(n) + Math.abs(r))), a = wr.copy(e.start).lerp(e.end, i);
		if (t.containsPoint(a)) return {
			normal: N.normal.clone(),
			point: a.clone(),
			depth: Math.abs(Math.min(n, r))
		};
		let o = e.radius * e.radius, s = Or.set(e.start, e.end), c = [
			[t.a, t.b],
			[t.b, t.c],
			[t.c, t.a]
		];
		for (let t = 0; t < c.length; t++) if (Rr(s, kr.set(c[t][0], c[t][1]), Er, Dr), Er.distanceToSquared(Dr) < o) return {
			normal: Er.clone().sub(Dr).normalize(),
			point: Dr.clone(),
			depth: e.radius - Er.distanceTo(Dr)
		};
		return !1;
	}
	triangleBoxIntersect(e, t) {
		if (Math.max(t.a.x, t.b.x, t.c.x) < e.min.x || Math.min(t.a.x, t.b.x, t.c.x) > e.max.x || Math.max(t.a.y, t.b.y, t.c.y) < e.min.y || Math.min(t.a.y, t.b.y, t.c.y) > e.max.y || Math.max(t.a.z, t.b.z, t.c.z) < e.min.z || Math.min(t.a.z, t.b.z, t.c.z) > e.max.z || !e.intersectsTriangle(t)) return !1;
		t.getPlane(N), wr.x = N.normal.x > 0 ? e.min.x : e.max.x, wr.y = N.normal.y > 0 ? e.min.y : e.max.y, wr.z = N.normal.z > 0 ? e.min.z : e.max.z;
		let n = N.distanceToPoint(wr), r = {
			depth: -n,
			normal: N.normal.clone(),
			point: wr.clone()
		};
		return r.point.addScaledVector(r.normal, -n), r;
	}
	triangleSphereIntersect(e, t) {
		if (t.getPlane(N), !e.intersectsPlane(N)) return !1;
		let n = e.radius * e.radius, r = N.projectPoint(e.center, wr);
		if (t.containsPoint(e.center)) return {
			normal: N.normal.clone(),
			point: r.clone(),
			depth: Math.abs(N.distanceToSphere(e))
		};
		let i = [
			[t.a, t.b],
			[t.b, t.c],
			[t.c, t.a]
		];
		for (let t = 0; t < i.length; t++) {
			Or.set(i[t][0], i[t][1]), Or.closestPointToPoint(r, !0, Tr);
			let a = Tr.distanceToSquared(e.center);
			if (a < n) return {
				normal: e.center.clone().sub(Tr).normalize(),
				point: Tr.clone(),
				depth: e.radius - Math.sqrt(a)
			};
		}
		return !1;
	}
	getSphereTriangles(e, t) {
		for (let n = 0; n < this.subTrees.length; n++) {
			let r = this.subTrees[n];
			if (e.intersectsBox(r.box)) {
				if (r.triangles.length > 0) for (let e = 0; e < r.triangles.length; e++) t.indexOf(r.triangles[e]) === -1 && t.push(r.triangles[e]);
				else r.getSphereTriangles(e, t);
			}
		}
	}
	getBoxTriangles(e, t) {
		for (let n = 0; n < this.subTrees.length; n++) {
			let r = this.subTrees[n];
			if (e.intersectsBox(r.box)) {
				if (r.triangles.length > 0) for (let e = 0; e < r.triangles.length; e++) t.indexOf(r.triangles[e]) === -1 && t.push(r.triangles[e]);
				else r.getBoxTriangles(e, t);
			}
		}
	}
	getCapsuleTriangles(e, t) {
		for (let n = 0; n < this.subTrees.length; n++) {
			let r = this.subTrees[n];
			if (e.intersectsBox(r.box)) {
				if (r.triangles.length > 0) for (let e = 0; e < r.triangles.length; e++) t.indexOf(r.triangles[e]) === -1 && t.push(r.triangles[e]);
				else r.getCapsuleTriangles(e, t);
			}
		}
	}
	boxIntersect(e) {
		Ar.copy(e);
		let t = [], n, r = !1;
		this.getBoxTriangles(e, t);
		for (let e = 0; e < t.length; e++) (n = this.triangleBoxIntersect(Ar, t[e])) && (r = !0, Ar.translate(n.normal.multiplyScalar(n.depth)));
		if (r) {
			let t = Ar.getCenter(Nr).sub(e.getCenter(wr)), n = t.length();
			return {
				normal: t.normalize(),
				depth: n
			};
		}
		return !1;
	}
	sphereIntersect(e) {
		jr.copy(e);
		let t = [], n, r = !1;
		this.getSphereTriangles(e, t);
		for (let e = 0; e < t.length; e++) (n = this.triangleSphereIntersect(jr, t[e])) && (r = !0, jr.center.add(n.normal.multiplyScalar(n.depth)));
		if (r) {
			let t = jr.center.clone().sub(e.center), n = t.length();
			return {
				normal: t.normalize(),
				depth: n
			};
		}
		return !1;
	}
	capsuleIntersect(e) {
		Mr.copy(e);
		let t = [], n, r = !1;
		this.getCapsuleTriangles(Mr, t);
		for (let e = 0; e < t.length; e++) (n = this.triangleCapsuleIntersect(Mr, t[e])) && (r = !0, Mr.translate(n.normal.multiplyScalar(n.depth)));
		if (r) {
			let t = Mr.getCenter(Nr).sub(e.getCenter(wr)), n = t.length();
			return {
				normal: t.normalize(),
				depth: n
			};
		}
		return !1;
	}
	rayIntersect(e) {
		let t = [], n, r, i = 1e100;
		this.getRayTriangles(e, t);
		for (let a = 0; a < t.length; a++) {
			let o = e.intersectTriangle(t[a].a, t[a].b, t[a].c, !0, wr);
			if (o) {
				let s = o.sub(e.origin).length();
				i > s && (r = o.clone().add(e.origin), i = s, n = t[a]);
			}
		}
		return i < 1e100 && {
			distance: i,
			triangle: n,
			position: r
		};
	}
	fromGraphNode(e) {
		return e.updateWorldMatrix(!0, !0), e.traverse((e) => {
			if (e.isMesh === !0 && this.layers.test(e.layers)) {
				let t, n = !1;
				e.geometry.index === null ? t = e.geometry : (n = !0, t = e.geometry.toNonIndexed());
				let r = t.getAttribute("position");
				for (let t = 0; t < r.count; t += 3) {
					let n = new w().fromBufferAttribute(r, t), i = new w().fromBufferAttribute(r, t + 1), a = new w().fromBufferAttribute(r, t + 2);
					n.applyMatrix4(e.matrixWorld), i.applyMatrix4(e.matrixWorld), a.applyMatrix4(e.matrixWorld), this.addTriangle(new ae(n, i, a));
				}
				n && t.dispose();
			}
		}), this.build(), this;
	}
	clear() {
		return this.box = null, this.bounds.makeEmpty(), this.subTrees.length = 0, this.triangles.length = 0, this;
	}
}, Br = 3.6, Vr = new w(-3.1 * Br, 0, 6.15 * Br), Hr = new URL("../assets/environments/abandoned-city-street.glb", document.baseURI);
function Ur() {
	let e = new l(), t = new se(), r, i, a, o = new te(new w(), new w(0, -1, 0)), s = new te(), c = new Sr(new w(), new w(), .24), u = new n(), d = new w(), f = new w(), p = [], m = new ae(), h = new w(0, 1, 0);
	function g(t) {
		let n = new zr(), r = new zr();
		for (let e of [n, r]) e.maxLevel = 5, e.trianglesPerLeaf = 24;
		if (t.scale.multiplyScalar(Br), t.updateMatrixWorld(!0), t.traverse((e) => {
			if (!e.isMesh) return;
			let t = e.material.name === "Material.007";
			e.receiveShadow = !0, e.castShadow = !t, e.material.transparent && (e.material.alphaTest = .25);
			let i = t ? n : r, { index: a, attributes: { position: o } } = e.geometry, s = a ? a.count : o.count;
			for (let n = 0; n < s; n += 3) {
				let r = [
					n,
					n + 1,
					n + 2
				].map((t) => new w().fromBufferAttribute(o, a ? a.getX(t) : t).applyMatrix4(e.matrixWorld)), s = new ae(...r);
				s.getArea() < 1e-8 || (t && s.getNormal(d).y < 0 ? i.addTriangle(new ae(s.c, s.b, s.a)) : i.addTriangle(s));
			}
		}), !n.triangles.length) throw Error("街区缺少可行走路面");
		n.build(), r.build(), i = n, a = r, e.add(t);
	}
	function _() {
		return r ??= t.loadAsync(Hr.href).then(({ scene: e }) => g(e)).catch((e) => {
			throw r = null, e;
		}), r;
	}
	function v(e, t) {
		if (!i) return null;
		o.origin.set(e, i.bounds.max.y + 1, t);
		let n = i.rayIntersect(o);
		return n ? n.position.y : null;
	}
	function y(e, t, n) {
		let r = v(e, t);
		if (r === null || Math.abs(r - n) > .34) return !1;
		c.start.set(e, r + .32, t), c.end.set(e, r + 1.53, t), p.length = 0, a.getCapsuleTriangles(c, p);
		for (let e of p) if (a.triangleCapsuleIntersect(c, e) || a.triangleCapsuleIntersect(c, m.set(e.c, e.b, e.a))) return !1;
		return !0;
	}
	function b(e, t, n) {
		if (!a) return 1;
		s.direction.subVectors(t, e);
		let r = s.direction.length();
		if (r < 1e-4) return 1;
		s.direction.divideScalar(r), u.makeEmpty().expandByPoint(e).expandByPoint(t).expandByScalar(n), p.length = 0, a.getBoxTriangles(u, p), i.getBoxTriangles(u, p), f.crossVectors(s.direction, h).normalize();
		let o = r;
		for (let t of [
			0,
			-n,
			n
		]) {
			s.origin.copy(e).addScaledVector(f, t);
			for (let e of p) s.intersectTriangle(e.a, e.b, e.c, !1, d) && (o = Math.min(o, s.origin.distanceTo(d)));
		}
		return Math.max(0, o === r ? 1 : (o - n) / r);
	}
	return {
		object: e,
		load: _,
		heightAt: v,
		canStand: y,
		clearance: b
	};
}
// src/environment/surfaces.js
function Wr(e) {
	let t = e >>> 0;
	return () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0, t / 4294967296);
}
// src/gaits.js
var Gr = {
	walk_forward_take3: {
		first: 26,
		last: 137,
		pace: 1.16
	},
	jog_forward_take2: {
		first: 46,
		last: 123,
		pace: 2.47
	},
	rifle_aim_walk_take1: {
		first: 38,
		last: 123,
		pace: 1.32
	}
};
function Kr(e, { first: n, last: r }) {
	let i = r - n, a = e.tracks.map((e) => {
		let t = e.getValueSize(), r = e.createInterpolant(), a = new Float32Array((i + 1) * t), o = new Float32Array(i + 1), s = r.evaluate(n / 30).slice();
		for (let c = 0; c <= i; c++) {
			o[c] = c / 30;
			let l = r.evaluate((n + c) / 30);
			if (a.set(l, c * t), c <= i - 5) continue;
			let u = m.smoothstep(c, i - 5, i);
			if (e.ValueTypeName === "quaternion") C.slerpFlat(a, c * t, l, 0, s, 0, u);
			else for (let e = 0; e < t; e++) a[c * t + e] = m.lerp(l[e], s[e], u);
		}
		return new e.constructor(e.name, o, a);
	});
	return new t(e.name, i / 30, a);
}
// src/crew.js
var qr = {
	inh3nu: "inh3nu-material-preview.glb",
	eno3d: "eno3d-assembled.glb"
}, Jr = (e) => new URL("../assets/" + e, document.baseURI).href;
function Yr() {
	let e = new l(), t = new se(), n = /* @__PURE__ */ new Map(), r = document.createElement("canvas");
	r.width = r.height = 96;
	let a = r.getContext("2d"), o = a.createRadialGradient(48, 48, 1, 48, 48, 47);
	o.addColorStop(0, "rgba(24,28,28,.55)"), o.addColorStop(.48, "rgba(24,28,28,.29)"), o.addColorStop(1, "rgba(24,28,28,0)"), a.fillStyle = o, a.fillRect(0, 0, 96, 96);
	let s = new g(new x(1.18, .83), new _({
		map: new i(r),
		transparent: !0,
		depthWrite: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -2
	}));
	s.rotation.x = -Math.PI / 2, s.position.y = .038, e.add(s);
	let c, u, d, f, p, h, v, y = 0, b = !1, S = !1, ee = new C(), te = new C(), ne = new C(), re = new C(), ie = new w(), ae = new w(), oe = new w(), le = new C();
	function ue(e) {
		return n.has(e) || (c ??= Promise.all(["quaternius-ual.glb", ...Object.keys(Gr).map((e) => "motionsmith/MotionSmith_" + e + ".glb")].map((e) => t.loadAsync(Jr(e)))).catch((e) => {
			throw c = null, e;
		}), n.set(e, Promise.all([t.loadAsync(Jr(qr[e])), c]).then(([t, [n, ...r]]) => {
			let i = T(t, n, r, e);
			i.object.traverse((e) => {
				e.isMesh && (e.receiveShadow = !0);
			});
			for (let e of i.preview.modes) {
				let t = Gr[e.clip.name];
				t && (e.clip = Kr(e.clip, t), e.duration = e.clip.duration, e.end = "loop");
			}
			return {
				rig: i,
				key: e
			};
		}).catch((t) => {
			throw n.delete(e), t;
		}))), n.get(e);
	}
	function de() {
		b &&= (p.quaternion.copy(ee), h.quaternion.copy(te), !1);
	}
	function D({ rig: t, key: n }) {
		de(), u && e.remove(u.object), u = t, d = n, e.add(t.object), f = null, p = t.object.getObjectByName("enoR_LeftUpperArm"), h = t.object.getObjectByName("enoR_LeftLowerArm"), v = t.object.getObjectByName("enoR_LeftHand"), fe(ce(n)), t.cables?.reset(), document.querySelector("#identity").textContent = E[n].alias + " / " + E[n].name;
		try {
			localStorage.setItem("endfield.city.crew", n);
		} catch {}
	}
	function O(t, n, r, i, a) {
		t.getWorldPosition(ie), n.getWorldPosition(ae).sub(ie).normalize(), oe.set(r, i, a).applyQuaternion(e.quaternion).normalize(), le.setFromUnitVectors(ae, oe), t.getWorldQuaternion(ne).premultiply(le), t.parent.getWorldQuaternion(re).invert(), t.quaternion.slerp(ne.premultiply(re), y), t.updateWorldMatrix(!1, !0);
	}
	function fe(e) {
		S = e.has("rifle"), u?.equip(e);
	}
	function pe(e, t, n, r) {
		if (!u) return;
		de();
		let i = !n && r && t > 1.48, a = i ? "jog_forward_take2" : t > .1 ? S ? "rifle_aim_walk_take1" : "walk_forward_take3" : "Idle_Loop";
		if (u.carry?.(i), a !== f) {
			let e = u.preview.modes.findIndex((e) => e.clip.name === a);
			e >= 0 && u.preview.choose(e, !0), f = a;
		}
		let o = Gr[a];
		u.preview.advance(e * (o ? m.clamp(t / o.pace, .55, 1.12) : 1)), u.aimRifle?.(a === "rifle_aim_walk_take1"), y = m.damp(y, +!!n, 9, e), y > .002 && p && h && v && (ee.copy(p.quaternion), te.copy(h.quaternion), b = !0, O(p, h, .56, -.48, .67), O(h, v, -.68, .64, .36)), u.cables?.update(e);
	}
	return {
		group: e,
		prepare: ue,
		activate: D,
		update: pe,
		get id() {
			return d;
		},
		get wrist() {
			return v;
		},
		get preview() {
			return u?.preview;
		},
		equip: fe,
		pace(e) {
			return Gr[e ? "jog_forward_take2" : S ? "rifle_aim_walk_take1" : "walk_forward_take3"].pace;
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
var Xr = new w(), Zr = new C(), Qr = new w(), $r = class extends v {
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
}, ei = new h(), ti = new h(), ni = class {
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
						e.isCSS3DSprite ? (ei.copy(r.matrixWorldInverse), ei.transpose(), e.rotation2D !== 0 && ei.multiply(ti.makeRotationZ(e.rotation2D)), e.matrixWorld.decompose(Xr, Zr, Qr), ei.setPosition(Xr), ei.scale(Qr), ei.elements[3] = 0, ei.elements[7] = 0, ei.elements[11] = 0, ei.elements[15] = 1, i = f(ei)) : i = f(e.matrixWorld);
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
function ri(e, t) {
	let n = document.querySelector("#street"), i = document.querySelector("#link"), a = new ni({ element: document.querySelector("#projection") }), c = new re(), l = document.createElement("div"), u = document.createElement("iframe");
	u.title = "腕部投影 · 角色配装", l.append(u);
	let f = new $r(l);
	c.add(f), l.style.visibility = "hidden", l.inert = !0;
	let m = new r().setAttribute("position", new s(/* @__PURE__ */ new Float32Array(6), 3)), h = new d(m, new p({
		color: 16767542,
		transparent: !0,
		opacity: .87,
		toneMapped: !1
	}));
	h.frustumCulled = !1;
	let v = new g(new ne(.026, .038, 32), new _({
		color: 16767542,
		side: o,
		toneMapped: !1
	})), y = new re();
	y.add(h, v), y.visible = !1;
	let b = new w(), x = new w(), S = new w(), ee = new w(), te = new w(), ie = new C(), ae = new w(0, 1, 0), oe = new w(Infinity, 0, 0), se = new C(), T = 1, E, ce, le, ue, de = !1, D = !0, O = !1, fe = 0, pe = 0, me = 0, he = matchMedia("(prefers-reduced-motion: reduce)"), ge = {
		get actor() {
			return e.id || E;
		},
		get open() {
			return O;
		},
		character: e,
		close: () => ve(!1),
		ready: !1,
		prepared() {
			ge.ready = !0, le();
		},
		failed(e) {
			ue(e);
		}
	};
	u.loadoutSession = ge;
	function _e(e) {
		return ce || (E = e, ge.initializing = !1, ce = new Promise((e, t) => {
			le = e, ue = t;
		}).catch((e) => {
			throw ce = null, e;
		}), u.onerror = () => ge.failed(Error("腕部配装页载入失败")), u.onload = () => {
			ge.initializing || ge.failed(Error("腕部配装页不可用"));
		}, u.src = "../index.html?wrist=1", de = !0, ce);
	}
	function ve(t) {
		e.id && ge.ready && t !== O && (O = t, y.visible = t, l.inert = !t, l.style.visibility = t ? "visible" : "hidden", t ? (me = performance.now(), D = !0, ge.wake?.()) : n.focus({ preventScroll: !0 }), n.classList.toggle("projecting", t), i.querySelector("span").textContent = t ? "收起腕部配装" : "展开腕部配装", i.setAttribute("aria-expanded", String(t)));
	}
	function ye(n, r, i) {
		let o = r / i < .83, s = o ? 500 : 1200, d = o ? 740 : 760;
		if ((fe !== r || pe !== i) && (a.setSize(r, i), fe = r, pe = i, D = !0, l.style.width = u.style.width = s + "px", l.style.height = u.style.height = d + "px"), de &&= (a.render(c, n), !1), !O) return;
		n.updateMatrixWorld(), e.wrist.getWorldPosition(b);
		let p = Math.tan(n.fov * Math.PI / 360), h = r / i, g = Math.min(o ? .93 : .7, s / d * (o ? .79 : .82) / h), _ = o ? 0 : -.13, y = o ? .025 : .055, C = g * h * d / s;
		if (D || oe.distanceToSquared(n.position) > 1e-6 || se.angleTo(n.quaternion) > .001) {
			te.copy(e.group.position), te.y += 1.32;
			let r = Math.max(.45, -te.applyMatrix4(n.matrixWorldInverse).z - .28), i = 1;
			for (let e of [
				-1,
				0,
				1
			]) for (let a of [
				-1,
				0,
				1
			]) x.set((_ + e * g) * p * h * r, (y + a * C) * p * r, -r).applyMatrix4(n.matrixWorld), i = Math.min(i, t(n.position, x, .025));
			T = Math.max(.19, r * i - .05), oe.copy(n.position), se.copy(n.quaternion), D = !1;
		}
		let ne = T;
		ee.set(_ * p * h * ne, y * p * ne, -ne).applyMatrix4(n.matrixWorld);
		let re = 1 - (1 - (he.matches ? 1 : Math.min(1, (performance.now() - me) / 160))) ** 3;
		f.position.copy(ee), f.quaternion.copy(n.quaternion).multiply(ie.setFromAxisAngle(ae, o ? -.025 : -.13)), f.scale.setScalar(2 * g * p * h * ne / s), l.style.opacity = String(re), f.updateMatrixWorld(), S.set(-s * .46, -d * .31, 0).applyMatrix4(f.matrixWorld);
		let w = m.attributes.position;
		w.setXYZ(0, b.x, b.y, b.z), w.setXYZ(1, S.x, S.y, S.z), w.needsUpdate = !0, v.position.copy(b), v.quaternion.copy(n.quaternion), a.render(c, n);
	}
	return {
		effects: y,
		prepare: _e,
		set: ve,
		update: ye,
		get open() {
			return O;
		}
	};
}
// src/app.jsx
document.querySelector("#street");
var ii = document.querySelector("#world"), ai = document.querySelector("#loading"), oi = document.querySelector("#link"), si = document.querySelector("#heading"), ci = /* @__PURE__ */ new Set(), li = {
	yaw: 0,
	pitch: .035,
	drag: null
}, ui = matchMedia("(prefers-reduced-motion: reduce)"), di = (e, t) => Math.atan2(Math.sin(t - e), Math.cos(t - e));
function fi(e) {
	function t() {
		oi.disabled || (ci.clear(), li.drag = null, e.set(!e.open));
	}
	oi.onclick = t;
	function n(n) {
		n.ctrlKey || n.altKey || n.metaKey || (n.code === "KeyE" || n.code === "Escape" && e.open ? (n.preventDefault(), n.repeat || t()) : !e.open && /^(Key[WASD]|Shift(Left|Right)|Arrow(Left|Right|Up|Down))$/.test(n.code) && (n.preventDefault(), ci.add(n.code)));
	}
	let r = (e) => ci.delete(e.code), i = () => {
		ci.clear(), li.drag = null;
	};
	function a(t) {
		!e.open && t.button === 0 && (li.drag = {
			id: t.pointerId,
			x: t.clientX,
			y: t.clientY
		}, ii.setPointerCapture(t.pointerId));
	}
	function o(e) {
		let t = li.drag;
		t && t.id === e.pointerId && (li.yaw -= (e.clientX - t.x) * .0027, li.pitch = m.clamp(li.pitch + (e.clientY - t.y) * .0019, -.23, .26), t.x = e.clientX, t.y = e.clientY);
	}
	let s = () => {
		li.drag = null;
	};
	window.addEventListener("keydown", n), window.addEventListener("keyup", r), window.addEventListener("blur", i), document.addEventListener("visibilitychange", i), ii.addEventListener("pointerdown", a), ii.addEventListener("pointermove", o), ii.addEventListener("lostpointercapture", s);
	let c = document.querySelector("#pad"), l = (t) => {
		let n = t.target.closest("button");
		n && !e.open && (t.preventDefault(), n.setPointerCapture(t.pointerId), ci.add(n.dataset.key));
	}, u = (e) => {
		ci.delete(e.target.dataset.key);
	};
	return c.addEventListener("pointerdown", l), c.addEventListener("lostpointercapture", u), () => {
		oi.onclick = null, i(), window.removeEventListener("keydown", n), window.removeEventListener("keyup", r), window.removeEventListener("blur", i), document.removeEventListener("visibilitychange", i), ii.removeEventListener("pointerdown", a), ii.removeEventListener("pointermove", o), ii.removeEventListener("lostpointercapture", s), c.removeEventListener("pointerdown", l), c.removeEventListener("lostpointercapture", u);
	};
}
function pi() {
	let e = Wr(2016), t = [];
	for (let n = 0; n < 980; n++) t.push((e() - .5) * 34, e() * 15, (e() - .5) * 38);
	let n = new r().setAttribute("position", new s(t, 3));
	return new S(n, new ee({
		color: 15265255,
		size: .028,
		transparent: !0,
		opacity: .62,
		depthWrite: !1
	}));
}
function mi() {
	let { scene: e, gl: t } = Jt(), n = (0, k.useMemo)(Ur, []), r = (0, k.useMemo)(Yr, []), i = (0, k.useMemo)(() => ri(r, n.clearance), [r, n]), o = (0, k.useMemo)(pi, []), s = (0, k.useMemo)(() => ({
		player: Vr.clone(),
		velocity: new w(),
		wish: new w(),
		heading: Math.PI,
		cameraWish: new w(),
		look: new w(),
		origin: new w(),
		viewYaw: 0,
		viewPitch: li.pitch,
		eyeY: 0,
		boom: 1,
		lastBearing: -1,
		first: !0
	}), []);
	return (0, k.useEffect)(() => {
		e.background = new a("#afbec7"), e.fog = new c("#aeb8bc", .017);
		let o = new oe(), l = new y(t), u = l.fromScene(o, .05);
		e.environment = u.texture, e.environmentIntensity = .32, o.dispose(), l.dispose(), t.shadowMap.autoUpdate = !1;
		let d = fi(i), f = !1;
		async function p() {
			let e = "inh3nu";
			try {
				localStorage.getItem("endfield.city.crew") === "eno3d" && (e = "eno3d");
			} catch {}
			try {
				async function a() {
					if (r.id) return;
					let [i] = await Promise.all([r.prepare(e), n.load()]);
					if (f) return;
					let a = n.heightAt(Vr.x, Vr.z);
					if (a === null || !n.canStand(Vr.x, Vr.z, a)) throw Error("街区入口不可通行");
					if (s.player.y = a, r.group.position.copy(s.player), r.activate(i), s.first = !0, t.shadowMap.needsUpdate = !0, e === "eno3d") {
						let e;
						try {
							e = localStorage.getItem("endfield.eno3d.palette");
						} catch {}
						e && await r.palette(e);
					}
				}
				if (oi.querySelector("span").textContent = "腕部终端连接中…", await Promise.all([a(), i.prepare(e)]), f) return;
				oi.querySelector("span").textContent = "展开腕部配装", oi.disabled = !1, ai.replaceChildren();
			} catch (e) {
				if (f) return;
				ai.textContent = "接入失败 · " + e.message;
				let t = document.createElement("button");
				t.textContent = "重试", t.onclick = p, ai.append(t);
			}
		}
		return p(), () => {
			f = !0, d(), u.dispose();
		};
	}, [
		e,
		t,
		r,
		i,
		n,
		s
	]), Yt(({ camera: e, size: t }, a) => {
		let c = s, l = Math.min(.08, a), u = i.open, d = t.width / t.height < .83;
		u || (li.yaw += (+ci.has("ArrowLeft") - ci.has("ArrowRight")) * l * (ui.matches ? .74 : 1.05)), u && (li.yaw = c.viewYaw, li.pitch = c.viewPitch);
		let f = m.clamp(di(c.viewYaw, li.yaw), -.28, .28);
		li.yaw = c.viewYaw + f, c.viewYaw += m.clamp(f * (1 - Math.exp(-14 * l)), -1.65 * l, 1.65 * l), c.viewPitch = m.damp(c.viewPitch, li.pitch, 10, l);
		let p = Math.sin(c.viewYaw), h = Math.cos(c.viewYaw), g = Number(ci.has("KeyD")) - Number(ci.has("KeyA")), _ = Number(ci.has("KeyW") || ci.has("ArrowUp")) - Number(ci.has("KeyS") || ci.has("ArrowDown")), v = ci.has("ShiftLeft") || ci.has("ShiftRight"), y = r.pace(v);
		c.wish.set(g * h - _ * p, 0, -_ * h - g * p).normalize().multiplyScalar(y), c.velocity.lerp(c.wish, 1 - Math.exp(-l * 13)), (u || !r.id || c.velocity.lengthSq() < .001) && c.velocity.set(0, 0, 0);
		let b = c.player.x, x = c.player.z;
		c.velocity.x && n.canStand(b + c.velocity.x * l, x, c.player.y) && (c.player.x += c.velocity.x * l), c.velocity.z && n.canStand(c.player.x, x + c.velocity.z * l, c.player.y) && (c.player.z += c.velocity.z * l);
		let S = c.player.x - b, ee = c.player.z - x, C = Math.hypot(S, ee) / Math.max(l, 1e-4);
		C > .12 && (c.heading += di(c.heading, Math.atan2(S, ee)) * (1 - Math.exp(-l * 12))), (S || ee) && (c.player.y = n.heightAt(c.player.x, c.player.z) ?? c.player.y), r.group.position.copy(c.player);
		let te = u ? c.viewYaw + .28 : c.heading;
		if (r.group.rotation.y += di(r.group.rotation.y, te) * (1 - Math.exp(-l * (u ? 5 : 12))), r.update(l, C, u, v), !u || c.first) {
			let t = c.player.y + 1.34;
			c.first && (c.eyeY = t);
			let r = t - c.eyeY, i = Math.sign(r) * Math.max(0, Math.abs(r) - .045);
			c.eyeY += m.clamp(i * (1 - Math.exp(-3.4 * l)), -.75 * l, .75 * l), c.origin.set(c.player.x, c.eyeY, c.player.z);
			let a = d ? 3.95 : 3.85, o = d ? .12 : .32;
			c.cameraWish.set(c.origin.x + p * a + h * o, c.eyeY + .55 + c.viewPitch * 1.6, c.origin.z + h * a - p * o);
			let s = Math.max(.04, n.clearance(c.origin, c.cameraWish, .18) - .018);
			c.first || s < c.boom ? c.boom = s : c.boom += Math.min((s - c.boom) * (1 - Math.exp(-3.5 * l)), .42 * l), c.first = !1, e.position.lerpVectors(c.origin, c.cameraWish, c.boom), c.look.set(e.position.x - p, e.position.y - .13 - c.viewPitch * .72, e.position.z - h), e.lookAt(c.look);
		}
		if (i.update(e, t.width, t.height), o.visible = !ui.matches, o.visible) {
			let e = o.geometry.attributes.position;
			for (let t = 0; t < e.count; t++) {
				let n = e.getY(t) - l * (.4 + t % 5 * .085);
				e.setY(t, n < c.player.y ? c.player.y + 15 : n);
				let r = e.getX(t), i = e.getZ(t);
				Math.abs(r - c.player.x) > 17 && e.setX(t, c.player.x + m.euclideanModulo(r - c.player.x + 17, 34) - 17), Math.abs(i - c.player.z) > 19 && e.setZ(t, c.player.z + m.euclideanModulo(i - c.player.z + 19, 38) - 19);
			}
			e.needsUpdate = !0;
		}
		let ne = Math.round(m.euclideanModulo(-c.viewYaw * 180 / Math.PI, 360)) % 360;
		c.lastBearing !== ne && (si.value = [
			"N",
			"NE",
			"E",
			"SE",
			"S",
			"SW",
			"W",
			"NW"
		][Math.round(ne / 45) % 8] + " · " + String(ne).padStart(3, "0") + "°", c.lastBearing = ne);
	}), /* @__PURE__ */ (0, A.jsxs)(A.Fragment, { children: [
		/* @__PURE__ */ (0, A.jsx)("hemisphereLight", { args: [
			"#dbe8f4",
			"#6f747a",
			1.15
		] }),
		/* @__PURE__ */ (0, A.jsx)("directionalLight", {
			color: "#fff0d8",
			intensity: 2,
			position: [
				-24,
				32,
				18
			],
			castShadow: !0,
			"shadow-mapSize": [2048, 2048],
			"shadow-camera-left": -45,
			"shadow-camera-right": 45,
			"shadow-camera-top": 48,
			"shadow-camera-bottom": -48,
			"shadow-camera-near": .5,
			"shadow-camera-far": 110,
			"shadow-normalBias": .035,
			"shadow-bias": -12e-5
		}),
		/* @__PURE__ */ (0, A.jsx)("directionalLight", {
			color: "#bfd7e6",
			intensity: .44,
			position: [
				3,
				5,
				7
			]
		}),
		/* @__PURE__ */ (0, A.jsx)("primitive", { object: n.object }),
		/* @__PURE__ */ (0, A.jsx)("primitive", { object: r.group }),
		/* @__PURE__ */ (0, A.jsx)("primitive", { object: i.effects }),
		/* @__PURE__ */ (0, A.jsx)("primitive", { object: o })
	] });
}
(0, Ae.createRoot)(ii).render(/* @__PURE__ */ (0, A.jsx)(xr, {
	shadows: !0,
	camera: {
		fov: 55,
		near: .035,
		far: 170
	},
	dpr: [1, 1.5],
	gl: {
		antialias: !0,
		alpha: !1,
		powerPreference: "high-performance"
	},
	children: /* @__PURE__ */ (0, A.jsx)(mi, {})
}));
