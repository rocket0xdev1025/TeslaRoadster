"use strict";
(self.webpackChunkembed_iframe = self.webpackChunkembed_iframe || []).push([
  [5198],
  {
    95136: (e, t, r) => {
      r.d(t, { Z: () => b });
      var n = r(87462),
        a = r(45987),
        i = r(67294),
        o = r(20773),
        l = r(67177);
      function s() {
        return (
          (s =
            Object.assign ||
            function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var r = arguments[t];
                for (var n in r)
                  Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
              }
              return e;
            }),
          s.apply(this, arguments)
        );
      }
      var c = { max: 1, min: 0 },
        u = function (e) {
          return i.createElement("circle", {
            cx: "16",
            cy: "16",
            fill: "none",
            r: "14",
            strokeWidth: "4",
            style: e,
          });
        },
        p = i.forwardRef(function (e, t) {
          var r = e.animating,
            n = void 0 === r || r,
            a = e.color,
            o = void 0 === a ? "#1976D2" : a,
            p = e.hidesWhenStopped,
            f = void 0 === p || p,
            y = e.size,
            h = void 0 === y ? "small" : y,
            v = e.style,
            b = (function (e, t) {
              if (null == e) return {};
              var r,
                n,
                a = {},
                i = Object.keys(e);
              for (n = 0; n < i.length; n++)
                (r = i[n]), t.indexOf(r) >= 0 || (a[r] = e[r]);
              return a;
            })(e, ["animating", "color", "hidesWhenStopped", "size", "style"]),
            Z = i.createElement(
              "svg",
              { height: "100%", viewBox: "0 0 32 32", width: "100%" },
              u({ stroke: o, opacity: 0.2 }),
              u({ stroke: o, strokeDasharray: 80, strokeDashoffset: 60 })
            );
          return i.createElement(
            l.Z,
            s({}, b, {
              accessibilityRole: "progressbar",
              accessibilityValue: c,
              ref: t,
              style: [d.container, v],
            }),
            i.createElement(l.Z, {
              children: Z,
              style: [
                "number" == typeof h ? { height: h, width: h } : m[h],
                d.animation,
                !n && d.animationPause,
                !n && f && d.hidesWhenStopped,
              ],
            })
          );
        });
      p.displayName = "ActivityIndicator";
      var d = o.Z.create({
          container: { alignItems: "center", justifyContent: "center" },
          hidesWhenStopped: { visibility: "hidden" },
          animation: {
            animationDuration: "0.75s",
            animationKeyframes: [
              {
                "0%": { transform: [{ rotate: "0deg" }] },
                "100%": { transform: [{ rotate: "360deg" }] },
              },
            ],
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          },
          animationPause: { animationPlayState: "paused" },
        }),
        m = o.Z.create({
          small: { width: 20, height: 20 },
          large: { width: 36, height: 36 },
        });
      const f = p;
      var y = r(64123),
        h = ["size"],
        v = function e(t) {
          var r = t.size,
            o = void 0 === r ? e.defaultProps.size : r,
            l = (0, a.Z)(t, h);
          return i.createElement(
            f,
            (0, n.Z)({ color: y.Z.theme.colors.primary, size: o }, l)
          );
        };
      v.defaultProps = { size: 26 };
      const b = v;
    },
    49362: (e, t, r) => {
      r.d(t, { Z: () => o }), r(98742), r(60228);
      var n = r(16508),
        a = {},
        i = ["touchend", "touchmove", "touchstart"];
      const o = {
        isTouchSupported: function () {
          return (
            n.canUseDOM &&
            i.some(function (e) {
              return !!(function (e, t) {
                if (void 0 !== a[e]) return a[e];
                var r = document.createElement("div"),
                  n = "on".concat(e),
                  i = n in r;
                return (
                  i ||
                    (r.setAttribute(n, "return;"),
                    (i = "function" == typeof r[n])),
                  (a[e] = i),
                  i
                );
              })(e);
            })
          );
        },
      };
    },
    42422: (e, t, r) => {
      r.r(t), r.d(t, { default: () => rr });
      var n = r(15671),
        a = r(43144),
        i = r(97326),
        o = r(60136),
        l = r(98557),
        s = r(4942),
        c = (r(34338), r(67294)),
        u = r(67177),
        p = r(11565),
        d = r(29439),
        m = r(1413),
        f = r(49333),
        y = r(64123),
        h = function (e) {
          return 1 === e
            ? {
                height: y.Z.theme.spacesPx.space48,
                width: y.Z.theme.spacesPx.space48,
              }
            : {
                height: y.Z.theme.spacesPx.space40,
                width: e * y.Z.theme.spacesPx.space40,
              };
        },
        v = {
          animationStage: "INITIAL",
          containerSize: null,
          imageTransform: null,
        },
        b = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : v,
            t = arguments.length > 1 ? arguments[1] : void 0;
          switch (t.type) {
            case "SET_TRANSFORM":
              if ("INITIAL" === e.animationStage) {
                var r = t.payload,
                  n = r.aspectRatio,
                  a = r.containerHeight,
                  i = r.containerWidth,
                  o = h(n),
                  l = { width: i, height: a },
                  s = {
                    scaleX: o.width / i,
                    scaleY: o.height / a,
                    translateX: -1 * y.Z.theme.spacesPx.space12,
                    translateY: -1 * y.Z.theme.spacesPx.space12,
                  };
                return (0, m.Z)(
                  (0, m.Z)({}, e),
                  {},
                  {
                    animationStage: "SET_TRANSFORM",
                    containerSize: l,
                    imageTransform: s,
                  }
                );
              }
              return e;
            case "START_ANIMATION":
              return "SET_TRANSFORM" === e.animationStage
                ? (0, m.Z)(
                    (0, m.Z)({}, e),
                    {},
                    {
                      animationStage: "START_ANIMATION",
                      imageTransform: {
                        scaleX: 1,
                        scaleY: 1,
                        translateX: 0,
                        translateY: 0,
                      },
                    }
                  )
                : e;
            case "FINISH_ANIMATION":
              return (0, m.Z)(
                (0, m.Z)({}, e),
                {},
                { animationStage: "FINISH_ANIMATION" }
              );
            default:
              return e;
          }
        },
        Z = {
          imageFill: { width: "100%", height: "100%" },
          imageWrapperBaseStyles: {
            transitionDuration: "250ms",
            transformOrigin: "bottom right",
            transitionProperty: "transform",
            transitionTimingFunction: "ease",
            position: "absolute",
            bottom: "0",
            right: "0",
          },
        };
      const g = function (e) {
        var t = e.aspectRatio,
          r = e.imageSrc,
          n = e.onTransitionComplete,
          a = c.useReducer(b, v),
          i = (0, d.Z)(a, 2),
          o = i[0],
          l = i[1],
          s = o.animationStage,
          p = o.containerSize,
          h = o.imageTransform,
          g = c.useCallback(
            function (e) {
              if (null != e) {
                var r = e.getBoundingClientRect(),
                  n = r.height,
                  a = r.width;
                requestAnimationFrame(function () {
                  l({
                    type: "SET_TRANSFORM",
                    payload: {
                      aspectRatio: t,
                      containerHeight: n,
                      containerWidth: a,
                    },
                  });
                });
              }
            },
            [t]
          ),
          E = c.useCallback(function (e) {
            requestAnimationFrame(function () {
              l({ type: "START_ANIMATION" });
            });
          }, []),
          _ = c.useCallback(function () {
            l({ type: "FINISH_ANIMATION" });
          }, []);
        return (
          c.useEffect(
            function () {
              r || _();
            },
            [r, _]
          ),
          c.useEffect(
            function () {
              "FINISH_ANIMATION" === s && n && n();
            },
            [n, s]
          ),
          c.useEffect(
            function () {
              if ("START_ANIMATION" === s) {
                var e = setTimeout(function () {
                  _();
                }, 300);
                return function () {
                  clearTimeout(e);
                };
              }
            },
            [s, _]
          ),
          c.createElement(
            u.Z,
            { ref: g, style: y.Z.absoluteFill },
            (function () {
              if (null == p || null == h || !r) return null;
              var e = { height: p.height, width: p.width },
                t = h.scaleX,
                n = h.scaleY,
                a = h.translateX,
                i = h.translateY,
                o = {
                  transform: "matrix("
                    .concat(t, ", 0, 0, ")
                    .concat(n, ", ")
                    .concat(a, ", ")
                    .concat(i, ")"),
                },
                l = (0, m.Z)(
                  (0, m.Z)((0, m.Z)({}, Z.imageWrapperBaseStyles), e),
                  o
                );
              return c.createElement(
                "div",
                { onTransitionEnd: _, style: l },
                c.createElement(f.Z, { ref: E, source: r, style: Z.imageFill })
              );
            })()
          )
        );
      };
      var E = r(94805),
        _ = (r(470), r(74387)),
        C = r.n(_),
        R = r(32770),
        S = r(591),
        k = r(82970),
        w = r(7226),
        A = C().d26d8730,
        T = C().f1b6bcec;
      const P = (function (e) {
        (0, o.Z)(r, e);
        var t = (0, l.Z)(r);
        function r() {
          var e;
          (0, n.Z)(this, r);
          for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
            o[l] = arguments[l];
          return (
            (e = t.call.apply(t, [this].concat(o))),
            (0, s.Z)((0, i.Z)(e), "state", {
              openContextMenu: !1,
              positionX: 0,
              positionY: 0,
            }),
            (0, s.Z)((0, i.Z)(e), "_handleOpenContextMenu", function (t) {
              return function (r) {
                var n;
                if (
                  (r.preventDefault(),
                  null != t &&
                    null !== (n = t.source) &&
                    void 0 !== n &&
                    n.id &&
                    (t.source.type === w.EB.TWEET ||
                      t.source.type === w.EB.BROADCAST))
                ) {
                  var a = r.currentTarget.getBoundingClientRect();
                  e.setState({
                    openContextMenu: !0,
                    positionX: r.clientX - a.left,
                    positionY: r.clientY - a.top,
                  });
                }
              };
            }),
            (0, s.Z)((0, i.Z)(e), "_handleCloseContextMenu", function () {
              e.state.openContextMenu && e.setState({ openContextMenu: !1 });
            }),
            (0, s.Z)((0, i.Z)(e), "_handleCopyVideoAddress", function () {
              document.addEventListener("copy", e._handleCopy),
                document.execCommand("copy");
            }),
            (0, s.Z)((0, i.Z)(e), "_handleCopy", function (t) {
              var r,
                n,
                a = e.props.playerState,
                i =
                  null == a || null === (r = a.source) || void 0 === r
                    ? void 0
                    : r.id,
                o =
                  null == a || null === (n = a.source) || void 0 === n
                    ? void 0
                    : n.type;
              i &&
                o &&
                t.clipboardData &&
                (o === w.EB.BROADCAST
                  ? t.clipboardData.setData(
                      "text/plain",
                      "https://twitter.com/i/broadcasts/".concat(i)
                    )
                  : o === w.EB.TWEET &&
                    t.clipboardData.setData(
                      "text/plain",
                      "https://twitter.com/i/status/".concat(i)
                    ),
                t.preventDefault()),
                document.removeEventListener("copy", e._handleCopy);
            }),
            (0, s.Z)((0, i.Z)(e), "_isGif", function (e) {
              var t = e && (0, k.sI)(e);
              return t && t.contentType === w.wF.GIF;
            }),
            e
          );
        }
        return (
          (0, a.Z)(r, [
            {
              key: "componentDidMount",
              value: function () {
                document.addEventListener(
                  "click",
                  this._handleCloseContextMenu
                );
              },
            },
            {
              key: "componentWillUnmount",
              value: function () {
                document.removeEventListener(
                  "click",
                  this._handleCloseContextMenu
                );
              },
            },
            {
              key: "render",
              value: function () {
                var e = this,
                  t = this.props,
                  r = t.children,
                  n = t.playerState,
                  a = this.state,
                  i = a.openContextMenu,
                  o = a.positionX,
                  l = a.positionY,
                  s = this._isGif(n);
                return c.createElement(R.Z, null, function (t) {
                  var a = t.direction;
                  return c.createElement(
                    u.Z,
                    {
                      onClick: e._handleCloseContextMenu,
                      onContextMenu: e._handleOpenContextMenu(n),
                      style: y.Z.absoluteFill,
                    },
                    r,
                    i &&
                      c.createElement(
                        u.Z,
                        {
                          style: [
                            I.menuWrapper,
                            "rtl" === a
                              ? { top: l, right: o }
                              : { top: l, left: o },
                          ],
                        },
                        c.createElement(S.Z, {
                          actionText: s ? T : A,
                          onClick: e._handleCopyVideoAddress,
                        })
                      )
                  );
                });
              },
            },
          ]),
          r
        );
      })(c.Component);
      var I = y.Z.create(function (e) {
          return {
            menuWrapper: {
              borderRadius: e.borderRadii.small,
              position: "absolute",
              overflow: "hidden",
              backgroundColor: e.colors.navigationBackground,
              boxShadow: e.boxShadows.medium,
              display: "table",
            },
          };
        }),
        L = r(19935),
        O = r(28369),
        D = (r(97195), r(29255)),
        M = r(81443),
        B = r(19448),
        x = r(73195),
        F = C().a681babd,
        N = C().db3cd325,
        V = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "_buildMessage", function (t) {
                var r = e.props.playerState,
                  n = r && (0, k.Ci)(r);
                if (n && n.displayType === w.ak.AD) {
                  var a = n.advertiserName;
                  switch (t.type) {
                    case w.Eq.watch_now:
                      return a ? (0, B.Pr)({ advertiserName: a }) : B.iX;
                    case w.Eq.shop:
                      return a ? (0, B.LH)({ advertiserName: a }) : B.st;
                    case w.Eq.see_more:
                      return a ? (0, B.SH)({ advertiserName: a }) : B.C5;
                    case w.Eq.go_to:
                      return a ? (0, B._3)({ advertiserName: a }) : B.cB;
                    case w.Eq.visit_site:
                    default:
                      return a ? (0, B.L7)({ advertiserName: a }) : B.PN;
                  }
                }
                var i = new x.Z(t.url).getHostname(),
                  o = 0 === i.indexOf("www.") ? i.substr(4) : i;
                switch (t.type) {
                  case w.$2.WATCH:
                    return F({ trimmedHostname: o });
                  case w.$2.VISIT:
                  default:
                    return N({ trimmedHostname: o });
                }
              }),
              (0, s.Z)((0, i.Z)(e), "_handlePress", function (e, t) {
                return function () {
                  e.callToActionClicked(), window.open(t.url, "_blank");
                };
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "componentDidMount",
                value: function () {
                  var e = this.props,
                    t = e.playerApi,
                    r = e.playerState,
                    n = r && (0, k.Ci)(r);
                  n && n.cta && t && t.callToActionImpression();
                },
              },
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.playerApi,
                    r = e.playerState;
                  if (!r || !t) return null;
                  var n = (0, k.Ci)(r);
                  if (n && n.cta) {
                    var a = n.cta,
                      i = this._buildMessage(a);
                    return c.createElement(
                      M.ZP,
                      {
                        accessibilityLabel: i,
                        icon: c.createElement(D.Z, null),
                        onPress: this._handlePress(t, a),
                        style: W.root,
                        type: "onMediaDominantColorFilled",
                      },
                      i
                    );
                  }
                  return null;
                },
              },
            ]),
            r
          );
        })(c.PureComponent),
        W = y.Z.create(function (e) {
          return {
            root: {
              position: "absolute",
              start: e.spaces.space12,
              top: e.spaces.space12,
            },
          };
        });
      const U = V;
      r(32320);
      var H = r(58341),
        z = r(45912);
      const G = function (e) {
        var t,
          r = c.useRef(null),
          n = e.enabled,
          a = e.playerApi,
          i = e.playerState;
        if (!n) return e.children || null;
        var o = function (e) {
            a && i && (i.isPlaying ? a.pause() : a.play());
          },
          l = function (e) {
            if (a && i) {
              var t = parseInt(e.key, 10) / 10;
              a.scrubToFraction(t);
            }
          };
        return c.createElement(
          H.Z,
          {
            containerRef: r,
            enabled: !0,
            handlers:
              ((t = {}),
              (0, s.Z)(t, z.Z.K, o),
              (0, s.Z)(t, z.Z.M, function (e) {
                a && i && (i.isMuted ? a.unmute() : a.mute());
              }),
              (0, s.Z)(t, z.Z.Space, o),
              (0, s.Z)(t, z.Z.C, function (e) {
                a && i && a.toggleCaptions();
              }),
              (0, s.Z)(t, z.Z.Home, function (e) {
                a && i && a.scrubToFraction(0);
              }),
              (0, s.Z)(t, z.Z[0], l),
              (0, s.Z)(t, z.Z[1], l),
              (0, s.Z)(t, z.Z[2], l),
              (0, s.Z)(t, z.Z[3], l),
              (0, s.Z)(t, z.Z[4], l),
              (0, s.Z)(t, z.Z[5], l),
              (0, s.Z)(t, z.Z[6], l),
              (0, s.Z)(t, z.Z[7], l),
              (0, s.Z)(t, z.Z[8], l),
              (0, s.Z)(t, z.Z[9], l),
              (0, s.Z)(t, z.Z.End, function (e) {
                a && i && a.scrubToFraction(1);
              }),
              (0, s.Z)(t, z.Z.ArrowLeft, function (e) {
                a && i && a.skipBy(-5);
              }),
              (0, s.Z)(t, z.Z.ArrowRight, function (e) {
                a && i && a.skipBy(5);
              }),
              t),
          },
          c.createElement(
            u.Z,
            { focusable: !0, ref: r, style: y.Z.absoluteFill },
            e.children
          )
        );
      };
      var Y = r(93433),
        j = (r(70560), r(38077), r(60228), r(37353)),
        K = r(7960),
        q = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, j.Z)(
            "svg",
            (0, m.Z)(
              (0, m.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [K.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: c.createElement(
                  "g",
                  null,
                  c.createElement("path", {
                    d: "M12 4C9.25 4 6.83 5.39 5.38 7.5H8v2H2v-6h2V6c1.82-2.43 4.73-4 8-4 5.52 0 10 4.48 10 10s-4.48 10-10 10c-4.76 0-8.74-3.33-9.75-7.78l1.95-.44C5.01 17.34 8.19 20 12 20c4.42 0 8-3.58 8-8s-3.58-8-8-8zm-1 4h2v3.59l3.21 3.2-1.42 1.42-3.79-3.8V8z",
                  })
                ),
              }
            )
          );
        };
      q.metadata = { width: 24, height: 24 };
      const X = q;
      var Q = r(86034),
        $ = r(67079),
        J =
          (r(50886),
          r(73964),
          r(45697),
          (function (e) {
            (0, o.Z)(r, e);
            var t = (0, l.Z)(r);
            function r() {
              return (0, n.Z)(this, r), t.apply(this, arguments);
            }
            return (
              (0, a.Z)(r, [
                {
                  key: "render",
                  value: function () {
                    var e,
                      t = this.props,
                      r = t.align,
                      n = t.children;
                    switch (r) {
                      case "left":
                        e = te.alignLeft;
                        break;
                      case "right":
                        e = te.alignRight;
                        break;
                      case "topRight":
                        e = te.alignTopRight;
                    }
                    return c.createElement(
                      u.Z,
                      { pointerEvents: "none", style: [te.root, e] },
                      c.Children.toArray(n)
                        .filter(Boolean)
                        .map(function (e, t, r) {
                          var n = r.length;
                          return c.cloneElement(e, {
                            style: [e.props.style, te.label, ee(n, t)],
                          });
                        })
                    );
                  },
                },
              ]),
              r
            );
          })(c.Component));
      J.propTypes = {};
      var ee = function (e, t) {
          return 1 === e
            ? [te.borderRadiusLeft, te.borderRadiusRight]
            : 0 === t
            ? [te.borderRadiusLeft, te.spaceRight]
            : t === e - 1
            ? [te.borderRadiusRight]
            : [te.spaceRight];
        },
        te = y.Z.create(function (e) {
          return {
            root: { flexDirection: "row", position: "absolute" },
            alignRight: { end: e.spaces.space12, bottom: e.spaces.space12 },
            alignLeft: { start: e.spaces.space12, bottom: e.spaces.space12 },
            alignTopRight: { end: e.spaces.space12, top: e.spaces.space12 },
            spaceRight: { marginEnd: e.spaces.space2 },
            label: {
              borderTopStartRadius: e.borderRadii.none,
              borderBottomStartRadius: e.borderRadii.none,
              borderTopEndRadius: e.borderRadii.none,
              borderBottomEndRadius: e.borderRadii.none,
            },
            borderRadiusLeft: {
              borderTopStartRadius: e.borderRadii.small,
              borderBottomStartRadius: e.borderRadii.small,
            },
            borderRadiusRight: {
              borderTopEndRadius: e.borderRadii.small,
              borderBottomEndRadius: e.borderRadii.small,
            },
          };
        });
      const re = J;
      var ne = r(87462),
        ae = r(45987),
        ie = r(18410),
        oe = r(97781),
        le = r(21322),
        se = r(2883),
        ce = r(7921),
        ue = ["iconStyle", "playerApi", "playerState", "style"],
        pe = {
          preferredVerticalOrientation: "up",
          preferredHorizontalOrientation: "end",
          withLayer: !1,
          withExtraSpace: !1,
        },
        de = (0, m.Z)((0, m.Z)({}, pe), {}, { label: ce.M2 }),
        me = (0, m.Z)((0, m.Z)({}, pe), {}, { label: ce.gF }),
        fe = (0, m.Z)((0, m.Z)({}, pe), {}, { label: ce.Js }),
        ye = function (e) {
          var t = e.iconStyle,
            r = e.playerApi,
            n = e.playerState,
            a = e.style,
            i = (0, ae.Z)(e, ue),
            o = c.useMemo(
              function () {
                return [he.playButton, a];
              },
              [a]
            ),
            l = c.useMemo(
              function () {
                return [he.playIcon, t];
              },
              [t]
            );
          if (!n || !r) return null;
          var s,
            u = n.controls,
            p = n.isPlaying,
            d = r.pause,
            m = r.play,
            f = r.replay,
            y = (0, k.Ci)(n);
          return !y || y.isLive
            ? null
            : ((s =
                p || (u && "PLAY_REQUESTED" === u.playState)
                  ? {
                      accessibilityLabel: ce.gF,
                      children: c.createElement(ie.Z, { style: l }),
                      hoverLabel: me,
                      onPress: d,
                    }
                  : u.isReplayButtonShown
                  ? {
                      accessibilityLabel: ce.Js,
                      children: c.createElement(oe.Z, { style: l }),
                      hoverLabel: fe,
                      onPress: f,
                    }
                  : {
                      accessibilityLabel: ce.M2,
                      children: c.createElement(le.Z, { style: l }),
                      hoverLabel: de,
                      onPress: m,
                    }),
              c.createElement(se.Z, (0, ne.Z)({}, i, s, { style: o })));
        },
        he = y.Z.create(function (e) {
          return {
            playButton: { padding: e.spaces.space4 },
            playIcon: { height: e.spaces.space12, width: e.spaces.space12 },
          };
        });
      const ve = c.memo(ye);
      r(98742);
      var be = C().f1ad0df1,
        Ze = C().ef16ab2b,
        ge = c.memo(
          function (e) {
            var t = e.playerState,
              r = e.style,
              n = c.useMemo(
                function () {
                  return [Ee.label, r];
                },
                [r]
              ),
              a = (function (e) {
                var t = (0, k.Ci)(e);
                if (!t) return null;
                var r = t.advertiserName,
                  n = t.currentTimeMs,
                  a = t.displayType,
                  i = t.durationMs;
                if (i && (e.isPlaying || n < i)) {
                  var o = (0, k.mr)((i - n) / 1e3);
                  return a === w.ak.AD
                    ? r
                      ? Ze({ advertiserName: r, timeRemaining: o })
                      : be({ timeRemaining: o })
                    : o;
                }
                return i ? (0, k.mr)(i / 1e3) : null;
              })(t);
            return a ? c.createElement(Q.ZP, { style: n }, a) : null;
          },
          function (e, t) {
            var r = (0, k.Ci)(e.playerState),
              n = (0, k.Ci)(t.playerState);
            if (!n || !r) return !1;
            if (
              ["advertiserName", "durationMs", "displayType"].some(function (
                e
              ) {
                return n[e] !== r[e];
              })
            )
              return !1;
            var a = function (e) {
              return e && (0, k.mr)((e.durationMs - e.currentTimeMs) / 1e3);
            };
            return !(a(r) !== a(n));
          }
        ),
        Ee = y.Z.create(function (e) {
          return { label: { fontVariantNumeric: "tabular-nums" } };
        });
      const _e = function (e) {
        return c.createElement(E.o, { periodic: !0 }, function (t) {
          var r = t.playerState;
          return c.createElement(ge, (0, ne.Z)({}, e, { playerState: r }));
        });
      };
      var Ce = C().ed617674,
        Re = C().j190bf1a,
        Se = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "_renderLeftBadges", function (t) {
                var r = e.props,
                  n = r.additionalBadges,
                  a = r.mediaAccessibilityLabel,
                  i = r.playerApi,
                  o = [],
                  l = (0, k.Ci)(t);
                if (
                  ((null == l ? void 0 : l.contentType) === w.wF.GIF &&
                    (t &&
                      o.push(
                        c.createElement(
                          $.ZP,
                          {
                            key: "play-pause",
                            pointerEvents: "auto",
                            style: ke.playLabel,
                          },
                          c.createElement(ve, { playerApi: i, playerState: t })
                        )
                      ),
                    o.push(
                      c.createElement($.ZP, {
                        bold: !0,
                        key: "gif",
                        type: "gif",
                      })
                    )),
                  a &&
                    o.push(
                      c.createElement($.ZP, {
                        altLabel: a,
                        bold: !0,
                        key: "alt",
                      })
                    ),
                  0 === o.length)
                ) {
                  var s = [
                    e._renderDurationBadge(t),
                    e._renderViewerCountBadge(t),
                  ]
                    .concat(n)
                    .filter(Boolean);
                  o.push.apply(o, (0, Y.Z)(s));
                }
                return o.length > 0 ? o : null;
              }),
              (0, s.Z)((0, i.Z)(e), "_renderRightBadges", function (t) {
                var r = [e._renderTimecodeBadge(t), e._render360Badge(t)]
                  .concat(e.props.additionalBadges)
                  .filter(Boolean);
                return r.length > 0 ? r : null;
              }),
              (0, s.Z)((0, i.Z)(e), "_renderTopRightBadges", function (t) {
                var r = (0, k.Ci)(t),
                  n = e.props.playerDisplayOptions;
                if (!r || !n || null == n || !n.showHDBadge) return null;
                var a = r.videoHeight,
                  i = r.videoWidth,
                  o = Math.min(a || 0, i || 0);
                return !isNaN(o) && o > w.CX
                  ? c.createElement($.ZP, { bold: !0, key: "hd", type: "hd" })
                  : void 0;
              }),
              (0, s.Z)((0, i.Z)(e), "_render360Badge", function (e) {
                var t = (0, k.Ci)(e);
                if (t && t.is360)
                  return c.createElement($.ZP, { key: "360-badge" }, Ce);
              }),
              (0, s.Z)((0, i.Z)(e), "_renderTimecodeBadge", function (e) {
                var t = (0, k._5)((0, k.Ci)(e));
                if (t && t >= 1)
                  return c.createElement(
                    $.ZP,
                    { key: "timecode-badge" },
                    c.createElement(
                      Q.ZP,
                      null,
                      c.createElement(X, { style: ke.timecodeIcon }),
                      (0, k.mr)(t)
                    )
                  );
              }),
              (0, s.Z)((0, i.Z)(e), "_renderDurationBadge", function (t) {
                var r = e.props.playerDisplayOptions;
                if (
                  r &&
                  r.badgeConfiguration &&
                  r.badgeConfiguration.hideDuration
                )
                  return null;
                var n = (0, k.sI)(t);
                return n && n.isLive
                  ? c.createElement(
                      $.ZP,
                      { key: "live-badge", type: "live" },
                      Re
                    )
                  : c.createElement(
                      $.ZP,
                      { key: "time-badge" },
                      c.createElement(_e, { key: "time-badge-time" })
                    );
              }),
              (0, s.Z)((0, i.Z)(e), "_renderViewerCountBadge", function (t) {
                var r = e.props.playerDisplayOptions;
                if (
                  r &&
                  r.badgeConfiguration &&
                  r.badgeConfiguration.hideViewCount
                )
                  return null;
                var n = (0, k.xB)(t),
                  a = n && (0, k.XE)(n);
                return a
                  ? c.createElement($.ZP, { key: "viewer-count-badge" }, a)
                  : null;
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e,
                    t = this.props,
                    r = t.playerState,
                    n = t.position,
                    a = t.show;
                  if (!r || !a) return null;
                  switch (n) {
                    case "left":
                      e = this._renderLeftBadges(r);
                      break;
                    case "right":
                      e = this._renderRightBadges(r);
                      break;
                    case "topRight":
                      e = this._renderTopRightBadges(r);
                  }
                  return e ? c.createElement(re, { align: n }, e) : null;
                },
              },
            ]),
            r
          );
        })(c.PureComponent);
      (0, s.Z)(Se, "defaultProps", { show: !0 });
      var ke = y.Z.create(function (e) {
        return {
          root: { position: "relative" },
          playLabel: {
            flexDirection: "row",
            paddingHorizontal: 0,
            paddingVertical: 0,
          },
          rightBadges: {
            position: "absolute",
            end: e.spaces.space12,
            bottom: e.spaces.space12,
          },
          leftBadges: {
            position: "absolute",
            start: e.spaces.space12,
            bottom: e.spaces.space12,
          },
          timecodeIcon: {
            marginEnd: e.spaces.space2,
            marginBottom: e.spaces.space1,
            height: "1em",
          },
        };
      });
      const we = Se;
      var Ae = r(95136),
        Te = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "_playInitiatedTime", null),
              (0, s.Z)((0, i.Z)(e), "state", { waitingForPlayback: !1 }),
              (0, s.Z)((0, i.Z)(e), "_checkPlayRequest", function (t, r) {
                var n = r && "PLAY_REQUESTED" === r.controls.playState,
                  a = n && (!t || "PLAY_REQUESTED" !== t.controls.playState);
                n ? a && e._startPlaybackWait() : e._clearPlaybackWait();
              }),
              (0, s.Z)((0, i.Z)(e), "_clearPlaybackWait", function () {
                clearInterval(e._bufferingCheck), (e._playInitiatedTime = null);
              }),
              (0, s.Z)((0, i.Z)(e), "_startPlaybackWait", function () {
                var t = e.props.waitingForPlaybackThresholdMs;
                e._clearPlaybackWait(),
                  (e._playInitiatedTime = Date.now()),
                  (e._bufferingCheck = setInterval(function () {
                    if (!e._playInitiatedTime) return e._clearPlaybackWait();
                    var r = e._playInitiatedTime;
                    Date.now() - r > t &&
                      (e.setState({ waitingForPlayback: !0 }),
                      e._clearPlaybackWait());
                  }, 100));
              }),
              e
            );
          }
          return (
            (0, a.Z)(
              r,
              [
                {
                  key: "componentWillUnmount",
                  value: function () {
                    this._clearPlaybackWait();
                  },
                },
                {
                  key: "componentDidMount",
                  value: function () {
                    this._checkPlayRequest(null, this.props.playerState);
                  },
                },
                {
                  key: "componentDidUpdate",
                  value: function (e) {
                    this._checkPlayRequest(
                      e.playerState,
                      this.props.playerState
                    );
                  },
                },
                {
                  key: "render",
                  value: function () {
                    var e = this.props.playerState;
                    if (!e) return null;
                    var t = (0, k.Ci)(e);
                    return (t && t.isBuffering) || this.state.waitingForPlayback
                      ? c.createElement(
                          u.Z,
                          {
                            pointerEvents: "none",
                            style: [y.Z.absoluteFill, Pe.buttonContainer],
                          },
                          c.createElement(Ae.Z, {
                            color: y.Z.theme.colors.white,
                            size: 60,
                          })
                        )
                      : null;
                  },
                },
              ],
              [
                {
                  key: "getDerivedStateFromProps",
                  value: function (e) {
                    var t = e.playerState;
                    return t && "PLAY_REQUESTED" === t.controls.playState
                      ? null
                      : { waitingForPlayback: !1 };
                  },
                },
              ]
            ),
            r
          );
        })(c.Component);
      (0, s.Z)(Te, "defaultProps", { waitingForPlaybackThresholdMs: 1e3 });
      var Pe = y.Z.create(function (e) {
        return {
          buttonContainer: { justifyContent: "center", alignItems: "center" },
        };
      });
      const Ie = Te;
      var Le = r(97082),
        Oe = C().c1658fc6,
        De = C().h519ae04,
        Me = {
          BROADCAST_REQUEST_ERROR: Oe,
          BROADCAST_ENDED_NO_REPLAY: C().ce871584,
          BROADCAST_NOT_FOUND: C().c101eb96,
          CONFIG_USER_DATA_NETWORK_ERROR: Oe,
          CONFIG_NETWORK_ERROR: Oe,
          DMCA_TAKEDOWN_ERROR: C().gb24a514,
          EUROPEAN_COPYRIGHT_VIOLATION: C().hcaf3e63,
          LIVE_PARSE_ERROR: Oe,
          LIVE_STREAM_ACQUISITION_MISSING_CONTENT_ID: Oe,
          LIVE_STREAM_ACQUISITION_NETWORK_ERROR: Oe,
          LIVE_VIDEO_GEOBLOCK_ERROR: C().if05c038,
          LIVE_VIDEO_COPYRIGHT_VIOLATION_ERROR: C().d420171b,
          LIVE_VIDEO_GEOLOCATION_PROMPT: C().b1eb72fa,
          MEDIA_NOT_SUPPORTED: C().c057680c,
          MEDIA_SRC_INVALID_ERROR: Oe,
          MEDIA_ABORTED: Oe,
          MEDIA_NETWORK_ERROR: Oe,
          MEDIA_DECODE_ERROR: Oe,
          MEDIA_GEOBLOCK_ERROR: C().i5dfae6e,
          MEDIA_UNKNOWN_CODE_ERROR: Oe,
          ORIGINAL_CONTEXT_DELETED: C().c2388276,
          UNSUPPORTED_TYPE: Oe,
          VMAP_NETWORK_ERROR: Oe,
          VMAP_PARSE_ERROR: Oe,
        },
        Be = "EUROPEAN_COPYRIGHT_VIOLATION",
        xe = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "_handleReload", function () {
                var t = e.props,
                  r = t.playerApi,
                  n = t.playerState;
                if (n && n.errorInfo && n.errorInfo.canRetry)
                  return function () {
                    r && r.reload();
                  };
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.displayBackgroundImage,
                    r = void 0 !== t && t,
                    n = e.imageSrc,
                    a = e.playerApi,
                    i = e.playerState;
                  if (!a || !i) return null;
                  var o = this._getErrorAndData();
                  if (!o) return null;
                  var l =
                    this._maybeUseCustomErrorElement(o) ||
                    this._buildMessage(o);
                  return c.createElement(Le.Z, {
                    displayBackgroundImage: r,
                    errorMessage: l,
                    iconPlayError: "BROADCAST_NOT_FOUND" === i.error,
                    imageSrc: n || i.posterImage,
                    onReloadPress: this._handleReload(),
                  });
                },
              },
              {
                key: "_buildMessage",
                value: function (e) {
                  var t = e.error,
                    r = e.errorData;
                  if (
                    "LIVE_VIDEO_COPYRIGHT_VIOLATION_ERROR" === t ||
                    t === Be
                  ) {
                    var n = (r || {}).copyrightHolder;
                    return n ? Me[t]({ holder: n }) : De;
                  }
                  return (t && Me[t]) || Oe;
                },
              },
              {
                key: "_getErrorAndData",
                value: function () {
                  var e = this.props.playerState,
                    t = null != e ? e : {},
                    r = t.error,
                    n = t.errorData;
                  return r ? { error: r, errorData: n } : null;
                },
              },
              {
                key: "_maybeUseCustomErrorElement",
                value: function (e) {
                  var t = e.error,
                    r = e.errorData,
                    n = null == r ? void 0 : r.copyrightHolder,
                    a = this.props.includeDisputeLinkInCopyrightErrorMessage;
                  return n && a && t === Be
                    ? c.createElement(
                        C().I18NFormatMessage,
                        { $i18n: "e570a97b", copyrightHolder: n },
                        c.createElement(
                          Q.ZP,
                          {
                            link: "https://help.twitter.com/forms/ipi/copyright-dispute",
                          },
                          C().a15adf2c
                        )
                      )
                    : null;
                },
              },
            ]),
            r
          );
        })(c.Component),
        Fe =
          (r(69358),
          r(41830),
          Object.freeze([
            { label: "Orange", value: "rgb(245, 166, 35)" },
            { label: "Purple", value: "rgb(171, 112, 212)" },
            { label: "Green", value: "rgb(153, 206, 98)" },
            { label: "Periwinkle", value: "rgb(92, 117, 220)" },
            { label: "Red", value: "rgb(213, 77, 129)" },
            { label: "Yellow", value: "rgb(222, 213, 105)" },
            { label: "Teal", value: "rgb(94, 213, 177)" },
            { label: "Pink", value: "rgb(230, 151, 220)" },
            { label: "Brown", value: "rgb(146, 100, 62)" },
            { label: "VividTangerine", value: "rgb(255, 169, 138)" },
            { label: "SkyBlue", value: "rgb(132, 225, 235)" },
            { label: "Fern", value: "rgb(105, 171, 99)" },
            { label: "Carnation", value: "rgb(248, 91, 91)" },
          ])),
        Ne = function () {
          return Math.random() > 0.5 ? 1 : -1;
        };
      function Ve() {
        var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          t =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Math.random() * (e - t) + t;
      }
      var We = function (e) {
        return { width: e, height: e };
      };
      const Ue = y.Z.create(function (e) {
        return {
          transitionTransform: {
            transitionProperty: "transform",
            transitionDuration: "400ms",
            transitionTimingFunction:
              "cubic-bezier(0.215, 0.610, 0.355, 1.000)",
          },
        };
      });
      function He(e) {
        var t = (0, m.Z)(
          {
            backgroundColor: e.color,
            transform: [
              {
                translate3d: ""
                  .concat(e.translate.x, "px, ")
                  .concat(e.translate.y, "px, 0"),
              },
              { scale: e.scale },
            ],
            opacity: e.opacity,
          },
          We(e.size)
        );
        return c.createElement(u.Z, {
          style: [t, Ue.transitionTransform, ze.audioCircle],
        });
      }
      He.defaultProps = { color: y.Z.theme.colors.white, opacity: 0.15 };
      var ze = y.Z.create(function (e) {
        return {
          audioCircle: {
            position: "absolute",
            borderRadius: e.borderRadii.infinite,
            pointerEvents: "none",
          },
        };
      });
      function Ge(e) {
        var t = { backgroundColor: e.color };
        return c.createElement(
          c.Fragment,
          null,
          c.createElement(u.Z, { style: [Ye.overlay, t] }),
          c.createElement(u.Z, { style: [Ye.overlay, Ye.blackOverlay] })
        );
      }
      var Ye = y.Z.create(function (e) {
          return {
            overlay: {
              position: "absolute",
              width: "100%",
              height: "100%",
              borderRadius: e.borderRadii.xLarge,
              backgroundColor: e.colors.translucentBlack77,
            },
            blackOverlay: { backgroundColor: "rgba(0,0,0,0.2)" },
          };
        }),
        je = ["profileImageUrl"];
      function Ke(e) {
        var t = e.profileImageUrl,
          r = void 0 === t ? qe : t,
          n = (0, ae.Z)(e, je),
          a = We(n.size),
          i = (0, m.Z)(
            (0, m.Z)({}, a),
            {},
            { transform: [{ scale: "".concat(n.scale) }] }
          );
        return c.createElement(
          u.Z,
          { style: [i, Ue.transitionTransform, Xe.scalingAvatar] },
          c.createElement(f.Z, { defaultSource: qe, source: r, style: a })
        );
      }
      var qe =
          "https://abs.twimg.com/sticky/default_profile_images/default_profile_400x400.png",
        Xe = y.Z.create(function (e) {
          return {
            scalingAvatar: {
              position: "absolute",
              borderRadius: e.borderRadii.infinite,
              overflow: "hidden",
            },
          };
        });
      function Qe(e) {
        var t,
          r = e.size,
          n = r * $e,
          a = e.paused ? 0 : e.audioLevel,
          i =
            ((t = (e.participantIndex - 1) % Fe.length),
            (Fe[t] || Fe[0]).value);
        return c.createElement(
          c.Fragment,
          null,
          c.createElement(Ge, { color: i }),
          c.createElement(He, { scale: Je(a), size: n, translate: tt(a, r) }),
          c.createElement(He, { scale: Je(a), size: n, translate: tt(a, r) }),
          c.createElement(He, { scale: Je(a), size: n, translate: tt(a, r) }),
          c.createElement(Ke, {
            profileImageUrl: e.profileImageUrl,
            scale: et(a),
            size: n,
          })
        );
      }
      var $e = 0.692,
        Je = function (e) {
          return 0.95 + (0.2 + Ve(0.5)) * e;
        },
        et = function (e) {
          return 1 + 0.05 * e;
        },
        tt = function (e, t) {
          return { x: Ne() * e * Ve(0.05 * t), y: Ne() * e * Ve(0.05 * t) };
        },
        rt = ["accessibilityLabel"],
        nt = y.Z.create(function (e) {
          return {
            root: {
              userSelect: "none",
              overflow: "hidden",
              justifyContent: "center",
              alignItems: "center",
            },
          };
        });
      const at = function (e) {
        var t = e.accessibilityLabel,
          r = (0, ae.Z)(e, rt),
          n = r.size,
          a = (0, m.Z)({}, We(n));
        return c.createElement(
          u.Z,
          { accessibilityLabel: t, style: [a, nt.root] },
          c.createElement(Qe, r)
        );
      };
      var it = function (e) {
          return function () {
            var t = e.nativeEvent.layout,
              r = t.height;
            return { dimensions: { width: t.width, height: r } };
          };
        },
        ot = 0.1875,
        lt = C().d2c96140,
        st = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "state", {
                dimensions: { width: 0, height: 0 },
              }),
              (0, s.Z)((0, i.Z)(e), "_renderGuests", function (t, r) {
                var n = Object.keys(t.guests).map(function (e) {
                    var r = t.audioLevels.guests[e] || 0;
                    return (0,
                    m.Z)((0, m.Z)({}, t.guests[e]), {}, { AudioLevel: r / 100 });
                  }),
                  a = e.state.dimensions;
                if (!a.width || !n.length) return null;
                var i = ot * a.width;
                return c.createElement(
                  u.Z,
                  { style: ct.guestIndicators },
                  n.map(function (e) {
                    return c.createElement(
                      u.Z,
                      { key: e.ParticipantIndex, style: ct.guestIndicator },
                      c.createElement(at, {
                        accessibilityLabel: lt,
                        audioLevel: e.AudioLevel,
                        participantIndex: e.ParticipantIndex,
                        paused: !r.isPlaying,
                        profileImageUrl: e.ProfileUrl,
                        size: i,
                      })
                    );
                  })
                );
              }),
              (0, s.Z)((0, i.Z)(e), "_handleLayout", function (t) {
                e.setState(it(t));
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.guestsState,
                    r = e.playerState;
                  return t && t.guests && r
                    ? c.createElement(
                        u.Z,
                        {
                          onLayout: this._handleLayout,
                          pointerEvents: "none",
                          style: ct.overlay,
                        },
                        this._renderGuests(t, r)
                      )
                    : null;
                },
              },
            ]),
            r
          );
        })(c.Component),
        ct = y.Z.create(function (e) {
          return {
            overlay: (0, m.Z)(
              (0, m.Z)({}, y.Z.absoluteFillObject),
              {},
              { flexGrow: 1 }
            ),
            guestIndicators: {
              marginTop: e.spaces.space20,
              marginStart: e.spaces.space20,
              flexDirection: "row",
            },
            guestIndicator: { marginEnd: e.spaces.space16 },
          };
        }),
        ut = r(73935),
        pt = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "state", { grabbing: !1 }),
              (0, s.Z)((0, i.Z)(e), "_firstClick", !0),
              (0, s.Z)((0, i.Z)(e), "_componentRef", c.createRef()),
              (0, s.Z)((0, i.Z)(e), "_handleMouseDown", function () {
                var t = e.props.playerState,
                  r = t && (0, k.Ci)(t);
                r &&
                  r.is360 &&
                  e._setEventListener("mousemove", e._handleMouseMove),
                  e._setEventListener("mouseup", e._handleMouseUp);
              }),
              (0, s.Z)((0, i.Z)(e), "_handleMouseMove", function () {
                var t = e.props.playerState,
                  r = t && (0, k.Ci)(t);
                r &&
                  r.is360 &&
                  (e.setState({ grabbing: !0 }),
                  e._setEventListener("mouseup", e._handleGrabRelease)),
                  e._unsetEventListener("mousemove", e._handleMouseMove),
                  e._unsetEventListener("mouseup", e._handleMouseUp);
              }),
              (0, s.Z)((0, i.Z)(e), "_handleGrabRelease", function () {
                e.setState({ grabbing: !1 }),
                  e._unsetEventListener("mouseup", e._handleGrabRelease);
              }),
              (0, s.Z)((0, i.Z)(e), "_handleMouseUp", function (t) {
                e._unsetEventListener("mousemove", e._handleMouseMove),
                  e._unsetEventListener("mouseup", e._handleMouseUp),
                  e._handleClick(t);
              }),
              (0, s.Z)((0, i.Z)(e), "_handleClick", function (t) {
                var r = e.props,
                  n = r.hideControls,
                  a = r.isTouchOnlyUI,
                  i = r.onClick,
                  o = r.playerApi,
                  l = r.playerDisplayOptions,
                  s = r.playerState;
                if (i) return i(t);
                if (o && s) {
                  var c = (0, k.Ci)(s),
                    u = c && c.contentType && c.contentType === w.wF.GIF;
                  if (e._firstClick && !u && ((e._firstClick = !1), s.isMuted))
                    return void o.unmute();
                  if (a && n) return;
                  var p = o.pause,
                    d = o.play,
                    m = o.replay,
                    f = c && c.isLive,
                    y = l && l.liveClickthrough,
                    h =
                      c &&
                      y &&
                      y.enabled &&
                      c.isLive &&
                      s.isPlaying &&
                      !c.is360;
                  if (a && n) return;
                  if (u) return void (s.isPlaying ? p() : d());
                  c && c.currentTimeMs === c.durationMs
                    ? m()
                    : s.isPlaying
                    ? h
                      ? e._handleLiveClickthrough()
                      : f || p()
                    : d();
                }
              }),
              (0, s.Z)((0, i.Z)(e), "_setEventListener", function (t, r) {
                var n = ut.findDOMNode(e._componentRef.current);
                n && n.addEventListener(t, r);
              }),
              (0, s.Z)((0, i.Z)(e), "_unsetEventListener", function (t, r) {
                var n = ut.findDOMNode(e._componentRef.current);
                n && n.removeEventListener(t, r);
              }),
              (0, s.Z)((0, i.Z)(e), "_handleLiveClickthrough", function () {
                var t = e.props,
                  r = t.playerApi,
                  n = t.playerDisplayOptions,
                  a = t.playerState,
                  i = n && n.liveClickthrough,
                  o = a && (0, k.Ci)(a);
                if (i && a && o && r) {
                  var l = i.url || a.eventUrl || o.broadcastShareUrl;
                  l &&
                    (window.open(l, i.target || "_blank"),
                    r.liveClickthroughClicked());
                }
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props.playerState,
                    t = this.state.grabbing,
                    r = e && (0, k.Ci)(e),
                    n = r && r.is360;
                  return c.createElement(u.Z, {
                    onMouseDown: this._handleMouseDown,
                    ref: this._componentRef,
                    style: [
                      y.Z.absoluteFill,
                      n ? (t ? dt.base360grabbing : dt.base360) : dt.base,
                    ],
                  });
                },
              },
            ]),
            r
          );
        })(c.Component),
        dt = y.Z.create(function (e) {
          return {
            base: { cursor: "pointer" },
            base360: { cursor: "grab" },
            base360grabbing: { cursor: "grabbing" },
          };
        });
      const mt = pt;
      var ft = r(76290),
        yt = r(91780),
        ht = y.Z.create(function (e) {
          return {
            buttonContainer: { justifyContent: "center", alignItems: "center" },
          };
        });
      const vt = function (e) {
        var t = e.imageSrc,
          r = e.playerApi,
          n = e.playerState,
          a = e.withPlayButton,
          i = void 0 === a || a,
          o = c.useCallback(
            function (e) {
              null == r || r.play(), null == e || e.stopPropagation();
            },
            [r]
          ),
          l = (0, ft.F)().containerWidth < y.Z.theme.breakpoints.micro;
        if (!(r && n && n.controls && n.controls.isPosterShown)) return null;
        var s = (0, k.sI)(n),
          u = t || n.posterImage,
          p = (0, k.c9)(s);
        return c.createElement(
          se.Z,
          (0, ne.Z)({}, i ? null : { accessibilityLabel: p }, {
            focusable: !i,
            interactiveStyles: null,
            onPress: o,
            style: [y.Z.absoluteFill, ht.buttonContainer],
          }),
          u &&
            c.createElement(f.Z, {
              resizeMode: "cover",
              source: u,
              style: y.Z.absoluteFill,
            }),
          i &&
            c.createElement(yt.Z, {
              accessibilityLabel: p,
              onPress: o,
              size: l ? "small" : "normal",
              type: "video",
            })
        );
      };
      var bt = r(64122),
        Zt = r(99293),
        gt = y.Z.create(function (e) {
          return {
            root: { position: "absolute", top: 0, start: 0, width: "100%" },
            gradientContainer: { padding: e.spaces.space16 },
            flexRow: { alignItems: "center", flexDirection: "row" },
            rightSpacing: { marginEnd: e.spaces.space4 },
          };
        });
      const Et = function (e) {
        var t = e.children;
        return c.createElement(
          u.Z,
          { style: gt.root },
          c.createElement(
            Zt.Z,
            {
              colors: [
                y.Z.theme.colors.translucentBlack77,
                y.Z.theme.colors.transparent,
              ],
              style: gt.gradientContainer,
            },
            c.createElement(
              u.Z,
              { style: gt.flexRow },
              c.Children.toArray(t).map(function (e, t, r) {
                var n = r.length,
                  a = "LinearGradient-children-".concat(t),
                  i = t < n - 1 ? gt.rightSpacing : "";
                return c.createElement(u.Z, { key: a, style: i }, e);
              })
            )
          )
        );
      };
      var _t = r(55793),
        Ct = r(49362),
        Rt = _t.ZP.isMobileOS() && Ct.Z.isTouchSupported(),
        St = Object.freeze({
          A11YHook: "VideoPlayerDefaultUI-A11YHook",
          ControlBar: "VideoPlayerDefaultUI-ControlBar",
          HashtagHighlight: "VideoPlayerDefaultUI-HashtagHighlight",
          Root: "VideoPlayerDefaultUI-Root",
          VideoCTA: "VideoPlayerDefaultUI-VideoCTA",
        });
      function kt(e, t, r) {
        var n = e.isPlaying,
          a = !!e.error,
          i = e.controls.isPosterShown,
          o = a || i;
        if (r) {
          var l = 0 !== t.click.size,
            s = t.touch.has(St.ControlBar);
          return o || (n && !l && !s);
        }
        var c = !t.focused.size && !t.mouseover.has(St.Root),
          u = t.mouseover.size > 1,
          p = 0 !== t.mousemove.size;
        return o || (n && c) || (n && !t.focused.size && !p && !u);
      }
      var wt = r(43646),
        At = r(2486),
        Tt = r(64995),
        Pt = r(25849),
        It = r(17166),
        Lt = r(80409),
        Ot = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, j.Z)(
            "svg",
            (0, m.Z)(
              (0, m.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [K.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: c.createElement(
                  "g",
                  null,
                  c.createElement("path", {
                    d: "M17 13.76V22h4V2h-4v8.24L3 2v20l14-8.24z",
                  })
                ),
              }
            )
          );
        };
      Ot.metadata = { width: 24, height: 24 };
      const Dt = Ot;
      var Mt = r(68646),
        Bt = r(1494),
        xt = y.Z.create(function (e) {
          return {
            thumbnail: {
              backgroundColor: e.colors.translucentBlack77,
              borderRadius: e.borderRadii.small,
              display: "flex",
              overflow: "hidden",
              opacity: 1,
            },
            thumbnailFocused: {
              boxShadow: "0 0 0 "
                .concat(e.borderWidths.medium, " ")
                .concat(e.colors.white),
              outlineStyle: "none",
            },
            countdownTime: {
              paddingHorizontal: e.spaces.space4,
              minWidth: "1em",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontVariant: ["tabular-nums"],
            },
            iconMargin: { marginStart: "0.5em" },
            iconMarginRtl: { marginEnd: "0.5em" },
          };
        });
      const Ft = function (e) {
        var t = e.onClick,
          r = c.useContext(E.Z.PeriodicContext),
          n = r.aspectRatio,
          a = r.playerState,
          i = "rtl" === (0, Bt.Z)().direction;
        if (!a) return null;
        var o = (0, k.Ci)(a);
        if (!o || o.displayType !== w.ak.AD) return null;
        var l = o.durationMs,
          s = l < 7e3,
          d = (s ? l : 5e3) - (o.currentTimeMs || 0),
          m = d > 250,
          y = d < 0,
          v = (0, k.Ov)(o) || 0,
          b = (0, k.us)(o) || 0,
          Z = (s ? b : 5) - v,
          g = (0, B.bl)({ seconds: (0, B.Cf)(Z) });
        return c.createElement(
          se.Z,
          {
            accessibilityLabel: y ? B.DP : g,
            accessibilityRole: "button",
            focusable: !0,
            interactive: !0,
            interactiveStyles: null,
            onClick: y && t ? t : Mt.Z,
            testID: "ControlBar-containerView",
          },
          function (e) {
            return c.createElement(
              c.Fragment,
              null,
              !y &&
                c.createElement(
                  p.Z,
                  { show: m },
                  c.createElement(
                    u.Z,
                    {
                      style: [
                        xt.thumbnail,
                        { flexDirection: i ? "row-reverse" : "row" },
                        e.isFocused && xt.thumbnailFocused,
                      ],
                      testID: "ControlBar-videoThumbnail",
                    },
                    c.createElement(
                      Q.ZP,
                      {
                        color: "white",
                        size: "subtext2",
                        style: xt.countdownTime,
                      },
                      Z
                    ),
                    c.createElement(f.Z, { source: a.posterImage, style: h(n) })
                  )
                ),
              c.createElement(
                p.Z,
                { show: y },
                c.createElement(
                  M.ZP,
                  {
                    focusable: !1,
                    interactivityState: e,
                    pointerEvents: "auto",
                    size: "small",
                    testID: "ControlBar-skipButton",
                    type: "onMediaDominantColorFilled",
                  },
                  c.createElement(
                    Q.ZP,
                    { dir: "ltr", weight: "normal" },
                    B.Be,
                    c.createElement(Dt, {
                      style: i ? xt.iconMarginRtl : xt.iconMargin,
                    })
                  )
                )
              )
            );
          }
        );
      };
      var Nt = "PrerollControlBar-",
        Vt = {
          CAPTIONS: "".concat(Nt, "Captions"),
          FULLSCREEN: "".concat(Nt, "Fullscreen"),
        },
        Wt = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "_parentRef", c.createRef()),
              (0, s.Z)((0, i.Z)(e), "_renderRightContent", function (t) {
                var r = e.props,
                  n = r.playerApi,
                  a = r.playerState;
                if (!n || !a) return null;
                var i = _t.ZP.isIOS();
                return c.createElement(
                  c.Fragment,
                  null,
                  e._renderTimePlayed(),
                  e._renderVolumeControls(n, a),
                  !i &&
                    c.createElement(
                      t,
                      {
                        focus: !0,
                        interactionKey: Vt.FULLSCREEN,
                        interactionTimeoutMs: 0,
                        mouseover: !0,
                      },
                      e._renderFullScreenButton(n, a)
                    )
                );
              }),
              (0, s.Z)((0, i.Z)(e), "_renderActionButton", function (e, t) {
                var r = t.controls,
                  n = t.isPlaying,
                  a = e.pause,
                  i = e.play,
                  o = (0, k.Ci)(t);
                return !o || o.isLive
                  ? null
                  : n || (r && "PLAY_REQUESTED" === r.playState)
                  ? c.createElement(It.Z, {
                      accessibilityLabel: ce.gF,
                      hoverLabelPreferredHorizontalOrientation: "end",
                      icon: c.createElement(ie.Z, null),
                      onPress: a,
                    })
                  : c.createElement(It.Z, {
                      accessibilityLabel: ce.M2,
                      hoverLabelPreferredHorizontalOrientation: "end",
                      icon: c.createElement(le.Z, null),
                      onPress: i,
                    });
              }),
              (0, s.Z)((0, i.Z)(e), "_renderAdText", function () {
                return c.createElement(Lt.Z, null, B.DD);
              }),
              (0, s.Z)((0, i.Z)(e), "_renderTimePlayed", function () {
                return c.createElement(E.o, { periodic: !0 }, function (e) {
                  var t = e.playerState,
                    r = (0, k.Ci)(t),
                    n = (0, k.Ov)(r),
                    a = (0, k.us)(r);
                  return r && "number" == typeof n && a && !r.isLive
                    ? c.createElement(
                        Lt.Z,
                        null,
                        "".concat((0, k.mr)(n), " / ").concat((0, k.mr)(a))
                      )
                    : null;
                });
              }),
              (0, s.Z)((0, i.Z)(e), "_renderVolumeControls", function (t, r) {
                var n = r.isMuted,
                  a = r.volume,
                  i = t.mute,
                  o = t.setVolume,
                  l = t.unmute,
                  s = n ? l : i,
                  u = n ? ce.cm : ce.GS;
                return c.createElement(Tt.Z, {
                  accessibilityLabelIcon: u,
                  accessibilityLabelSlider: ce.Nj,
                  isMuted: n,
                  onMuteToggle: s,
                  onSliderChange: e._setVolumePercent(o),
                  volumePercent: 100 * a,
                });
              }),
              (0, s.Z)((0, i.Z)(e), "_setVolumePercent", function (e) {
                return function (t) {
                  e(t / 100);
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_renderFullScreenButton", function (t, r) {
                var n = r.fullscreen;
                return n.isFullscreen
                  ? c.createElement(It.Z, {
                      accessibilityLabel: ce.iG,
                      hoverLabelPreferredHorizontalOrientation: "start",
                      icon: c.createElement(Ht, {
                        isFullscreen: n.isFullscreen,
                      }),
                      onPress: e._exitFullScreen(t),
                    })
                  : c.createElement(It.Z, {
                      accessibilityLabel: ce.lO,
                      hoverLabelPreferredHorizontalOrientation: "start",
                      icon: c.createElement(Ht, {
                        isFullscreen: n.isFullscreen,
                      }),
                      onPress: e._requestFullScreen(t),
                    });
              }),
              (0, s.Z)((0, i.Z)(e), "_requestFullScreen", function (t) {
                return function () {
                  t.fullScreen(e.props.containerRef);
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_exitFullScreen", function (e) {
                return function () {
                  return e.exitFullScreen();
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_renderSkipAffordance", function () {
                return c.createElement(
                  u.Z,
                  { pointerEvents: "none", style: Ut.skipAffordance },
                  c.createElement(Ft, null)
                );
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this,
                    t = this.props,
                    r = t.displayDismissableControls,
                    n = t.playerApi,
                    a = t.playerState,
                    i = t.skipButton;
                  return n && a
                    ? c.createElement(
                        O.Z.ObserverContext.Consumer,
                        null,
                        function (t) {
                          return c.createElement(
                            u.Z,
                            { ref: e._parentRef, style: Ut.root },
                            c.createElement(Pt.Z, {
                              actionButton: e._renderActionButton(n, a),
                              displayDismissableControls: r,
                              leftContent: e._renderAdText(),
                              rightContent: e._renderRightContent(t),
                              skipButton: i,
                            })
                          );
                        }
                      )
                    : null;
                },
              },
            ]),
            r
          );
        })(c.Component),
        Ut = y.Z.create(function (e) {
          return {
            root: { writingDirection: "ltr", cursor: "auto", width: "100%" },
            skipAffordance: {
              marginStart: e.spaces.space12,
              visibility: "hidden",
            },
          };
        });
      function Ht(e) {
        var t = e.isFullscreen,
          r = (e.style, zt.hidden),
          n = zt.shown;
        return c.createElement(
          c.Fragment,
          null,
          c.createElement(wt.Z, { style: t ? r : n }),
          c.createElement(At.Z, { style: t ? n : r })
        );
      }
      var zt = {
        hidden: { display: "none", height: "1.5em" },
        shown: { display: "block", height: "1.5em" },
      };
      const Gt = Wt;
      var Yt = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "_buildMessage", function (e, t) {
                switch (e) {
                  case w.Eq.watch_now:
                    return t ? (0, B.Pr)({ advertiserName: t }) : B.iX;
                  case w.Eq.shop:
                    return t ? (0, B.LH)({ advertiserName: t }) : B.st;
                  case w.Eq.see_more:
                    return t ? (0, B.SH)({ advertiserName: t }) : B.C5;
                  case w.Eq.go_to:
                    return t ? (0, B._3)({ advertiserName: t }) : B.cB;
                  case w.Eq.visit_site:
                  default:
                    return t ? (0, B.L7)({ advertiserName: t }) : B.PN;
                }
              }),
              (0, s.Z)((0, i.Z)(e), "_handlePress", function (e) {
                return function () {
                  e.callToActionClicked();
                };
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "componentDidMount",
                value: function () {
                  var e = this.props.playerApi;
                  e && e.callToActionImpression();
                },
              },
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.advertiserName,
                    r = e.avatarUri,
                    n = e.ctaType,
                    a = e.ctaUrl,
                    i = e.playerApi;
                  if (!i) return null;
                  var o = this._buildMessage(n, t);
                  return c.createElement(
                    M.ZP,
                    {
                      accessibilityLabel: o,
                      icon: r
                        ? c.createElement(bt.default, {
                            borderColor: "white",
                            borderWidth: "small",
                            size: "medium",
                            uri: r,
                          })
                        : void 0,
                      link: a,
                      onPress: this._handlePress(i),
                      size: "xSmall",
                      style: jt.root,
                      type: "onMediaDominantColorFilled",
                    },
                    o
                  );
                },
              },
            ]),
            r
          );
        })(c.PureComponent),
        jt = y.Z.create(function (e) {
          return {
            root: {
              position: "absolute",
              start: e.spaces.space12,
              top: e.spaces.space12,
            },
          };
        });
      const Kt = Yt;
      var qt = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "state", {
                showControlBar: !1,
                stackedLabels: !1,
              }),
              (0, s.Z)((0, i.Z)(e), "_durationLabelRef", c.createRef()),
              (0, s.Z)((0, i.Z)(e), "_descriptionLabelRef", c.createRef()),
              (0, s.Z)((0, i.Z)(e), "_handleLayout", function () {
                var t,
                  r,
                  n =
                    null === (t = e._durationLabelRef) || void 0 === t
                      ? void 0
                      : t.current,
                  a =
                    null === (r = e._descriptionLabelRef) || void 0 === r
                      ? void 0
                      : r.current;
                n &&
                  a &&
                  n.measure(function (t, r) {
                    a.measure(function (t, n) {
                      r !== n
                        ? e.setState({ stackedLabels: !0 })
                        : e.setState({ stackedLabels: !1 });
                    });
                  });
              }),
              (0, s.Z)((0, i.Z)(e), "_renderPrerollControlBar", function (t) {
                var r = e.props,
                  n = r.containerRef,
                  a = r.onSkip,
                  i = r.playerApi,
                  o = r.playerState;
                if (!i || !o) return null;
                var l = t.Observer,
                  s = t.observed,
                  d = kt(o, s, Rt),
                  m = o.fullscreen.isFullscreen;
                return c.createElement(R.Z, null, function (t) {
                  var r = "rtl" === t.direction;
                  return c.createElement(
                    u.Z,
                    { style: Xt.bottomContentContainer },
                    c.createElement(
                      u.Z,
                      {
                        style: [
                          Xt.bottomContentRow,
                          { flexDirection: r ? "row-reverse" : "row" },
                        ],
                      },
                      c.createElement(
                        u.Z,
                        {
                          style: [
                            Xt.forceFullWidth,
                            { flexDirection: r ? "row-reverse" : "row" },
                          ],
                        },
                        c.createElement(
                          l,
                          { focus: !0, interactionKey: St.A11YHook },
                          c.createElement(u.Z, { focusable: !0 })
                        ),
                        c.createElement(
                          u.Z,
                          { style: Xt.flexExpand },
                          c.createElement(
                            u.Z,
                            {
                              style: [
                                Xt.labelOuterContainerBase,
                                r
                                  ? Xt.labelOuterContainerRtl
                                  : Xt.labelOuterContainerLtr,
                              ],
                            },
                            c.createElement(
                              p.Z,
                              { show: d },
                              c.createElement(
                                u.Z,
                                {
                                  style: [
                                    Xt.bottomContentRow,
                                    {
                                      flexDirection: r ? "row-reverse" : "row",
                                    },
                                    Xt.rowBottomSpace,
                                  ],
                                },
                                e._renderLabels(r)
                              )
                            )
                          ),
                          m
                            ? null
                            : c.createElement(
                                u.Z,
                                {
                                  style: [
                                    Xt.bottomContentRow,
                                    {
                                      flexDirection: r ? "row-reverse" : "row",
                                    },
                                  ],
                                },
                                c.createElement(
                                  u.Z,
                                  {
                                    style: [
                                      Xt.skipThumbnail,
                                      r
                                        ? Xt.skipThumbnailAbsoluteRtl
                                        : Xt.skipThumbnailAbsolute,
                                    ],
                                    testID: Qt.floatSkipThumbnail,
                                  },
                                  c.createElement(Ft, { onClick: a })
                                )
                              ),
                          c.createElement(
                            l,
                            {
                              focus: !0,
                              interactionKey: St.ControlBar,
                              mouseover: !0,
                              touch: !0,
                            },
                            c.createElement(Gt, {
                              containerRef: n,
                              displayDismissableControls: !d,
                              playerApi: i,
                              playerState: o,
                              skipButton: m
                                ? c.createElement(
                                    u.Z,
                                    {
                                      style: [
                                        Xt.skipThumbnail,
                                        r
                                          ? Xt.skipThumbnailRelativeRtl
                                          : Xt.skipThumbnailRelative,
                                      ],
                                      testID: Qt.inlineSkipThumbnail,
                                    },
                                    c.createElement(Ft, { onClick: a })
                                  )
                                : null,
                            })
                          )
                        )
                      )
                    )
                  );
                });
              }),
              (0, s.Z)(
                (0, i.Z)(e),
                "_renderWithIntentionContext",
                function (t) {
                  var r = e.props,
                    n = r.playerApi,
                    a = r.playerState;
                  if (!n || !a) return null;
                  var i = (0, k.Ci)(a),
                    o = null == i ? void 0 : i.advertiserProfileImageUrl,
                    l = null == i ? void 0 : i.advertiserName,
                    s = null == i ? void 0 : i.cta;
                  return c.createElement(
                    c.Fragment,
                    null,
                    s
                      ? c.createElement(Kt, {
                          advertiserName: l,
                          avatarUri: o,
                          ctaType: s.type,
                          ctaUrl: s.url,
                          playerApi: n,
                        })
                      : c.createElement(
                          Et,
                          null,
                          o &&
                            c.createElement(bt.default, {
                              accessibilityHidden: !0,
                              borderColor: "white",
                              borderWidth: "small",
                              focusable: !1,
                              size: "medium",
                              uri: o,
                            }),
                          l &&
                            c.createElement(
                              Q.ZP,
                              { color: "white", weight: "bold" },
                              l
                            )
                        ),
                    e._renderPrerollControlBar(t)
                  );
                }
              ),
              (0, s.Z)((0, i.Z)(e), "_renderLabels", function (t) {
                return c.createElement(E.o, { periodic: !0 }, function (r) {
                  var n = r.playerState,
                    a = (0, k.Ci)(n),
                    i = (0, k.us)(a),
                    o = (0, k.Ov)(a) || 0,
                    l = i ? i - o : null,
                    s = [
                      Xt.labelContainerBase,
                      t ? Xt.labelContainerRtl : Xt.labelContainerLtr,
                    ],
                    p = [
                      te.borderRadiusLeft,
                      e.state.stackedLabels && te.borderRadiusRight,
                    ],
                    d = [
                      te.borderRadiusRight,
                      e.state.stackedLabels && te.borderRadiusLeft,
                    ],
                    m =
                      a && "number" == typeof l && !a.isLive
                        ? c.createElement(
                            u.Z,
                            { ref: e._durationLabelRef },
                            c.createElement(
                              $.ZP,
                              {
                                key: "PrerollVideoOverlay-DurationLabel",
                                style: [
                                  te.label,
                                  t ? Xt.labelSpaceLeft : te.spaceRight,
                                  e.state.stackedLabels && Xt.labelBottomSpace,
                                ].concat((0, Y.Z)(t ? d : p)),
                              },
                              c.createElement(
                                Q.ZP,
                                { numberOfLines: 1 },
                                (0, k.mr)(l)
                              )
                            )
                          )
                        : null,
                    f = c.createElement(
                      u.Z,
                      { ref: e._descriptionLabelRef },
                      c.createElement(
                        $.ZP,
                        {
                          key: "PrerollVideoOverlay-DescriptionLabel",
                          style: [
                            te.label,
                            t ? Xt.labelSpaceLeft : te.spaceRight,
                          ].concat((0, Y.Z)(t ? p : d)),
                        },
                        c.createElement(Q.ZP, { numberOfLines: 1 }, B.DD)
                      )
                    );
                  return c.createElement(
                    u.Z,
                    {
                      onLayout: e._handleLayout,
                      pointerEvents: "none",
                      style: s,
                    },
                    m,
                    f
                  );
                });
              }),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.playerApi,
                    r = e.playerState;
                  return t && r
                    ? c.createElement(
                        O.Z.Context.Consumer,
                        null,
                        this._renderWithIntentionContext
                      )
                    : null;
                },
              },
            ]),
            r
          );
        })(c.Component),
        Xt = y.Z.create(function (e) {
          return {
            bottomContentContainer: {
              flexWrap: "wrap",
              position: "absolute",
              bottom: 0,
              width: "100%",
            },
            bottomContentRow: {
              alignItems: "flex-end",
              flexWrap: "nowrap",
              flexGrow: 1,
              flexShrink: 0,
              justifyContent: "space-between",
              width: "100%",
            },
            rowBottomSpace: { marginBottom: e.spaces.space12 },
            forceFullWidth: { width: "100%" },
            labelOuterContainerBase: {
              flexWrap: "wrap",
              position: "absolute",
              bottom: 0,
              maxWidth: "65%",
            },
            labelOuterContainerLtr: { flexDirection: "row", start: 0 },
            labelOuterContainerRtl: { flexDirection: "row-reverse", end: 0 },
            labelBottomSpace: { marginBottom: e.spaces.space2 },
            labelContainerBase: {
              justifyContent: "flex-start",
              flexWrap: "wrap",
              flexGrow: 1,
              flexShrink: 1,
              flexBasis: "auto",
            },
            labelContainerLtr: {
              flexDirection: "row",
              marginStart: e.spaces.space12,
            },
            labelContainerRtl: {
              flexDirection: "row-reverse",
              marginEnd: e.spaces.space12,
            },
            labelSpaceLeft: { marginStart: e.spaces.space2 },
            skipThumbnail: {
              flexGrow: 0,
              flexShrink: 0,
              flexBasis: "auto",
              alignItems: "flex-end",
            },
            skipThumbnailRelative: {
              marginBottom: e.spaces.space12,
              marginEnd: e.spaces.space12,
            },
            skipThumbnailAbsolute: {
              position: "absolute",
              bottom: e.spaces.space12,
              end: e.spaces.space12,
              maxWidth: "35%",
            },
            skipThumbnailRelativeRtl: {
              marginBottom: e.spaces.space12,
              marginStart: e.spaces.space12,
            },
            skipThumbnailAbsoluteRtl: {
              position: "absolute",
              bottom: e.spaces.space12,
              start: e.spaces.space12,
              maxWidth: "35%",
            },
            flexExpand: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
            flexWrap: { flexWrap: "wrap", justifyContent: "space-between" },
            hidden: { visibility: "hidden" },
          };
        }),
        Qt = {
          floatSkipThumbnail: "float-SkipThumbnail",
          inlineSkipThumbnail: "inline-SkipThumbnail",
        };
      const $t = qt;
      var Jt = C().f2d4e6f2,
        er = (function (e) {
          (0, o.Z)(r, e);
          var t = (0, l.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
              o[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(o))),
              (0, s.Z)((0, i.Z)(e), "_createWatchAgainHandler", function (t) {
                return function (r) {
                  var n = e.props,
                    a = n.onScribeEvent,
                    i = n.playerApi;
                  r.stopPropagation(),
                    a && a({ namespace: { element: t, action: "click" } }),
                    i && i.replay();
                };
              }),
              (0, s.Z)(
                (0, i.Z)(e),
                "_handleOnPress",
                e._createWatchAgainHandler("watch_again_button")
              ),
              (0, s.Z)(
                (0, i.Z)(e),
                "_handleOnClick",
                e._createWatchAgainHandler("watch_again_overlay")
              ),
              e
            );
          }
          return (
            (0, a.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props.playerState;
                  return e && e.tracksFinished
                    ? c.createElement(
                        u.Z,
                        { onClick: this._handleOnClick, style: tr.overlay },
                        c.createElement(
                          M.ZP,
                          {
                            accessibilityLabel: Jt,
                            onPress: this._handleOnPress,
                            type: "onMediaDominantColorFilled",
                          },
                          Jt
                        )
                      )
                    : null;
                },
              },
            ]),
            r
          );
        })(c.PureComponent),
        tr = y.Z.create(function (e) {
          return {
            overlay: (0, m.Z)(
              (0, m.Z)({}, y.Z.absoluteFillObject),
              {},
              {
                backgroundColor: y.Z.theme.colors.translucentBlack30,
                alignItems: "center",
                justifyContent: "center",
              }
            ),
          };
        });
      const rr = (function (e) {
        (0, o.Z)(r, e);
        var t = (0, l.Z)(r);
        function r() {
          var e;
          (0, n.Z)(this, r);
          for (var a = arguments.length, o = new Array(a), l = 0; l < a; l++)
            o[l] = arguments[l];
          return (
            (e = t.call.apply(t, [this].concat(o))),
            (0, s.Z)((0, i.Z)(e), "state", { wasPrerollSkipped: !1 }),
            (0, s.Z)((0, i.Z)(e), "_renderVideoPlayer", function (t) {
              var r,
                n = e.props,
                a = n.playerApi,
                i = n.playerState,
                o = n.poster,
                l = n.useKeyboardShortcuts;
              if (!a || !i) return null;
              var s = (0, k.Ci)(i),
                u = (null == s ? void 0 : s.contentType) === w.wF.GIF,
                p =
                  (null == s ? void 0 : s.displayType) === w.ak.AD &&
                  (null == s ? void 0 : s.playbackCompleted),
                d =
                  null === (r = i.errorInfo) || void 0 === r
                    ? void 0
                    : r.adFailed,
                m =
                  (null == s ? void 0 : s.displayType) === w.ak.AD &&
                  (null == s ? void 0 : s.useRedesignedPrerollUx);
              return m && (e.state.wasPrerollSkipped || p || d)
                ? c.createElement(E.o, null, function (t) {
                    var r = t.aspectRatio,
                      n = o || i.posterImage;
                    return c.createElement(g, {
                      aspectRatio: r,
                      imageSrc: n,
                      onTransitionComplete:
                        e._handleTransitionAnimationComplete,
                    });
                  })
                : m
                ? e._renderVideo(t, !0)
                : c.createElement(
                    G,
                    { enabled: !u && !!l, playerApi: a, playerState: i },
                    c.createElement(
                      P,
                      { playerState: i },
                      e._renderVideo(t, !1)
                    )
                  );
            }),
            (0, s.Z)((0, i.Z)(e), "_renderVideo", function (t, r) {
              var n,
                a,
                i = e.props,
                o = i.accessibilityLabel,
                l = i.containerRef,
                s = i.customControlBarIcon,
                d = i.fullscreenAdsDisabledOnIOS,
                m = i.guestsState,
                f = i.includeDisputeLinkInCopyrightErrorMessage,
                y = i.onScribeEvent,
                h = i.playerApi,
                v = i.playerDisplayOptions,
                b = i.playerState,
                Z = i.poster,
                g = i.shouldShowAltLabel,
                E = i.showWatchAgain;
              if (!h || !b) return null;
              var _ = t.Observer,
                C = kt(b, t.observed, Rt),
                R = !!b.error,
                S = (0, k.Ci)(b),
                A = (null == S ? void 0 : S.contentType) === w.wF.GIF,
                T =
                  "PLAY_REQUESTED" !==
                  (null === (n = b.controls) || void 0 === n
                    ? void 0
                    : n.playState),
                P = E && b.tracksFinished,
                I = C && b.isPreview,
                O = !(!C || null == S || !S.isLive),
                D = g ? o : void 0,
                M = !(null != v && v.hideLeftBadges) && (!!D || A || I || O),
                B = !(null != v && v.hideRightBadges) && C,
                x = I || !C,
                F = !(null != v && v.hidePosterImage),
                N =
                  null === (a = b.controls) || void 0 === a
                    ? void 0
                    : a.isPosterShown;
              return c.createElement(
                _,
                {
                  click: !0,
                  interactionKey: St.Root,
                  mousemove: !0,
                  mouseover: !0,
                },
                R
                  ? null
                  : c.createElement(
                      c.Fragment,
                      null,
                      c.createElement(mt, {
                        hideControls: C,
                        isTouchOnlyUI: Rt,
                        playerApi: h,
                        playerDisplayOptions: v,
                        playerState: b,
                      }),
                      F &&
                        !P &&
                        c.createElement(vt, {
                          imageSrc: Z,
                          playerApi: h,
                          playerState: b,
                          withPlayButton: T,
                        }),
                      c.createElement(Ie, { playerState: b }),
                      r
                        ? c.createElement($t, {
                            containerRef: l,
                            onSkip: e._handleSkip,
                            playerApi: h,
                            playerState: b,
                          })
                        : c.createElement(
                            c.Fragment,
                            null,
                            !A &&
                              E &&
                              c.createElement(er, {
                                onScribeEvent: y,
                                playerApi: h,
                                playerState: b,
                              }),
                            c.createElement(st, {
                              guestsState: m,
                              playerState: b,
                            }),
                            !A &&
                              c.createElement(
                                _,
                                {
                                  focus: !0,
                                  interactionKey: St.VideoCTA,
                                  mouseover: !0,
                                },
                                c.createElement(
                                  p.Z,
                                  { show: !C },
                                  c.createElement(U, {
                                    playerApi: h,
                                    playerState: b,
                                  })
                                )
                              ),
                            !A &&
                              !N &&
                              c.createElement(
                                c.Fragment,
                                null,
                                c.createElement(
                                  _,
                                  { focus: !0, interactionKey: St.A11YHook },
                                  c.createElement(u.Z, { focusable: !0 })
                                ),
                                c.createElement(
                                  _,
                                  {
                                    focus: !0,
                                    interactionKey: St.ControlBar,
                                    mouseover: !0,
                                    touch: !0,
                                  },
                                  c.createElement(L.Z, {
                                    containerRef: l,
                                    customControlBarIcon: s,
                                    fullscreenAdsDisabledOnIOS: d,
                                    hideControls: C,
                                    playerApi: h,
                                    playerState: b,
                                    publisherDisplayName:
                                      null == S
                                        ? void 0
                                        : S.publisherDisplayName,
                                    publisherProfileImageUrl:
                                      null == S
                                        ? void 0
                                        : S.publisherProfileImageUrl,
                                    showScrubber:
                                      "ad" !==
                                        (null == S ? void 0 : S.displayType) &&
                                      !(null != S && S.isLive),
                                  })
                                )
                              ),
                            c.createElement(
                              p.Z,
                              { show: M },
                              c.createElement(we, {
                                mediaAccessibilityLabel: D,
                                playerApi: h,
                                playerDisplayOptions: v,
                                playerState: b,
                                position: "left",
                              })
                            ),
                            c.createElement(
                              p.Z,
                              { show: B },
                              c.createElement(we, {
                                playerApi: h,
                                playerDisplayOptions: v,
                                playerState: b,
                                position: "right",
                              })
                            ),
                            c.createElement(
                              p.Z,
                              { show: x },
                              c.createElement(we, {
                                playerApi: h,
                                playerDisplayOptions: v,
                                playerState: b,
                                position: "topRight",
                              })
                            )
                          )
                    ),
                c.createElement(
                  p.Z,
                  { show: R },
                  R &&
                    c.createElement(xe, {
                      imageSrc: Z,
                      includeDisputeLinkInCopyrightErrorMessage: f,
                      playerApi: h,
                      playerState: b,
                    })
                )
              );
            }),
            (0, s.Z)((0, i.Z)(e), "_handleSkip", function () {
              var t = e.props.playerApi;
              t && t.pause(), e.setState({ wasPrerollSkipped: !0 });
            }),
            (0, s.Z)(
              (0, i.Z)(e),
              "_handleTransitionAnimationComplete",
              function () {
                var t = e.props.playerApi;
                t && t.nextTrack();
              }
            ),
            e
          );
        }
        return (
          (0, a.Z)(r, [
            {
              key: "render",
              value: function () {
                var e = this.props,
                  t = e.playerApi,
                  r = e.playerState;
                return t && r
                  ? c.createElement(
                      O.Z,
                      null,
                      c.createElement(
                        O.Z.Context.Consumer,
                        null,
                        this._renderVideoPlayer
                      )
                    )
                  : null;
              },
            },
          ]),
          r
        );
      })(c.PureComponent);
    },
  },
]);
