"use strict";
(self.webpackChunkembed_iframe = self.webpackChunkembed_iframe || []).push([
  [9935],
  {
    11565: (e, t, n) => {
      n.d(t, { Z: () => c });
      var r = n(1413),
        a = n(29439),
        o = n(67294),
        i = {
          transitionDuration: "250ms",
          transitionProperty: "opacity, height",
          transitionTimingFunction: "ease",
          willChange: "opacity",
        };
      function c(e) {
        var t = e.children,
          n = e.show,
          c = o.useState(!n),
          l = (0, a.Z)(c, 2),
          s = l[0],
          u = l[1];
        return (
          o.useEffect(
            function () {
              n && s && u(!1);
            },
            [s, n]
          ),
          o.useMemo(
            function () {
              var e = (0, r.Z)((0, r.Z)({}, i), {}, { opacity: n ? 1 : 0 });
              return o.createElement(
                "div",
                {
                  onTransitionEnd: function (e) {
                    n || s || u(!0);
                  },
                  style: e,
                },
                s ? null : t
              );
            },
            [t, n, s]
          )
        );
      }
    },
    86815: (e, t, n) => {
      n.d(t, { Z: () => q });
      var r = n(1413),
        a = n(45987),
        o = n(67294),
        i = n(87462),
        c = n(29439),
        l = n(15671),
        s = n(43144),
        u = n(97326),
        d = n(60136),
        h = n(98557),
        p = n(4942),
        m =
          (n(41830),
          n(50886),
          n(68932),
          n(60228),
          n(12826),
          n(34338),
          n(38077),
          n(77049),
          n(21694),
          n(76801),
          n(43843),
          n(73935)),
        v = n(81123),
        b = {
          centroidDimension: function (e, t, n, r) {
            var a = e.touchBank,
              o = 0,
              i = 0,
              c =
                1 === e.numberActiveTouches
                  ? e.touchBank[e.indexOfSingleActiveTouch]
                  : null;
            if (null !== c)
              c.touchActive &&
                c.currentTimeStamp > t &&
                ((o +=
                  r && n
                    ? c.currentPageX
                    : r && !n
                    ? c.currentPageY
                    : !r && n
                    ? c.previousPageX
                    : c.previousPageY),
                (i = 1));
            else
              for (var l = 0; l < a.length; l++) {
                var s = a[l];
                null != s &&
                  s.touchActive &&
                  s.currentTimeStamp >= t &&
                  ((o +=
                    r && n
                      ? s.currentPageX
                      : r && !n
                      ? s.currentPageY
                      : !r && n
                      ? s.previousPageX
                      : s.previousPageY),
                  i++);
              }
            return i > 0 ? o / i : b.noCentroid;
          },
          currentCentroidXOfTouchesChangedAfter: function (e, t) {
            return b.centroidDimension(e, t, !0, !0);
          },
          currentCentroidYOfTouchesChangedAfter: function (e, t) {
            return b.centroidDimension(e, t, !1, !0);
          },
          previousCentroidXOfTouchesChangedAfter: function (e, t) {
            return b.centroidDimension(e, t, !0, !1);
          },
          previousCentroidYOfTouchesChangedAfter: function (e, t) {
            return b.centroidDimension(e, t, !1, !1);
          },
          currentCentroidX: function (e) {
            return b.centroidDimension(e, 0, !0, !0);
          },
          currentCentroidY: function (e) {
            return b.centroidDimension(e, 0, !1, !0);
          },
          noCentroid: -1,
        };
      const f = b;
      var y = f.currentCentroidXOfTouchesChangedAfter,
        Z = f.currentCentroidYOfTouchesChangedAfter,
        g = f.previousCentroidXOfTouchesChangedAfter,
        S = f.previousCentroidYOfTouchesChangedAfter,
        _ = f.currentCentroidX,
        k = f.currentCentroidY,
        w = {
          _initializeGestureState: function (e) {
            (e.moveX = 0),
              (e.moveY = 0),
              (e.x0 = 0),
              (e.y0 = 0),
              (e.dx = 0),
              (e.dy = 0),
              (e.vx = 0),
              (e.vy = 0),
              (e.numberActiveTouches = 0),
              (e._accountsForMovesUpTo = 0);
          },
          _updateGestureStateOnMove: function (e, t) {
            (e.numberActiveTouches = t.numberActiveTouches),
              (e.moveX = y(t, e._accountsForMovesUpTo)),
              (e.moveY = Z(t, e._accountsForMovesUpTo));
            var n = e._accountsForMovesUpTo,
              r = g(t, n),
              a = y(t, n),
              o = S(t, n),
              i = Z(t, n),
              c = e.dx + (a - r),
              l = e.dy + (i - o),
              s = t.mostRecentTimeStamp - e._accountsForMovesUpTo;
            (e.vx = (c - e.dx) / s),
              (e.vy = (l - e.dy) / s),
              (e.dx = c),
              (e.dy = l),
              (e._accountsForMovesUpTo = t.mostRecentTimeStamp);
          },
          create: function (e) {
            var t = { handle: null, shouldCancelClick: !1, timeout: null },
              n = {
                stateID: Math.random(),
                moveX: 0,
                moveY: 0,
                x0: 0,
                y0: 0,
                dx: 0,
                dy: 0,
                vx: 0,
                vy: 0,
                numberActiveTouches: 0,
                _accountsForMovesUpTo: 0,
              };
            return {
              panHandlers: {
                onStartShouldSetResponder: function (t) {
                  return (
                    null != e.onStartShouldSetPanResponder &&
                    e.onStartShouldSetPanResponder(t, n)
                  );
                },
                onMoveShouldSetResponder: function (t) {
                  return (
                    null != e.onMoveShouldSetPanResponder &&
                    e.onMoveShouldSetPanResponder(t, n)
                  );
                },
                onStartShouldSetResponderCapture: function (t) {
                  return (
                    1 === t.nativeEvent.touches.length &&
                      w._initializeGestureState(n),
                    (n.numberActiveTouches =
                      t.touchHistory.numberActiveTouches),
                    null != e.onStartShouldSetPanResponderCapture &&
                      e.onStartShouldSetPanResponderCapture(t, n)
                  );
                },
                onMoveShouldSetResponderCapture: function (t) {
                  var r = t.touchHistory;
                  return (
                    n._accountsForMovesUpTo !== r.mostRecentTimeStamp &&
                    (w._updateGestureStateOnMove(n, r),
                    !!e.onMoveShouldSetPanResponderCapture &&
                      e.onMoveShouldSetPanResponderCapture(t, n))
                  );
                },
                onResponderGrant: function (r) {
                  return (
                    t.handle || (t.handle = v.Z.createInteractionHandle()),
                    t.timeout &&
                      (function (e) {
                        clearTimeout(e.timeout);
                      })(t),
                    (t.shouldCancelClick = !0),
                    (n.x0 = _(r.touchHistory)),
                    (n.y0 = k(r.touchHistory)),
                    (n.dx = 0),
                    (n.dy = 0),
                    e.onPanResponderGrant && e.onPanResponderGrant(r, n),
                    null == e.onShouldBlockNativeResponder ||
                      e.onShouldBlockNativeResponder(r, n)
                  );
                },
                onResponderReject: function (r) {
                  R(t, e.onPanResponderReject, r, n);
                },
                onResponderRelease: function (r) {
                  R(t, e.onPanResponderRelease, r, n),
                    C(t),
                    w._initializeGestureState(n);
                },
                onResponderStart: function (t) {
                  var r = t.touchHistory;
                  (n.numberActiveTouches = r.numberActiveTouches),
                    e.onPanResponderStart && e.onPanResponderStart(t, n);
                },
                onResponderMove: function (t) {
                  var r = t.touchHistory;
                  n._accountsForMovesUpTo !== r.mostRecentTimeStamp &&
                    (w._updateGestureStateOnMove(n, r),
                    e.onPanResponderMove && e.onPanResponderMove(t, n));
                },
                onResponderEnd: function (r) {
                  var a = r.touchHistory;
                  (n.numberActiveTouches = a.numberActiveTouches),
                    R(t, e.onPanResponderEnd, r, n);
                },
                onResponderTerminate: function (r) {
                  R(t, e.onPanResponderTerminate, r, n),
                    C(t),
                    w._initializeGestureState(n);
                },
                onResponderTerminationRequest: function (t) {
                  return (
                    null == e.onPanResponderTerminationRequest ||
                    e.onPanResponderTerminationRequest(t, n)
                  );
                },
                onClickCapture: function (e) {
                  !0 === t.shouldCancelClick &&
                    (e.stopPropagation(), e.preventDefault());
                },
              },
              getInteractionHandle: function () {
                return t.handle;
              },
            };
          },
        };
      function R(e, t, n, r) {
        e.handle && (v.Z.clearInteractionHandle(e.handle), (e.handle = null)),
          t && t(n, r);
      }
      function C(e) {
        e.timeout = setTimeout(function () {
          e.shouldCancelClick = !1;
        }, 250);
      }
      const T = w;
      var E = n(67177),
        L = n(86034),
        P = n(82167),
        x = n(90447),
        M = n(86953),
        D = n(40830),
        B = n(2883),
        A = n(64123),
        I = n(97490),
        H = n(5352),
        z = n(57869);
      const O = (0, n(6378).Z)({
        palette: z.CV.light,
        key: "light-blue-normal",
        highContrastEnabled: !1,
        chirpFontEnabled: !1,
        scale: "normal",
      });
      var V = Object.freeze({ START: "start", END: "end" }),
        F = O.spaces.space16,
        W = O.spacesPx.space16,
        N = O.spaces.space32,
        K = (O.spacesPx.space32 - W) / 2,
        G = (function (e) {
          (0, d.Z)(n, e);
          var t = (0, h.Z)(n);
          function n(e, r) {
            var a;
            return (
              (0, l.Z)(this, n),
              (a = t.call(this, e, r)),
              (0, p.Z)((0, u.Z)(a), "_sliderVisibleLength", 1),
              (0, p.Z)((0, u.Z)(a), "_activeThumb", null),
              (0, p.Z)((0, u.Z)(a), "_keyPressValueDelta", 1),
              (0, p.Z)((0, u.Z)(a), "_renderInteractiveMarkers", function (e) {
                var t = e.cssColor,
                  n = e.dimmedBackgroundColorStyle,
                  r = e.positionStyleDirection,
                  i = e.solidBackgroundColorStyle,
                  c = D.Z.generate({
                    backgroundColor: A.Z.theme.colors.transparent,
                    color: t,
                  }),
                  l = a._shouldOverrideRTL(),
                  s = a._getThumbButtonStyles(l),
                  u = a._getMarkers(r, i, n);
                return o.createElement(
                  o.Fragment,
                  null,
                  u.map(function (e) {
                    return o.createElement(
                      B.Z,
                      {
                        accessibilityRole: "none",
                        hoverLabel: e.hoverLabel
                          ? { label: e.hoverLabel }
                          : void 0,
                        interactiveStyles: c,
                        key: e.value,
                        style: [s, e.style],
                      },
                      o.createElement(E.Z, {
                        style: [U.markerThumb, e.thumbStyle],
                      })
                    );
                  })
                );
              }),
              (0, p.Z)((0, u.Z)(a), "_renderIcon", function (e) {
                var t = a.props,
                  n = t.endThumbLabel,
                  r = t.isVertical,
                  i = t.maxIcon,
                  c = t.minIcon,
                  l = t.startThumbLabel;
                if (!c && !i) return null;
                var s = e ? (r ? i : c) : r ? c : i,
                  u = e ? U.maxIconVerticalMargin : U.minIconVerticalMargin,
                  d = e
                    ? U.minIconHorizontalMarginOverrideRTL
                    : U.maxIconHorizontalMarginOverrideRTL,
                  h = a._shouldOverrideRTL()
                    ? d
                    : e
                    ? U.minIconHorizontalMargin
                    : U.maxIconHorizontalMargin,
                  p = [
                    r ? u : h,
                    r || (!l && !n) ? null : U.horizontalIconWithThumbLabel,
                  ];
                return o.createElement(E.Z, { style: p }, s);
              }),
              (0, p.Z)((0, u.Z)(a), "_renderThumb", function (e, t) {
                var n = t.isTrackHovered,
                  r = t.solidBackgroundColorStyle,
                  i = a.props,
                  l = i.hoverLabels,
                  s = i.startThumbAccessibilityLabel,
                  u = i.startThumbAccessibilityLabelValueText,
                  d = i.endThumbAccessibilityLabel,
                  h = i.endThumbAccessibilityLabelValueText,
                  p = i.min,
                  m = i.max,
                  v = (0, c.Z)(i.value, 2),
                  b = v[0],
                  f = v[1],
                  y = i.color,
                  Z = i.withHidingThumb,
                  g = i.isVertical,
                  S = i.startThumbLabel,
                  _ = i.endThumbLabel,
                  k = i.onDarkBackground,
                  w = i.isSingleSlider,
                  R = i.disabled;
                if (w && e) return null;
                var C = e ? u : h,
                  T = e ? s : d,
                  P = e ? b : f,
                  x = a._shouldOverrideRTL(),
                  M = A.Z.theme.colors[y],
                  I = D.Z.generate({
                    backgroundColor: A.Z.theme.colors.transparent,
                    color: M,
                  }),
                  H = g ? "bottom" : x ? "end" : "start",
                  z =
                    (a.state.focusedThumb || a._activeThumb) ===
                    (e ? V.START : V.END),
                  O = a._isRTL(),
                  F = Z && !n && !z,
                  W = a._getThumbButtonStyles(x),
                  N = a._getPositionStyleForValue({
                    value: P,
                    positionStyleDirection: H,
                  }).positionStyle,
                  K = e ? S : _,
                  G = e
                    ? a._handleFocusRingGainedStart
                    : a._handleFocusRingGainedEnd;
                return o.createElement(
                  B.Z,
                  {
                    accessibilityLabel: T,
                    accessibilityRole: "adjustable",
                    accessibilityValueMax: m,
                    accessibilityValueMin: p,
                    accessibilityValueNow: P,
                    accessibilityValueText: C || P.toString(),
                    focusable: !R,
                    hoverLabel: l ? { label: l[P] } : void 0,
                    interactive: !R,
                    interactiveStyles: I,
                    onFocusRingGained: G,
                    onFocusRingLost: a._handleFocusRingLost,
                    onKeyUp: a._handleKeyUp,
                    onMouseDown: a._handleMouseDown,
                    ref: a._handleThumbRef(e),
                    style: [W, N],
                  },
                  o.createElement(E.Z, {
                    style: [U.thumb, F && U.thumbHidden, z && U.thumbActive, r],
                  }),
                  K
                    ? o.createElement(
                        L.ZP,
                        {
                          color: k ? "white" : void 0,
                          size: "subtext2",
                          style: [
                            U.thumbLabel,
                            O ? U.thumbLabelLeftRTL : U.thumbLabelLeft,
                          ],
                        },
                        K
                      )
                    : null
                );
              }),
              (0, p.Z)((0, u.Z)(a), "_getPositionStyleForValue", function (e) {
                var t = e.positionStyleDirection,
                  n = e.value,
                  r = a.props,
                  o = r.max,
                  i = r.min,
                  c = (n - i) / (o - i),
                  l = {};
                return (
                  (l[t] = "calc("
                    .concat(100 * c, "% - ")
                    .concat(F, " * ")
                    .concat(c, ")")),
                  { valuePosition: c, positionStyle: l }
                );
              }),
              (0, p.Z)((0, u.Z)(a), "_markerValueIsInsideRange", function (e) {
                var t = a.props.value,
                  n = (0, c.Z)(t, 2),
                  r = n[0],
                  o = n[1];
                return e >= r && e <= o;
              }),
              (0, p.Z)((0, u.Z)(a), "_getThumbButtonStyles", function (e) {
                var t = a.props,
                  n = t.disabled,
                  r = t.isVertical;
                return [
                  U.thumbButton,
                  r
                    ? U.verticalThumbButton
                    : e
                    ? U.horizontalThumbButtonOverrideRTL
                    : U.horizontalThumbButton,
                  n && U.thumbButtonDisabled,
                ];
              }),
              (0, p.Z)((0, u.Z)(a), "_shouldOverrideRTL", function () {
                return a._isLanguageRTL() && a.props.keepLTR;
              }),
              (0, p.Z)((0, u.Z)(a), "_isLanguageRTL", function () {
                return "rtl" === a.props.languageWritingDirection;
              }),
              (0, p.Z)((0, u.Z)(a), "_isRTL", function () {
                return a._isLanguageRTL() && !a.props.keepLTR;
              }),
              (0, p.Z)((0, u.Z)(a), "_handleRootRef", function (e) {
                e &&
                  (a._removeTouchMoveToScrollListener &&
                    a._removeTouchMoveToScrollListener(),
                  (a._removeTouchMoveToScrollListener = (0, I.O)(
                    e,
                    a._handleTouchMoveToScroll,
                    !1
                  )));
              }),
              (0, p.Z)((0, u.Z)(a), "_handleThumbRef", function (e) {
                return function (t) {
                  a._removeHandlerIfExists(
                    e,
                    e ? a._startThumbRef : a._endThumbRef
                  ),
                    e ? (a._startThumbRef = t) : (a._endThumbRef = t);
                  var n = m.findDOMNode(t);
                  n &&
                    (e
                      ? ((a._existingKeyDownStartHandler = a._handleKeyDown(e)),
                        n.addEventListener(
                          "keydown",
                          a._existingKeyDownStartHandler
                        ))
                      : ((a._existingKeyDownEndHandler = a._handleKeyDown(e)),
                        n.addEventListener(
                          "keydown",
                          a._existingKeyDownEndHandler
                        )));
                };
              }),
              (0, p.Z)((0, u.Z)(a), "_removeHandlerIfExists", function (e, t) {
                if (t) {
                  var n = m.findDOMNode(t);
                  if (n) {
                    var r = e
                      ? a._existingKeyDownStartHandler
                      : a._existingKeyDownEndHandler;
                    n.removeEventListener("keydown", r);
                  }
                }
              }),
              (0, p.Z)((0, u.Z)(a), "_existingKeyDownStartHandler", null),
              (0, p.Z)((0, u.Z)(a), "_existingKeyDownEndHandler", null),
              (0, p.Z)((0, u.Z)(a), "_handleLayout", function (e) {
                var t = a.props.isVertical;
                a._sliderVisibleLength =
                  e.nativeEvent.layout[t ? "height" : "width"];
              }),
              (0, p.Z)((0, u.Z)(a), "_resetKeyPressValueDelta", function () {
                var e = a.props,
                  t = e.max,
                  n = e.min,
                  r = e.step;
                a._keyPressValueDelta =
                  "number" == typeof r ? r : 0.001 * (t - n);
              }),
              (0, p.Z)((0, u.Z)(a), "_handleKeyUp", function (e) {
                a._resetKeyPressValueDelta();
              }),
              (0, p.Z)((0, u.Z)(a), "_handleKeyDown", function (e) {
                return function (t) {
                  var n = a.props,
                    r = n.keyboardStep,
                    o = n.max,
                    i = n.min,
                    l = n.step,
                    s = n.value,
                    u = (0, c.Z)(s, 2),
                    d = u[0],
                    h = u[1],
                    p = e ? d : h,
                    m = t.altKey,
                    v = t.ctrlKey,
                    b = t.metaKey;
                  if (!(m || v || b)) {
                    var f = a._isRTL(),
                      y =
                        t.key === H.Z.ArrowUp ||
                        t.key === (f ? H.Z.ArrowLeft : H.Z.ArrowRight),
                      Z =
                        t.key === H.Z.ArrowDown ||
                        t.key === (f ? H.Z.ArrowRight : H.Z.ArrowLeft);
                    if (y || Z) {
                      var g = s;
                      if (r) g = a._normalizeValue(p + r * (y ? 1 : -1));
                      else {
                        var S = 0.05 * (o - i);
                        "number" == typeof l && S < l && (S = l);
                        var _ =
                          Math.min(a._keyPressValueDelta, S) * (y ? 1 : -1);
                        (a._keyPressValueDelta *= 1.4),
                          (g = a._normalizeValue(p + _));
                      }
                      a._triggerChange(e, g),
                        (g !== i && g !== o) || a._resetKeyPressValueDelta(),
                        t.preventDefault();
                    }
                  }
                };
              }),
              (0, p.Z)((0, u.Z)(a), "_handleMouseDown", function (e) {
                e.preventDefault();
              }),
              (0, p.Z)((0, u.Z)(a), "_normalizeValue", function (e) {
                var t = a.props,
                  n = t.max,
                  r = t.min,
                  o = a._roundToMultipleOfStep(e);
                return Math.max(r, Math.min(o, n));
              }),
              (0, p.Z)((0, u.Z)(a), "_roundToMultipleOfStep", function (e) {
                var t = a.props.step;
                return "number" == typeof t ? t * Math.round(e / t) : e;
              }),
              (0, p.Z)((0, u.Z)(a), "_triggerChange", function (e, t) {
                (0, a.props.onChange)(a._getNewRangeValues(e, t), e);
              }),
              (0, p.Z)((0, u.Z)(a), "_getNewRangeValues", function (e, t) {
                var n = a.props.value,
                  r = (0, c.Z)(n, 2),
                  o = r[0],
                  i = r[1],
                  l = a._calculateNewRangeValuesWithoutConstraint(e, t, [o, i]),
                  s = (0, c.Z)(l, 2),
                  u = s[0],
                  d = s[1];
                return [Math.min(u, i), Math.max(o, d)];
              }),
              (0, p.Z)(
                (0, u.Z)(a),
                "_calculateNewRangeValuesWithoutConstraint",
                function (e, t, n) {
                  var r = (0, c.Z)(n, 2),
                    o = r[0],
                    i = r[1],
                    l = a._normalizeValue(t);
                  return e ? [l, i] : [o, l];
                }
              ),
              (0, p.Z)(
                (0, u.Z)(a),
                "_handleStartShouldSetPanResponder",
                function (e, t) {
                  return !a.props.disabled;
                }
              ),
              (0, p.Z)(
                (0, u.Z)(a),
                "_handleMoveShouldSetPanResponder",
                function (e, t) {
                  return !a.props.disabled;
                }
              ),
              (0, p.Z)(
                (0, u.Z)(a),
                "_handlePanResponderGrant",
                function (e, t) {
                  var n = a.props,
                    r = n.disabled,
                    o = n.isVertical,
                    i = n.min;
                  if (!r) {
                    var c = o ? a._getLocationY(e) : a._getLocationX(e),
                      l = a._normalizeValue(i + a._scaleLengthByMinMaxRatio(c)),
                      s = a._isValueClosestToRangeStart(l);
                    a._setPanResponderSelected(s),
                      a._triggerChange(s, l),
                      (a._valueOnGrant = l),
                      a._setActive(!0, s);
                  }
                }
              ),
              (0, p.Z)((0, u.Z)(a), "_getSliderInteractiveLength", function () {
                return a._sliderVisibleLength - W;
              }),
              (0, p.Z)((0, u.Z)(a), "_scaleLengthByMinMaxRatio", function (e) {
                var t = a.props,
                  n = t.max,
                  r = t.min;
                return (e / a._getSliderInteractiveLength()) * (n - r);
              }),
              (0, p.Z)((0, u.Z)(a), "_getLocationX", function (e) {
                var t = e.currentTarget,
                  n =
                    "function" == typeof t.getBoundingClientRect
                      ? t.getBoundingClientRect()
                      : { left: 0 },
                  r =
                    e.nativeEvent.pageX -
                    window.pageXOffset -
                    ((n && n.left) || 0) -
                    K;
                return a._isRTL() ? a._getSliderInteractiveLength() - r : r;
              }),
              (0, p.Z)((0, u.Z)(a), "_getLocationY", function (e) {
                var t = e.currentTarget,
                  n =
                    "function" == typeof t.getBoundingClientRect
                      ? t.getBoundingClientRect()
                      : { top: 0 },
                  r =
                    e.nativeEvent.pageY -
                    window.pageYOffset -
                    ((n && n.top) || 0) -
                    K;
                return a._getSliderInteractiveLength() - r;
              }),
              (0, p.Z)((0, u.Z)(a), "_setActive", function (e, t) {
                var n = a.props.onActive;
                (a._activeThumb = e ? (t ? V.START : V.END) : null),
                  n && n(!!a._activeThumb);
              }),
              (0, p.Z)((0, u.Z)(a), "_setPanResponderSelected", function (e) {
                a._panResponderFocusedRangeStart = e;
              }),
              (0, p.Z)((0, u.Z)(a), "_handleTouchMoveToScroll", function (e) {
                e.preventDefault();
              }),
              (0, p.Z)((0, u.Z)(a), "_handlePanResponderChange", function (e) {
                var t = a.props,
                  n = t.disabled,
                  r = t.isVertical;
                if (!n) {
                  var o;
                  (o = r ? -1 * e.dy : (a._isRTL() ? -1 : 1) * e.dx),
                    a._triggerChange(
                      a._panResponderFocusedRangeStart,
                      a._valueOnGrant + a._scaleLengthByMinMaxRatio(o)
                    );
                }
              }),
              (0, p.Z)((0, u.Z)(a), "_handlePanResponderMove", function (e, t) {
                a._handlePanResponderChange(t);
              }),
              (0, p.Z)((0, u.Z)(a), "_handlePanResponderEnd", function (e, t) {
                a._handlePanResponderChange(t), a._setActive(!1, !1);
              }),
              (0, p.Z)((0, u.Z)(a), "_handleFocusRingGainedStart", function () {
                a.setState({ focusedThumb: V.START });
              }),
              (0, p.Z)((0, u.Z)(a), "_handleFocusRingGainedEnd", function () {
                a.setState({ focusedThumb: V.END });
              }),
              (0, p.Z)((0, u.Z)(a), "_handleFocusRingLost", function () {
                a.setState({ focusedThumb: null });
              }),
              (a.state = { focusedThumb: null }),
              a._resetKeyPressValueDelta(),
              (a._panResponder = T.create({
                onStartShouldSetPanResponder:
                  a._handleStartShouldSetPanResponder,
                onMoveShouldSetPanResponder: a._handleMoveShouldSetPanResponder,
                onPanResponderGrant: a._handlePanResponderGrant,
                onPanResponderMove: a._handlePanResponderMove,
                onPanResponderRelease: a._handlePanResponderEnd,
                onPanResponderTerminate: a._handlePanResponderEnd,
              })),
              a
            );
          }
          return (
            (0, s.Z)(n, [
              {
                key: "componentDidMount",
                value: function () {
                  var e,
                    t,
                    n = this.props,
                    r = n.autoFocus,
                    a = n.isSingleSlider;
                  r &&
                    (a
                      ? null === (e = this._endThumbRef) ||
                        void 0 === e ||
                        e.focus()
                      : null === (t = this._startThumbRef) ||
                        void 0 === t ||
                        t.focus());
                },
              },
              {
                key: "componentWillUnmount",
                value: function () {
                  this._removeTouchMoveToScrollListener &&
                    this._removeTouchMoveToScrollListener();
                },
              },
              {
                key: "render",
                value: function () {
                  var e = this,
                    t = this.props,
                    n = t.color,
                    r = t.disabled,
                    a = t.endThumbLabel,
                    l = t.isVertical,
                    s = t.startThumbLabel,
                    u = t.value,
                    d = t.withGrayBackground,
                    h = t.withHidingThumb,
                    p = (0, c.Z)(u, 2),
                    m = p[0],
                    v = p[1],
                    b = A.Z.theme.colors[n],
                    f = (0, x.xO)(d ? A.Z.theme.colors.gray200 : b),
                    y = (0, P.oL)({ color: f, percent: 0.33, replace: !0 }),
                    Z = (0, x.rb)(y),
                    g =
                      "white" === n
                        ? (0, P._j)({ color: f, coefficient: 0.4 })
                        : (0, P.$n)({ color: f, coefficient: 0.5 }),
                    S = (0, x.rb)(g),
                    _ = { backgroundColor: b },
                    k = { backgroundColor: S },
                    w = { backgroundColor: Z },
                    R = this._shouldOverrideRTL(),
                    C = this.props.isVertical ? "bottom" : R ? "end" : "start";
                  return o.createElement(
                    E.Z,
                    {
                      style: [
                        U.root,
                        l && U.verticalRoot,
                        R && U.ltr,
                        r && U.disabled,
                      ],
                    },
                    this._renderIcon(!0),
                    o.createElement(M.Z, null, function (t) {
                      var c = t.isHovered,
                        u = e.state.focusedThumb || e._activeThumb,
                        d = h && !c && !u,
                        p = e._getPositionStyleForValue({
                          value: m,
                          positionStyleDirection: C,
                        }).valuePosition,
                        f = { flexGrow: p },
                        y = {
                          flexGrow:
                            e._getPositionStyleForValue({
                              value: v,
                              positionStyleDirection: C,
                            }).valuePosition - p,
                        };
                      return o.createElement(
                        E.Z,
                        (0, i.Z)({}, e._panResponder.panHandlers, {
                          onLayout: e._handleLayout,
                          ref: e._handleRootRef,
                          style: [
                            U.slider,
                            l ? U.verticalSlider : U.horizontalSlider,
                            l || (!s && !a)
                              ? null
                              : U.horizontalSliderWithLabel,
                            r && U.sliderDisabled,
                          ],
                        }),
                        o.createElement(
                          E.Z,
                          {
                            style: [
                              U.track,
                              l ? U.verticalTrack : U.horizontalTrack,
                              d &&
                                (l
                                  ? U.verticalTrackWithHiddenThumb
                                  : U.horizontalTrackWithHiddenThumb),
                              "white" === n ? w : k,
                            ],
                          },
                          o.createElement(E.Z, { style: [U.hiddenTrack, f] }),
                          o.createElement(E.Z, { style: [U.progress, _, y] }),
                          e._renderThumb(!0, {
                            solidBackgroundColorStyle: _,
                            isTrackHovered: c,
                          }),
                          e._renderThumb(!1, {
                            solidBackgroundColorStyle: _,
                            isTrackHovered: c,
                          }),
                          e._renderInteractiveMarkers({
                            cssColor: b,
                            positionStyleDirection: C,
                            solidBackgroundColorStyle: _,
                            dimmedBackgroundColorStyle: k,
                          })
                        )
                      );
                    }),
                    this._renderIcon(!1)
                  );
                },
              },
              {
                key: "_getMarkers",
                value: function (e, t, n) {
                  var r = this,
                    a = this.props,
                    o = a.hoverLabels,
                    i = a.isSingleSlider,
                    c = a.max,
                    l = a.min,
                    s = a.step,
                    u = a.value;
                  if (!a.withMarkers || "number" != typeof s) return [];
                  var d = c - l / s + 1;
                  return Array.from({ length: d })
                    .map(function (e, t) {
                      return t * s + l;
                    })
                    .filter(function (e) {
                      return i ? u[1] !== e : !u.includes(e);
                    })
                    .map(function (a) {
                      var i = r._getPositionStyleForValue({
                          value: a,
                          positionStyleDirection: e,
                        }).positionStyle,
                        c = r._markerValueIsInsideRange(a) ? t : n;
                      return {
                        hoverLabel: o && o[a],
                        value: a,
                        style: i,
                        thumbStyle: c,
                      };
                    });
                },
              },
              {
                key: "_isValueClosestToRangeStart",
                value: function (e) {
                  var t = this.props,
                    n = t.isSingleSlider,
                    r = t.value,
                    a = (0, c.Z)(r, 2),
                    o = a[0],
                    i = a[1];
                  return (
                    !n &&
                    (o !== i || o !== this.props.min) &&
                    ((o === i && e === this.props.max) ||
                      e < o ||
                      (!(e > i) && Math.abs(e - o) < Math.abs(e - i)))
                  );
                },
              },
            ]),
            n
          );
        })(o.Component);
      (0, p.Z)(G, "defaultProps", { color: "primary", step: 1 });
      var U = A.Z.create(function (e) {
        return {
          root: {
            userSelect: "none",
            flexDirection: "row",
            alignItems: "center",
          },
          disabled: { opacity: 0.5 },
          ltr: { writingDirection: "ltr" },
          verticalRoot: { flexDirection: "column", flexGrow: 1 },
          minIconHorizontalMargin: { marginEnd: e.spaces.space12 },
          maxIconHorizontalMargin: { marginStart: e.spaces.space12 },
          minIconHorizontalMarginOverrideRTL: { marginStart: e.spaces.space12 },
          maxIconHorizontalMarginOverrideRTL: { marginEnd: e.spaces.space12 },
          horizontalIconWithThumbLabel: { marginTop: e.spaces.space16 },
          maxIconVerticalMargin: { marginBottom: e.spaces.space12 },
          minIconVerticalMargin: { marginTop: e.spaces.space12 },
          slider: { cursor: "pointer", flexGrow: 1, alignItems: "center" },
          sliderDisabled: { cursor: "auto" },
          verticalSlider: { width: e.spaces.space20, flexDirection: "column" },
          horizontalSlider: { height: e.spaces.space20, flexDirection: "row" },
          horizontalSliderWithLabel: { marginTop: e.spaces.space16 },
          track: {
            backgroundColor: e.colors.gray200,
            borderRadius: e.borderRadii.medium,
            flexGrow: 1,
            alignItems: "center",
          },
          verticalTrack: {
            width: e.spaces.space4,
            flexDirection: "column-reverse",
            justifyContent: "flex-start",
          },
          horizontalTrack: { height: e.spaces.space4, flexDirection: "row" },
          hiddenTrack: { opacity: 0 },
          verticalTrackWithHiddenThumb: {
            width: "calc(".concat(e.spaces.space4, " / 2)"),
          },
          horizontalTrackWithHiddenThumb: {
            height: "calc(".concat(e.spaces.space4, " / 2)"),
          },
          progress: {
            backgroundColor: e.colors.primary,
            borderRadius: e.borderRadii.medium,
            alignSelf: "stretch",
          },
          thumbButton: {
            borderRadius: e.borderRadii.infinite,
            cursor: "pointer",
            height: N,
            width: N,
            alignItems: "center",
            justifyContent: "center",
            position: "absolute",
          },
          thumbButtonDisabled: { cursor: "auto" },
          verticalThumbButton: { marginBottom: "calc(-1 * ".concat(K, "px)") },
          horizontalThumbButton: { marginStart: "calc(-1 * ".concat(K, "px)") },
          horizontalThumbButtonOverrideRTL: {
            marginEnd: "calc(-1 * ".concat(K, "px)"),
          },
          thumb: {
            backgroundColor: e.colors.white,
            height: F,
            width: F,
            borderRadius: e.borderRadii.infinite,
            transitionProperty: "transform",
            transitionDuration: "0.1s",
            transform: [{ scale: 1 }],
            boxShadow: e.boxShadows.xSmall,
          },
          thumbLabel: {
            position: "absolute",
            top: "".concat(K - e.spacesPx.space4, "px"),
            transform: "translate(-50%,-100%)",
            whiteSpace: "nowrap",
            pointerEvents: "none",
          },
          thumbLabelLeft: { start: "50%" },
          thumbLabelLeftRTL: { end: "50%" },
          markerThumb: {
            height: 12,
            width: 12,
            borderRadius: e.borderRadii.infinite,
            boxShadow: e.boxShadows.xSmall,
          },
          thumbActive: { transform: [{ scale: 1.2 }] },
          thumbHidden: { transform: [{ scale: 0 }] },
        };
      });
      const j = G;
      var X = n(1494),
        Y = [
          "accessibilityLabel",
          "accessibilityLabelValueText",
          "onChange",
          "onDarkBackground",
          "thumbLabel",
          "value",
        ];
      const q = function (e) {
        var t = e.accessibilityLabel,
          n = e.accessibilityLabelValueText,
          i = e.onChange,
          c = e.onDarkBackground,
          l = e.thumbLabel,
          s = e.value,
          u = (0, a.Z)(e, Y),
          d = (0, X.Z)().direction,
          h = (0, r.Z)(
            (0, r.Z)({}, u),
            {},
            {
              endThumbAccessibilityLabel: t,
              endThumbAccessibilityLabelValueText: n,
              endThumbLabel: l,
              onDarkBackground: c,
              value: [u.min, s],
              onChange: function (e) {
                return i(e[1]);
              },
              isSingleSlider: !0,
              languageWritingDirection: d,
            }
          );
        return o.createElement(j, h);
      };
    },
    25849: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(67294),
        a = n(67177),
        o = n(11565),
        i = n(99293),
        c = n(64123),
        l = n(64408);
      const s = function (e) {
        var t = e.actionButton,
          n = e.displayDismissableControls,
          s = void 0 === n || n,
          u = e.leftContent,
          d = e.rightContent,
          h = e.scrubber,
          p = e.skipButton;
        return r.createElement(
          r.Fragment,
          null,
          r.createElement(
            o.Z,
            { show: s },
            r.createElement(i.Z, {
              colors: [
                c.Z.theme.colors.transparent,
                c.Z.theme.colors.translucentBlack77,
              ],
              style: l.ZP.absoluteContainer,
            })
          ),
          r.createElement(
            a.Z,
            { style: l.ZP.controlContainer },
            r.createElement(
              a.Z,
              { style: l.ZP.flex },
              r.createElement(
                o.Z,
                { show: s },
                r.createElement(
                  a.Z,
                  { style: l.ZP.controlsBottomOffset },
                  h,
                  r.createElement(
                    a.Z,
                    { style: l.A9 },
                    r.createElement(
                      a.Z,
                      { style: l.rq },
                      t,
                      r.createElement(
                        a.Z,
                        { style: [l.ZP.flexRow, l.ZP.flexShrink] },
                        u
                      )
                    ),
                    r.createElement(a.Z, { style: l.Xo }, d)
                  )
                )
              )
            ),
            p && r.createElement(a.Z, { style: l.ZP.controlsBottomOffset }, p)
          )
        );
      };
    },
    17166: (e, t, n) => {
      n.d(t, { Z: () => h, g: () => d });
      var r = n(87462),
        a = n(45987),
        o = n(67294),
        i = n(81443),
        c = n(67797),
        l = [
          "hoverLabelPreferredHorizontalOrientation",
          "hoverLabelWithExtraSpace",
        ],
        s = ["icon", "onPress", "scribeNamespace", "size", "testID"],
        u = function (e) {
          e.hoverLabelPreferredHorizontalOrientation,
            e.hoverLabelWithExtraSpace;
          var t = (0, a.Z)(e, l),
            n = e.accessibilityLabel
              ? {
                  label: e.accessibilityLabel,
                  preferredVerticalOrientation: "up",
                  preferredHorizontalOrientation:
                    e.hoverLabelPreferredHorizontalOrientation,
                  withLayer: !1,
                  withExtraSpace: e.hoverLabelWithExtraSpace,
                }
              : void 0;
          return o.createElement(
            i.ZP,
            (0, r.Z)({}, t, {
              hoverLabel: n,
              size: e.size || "medium",
              type: "onMediaText",
            })
          );
        },
        d = function (e) {
          var t = e.icon,
            n = e.onPress,
            i = e.scribeNamespace,
            l = e.size,
            d = e.testID,
            h = (0, a.Z)(e, s),
            p = c.Z.useAnalytics();
          return o.createElement(
            u,
            (0, r.Z)({}, h, {
              icon: t,
              onPress: function (e) {
                n && n(e), p.scribe(i);
              },
              size: l,
              testID: d,
            })
          );
        };
      const h = u;
    },
    80409: (e, t, n) => {
      n.d(t, { Z: () => c });
      var r = n(67294),
        a = n(86034),
        o = function (e) {
          return r.createElement(
            a.ZP,
            {
              color: "white",
              numberOfLines: 1,
              style: [i.withMargin, e.style],
            },
            e.children
          );
        },
        i = n(64123).Z.create(function (e) {
          return { withMargin: { marginHorizontal: e.spaces.space4 } };
        });
      const c = r.memo(o);
    },
    19935: (e, t, n) => {
      n.d(t, { Z: () => ut });
      var r = n(67294),
        a = n(1413),
        o = n(15671),
        i = n(43144),
        c = n(97326),
        l = n(60136),
        s = n(98557),
        u = n(4942),
        d =
          (n(34338),
          n(64043),
          n(7409),
          n(68932),
          n(60228),
          n(12826),
          n(37960),
          n(67177)),
        h = n(74387),
        p = n.n(h),
        m = n(18410),
        v = n(97781),
        b = n(21322),
        f = n(43646),
        y = n(2486),
        Z = n(37353),
        g = n(7960),
        S = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, Z.Z)(
            "svg",
            (0, a.Z)(
              (0, a.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [g.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: r.createElement(
                  "g",
                  null,
                  r.createElement("path", {
                    d: "M3 5.5C3 4.12 4.119 3 5.5 3h13C19.881 3 21 4.12 21 5.5v13c0 1.38-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.88 3 18.5v-13zm2.746 6.52c0 1.85 1.421 3.2 3.187 3.2v-.01h.003c1.369 0 2.154-.59 2.737-1.39l-1.22-.87c-.303.44-.812.73-1.39.73-.93 0-1.685-.75-1.685-1.68s.754-1.68 1.684-1.68c.559 0 1.051.27 1.357.69l1.207-.93c-.545-.76-1.36-1.29-2.62-1.29-1.872 0-3.26 1.41-3.26 3.21v.02zm6.584 0c0 1.85 1.421 3.2 3.185 3.2 1.368 0 2.154-.6 2.738-1.4l-1.22-.87c-.304.44-.813.74-1.39.74-.93 0-1.684-.76-1.684-1.69s.755-1.68 1.685-1.68c.559 0 1.051.27 1.356.69l1.21-.93c-.547-.76-1.36-1.29-2.622-1.29-1.872 0-3.258 1.41-3.258 3.21v.02z",
                  })
                ),
              }
            )
          );
        };
      S.metadata = { width: 24, height: 24 };
      const _ = S;
      var k = function () {
        var e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return (0, Z.Z)(
          "svg",
          (0, a.Z)(
            (0, a.Z)({}, e),
            {},
            {
              accessibilityRole: e.accessibilityLabel
                ? e.accessibilityRole || "img"
                : void 0,
              accessibilityHidden: void 0 === e.accessibilityLabel,
              style: [g.Z.root, e.style],
              viewBox: "0 0 24 24",
              children: r.createElement(
                "g",
                null,
                r.createElement("path", {
                  d: "M5.747 12c0-1.8 1.388-3.22 3.26-3.22 1.26 0 2.075.53 2.62 1.29l-1.207.94c-.306-.42-.798-.7-1.357-.7-.93 0-1.684.76-1.684 1.69s.755 1.68 1.685 1.68c.578 0 1.087-.29 1.39-.73l1.22.87c-.583.8-1.368 1.39-2.737 1.39h-.003c-1.766 0-3.187-1.35-3.187-3.19V12zm6.584.02c0 1.84 1.421 3.19 3.185 3.19 1.368 0 2.154-.59 2.738-1.39l-1.22-.87c-.304.44-.813.73-1.39.73-.93 0-1.684-.75-1.684-1.68s.755-1.68 1.685-1.68c.559 0 1.051.27 1.356.69l1.21-.94c-.547-.76-1.36-1.29-2.622-1.29-1.872 0-3.258 1.42-3.258 3.22v.02zM18.5 3C19.881 3 21 4.12 21 5.5v13c0 1.38-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.88 3 18.5v-13C3 4.12 4.119 3 5.5 3h13zM5 18.5c0 .28.224.5.5.5h13c.276 0 .5-.22.5-.5v-13c0-.28-.224-.5-.5-.5h-13c-.276 0-.5.22-.5.5v13z",
                })
              ),
            }
          )
        );
      };
      k.metadata = { width: 24, height: 24 };
      const w = k;
      var R = function () {
        var e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return (0, Z.Z)(
          "svg",
          (0, a.Z)(
            (0, a.Z)({}, e),
            {},
            {
              accessibilityRole: e.accessibilityLabel
                ? e.accessibilityRole || "img"
                : void 0,
              accessibilityHidden: void 0 === e.accessibilityLabel,
              style: [g.Z.root, e.style],
              viewBox: "0 0 24 24",
              children: r.createElement(
                "g",
                null,
                r.createElement("path", {
                  d: "M12.13 1.5c-4.684 0-8.387 4.316-8.387 9.055 0 4.95 6.51 11.945 8.386 11.945 1.642 0 8.152-7.383 8.152-12.334 0-4.74-3.702-8.666-8.153-8.666zm.026 13.17c-2.924 0-5.178-2.232-5.178-4.84 0-1.217.402-2.313 1.08-3.178v.01c0 1.08.884 1.958 1.976 1.958s1.977-.877 1.977-1.958c0-.8-.486-1.488-1.182-1.79.422-.106.865-.168 1.327-.168 2.636 0 4.89 2.23 4.89 5.126 0 2.61-2.252 4.84-4.89 4.84z",
                })
              ),
            }
          )
        );
      };
      R.metadata = { width: 24, height: 24 };
      const C = R;
      var T = n(55793),
        E = n(64123),
        L = n(82894),
        P = n(64995),
        x = n(7921),
        M = n(82970),
        D = n(7226),
        B = n(73195),
        A = n(94805),
        I = n(28369),
        H = n(29607),
        z = n(86815),
        O = p().f06f2e53;
      const V = (function (e) {
        (0, l.Z)(n, e);
        var t = (0, s.Z)(n);
        function n(e) {
          var r;
          return (
            (0, o.Z)(this, n),
            (r = t.call(this, e)),
            (0, u.Z)((0, c.Z)(r), "_handleChange", function (e) {
              r.setState({ scrubTo: e }),
                (r.scheduledSeekTargetSec = e),
                r._throttledPlayerSeek();
            }),
            (0, u.Z)(
              (0, c.Z)(r),
              "_throttledPlayerSeek",
              (0, H.Z)(
                function () {
                  var e = (0, c.Z)(r).scheduledSeekTargetSec,
                    t = r.props,
                    n = t.duration,
                    a = t.playerApi;
                  if (n) {
                    var o = e / n;
                    a.scrubToFraction(o);
                  }
                },
                50,
                { leading: !0, trailing: !0 }
              )
            ),
            (0, u.Z)((0, c.Z)(r), "_handleActive", function (e) {
              return (
                !r.state.isScrubbing &&
                  e &&
                  document.addEventListener("click", r._handleCaptureClick, !0),
                e || r._throttledPlayerSeek.flush(),
                r.props.playerApi.setScrubbing(e),
                r.setState({ isScrubbing: e })
              );
            }),
            (0, u.Z)((0, c.Z)(r), "_handleCaptureClick", function (e) {
              e.preventDefault(),
                e.stopPropagation(),
                document.removeEventListener(
                  "click",
                  r._handleCaptureClick,
                  !0
                );
            }),
            (r.state = { isScrubbing: !1, scrubTo: 0 }),
            r
          );
        }
        return (
          (0, i.Z)(n, [
            {
              key: "render",
              value: function () {
                var e = this.props,
                  t = e.accessibilityLabel,
                  n = e.currentTime,
                  a = e.duration,
                  o =
                    this.state.isScrubbing || this.props.isSeeking
                      ? this.state.scrubTo
                      : n;
                if ("number" == typeof o && "number" == typeof a && a > 0) {
                  var i = (0, M.mr)(o),
                    c = (0, M.mr)(a);
                  return r.createElement(z.Z, {
                    accessibilityLabel: t,
                    accessibilityLabelValueText: O({
                      currentTime: i,
                      durationTime: c,
                    }),
                    color: "white",
                    keepLTR: !0,
                    keyboardStep: 5,
                    max: a,
                    min: 0,
                    onActive: this._handleActive,
                    onChange: this._handleChange,
                    step: "any",
                    value: o,
                    withHidingThumb: !0,
                  });
                }
                return null;
              },
            },
          ]),
          n
        );
      })(r.PureComponent);
      var F,
        W = n(64408),
        N =
          (n(41830),
          Object.freeze({
            wide: "wide",
            narrow: "narrow",
            veryNarrow: "veryNarrow",
          })),
        K = Object.freeze(
          ((F = {}),
          (0, u.Z)(F, N.wide, 500),
          (0, u.Z)(F, N.narrow, 285),
          (0, u.Z)(F, N.veryNarrow, 200),
          F)
        ),
        G = n(25849),
        U = n(17166),
        j = n(80409),
        X = n(87462),
        Y = n(24404),
        q = n(81443),
        J = n(19448),
        $ = (function (e) {
          (0, l.Z)(n, e);
          var t = (0, s.Z)(n);
          function n() {
            var e;
            (0, o.Z)(this, n);
            for (var r = arguments.length, a = new Array(r), i = 0; i < r; i++)
              a[i] = arguments[i];
            return (
              (e = t.call.apply(t, [this].concat(a))),
              (0, u.Z)((0, c.Z)(e), "_handleSkipPress", function () {
                e.props.playerApi.nextTrack();
              }),
              e
            );
          }
          return (
            (0, i.Z)(n, [
              {
                key: "render",
                value: function () {
                  if (!this.props.playerState) return null;
                  var e = (0, M.Ci)(this.props.playerState);
                  if (
                    !e ||
                    e.durationMs <= this.props.skipThreshold ||
                    e.displayType !== D.ak.AD
                  )
                    return null;
                  var t = Math.ceil((5e3 - e.currentTimeMs) / 1e3),
                    n = t > 0,
                    a = n ? (0, J.bl)({ seconds: (0, J.Cf)(t) }) : J.DP,
                    o = n ? (0, J.WB)({ seconds: (0, J.I_)(t) }) : J.Be;
                  return r.createElement(
                    q.ZP,
                    {
                      accessibilityLabel: a,
                      disabled: n,
                      onPress: n ? void 0 : this._handleSkipPress,
                      pointerEvents: "auto",
                      size: "small",
                      testID: "ControlBar-skipButton",
                      type: "onMediaDominantColorFilled",
                    },
                    r.createElement(Y.Z, { style: W.eR }, o)
                  );
                },
              },
            ]),
            n
          );
        })(r.PureComponent);
      (0, u.Z)($, "defaultProps", { skipThreshold: 7e3 });
      const Q = r.memo(function (e) {
        return e.useRefactoredLayout
          ? r.createElement(
              d.Z,
              { pointerEvents: "none", style: W.Xo },
              r.createElement(A.o, { periodic: !0 }, function (t) {
                var n = t.playerApi,
                  a = t.playerState;
                return r.createElement(
                  $,
                  (0, X.Z)({}, e, { playerApi: n, playerState: a })
                );
              })
            )
          : r.createElement(
              d.Z,
              { pointerEvents: "none", style: W.i3 },
              r.createElement(
                d.Z,
                { style: W.Nk },
                r.createElement(
                  d.Z,
                  { style: W.A9 },
                  r.createElement(d.Z, { style: W.rq }),
                  r.createElement(
                    d.Z,
                    { style: W.Xo },
                    r.createElement(A.o, { periodic: !0 }, function (t) {
                      var n = t.playerApi,
                        a = t.playerState;
                      return r.createElement(
                        $,
                        (0, X.Z)({}, e, { playerApi: n, playerState: a })
                      );
                    })
                  )
                )
              )
            );
      });
      var ee = n(45987),
        te = n(29439),
        ne = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, Z.Z)(
            "svg",
            (0, a.Z)(
              (0, a.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [g.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: r.createElement(
                  "g",
                  null,
                  r.createElement("path", {
                    d: "M10.54 1.75h2.92l1.57 2.36c.11.17.32.25.53.21l2.53-.59 2.17 2.17-.58 2.54c-.05.2.04.41.21.53l2.36 1.57v2.92l-2.36 1.57c-.17.12-.26.33-.21.53l.58 2.54-2.17 2.17-2.53-.59c-.21-.04-.42.04-.53.21l-1.57 2.36h-2.92l-1.58-2.36c-.11-.17-.32-.25-.52-.21l-2.54.59-2.17-2.17.58-2.54c.05-.2-.03-.41-.21-.53l-2.35-1.57v-2.92L4.1 8.97c.18-.12.26-.33.21-.53L3.73 5.9 5.9 3.73l2.54.59c.2.04.41-.04.52-.21l1.58-2.36zm1.07 2l-.98 1.47C10.05 6.08 9 6.5 7.99 6.27l-1.46-.34-.6.6.33 1.46c.24 1.01-.18 2.07-1.05 2.64l-1.46.98v.78l1.46.98c.87.57 1.29 1.63 1.05 2.64l-.33 1.46.6.6 1.46-.34c1.01-.23 2.06.19 2.64 1.05l.98 1.47h.78l.97-1.47c.58-.86 1.63-1.28 2.65-1.05l1.45.34.61-.6-.34-1.46c-.23-1.01.18-2.07 1.05-2.64l1.47-.98v-.78l-1.47-.98c-.87-.57-1.28-1.63-1.05-2.64l.34-1.46-.61-.6-1.45.34c-1.02.23-2.07-.19-2.65-1.05l-.97-1.47h-.78zM12 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5c.82 0 1.5-.67 1.5-1.5s-.68-1.5-1.5-1.5zM8.5 12c0-1.93 1.56-3.5 3.5-3.5 1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5c-1.94 0-3.5-1.57-3.5-3.5z",
                  })
                ),
              }
            )
          );
        };
      ne.metadata = { width: 24, height: 24 };
      const re = ne;
      n(80939);
      var ae = n(51507),
        oe = n(12011),
        ie = n(29469),
        ce = n(45912),
        le = n(44548),
        se =
          (n(25728),
          function () {
            var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {};
            return (0, Z.Z)(
              "svg",
              (0, a.Z)(
                (0, a.Z)({}, e),
                {},
                {
                  accessibilityRole: e.accessibilityLabel
                    ? e.accessibilityRole || "img"
                    : void 0,
                  accessibilityHidden: void 0 === e.accessibilityLabel,
                  style: [g.Z.root, e.style],
                  viewBox: "0 0 24 24",
                  children: r.createElement(
                    "g",
                    null,
                    r.createElement("path", {
                      d: "M9.5 16.45v-8.9l7 4.45-7 4.45zM22.25 12c0 5.66-4.589 10.25-10.25 10.25S1.75 17.66 1.75 12 6.339 1.75 12 1.75 22.25 6.34 22.25 12zM12 20.25c4.556 0 8.25-3.69 8.25-8.25S16.556 3.75 12 3.75 3.75 7.44 3.75 12s3.694 8.25 8.25 8.25z",
                    })
                  ),
                }
              )
            );
          });
      se.metadata = { width: 24, height: 24 };
      const ue = se;
      var de = function () {
        var e =
          arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return (0, Z.Z)(
          "svg",
          (0, a.Z)(
            (0, a.Z)({}, e),
            {},
            {
              accessibilityRole: e.accessibilityLabel
                ? e.accessibilityRole || "img"
                : void 0,
              accessibilityHidden: void 0 === e.accessibilityLabel,
              style: [g.Z.root, e.style],
              viewBox: "0 0 24 24",
              children: r.createElement(
                "g",
                null,
                r.createElement("path", {
                  d: "M11.99 16l-5.7-5.7L7.7 8.88l3.29 3.3V2.59h2v9.59l3.3-3.3 1.41 1.42-5.71 5.7zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z",
                })
              ),
            }
          )
        );
      };
      de.metadata = { width: 24, height: 24 };
      const he = de;
      var pe = n(75851),
        me = n(86034),
        ve = n(591);
      n(752), n(21694), n(76265), n(78730), n(79307), n(73964);
      var be = p().e8b5757c,
        fe = p().e7e954de,
        ye = p().g07ffe66,
        Ze = p().d8bede9e,
        ge = p().j41845c8,
        Se = p().e9eeed9e,
        _e = p().fe45dc84,
        ke = p().e791190a,
        we = [
          { label: be, value: "0.25" },
          { label: fe, value: "0.5" },
          { label: ye, value: "0.75" },
          { label: Ze, value: "1" },
          { label: ge, value: "1.25" },
          { label: Se, value: "1.5" },
          { label: _e, value: "1.75" },
          { label: ke, value: "2" },
        ],
        Re = (n(34284), n(59749), n(86544), n(50886), n(45697), n(40608)),
        Ce = n(86953),
        Te = n(40830),
        Ee = n(2883),
        Le = n(4469),
        Pe = (function (e) {
          (0, l.Z)(n, e);
          var t = (0, s.Z)(n);
          function n() {
            var e;
            (0, o.Z)(this, n);
            for (var r = arguments.length, a = new Array(r), i = 0; i < r; i++)
              a[i] = arguments[i];
            return (
              (e = t.call.apply(t, [this].concat(a))),
              (0, u.Z)((0, c.Z)(e), "labelId", (0, Le.F)()),
              (0, u.Z)((0, c.Z)(e), "descriptionId", (0, Le.F)()),
              (0, u.Z)((0, c.Z)(e), "_handleChange", function (t) {
                var n = e.props,
                  r = n.checked,
                  a = n.onChange;
                a && !r && a(t.nativeEvent.target.checked);
              }),
              (0, u.Z)((0, c.Z)(e), "_setRef", function (t) {
                e._ref = t;
              }),
              e
            );
          }
          return (
            (0, i.Z)(n, [
              {
                key: "render",
                value: function () {
                  var e = this,
                    t = this.props,
                    n = t.accessibilityPosInSet,
                    a = t.accessibilitySetSize,
                    o = t.checked,
                    i = t.disabled,
                    c = t.helpText,
                    l = t.label,
                    s = t.name,
                    u = t.testID,
                    h = Te.Z.generate({
                      backgroundColor: E.Z.theme.colors.transparent,
                      color: E.Z.theme.colors.primary,
                      withFocusWithinFocusRing: !0,
                    }),
                    p = Te.Z.generate({
                      backgroundColor: E.Z.theme.colors.transparent,
                      color: E.Z.theme.colors.gray700,
                      withFocusWithinFocusRing: !0,
                    }),
                    m = o ? h : p;
                  return r.createElement(Ce.Z, { disabled: i }, function (t) {
                    return r.createElement(
                      d.Z,
                      {
                        accessibilityRole: "label",
                        style: [xe.root, !i && xe.interactive],
                        testID: u,
                      },
                      r.createElement(
                        d.Z,
                        { style: xe.topContainer },
                        r.createElement(me.ZP, { nativeID: e.labelId }, l),
                        r.createElement(
                          d.Z,
                          { style: xe.radioContainer },
                          r.createElement(
                            Ee.Z,
                            {
                              interactiveStyles: m,
                              interactivityState: t,
                              style: xe.radioBackground,
                            },
                            r.createElement(
                              d.Z,
                              {
                                style: [
                                  xe.circle,
                                  o && xe.circleActive,
                                  i && xe.circleDisabled,
                                  o && i && xe.circleCheckedAndDisabled,
                                ],
                              },
                              o
                                ? r.createElement(Re.Z, { style: xe.checkMark })
                                : null
                            )
                          ),
                          (0, Z.Z)("input", {
                            accessibilityPosInSet: n,
                            accessibilitySetSize: a,
                            accessibilityDescribedBy: e.descriptionId,
                            accessibilityLabelledBy: e.labelId,
                            checked: o,
                            disabled: i,
                            name: s,
                            onChange: e._handleChange,
                            ref: e._setRef,
                            style: [xe.nativeControl],
                            type: "radio",
                          })
                        )
                      ),
                      c
                        ? r.createElement(
                            me.ZP,
                            {
                              color: "gray700",
                              nativeID: e.descriptionId,
                              size: "subtext2",
                              style: xe.helpText,
                            },
                            c
                          )
                        : null
                    );
                  });
                },
              },
              {
                key: "focus",
                value: function () {
                  this._ref && this._ref.focus();
                },
              },
            ]),
            n
          );
        })(r.Component);
      (0, u.Z)(Pe, "defaultProps", { disabled: !1, checked: !1 }),
        (Pe.propTypes = {});
      var xe = E.Z.create(function (e) {
        return {
          root: { paddingVertical: e.spaces.space4 },
          topContainer: {
            alignItems: "center",
            flexDirection: "row",
            justifyContent: "space-between",
            flexGrow: 1,
          },
          interactive: { cursor: "pointer" },
          circleDisabled: { borderColor: e.colors.gray200 },
          circleCheckedAndDisabled: {
            backgroundColor: e.colors.gray300,
            borderColor: e.colors.gray300,
          },
          radioContainer: { userSelect: "none", marginStart: e.spaces.space20 },
          radioBackground: {
            borderRadius: e.borderRadii.infinite,
            margin: "-".concat(e.spaces.space8),
            padding: e.spaces.space8,
          },
          circle: {
            alignItems: "center",
            backgroundColor: e.colors.cellBackground,
            borderColor: e.colors.gray700,
            borderStyle: "solid",
            borderWidth: e.borderWidths.medium,
            borderRadius: e.spaces.space32,
            height: e.spaces.space20,
            justifyContent: "center",
            width: e.spaces.space20,
          },
          circleActive: {
            borderColor: e.colors.primary,
            backgroundColor: e.colors.primary,
          },
          checkMark: {
            width: "18px",
            height: "18px",
            color: e.colors.whiteOnColor,
          },
          nativeControl: (0, a.Z)(
            (0, a.Z)({}, E.Z.absoluteFillObject),
            {},
            {
              cursor: "inherit",
              height: "100%",
              margin: 0,
              opacity: 0,
              padding: 0,
              width: "100%",
            }
          ),
          helpText: { paddingTop: e.spaces.space4 },
        };
      });
      const Me = Pe;
      var De = 1,
        Be = (function (e) {
          (0, l.Z)(n, e);
          var t = (0, s.Z)(n);
          function n() {
            var e;
            return (
              (0, o.Z)(this, n),
              (e = t.call(this)),
              (0, u.Z)((0, c.Z)(e), "_radioRefs", {}),
              (0, u.Z)((0, c.Z)(e), "_handleItemChanged", function (t) {
                return function () {
                  var n = e.props,
                    r = n.name;
                  (0, n.onChange)(r, t);
                };
              }),
              (0, u.Z)((0, c.Z)(e), "_setRadioRef", function (t, n) {
                return function (r) {
                  (e._radioRefs[t] = r), n && (e._radioRefs.checked = t);
                };
              }),
              (0, u.Z)((0, c.Z)(e), "focus", function () {
                var t = e._radioRefs.checked,
                  n = t ? e._radioRefs[t] : e._radioRefs[0];
                n && n.focus();
              }),
              (e._labelId = "RADIO_GROUP_".concat(De, "_LABEL")),
              (De += 1),
              e
            );
          }
          return (
            (0, i.Z)(n, [
              {
                key: "render",
                value: function () {
                  var e = this,
                    t = this.props,
                    n = t.accessibilityLabel,
                    a = t.description,
                    o = t.disabled,
                    i = t.label,
                    c = t.name,
                    l = t.options,
                    s = t.value;
                  return r.createElement(
                    d.Z,
                    {
                      accessibilityLabel: n,
                      accessibilityLabelledBy: i && !n ? this._labelId : void 0,
                      accessibilityRole: "radiogroup",
                      style: o && Ae.disabled,
                      testID: "".concat("radioGroup").concat(c),
                    },
                    i
                      ? r.createElement(
                          d.Z,
                          {
                            accessibilityRole: "label",
                            nativeID: this._labelId,
                            style: Ae.header,
                          },
                          r.createElement(
                            me.ZP,
                            { style: Ae.label, weight: "bold" },
                            i
                          ),
                          a
                            ? r.createElement(
                                me.ZP,
                                { color: "gray700", size: "subtext2" },
                                a
                              )
                            : null
                        )
                      : null,
                    l.map(function (t, n) {
                      return r.createElement(Me, {
                        accessibilityPosInSet: n + 1,
                        accessibilitySetSize: l.length,
                        checked: t.value === s,
                        disabled: o,
                        helpText: t.helpText,
                        key: t.value,
                        label: t.label,
                        name: c,
                        onChange: e._handleItemChanged(t.value),
                        ref: e._setRadioRef(n, t.value === s),
                        testID: t.testID,
                      });
                    })
                  );
                },
              },
            ]),
            n
          );
        })(r.Component);
      (0, u.Z)(Be, "defaultProps", { disabled: !1 });
      var Ae = E.Z.create(function (e) {
        return {
          header: { alignItems: "flex-start" },
          label: {
            paddingTop: e.spaces.space12,
            paddingBottom: e.spaces.space4,
          },
          disabled: { opacity: 0.5 },
        };
      });
      const Ie = function (e) {
        return r.createElement(d.Z, { style: He.root }, r.createElement(Be, e));
      };
      var He = E.Z.create(function (e) {
          return {
            root: {
              backgroundColor: e.colors.cellBackground,
              paddingHorizontal: e.componentDimensions.gutterHorizontal,
              paddingVertical: e.componentDimensions.gutterVertical,
            },
          };
        }),
        ze = p().ccc97152;
      function Oe(e) {
        var t = e.handleKeyDown,
          n = e.handlePlaybackRateChange,
          a = e.selectedPlaybackRate;
        return r.createElement(
          d.Z,
          { onKeyDown: t },
          r.createElement(Ie, {
            accessibilityLabel: ze,
            name: "playback_rate",
            onChange: n,
            options: we,
            value: a,
          })
        );
      }
      var Ve = p().ccc97152,
        Fe = p().a7bf9962;
      function We(e) {
        var t,
          n,
          a,
          o = e.downloadLink,
          i = e.handleKeyDown,
          c = e.handlePlaybackRateChange,
          l = e.selectedPlaybackRate,
          s =
            null !==
              (t =
                null ===
                  (n = we.find(function (e) {
                    return e.value === l;
                  })) || void 0 === n
                  ? void 0
                  : n.label) && void 0 !== t
              ? t
              : Ze,
          u = r.useState("main"),
          d = (0, te.Z)(u, 2),
          h = d[0],
          m = d[1],
          v = r.useCallback(function () {
            m("playbackRate");
          }, []),
          b = r.useCallback(function () {
            m("main");
          }, []),
          f = r.useMemo(
            function () {
              return {
                playbackRateLabel: r.createElement(me.ZP, null, Ve),
                playbackRateValueLabel: r.createElement(
                  me.ZP,
                  { color: "gray700", size: "body", weight: "normal" },
                  s
                ),
              };
            },
            [s]
          ),
          y = r.useMemo(
            function () {
              return r.createElement(
                p().I18NFormatMessage,
                { $i18n: "i6125da7" },
                f.playbackRateLabel,
                f.playbackRateValueLabel
              );
            },
            [f]
          ),
          Z =
            ((a = o),
            r.useCallback(
              function () {
                a &&
                  (function (e, t) {
                    var n =
                      null != t ? t : new URL(e).pathname.split("/").pop();
                    fetch(e, {
                      headers: new Headers({ Origin: location.origin }),
                      mode: "cors",
                    })
                      .then(function (e) {
                        return e.blob();
                      })
                      .then(function (e) {
                        !(function (e, t) {
                          var n = document.createElement("a");
                          (n.download = t),
                            (n.href = e),
                            document.body.appendChild(n),
                            n.click(),
                            n.remove();
                        })(window.URL.createObjectURL(e), n);
                      });
                  })(a);
              },
              [a]
            ));
        switch (h) {
          case "main":
            return r.createElement(
              r.Fragment,
              null,
              r.createElement(ve.Z, { Icon: ue, actionText: y, onClick: v }),
              o &&
                r.createElement(ve.Z, { Icon: he, actionText: Fe, onClick: Z })
            );
          case "playbackRate":
            return r.createElement(
              r.Fragment,
              null,
              r.createElement(ve.Z, { Icon: pe.Z, actionText: Ve, onClick: b }),
              r.createElement(Oe, {
                handleKeyDown: i,
                handlePlaybackRateChange: c,
                selectedPlaybackRate: l,
              })
            );
          default:
            return null;
        }
      }
      var Ne = p().e23b20a0;
      function Ke(e) {
        var t = e.handleKeyDown,
          n = e.handlePlaybackRateChange,
          a = e.onDismiss,
          o = e.selectedPlaybackRate,
          i = "sheet" === e.type,
          c = r.useContext(le.l).downloadLink;
        return r.createElement(
          d.Z,
          { accessibilityRole: "dialog", style: Ge.root },
          c
            ? r.createElement(We, {
                downloadLink: c,
                handleKeyDown: t,
                handlePlaybackRateChange: n,
                selectedPlaybackRate: o,
              })
            : r.createElement(Oe, {
                handleKeyDown: t,
                handlePlaybackRateChange: n,
                selectedPlaybackRate: o,
              }),
          i
            ? r.createElement(
                q.ZP,
                {
                  onPress: a,
                  style: Ge.cancelButton,
                  testID: "Cancel",
                  type: "primaryOutlined",
                },
                Ne
              )
            : null
        );
      }
      var Ge = E.Z.create(function (e) {
          return {
            root: {
              flexDirection: "column",
              paddingTop: e.spaces.space8,
              paddingBottom: e.spaces.space4,
              paddingStart: e.spaces.space8,
              paddingEnd: e.spaces.space8,
              borderRadius: e.borderRadii.xLarge,
            },
            cancelButton: {
              marginHorizontal: e.spaces.space16,
              marginVertical: e.spaces.space16,
            },
          };
        }),
        Ue = p().h9b3104e;
      const je = function (e) {
        var t,
          n =
            null === (t = e.playerState.playbackRate) || void 0 === t
              ? void 0
              : t.toString(),
          o = r.useState({
            selectedPlaybackRate: n,
            keyboardSelectedPlaybackSpeed: !1,
          }),
          i = (0, te.Z)(o, 2),
          c = i[0],
          l = i[1],
          s = e.children,
          u = e.onDismiss,
          d = e.showVideoSettings,
          h = e.playerState.fullscreen.isFullscreen,
          p = d ? ae.J.forceVisible : ae.J.forceHidden,
          m = oe.ZP.useProps().isDMDrawer;
        function v(t, n) {
          var r = e.playerApi;
          c.keyboardSelectedPlaybackSpeed
            ? l(
                (0, a.Z)(
                  (0, a.Z)({}, c),
                  {},
                  { keyboardSelectedPlaybackSpeed: !1, selectedPlaybackRate: n }
                )
              )
            : (r.setPlaybackRate(parseFloat(n)),
              u(),
              l((0, a.Z)((0, a.Z)({}, c), {}, { selectedPlaybackRate: n })));
        }
        var b = function (t) {
          var r = e.playerApi;
          t.key === ce.Z.ArrowDown ||
          t.key === ce.Z.ArrowUp ||
          t.key === ce.Z.ArrowLeft ||
          t.key === ce.Z.ArrowRight
            ? (t.stopPropagation(),
              l(
                (0, a.Z)(
                  (0, a.Z)({}, c),
                  {},
                  { keyboardSelectedPlaybackSpeed: !0 }
                )
              ))
            : t.key === ce.Z.Enter
            ? (r.setPlaybackRate(parseFloat(c.selectedPlaybackRate)), u())
            : t.key === ce.Z.Escape &&
              l((0, a.Z)((0, a.Z)({}, c), {}, { selectedPlaybackRate: n }));
        };
        return r.createElement(
          ie.Z,
          {
            onDismiss: u,
            renderContent: function (e, t) {
              var n = {
                onDismiss: u,
                selectedPlaybackRate: c.selectedPlaybackRate,
                type: t,
                handleKeyDown: b,
                handlePlaybackRateChange: v,
              };
              return r.createElement(Ke, n);
            },
            visibilityBehavior: p,
            withArrow: !0,
            withFixedPosition: h || m(),
            withoutLayer: h,
          },
          s
        );
      };
      var Xe = ["isNarrow", "playerApi", "playerState"],
        Ye = { action: "click", element: "video_settings" };
      function qe(e) {
        var t = r.useState({
            showVideoSettings: !1,
            resumePlaybackOnDismiss: !1,
          }),
          n = (0, te.Z)(t, 2),
          a = n[0],
          o = n[1],
          i = e.isNarrow,
          c = e.playerApi,
          l = e.playerState,
          s = (0, ee.Z)(e, Xe),
          u = (0, M.Ci)(l),
          d = T.ZP.isLinux() && T.ZP.isChrome();
        return u && u.playbackRateSupported && !d
          ? r.createElement(
              je,
              {
                onDismiss: function () {
                  o({ showVideoSettings: !1 });
                },
                playerApi: c,
                playerState: l,
                showVideoSettings: a.showVideoSettings,
              },
              r.createElement(
                U.g,
                (0, X.Z)({}, s, {
                  accessibilityLabel: Ue,
                  icon: r.createElement(re, null),
                  onPress: function () {
                    o({ showVideoSettings: !0 });
                  },
                  scribeNamespace: Ye,
                  size: i ? "xSmall" : "medium",
                })
              )
            )
          : null;
      }
      var Je = /^https?:\/\/(?:www.)?(?:periscope|pscp).tv/,
        $e = p().j25d7cca,
        Qe = p().a858b25c,
        et = p().faf9f484,
        tt = p().ae2ea9e7,
        nt = p().hea01798,
        rt = p().f8a09386,
        at = "ControlBar-",
        ot = {
          CAPTIONS: "".concat(at, "Captions"),
          PERISCOPE: "".concat(at, "Periscope"),
          FULLSCREEN: "".concat(at, "Fullscreen"),
          SETTING: "".concat(at, "Setting"),
        },
        it = function (e) {
          return e === N.narrow || e === N.veryNarrow;
        },
        ct = (function (e) {
          (0, l.Z)(n, e);
          var t = (0, s.Z)(n);
          function n(e) {
            var i;
            if (
              ((0, o.Z)(this, n),
              (i = t.call(this, e)),
              (0, u.Z)((0, c.Z)(i), "state", {
                currentBreakpoint: N.wide,
                showScrubber: !0,
                scrubTime: 0,
              }),
              (0, u.Z)((0, c.Z)(i), "_parentRef", r.createRef()),
              (0, u.Z)((0, c.Z)(i), "_renderActionButton", function (e, t) {
                var n = t.controls,
                  a = t.isPlaying,
                  o = e.pause,
                  c = e.play,
                  l = e.replay,
                  s = i.state.currentBreakpoint,
                  u = (0, M.Ci)(t),
                  d = it(s) ? "xSmall" : "medium";
                return !u || u.isLive
                  ? null
                  : a || (n && "PLAY_REQUESTED" === n.playState)
                  ? r.createElement(U.Z, {
                      accessibilityLabel: x.gF,
                      hoverLabelPreferredHorizontalOrientation: "end",
                      hoverLabelWithExtraSpace: i.props.showScrubber,
                      icon: r.createElement(m.Z, null),
                      onPress: o,
                      size: d,
                    })
                  : n.isReplayButtonShown
                  ? r.createElement(U.Z, {
                      accessibilityLabel: x.Js,
                      hoverLabelPreferredHorizontalOrientation: "end",
                      hoverLabelWithExtraSpace: i.props.showScrubber,
                      icon: r.createElement(v.Z, null),
                      onPress: l,
                      size: d,
                    })
                  : r.createElement(U.Z, {
                      accessibilityLabel: x.M2,
                      hoverLabelPreferredHorizontalOrientation: "end",
                      hoverLabelWithExtraSpace: i.props.showScrubber,
                      icon: r.createElement(b.Z, null),
                      onPress: c,
                      size: d,
                    });
              }),
              (0, u.Z)((0, c.Z)(i), "_renderViewCount", function (e) {
                var t = (0, M.Ci)(e);
                if (!t) return null;
                var n = (0, M.XE)(t);
                return n ? r.createElement(j.Z, null, n) : null;
              }),
              (0, u.Z)(
                (0, c.Z)(i),
                "_renderPublisherAttribution",
                function (e) {
                  var t = i.props,
                    n = t.publisherDisplayName,
                    a = t.publisherProfileImageUrl,
                    o = (0, M.Ci)(e);
                  return n && a && o
                    ? r.createElement(
                        d.Z,
                        { style: W.ZP.flex },
                        r.createElement(
                          d.Z,
                          { style: [W.ZP.withMargin, W.ZP.flex] },
                          r.createElement(L.Z, {
                            color: "white",
                            name: n,
                            profileImageUrl: a,
                          })
                        )
                      )
                    : null;
                }
              ),
              (0, u.Z)((0, c.Z)(i), "_renderMiddot", function (e) {
                var t = i.props,
                  n = t.publisherDisplayName,
                  a = t.publisherProfileImageUrl,
                  o = (0, M.Ci)(e);
                return o && n && a && (o.viewCount || o.viewerCount)
                  ? r.createElement(j.Z, null, "·")
                  : null;
              }),
              (0, u.Z)((0, c.Z)(i), "_renderAdBadge", function (e) {
                var t = (0, M.Ci)(e),
                  n = i.state.currentBreakpoint;
                if (t && t.displayType === D.ak.AD) {
                  var a = t.advertiserName;
                  return r.createElement(
                    j.Z,
                    {
                      style: it(n) && {
                        fontSize: E.Z.theme.fontSizes.subtext2,
                      },
                    },
                    a ? tt({ advertiserName: a }) : et
                  );
                }
                return null;
              }),
              (0, u.Z)((0, c.Z)(i), "_renderFullScreenButton", function (e, t) {
                var n = i.props.fullscreenAdsDisabledOnIOS,
                  a = (0, M.Ci)(t),
                  o =
                    (null == a ? void 0 : a.displayType) === D.ak.AD &&
                    T.ZP.isIOS(),
                  c = t.fullscreen,
                  l = i.state.currentBreakpoint,
                  s = i._fullScreenIcon,
                  u = it(l) ? "xSmall" : "medium";
                return n && o
                  ? null
                  : c.isFullscreen
                  ? r.createElement(U.Z, {
                      accessibilityLabel: x.iG,
                      hoverLabelPreferredHorizontalOrientation: "start",
                      hoverLabelWithExtraSpace: i.props.showScrubber,
                      icon: r.createElement(s, {
                        isFullscreen: c.isFullscreen,
                      }),
                      onPress: i._exitFullScreen(e),
                      size: u,
                    })
                  : r.createElement(U.Z, {
                      accessibilityLabel: x.lO,
                      hoverLabelPreferredHorizontalOrientation: "start",
                      hoverLabelWithExtraSpace: i.props.showScrubber,
                      icon: r.createElement(s, {
                        isFullscreen: c.isFullscreen,
                      }),
                      onPress: i._requestFullScreen(e),
                      size: u,
                    });
              }),
              (0, u.Z)((0, c.Z)(i), "_fullScreenIcon", function (e) {
                var t = e.isFullscreen,
                  n = (e.style, st.hidden),
                  a = st.shown;
                return r.createElement(
                  r.Fragment,
                  null,
                  r.createElement(f.Z, { style: t ? n : a }),
                  r.createElement(y.Z, { style: t ? a : n })
                );
              }),
              (0, u.Z)((0, c.Z)(i), "_requestFullScreen", function (e) {
                return function () {
                  e.fullScreen(i.props.containerRef);
                };
              }),
              (0, u.Z)((0, c.Z)(i), "_exitFullScreen", function (e) {
                return function () {
                  return e.exitFullScreen();
                };
              }),
              (0, u.Z)((0, c.Z)(i), "_renderScrubber", function (e) {
                return i.props.showScrubber && i.state.showScrubber
                  ? r.createElement(
                      d.Z,
                      { style: W.ZP.scrubber },
                      r.createElement(A.o, { periodic: !0 }, function (t) {
                        var n = t.playerState,
                          a = (0, M.Ci)(n);
                        return r.createElement(V, {
                          accessibilityLabel: nt,
                          currentTime: (0, M.Ot)(a),
                          duration: (0, M.MU)(a),
                          isScrubbing: n.isScrubbing,
                          isSeeking: n.isSeeking,
                          playerApi: e,
                        });
                      })
                    )
                  : null;
              }),
              (0, u.Z)((0, c.Z)(i), "_renderVolume", function (e, t) {
                var n = t.isMuted,
                  a = t.volume,
                  o = e.mute,
                  c = e.setVolume,
                  l = e.unmute,
                  s = i.state,
                  u = s.containerHeight,
                  d = s.currentBreakpoint,
                  h = n ? l : o,
                  p = n ? x.cm : x.GS;
                return r.createElement(P.Z, {
                  accessibilityLabelIcon: p,
                  accessibilityLabelSlider: x.Nj,
                  containerHeight: u,
                  isMuted: n,
                  onHideSlider: i._showScrubberHandler(!0),
                  onMuteToggle: h,
                  onShowSlider: i._showScrubberHandler(!1),
                  onSliderChange: i._setVolumePercent(c),
                  size: it(d) ? "xSmall" : "medium",
                  volumePercent: 100 * a,
                });
              }),
              (0, u.Z)((0, c.Z)(i), "_renderCaptionsButton", function (e, t) {
                var n = (0, M.Ci)(t);
                if (n && n.hasCaptions) {
                  var a = i.state.currentBreakpoint,
                    o = t.areCaptionsShown,
                    c = e.toggleCaptions;
                  return r.createElement(U.Z, {
                    accessibilityLabel: o ? $e : Qe,
                    hoverLabelWithExtraSpace: i.props.showScrubber,
                    icon: o
                      ? r.createElement(_, null)
                      : r.createElement(w, null),
                    onPress: c,
                    size: it(a) ? "xSmall" : "medium",
                    testID: "captions",
                  });
                }
              }),
              (0, u.Z)((0, c.Z)(i), "_renderTimePlayed", function () {
                return r.createElement(A.o, { periodic: !0 }, function (e) {
                  var t = e.playerState,
                    n = i.state.currentBreakpoint,
                    a = (0, M.Ci)(t),
                    o = (0, M.Ov)(a),
                    c = (0, M.us)(a),
                    l = t.controls,
                    s = t.isSeeking,
                    u = l.scrubToFraction,
                    d = s && void 0 !== u && c ? u * c : (0, M.Ov)(a) || 0;
                  if (a && "number" == typeof o && c && !a.isLive) {
                    var h =
                      n === N.veryNarrow
                        ? "".concat((0, M.mr)(c - d))
                        : "".concat((0, M.mr)(d), " / ").concat((0, M.mr)(c));
                    return r.createElement(
                      j.Z,
                      {
                        style: it(n) && {
                          fontSize: E.Z.theme.fontSizes.subtext2,
                        },
                      },
                      h
                    );
                  }
                  return null;
                });
              }),
              (0, u.Z)(
                (0, c.Z)(i),
                "_renderPeriscopeOrCustomIconLink",
                function (e, t, n) {
                  var r = e.pause,
                    a = i.props.customControlBarIcon,
                    o = (0, M.Ci)(t),
                    c = n && n.hidePeriscopeLink,
                    l = null == o ? void 0 : o.broadcastShareUrl;
                  return l && Je.test(l)
                    ? i._renderPeriscopeLink(o, c, r)
                    : a
                    ? i._renderCustomIconLink(a)
                    : void 0;
                }
              ),
              (0, u.Z)((0, c.Z)(i), "_renderPeriscopeLink", function (e, t, n) {
                return r.createElement(A.o, { periodic: !0 }, function (a) {
                  if (
                    (a.playerState,
                    e && e.broadcastShareUrl && !e.unavailableInPeriscope && !t)
                  ) {
                    var o = i.state.currentBreakpoint,
                      c = new B.Z(e.broadcastShareUrl),
                      l = (0, M.Ov)(e),
                      s = (0, M._5)(e);
                    if (l && l > 0 && !e.isLive)
                      c.addSearchParam("t", l.toString());
                    else if (e.isLive && s) {
                      var u = s + (l || 0);
                      c.addSearchParam("t", u.toString());
                    }
                    return r.createElement(U.Z, {
                      accessibilityLabel: rt,
                      hoverLabelPreferredHorizontalOrientation: "start",
                      hoverLabelWithExtraSpace: i.props.showScrubber,
                      icon: r.createElement(C, null),
                      link: { pathname: c.toString(), anchorless: !0 },
                      onPress: n,
                      size: it(o) ? "xSmall" : "medium",
                      testID: "periscopeLink",
                    });
                  }
                });
              }),
              (0, u.Z)((0, c.Z)(i), "_renderCustomIconLink", function (e) {
                var t = i.state.currentBreakpoint,
                  n = new B.Z(e.link),
                  a = e.tooltipLabel,
                  o = e.onPress;
                return r.createElement(U.Z, {
                  accessibilityLabel: a,
                  hoverLabelPreferredHorizontalOrientation: "start",
                  hoverLabelWithExtraSpace: i.props.showScrubber,
                  icon: e.icon,
                  link: { pathname: n.toString(), anchorless: !0 },
                  onPress: o,
                  size: it(t) ? "xSmall" : "medium",
                });
              }),
              (0, u.Z)((0, c.Z)(i), "_showScrubberHandler", function (e) {
                return function () {
                  return i.setState({ showScrubber: e });
                };
              }),
              (0, u.Z)((0, c.Z)(i), "_setVolumePercent", function (e) {
                return function (t) {
                  e(t / 100);
                };
              }),
              (0, u.Z)((0, c.Z)(i), "_handleLayout", function (e) {
                var t = e.nativeEvent.layout,
                  n = t.height,
                  r = t.width,
                  a = i.state.currentBreakpoint,
                  o = i.props,
                  c = o.hideControls,
                  l = o.playerApi,
                  s = o.playerState;
                if (l) {
                  var u;
                  (u = c
                    ? null != s && s.isPreview
                      ? E.Z.theme.spacesPx.space40
                      : E.Z.theme.spacesPx.space12
                    : n),
                    i.props.playerApi.setCaptionDefaultOffset({ bottom: u });
                }
                var d = i._convertWidthToBreakpoint(r);
                d !== a &&
                  i.setState(function (e) {
                    return { currentBreakpoint: d };
                  });
              }),
              (0, u.Z)((0, c.Z)(i), "_convertWidthToBreakpoint", function (e) {
                var t;
                return (
                  e > K.wide
                    ? (t = N.wide)
                    : e < K.veryNarrow
                    ? (t = N.veryNarrow)
                    : e < K.narrow && (t = N.narrow),
                  t
                );
              }),
              e.containerRef)
            ) {
              var l = e.containerRef.getBoundingClientRect(),
                s = l.height,
                h = l.width;
              i.state = (0, a.Z)(
                (0, a.Z)({}, i.state),
                {},
                {
                  currentBreakpoint: i._convertWidthToBreakpoint(h),
                  containerHeight: s,
                }
              );
            }
            return i;
          }
          return (
            (0, i.Z)(
              n,
              [
                {
                  key: "render",
                  value: function () {
                    var e = this,
                      t = this.props,
                      n = t.hideControls,
                      a = t.playerApi,
                      o = t.playerDisplayOptions,
                      i = t.playerState,
                      c = this.state.currentBreakpoint;
                    return a && i
                      ? r.createElement(
                          I.Z.ObserverContext.Consumer,
                          null,
                          function (t) {
                            return r.createElement(
                              d.Z,
                              {
                                onLayout: e._handleLayout,
                                pointerEvents: "auto",
                                ref: e._parentRef,
                                style: W.i3,
                              },
                              r.createElement(G.Z, {
                                actionButton: e._renderActionButton(a, i),
                                displayDismissableControls: !n,
                                leftContent: r.createElement(
                                  r.Fragment,
                                  null,
                                  e._renderAdBadge(i),
                                  e._renderPublisherAttribution(i),
                                  c === N.wide ? e._renderMiddot(i) : null,
                                  c === N.wide ? e._renderViewCount(i) : null
                                ),
                                rightContent: r.createElement(
                                  r.Fragment,
                                  null,
                                  e._renderTimePlayed(),
                                  r.createElement(
                                    t,
                                    {
                                      focus: !0,
                                      interactionKey: ot.CAPTIONS,
                                      interactionTimeoutMs: 0,
                                      mouseover: !0,
                                    },
                                    e._renderCaptionsButton(a, i)
                                  ),
                                  e._renderVolume(a, i),
                                  r.createElement(
                                    t,
                                    {
                                      focus: !0,
                                      interactionKey: ot.PERISCOPE,
                                      interactionTimeoutMs: 0,
                                      mouseover: !0,
                                    },
                                    e._renderPeriscopeOrCustomIconLink(a, i, o)
                                  ),
                                  r.createElement(
                                    t,
                                    {
                                      focus: !0,
                                      interactionKey: ot.SETTING,
                                      interactionTimeoutMs: 0,
                                      mouseover: !0,
                                    },
                                    r.createElement(qe, {
                                      isNarrow: it(c),
                                      playerApi: a,
                                      playerState: i,
                                    })
                                  ),
                                  r.createElement(
                                    t,
                                    {
                                      focus: !0,
                                      interactionKey: ot.FULLSCREEN,
                                      interactionTimeoutMs: 0,
                                      mouseover: !0,
                                    },
                                    e._renderFullScreenButton(a, i)
                                  )
                                ),
                                scrubber: e._renderScrubber(a),
                                skipButton: r.createElement(Q, {
                                  useRefactoredLayout: !0,
                                }),
                              })
                            );
                          }
                        )
                      : null;
                  },
                },
              ],
              [
                {
                  key: "getDerivedStateFromProps",
                  value: function (e, t) {
                    return e.hideControls
                      ? (0, a.Z)((0, a.Z)({}, t), {}, { showScrubber: !0 })
                      : t;
                  },
                },
              ]
            ),
            n
          );
        })(r.PureComponent);
      (0, u.Z)(ct, "defaultProps", { showScrubber: !0 });
      const lt = ct;
      var st = {
        hidden: { display: "none", height: "1.5em" },
        shown: { display: "block", height: "1.5em" },
      };
      function ut(e) {
        return r.createElement(lt, e);
      }
    },
    64408: (e, t, n) => {
      n.d(t, {
        A9: () => i,
        Nk: () => o,
        Xo: () => l,
        ZP: () => u,
        eR: () => s,
        i3: () => a,
        rq: () => c,
      });
      var r = n(64123).Z.create(function (e) {
          return {
            root: {
              writingDirection: "ltr",
              position: "absolute",
              bottom: 0,
              cursor: "auto",
              width: "100%",
            },
            container: {
              paddingHorizontal: e.spaces.space4,
              paddingBottom: e.spaces.space2,
            },
            absoluteContainer: {
              paddingHorizontal: e.spaces.space4,
              paddingBottom: e.spaces.space2,
              width: "100%",
              position: "absolute",
              minHeight: "100%",
            },
            scrubber: {
              paddingStart: e.spaces.space4,
              paddingEnd: e.spaces.space4,
            },
            bottomBar: { width: "100%", justifyContent: "space-between" },
            actionContainer: { minHeight: e.spaces.space40 },
            flex: { flex: 1 },
            flexShrink: { flexShrink: 1 },
            flexRow: { alignItems: "center", flexDirection: "row" },
            rightContainer: { justifyContent: "flex-end" },
            leftContainer: { justifyContent: "flex-start", flexGrow: 1 },
            controlContainer: {
              flexDirection: "row",
              paddingHorizontal: e.spaces.space4,
            },
            controlsBottomOffset: {
              display: "flex",
              paddingBottom: e.spaces.space2,
            },
            withMargin: {
              marginHorizontal: e.spaces.space2,
              paddingHorizontal: e.spaces.space2,
            },
            skipButtonAffordance: { opacity: 0 },
            skipAdText: { fontVariant: ["tabular-nums"] },
          };
        }),
        a = r.root,
        o = r.container,
        i = [r.flexRow, r.bottomBar],
        c = [r.actionContainer, r.leftContainer, r.flexShrink, r.flexRow],
        l = [r.actionContainer, r.rightContainer, r.flexRow],
        s = r.skipAdText;
      const u = r;
    },
    28369: (e, t, n) => {
      n.d(t, { Z: () => S });
      var r = n(87462),
        a = n(15671),
        o = n(43144),
        i = n(97326),
        c = n(60136),
        l = n(98557),
        s = n(4942),
        u =
          (n(752),
          n(60228),
          n(19649),
          n(21694),
          n(76265),
          n(34338),
          n(55791),
          n(69358),
          n(21057),
          n(68932),
          n(49693),
          n(47522),
          n(67294)),
        d = n(96864),
        h = "click",
        p = "focused",
        m = "mousemove",
        v = "mouseover",
        b = "touch",
        f = function (e, t) {
          return function (n) {
            var r = n.observed;
            return r[e].add(t), { observed: r };
          };
        },
        y = function (e, t) {
          return function (n) {
            var r = n.observed;
            return r[e].delete(t), { observed: r };
          };
        },
        Z = u.createContext({
          observed: {
            click: new Set(),
            focused: new Set(),
            mousemove: new Set(),
            mouseover: new Set(),
          },
          Observer: function () {
            return null;
          },
        }),
        g = u.createContext(function () {
          return null;
        }),
        S = (function (e) {
          (0, c.Z)(n, e);
          var t = (0, l.Z)(n);
          function n() {
            var e;
            (0, a.Z)(this, n);
            for (var o = arguments.length, c = new Array(o), l = 0; l < o; l++)
              c[l] = arguments[l];
            return (
              (e = t.call.apply(t, [this].concat(c))),
              (0, s.Z)((0, i.Z)(e), "_timeoutCollection", {
                click: {},
                focused: {},
                mousemove: {},
                mouseover: {},
                touch: {},
              }),
              (0, s.Z)((0, i.Z)(e), "_interactionWatcherRefs", {}),
              (0, s.Z)((0, i.Z)(e), "state", {
                observed: {
                  click: new Set(),
                  focused: new Set(),
                  mousemove: new Set(),
                  mouseover: new Set(),
                  touch: new Set(),
                },
              }),
              (0, s.Z)((0, i.Z)(e), "getContext", function () {
                return {
                  observed: e.state.observed,
                  Observer: e._renderObserver,
                };
              }),
              (0, s.Z)(
                (0, i.Z)(e),
                "hasActiveInteractionWatcherChildren",
                function () {
                  return !Object.keys(e._interactionWatcherRefs).every(
                    function (t) {
                      var n = e._interactionWatcherRefs[t];
                      return !n || !n.contains(document.activeElement);
                    }
                  );
                }
              ),
              (0, s.Z)((0, i.Z)(e), "_renderObserver", function (t) {
                var n = t.children,
                  a = t.interactionKey,
                  o = t.click,
                  i = t.focus,
                  c = t.mousemove,
                  l = t.mouseover,
                  s = t.touch,
                  d = t.interactionTimeoutMs,
                  h = void 0 === d ? 2e3 : d,
                  p = {};
                return (
                  o && (p.onClick = e._handleClick(a, h)),
                  i &&
                    ((p.onBlur = e._handleBlur(a, h)),
                    (p.onFocus = e._handleActive(a))),
                  c && (p.onMouseMove = e._handleMouseMove(a, h)),
                  l &&
                    ((p.onMouseEnter = e._handleMouseEnter(a)),
                    (p.onMouseLeave = e._handleMouseLeave(a))),
                  s &&
                    ((p.onTouchStart = e._handleTouchStart(a)),
                    (p.onTouchEnd = e._handleTouchEnd(a, h))),
                  u.createElement(
                    "div",
                    (0, r.Z)({}, p, {
                      ref: function (t) {
                        if (!a)
                          throw new Error(
                            "Observer requires an `interactionKey` prop for storing refs."
                          );
                        e._interactionWatcherRefs[a] = t;
                      },
                    }),
                    n
                  )
                );
              }),
              (0, s.Z)((0, i.Z)(e), "_handleMouseEnter", function (t) {
                return function () {
                  e.setState(f(v, t));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleMouseLeave", function (t) {
                return function () {
                  e.setState(y(v, t));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleTouchStart", function (t) {
                return function () {
                  e.setState(f(b, t));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleTouchEnd", function (t, n) {
                return function () {
                  var r = b;
                  clearTimeout(e._timeoutCollection.touch[t]),
                    n
                      ? (e._timeoutCollection.touch[t] = setTimeout(
                          function () {
                            return e.setState(y(r, t));
                          },
                          n
                        ))
                      : e.setState(y(r, t));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleMouseMove", function (t, n) {
                return function () {
                  var r = m;
                  e.state.observed[r].has(t) || e.setState(f(r, t)),
                    clearTimeout(e._timeoutCollection[r][t]),
                    (e._timeoutCollection[r][t] = setTimeout(function () {
                      return e.setState(y(r, t));
                    }, n));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleClick", function (t, n) {
                return function () {
                  var r = h;
                  e.state.observed.click.has(t) || e.setState(f(r, t)),
                    clearTimeout(e._timeoutCollection.click[t]),
                    (e._timeoutCollection.click[t] = setTimeout(function () {
                      return e.setState(y(r, t));
                    }, n));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleActive", function (t) {
                return function () {
                  var n = p;
                  clearTimeout(e._timeoutCollection[n][t]);
                  var r = e.hasActiveInteractionWatcherChildren();
                  d.ZP.hadKeyboardEvent && r && e.setState(f(n, t));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleBlur", function (t, n) {
                return function () {
                  var r = p;
                  clearTimeout(e._timeoutCollection[r][t]),
                    e.state.observed[r].has(t) &&
                      (e._timeoutCollection[r][t] = setTimeout(
                        e._handleFocusReset(t),
                        n
                      ));
                };
              }),
              (0, s.Z)((0, i.Z)(e), "_handleFocusReset", function (t) {
                return function () {
                  var n = p;
                  e.setState(y(n, t)), clearTimeout(e._timeoutCollection[n][t]);
                };
              }),
              e
            );
          }
          return (
            (0, o.Z)(n, [
              {
                key: "componentWillUnmount",
                value: function () {
                  var e = this;
                  Object.keys(this._timeoutCollection).forEach(function (t) {
                    var n = e._timeoutCollection[t];
                    Object.keys(n).forEach(function (e) {
                      clearTimeout(n[e]);
                    });
                  });
                },
              },
              {
                key: "render",
                value: function () {
                  var e = this.props.children;
                  if (!e) throw new Error("component requires children prop.");
                  var t = this._renderObserver;
                  return u.createElement(
                    n.ObserverContext.Provider,
                    { value: t },
                    u.createElement(
                      n.Context.Provider,
                      { value: this.getContext() },
                      e
                    )
                  );
                },
              },
            ]),
            n
          );
        })(u.Component);
      (0, s.Z)(S, "Context", Z), (0, s.Z)(S, "ObserverContext", g);
    },
    45912: (e, t, n) => {
      n.d(t, { Z: () => r });
      const r = {
        ArrowDown: "ArrowDown",
        ArrowUp: "ArrowUp",
        ArrowLeft: "left",
        ArrowRight: "right",
        Enter: "Enter",
        Escape: "Escape",
        Space: "space",
        Tab: "Tab",
        K: "k",
        M: "m",
        C: "c",
        0: "0",
        1: "1",
        2: "2",
        3: "3",
        4: "4",
        5: "5",
        6: "6",
        7: "7",
        8: "8",
        9: "9",
        Home: "home",
        End: "end",
      };
    },
    7921: (e, t, n) => {
      n.d(t, {
        GS: () => l,
        Js: () => i,
        M2: () => c,
        Nj: () => u,
        cm: () => s,
        gF: () => o,
        iG: () => h,
        lO: () => d,
      });
      var r = n(74387),
        a = n.n(r),
        o = a().fb236728,
        i = a().e9bd453e,
        c = a().f17dfdb6,
        l = a().ec8ab8b4,
        s = a().b8b6344a,
        u = a().c9a642fa,
        d = a().c27e60b0,
        h = a().d2969f10;
    },
    19448: (e, t, n) => {
      n.d(t, {
        Be: () => y,
        C5: () => m,
        Cf: () => d,
        DD: () => f,
        DP: () => Z,
        I_: () => u,
        L7: () => s,
        LH: () => i,
        PN: () => b,
        Pr: () => o,
        SH: () => c,
        WB: () => S,
        _3: () => l,
        bl: () => g,
        cB: () => v,
        iX: () => h,
        st: () => p,
      });
      var r = n(74387),
        a = n.n(r),
        o = a().eeb64451,
        i = a().f3c268a5,
        c = a().g60001bb,
        l = a().dff1ddd9,
        s = a().b0b22805,
        u = a().e8733ed9,
        d = a().i3b7a017,
        h = a().c67e71aa,
        p = a().a6ada13e,
        m = a().j0f12222,
        v = a().f569f7c8,
        b = a().j0c6772a,
        f = a().f73003aa,
        y = a().b3112b8a,
        Z = a().h6333ad0,
        g = a().c59da417,
        S = a().c3c147cf;
    },
    7226: (e, t, n) => {
      n.d(t, {
        $2: () => r,
        CX: () => l,
        EB: () => c,
        Eq: () => a,
        ak: () => i,
        wF: () => o,
      });
      var r = { VISIT: "url", WATCH: "watch" },
        a = {
          watch_now: "watch_now",
          visit_site: "visit_site",
          shop: "shop",
          see_more: "see_more",
          go_to: "go_to",
        },
        o = {
          MEDIA: "media_entity",
          GIF: "gif",
          VMAP: "vmap",
          BROADCAST: "broadcast",
        },
        i = { AD: "ad", CONTENT: "content" },
        c = { BROADCAST: "broadcast", DM: "dm", TWEET: "tweet" },
        l = 720;
    },
    82970: (e, t, n) => {
      n.d(t, {
        Ci: () => R,
        MU: () => S,
        Ot: () => g,
        Ov: () => _,
        XE: () => f,
        _5: () => T,
        c9: () => y,
        mr: () => E,
        sI: () => w,
        us: () => k,
        xB: () => C,
      }),
        n(70560),
        n(6203),
        n(25728),
        n(60228),
        n(34338);
      var r = n(74387),
        a = n.n(r),
        o = n(22507),
        i = n(7226),
        c = a().i3b7a017,
        l = a().ie5d110f,
        s = a().df5f11b3,
        u = a().a7cd5cf4,
        d = a().b6eb8f6a,
        h = a().dcc2b9b3,
        p = a().hf4ffd4d,
        m = a().f6e90cd7,
        v = a().e7d191ed,
        b = a().h1888a33,
        f = function (e) {
          var t,
            n = e.viewerCount;
          return n || 0 === n
            ? b({
                viewerCount: ((t = n), "number" == typeof t ? (0, o.wl)(t) : t),
              })
            : null;
        },
        y = function (e) {
          return e
            ? (function () {
                var e =
                    arguments.length > 0 && void 0 !== arguments[0]
                      ? arguments[0]
                      : {},
                  t = e.durationSeconds,
                  n = e.isBroadcast,
                  r = e.isLive,
                  a = e.timecode,
                  o = e.videoTrack,
                  i = [],
                  c = n || r ? d : u,
                  l = r ? p : h;
                if (
                  (i.push(l({ locVideoType: c })),
                  "number" == typeof t && t && !r)
                ) {
                  var s = Z(t),
                    b = s.hoursWord,
                    y = s.minutesWord,
                    g = s.secondsWord;
                  i.push(m({ hoursWord: b, minutesWord: y, secondsWord: g }));
                }
                if ("number" == typeof a && a) {
                  var S = Z(a),
                    _ = S.hoursWord,
                    k = S.minutesWord,
                    w = S.secondsWord;
                  i.push(v({ hoursWord: _, minutesWord: k, secondsWord: w }));
                }
                var R = o && f(o);
                return R && i.push(R), i.join(". ");
              })({
                isLive: e.isLive,
                isBroadcast: e.contentType === i.wF.BROADCAST,
                durationSeconds: k(e),
                timecode: T(e),
                videoTrack: e,
              })
            : "";
        },
        Z = function (e) {
          var t = L(e),
            n = t.hours,
            r = t.minutes,
            a = t.seconds,
            o = { hoursWord: "", minutesWord: "", secondsWord: "" };
          return 0 === a && 0 === r && 0 === n && 0 === r
            ? ((o.secondsWord = c(0)), o)
            : ((o.hoursWord = n > 0 ? s(n) : ""),
              (o.minutesWord = r > 0 ? l(r) : ""),
              (o.secondsWord = a > 0 ? c(a) : ""),
              o);
        },
        g = function (e) {
          return e ? (e.currentTimeMs || 0) / 1e3 : void 0;
        },
        S = function (e) {
          return e ? (e.durationMs || 0) / 1e3 : void 0;
        },
        _ = function (e) {
          var t = g(e);
          return t && Math.round(t);
        },
        k = function (e) {
          var t = S(e);
          return t && Math.round(t);
        },
        w = function (e) {
          return e.tracks.find(function (e) {
            return 0 === e.id;
          });
        },
        R = function (e) {
          return e.tracks.find(function (t) {
            return t.id === e.currentTrackId;
          });
        },
        C = function (e) {
          return e.controls && e.controls.isPosterShown ? w(e) : R(e);
        },
        T = function (e) {
          if (e) {
            var t = e.requestedTimecode;
            return t && t > 0 ? t : e.replayEditedStartTime;
          }
        },
        E = function (e) {
          var t = L(e),
            n = t.hours,
            r = t.minutes,
            a = t.seconds,
            o = a < 10 ? "0".concat(a) : a,
            i = r < 10 && n ? "0".concat(r) : r;
          return n
            ? "".concat(n, ":").concat(i, ":").concat(o)
            : "".concat(i, ":").concat(o);
        },
        L = function (e) {
          return {
            hours: Math.floor(e / 3600),
            minutes: Math.floor((e % 3600) / 60),
            seconds: Math.floor(e % 60),
          };
        };
    },
    73195: (e, t, n) => {
      n.d(t, { Z: () => o });
      var r = n(15671),
        a = n(43144);
      n(752),
        n(60228),
        n(21694),
        n(76265),
        n(78730),
        n(79307),
        n(64043),
        n(22462),
        n(61514),
        n(34338);
      const o = (function () {
        function e(t) {
          (0, r.Z)(this, e);
          try {
            this.parser = new URL(t);
          } catch (e) {
            (this.parser = document.createElement("a")), (this.parser.href = t);
          }
        }
        return (
          (0, a.Z)(e, [
            {
              key: "getHostname",
              value: function () {
                return this.parser.hostname;
              },
            },
            {
              key: "getPath",
              value: function () {
                return this.parser.pathname;
              },
            },
            {
              key: "isSafe",
              value: function () {
                return !!this.parser.protocol.match(/^https?:$/);
              },
            },
            {
              key: "addSearchParam",
              value: function (e, t) {
                this.parser.search
                  ? (this.parser.search = ""
                      .concat(this.parser.search, "&")
                      .concat(e, "=")
                      .concat(t))
                  : (this.parser.search = "?".concat(e, "=").concat(t));
              },
            },
            {
              key: "toString",
              value: function () {
                return this.parser.href;
              },
            },
          ]),
          e
        );
      })();
    },
    64995: (e, t, n) => {
      n.d(t, { Z: () => T });
      var r = n(87462),
        a = n(45987),
        o = n(15671),
        i = n(43144),
        c = n(97326),
        l = n(60136),
        s = n(98557),
        u = n(4942),
        d = (n(34338), n(67294)),
        h = n(67177),
        p = n(74387),
        m = n.n(p),
        v = n(63138),
        b = n(68563),
        f = n(5352),
        y = n(81443),
        Z = n(86953),
        g = n(86815),
        S = n(64123),
        _ = [
          "accessibilityLabelIcon",
          "accessibilityLabelSlider",
          "containerHeight",
          "isMuted",
          "onHideSlider",
          "onMuteToggle",
          "onShowSlider",
          "onSliderChange",
          "pullRight",
          "sliderColor",
          "volumePercent",
          "withGraySliderTrack",
          "withNavigationSliderBackground",
        ],
        k = m().b3160a69,
        w = (function (e) {
          (0, l.Z)(n, e);
          var t = (0, s.Z)(n);
          function n() {
            var e;
            (0, o.Z)(this, n);
            for (var r = arguments.length, a = new Array(r), i = 0; i < r; i++)
              a[i] = arguments[i];
            return (
              (e = t.call.apply(t, [this].concat(a))),
              (0, u.Z)((0, c.Z)(e), "state", {
                showSlider: !1,
                isSliderActive: !1,
              }),
              (0, u.Z)((0, c.Z)(e), "_handleButtonLayoutChange", function (t) {
                var n = e.props.containerHeight,
                  r = e.state.sliderMaxHeight,
                  a = t.nativeEvent.layout.height;
                if (n) {
                  var o = "".concat(n - a - S.Z.theme.spacesPx.space20, "px");
                  o !== r && e.setState({ sliderMaxHeight: o });
                }
              }),
              (0, u.Z)((0, c.Z)(e), "_handleSliderActive", function (t) {
                return e.setState({ isSliderActive: t });
              }),
              (0, u.Z)((0, c.Z)(e), "_showSlider", function () {
                return e.setState({ showSlider: !0 });
              }),
              (0, u.Z)((0, c.Z)(e), "_hideSlider", function () {
                return e.setState({ showSlider: !1 });
              }),
              (0, u.Z)((0, c.Z)(e), "_shouldShowSlider", function (e) {
                return e.showSlider || e.isSliderActive;
              }),
              (0, u.Z)((0, c.Z)(e), "_normalizeValue", function (e) {
                return Math.max(0, Math.min(e, 100));
              }),
              (0, u.Z)((0, c.Z)(e), "_getSliderMarginStyles", function (e) {
                var t = null != e ? e : "medium";
                return C["large" === t ? "xLarge" : t];
              }),
              (0, u.Z)((0, c.Z)(e), "_handleKeyDown", function (t) {
                var n = e.props,
                  r = n.onSliderChange,
                  a = n.volumePercent,
                  o = t.altKey,
                  i = t.ctrlKey,
                  c = t.metaKey;
                if (!(o || i || c)) {
                  var l = t.key === f.Z.ArrowUp || t.key === f.Z.ArrowRight,
                    s = t.key === f.Z.ArrowDown || t.key === f.Z.ArrowLeft;
                  if (l || s) {
                    var u = e._normalizeValue(a + 10 * (l ? 1 : -1));
                    r && r(u), t.preventDefault();
                  }
                }
              }),
              e
            );
          }
          return (
            (0, i.Z)(n, [
              {
                key: "componentDidUpdate",
                value: function (e, t) {
                  var n = this.props,
                    r = n.onHideSlider,
                    a = n.onShowSlider;
                  if (n.onSliderChange) {
                    var o = this._shouldShowSlider(t),
                      i = this._shouldShowSlider(this.state);
                    !o && i && a && a(), o && !i && r && r();
                  }
                },
              },
              {
                key: "render",
                value: function () {
                  var e = this,
                    t = this.props,
                    n = t.accessibilityLabelIcon,
                    o = t.accessibilityLabelSlider,
                    i = t.containerHeight,
                    c = t.isMuted,
                    l = t.onHideSlider,
                    s = t.onMuteToggle,
                    u = t.onShowSlider,
                    p = t.onSliderChange,
                    m = t.pullRight,
                    f = t.sliderColor,
                    w = t.volumePercent,
                    C = t.withGraySliderTrack,
                    T = t.withNavigationSliderBackground,
                    E = (0, a.Z)(t, _),
                    L = c
                      ? d.createElement(v.Z, null)
                      : d.createElement(b.Z, null),
                    P = T
                      ? R.sliderWithNavigationBackground
                      : R.sliderWithDefaultBackground;
                  return d.createElement(
                    Z.Z,
                    {
                      disabled: !p,
                      onFocusRingGained: p ? this._showSlider : void 0,
                      onFocusRingLost: p ? this._hideSlider : void 0,
                      onHoverIn: p ? this._showSlider : void 0,
                      onHoverOut: p ? this._hideSlider : void 0,
                    },
                    d.createElement(
                      h.Z,
                      { onKeyDown: p ? this._handleKeyDown : void 0 },
                      d.createElement(
                        y.ZP,
                        (0, r.Z)(
                          {
                            accessibilityLabel: n,
                            icon: L,
                            onLayout: this._handleButtonLayoutChange,
                            onPress: s,
                            pullRight: m,
                            type: "onMediaText",
                          },
                          E
                        )
                      ),
                      p &&
                        d.createElement(
                          Z.Z,
                          { onFocusRingGained: u, onFocusRingLost: l },
                          function (t) {
                            var n = t.isFocusedWithin;
                            return d.createElement(
                              h.Z,
                              {
                                style: [
                                  R.sliderBackground,
                                  P,
                                  e._getSliderMarginStyles(E.size),
                                  n || e._shouldShowSlider(e.state)
                                    ? null
                                    : S.Z.visuallyHidden,
                                  !!i && { maxHeight: e.state.sliderMaxHeight },
                                ],
                              },
                              d.createElement(g.Z, {
                                accessibilityLabel: o,
                                accessibilityLabelValueText: k({
                                  volumePercent: w,
                                }),
                                color: f || "white",
                                isVertical: !0,
                                keyboardStep: 10,
                                max: 100,
                                min: 0,
                                onActive: e._handleSliderActive,
                                onChange: p,
                                step: 1,
                                value: c ? 0 : w || 0,
                                withGrayBackground: C,
                              })
                            );
                          }
                        )
                    )
                  );
                },
              },
            ]),
            n
          );
        })(d.PureComponent);
      (0, u.Z)(w, "defaultProps", { pullRight: !1 });
      var R = S.Z.create(function (e) {
          return {
            sliderBackground: {
              bottom: 0,
              borderRadius: e.borderRadii.xLarge,
              height: "calc(".concat(e.spaces.space64, "*2)"),
              start: e.spaces.space4,
              position: "absolute",
              padding: e.spaces.space12,
              paddingVertical: e.spaces.space16,
              end: e.spaces.space4,
            },
            sliderWithDefaultBackground: {
              backgroundColor: e.colors.translucentBlack30,
            },
            sliderWithNavigationBackground: {
              backgroundColor: e.colors.navigationBackground,
              boxShadow: e.boxShadows.xSmall,
            },
          };
        }),
        C = S.Z.create(function (e) {
          var t = e.spaces,
            n = e.spacesPx,
            r = "".concat(n.space16 + n.space4 + n.space2, "px"),
            a = "".concat(n.space20 + n.space24, "px"),
            o = "".concat(n.space12 + n.space40, "px");
          return {
            xSmall: { marginBottom: t.space24 },
            small: { marginBottom: t.space32 },
            medium: { marginBottom: t.space36 },
            large: { marginBottom: a },
            xLarge: { marginBotom: o },
            smallCompact: { marginBottom: r },
            DEPRECATED_normalCompact: { marginBottom: t.space32 },
            DEPRECATED_normal: { marginBottom: t.space40 },
          };
        });
      const T = w;
    },
    2486: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(1413),
        a = n(67294),
        o = n(37353),
        i = n(77956),
        c = n(7960),
        l = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            t = a.useContext(i.Z);
          return (0, o.Z)(
            "svg",
            (0, r.Z)(
              (0, r.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [c.Z.root, e.style, t && c.Z.iconRTL],
                viewBox: "0 0 24 24",
                children: a.createElement(
                  "g",
                  null,
                  a.createElement("path", {
                    d: "M21.457 3.96L16.414 9H21v2h-8V3h2v4.59l5.043-5.05 1.414 1.42zM3 13h8v8H9v-4.59l-5.043 5.05-1.414-1.42L7.586 15H3v-2z",
                  })
                ),
              }
            )
          );
        };
      l.metadata = { width: 24, height: 24 };
      const s = l;
    },
    43646: (e, t, n) => {
      n.d(t, { Z: () => s });
      var r = n(1413),
        a = n(67294),
        o = n(37353),
        i = n(77956),
        c = n(7960),
        l = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : {},
            t = a.useContext(i.Z);
          return (0, o.Z)(
            "svg",
            (0, r.Z)(
              (0, r.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [c.Z.root, e.style, t && c.Z.iconRTL],
                viewBox: "0 0 24 24",
                children: a.createElement(
                  "g",
                  null,
                  a.createElement("path", {
                    d: "M13 3h8v8h-2V6.41l-5.043 5.05-1.414-1.42L17.586 5H13V3zm-1.543 10.96L6.414 19H11v2H3v-8h2v4.59l5.043-5.05 1.414 1.42z",
                  })
                ),
              }
            )
          );
        };
      l.metadata = { width: 24, height: 24 };
      const s = l;
    },
    97781: (e, t, n) => {
      n.d(t, { Z: () => l });
      var r = n(1413),
        a = n(67294),
        o = n(37353),
        i = n(7960),
        c = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, o.Z)(
            "svg",
            (0, r.Z)(
              (0, r.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [i.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: a.createElement(
                  "g",
                  null,
                  a.createElement("path", {
                    d: "M12 4c-4.418 0-8 3.58-8 8s3.582 8 8 8c3.806 0 6.993-2.66 7.802-6.22l1.95.44C20.742 18.67 16.76 22 12 22 6.477 22 2 17.52 2 12S6.477 2 12 2c3.272 0 6.176 1.57 8 4V3.5h2v6h-6v-2h2.616C17.175 5.39 14.749 4 12 4z",
                  })
                ),
              }
            )
          );
        };
      c.metadata = { width: 24, height: 24 };
      const l = c;
    },
  },
]);
