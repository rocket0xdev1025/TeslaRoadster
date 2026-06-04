"use strict";
(self.webpackChunkembed_iframe = self.webpackChunkembed_iframe || []).push([
  [8941],
  {
    14525: (e, t, n) => {
      n.d(t, { Z: () => M });
      var i,
        o = n(87462),
        r = n(45987),
        a = (n(50886), n(67294)),
        s = n(15671),
        l = n(43144),
        c = n(97326),
        d = n(60136),
        h = n(98557),
        u = n(4942),
        f =
          (n(41830),
          n(76801),
          n(43843),
          n(34338),
          n(49693),
          n(60228),
          n(47522),
          n(97195),
          n(77049),
          n(21694),
          n(86218)),
        v = n(67177),
        p = n(74387),
        b = n.n(p),
        _ = n(75851),
        g = n(47794),
        y = n(80962),
        w = n(16942),
        m = n(55793),
        Z = n(38190),
        C = n(81443),
        k = n(2883),
        L = n(64123),
        I = n(5352),
        x = n(16508);
      var P = b().gea7aa3c,
        T = b().b6462b32,
        B = function () {
          return (
            (function () {
              if (void 0 !== i || !x.canUseDOM) return i;
              var e = document.createElement("template");
              e.innerHTML =
                '<div dir="rtl" style="width: 1px; height: 1px; position: fixed; top: 0px; left: 0px; overflow: hidden"><div style="width: 2px"><span style="display: inline-block; width: 1px"></span><span style="display: inline-block; width: 1px"></span></div></div>';
              var t = e.content.firstChild;
              if (!(t && t instanceof window.HTMLElement)) return i;
              document.body && document.body.appendChild(t);
              var n = t.scrollLeft;
              return t.remove(), (i = 0 === n);
            })() || !f.Z.getConstants().isRTL
          );
        },
        R = Object.freeze(["INPUT", "SELECT", "TEXTAREA"]);
      function S(e) {
        var t = e.event,
          n = e.isCarouselLocked,
          i = t.key,
          o = t.target;
        return (
          [I.Z.ArrowLeft, I.Z.ArrowRight].includes(i) &&
          !n &&
          !(
            (function (e) {
              return e instanceof HTMLElement && e.isContentEditable;
            })(o) ||
            (function (e) {
              return e instanceof HTMLElement && R.includes(e.nodeName);
            })(o)
          )
        );
      }
      var N = (function (e) {
        (0, d.Z)(n, e);
        var t = (0, h.Z)(n);
        function n() {
          var e;
          (0, s.Z)(this, n);
          for (var i = arguments.length, o = new Array(i), r = 0; r < i; r++)
            o[r] = arguments[r];
          return (
            (e = t.call.apply(t, [this].concat(o))),
            (0, u.Z)((0, c.Z)(e), "_list", a.createRef()),
            (0, u.Z)(
              (0, c.Z)(e),
              "_focusedTabIndex",
              e.props.visibleItemIndex || 0
            ),
            (0, u.Z)((0, c.Z)(e), "_childRefs", {}),
            (0, u.Z)((0, c.Z)(e), "_scrollLeft", 0),
            (0, u.Z)((0, c.Z)(e), "state", {
              buttonWidth: 0,
              hidePrevButton: !0,
              hideNextButton: !0,
              swipeableWidth: void 0,
            }),
            (0, u.Z)((0, c.Z)(e), "_setChildRef", function (t) {
              return function (n) {
                e._childRefs[t] = n;
              };
            }),
            (0, u.Z)((0, c.Z)(e), "_handlePreviousClick", function (t) {
              t.stopPropagation(), e._goToPreviousPage();
            }),
            (0, u.Z)((0, c.Z)(e), "_handleNextClick", function (t) {
              t.stopPropagation(), e._goToNextPage();
            }),
            (0, u.Z)((0, c.Z)(e), "_handleSwipeableLayout", function (t) {
              var n = t.nativeEvent.layout.width;
              n !== e.state.swipeableWidth &&
                (void 0 !== e.props.swipeablePaddingLeft &&
                void 0 !== e.props.swipeablePaddingRight &&
                e._list.current &&
                e._list.current.setNativeProps
                  ? e._list.current.setNativeProps({
                      style: {
                        scrollPadding: "0 "
                          .concat(e.props.swipeablePaddingRight, "px 0 ")
                          .concat(e.props.swipeablePaddingLeft, "px"),
                      },
                    })
                  : e._list.current &&
                    e._list.current.setNativeProps &&
                    e.state.buttonWidth &&
                    e._list.current.setNativeProps({
                      style: {
                        scrollPadding: "0 ".concat(e.state.buttonWidth, "px"),
                      },
                    }),
                e.setState({ swipeableWidth: n }));
            }),
            (0, u.Z)((0, c.Z)(e), "_handleButtonLayout", function (t) {
              var n = t.nativeEvent.layout.width,
                i = e.state.buttonWidth;
              n > 0 && n !== i && e.setState({ buttonWidth: n });
            }),
            (0, u.Z)((0, c.Z)(e), "_handleItemClick", function (t) {
              return function () {
                e._goToItem(t), (e._focusedTabIndex = t);
              };
            }),
            (0, u.Z)((0, c.Z)(e), "_handleKeyDown", function (t) {
              var n = t.key,
                i = e.props,
                o = i.children,
                r = i.isLocked,
                a = i.withWraparound;
              if (S({ event: t, isCarouselLocked: r })) {
                t.preventDefault();
                var s = e._focusedTabIndex,
                  l = s;
                if (
                  (!f.Z.getConstants().isRTL && n === I.Z.ArrowLeft) ||
                  (f.Z.getConstants().isRTL && n === I.Z.ArrowRight)
                ) {
                  var c = a ? o.length - 1 : 0;
                  l = 0 === s ? c : s - 1;
                }
                if (
                  (!f.Z.getConstants().isRTL && n === I.Z.ArrowRight) ||
                  (f.Z.getConstants().isRTL && n === I.Z.ArrowLeft)
                ) {
                  var d = a ? 0 : o.length - 1;
                  l = s === o.length - 1 ? d : s + 1;
                }
                e._focusItem(l);
              }
            }),
            (0, u.Z)((0, c.Z)(e), "_setupIntersectionObserver", function () {
              window.IntersectionObserver &&
                ((e._observer = new window.IntersectionObserver(
                  e._handleIntersection,
                  {
                    root: e._list.current,
                    rootMargin: "5px",
                    threshold: [0.5, 1],
                  }
                )),
                e._observeChildRefs());
            }),
            (0, u.Z)((0, c.Z)(e), "_observeChildRefs", function () {
              e._observer &&
                (e._observer.disconnect(),
                (0, y.Z)(e._childRefs).forEach(function (t) {
                  t && e._observer.observe(t);
                }));
            }),
            (0, u.Z)((0, c.Z)(e), "_handleIntersection", function (t, n) {
              var i = e.props,
                o = i.children,
                r = i.onVisibleRangeChange;
              e._handleScrollDebounce(),
                t.forEach(function (t) {
                  var i = Array.from(n.root.children).indexOf(t.target);
                  0 === i
                    ? e.setState({ hidePrevButton: 1 === t.intersectionRatio })
                    : i === o.length - 1 &&
                      e.setState({ hideNextButton: 1 === t.intersectionRatio }),
                    -1 !== i &&
                      r &&
                      r({ index: i, intersectionRatio: t.intersectionRatio });
                });
            }),
            (0, u.Z)((0, c.Z)(e), "_handleScroll", function () {
              var t = e.props.onScroll,
                n = e.state.swipeableWidth;
              if (t && n) {
                var i = e._getLeftOffset(n);
                t({ previous: e._scrollLeft, next: i }), (e._scrollLeft = i);
              }
            }),
            (0, u.Z)(
              (0, c.Z)(e),
              "_handleScrollDebounce",
              (0, w.Z)(e._handleScroll, 500)
            ),
            (0, u.Z)((0, c.Z)(e), "_goToOffset", function (t) {
              if (!e.props.isLocked) {
                var n = e._list.current;
                if (n instanceof window.HTMLElement)
                  if (f.Z.getConstants().isRTL)
                    if (B()) e._scrollToOffset(-t);
                    else {
                      var i = n.scrollWidth - (e.state.swipeableWidth || 0);
                      e._scrollToOffset(i - t);
                    }
                  else e._scrollToOffset(t);
                else e._scrollToOffset(t);
              }
            }),
            (0, u.Z)((0, c.Z)(e), "_scrollToOffset", function (t, n) {
              var i = e._list.current;
              i &&
                i.scrollTo &&
                i.scrollTo({ left: t, behavior: e._getScrollBehavior(n) });
            }),
            (0, u.Z)((0, c.Z)(e), "_getLeftOffset", function (t) {
              var n,
                i = e._list.current,
                o = i ? i.scrollLeft : 0,
                r = i ? i.scrollWidth : 0;
              return (
                (n = f.Z.getConstants().isRTL
                  ? B() && f.Z.getConstants().isRTL
                    ? -1 * Math.min(0, o)
                    : -1 * Math.min(0, o - (r - t))
                  : o),
                Math.ceil(n)
              );
            }),
            (0, u.Z)((0, c.Z)(e), "_goToPreviousPage", function () {
              var t = e.state.swipeableWidth,
                n = void 0 === t ? 0 : t;
              e._goToOffset(e._getLeftOffset(n) - n);
            }),
            (0, u.Z)((0, c.Z)(e), "_goToNextPage", function () {
              var t = e.state.swipeableWidth,
                n = void 0 === t ? 0 : t;
              e._goToOffset(e._getLeftOffset(n) + n);
            }),
            e
          );
        }
        return (
          (0, l.Z)(n, [
            {
              key: "componentDidMount",
              value: function () {
                var e = this.props,
                  t = e.visibleItemIndex,
                  n = e.withGlobalKeyboardNavigation;
                t && this._goToInitialItem(t),
                  n &&
                    window.document.addEventListener(
                      "keydown",
                      this._handleKeyDown
                    ),
                  this._setupIntersectionObserver();
              },
            },
            {
              key: "componentDidUpdate",
              value: function (e, t) {
                this.props.updateObserverWithChildren &&
                  e.children.length !== this.props.children.length &&
                  this._observeChildRefs(),
                  this._handleSelectedItemChange(e),
                  void 0 !== this.props.swipeablePaddingLeft &&
                  void 0 !== this.props.swipeablePaddingRight &&
                  this._list.current &&
                  this._list.current.setNativeProps
                    ? this._list.current.setNativeProps({
                        style: {
                          scrollPadding: "0 "
                            .concat(this.props.swipeablePaddingRight, "px 0 ")
                            .concat(this.props.swipeablePaddingLeft, "px"),
                        },
                      })
                    : this._list.current &&
                      this._list.current.setNativeProps &&
                      this.state.buttonWidth !== t.buttonWidth &&
                      this._list.current.setNativeProps({
                        style: {
                          scrollPadding: "0 ".concat(
                            this.state.buttonWidth,
                            "px"
                          ),
                        },
                      }),
                  e.withGlobalKeyboardNavigation !==
                    this.props.withGlobalKeyboardNavigation &&
                    (this.props.withGlobalKeyboardNavigation
                      ? window.document.addEventListener(
                          "keydown",
                          this._handleKeyDown
                        )
                      : window.document.removeEventListener(
                          "keydown",
                          this._handleKeyDown
                        ));
              },
            },
            {
              key: "componentWillUnmount",
              value: function () {
                this._observer && this._observer.disconnect(),
                  window.document.removeEventListener(
                    "keydown",
                    this._handleKeyDown
                  );
              },
            },
            {
              key: "render",
              value: function () {
                var e = this.props,
                  t = e.accessibilityLabel,
                  n = e.style;
                return a.createElement(
                  v.Z,
                  {
                    accessibilityLabel: t,
                    accessibilityLiveRegion: "polite",
                    accessibilityRole: "navigation",
                    onKeyDown: this._handleKeyDown,
                    style: [E.root, n],
                  },
                  this._renderChildren()
                );
              },
            },
            {
              key: "_renderChildren",
              value: function () {
                var e = this,
                  t = this.props,
                  n = t.children,
                  i = t.childrenStyle,
                  o = t.isLocked,
                  r = this._getWithOffscreenItems(),
                  s =
                    f.Z.getConstants().isRTL &&
                    ((m.ZP.isIOS() && m.ZP.iOSVersion() < 14) ||
                      (m.ZP.isSafari() &&
                        m.ZP.isMac() &&
                        m.ZP.safariVersion() < 14));
                return a.createElement(
                  k.Z,
                  { interactiveStyles: null, style: E.swipeableContainer },
                  function (t) {
                    var l = t.isFocused,
                      c = t.isFocusedWithin,
                      d = t.isHovered;
                    return a.createElement(
                      a.Fragment,
                      null,
                      e._renderPreviousButton(d || l || c),
                      a.createElement(
                        v.Z,
                        {
                          onLayout: e._handleSwipeableLayout,
                          style: [E.swipeable, !r && { overflow: "hidden" }],
                          testID: "ScrollSnap-SwipeableList",
                        },
                        a.createElement(
                          v.Z,
                          {
                            accessibilityRole: "tablist",
                            ref: e._list,
                            style: [
                              E.list,
                              o ? E.notScrollable : E.scrollable,
                              s && E.listSafariRtl,
                              r && E.addRoomForOffscreenItems,
                            ],
                            testID: "ScrollSnap-List",
                          },
                          n.map(function (t, n) {
                            return a.createElement(
                              v.Z,
                              {
                                accessibilityRole: "presentation",
                                key: n,
                                onClick: e._handleItemClick(n),
                                ref: e._setChildRef(n),
                                style: [E.item, i],
                              },
                              t
                            );
                          })
                        )
                      ),
                      e._renderNextButton(d || l || c)
                    );
                  }
                );
              },
            },
            {
              key: "_renderPreviousButton",
              value: function (e) {
                var t = this.props,
                  n = t.dominantButtonColor,
                  i = t.isLocked,
                  o = t.navButtonStyle,
                  r = t.showNavButtonsOnHover,
                  s = t.withAddedNavButtonClickArea,
                  l = this.state.hidePrevButton || (r && !e) || i,
                  c = a.createElement(_.Z, {
                    style: [E.navButtonIcon, l && E.navButtonIconDisabled],
                  }),
                  d = s && [E.navClickableArea, E.navClickableAreaPrev];
                return a.createElement(
                  v.Z,
                  {
                    onClick: this._handlePreviousClick,
                    style: [
                      E.navButton,
                      d,
                      o,
                      l && E.hiddenNavButton,
                      !Z.Z.reducedMotionEnabled && E.navButtonAnimation,
                    ],
                    testID: "ScrollSnap-prevButtonWrapper",
                  },
                  a.createElement(C.ZP, {
                    accessibilityLabel: T,
                    disabled: l,
                    dominantColor: n,
                    icon: c,
                    onClick: this._handlePreviousClick,
                    onLayout: this._handleButtonLayout,
                    type: "onMediaDominantColorFilled",
                  })
                );
              },
            },
            {
              key: "_renderNextButton",
              value: function (e) {
                var t = this.props,
                  n = t.dominantButtonColor,
                  i = t.isLocked,
                  o = t.navButtonStyle,
                  r = t.showNavButtonsOnHover,
                  s = t.withAddedNavButtonClickArea,
                  l = this.state.hideNextButton || (r && !e) || i,
                  c = a.createElement(g.Z, {
                    style: [E.navButtonIcon, l && E.navButtonIconDisabled],
                  }),
                  d = s && [E.navClickableArea, E.navClickableAreaNext];
                return a.createElement(
                  v.Z,
                  {
                    onClick: this._handleNextClick,
                    style: [
                      E.navButton,
                      E.navButtonNext,
                      d,
                      o,
                      l && E.hiddenNavButton,
                      !Z.Z.reducedMotionEnabled && E.navButtonAnimation,
                    ],
                    testID: "ScrollSnap-nextButtonWrapper",
                  },
                  a.createElement(C.ZP, {
                    accessibilityLabel: P,
                    disabled: l,
                    dominantColor: n,
                    icon: c,
                    onClick: this._handleNextClick,
                    onLayout: this._handleButtonLayout,
                    type: "onMediaDominantColorFilled",
                  })
                );
              },
            },
            {
              key: "_getWithOffscreenItems",
              value: function () {
                var e = this.props.withOffscreenItems;
                return !m.ZP.isSafari() && e;
              },
            },
            {
              key: "_focusItem",
              value: function (e) {
                var t = this._childRefs[e];
                t &&
                  t.firstChild instanceof HTMLElement &&
                  (t.firstChild.focus({ preventScroll: !0 }),
                  (this._focusedTabIndex = e),
                  this._goToItem(e));
              },
            },
            {
              key: "_handleSelectedItemChange",
              value: function (e) {
                var t = this.props.visibleItemIndex;
                "number" == typeof t &&
                  e.visibleItemIndex !== t &&
                  this._goToItem(t);
              },
            },
            {
              key: "_goToInitialItem",
              value: function (e) {
                var t = this.props.isLocked;
                if (this._childRefs[e] && !t) {
                  var n = this._childRefs[e];
                  if (n) {
                    var i,
                      o = n.getBoundingClientRect().left,
                      r =
                        (null === (i = this._childRefs[0]) || void 0 === i
                          ? void 0
                          : i.getBoundingClientRect().left) || 0;
                    this._scrollToOffset(o - r, !0);
                  }
                }
              },
            },
            {
              key: "_goToItem",
              value: function (e) {
                var t = this.props,
                  n = t.isLocked,
                  i = t.scrollToCenter;
                if (this._childRefs[e] && !n) {
                  var o = this._childRefs[e];
                  if (o && o.scrollIntoView)
                    try {
                      o.scrollIntoView({
                        behavior: this._getScrollBehavior(),
                        block: "nearest",
                        inline: i ? "center" : "nearest",
                      });
                    } catch (e) {
                      o.scrollIntoView(!1);
                    }
                }
              },
            },
            {
              key: "_getScrollBehavior",
              value: function (e) {
                return Z.Z.reducedMotionEnabled || e ? "auto" : "smooth";
              },
            },
            {
              key: "handleNextSlide",
              value: function (e) {
                this._handleNextClick(e);
              },
            },
          ]),
          n
        );
      })(a.Component);
      (0, u.Z)(N, "defaultProps", {
        children: [],
        dominantButtonColor: L.Z.theme.colors.alwaysBaseGray1100,
        isLocked: !1,
        scrollToCenter: !1,
        showNavButtonsOnHover: !0,
        withAddedNavButtonClickArea: !1,
        withGlobalKeyboardNavigation: !1,
        withOffscreenItems: !1,
        withWraparound: !0,
      });
      var E = L.Z.create(function (e) {
        return {
          root: { alignItems: "center", flexDirection: "row" },
          swipeable: {
            display: "block",
            flexGrow: 1,
            flexShrink: 1,
            height: "100%",
          },
          swipeableContainer: {
            alignItems: "center",
            flexGrow: 1,
            flexBasis: "0%",
            flexDirection: "row",
            height: "100%",
          },
          list: {
            flexGrow: 1,
            flexDirection: "row",
            flexShrink: 1,
            flexWrap: "nowrap",
            height: "100%",
            scrollSnapType: "x mandatory",
            scrollbarWidth: "none",
            transform: [{ translate3d: "0,0,0" }],
            overflowY: "hidden",
          },
          scrollable: { overflowX: "auto" },
          notScrollable: { overflowX: "hidden" },
          listSafariRtl: { scrollSnapType: "none" },
          item: { paddingHorizontal: "0", scrollSnapAlign: "start" },
          navButton: {
            marginHorizontal: e.spaces.space4,
            position: "absolute",
            zIndex: 1,
          },
          hiddenNavButton: { opacity: 0, pointerEvents: "none" },
          navButtonNext: { end: 0 },
          navButtonIcon: { color: e.colors.white },
          navButtonIconDisabled: { color: e.colors.gray200 },
          navButtonAnimation: {
            transitionProperty: "opacity",
            transitionDuration: "0.2s",
          },
          navClickableArea: {
            justifyContent: "center",
            height: "50%",
            width: "auto",
            zIndex: 1,
          },
          navClickableAreaNext: { paddingStart: e.spaces.space12 },
          navClickableAreaPrev: { paddingEnd: e.spaces.space12 },
          addRoomForOffscreenItems: {
            marginStart: "-100%",
            marginEnd: "-100%",
            paddingStart: "100%",
            paddingEnd: "100%",
          },
        };
      });
      const O = N;
      var W = n(51572);
      const A = a.createContext({ playbackPriority: W.W.NORMAL });
      var D = ["children"];
      const M = a.forwardRef(function (e, t) {
        var n = e.children,
          i = void 0 === n ? [] : n,
          s = (0, r.Z)(e, D),
          l = i.map(function (e, t) {
            return a.createElement(
              A.Provider,
              {
                key: t,
                value: {
                  playbackPriority:
                    t === s.visibleItemIndex ? W.W.NORMAL : W.W.INELIGIBLE,
                },
              },
              e
            );
          });
        return a.createElement(O, (0, o.Z)({}, s, { children: l, ref: t }), l);
      });
    },
    47098: (e, t, n) => {
      n.d(t, { Z: () => o });
      var i = n(90447);
      const o = {
        hexToCss: i.a7,
        hexToRgba: i.FP,
        rgbaToCss: i.rb,
        rgbToHex: i.vq,
      };
    },
    45993: (e, t, n) => {
      n(79989)(
        { target: "Number", stat: !0 },
        {
          isNaN: function (e) {
            return e != e;
          },
        }
      );
    },
  },
]);
