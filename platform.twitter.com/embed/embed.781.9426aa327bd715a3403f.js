"use strict";
(self.webpackChunkembed_iframe = self.webpackChunkembed_iframe || []).push([
  [781],
  {
    99293: (e, t, r) => {
      r.d(t, { Z: () => h });
      var n = r(15671),
        o = r(43144),
        i = r(97326),
        a = r(60136),
        c = r(98557),
        l = r(4942),
        s = (r(34338), r(6203), r(50886), r(67294)),
        d = (r(45697), r(67177)),
        u = (function (e) {
          (0, a.Z)(r, e);
          var t = (0, c.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var o = arguments.length, a = new Array(o), c = 0; c < o; c++)
              a[c] = arguments[c];
            return (
              (e = t.call.apply(t, [this].concat(a))),
              (0, l.Z)((0, i.Z)(e), "getColors", function () {
                var t = e.props,
                  r = t.colors,
                  n = t.locations;
                return r
                  .map(function (e, t) {
                    var r = n[t],
                      o = "";
                    return r && (o = " ".concat(100 * r, "%")), e + o;
                  })
                  .join(",");
              }),
              e
            );
          }
          return (
            (0, o.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.angle,
                    r = e.angleUnit,
                    n = e.children,
                    o = e.style;
                  return s.createElement(
                    d.Z,
                    {
                      style: [
                        o,
                        {
                          backgroundImage: "linear-gradient("
                            .concat(t)
                            .concat(r, ",")
                            .concat(this.getColors(), ")"),
                        },
                      ],
                    },
                    n
                  );
                },
              },
            ]),
            r
          );
        })(s.Component);
      (0, l.Z)(u, "defaultProps", {
        angle: 180,
        angleUnit: "deg",
        locations: [],
      }),
        (u.propTypes = {});
      const h = u;
    },
    591: (e, t, r) => {
      r.d(t, { Z: () => w });
      var n = r(15671),
        o = r(43144),
        i = r(97326),
        a = r(60136),
        c = r(98557),
        l = r(4942),
        s = (r(34338), r(37960), r(470), r(67294)),
        d = r(67177),
        u = r(40608),
        h = r(5509),
        p = r(86034),
        b = r(48778),
        m = r(22507),
        g = r(64123),
        v = 20,
        f = (function (e) {
          (0, a.Z)(r, e);
          var t = (0, c.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var o = arguments.length, a = new Array(o), c = 0; c < o; c++)
              a[c] = arguments[c];
            return (
              (e = t.call.apply(t, [this].concat(a))),
              (0, l.Z)((0, i.Z)(e), "_renderCount", function () {
                var t = e.props,
                  r = t.accessibilityLiveRegion,
                  n = t.count,
                  o = t.standalone,
                  i = t.style,
                  a = t.textColor,
                  c = t.truncatedCountFormatter,
                  l = t.unreadCountLabel,
                  d = t.withBorder,
                  u = t.withTruncatedCount;
                if (n > 0) {
                  var h =
                      n >= v && u && c
                        ? c({ count: (0, m.Gb)(v) })
                        : (0, m.Gb)(n),
                    b = [
                      y.count,
                      d && y.withBorder,
                      o && y.standaloneSize,
                      !o && y.offsetCount,
                      n >= 10 && y.multiDigit,
                      n >= v && u && y.truncatedLimit,
                      i,
                    ];
                  return s.createElement(
                    p.ZP,
                    {
                      accessibilityLabel: l({ count: h }),
                      accessibilityLiveRegion: r,
                      color: a,
                      size: o ? "subtext1" : "subtext3",
                      style: b,
                      weight: o ? "bold" : "normal",
                    },
                    h
                  );
                }
                return null;
              }),
              e
            );
          }
          return (
            (0, o.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.pip,
                    r = e.standalone,
                    n = e.style,
                    o = e.unreadCountLabel,
                    i = e.withBorder;
                  return t
                    ? s.createElement(d.Z, {
                        accessibilityLabel: o({}),
                        style: [
                          y.pip,
                          !r && y.offsetPip,
                          i && y.pipWithBorder,
                          n,
                        ],
                      })
                    : this._renderCount();
                },
              },
            ]),
            r
          );
        })(s.PureComponent);
      (0, l.Z)(f, "defaultProps", {
        count: 0,
        pip: !1,
        standalone: !1,
        textColor: "whiteOnColor",
        withBorder: !0,
        withTruncatedCount: !0,
        accessibilityLiveRegion: "polite",
      });
      var y = g.Z.create(function (e) {
          return {
            count: {
              backgroundColor: e.colors.primary,
              borderRadius: e.borderRadii.infinite,
              height: e.spaces.space16,
              minWidth: e.spaces.space16,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flexShrink: 0,
              whiteSpace: "nowrap",
              userSelect: "none",
            },
            standaloneSize: {
              height: e.spaces.space20,
              minWidth: e.spaces.space20,
            },
            offsetCount: {
              position: "absolute",
              end: -e.spacesPx.space4,
              top: -6,
            },
            multiDigit: {
              paddingHorizontal: e.spaces.space4,
              paddingVertical: 0,
            },
            truncatedLimit: { paddingHorizontal: e.spaces.space8 },
            pip: {
              backgroundColor: e.colors.primary,
              borderRadius: e.borderRadii.infinite,
              borderWidth: 0,
              height: e.baseFontSize - 8,
              width: e.baseFontSize - 8,
              userSelect: "none",
            },
            offsetPip: { position: "absolute", end: 1, top: -1 },
            pipWithBorder: {
              borderWidth: e.borderWidths.small,
              borderColor: e.colors.cellBackground,
              borderStyle: "solid",
              height: e.baseFontSize - 6,
              width: e.baseFontSize - 6,
            },
            withBorder: {
              borderColor: e.colors.cellBackground,
              borderStyle: "solid",
              borderWidth: e.borderWidths.small,
              boxSizing: "content-box",
            },
          };
        }),
        Z = r(43463),
        C = r(74913),
        w = (function (e) {
          (0, a.Z)(r, e);
          var t = (0, c.Z)(r);
          function r() {
            var e;
            (0, n.Z)(this, r);
            for (var o = arguments.length, a = new Array(o), c = 0; c < o; c++)
              a[c] = arguments[c];
            return (
              (e = t.call.apply(t, [this].concat(a))),
              (0, l.Z)((0, i.Z)(e), "state", { hasImageError: !1 }),
              (0, l.Z)((0, i.Z)(e), "_renderBadge", function () {
                var t = e.props.badge;
                return t
                  ? s.createElement(
                      d.Z,
                      { style: k.checkmarkContainer },
                      s.createElement(f, {
                        count: t.count,
                        standalone: !0,
                        unreadCountLabel: t.label,
                        withBorder: !1,
                      })
                    )
                  : null;
              }),
              (0, l.Z)((0, i.Z)(e), "_renderCheckmark", function () {
                var t = e.props,
                  r = t.isSelected;
                return t.selectable
                  ? s.createElement(
                      d.Z,
                      { style: k.checkmarkContainer },
                      r
                        ? s.createElement(u.Z, { style: k.iconCheckmark })
                        : null
                    )
                  : null;
              }),
              (0, l.Z)((0, i.Z)(e), "_renderMediaOrIcon", function () {
                var t = e.props,
                  r = t.Icon,
                  n = t.iconThumbnailColor,
                  o = t.media,
                  i = t.textColor,
                  a = t.withIconAsThumbnail,
                  c = e.state.hasImageError;
                return o
                  ? c
                    ? null
                    : s.createElement(
                        d.Z,
                        { style: k.image },
                        s.createElement(h.Z, {
                          accessibilityLabel: "",
                          aspectMode: b.Z.SQUARE,
                          backgroundColor: g.Z.theme.colors.gray300,
                          cropCandidates: null == o ? void 0 : o.crop,
                          image: null == o ? void 0 : o.image,
                          onError: e._handleImageError,
                        })
                      )
                  : r
                  ? a
                    ? s.createElement(
                        d.Z,
                        { style: k.iconSpacing },
                        s.createElement(C.Z, {
                          Icon: r,
                          color: n,
                          size: "xLarge",
                          style: k.thumbnail,
                        })
                      )
                    : s.createElement(
                        d.Z,
                        { style: [k.centered, k.iconSpacing] },
                        s.createElement(r, {
                          style: [k.icon, "red500" === i && k.iconRed],
                        })
                      )
                  : null;
              }),
              (0, l.Z)((0, i.Z)(e), "_handleImageError", function () {
                e.setState({ hasImageError: !0 });
              }),
              e
            );
          }
          return (
            (0, o.Z)(r, [
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.actionSubText,
                    r = e.actionText,
                    n = e.disabled,
                    o = e.link,
                    i = e.onClick,
                    a = e.preventFocusShift,
                    c = e.style,
                    l = e.testID,
                    u = e.textColor,
                    h = e.withBottomBorder;
                  return s.createElement(
                    Z.Z,
                    {
                      accessibilityRole: "menuitem",
                      disabled: n,
                      focusable: !n,
                      link: o,
                      onPress: i,
                      preventFocusShift: a,
                      style: [k.root, h && k.bottomBorder, c],
                      testID: l,
                    },
                    this._renderMediaOrIcon(),
                    s.createElement(
                      d.Z,
                      { style: k.content },
                      s.createElement(
                        p.ZP,
                        { color: u, size: "body", weight: "bold" },
                        r
                      ),
                      t
                        ? s.createElement(
                            p.ZP,
                            {
                              color: "gray700",
                              size: "subtext1",
                              style: k.subText,
                              weight: "normal",
                            },
                            t
                          )
                        : null
                    ),
                    this._renderCheckmark(),
                    this._renderBadge()
                  );
                },
              },
            ]),
            r
          );
        })(s.PureComponent);
      (0, l.Z)(w, "defaultProps", { withBottomBorder: !1 });
      var k = g.Z.create(function (e) {
        return {
          root: {
            cursor: "pointer",
            flexDirection: "row",
            paddingHorizontal: e.spaces.space16,
            paddingVertical: e.spaces.space12,
            width: "100%",
          },
          bottomBorder: {
            borderBottomColor: e.colors.borderColor,
            borderBottomStyle: "solid",
            borderBottomWidth: e.borderWidths.small,
          },
          image: {
            borderRadius: e.borderRadii.large,
            borderColor: e.colors.borderColor,
            borderStyle: "solid",
            borderWidth: e.borderWidths.small,
            marginEnd: e.spaces.space12,
            overflow: "hidden",
            width: e.spaces.space48,
          },
          icon: { color: e.colors.text, flexShrink: 0 },
          checkmarkContainer: {
            alignSelf: "center",
            marginStart: e.spaces.space20,
            width: e.spaces.space20,
            flexShrink: 0,
          },
          iconCheckmark: { color: e.colors.primary },
          iconRed: { color: e.colors.red500 },
          content: { flexShrink: 1, flexGrow: 1 },
          iconSpacing: { paddingEnd: e.spaces.space12 },
          subText: { marginTop: e.spaces.space4 },
          centered: { justifyContent: "center" },
          thumbnail: { flexShrink: 0 },
        };
      });
    },
    22507: (e, t, r) => {
      r.d(t, { Gb: () => l, ZP: () => s, wl: () => c });
      var n = r(74387),
        o = r.n(n),
        i = o().d58baa7f,
        a = o().ia24dc8d,
        c = function (e, t) {
          return t || e >= 1e4 ? i(e) : a(e);
        },
        l = function (e) {
          return a(e);
        };
      const s = { getTruncatedCount: c, getFormattedCount: l };
    },
    18410: (e, t, r) => {
      r.d(t, { Z: () => l });
      var n = r(1413),
        o = r(67294),
        i = r(37353),
        a = r(7960),
        c = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, i.Z)(
            "svg",
            (0, n.Z)(
              (0, n.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [a.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: o.createElement(
                  "g",
                  null,
                  o.createElement("path", {
                    d: "M4 2h5v20H4V2zm11 20h5V2h-5v20z",
                  })
                ),
              }
            )
          );
        };
      c.metadata = { width: 24, height: 24 };
      const l = c;
    },
    68563: (e, t, r) => {
      r.d(t, { Z: () => l });
      var n = r(1413),
        o = r(67294),
        i = r(37353),
        a = r(7960),
        c = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, i.Z)(
            "svg",
            (0, n.Z)(
              (0, n.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [a.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: o.createElement(
                  "g",
                  null,
                  o.createElement("path", {
                    d: "M15 22.94V1.06L6.68 7H3.5C2.12 7 1 8.12 1 9.5v5C1 15.88 2.12 17 3.5 17h3.18L15 22.94zM3.5 9H6v6H3.5c-.28 0-.5-.22-.5-.5v-5c0-.28.22-.5.5-.5zM13 19.06l-5-3.57V8.51l5-3.57v14.12zm5.95-12.01c-.24-.24-.49-.45-.75-.65l1-1.75c.41.29.8.62 1.16.99 3.52 3.51 3.52 9.21 0 12.72-.36.37-.75.7-1.16.99l-1-1.75c.26-.2.51-.41.75-.65 2.73-2.73 2.73-7.17 0-9.9zM17 12c0-.8-.31-1.52-.82-2.06l1.02-1.78c1.1.91 1.8 2.29 1.8 3.84s-.7 2.93-1.8 3.84l-1.02-1.78c.51-.54.82-1.26.82-2.06z",
                  })
                ),
              }
            )
          );
        };
      c.metadata = { width: 24, height: 24 };
      const l = c;
    },
    63138: (e, t, r) => {
      r.d(t, { Z: () => l });
      var n = r(1413),
        o = r(67294),
        i = r(37353),
        a = r(7960),
        c = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, i.Z)(
            "svg",
            (0, n.Z)(
              (0, n.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [a.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: o.createElement(
                  "g",
                  null,
                  o.createElement("path", {
                    d: "M15 1.06v21.88L6.68 17H3.5C2.12 17 1 15.88 1 14.5v-5C1 8.12 2.12 7 3.5 7h3.18L15 1.06zM6 9H3.5c-.28 0-.5.22-.5.5v5c0 .28.22.5.5.5H6V9zm2 6.49l5 3.57V4.94L8 8.51v6.98zm10.5-6.9l2 2 2-2L23.91 10l-2 2 2 2-1.41 1.41-2-2-2 2L17.09 14l2-2-2-2 1.41-1.41z",
                  })
                ),
              }
            )
          );
        };
      c.metadata = { width: 24, height: 24 };
      const l = c;
    },
    81123: (e, t, r) => {
      r.d(t, { Z: () => s });
      var n = r(28228),
        o = r.n(n),
        i = r(43231).canUseDOM && void 0 !== window.requestIdleCallback,
        a = i
          ? window.requestIdleCallback
          : function (e, t) {
              return setTimeout(function () {
                var t = Date.now();
                e({
                  didTimeout: !1,
                  timeRemaining: function () {
                    return Math.max(0, 50 - (Date.now() - t));
                  },
                });
              }, 1);
            },
        c = i
          ? window.cancelIdleCallback
          : function (e) {
              clearTimeout(e);
            };
      const l = a,
        s = {
          Events: {
            interactionStart: "interactionStart",
            interactionComplete: "interactionComplete",
          },
          runAfterInteractions: function (e) {
            var t,
              r = new Promise(function (r) {
                t = l(function () {
                  e ? r(e()) : r();
                });
              });
            return {
              then: r.then.bind(r),
              done: r.then.bind(r),
              cancel: function () {
                c(t);
              },
            };
          },
          createInteractionHandle: function () {
            return 1;
          },
          clearInteractionHandle: function (e) {
            o()(!!e, "Must provide a handle to clear.");
          },
          addListener: function () {},
        };
    },
    55791: (e, t, r) => {
      var n = r(79989),
        o = r(2960).every;
      n(
        { target: "Array", proto: !0, forced: !r(16834)("every") },
        {
          every: function (e) {
            return o(this, e, arguments.length > 1 ? arguments[1] : void 0);
          },
        }
      );
    },
  },
]);
