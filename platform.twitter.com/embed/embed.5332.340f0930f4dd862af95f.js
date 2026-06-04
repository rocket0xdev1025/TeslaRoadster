"use strict";
(self.webpackChunkembed_iframe = self.webpackChunkembed_iframe || []).push([
  [5332],
  {
    32189: (e, t, i) => {
      i.d(t, { Z: () => w });
      var n = i(15671),
        r = i(43144),
        a = i(97326),
        s = i(60136),
        o = i(98557),
        c = i(4942),
        l = (i(34338), i(37960), i(470), i(67294)),
        d = i(67177),
        u = i(74387),
        h = i.n(u),
        p = i(93384),
        v = i(1413),
        f = i(37353),
        y = i(7960),
        m = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, f.Z)(
            "svg",
            (0, v.Z)(
              (0, v.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [y.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: l.createElement(
                  "g",
                  null,
                  l.createElement("path", {
                    d: "M11 11V4h2v7h7v2h-7v7h-2v-7H4v-2h7z",
                  })
                ),
              }
            )
          );
        };
      m.metadata = { width: 24, height: 24 };
      const g = m;
      var T = i(40608),
        E = i(86034),
        _ = i(40830),
        b = i(2883),
        I = i(64123),
        P =
          (i(41830),
          Object.freeze({
            Active: "active",
            Expand: "expand",
            Remove: "remove",
          })),
        S = {
          active: h().e557ad8e,
          expand: h().e3a58c28,
          remove: h().h517e8d8,
        },
        k = (function (e) {
          (0, s.Z)(i, e);
          var t = (0, o.Z)(i);
          function i() {
            var e;
            (0, n.Z)(this, i);
            for (var r = arguments.length, s = new Array(r), o = 0; o < r; o++)
              s[o] = arguments[o];
            return (
              (e = t.call.apply(t, [this].concat(s))),
              (0, c.Z)((0, a.Z)(e), "_handleSecondaryClick", function () {
                var t = e.props.secondaryAction;
                t && t.onSecondaryClick();
              }),
              e
            );
          }
          return (
            (0, r.Z)(i, [
              {
                key: "render",
                value: function () {
                  var e = this.props,
                    t = e.accessibilityLabel,
                    i = e.avatar,
                    n = e.compact,
                    r = e.disabled,
                    a = e.link,
                    s = e.mode,
                    o = e.onClick,
                    c = e.secondaryAction,
                    u = e.selected,
                    h = e.style,
                    p = e.text,
                    v = this._renderIcon(!0, s),
                    f = c && this._renderIcon(!1, c.mode),
                    y = [
                      C.root,
                      n && C.compact,
                      r && C.disabled,
                      u && C.selected,
                      h,
                    ],
                    m = [
                      C.content,
                      !!v && C.withIcon,
                      !!i &&
                        ((n && C.withAvatarImageCompact) || C.withAvatarImage),
                    ],
                    g = _.Z.generate({
                      backgroundColor: u
                        ? I.Z.theme.colors.primary
                        : "transparent",
                      color: u
                        ? I.Z.theme.colors.white
                        : I.Z.theme.colors.primary,
                    });
                  return l.createElement(
                    d.Z,
                    { style: y },
                    l.createElement(
                      b.Z,
                      {
                        accessibilityLabel: t || (s ? S[s] : ""),
                        disabled: r,
                        interactiveStyles: g,
                        link: a,
                        onPress: o,
                        style: m,
                      },
                      this._renderAvatar(),
                      l.createElement(
                        E.ZP,
                        {
                          color: u ? "whiteOnColor" : "text",
                          numberOfLines: 1,
                          selectable: !1,
                          style: C.text,
                          weight: "bold",
                        },
                        p
                      ),
                      v
                    ),
                    c
                      ? l.createElement(
                          b.Z,
                          {
                            accessibilityLabel:
                              c.accessibilityLabel || (c.mode ? S[c.mode] : ""),
                            disabled: r || c.disabled,
                            hoverLabel: {
                              label: c.hoverLabel || (c.mode ? S[c.mode] : ""),
                            },
                            interactiveStyles: g,
                            onPress: this._handleSecondaryClick,
                            style: C.secondaryControl,
                          },
                          l.createElement(d.Z, { style: C.secondaryBorder }, f)
                        )
                      : null
                  );
                },
              },
              {
                key: "_renderIcon",
                value: function () {
                  var e =
                      !(arguments.length > 0 && void 0 !== arguments[0]) ||
                      arguments[0],
                    t = arguments.length > 1 ? arguments[1] : void 0,
                    i = this.props.selected,
                    n = [C.icon, i && C.iconSelected],
                    r = [C.icon];
                  switch (t) {
                    case P.Remove:
                      return l.createElement(p.Z, {
                        style: [C.dismissIcon, e && n],
                      });
                    case P.Expand:
                      return l.createElement(g, { style: e ? n : r });
                    case P.Active:
                      return l.createElement(T.Z, { style: n });
                    default:
                      return null;
                  }
                },
              },
              {
                key: "_renderAvatar",
                value: function () {
                  var e = this.props,
                    t = e.avatar,
                    i = e.compact;
                  return t
                    ? l.createElement(
                        d.Z,
                        {
                          style: [
                            C.avatarContainer,
                            i ? C.avatarCompact : C.avatar,
                          ],
                        },
                        t
                      )
                    : null;
                },
              },
            ]),
            i
          );
        })(l.PureComponent);
      (0, c.Z)(k, "defaultProps", { compact: !1, disabled: !1, selected: !1 });
      var C = I.Z.create(function (e) {
        return {
          root: {
            backgroundColor: e.colors.cellBackground,
            borderColor: e.colors.gray200,
            borderRadius: e.borderRadii.infinite,
            borderStyle: "solid",
            borderWidth: "1px",
            flexDirection: "row",
            minHeight: e.spaces.space40,
            overflow: "hidden",
          },
          content: {
            alignItems: "center",
            flexDirection: "row",
            flexGrow: 1,
            flexShrink: 1,
            paddingHorizontal: e.spaces.space16,
          },
          text: { width: "100%" },
          compact: { minHeight: e.spaces.space32 },
          disabled: { borderColor: e.colors.gray50 },
          selected: {
            backgroundColor: e.colors.primary,
            borderColor: e.colors.primary,
          },
          avatar: { height: e.spaces.space32, width: e.spaces.space32 },
          avatarCompact: { height: e.spaces.space24, width: e.spaces.space24 },
          avatarContainer: {
            justifyContent: "center",
            marginEnd: e.spaces.space8,
          },
          withAvatarImage: {
            paddingStart: "calc(".concat(e.spaces.space2, " * 2)"),
          },
          withAvatarImageCompact: {
            paddingStart: "calc(".concat(e.spaces.space1, " * 3)"),
          },
          icon: {
            color: e.colors.primary,
            flexShrink: 0,
            marginStart: e.spaces.space12,
          },
          iconSelected: { color: e.colors.whiteOnColor },
          withIcon: { paddingEnd: e.spaces.space12 },
          dismissIcon: { color: e.colors.gray300 },
          secondaryControl: { flexShrink: 0, justifyContent: "center" },
          secondaryBorder: {
            borderStartColor: e.colors.borderColor,
            borderStartWidth: e.borderWidths.small,
            paddingHorizontal: e.spaces.space12,
          },
        };
      });
      const w = k;
    },
    30942: (e, t, i) => {
      i.d(t, { Z: () => c });
      var n = i(1413),
        r = i(67294),
        a = i(37353),
        s = i(7960),
        o = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, a.Z)(
            "svg",
            (0, n.Z)(
              (0, n.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [s.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: r.createElement(
                  "g",
                  null,
                  r.createElement("path", {
                    d: "M12 21c-7.605 0-10.804-8.296-10.937-8.648L.932 12l.131-.352C1.196 11.295 4.394 3 12 3s10.804 8.296 10.937 8.648l.131.352-.131.352C22.804 12.705 19.606 21 12 21zm-8.915-9c.658 1.467 3.5 7 8.915 7s8.257-5.533 8.915-7c-.658-1.467-3.5-7-8.915-7s-8.257 5.533-8.915 7zM12 16c-2.206 0-4-1.794-4-4s1.794-4 4-4 4 1.794 4 4-1.794 4-4 4zm0-6c-1.103 0-2 .897-2 2s.897 2 2 2 2-.897 2-2-.897-2-2-2z",
                  })
                ),
              }
            )
          );
        };
      o.metadata = { width: 24, height: 24 };
      const c = o;
    },
    32986: (e, t, i) => {
      i.d(t, { Z: () => c });
      var n = i(1413),
        r = i(67294),
        a = i(37353),
        s = i(7960),
        o = function () {
          var e =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return (0, a.Z)(
            "svg",
            (0, n.Z)(
              (0, n.Z)({}, e),
              {},
              {
                accessibilityRole: e.accessibilityLabel
                  ? e.accessibilityRole || "img"
                  : void 0,
                accessibilityHidden: void 0 === e.accessibilityLabel,
                style: [s.Z.root, e.style],
                viewBox: "0 0 24 24",
                children: r.createElement(
                  "g",
                  null,
                  r.createElement("circle", { cx: "12", cy: "12", r: "10.25" }),
                  r.createElement("path", {
                    d: "M9.5 16.45l7-4.45-7-4.45z",
                    fill: "#FFF",
                  }),
                  r.createElement("path", {
                    d: "M12 22.75C6.072 22.75 1.25 17.928 1.25 12S6.072 1.25 12 1.25 22.75 6.072 22.75 12 17.928 22.75 12 22.75zm0-20C6.9 2.75 2.75 6.9 2.75 12S6.9 21.25 12 21.25s9.25-4.15 9.25-9.25S17.1 2.75 12 2.75z",
                    fill: "#FFF",
                  })
                ),
              }
            )
          );
        };
      o.metadata = { width: 24, height: 24 };
      const c = o;
    },
    7187: (e, t, i) => {
      i.d(t, { Z: () => vt }),
        i(59749),
        i(86544),
        i(84254),
        i(25728),
        i(49693),
        i(77049),
        i(97195),
        i(63975),
        i(752),
        i(50886),
        i(278),
        i(89730),
        i(42227),
        i(30024),
        i(41517),
        i(34284),
        i(79288),
        i(45993),
        i(7936),
        i(60429),
        i(69358),
        i(60228),
        i(73964),
        i(64043),
        i(12826),
        i(21694),
        i(47522),
        i(76265),
        i(96869);
      var n,
        r,
        a,
        s,
        o = i(97326),
        c = i(94578),
        l = i(4942),
        d = i(17187),
        u = i.n(d);
      function h(e, t) {
        var i;
        if ("undefined" == typeof Symbol || null == e[Symbol.iterator]) {
          if (
            Array.isArray(e) ||
            (i = (function (e, t) {
              if (e) {
                if ("string" == typeof e) return p(e, t);
                var i = Object.prototype.toString.call(e).slice(8, -1);
                return (
                  "Object" === i && e.constructor && (i = e.constructor.name),
                  "Map" === i || "Set" === i
                    ? Array.from(e)
                    : "Arguments" === i ||
                      /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)
                    ? p(e, t)
                    : void 0
                );
              }
            })(e)) ||
            (t && e && "number" == typeof e.length)
          ) {
            i && (e = i);
            var n = 0;
            return function () {
              return n >= e.length ? { done: !0 } : { done: !1, value: e[n++] };
            };
          }
          throw new TypeError(
            "Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."
          );
        }
        return (i = e[Symbol.iterator]()).next.bind(i);
      }
      function p(e, t) {
        (null == t || t > e.length) && (t = e.length);
        for (var i = 0, n = new Array(t); i < t; i++) n[i] = e[i];
        return n;
      }
      var v = "AD_SKIP_EVENT",
        f = "CAPTIONS_TOGGLED_EVENT",
        y = "CONFIG_LOADED_EVENT",
        m = "CTA_CLICK_EVENT",
        g = "CTA_IMPRESSION_EVENT",
        T = "ERROR_EVENT",
        E = "FULL_SCREEN_EVENT",
        _ = "GROUPM_VIEW_EVENT",
        b = "HEARTBEAT_EVENT",
        I = "HEARTBEAT_START_EVENT",
        P = "INITIAL_CTA_IMPRESSION_EVENT",
        S = "INITIAL_INTEND_TO_PLAY_EVENT",
        k = "INTEND_TO_PLAY_EVENT",
        C = "LOOP_EVENT",
        w = "MANUAL_QUALITY_LEVEL_CHANGE_EVENT",
        L = "MRC_AUDIBLE_VIEW_EVENT",
        R = "MRC_VIEW_EVENT",
        A = "MUTE_EVENT",
        M = "ONE_SEC_VIEW_EVENT",
        O = "SIX_SEC_VIEW_EVENT",
        Z = "SHORT_FORM_COMPLETE_EVENT",
        N = "PAUSE_EVENT",
        D = "PLAY_EVENT",
        V = "PLAY_FROM_TAP_EVENT",
        x = "PLAYBACK_25_EVENT",
        F = "PLAYBACK_50_EVENT",
        U = "PLAYBACK_75_EVENT",
        B = "PLAYBACK_95_EVENT",
        W = "PLAYBACK_COMPLETE_EVENT",
        H = "PLAYBACK_ERROR_EVENT",
        G = "PLAYBACK_LAPSE_EVENT",
        J = "PLAYBACK_SPEED_CHANGE_EVENT",
        K = "PLAYBACK_START_EVENT",
        j = "REPLAY_EVENT",
        Y = "REWIND_EVENT",
        q = "SHRINK_EVENT",
        Q = "STARTUP_ERROR_EVENT",
        z = "TEARDOWN_EVENT",
        X = "TICK_EVENT",
        $ = "TRACK_FINISHED_EVENT",
        ee = "UNMUTE_EVENT",
        te = "VIDEO_SESSION_EVENT",
        ie = "VIDEO_QUALITY_VIEW_EVENT",
        ne = "VIDEO_VIEW_EVENT",
        re = "VIEW_THRESHOLD_EVENT",
        ae = "ad",
        se = "content",
        oe = "broadcast",
        ce = "gif",
        le = "live",
        de = "media_entity",
        ue = "periscope",
        he = "vine",
        pe = "vmap",
        ve =
          (((n = {}).vine = 2),
          (n.gif = 3),
          (n.vmap = 1),
          (n.media_entity = 1),
          (n.live = 1),
          (n.periscope = 5),
          (n.broadcast = 1),
          n),
        fe = {
          event: "url",
          go_to: "url",
          image: "url",
          url: "url",
          shop: "url",
          see_more: "url",
          visit: "url",
          visit_site: "url",
          watch: "url",
          watch_now: "watch",
        };
      function ye(e) {
        return ge(e, e.source.trackId);
      }
      function me(e) {
        return ge(e, e.currentTrackId);
      }
      function ge(e, t) {
        return e.tracks.find(function (e) {
          return t === e.id;
        });
      }
      function Te(e) {
        return e.tracks.find(function (e) {
          return ae === e.displayType;
        });
      }
      function Ee(e) {
        return Boolean(e) && e.isPlaying && !e.isSeeking && !e.isMuted;
      }
      function _e(e) {
        var t;
        switch (e) {
          case 0.25:
            t = 5;
            break;
          case 0.5:
            t = 1;
            break;
          case 0.75:
            t = 6;
            break;
          case 1.25:
            t = 7;
            break;
          case 1.5:
            t = 3;
            break;
          case 1.75:
            t = 8;
            break;
          case 2:
            t = 4;
            break;
          default:
            t = 2;
        }
        return t;
      }
      var be =
          (((r = {}).VIDEO_VIEW_EVENT = "creativeView"),
          (r.PLAYBACK_25_EVENT = "firstQuartile"),
          (r.PLAYBACK_50_EVENT = "midpoint"),
          (r.PLAYBACK_75_EVENT = "thirdQuartile"),
          (r.PLAYBACK_COMPLETE_EVENT = "complete"),
          (r.PLAY_EVENT = "resume"),
          (r.PAUSE_EVENT = "pause"),
          (r.REWIND_EVENT = "rewind"),
          (r.ERROR_EVENT = "adError"),
          r),
        Ie = (function () {
          function e(e) {
            var t = this;
            Object.keys(be).forEach(function (i) {
              e.on(i, function (e) {
                t.fireBeacon(be[i], e);
              });
            }),
              e.on(K, this.onPlaybackStart.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onPlaybackStart = function (e) {
              this.fireBeacon("start", e), this.fireBeacon("adImpression", e);
            }),
            (t.fireBeacon = function (e, t) {
              var i = me(t);
              if (
                void 0 !== i &&
                void 0 !== i.beacons &&
                void 0 !== i.beacons[e]
              )
                for (var n, r = h(i.beacons[e]); !(n = r()).done; ) {
                  var a = n.value;
                  new window.Image().src = a;
                }
            }),
            e
          );
        })(),
        Pe = (function () {
          function e(e, t) {
            (this.bceHandler = t),
              this.bceHandler && e.on(G, this.onPlaybackLapseEvent.bind(this));
          }
          return (
            (e.prototype.onPlaybackLapseEvent = function (e, t) {
              var i = null == t ? void 0 : t.playback_lapse_ms;
              this.bceHandler.log({ wallClockWatchTimeMs: i });
            }),
            e
          );
        })(),
        Se = (function () {
          function e(e) {
            (this.analytics = e),
              this.analytics.on(X, this.onTickEvent.bind(this));
          }
          return (
            (e.prototype.onTickEvent = function (e) {
              var t = e.areCaptionsShown,
                i = this.currentCaptionsState;
              i !== t &&
                (((!1 === i && !0 === t) || (!0 === i && !1 === t)) &&
                  this.analytics.emit(f, e, t),
                (this.currentCaptionsState = t));
            }),
            e
          );
        })(),
        ke = (function () {
          function e(e) {
            (this.analytics = e),
              (this.hasFiredOnTrackMap = {}),
              this.analytics.on(g, this.onCtaImpressionEvent.bind(this));
          }
          return (
            (e.prototype.onCtaImpressionEvent = function (e) {
              var t = e.currentTrackId;
              this.hasFiredOnTrackMap[t] ||
                ((this.hasFiredOnTrackMap[t] = !0), this.analytics.emit(P, e));
            }),
            e
          );
        })(),
        Ce = (function () {
          function e(e) {
            (this.analytics = e),
              (this.hasStarted = !1),
              (this.hasFired = !1),
              this.analytics.on(K, this.onPlaybackStartEvent.bind(this)),
              this.analytics.on(k, this.onShowEvent.bind(this)),
              this.analytics.on(T, this.onErrorEvent.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onPlaybackStartEvent = function () {
              this.hasStarted = !0;
            }),
            (t.onShowEvent = function () {
              this.intentToPlayTime = new Date();
            }),
            (t.onErrorEvent = function (e, t) {
              var i = this.constructClientMediaEventError(e, t);
              if (!this.hasStarted && !this.hasFired) {
                var n,
                  r =
                    void 0 !== this.intentToPlayTime
                      ? new Date() - this.intentToPlayTime
                      : void 0;
                i && (n = { latency_millis: r, error: i }),
                  this.analytics.emit(
                    Q,
                    e,
                    Object.assign({ latency: r }, t),
                    n
                  ),
                  (this.hasFired = !0);
              }
              this.analytics.emit(H, e, t, i);
            }),
            (t.constructClientMediaEventError = function (e, t) {
              var i =
                (t && t.media_details && t.media_details.media_error) || {};
              return {
                is_fatal: i.is_fatal,
                category: i.category,
                message: i.message,
                retry_count: i.retry_count,
              };
            }),
            e
          );
        })(),
        we = (function () {
          function e(e) {
            (this.bufferingCount = 0),
              (this.bufferingDurationMs = 0),
              (this.bufferingBeginTimeMs = void 0),
              e.on(X, this.onTickEvent.bind(this)),
              e.on(I, this.onHeartbeatStart.bind(this)),
              e.on(b, this.onHeartbeat.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onHeartbeat = function (e) {
              this.reset(e);
            }),
            (t.onHeartbeatStart = function (e) {
              this.reset(e);
            }),
            (t.onTickEvent = function (e) {
              var t = me(e);
              void 0 !== t &&
                (t.isBuffering && null == this.bufferingBeginTimeMs
                  ? ((this.bufferingBeginTimeMs = Date.now()),
                    this.bufferingCount++)
                  : t.isBuffering ||
                    null == this.bufferingBeginTimeMs ||
                    ((this.bufferingDurationMs +=
                      Date.now() - this.bufferingBeginTimeMs),
                    (this.bufferingBeginTimeMs = void 0)));
            }),
            (t.getBufferTime = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.bufferingDurationMs;
                return (
                  t.isBuffering &&
                    null != this.bufferingBeginTimeMs &&
                    (i += Date.now() - this.bufferingBeginTimeMs),
                  i
                );
              }
            }),
            (t.reset = function (e) {
              var t = me(e);
              void 0 !== t &&
                ((this.bufferingBeginTimeMs = t.isBuffering
                  ? Date.now()
                  : void 0),
                (this.bufferingCount = t.isBuffering ? 1 : 0),
                (this.bufferingDurationMs = 0));
            }),
            e
          );
        })();
      function Le(e) {
        return "number" != typeof e ||
          Number.isNaN(e) ||
          e === 1 / 0 ||
          e === -1 / 0
          ? "string" == typeof e
            ? e
            : void 0
          : e.toString();
      }
      var Re = (function () {
        function e(e) {
          (this.analytics = e),
            (this.bufferingDurationListener = new we(e)),
            (this.lastKnownDataUsageBytes = 0),
            (this.audibleDuration = 0),
            (this.bitrateHistory = []),
            (this.latencyHistory = []),
            this.previousTickTimestamp,
            this.analytics.on(X, this.onTickEvent.bind(this)),
            this.analytics.on(D, this.onPlayEvent.bind(this)),
            this.analytics.on(K, this.onPlaybackStartEvent.bind(this)),
            this.analytics.on($, this.onTrackFinishedEvent.bind(this)),
            this.analytics.on(T, this.onErrorEvent.bind(this)),
            this.analytics.on(N, this.onPauseEvent.bind(this)),
            this.analytics.on(z, this.onTeardownEvent.bind(this)),
            this.analytics.on(C, this.onLoopEvent.bind(this)),
            this.analytics.on(v, this.onAdSkip.bind(this));
        }
        var t = e.prototype;
        return (
          (t.onTickEvent = function (e) {
            var t = me(e);
            if (void 0 !== t) {
              if (
                (this.updateTimesOnTick(t, e),
                this.updatePerfMetrics(t),
                e.isSeeking
                  ? this.stopPolling()
                  : e.isPlaying && this.startPolling(e),
                void 0 !== this.lastKnownPlayerState)
              ) {
                var i = this.lastKnownPlayerState.percentVisible,
                  n = e.percentVisible;
                ((i > 0 && 0 === n) || (0 === i && n > 0)) &&
                  (this.stopPolling(), this.startPolling(e));
              }
              (this.lastKnownPlayerState = e),
                (this.previousTickTimestamp = Date.now());
            }
          }),
          (t.onPlayEvent = function (e) {
            this.hasPlaybackStarted && this.startPolling(e),
              (this.lastKnownPlayerState = e);
          }),
          (t.onPlaybackStartEvent = function (e) {
            this.startPolling(e),
              (this.lastKnownPlayerState = e),
              (this.hasPlaybackStarted = !0);
          }),
          (t.onTrackFinishedEvent = function (e) {
            (this.hasPlaybackStarted = !1),
              void 0 !== me(e) &&
                (this.stopPolling(), (this.lastKnownPlayerState = e));
          }),
          (t.onErrorEvent = function (e, t) {
            t &&
              t.media_details &&
              t.media_details.media_error &&
              t.media_details.media_error.is_fatal &&
              (this.stopPolling(), (this.lastKnownPlayerState = e));
          }),
          (t.onPauseEvent = function (e, t) {
            this.stopPolling(), (this.lastKnownPlayerState = e);
          }),
          (t.onTeardownEvent = function (e, t) {
            this.stopPolling(!0), (this.lastKnownPlayerState = e);
          }),
          (t.onLoopEvent = function (e) {
            this.startPolling(e);
          }),
          (t.onAdSkip = function () {
            this.stopPolling();
          }),
          (t.updateTimesOnTick = function (e, t) {
            var i;
            void 0 !==
              (i =
                e.contentType === oe ||
                e.contentType === le ||
                e.contentType === ue
                  ? e.absoluteTimeMs
                  : e.currentTimeMs) &&
              (Ee(t) &&
                void 0 !== this.lastTimeMs &&
                (this.audibleDuration += i - this.lastTimeMs),
              (this.lastTimeMs = i),
              void 0 === this.startTimeMs && (this.startTimeMs = i));
          }),
          (t.startPolling = function (e) {
            var t = ye(e);
            void 0 === this.intervalId &&
              void 0 !== t &&
              t.contentType !== he &&
              (this.analytics.emit(I, e), this.onHeartbeatStart(e));
          }),
          (t.stopPolling = function (e) {
            (this.intervalId || e) &&
              (this.onHeartbeat(),
              (this.lastTimeMs = void 0),
              (this.startTimeMs = void 0)),
              void 0 !== this.intervalId &&
                (clearInterval(this.intervalId), (this.intervalId = void 0));
          }),
          (t.onHeartbeatStart = function (e) {
            (this.intervalId = setInterval(
              this.onHeartbeat.bind(this),
              e.heartbeatIntervalMs || 5e3
            )),
              (this.lastTimeMs = void 0),
              (this.startTimeMs = void 0),
              (this.bitrateHistory = []),
              (this.latencyHistory = []);
          }),
          (t.updatePerfMetrics = function (e) {
            if (this.previousTickTimestamp) {
              var t = Date.now() - this.previousTickTimestamp;
              e.currentBitrate &&
                this.bitrateHistory.push({
                  value: e.currentBitrate,
                  weight: t,
                }),
                e.liveLatencyMs &&
                  this.latencyHistory.push({
                    value: e.liveLatencyMs,
                    weight: t,
                  });
            }
          }),
          (t.onHeartbeat = function () {
            var e,
              t,
              i,
              n = this.lastKnownPlayerState;
            if (n) {
              var r = me(n),
                a = this.getProgramDateTimeMs();
              if (void 0 !== a && void 0 !== r) {
                var s = r.currentBitrate
                    ? { sampled_bitrate: r.currentBitrate }
                    : {},
                  o = 0;
                n.dataUsageBytes &&
                  ((o = n.dataUsageBytes - this.lastKnownDataUsageBytes),
                  (this.lastKnownDataUsageBytes = n.dataUsageBytes));
                var c,
                  l,
                  d = { data_usage_bytes: o },
                  u = this.bufferingDurationListener.bufferingCount,
                  h = this.bufferingDurationListener.getBufferTime(n),
                  p = Math.floor(100 * n.percentVisible),
                  v = Object.assign(
                    { buffering_duration_millis: h, video_visibility: p },
                    {
                      start_program_date_time_millis:
                        a.start_program_date_time_millis,
                      end_program_date_time_millis:
                        a.end_program_date_time_millis,
                    },
                    s,
                    d
                  ),
                  f = {
                    buffering_duration_millis: Le(h),
                    buffering_count: u,
                    percent_in_view: p,
                    sampled_bits_per_second: r.currentBitrate,
                    data_usage_bytes: Le(d.data_usage_bytes),
                    start_program_date_time_millis: Le(
                      a.start_program_date_time_millis
                    ),
                    end_program_date_time_millis: Le(
                      a.end_program_date_time_millis
                    ),
                    audible_duration_millis: Le(a.audible_duration_millis),
                    bandwidth_estimate_bps: Le(n.bandwidthEstimateBps),
                    bitrate_metrics:
                      ((c = this.bitrateHistory),
                      (l = Ae(c)),
                      l && {
                        min_bps: Math.round(l.min),
                        max_bps: Math.round(l.max),
                        avg_bps: Math.round(l.avg),
                      }),
                    live_or_non_live_heartbeat_metrics:
                      ((e = r.isLive),
                      (t = this.latencyHistory),
                      (i = Ae(t)),
                      e
                        ? {
                            live_heartbeat_metrics: {
                              latency_metrics: i && {
                                min_ms: Math.round(i.min),
                                max_ms: Math.round(i.max),
                                avg_ms: Math.round(i.avg),
                              },
                            },
                          }
                        : { non_live_heartbeat_metrics: {} }),
                  };
                this.analytics.emit(b, n, v, f);
              }
            }
          }),
          (t.getProgramDateTimeMs = function () {
            if (void 0 !== this.startTimeMs && void 0 !== this.lastTimeMs) {
              var e = this.startTimeMs,
                t = this.lastTimeMs,
                i = this.audibleDuration;
              return (
                (this.startTimeMs = this.lastTimeMs),
                (this.audibleDuration = 0),
                {
                  start_program_date_time_millis: Math.round(e),
                  end_program_date_time_millis: Math.round(t),
                  audible_duration_millis: Math.round(i),
                }
              );
            }
            return {};
          }),
          e
        );
      })();
      function Ae(e) {
        if (e && e.length) {
          var t = (function (e) {
              if (!e || 0 === e.length) return [Math.min(), Math.max()];
              for (var t, i = 1 / 0, n = -1 / 0, r = h(e); !(t = r()).done; ) {
                var a = t.value;
                (i = Math.min(i, a)), (n = Math.max(n, a));
              }
              return [i, n];
            })(
              e.map(function (e) {
                return e.value;
              })
            ),
            i = t[0],
            n = t[1],
            r = (function (e) {
              var t = e.reduce(function (e, t) {
                return e + t.weight;
              }, 0);
              return (
                e.reduce(function (e, t) {
                  return e + t.value * t.weight;
                }, 0) / t
              );
            })(e);
          return { min: i, max: n, avg: r };
        }
      }
      var Me = (function () {
          function e(e) {
            (this.analytics = e),
              (this.hasFiredOnTrackMap = {}),
              this.analytics.on(k, this.onIntendToPlayEvent.bind(this)),
              this.analytics.on(j, this.onIntendToPlayEvent.bind(this)),
              this.analytics.on($, this.onTrackFinishedEvent.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onIntendToPlayEvent = function (e) {
              this.hasFiredOnTrackMap[e.currentTrackId] ||
                ((this.hasFiredOnTrackMap[e.currentTrackId] = !0),
                this.analytics.emit(S, e));
            }),
            (t.onTrackFinishedEvent = function (e) {
              var t = me(e);
              t &&
                (t.shouldLoop ||
                  (this.hasFiredOnTrackMap[e.currentTrackId] = !1));
            }),
            e
          );
        })(),
        Oe = (function () {
          function e(e) {
            (this.analytics = e),
              this.analytics.on($, this.onTrackFinishedEvent.bind(this));
          }
          return (
            (e.prototype.onTrackFinishedEvent = function (e) {
              var t = me(e);
              void 0 !== t && t.shouldLoop && this.analytics.emit(C, e);
            }),
            e
          );
        })(),
        Ze = {
          home: "HomeTimeline",
          list: "Lists",
          live_broadcast: "BroadcastPage",
          live_event_timeline: "EventPage",
          me: "UserTimeline",
          moments: "Moments",
          permalink: "TweetCard",
          profile: "UserTimeline",
          search: "Search",
        },
        Ne = function (e) {
          return "/api/v2/" + e;
        };
      function De(e, t, i, n) {
        return {
          start: { method: e, path: Ne(t) },
          ping: { method: e, path: Ne(i) },
          stop: { method: e, path: Ne(n) },
        };
      }
      var Ve,
        xe = {
          public: {
            live: De("GET", "startPublic", "pingPublic", "stopPublic"),
            replay: De(
              "GET",
              "replayViewedPublic",
              "pingReplayViewedPublic",
              "endReplayViewedPublic"
            ),
          },
          periscopeAuth: {
            live: De("POST", "startWatching", "pingWatching", "stopWatching"),
            replay: De(
              "POST",
              "replayViewed",
              "pingReplayViewed",
              "endReplayViewed"
            ),
          },
          twitterAuth: {
            live: De(
              "POST",
              "twitter/startWatching",
              "twitter/pingWatching",
              "twitter/stopWatching"
            ),
            replay: De(
              "POST",
              "twitter/replayViewed",
              "twitter/pingReplayViewed",
              "twitter/endReplayViewed"
            ),
          },
        },
        Fe = (function () {
          function e(e, t) {
            if (
              ((this.httpClient = e),
              (this.authToken = null == t ? void 0 : t.periscopeAuthToken),
              (this.isAnonymous = null == t ? void 0 : t.isAnonymous),
              (null == t ? void 0 : t.scribeContext) &&
                (null == t ? void 0 : t.periscopeComponent))
            ) {
              var i = t.scribeContext,
                n = t.periscopeComponent;
              (this.pageContext = this.getPageContext(i)),
                (this.componentContext = n);
            }
            this.lifecycles = this.authToken
              ? "Twitter" === (null == t ? void 0 : t.userType)
                ? xe.twitterAuth
                : xe.periscopeAuth
              : xe.public;
          }
          var t = e.prototype;
          return (
            (t.getPageContext = function (e) {
              var t = e.page;
              return "permalink_overlay" === e.section
                ? "TweetCard"
                : Ze[t] || "";
            }),
            (t.call = function (e, t) {
              var i = Date.now(),
                n = {
                  "X-Idempotence": (Ve = i <= Ve ? Ve + 1 : i),
                  "X-Attempt": 1,
                  "X-Periscope-User-Agent": "Twitter/video-analytics",
                  "content-type": "application/json",
                },
                r = Object.assign({}, t);
              this.authToken && (r.cookie = this.authToken);
              var a = e.method,
                s = e.path,
                o = {};
              return (
                "POST" === a ? (o.data = r) : (o.params = r),
                this.httpClient.dispatch(
                  Object.assign(
                    {
                      headers: n,
                      host: "https://proxsee.pscp.tv",
                      method: a,
                      path: s,
                    },
                    o
                  )
                )
              );
            }),
            (t.videoStartWatching = function (e, t, i) {
              var n = this;
              return new Promise(function (r, a) {
                ("string" != typeof e || e.length < 1) &&
                  a(
                    new Error(
                      "Cannot videoStartWatching. lifecycleToken not valid, lifecycleToken=" +
                        e
                    )
                  );
                var s = t ? n.lifecycles.replay.start : n.lifecycles.live.start,
                  o = Object.assign(
                    { auto_play: !!i, life_cycle_token: e },
                    !t && n.isAnonymous && { hidden: !0 }
                  );
                n.pageContext && (o.page = n.pageContext),
                  n.componentContext && (o.component = n.componentContext),
                  n.call(s, o).then(function (e) {
                    var i = JSON.parse(e.body);
                    return t || i.session
                      ? r(i.session)
                      : a(
                          new Error("[" + s.path + "] did not return a session")
                        );
                  }, a);
              });
            }),
            (t.videoPingWatching = function (e, t) {
              var i = this;
              return new Promise(function (n, r) {
                ("string" != typeof e || e.length < 1) &&
                  r(
                    new Error(
                      "Cannot videoPingWatching. session not valid, session=" +
                        e
                    )
                  );
                var a = t ? i.lifecycles.replay.ping : i.lifecycles.live.ping;
                i.call(a, { session: e }).then(function (e) {
                  JSON.parse(e.body).success
                    ? n()
                    : r(new Error("Ping request failed"));
                }, r);
              });
            }),
            (t.videoStopWatching = function (e, t) {
              var i = this;
              return new Promise(function (n, r) {
                ("string" != typeof e || e.length < 1) &&
                  r(
                    new Error(
                      "Cannot videoStopWatching. session not valid, session=" +
                        e
                    )
                  );
                var a = t ? i.lifecycles.replay.stop : i.lifecycles.live.stop;
                i.call(a, { session: e }).then(function (e) {
                  JSON.parse(e.body).success
                    ? n()
                    : r(new Error("StopWatching request failed"));
                }, r);
              });
            }),
            e
          );
        })(),
        Ue = 3e3,
        Be = (function () {
          function e(e) {
            (this.api = e),
              (this.handleStartWatching = this.handleStartWatching.bind(this)),
              (this.updateSession = this.updateSession.bind(this)),
              (this.startPingWatching = this.startPingWatching.bind(this)),
              (this.isVideoPreview = !1),
              (this.isReplay = !0);
          }
          var t = e.prototype;
          return (
            (t.updateSession = function (e) {
              (this.session = e), e && this.startPingWatching();
            }),
            (t.setStartWatchingTimer = function () {
              this.startWatchingTimer = setTimeout(
                this.handleStartWatching,
                Ue
              );
            }),
            (t.clearStartWatchingTimer = function () {
              this.startWatchingTimer && clearTimeout(this.startWatchingTimer);
            }),
            (t.handleStartWatching = function () {
              if (!this.isWatching) {
                this.stopPingWatching();
                var e = this.api
                  .videoStartWatching(
                    this.lifecycleToken,
                    this.isReplay,
                    this.isVideoPreview
                  )
                  .then(this.updateSession);
                return (this.isWatching = !0), e;
              }
            }),
            (t.startPingWatching = function () {
              var e = this;
              this.stopPingWatching(),
                (this.pingWatchingTimer = setInterval(function () {
                  e.isWatching
                    ? e.api.videoPingWatching(e.session, e.isReplay)
                    : e.stopPingWatching();
                }, 3e4));
            }),
            (t.stopPingWatching = function () {
              clearInterval(this.pingWatchingTimer);
            }),
            (t.updateLifecycleToken = function (e) {
              void 0 !== e &&
                e !== this.lifecycleToken &&
                ((this.lifecycleToken = e),
                this.isWatching &&
                  (this.stopWatching(), this.handleStartWatching()));
            }),
            (t.updateIsReplay = function (e) {
              void 0 !== e && e !== this.isReplay && (this.isReplay = e);
            }),
            (t.startWatching = function () {
              return (this.isVideoPreview = !1), this.handleStartWatching();
            }),
            (t.startWatchingPreview = function () {
              (this.isVideoPreview = !0),
                this.clearStartWatchingTimer(),
                this.setStartWatchingTimer();
            }),
            (t.stopWatching = function () {
              this.isWatching &&
                (this.stopPingWatching(),
                this.session &&
                  this.api.videoStopWatching(this.session, this.isReplay),
                (this.isWatching = !1));
            }),
            (t.destroy = function () {
              this.stopWatching(),
                this.clearStartWatchingTimer(),
                (this.isVideoPreview = void 0),
                (this.lifecycleToken = void 0),
                (this.session = void 0),
                (this.isReplay = void 0),
                (this.isWatching = void 0),
                (this.pingWatchingTimer = void 0);
            }),
            e
          );
        })(),
        We = [y, D, N, $, z],
        He = (function () {
          function e(e, t) {
            var i = this;
            (this.analytics = e),
              (this.lifecycleController = t),
              We.map(function (e) {
                return i.analytics.on(e, i.possiblyHandleEvent.bind(i, e));
              });
          }
          var t = e.prototype;
          return (
            (t.possiblyHandleEvent = function (e, t) {
              if (this.shouldSendPeriscopeAnalytics(t)) {
                var i = me(t);
                switch (e) {
                  case y:
                    this.updateLifecycleToken(t),
                      this.updateReplayState(!i.isLive);
                    break;
                  case D:
                    this.handleStartWatching(t);
                    break;
                  case N:
                    this.handleStopWatching(t);
                    break;
                  case $:
                    this.handleStopWatching(t), this.updateReplayState(!0);
                    break;
                  case z:
                    this.teardownPeriscopeLifecycle();
                }
              }
            }),
            (t.shouldSendPeriscopeAnalytics = function (e) {
              var t = me(e);
              return (
                void 0 !== t && (t.contentType === ue || t.contentType === oe)
              );
            }),
            (t.getLifecycleToken = function (e) {
              return me(e).lifecycleToken;
            }),
            (t.updateLifecycleToken = function (e) {
              var t = this.getLifecycleToken(e);
              this.lifecycleController.updateLifecycleToken(t);
            }),
            (t.updateReplayState = function (e) {
              this.lifecycleController.updateIsReplay(e);
            }),
            (t.handleStartWatching = function (e) {
              this.getLifecycleToken(e) &&
                (e.isPreview
                  ? this.lifecycleController.startWatchingPreview()
                  : this.lifecycleController.startWatching());
            }),
            (t.handleStopWatching = function (e) {
              this.getLifecycleToken(e) &&
                this.lifecycleController.stopWatching();
            }),
            (t.teardownPeriscopeLifecycle = function () {
              this.lifecycleController.destroy(),
                (this.lifecycleController = null);
            }),
            e
          );
        })(),
        Ge = (function () {
          function e(e) {
            (this.analytics = e),
              (this.lapseMap = {}),
              this.analytics.on(X, this.onTickEvent.bind(this)),
              this.analytics.on($, this.onTrackFinishedEvent.bind(this)),
              this.analytics.on(v, this.onAdSkipEvent.bind(this)),
              this.analytics.on(ne, this.onVideoViewEvent.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onTrackFinishedEvent = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.lapseMap[t.id];
                if (void 0 !== i) {
                  i.timePlayedToMs = 0;
                  var n = ye(e);
                  n &&
                    n.contentType !== ce &&
                    !t.shouldLoop &&
                    (this.emit(i, e), (i.viewFired = !1));
                }
              }
            }),
            (t.onAdSkipEvent = function (e) {
              this.onTickEvent(e);
              var t = me(e);
              if (void 0 !== t) {
                var i = this.lapseMap[t.id];
                this.emit(i, e);
              }
            }),
            (t.onVideoViewEvent = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.lapseMap[t.id];
                void 0 === i &&
                  ((i = this.initializeLapseMapForTrack(t)),
                  (this.lapseMap[t.id] = i)),
                  (i.viewFired = !0);
              }
            }),
            (t.onTickEvent = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.lapseMap[t.id];
                void 0 === i &&
                  ((i = this.initializeLapseMapForTrack(t)),
                  (this.lapseMap[t.id] = i)),
                  e.isSeeking
                    ? (i.timePlayedToMs = t.currentTimeMs)
                    : (this.updateTimingData(t, i),
                      this.checkPlaybackLapse(i, e));
              }
            }),
            (t.initializeLapseMapForTrack = function (e) {
              return {
                timePlayedMs: 0,
                timePlayedToMs: e.currentTimeMs,
                viewFired: !1,
              };
            }),
            (t.updateTimingData = function (e, t) {
              var i = e.currentTimeMs - t.timePlayedToMs;
              (t.timePlayedToMs = e.currentTimeMs), (t.timePlayedMs += i);
            }),
            (t.checkPlaybackLapse = function (e, t) {
              e.timePlayedMs > 1e4 && this.emit(e, t);
            }),
            (t.emit = function (e, t) {
              var i = ye(t),
                n = e.viewFired,
                r = e.timePlayedMs;
              n &&
                r > 0 &&
                i &&
                i.contentType !== le &&
                (this.analytics.emit(G, t, {
                  playback_lapse_ms: Math.round(r),
                }),
                (e.timePlayedMs = 0));
            }),
            e
          );
        })(),
        Je = function (e) {
          return (
            "AD_CTA_TO_ENGAGEMENT_MAPPING_ERROR",
            ((t = new Error(
              "Unable to map CTA type to engagement type for: " + e
            )).name = "AD_CTA_TO_ENGAGEMENT_MAPPING_ERROR"),
            t
          );
          var t;
        },
        Ke = (function () {
          function e() {}
          return (
            (e.set = function (t) {
              e.report = t;
            }),
            e
          );
        })();
      (0, l.Z)(Ke, "report", function (e) {
        return console.warn(e);
      });
      var je =
          (((a = {}).PLAYBACK_START_EVENT = "playback_start"),
          (a.PLAYBACK_25_EVENT = "playback_25"),
          (a.PLAYBACK_50_EVENT = "playback_50"),
          (a.PLAYBACK_75_EVENT = "playback_75"),
          (a.PLAYBACK_95_EVENT = "playback_95"),
          (a.PLAYBACK_COMPLETE_EVENT = "playback_complete"),
          (a.MRC_VIEW_EVENT = "mrc_view"),
          (a.GROUPM_VIEW_EVENT = "groupm_view"),
          (a.ONE_SEC_VIEW_EVENT = "1sec_view"),
          (a.SIX_SEC_VIEW_EVENT = "6sec_view"),
          (a.SHORT_FORM_COMPLETE_EVENT = "short_form_complete"),
          (a.VIDEO_VIEW_EVENT = "view"),
          (a.PLAY_FROM_TAP_EVENT = "play_from_tap"),
          (a.VIEW_THRESHOLD_EVENT = "view_threshold"),
          a),
        Ye = (function () {
          function e(e, t) {
            var i = this;
            (this.promotedLogHandler = t),
              Object.keys(je).forEach(function (t) {
                e.on(t, function (e, n) {
                  var r = me(e);
                  if (void 0 !== r) {
                    var a = r.displayType === ae;
                    i.log(i.buildEventName(t, r), e, n, {
                      video_details: {
                        is_preroll_video: a,
                        video_type: ve[r.contentType],
                      },
                    });
                  }
                });
              }),
              e.on(K, this.logImpression.bind(this)),
              e.on(m, this.onCtaClickEvent.bind(this)),
              e.on(te, this.onVideoSessionEvent.bind(this));
          }
          var t = e.prototype;
          return (
            (t.buildEventName = function (e, t) {
              var i = je[e];
              return "video_" + t.displayType + "_" + i;
            }),
            (t.log = function (e, t, i, n) {
              void 0 === i && (i = {});
              var r = me(t),
                a = this.getPromotedEventData(t, r);
              if (void 0 !== a.impression_id) {
                var s = this.getAmplifyDetailsData(t, r, i),
                  o = JSON.stringify({ amplify_details: s }),
                  c = n && JSON.stringify(n),
                  l = Object.assign(a, s, {
                    event: e,
                    card_event: o,
                    engagement_metadata: c,
                  });
                this.promotedLogHandler.log(l);
              }
            }),
            (t.logImpression = function (e) {
              var t = me(e);
              this.isPromotedTrack(e, t) && this.log("impression", e);
            }),
            (t.onCtaClickEvent = function (e) {
              var t = me(e),
                i = null == t ? void 0 : t.cta,
                n = fe[null == i ? void 0 : i.type];
              if (!n) return Ke.report(Je(null == i ? void 0 : i.type));
              t.displayType === ae
                ? this.log("video_" + t.displayType + "_cta_" + n + "_click", e)
                : this.log("video_cta_" + n + "_click", e);
            }),
            (t.onVideoSessionEvent = function (e, t) {
              void 0 !== t && this.log("video_session", e, {}, t);
            }),
            (t.isPromotedTrack = function (e, t) {
              return t && t.impressionId && t.disclosureType;
            }),
            (t.getPromotedEventData = function (e, t) {
              var i = t.disclosureType || e.disclosureType;
              return {
                impression_id: t.impressionId || e.impressionId,
                earned: "earned" === i,
              };
            }),
            (t.getAmplifyDetailsData = function (e, t, i) {
              var n = ye(e),
                r = Te(e) || {};
              return Object.assign(
                {
                  content_id: n.contentId,
                  dynamic_preroll_type: r.dynamicPrerollType,
                  preroll_uuid: r.contentId,
                  preroll_owner_id: r.publisherId,
                  video_owner_id: t.publisherId,
                  video_uuid: t.contentId,
                  video_type: t.displayType === se ? "video" : "ad",
                  video_is_muted: e.isMuted,
                  video_visibility: Math.floor(100 * e.percentVisible),
                },
                i
              );
            }),
            e
          );
        })(),
        qe = (function () {
          function e(e) {
            (this.analytics = e),
              this.analytics.on(X, this.onTickEvent.bind(this));
          }
          return (
            (e.prototype.onTickEvent = function (e) {
              var t = me(e);
              void 0 !== t &&
                (e.isSeeking && void 0 === this.seekingStartTime
                  ? (this.seekingStartTime = t.currentTimeMs)
                  : e.isSeeking ||
                    void 0 === this.seekingStartTime ||
                    (t.currentTimeMs < this.seekingStartTime &&
                      this.analytics.emit(Y, e),
                    (this.seekingStartTime = void 0)));
            }),
            e
          );
        })(),
        Qe =
          (((s = {}).VIDEO_VIEW_EVENT = "video_view"),
          (s.PLAY_FROM_TAP_EVENT = "play_from_tap"),
          (s.VIEW_THRESHOLD_EVENT = "view_threshold"),
          (s.MRC_AUDIBLE_VIEW_EVENT = "video_mrc_audible_view"),
          (s.MRC_VIEW_EVENT = "video_mrc_view"),
          (s.SIX_SEC_VIEW_EVENT = "video_6sec_view"),
          (s.SHORT_FORM_COMPLETE_EVENT = "video_short_form_complete"),
          (s.PLAYBACK_START_EVENT = "playback_start"),
          (s.PLAYBACK_25_EVENT = "playback_25"),
          (s.PLAYBACK_50_EVENT = "playback_50"),
          (s.PLAYBACK_75_EVENT = "playback_75"),
          (s.PLAYBACK_95_EVENT = "playback_95"),
          (s.PLAYBACK_COMPLETE_EVENT = "playback_complete"),
          (s.INITIAL_INTEND_TO_PLAY_EVENT = "intent_to_play"),
          (s.PLAY_EVENT = "play"),
          (s.PAUSE_EVENT = "pause"),
          (s.REPLAY_EVENT = "replay"),
          (s.LOOP_EVENT = "loop"),
          (s.MUTE_EVENT = "mute"),
          (s.UNMUTE_EVENT = "unmute"),
          (s.FULL_SCREEN_EVENT = "full_screen"),
          (s.SHRINK_EVENT = "shrink"),
          (s.PLAYBACK_LAPSE_EVENT = "playback_lapse"),
          (s.PLAYBACK_ERROR_EVENT = "error"),
          (s.STARTUP_ERROR_EVENT = "playback_startup_error"),
          (s.VIDEO_QUALITY_VIEW_EVENT = "video_quality_view"),
          (s.AD_SKIP_EVENT = "video_ad_skip"),
          s),
        ze = [
          "playback_lapse",
          "video_1sec_view",
          "shrink",
          "full_screen",
        ].reduce(function (e, t) {
          return (e[t] = !0), e;
        }, {}),
        Xe = "tweet",
        $e = "client_event",
        et = [
          "appplayer",
          "poll2choice_video",
          "poll3choice_video",
          "poll4choice_video",
          "promo_video_convo",
          "promo_video_website",
          "video_direct_message",
        ],
        tt = /^([0-9]{1,2})_([0-9]+)$/,
        it = (function () {
          function e(e, t, i) {
            var n = this;
            (this.scribeHandler = t),
              (this.context = i || {}),
              (this.isAdFormatsCard = -1 !== et.indexOf(this.context.cardType)),
              Object.keys(Qe).forEach(function (t) {
                e.on(t, function (e, i, r) {
                  n.scribe(Qe[t], e, i, r);
                });
              }),
              e.on(m, this.onCtaClickEvent.bind(this)),
              e.on(P, this.onCtaImpressionEvent.bind(this)),
              e.on(b, this.onHeartbeatEvent.bind(this)),
              e.on(f, this.onCaptionsToggledEvent.bind(this)),
              e.on(w, this.onManualQualityLevelChangeEvent.bind(this)),
              e.on(J, this.onPlaybackSpeedChangeEvent.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onCaptionsToggledEvent = function (e, t) {
              var i = t ? "enable" : "disable",
                n = {
                  page: "settings",
                  section: "captions",
                  element: "display_audio_transcriptions",
                  action: i,
                };
              this.scribe(i, e, {}, {}, $e, n);
            }),
            (t.onCtaClickEvent = function (e) {
              var t = me(e).cta,
                i = fe[null == t ? void 0 : t.type];
              if (!i) return Ke.report(Je(null == t ? void 0 : t.type));
              var n =
                null != (null == t ? void 0 : t.click_tracking_embed_details)
                  ? {
                      click_tracking_embed_details:
                        null == t ? void 0 : t.click_tracking_embed_details,
                    }
                  : {};
              this.scribe("cta_" + i + "_click", e, {}, {}, $e, null, n);
            }),
            (t.onCtaImpressionEvent = function (e) {
              var t = me(e).cta,
                i = fe[null == t ? void 0 : t.type];
              if (!i) return Ke.report(Je(null == t ? void 0 : t.type));
              this.scribe("cta_" + i + "_impression", e);
            }),
            (t.onHeartbeatEvent = function (e, t, i) {
              var n = ye(e);
              if (void 0 !== n) {
                var r;
                switch (n.contentType) {
                  case le:
                  case oe:
                    r = "live_video_heartbeat_event";
                    break;
                  default:
                    r = $e;
                }
                this.scribe("heartbeat", e, t, i, r);
              }
            }),
            (t.onManualQualityLevelChangeEvent = function (e, t) {
              var i = t.oldLevel,
                n = t.newLevel;
              this.scribe(
                "manual_quality_level_change",
                e,
                {},
                { oldLevel: i, newLevel: n }
              );
            }),
            (t.onPlaybackSpeedChangeEvent = function (e, t) {
              var i = t.newSpeed,
                n = t.oldSpeed,
                r = { newSpeed: _e(i), oldSpeed: _e(n) };
              this.scribe("playback_speed_change", e, {}, r);
            }),
            (t.scribe = function (e, t, i, n, r, a, s) {
              void 0 === i && (i = {}),
                void 0 === n && (n = {}),
                void 0 === r && (r = $e),
                void 0 === a && (a = null),
                void 0 === s && (s = {});
              var o,
                c,
                l,
                d,
                u = ye(t) || {},
                h = me(t) || {},
                p = Te(t) || {},
                v = t.session || {},
                f =
                  (t.features || {}).isLiveTimecodeEnabled &&
                  h.requestedTimecode > 0
                    ? 1e3 * h.requestedTimecode
                    : void 0;
              this.isActionSupportedInClientMediaEvent(e) &&
                (o = {
                  media_client_event_type: ((c = {}), (c[e] = n), c),
                  session_state: {
                    session_id: v.id,
                    content_video_identifier:
                      ((l = this.getContentIdentifier(u)),
                      (d = this.context.scribeContext),
                      nt(d) ? { scrubbed_identifier: {} } : l),
                    video_ads_passthrough_data:
                      t.videoAnalyticsScribePassthrough,
                    live_event_identifier: this.getLiveEventIdentifier(
                      t,
                      u.contentType
                    ),
                    tweet_id: this.getTweetId(t.source, u.contentType),
                  },
                  playing_media_state: {
                    video_type: h.displayType === se ? 2 : 1,
                    media_asset_url: this.getVariantUrl(h),
                    media_timecode_millis: Le(f),
                    media_metadata: {
                      broadcast_id: h.broadcastId,
                      twitter_publisher_id: Le(h.publisherId),
                      publisher_identifier: rt(
                        h.publisherId,
                        h.periscopePublisherId,
                        this.context.scribeContext
                      ),
                    },
                    broadcast_media_state: at(h.contentType, h.isLive),
                  },
                  player_state: { is_muted: t.isMuted },
                });
              var y = Object.assign(
                  {},
                  this.getBaseItem(t.source, t.eventId),
                  {
                    media_asset_url: this.getVariantUrl(h),
                    video_uuid: h.contentId,
                    video_owner_id: h.publisherId,
                    video_type: h.displayType === se ? "video" : "ad",
                    promoted_id: h.impressionId || t.impressionId,
                    content_id: u.contentId,
                    dynamic_preroll_type: p.dynamicPrerollType,
                    preroll_uuid: p.contentId,
                    preroll_owner_id: p.publisherId,
                    publisher_id: u.publisherId,
                    media_session_id: v.id,
                    video_analytics_scribe_passthrough:
                      t.videoAnalyticsScribePassthrough,
                    client_media_event: o,
                    media_timecode_millis: f,
                    disclosure_type: h.disclosureType || t.disclosureType,
                  },
                  i,
                  this.getLexMetadata(t, u)
                ),
                m = a || { element: this.getScribeElement(u), action: e };
              this.scribeHandler.log({
                namespace: m,
                category: r,
                data: Object.assign({}, s, { items: [y] }),
              });
            }),
            (t.getContentIdentifier = function (e) {
              var t = e.contentId,
                i = this.parseMediaKeyString(t);
              if (i) return { media_platform_identifier: i };
              switch (e.contentType) {
                case de:
                case ce:
                case le:
                case oe:
                  return this.getMediaPlatformIdentifierUsingDefaultCategory(e);
                case pe:
                  return this.isAdFormatsCard
                    ? {
                        media_platform_identifier: {
                          media_category:
                            this.getMediaEntityCategoryUsingPlaybackUrl(e),
                          media_id: t,
                        },
                      }
                    : {
                        amplify_card_identifier: {
                          vmap_url: e.vmapUrl,
                          content_id: t,
                        },
                      };
                default:
                  return { unknown_identifier: { content_id: t } };
              }
            }),
            (t.parseMediaKeyString = function (e) {
              var t = tt.exec(e) || [],
                i = t[1],
                n = t[2],
                r = +i;
              if (r && n) return { media_category: r, media_id: n };
            }),
            (t.getMediaPlatformIdentifierUsingDefaultCategory = function (e) {
              var t = this.defaultMediaCategory(e);
              return t
                ? {
                    media_platform_identifier: {
                      media_category: t,
                      media_id: e.contentId,
                    },
                  }
                : { unknown_identifier: { content_id: e.contentId } };
            }),
            (t.getMediaEntityCategoryUsingPlaybackUrl = function (e) {
              var t = this.getVariantUrl(e);
              if (t) {
                if (-1 !== t.indexOf("amplify_video")) return 13;
                if (-1 !== t.indexOf("ext_tw_video")) return 7;
              }
            }),
            (t.defaultMediaCategory = function (e) {
              switch (e.contentType) {
                case ce:
                  return 16;
                case le:
                  return 26;
                case oe:
                  return 28;
                case de:
                  return this.getMediaEntityCategoryUsingPlaybackUrl(e);
                default:
                  return;
              }
            }),
            (t.getLiveEventIdentifier = function (e, t) {
              return e.eventId
                ? { lex_event_identifier: { lex_event_id: e.eventId } }
                : t === le
                ? {
                    legacy_live_event_identifier: {
                      legacy_live_event_id: e.source.id,
                    },
                  }
                : void 0;
            }),
            (t.getTweetId = function (e, t) {
              return t === oe || t === le
                ? e.tweetId
                : e.type === Xe
                ? e.id
                : void 0;
            }),
            (t.getScribeElement = function (e) {
              switch (e.contentType) {
                case he:
                  return "vine_player";
                case ce:
                  return "gif_player";
                case pe:
                  return "platform_amplify_card";
                case le:
                case oe:
                  return "live_video_player";
                case "partner_video":
                  return "partner_video_player";
                case ue:
                  return "periscope_player";
                default:
                  return "video_player";
              }
            }),
            (t.getBaseItem = function (e, t) {
              return (
                this.context.baseScribeItem ||
                (e.type === Xe
                  ? { id: e.id, item_type: "0" }
                  : e.tweetId
                  ? { id: e.tweetId, item_type: "0" }
                  : t
                  ? { id: t, item_type: "28" }
                  : void 0)
              );
            }),
            (t.getLexMetadata = function (e, t) {
              var i = this.context.scribeContext || {},
                n = {},
                r = {};
              return (
                t.broadcastId &&
                  ((n.is_replay_broadcast = !t.isLive),
                  (r.tweet_id = e.source.tweetId),
                  "live_event_timeline" === i.page && "tweet" !== i.component
                    ? (n.host_broadcast_id = t.broadcastId)
                    : (n.target_broadcast_id = t.broadcastId)),
                e.eventId &&
                  ("live_event_timeline" === i.page && "tweet" !== i.component
                    ? (r.host_event_id = e.eventId)
                    : (r.target_event_id = e.eventId)),
                { live_broadcast_details: n, live_video_event_details: r }
              );
            }),
            (t.getVariantUrl = function (e) {
              var t = e.variants && e.variants[e.currentVariantIndex];
              return t && t.src;
            }),
            (t.isActionSupportedInClientMediaEvent = function (e) {
              return !ze[e];
            }),
            e
          );
        })();
      function nt(e) {
        return e && "messages" === e.page;
      }
      function rt(e, t, i) {
        return nt(i)
          ? { scrubbed_publisher_identifier: {} }
          : e && t
          ? {
              twitter_periscope_publisher_identifier: {
                twitter_id: Le(e),
                periscope_id: t,
              },
            }
          : e
          ? { twitter_publisher_identifier: { id: Le(e) } }
          : t
          ? { periscope_publisher_identifier: { id: t } }
          : { unknown_publisher_identifier: {} };
      }
      function at(e, t) {
        if (e === oe || e === le || e === ue)
          return { broadcast_state: t ? 1 : 2 };
      }
      var st = (function () {
          function e(e) {
            (this.analytics = e),
              this.analytics.on(j, this.onReplayEvent.bind(this)),
              this.analytics.on($, this.onTrackFinishedEvent.bind(this)),
              this.analytics.on(S, this.onInitialIntendToPlayEvent.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onInitialIntendToPlayEvent = function (e) {
              this.resetLatencyStartDate(e.intentToPlayTime);
            }),
            (t.onReplayEvent = function () {
              this.resetLatencyStartDate();
            }),
            (t.onTrackFinishedEvent = function (e) {
              this.resetLatencyStartDate(),
                this.trackId !== e.currentTrackId &&
                  (this.trackId = e.currentTrackId);
            }),
            (t.resetLatencyStartDate = function (e) {
              this.latencyStartDate = e || new Date();
            }),
            (t.getLatencyData = function () {
              if (void 0 !== this.latencyStartDate)
                return { latency: new Date() - this.latencyStartDate };
            }),
            e
          );
        })(),
        ot = [
          { progress: 0.25, event: x },
          { progress: 0.5, event: F },
          { progress: 0.75, event: U },
          { progress: 0.95, event: B },
          { progress: 1, event: W },
        ],
        ct = (function () {
          function e(e) {
            (this.analytics = e),
              (this.eventMap = {}),
              (this.playbackLatencyListener = new st(e)),
              this.analytics.on($, this.onTrackFinishedEvent.bind(this)),
              this.analytics.on(X, this.onTickEvent.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onTrackFinishedEvent = function (e) {
              var t = me(e);
              void 0 !== t &&
                (t.shouldLoop || (this.eventMap[e.currentTrackId] = {}));
            }),
            (t.onTickEvent = function (e) {
              var t = me(e);
              if (void 0 !== t && t.durationMs) {
                var i = this.eventMap[t.id];
                void 0 === i && ((i = {}), (this.eventMap[t.id] = i)),
                  this.checkAllTentpoles(t, i, e);
              }
            }),
            (t.checkAllTentpoles = function (e, t, i) {
              if (i.isPlaying) {
                var n = e.durationMs,
                  r = e.currentTimeMs,
                  a = this.playbackLatencyListener.getLatencyData() || {},
                  s = {
                    latency_millis: a.latency,
                    cache_info: { notCached: {} },
                  };
                this.emitOnce(K, t, i, a, s),
                  e.isLive || this.checkProgressTentpoles(n, r, t, i);
              }
            }),
            (t.checkProgressTentpoles = function (e, t, i, n) {
              var r = this;
              ot.forEach(function (a) {
                var s = a.progress * e;
                t >= s - 1e3 && t <= s + 1e3 && r.emitOnce(a.event, i, n);
              });
            }),
            (t.emitOnce = function (e, t, i, n, r) {
              t[e] || (this.analytics.emit(e, i, n, r), (t[e] = !0));
            }),
            e
          );
        })(),
        lt = [
          0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85,
          90, 95, 100,
        ],
        dt = (function () {
          function e(e) {
            (this.analytics = e),
              (this.sessionDataStore = {}),
              this.analytics.on(X, this.onTickEvent.bind(this)),
              this.analytics.on(E, this.onFullscreenEvent.bind(this)),
              this.analytics.on(q, this.onShrinkEvent.bind(this)),
              this.analytics.on($, this.onTrackFinishedEvent.bind(this)),
              this.analytics.on(v, this.onTrackInterrupt.bind(this)),
              this.analytics.on(z, this.onTrackInterrupt.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onTickEvent = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.getOrCreateNewSessionDataForTrack(t, e);
                e.isSeeking
                  ? (i.currentTimeMs = t.currentTimeMs)
                  : this.updateViewData(t, i, e);
              }
            }),
            (t.onFullscreenEvent = function (e) {
              var t = me(e);
              void 0 !== t &&
                (this.getOrCreateNewSessionDataForTrack(t, e).isFullscreenMode =
                  !0);
            }),
            (t.onShrinkEvent = function (e) {
              var t = me(e);
              void 0 !== t &&
                (this.getOrCreateNewSessionDataForTrack(t, e).isFullscreenMode =
                  !1);
            }),
            (t.onTrackFinishedEvent = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.sessionDataStore[t.id];
                if (void 0 !== i)
                  if (t.shouldLoop) i.currentTimeMs = 0;
                  else {
                    if (i.timeWatchedMs > 0) {
                      var n = this.constructVideoSessionDetails(i, t);
                      this.emitVideoSessionEvent(e, n);
                    }
                    this.sessionDataStore[t.id] = void 0;
                  }
              }
            }),
            (t.onTrackInterrupt = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.sessionDataStore[t.id];
                if (void 0 !== i) {
                  if (i.timeWatchedMs > 0) {
                    var n = this.constructVideoSessionDetails(i, t);
                    this.emitVideoSessionEvent(e, n);
                  }
                  this.sessionDataStore[t.id] = void 0;
                }
              }
            }),
            (t.getOrCreateNewSessionDataForTrack = function (e, t) {
              var i = this.sessionDataStore[e.id];
              return (
                void 0 === i &&
                  ((i = {
                    sizesInfoAtTheStart: t.sizesInfo,
                    currentTimeMs: e.currentTimeMs,
                    isFullscreenMode: !1,
                    timeWatchedMs: 0,
                    timeWatchedFullscreenMs: 0,
                    timeWatchedWithAudioMs: 0,
                    timeWatchedFullscreenWithAudioMs: 0,
                    watchedMsByInViewPct: this.generateNewAggregateHistogram(),
                    watchedWithAudioMsByInViewPct:
                      this.generateNewAggregateHistogram(),
                    watchedMsByViewportPct:
                      this.generateNewAggregateHistogram(),
                    maxContinuousWatchedMsByInViewPct:
                      this.generateNewMaxContinuousHistogram(),
                    maxContinuousWatchedWithAudioMsByInViewPct:
                      this.generateNewMaxContinuousHistogram(),
                  }),
                  (this.sessionDataStore[e.id] = i)),
                i
              );
            }),
            (t.generateNewAggregateHistogram = function () {
              for (var e, t = {}, i = h(lt); !(e = i()).done; ) t[e.value] = 0;
              return t;
            }),
            (t.generateNewMaxContinuousHistogram = function () {
              for (var e, t = {}, i = h(lt); !(e = i()).done; )
                t[e.value] = { current: 0, max: 0 };
              return t;
            }),
            (t.resetContinuousViewDataForHistogram = function (e) {
              for (var t, i = h(lt); !(t = i()).done; ) {
                var n = t.value;
                this.resetContinuousViewDataForBucket(e[n]);
              }
            }),
            (t.resetContinuousViewDataForBucket = function (e) {
              (e.max = Math.max(e.current, e.max)), (e.current = 0);
            }),
            (t.updateViewData = function (e, t, i) {
              var n = e.currentTimeMs - t.currentTimeMs,
                r = t.isFullscreenMode ? 1 : i.percentVisible,
                a = t.isFullscreenMode ? 1 : i.percentOfViewportOccupied;
              (t.currentTimeMs = e.currentTimeMs),
                n < 0 ||
                  ((t.timeWatchedMs += n),
                  this.updateAggregateHistogram(t.watchedMsByInViewPct, r, n),
                  this.updateAggregateHistogram(t.watchedMsByViewportPct, a, n),
                  this.updateMaxContinuousHistogram(
                    t.maxContinuousWatchedMsByInViewPct,
                    r,
                    n
                  ),
                  i.isMuted
                    ? this.resetContinuousViewDataForHistogram(
                        t.maxContinuousWatchedWithAudioMsByInViewPct
                      )
                    : ((t.timeWatchedWithAudioMs += n),
                      this.updateAggregateHistogram(
                        t.watchedWithAudioMsByInViewPct,
                        r,
                        n
                      ),
                      this.updateMaxContinuousHistogram(
                        t.maxContinuousWatchedWithAudioMsByInViewPct,
                        r,
                        n
                      )),
                  t.isFullscreenMode &&
                    ((t.timeWatchedFullscreenMs += n),
                    i.isMuted || (t.timeWatchedFullscreenWithAudioMs += n)));
            }),
            (t.updateAggregateHistogram = function (e, t, i) {
              if (0 !== t)
                for (var n, r = 100 * t, a = h(lt); !(n = a()).done; ) {
                  var s = n.value;
                  r >= s && (e[s] += i);
                }
            }),
            (t.updateMaxContinuousHistogram = function (e, t, i) {
              if (0 !== t)
                for (var n, r = 100 * t, a = h(lt); !(n = a()).done; ) {
                  var s = n.value;
                  r >= s
                    ? (e[s].current += i)
                    : e[s].current > 0 &&
                      this.resetContinuousViewDataForBucket(e[s]);
                }
              else this.resetContinuousViewDataForHistogram(e);
            }),
            (t.constructVideoSessionDetails = function (e, t) {
              return {
                video_details: {
                  is_preroll_video: t.displayType === ae,
                  video_length: Math.round(t.durationMs),
                  time_watched: Math.round(e.timeWatchedMs),
                  time_watched_fullscreen: Math.round(
                    e.timeWatchedFullscreenMs
                  ),
                  time_watched_with_audio: Math.round(e.timeWatchedWithAudioMs),
                  time_watched_fullscreen_with_audio: Math.round(
                    e.timeWatchedFullscreenWithAudioMs
                  ),
                  time_watched_100_with_audio: Math.round(
                    e.watchedWithAudioMsByInViewPct[100]
                  ),
                  video_type: ve[t.contentType],
                  watched_ms_by_in_view_pct:
                    this.constructAggregateHistogramPayload(
                      e.watchedMsByInViewPct
                    ),
                  watched_with_audio_ms_by_in_view_pct:
                    this.constructAggregateHistogramPayload(
                      e.watchedWithAudioMsByInViewPct
                    ),
                  watched_ms_by_viewport_pct:
                    this.constructAggregateHistogramPayload(
                      e.watchedMsByViewportPct
                    ),
                  max_continuous_watched_ms_by_in_view_pct:
                    this.constructMaxContinuousHistogramPayload(
                      e.maxContinuousWatchedMsByInViewPct
                    ),
                  max_continuous_watched_with_audio_ms_by_in_view_pct:
                    this.constructMaxContinuousHistogramPayload(
                      e.maxContinuousWatchedWithAudioMsByInViewPct
                    ),
                  sizes_info_at_the_start: {
                    viewport_size: e.sizesInfoAtTheStart.viewportSize,
                    ad_size: e.sizesInfoAtTheStart.mediaSize,
                  },
                },
              };
            }),
            (t.constructAggregateHistogramPayload = function (e) {
              for (var t, i = {}, n = h(lt); !(t = n()).done; ) {
                var r = t.value;
                i[r] = Math.round(e[r]);
              }
              return { histogram: i };
            }),
            (t.constructMaxContinuousHistogramPayload = function (e) {
              for (var t, i = {}, n = h(lt); !(t = n()).done; ) {
                var r = t.value,
                  a = e[r];
                i[r] = Math.round(Math.max(a.current, a.max));
              }
              return { histogram: i };
            }),
            (t.emitVideoSessionEvent = function (e, t) {
              this.analytics.emit(te, e, t);
            }),
            e
          );
        })(),
        ut = [ne, V, re, M, _, L, R, ie, O, Z],
        ht = [M, L, R, ie],
        pt = (function () {
          function e(e, t) {
            (this.analytics = e),
              (this.context = t),
              (this.eventMap = {}),
              this.analytics.on(X, this.onTickEvent.bind(this)),
              this.analytics.on($, this.onTrackFinishedEvent.bind(this)),
              this.analytics.on(N, this.onPauseEvent.bind(this)),
              this.analytics.on(W, this.onPlaybackComplete.bind(this));
          }
          var t = e.prototype;
          return (
            (t.onTrackFinishedEvent = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.eventMap[t.id];
                void 0 !== i &&
                  (t.shouldLoop
                    ? (i.timePlayedToMs = 0)
                    : (this.eventMap[t.id] = void 0));
              }
            }),
            (t.onPlaybackComplete = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.eventMap[t.id];
                void 0 !== i &&
                  this.context &&
                  this.context.enableShortFormCompleteLogging &&
                  this.emitOnce(Z, i, e);
              }
            }),
            (t.onPauseEvent = function (e) {
              this.resetContinuousViewEventTimingData(e);
            }),
            (t.onTickEvent = function (e) {
              var t = me(e);
              if (void 0 !== t) {
                var i = this.eventMap[t.id];
                if (void 0 === i) {
                  i = { timePlayedToMs: t.currentTimeMs };
                  for (var n, r = h(ut); !(n = r()).done; )
                    i[n.value] = {
                      timePlayedMs: 0,
                      visibilityWeightedTimePlayedMs: 0,
                      fired: !1,
                    };
                  this.eventMap[t.id] = i;
                }
                e.isSeeking
                  ? ((i.timePlayedToMs = t.currentTimeMs),
                    this.resetContinuousViewEventTimingData(e))
                  : (this.updateTimingData(t, i, e),
                    this.checkViewEvents(t, i, e)),
                  this.checkPlayFromTap(i, e);
              }
            }),
            (t.updateTimingData = function (e, t, i) {
              var n = e.currentTimeMs - t.timePlayedToMs;
              t.timePlayedToMs = e.currentTimeMs;
              var r = i.percentVisible;
              r >= 1 && (t.VIEW_THRESHOLD_EVENT.timePlayedMs += n),
                r >= 1
                  ? (t.ONE_SEC_VIEW_EVENT.timePlayedMs += n)
                  : (t.ONE_SEC_VIEW_EVENT.timePlayedMs = 0),
                r >= 0.5 && Ee(i)
                  ? (t.MRC_AUDIBLE_VIEW_EVENT.timePlayedMs += n)
                  : (t.MRC_AUDIBLE_VIEW_EVENT.timePlayedMs = 0),
                r >= 0.5
                  ? (t.MRC_VIEW_EVENT.timePlayedMs += n)
                  : (t.MRC_VIEW_EVENT.timePlayedMs = 0),
                r >= 1 && !i.isMuted && (t.GROUPM_VIEW_EVENT.timePlayedMs += n),
                r >= 0.5
                  ? (t.VIDEO_QUALITY_VIEW_EVENT.timePlayedMs += n)
                  : (t.VIDEO_QUALITY_VIEW_EVENT.timePlayedMs = 0),
                (t.SIX_SEC_VIEW_EVENT.timePlayedMs += n),
                r >= 0.5 &&
                  (t.SIX_SEC_VIEW_EVENT.visibilityWeightedTimePlayedMs +=
                    r * n),
                (t.SHORT_FORM_COMPLETE_EVENT.timePlayedMs += n);
            }),
            (t.resetContinuousViewEventTimingData = function (e) {
              var t = this.eventMap[e.currentTrackId];
              if (void 0 !== t)
                for (var i, n = h(ht); !(i = n()).done; )
                  t[i.value].timePlayedMs = 0;
            }),
            (t.checkViewEvents = function (e, t, i) {
              var n;
              t.VIEW_THRESHOLD_EVENT.timePlayedMs >=
                (!(n = e).isLive && n.durationMs > 0 && !n.shouldLoop
                  ? Math.min(n.durationMs - 500, Ue)
                  : Ue) && (this.emitOnce(re, t, i), this.emitOnce(ne, t, i)),
                t.ONE_SEC_VIEW_EVENT.timePlayedMs >= 1e3 &&
                  this.emitOnce(M, t, i),
                t.GROUPM_VIEW_EVENT.timePlayedMs >=
                  (function (e) {
                    return !e.isLive && e.durationMs > 0
                      ? 0.5 * e.durationMs
                      : Number.MAX_SAFE_INTEGER;
                  })(e) && this.emitOnce(_, t, i),
                t.MRC_AUDIBLE_VIEW_EVENT.timePlayedMs >= 2e3 &&
                  this.emitOnce(L, t, i),
                t.MRC_VIEW_EVENT.timePlayedMs >= 2e3 && this.emitOnce(R, t, i),
                t.VIDEO_QUALITY_VIEW_EVENT.timePlayedMs >=
                  (function (e) {
                    return !e.isLive && e.durationMs > 0
                      ? Math.min(0.95 * e.durationMs, 1e4)
                      : 1e4;
                  })(e) && this.emitOnce(ie, t, i);
              var r = t.SIX_SEC_VIEW_EVENT;
              r.timePlayedMs >=
                (function (e) {
                  return !e.isLive && e.durationMs > 0
                    ? Math.min(0.95 * e.durationMs, 6e3)
                    : 6e3;
                })(e) &&
                r.visibilityWeightedTimePlayedMs >=
                  (function (e) {
                    return !e.isLive && e.durationMs > 0
                      ? Math.min(0.5 * e.durationMs, 3e3)
                      : 3e3;
                  })(e) &&
                this.emitOnce(O, t, i),
                this.context &&
                  this.context.enableShortFormCompleteLogging &&
                  t.SHORT_FORM_COMPLETE_EVENT.timePlayedMs >= 15e3 &&
                  this.emitOnce(Z, t, i);
            }),
            (t.checkPlayFromTap = function (e, t) {
              t.isPlaying &&
                !t.isPreview &&
                (this.emitOnce(V, e, t), this.emitOnce(ne, e, t));
            }),
            (t.emitOnce = function (e, t, i) {
              t[e].fired || (this.analytics.emit(e, i), (t[e].fired = !0));
            }),
            e
          );
        })();
      const vt = (function (e) {
        function t(t, i, n, r, a) {
          var s;
          ((s = e.call(this) || this).scribeListener = new it(
            (0, o.Z)(s),
            t,
            r
          )),
            (s.behavioralEventListener = new Pe((0, o.Z)(s), a)),
            (s.promotedLogListener = new Ye((0, o.Z)(s), i)),
            (s.tentpoleListener = new ct((0, o.Z)(s))),
            (s.viewListener = new pt((0, o.Z)(s), r)),
            (s.playbackLapseListener = new Ge((0, o.Z)(s))),
            (s.errorListener = new Ce((0, o.Z)(s))),
            (s.beaconListener = new Ie((0, o.Z)(s))),
            (s.rewindListener = new qe((0, o.Z)(s))),
            (s.heartbeatListener = new Re((0, o.Z)(s))),
            (s.loopListener = new Oe((0, o.Z)(s))),
            (s.intendToPlayListener = new Me((0, o.Z)(s))),
            (s.videoSessionListener = new dt((0, o.Z)(s))),
            (s.ctaImpressionListener = new ke((0, o.Z)(s))),
            (s.captionsListener = new Se((0, o.Z)(s)));
          var c = new Fe(n, r),
            l = new Be(c);
          return (s.lifecycleListener = new He((0, o.Z)(s), l)), s;
        }
        (0, c.Z)(t, e);
        var i = t.prototype;
        return (
          (i.onTickEvent = function (e) {
            this.emit(X, e);
          }),
          (i.onReplay = function (e) {
            var t = me(e);
            void 0 !== t && (t.shouldLoop || this.emit(j, e));
          }),
          (i.onTrackFinished = function (e) {
            this.emit($, e);
          }),
          (i.onIntendToPlay = function (e) {
            this.emit(k, e);
          }),
          (i.onPlay = function (e) {
            this.emit(D, e);
          }),
          (i.onPause = function (e) {
            this.emit(N, e);
          }),
          (i.onMute = function (e) {
            this.emit(A, e);
          }),
          (i.onUnmute = function (e) {
            this.emit(ee, e);
          }),
          (i.onFullScreen = function (e) {
            this.emit(E, e);
          }),
          (i.onShrink = function (e) {
            this.emit(q, e);
          }),
          (i.onAdSkip = function (e) {
            this.emit(v, e);
          }),
          (i.onCtaImpression = function (e) {
            this.emit(g, e);
          }),
          (i.onCtaClick = function (e) {
            this.emit(m, e);
          }),
          (i.onConfigLoaded = function (e) {
            this.emit(y, e);
          }),
          (i.onError = function (e, t) {
            this.emit(T, e, t);
          }),
          (i.onTeardown = function (e) {
            this.emit(z, e);
          }),
          (i.onManualQualityLevelChange = function (e, t) {
            this.emit(w, e, t);
          }),
          (i.onPlaybackSpeedChange = function (e, t) {
            this.emit(J, e, t);
          }),
          t
        );
      })(u());
    },
    58054: (e, t, i) => {
      i.d(t, { Y7: () => rr });
      var n = i(15671),
        r = i(43144),
        a = i(60136),
        s = i(98557),
        o = i(67294),
        c = i(1413),
        l = (i(21057), i(73964), i(70560), i(71171)),
        d = i.n(l),
        u = i(74512);
      const h = (function () {
        function e() {
          (0, n.Z)(this, e), (this.byteAccumulator = 0);
        }
        return (
          (0, r.Z)(e, [
            {
              key: "add",
              value: function (e) {
                this.byteAccumulator += e;
              },
            },
            {
              key: "getAndReset",
              value: function () {
                var e = this.byteAccumulator;
                return (this.byteAccumulator = 0), e;
              },
            },
          ]),
          e
        );
      })();
      i(48324),
        i(752),
        i(76265),
        i(78730),
        i(79307),
        i(98858),
        i(61318),
        i(33228);
      var p,
        v = (0, r.Z)(function e(t) {
          var i = this;
          (0, n.Z)(this, e),
            (this.clearLogs = function () {
              try {
                window.sessionStorage.removeItem(i.storageKey);
              } catch (e) {}
            }),
            (this.log = function (t, n) {
              if (e.debuggingEnabled) {
                var r = "".concat(t, ": ").concat(n);
                i.logItemInSessionStorage(r);
              }
            }),
            (this.logItemInSessionStorage = function (e) {
              try {
                var t = window.sessionStorage.getItem(i.storageKey),
                  n = t ? JSON.parse(t) : [];
                n.push(e),
                  window.sessionStorage.setItem(
                    i.storageKey,
                    JSON.stringify(n)
                  );
              } catch (e) {}
            }),
            (this.storageKey = e.generateStorageKey(t)),
            this.clearLogs();
        });
      (p = v),
        (v.debuggingEnabled = !1),
        (v.generateStorageKey = function (e) {
          return "".concat("TwitterVideoPlayerDebugLog", ":").concat(e);
        }),
        (v.getDebugFileLink = function (e) {
          var t = window.sessionStorage.getItem(p.generateStorageKey(e)),
            i = new window.Blob([JSON.parse(t).join("\n")], {
              type: "application/octet-stream",
            });
          return window.URL.createObjectURL(i);
        });
      const f = v;
      i(64043),
        i(22462),
        i(61514),
        i(52003),
        i(68518),
        i(12826),
        i(7409),
        i(57267);
      const y = (function () {
        function e(t) {
          (0, n.Z)(this, e);
          try {
            this.parser = new URL(t);
          } catch (e) {
            (this.parser = document.createElement("a")), (this.parser.href = t);
          }
        }
        return (
          (0, r.Z)(e, [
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
                if (this.parser.search) {
                  var i = new RegExp("".concat(e, "=[^&]*"), "g");
                  i.test(this.parser.search)
                    ? (this.parser.search = this.parser.search.replace(
                        i,
                        "".concat(e, "=").concat(t)
                      ))
                    : (this.parser.search = "?"
                        .concat(e, "=")
                        .concat(t, "&")
                        .concat(this.parser.search.slice(1)));
                } else this.parser.search = "?".concat(e, "=").concat(t);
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
      var m = {};
      const g = (function () {
          function e(t) {
            (0, n.Z)(this, e), (this.httpClient = t);
          }
          return (
            (0, r.Z)(e, [
              {
                key: "dispatch",
                value: function (e) {
                  if ("get" === e.method.toLowerCase()) {
                    var t = e.params
                        ? ((r = e.params),
                          Object.keys(r)
                            .map(function (e) {
                              var t =
                                void 0 === r[e] ? "" : encodeURIComponent(r[e]);
                              return ""
                                .concat(encodeURIComponent(e), "=")
                                .concat(t);
                            })
                            .join("&"))
                        : "",
                      i = t ? "?".concat(t) : "",
                      n = "".concat(e.host).concat(e.path).concat(i);
                    return (
                      m[n] ||
                        (m[n] = this.httpClient
                          .dispatch(e)
                          .then(function (e) {
                            return delete m[n], e;
                          })
                          .catch(function (e) {
                            throw (delete m[n], e);
                          })),
                      m[n]
                    );
                  }
                  var r;
                  return this.httpClient.dispatch(e);
                },
              },
            ]),
            e
          );
        })(),
        T = (function () {
          function e(t) {
            var i =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 200;
            (0, n.Z)(this, e), (this.httpClient = t), (this.backOffMSec = i);
          }
          return (
            (0, r.Z)(e, [
              {
                key: "dispatch",
                value: function (e) {
                  var t = this;
                  return new Promise(function (i, n) {
                    t._dispatchOnce(0, i, n, e);
                  });
                },
              },
              {
                key: "_dispatchOnce",
                value: function (e, t, i, n) {
                  var r = this;
                  this.httpClient
                    .dispatch(n)
                    .then(function (a) {
                      r._handleResponse(e, t, i, n, a);
                    })
                    .catch(function (a) {
                      r._handleReject(e, t, i, n, a);
                    });
                },
              },
              {
                key: "_handleResponse",
                value: function (e, t, i, n, r) {
                  var a = this,
                    s = !1;
                  switch (r.status) {
                    case 404:
                    case 425:
                    case 429:
                    case 500:
                    case 502:
                    case 503:
                    case 504:
                    case 508:
                      s = !0;
                  }
                  !s || e >= 3
                    ? t(r)
                    : setTimeout(function () {
                        a._dispatchOnce(e + 1, t, i, n);
                      }, this._backOffMSec(e));
                },
              },
              {
                key: "_handleReject",
                value: function (e, t, i, n, r) {
                  var a = this;
                  e >= 3
                    ? i(r)
                    : setTimeout(function () {
                        a._dispatchOnce(e + 1, t, i, n);
                      }, this._backOffMSec(e));
                },
              },
              {
                key: "_backOffMSec",
                value: function (e) {
                  var t = this.backOffMSec,
                    i = Math.pow(3, e) * t;
                  return t + Math.random() * (i - t);
                },
              },
            ]),
            e
          );
        })();
      var E = function (e, t) {
          if (e.tracks)
            return e.tracks.find(function (e) {
              return e.id === t;
            });
        },
        _ = function (e) {
          return E(e, e.currentTrackId);
        },
        b = function (e) {
          return e.tracks
            ? e.tracks.filter(function (t) {
                return t.id !== e.currentTrackId;
              })
            : [];
        },
        I = new RegExp(/^https:\/\/[\w-]+.twimg.com\/.+\.m3u8/),
        P = "variant_version",
        S = function (e, t) {
          return function (i) {
            var n = i.src;
            if (I.test(n)) {
              var r = new y(n);
              r.addSearchParam(e, t), (n = r.toString());
            }
            return (0, c.Z)((0, c.Z)({}, i), {}, { src: n });
          };
        },
        k = i(93433),
        C = i(37762),
        w =
          (i(76801),
          i(43843),
          i(97337),
          i(13429),
          i(37462),
          i(36409),
          function () {
            var e = window.navigator;
            return (
              0 === e.vendor.indexOf("Apple") && /\sSafari\//.test(e.userAgent)
            );
          }),
        L = "captions",
        R = "metadata",
        A = "subtitles",
        M = "disabled",
        O = "hidden",
        Z = "showing";
      function N(e) {
        return (
          ("captions" === e.kind && e.cues && e.cues.length > 0) ||
          "subtitles" === e.kind
        );
      }
      function D(e, t) {
        if (t && e) {
          var i = t.split("-")[0],
            n = e.split("-")[0];
          return i.toLowerCase() === n.toLowerCase();
        }
      }
      function V(e, t) {
        var i,
          n,
          r = e.length;
        if (t) {
          for (var a = 0; a < r; a++) {
            var s = e[a],
              o = s.language;
            if (N(s)) {
              if (o && o.toLowerCase() === t.toLowerCase()) return s;
              !i && D(o, t) ? (i = s) : n || o || (n = s);
            }
          }
          return i || n;
        }
      }
      function x(e, t) {
        return Object.keys(e).some(function (i) {
          return (
            (n = e[i]),
            (r = t),
            n.startTime === r.startTime &&
              n.text === r.text &&
              n.endTime === r.endTime
          );
          var n, r;
        });
      }
      function F(e, t) {
        e.mode !== t && (e.mode = t);
      }
      i(99211),
        i(28607),
        i(95194),
        i(79943),
        i(20522),
        i(82),
        i(79976),
        i(93356),
        i(99724),
        i(24224),
        i(61121),
        i(37133);
      var U = "application/x-mpegURL",
        B = "video/mp4",
        W = ["cover", "contain"],
        H = 95e4,
        G = i(97326),
        J = {},
        K = function (e) {
          return J[e] && J[e].httpClient;
        },
        j = function (e) {
          return J[e] && J[e].twitterAuthedHttpClient;
        },
        Y = function (e, t) {
          J[e] && t(J[e].hlsJsDataUsageTracker);
        },
        q = [],
        Q = function (e, t) {
          try {
            window.localStorage.setItem(e, t);
          } catch (e) {}
        },
        z = function (e, t) {
          try {
            return window.localStorage.getItem(e);
          } catch (e) {
            return t;
          }
        },
        X =
          (i(65137),
          function (e) {
            var t =
                arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
              i = t ? H : Number.MAX_SAFE_INTEGER,
              n = e.findIndex(function (e) {
                return (e.bitrate || 0) > i;
              });
            return n ? (-1 === n ? e.length - 1 : n - 1) : n;
          }),
        $ = function (e, t, i) {
          return (function (e, t) {
            var i = e.sort(function (e, t) {
                return (e.bitrate || 0) - (t.bitrate || 0);
              }),
              n = X(i, t);
            if (-1 !== n) return i[n];
          })(
            e.filter(function (e) {
              return 0 === e.type.indexOf(t);
            }),
            i
          );
        },
        ee = function e(t) {
          var i =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : 3,
            n =
              arguments.length > 2 && void 0 !== arguments[2]
                ? arguments[2]
                : 1e3,
            r = t();
          return i > 0
            ? r.catch(function (r) {
                return new Promise(function (r) {
                  setTimeout(function () {
                    r(e(t, i - 1, 2 * n));
                  }, n);
                });
              })
            : r;
        },
        te = function () {
          var e = window.MediaSource || window.WebKitMediaSource,
            t = window.SourceBuffer || window.WebKitSourceBuffer,
            i =
              e &&
              "function" == typeof e.isTypeSupported &&
              e.isTypeSupported('video/mp4; codecs="avc1.42E01E,mp4a.40.2"'),
            n =
              !t ||
              (t.prototype &&
                "function" == typeof t.prototype.appendBuffer &&
                "function" == typeof t.prototype.remove);
          return !(!i || !n);
        },
        ie = function (e) {
          var t = document.createElement("video");
          return !(!t.canPlayType || !t.canPlayType(e));
        };
      const ne = "BROADCAST_REQUEST_ERROR",
        re = "BROADCAST_ENDED_NO_REPLAY",
        ae = "BROADCAST_NOT_FOUND",
        se = "CONFIG_USER_DATA_NETWORK_ERROR",
        oe = "CONFIG_NETWORK_ERROR",
        ce = "DMCA_TAKEDOWN_ERROR",
        le = "EUROPEAN_COPYRIGHT_VIOLATION",
        de = "LIVE_STREAM_ACQUISITION_NETWORK_ERROR",
        ue = "LIVE_VIDEO_GEOBLOCK_ERROR",
        he = "LIVE_VIDEO_COPYRIGHT_VIOLATION_ERROR",
        pe = "LIVE_VIDEO_GEOLOCATION_PROMPT",
        ve = "LIVE_VIDEO_NO_COOKIES_ERROR",
        fe = "MEDIA_NOT_SUPPORTED",
        ye = "MEDIA_SRC_INVALID_ERROR",
        me = "MEDIA_FORBIDDEN",
        ge = "MEDIA_GEOBLOCK_ERROR",
        Te = "MEDIA_TEARDOWN_ERROR",
        Ee = "ORIGINAL_CONTEXT_DELETED",
        _e = "PICTURE_IN_PICTURE_ERROR",
        be = "VMAP_NETWORK_ERROR",
        Ie = "VMAP_PARSE_ERROR";
      var Pe = "web_video_caption_repositioning_enabled",
        Se = "web_video_hlsjs_worker_enabled",
        ke = "web_video_playback_rate_enabled",
        Ce = "web_video_smart_buffering_enabled",
        we = "web_video_transcribed_captions_enabled",
        Le = "web_video_safari_hlsjs_enabled",
        Re = "BANDWIDTH_ESTIMATE",
        Ae = "PAUSE_REQUESTED",
        Me = "PLAY_REQUESTED",
        Oe = "MUTE_REQUESTED",
        Ze = "UNMUTE_REQUESTED",
        Ne = "CAPTIONS_ON_REQUESTED",
        De = "CAPTIONS_OFF_REQUESTED",
        Ve = "PICTURE_IN_PICTURE_ON_REQUESTED",
        xe = "PICTURE_IN_PICTURE_OFF_REQUESTED",
        Fe = "REQUEST_PLAY",
        Ue = function (e) {
          return { type: Fe, playerId: e };
        },
        Be = "REQUEST_PAUSE",
        We = function (e) {
          return { type: Be, playerId: e };
        },
        He = "REQUEST_REPLAY",
        Ge = "VIDEO_PLAYED",
        Je = "VIDEO_PAUSED",
        Ke = "REQUEST_MUTE",
        je = function (e) {
          return { type: Ke, playerId: e };
        },
        Ye = "REQUEST_UNMUTE",
        qe = "REQUEST_PLAYBACK_RATE_CHANGE",
        Qe = "PLAYBACK_RATE_CHANGED",
        ze = "REQUEST_QUALITY_LEVEL_CHANGE",
        Xe = "QUALITY_LEVEL_CHANGED",
        $e = function (e, t) {
          return { type: Xe, level: t, playerId: e };
        },
        et = "REQUEST_VOLUME_CHANGE",
        tt = function (e, t) {
          return { type: et, volume: t, playerId: e };
        },
        it = "VIDEO_VOLUME_CHANGED",
        nt = "REQUEST_PLAYBACK_TIME_RANGE",
        rt = "CANCEL_PLAYBACK_TIME_RANGE",
        at = "REQUEST_SCRUBBING_CHANGE",
        st = "REQUEST_SEEK_TO",
        ot = function (e, t) {
          return { type: st, timeS: t, playerId: e };
        },
        ct = "VIDEO_SEEKED",
        lt = "VIDEO_SEEKING",
        dt = "HIDE_CONTROLS",
        ut = "SHOW_CONTROLS",
        ht = "REQUEST_CAPTIONS_ON",
        pt = function (e) {
          var t =
            !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return { type: ht, isUserSet: t, playerId: e };
        },
        vt = "REQUEST_CAPTIONS_OFF",
        ft = function (e) {
          var t =
            !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          return { type: vt, isUserSet: t, playerId: e };
        },
        yt = "CAPTIONS_TOGGLED",
        mt = "REQUEST_CAPTION_DEFAULT_OFFSET",
        gt = "UPDATE_VISIBILITY",
        Tt = "CALL_TO_ACTION_CLICKED",
        Et = "CALL_TO_ACTION_IMPRESSION",
        _t = "LIVE_CLICKTHROUGH_CLICKED",
        bt = "AUTOPLAY_DISABLED",
        It = "DATA_USAGE_COLLECTED",
        Pt = "REQUEST_PICTURE_IN_PICTURE_ON",
        St = "REQUEST_PICTURE_IN_PICTURE_OFF",
        kt = "PICTURE_IN_PICTURE_MODE_TOGGLED",
        Ct = function (e, t) {
          return { type: kt, playerId: e, inPiPMode: t };
        },
        wt = i(45987),
        Lt = i(49142),
        Rt =
          (i(32320),
          i(278),
          Object.freeze({
            BROADCAST: "broadcast",
            DM: "dm",
            TWEET: "tweet",
            STATIC_BROADCAST: "static_broadcast",
            AUDIO_SPACE: "audio_space",
          })),
        At = (function () {
          function e(t) {
            (0, n.Z)(this, e), (this.httpClient = t);
          }
          return (
            (0, r.Z)(e, [
              {
                key: "load",
                value: function (e) {
                  return this.httpClient
                    ? (function (e, t) {
                        if (!Mt(t)) return Promise.resolve(t);
                        var i = E(t, 0),
                          n = (function (e) {
                            var t,
                              i,
                              n = e.id,
                              r = e.mediaKey,
                              a =
                                null === (t = e.acquisitionParams) ||
                                void 0 === t
                                  ? void 0
                                  : t.clip_id,
                              s = null === (i = e.isLive) || void 0 === i || i,
                              o = {
                                broadcastId: n,
                                contentId: r,
                                contentType: "broadcast",
                                displayType: "content",
                                expandedUrl:
                                  "https://twitter.com/i/spaces/".concat(n),
                                playbackType: "application/x-mpegURL",
                                isLive: s,
                                shouldLoop: !1,
                                unavailableInPeriscope: !0,
                              };
                            return (
                              a &&
                                ((o.isLive = !1),
                                (o.expandedUrl = "https://twitter.com/i/spaces/"
                                  .concat(n, "?clipID=")
                                  .concat(a)),
                                (o.shouldLoop = !0)),
                              o
                            );
                          })(t.source);
                        return Promise.resolve(
                          (0, c.Z)(
                            (0, c.Z)({}, t),
                            {},
                            {
                              client: "web",
                              tracks: [
                                (0, c.Z)(
                                  (0, c.Z)((0, c.Z)({}, i), n),
                                  {},
                                  { id: 0 }
                                ),
                              ],
                              currentTrackId: 0,
                              source: (0, c.Z)(
                                (0, c.Z)({}, t.source),
                                {},
                                { trackId: 0 }
                              ),
                            }
                          )
                        );
                      })(this.httpClient, e)
                    : Promise.reject(Te);
                },
              },
            ]),
            e
          );
        })(),
        Mt = function (e) {
          return e.source && e.source.type === Rt.AUDIO_SPACE;
        },
        Ot =
          (i(86544),
          ["cta", "durationMs", "isLive", "viewCount", "viewerCount"]),
        Zt = "RUNNING",
        Nt = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : [],
            t =
              !(arguments.length > 1 && void 0 !== arguments[1]) ||
              arguments[1];
          return { ids: e.join(","), include_events: t };
        },
        Dt = function (e, t, i) {
          try {
            return e
              .dispatch({
                method: "GET",
                host: "https://api.twitter.com",
                path: "/1.1/broadcasts/show.json",
                params: Nt([t], i),
                withCredentials: !0,
              })
              .then(
                function (e) {
                  if (200 !== e.status)
                    return Promise.reject("".concat(ne, ":").concat(e.status));
                  var i = JSON.parse(e.body),
                    n = i.broadcasts,
                    r = i.events;
                  if (!n || !n[t] || !n[t].broadcast_id)
                    return Promise.reject(ae);
                  if (n[t].state !== Zt && !n[t].available_for_replay)
                    return Promise.reject(re);
                  var a = { broadcast: n[t] };
                  return (
                    r && r[t] && r[t].length && (a.associatedEvent = r[t][0]), a
                  );
                },
                function (e) {
                  return console.log(e), Promise.reject(ne);
                }
              );
          } catch (e) {
            return Promise.reject(e);
          }
        },
        Vt = function (e) {
          var t = e.broadcast,
            i = e.associatedEvent,
            n = void 0 === i ? {} : i,
            r = t.end_ms,
            a = t.image_url,
            s = t.ping_ms,
            o = t.start_ms,
            c = t.state,
            l = t.timedout_ms,
            d = t.total_watched,
            u = t.total_watching,
            h = n.description,
            p = n.id,
            v = n.title,
            f = n.url,
            y = c === Zt,
            m = a,
            g = parseInt(u, 10) || 0,
            T = parseInt(d, 10) || 0,
            E = {
              isLive: y,
              viewerCount: y ? g : T,
              posterImage: m,
              eventDescription: h,
              eventTitle: v,
              eventUrl: f,
              eventId: p,
            };
          if ((v && f && (E.cta = { label: v, type: "event", url: f }), !y)) {
            var _ = (r || l || s || o) - o;
            E.durationMs = _;
          }
          return E;
        },
        xt = function (e) {
          return e.source && e.source.type === Rt.BROADCAST;
        },
        Ft = (function () {
          function e(t, i, r, a, s) {
            (0, n.Z)(this, e),
              (this.dispatch = t),
              (this.httpClient = i),
              (this.playerId = r),
              (this.broadcastId = a),
              (this.includeBroadcastEventAssociation = s),
              (this.updaterTimeout = null);
          }
          return (
            (0, r.Z)(e, [
              {
                key: "queueUpdate",
                value: function (e) {
                  var t,
                    i,
                    n = this,
                    r = e ? 15 : 30,
                    a = new Promise(function (e, n) {
                      (t = e), (i = n);
                    });
                  return (
                    (this.updaterTimeout = setTimeout(function () {
                      var e, r, a;
                      ((e = n.httpClient),
                      (r = n.broadcastId),
                      (a = n.includeBroadcastEventAssociation),
                      Dt(e, r, a).then(
                        function (e) {
                          return Vt(e);
                        },
                        function (e) {
                          throw new Error(e);
                        }
                      )).then(
                        function (e) {
                          null != n.updaterTimeout &&
                            (n.queueUpdate(e.isLive),
                            n.dispatch(hi(n.playerId, e))),
                            t();
                        },
                        function (e) {
                          console.log(e), i(e);
                        }
                      );
                    }, 1e3 * r)),
                    a
                  );
                },
              },
              {
                key: "cancelUpdate",
                value: function () {
                  clearTimeout(this.updaterTimeout),
                    (this.updaterTimeout = null);
                },
              },
            ]),
            e
          );
        })(),
        Ut = (function () {
          function e(t, i) {
            (0, n.Z)(this, e),
              (this.httpClient = t),
              (this.includeBroadcastEventAssociation = i);
          }
          return (
            (0, r.Z)(e, [
              {
                key: "load",
                value: function (e) {
                  return this.httpClient
                    ? (function (e, t, i) {
                        if (!xt(t)) return Promise.resolve(t);
                        var n = t.source.id;
                        return Dt(e, n, i).then(
                          function (e) {
                            var i,
                              n,
                              r,
                              a,
                              s,
                              o,
                              l,
                              d,
                              u,
                              h,
                              p = E(t, 0),
                              v =
                                ((n = (i = e.broadcast).broadcast_id),
                                (r = i.media_key),
                                (a = i.profile_image_url),
                                (s = i.replay_edited_start_time),
                                (o = i.requires_fine_grain_geoblocking),
                                (l = i.twitter_user_id),
                                (d = i.unavailable_in_periscope),
                                (u = i.user_display_name),
                                (h = i.user_id),
                                {
                                  broadcastId: n,
                                  contentId: r,
                                  contentType: "broadcast",
                                  displayType: "content",
                                  expandedUrl: "https://www.pscp.tv/w/".concat(
                                    n
                                  ),
                                  isEventGeoblocked: o,
                                  playbackType: "application/x-mpegURL",
                                  publisherDisplayName: u,
                                  publisherId: l,
                                  periscopePublisherId: h,
                                  publisherProfileImageUrl: a,
                                  replayEditedStartTime: s,
                                  shouldLoop: !1,
                                  unavailableInPeriscope: d,
                                }),
                              f = Vt(e),
                              y = f.cta,
                              m = f.durationMs,
                              g = f.isLive,
                              T = f.viewCount,
                              _ = f.viewerCount,
                              b = (0, wt.Z)(f, Ot);
                            return (
                              t.posterImage && delete b.posterImage,
                              (0, c.Z)(
                                (0, c.Z)((0, c.Z)({}, t), b),
                                {},
                                {
                                  client: "web",
                                  tracks: [
                                    (0, c.Z)(
                                      (0, c.Z)((0, c.Z)({}, p), v),
                                      {},
                                      {
                                        cta: y,
                                        durationMs: m,
                                        id: 0,
                                        isLive: g,
                                        viewerCount: _,
                                        viewCount: T,
                                      }
                                    ),
                                  ],
                                  currentTrackId: 0,
                                  source: (0, c.Z)(
                                    (0, c.Z)({}, t.source),
                                    {},
                                    { trackId: 0 }
                                  ),
                                }
                              )
                            );
                          },
                          function (e) {
                            throw new Error(e);
                          }
                        );
                      })(
                        this.httpClient,
                        e,
                        this.includeBroadcastEventAssociation
                      )
                    : Promise.reject(Te);
                },
              },
            ]),
            e
          );
        })(),
        Bt = i(29439),
        Wt = /^[0-9]{1,6}(\.[0-9]+)?$/,
        Ht = /^([0-9]{0,3}[hH])?([0-9]{0,2}[mM])?([0-9]{0,6}[sS])?$/;
      function Gt(e, t) {
        var i = e.getState();
        if (i && i.players && i.players[t]) return i.players[t];
      }
      var Jt = function (e) {
          if (e && "unavailable" === e.status)
            switch (e.reason) {
              case "geoblocked":
                return ge;
              case "deleted":
                return Ee;
              case "dmcaed":
                return ce;
              case "copyrightviolation":
                return le;
            }
          return null;
        },
        Kt = ["videoConfig"],
        jt = ["track", "translations"],
        Yt = "/1.1/videos/",
        qt = "TwitterVideoPlayerUserConfig",
        Qt = { features: { fatalErrorRetryMax: 3 }, translations: {} };
      const zt = (function () {
        function e(t, i) {
          (0, n.Z)(this, e), (this.httpClient = t), (this.logger = i);
        }
        return (
          (0, r.Z)(e, [
            {
              key: "load",
              value: function (e, t) {
                var i = this;
                if (!this.httpClient) return Promise.reject(Te);
                var n = e.videoConfig,
                  r = (0, wt.Z)(e, Kt);
                return (
                  n &&
                  (n.vmapUrl ||
                    (e.videoConfig.variants &&
                      e.videoConfig.variants.length > 0))
                    ? this.loadStaticConfigState(n, e.source)
                    : this.loadDynamicConfigState(e.source, n, t)
                ).then(function (e) {
                  return i.convertConfigStateToPlayerState(e, r, t);
                });
              },
            },
            {
              key: "loadStaticConfigState",
              value: function (e, t) {
                var i = this,
                  n = (function () {
                    try {
                      return JSON.parse(window.sessionStorage.getItem(qt));
                    } catch (e) {}
                  })(),
                  r = {
                    eventId: e.eventId,
                    posterImage: e.poster,
                    track: {
                      contentId: e.contentId,
                      contentType: e.contentType,
                      cta: e.cta,
                      durationMs: e.durationMs,
                      expandedUrl: e.expandedUrl,
                      mediaAvailability: e.mediaAvailability,
                      publisherId: e.publisherId,
                      shouldLoop: e.loop,
                      variants: e.variants,
                      viewCount: e.viewCount,
                      vmapUrl: e.vmapUrl,
                    },
                  };
                if (
                  !e.shouldLoadTranslations ||
                  !this._shouldLoadStaticConfig(t)
                )
                  return Promise.resolve((0, c.Z)((0, c.Z)({}, Qt), r));
                var a = this.httpClient
                  .dispatch({
                    method: "GET",
                    path: "/1.1/videos/static/config.json",
                    host: "https://api.twitter.com",
                  })
                  .then(
                    function (e) {
                      if (200 !== e.status)
                        throw new Error("".concat(se, ":").concat(e.status));
                      var t = JSON.parse(e.body);
                      return (
                        (function (e) {
                          try {
                            window.sessionStorage.setItem(
                              qt,
                              JSON.stringify(e)
                            );
                          } catch (e) {}
                        })(t),
                        t
                      );
                    },
                    function () {
                      throw new Error(se);
                    }
                  )
                  .catch(function (e) {
                    return (
                      i.logger.log(
                        "ConfigurationLoader",
                        "failed to load static configuration: ".concat(e)
                      ),
                      (0, c.Z)({}, Qt)
                    );
                  });
                return (n ? Promise.resolve(n) : a).then(function (e) {
                  var t = e.features,
                    i = e.translations;
                  return (0,
                  c.Z)((0, c.Z)({}, r), {}, { features: t, translations: i });
                });
              },
            },
            {
              key: "loadDynamicConfigState",
              value: function (e, t, i) {
                if (
                  (e.type === Rt.BROADCAST && t && !t.shouldLoadTranslations) ||
                  e.type === Rt.AUDIO_SPACE
                )
                  return Promise.resolve((0, c.Z)({}, Qt));
                try {
                  return this.httpClient
                    .dispatch({
                      method: "GET",
                      path: this.getApiEndpointForPlayerSource(e),
                      host: "https://api.twitter.com",
                      params: { bitrate_cap: i.shouldCapBitrate ? H : void 0 },
                    })
                    .then(
                      function (e) {
                        if (200 !== e.status)
                          throw new Error("".concat(oe, ":").concat(e.status));
                        var i = JSON.parse(e.body);
                        return t && t.poster && (i.posterImage = t.poster), i;
                      },
                      function () {
                        throw new Error(oe);
                      }
                    );
                } catch (e) {
                  return Promise.reject(e);
                }
              },
            },
            {
              key: "convertConfigStateToPlayerState",
              value: function (e, t, i) {
                var n,
                  r,
                  a = e.track,
                  s = (e.translations, (0, wt.Z)(e, jt)),
                  o = i.reloadTimecode,
                  l = (function (e) {
                    if (Wt.test(e)) return +e;
                    var t = Ht.exec(e);
                    if (t && t[0]) {
                      var i = (0, Bt.Z)(t, 4),
                        n = i[1],
                        r = i[2],
                        a = i[3],
                        s = 0;
                      return (
                        n && (s += 3600 * +n.slice(0, -1)),
                        r && (s += 60 * +r.slice(0, -1)),
                        a && (s += +a.slice(0, -1)),
                        s
                      );
                    }
                  })(i.requestedTimecode),
                  d = l > 0 || 0 === l ? l : -1;
                a &&
                  ((r = a.mediaAvailability),
                  i.maxLoopCount
                    ? ((a.maxLoopCount = i.maxLoopCount), (a.loopCounter = 0))
                    : i.maxLoopingThresholdSec >= 0 &&
                      ((a.maxLoopingThresholdSec = i.maxLoopingThresholdSec),
                      (a.loopCounter = 0)),
                  a.variants && a.variants.length > 0
                    ? (n = a.variants)
                    : a.playbackUrl &&
                      a.playbackType &&
                      (n = [{ src: a.playbackUrl, type: a.playbackType }]));
                var u,
                  h = Jt(r);
                if (h)
                  switch (h) {
                    case Ee:
                    case ce:
                      throw new Error(h);
                    case le:
                      throw (
                        (((u = new Error(h)).copyrightHolder =
                          r.unavailability_info.copyright_holder_name),
                        u)
                      );
                  }
                return (0, c.Z)(
                  (0, c.Z)((0, c.Z)({}, t), s),
                  {},
                  {
                    tracks: [
                      (0, c.Z)(
                        (0, c.Z)({}, a),
                        {},
                        {
                          id: 0,
                          displayType: "content",
                          requestedTimecode: d,
                          reloadTimecode: o,
                          rotation: 0,
                          variants: n,
                          currentVariantIndex: 0,
                        }
                      ),
                    ],
                    currentTrackId: 0,
                    source: (0, c.Z)(
                      (0, c.Z)({}, t.source),
                      {},
                      { trackId: 0 }
                    ),
                    mediaAvailability: r,
                  }
                );
              },
            },
            {
              key: "getApiEndpointForPlayerSource",
              value: function (e) {
                switch (e.type) {
                  case Rt.TWEET:
                    var t = e.index > 0 ? "/".concat(e.index) : "";
                    return ""
                      .concat(Yt, "tweet/config/")
                      .concat(e.id)
                      .concat(t, ".json");
                  case Rt.AUDIO_SPACE:
                  case Rt.BROADCAST:
                    return ""
                      .concat(Yt, "broadcast/config/")
                      .concat(e.id, ".json");
                  case Rt.DM:
                    return "".concat(Yt, "dm/config/").concat(e.id, ".json");
                  default:
                    throw new Error(
                      "".concat("UNSUPPORTED_TYPE", ":").concat(e.type)
                    );
                }
              },
            },
            {
              key: "_shouldLoadStaticConfig",
              value: function (e) {
                return e.type !== Rt.STATIC_BROADCAST;
              },
            },
          ]),
          e
        );
      })();
      var Xt = ["cookieSetUrl"],
        $t = "error",
        ei = "playback";
      const ti = (function () {
        function e(t, i, r, a, s) {
          (0, n.Z)(this, e),
            (this.dispatch = t),
            (this.httpClient = i),
            (this.twitterAuthedHttpClient = r),
            (this.playerId = a),
            (this.showGeolocationPrompt = s);
        }
        return (
          (0, r.Z)(e, [
            {
              key: "load",
              value: function (e) {
                if (!this.httpClient || !this.twitterAuthedHttpClient)
                  return Promise.reject(Te);
                var t = e.tracks[0];
                return "live" !== t.contentType && "broadcast" !== t.contentType
                  ? Promise.resolve(e)
                  : t.contentId
                  ? this.getUserPermission(t)
                      .then(this.getUserGeolocation.bind(this))
                      .then(this.parseGeolocationData.bind(this))
                      .then(this.acquireLiveStream.bind(this, e))
                      .then(this.parseStreamAcquisitionResponse.bind(this))
                      .then(this.setCookies.bind(this))
                      .then(this.checkCookies.bind(this))
                      .catch(this.handleRejectedPromises.bind(this))
                      .then(function (i) {
                        var n = i.broadcastShareUrl,
                          r = i.chatToken,
                          a = i.isLiveTimecode,
                          s = i.lifecycleToken,
                          o = i.playbackUrl,
                          l = i.restrictions;
                        if (void 0 !== l) {
                          if (
                            void 0 !==
                            l.find(function (e) {
                              return "geoblocked" === e.restriction;
                            })
                          )
                            throw new Error(ue);
                          var d = l.find(function (e) {
                            return "copyright-violation" === e.restriction;
                          });
                          if (void 0 !== d) {
                            var u = d.copyright_violation_type,
                              h = new Error(
                                void 0 !== u && "TYPE_1" === u ? le : he
                              );
                            throw (
                              ((h.copyrightHolder =
                                d.copyright_violation_copyright_holder_name),
                              h)
                            );
                          }
                        }
                        return (0,
                        c.Z)((0, c.Z)({}, e), {}, { tracks: [(0, c.Z)((0, c.Z)({}, t), {}, { isLive: "live" === t.contentType || t.isLive, isLiveTimecode: a, variants: [{ src: o, type: "application/x-mpegURL" }], lifecycleToken: s, chatToken: r, broadcastShareUrl: n })] });
                      })
                  : Promise.reject(
                      Error("LIVE_STREAM_ACQUISITION_MISSING_CONTENT_ID")
                    );
              },
            },
            {
              key: "getUserPermission",
              value: function (e) {
                return e.isEventGeoblocked
                  ? this.showGeolocationPrompt
                    ? Promise.resolve({ shouldGetGeolocation: !0 })
                    : "permissions" in navigator
                    ? navigator.permissions
                        .query({ name: "geolocation" })
                        .then(function (e) {
                          var t = "granted" === e.state;
                          return Promise.resolve({ shouldGetGeolocation: t });
                        })
                    : Promise.resolve({ shouldGetGeolocation: !1 })
                  : Promise.resolve({ shouldGetGeolocation: !1 });
              },
            },
            {
              key: "getUserGeolocation",
              value: function (e) {
                return e.shouldGetGeolocation && "geolocation" in navigator
                  ? (this.dispatch(Ci(this.playerId)),
                    new Promise(function (e) {
                      navigator.geolocation.getCurrentPosition(
                        function (t) {
                          return e(t);
                        },
                        function () {
                          return e();
                        }
                      );
                    }))
                  : Promise.resolve();
              },
            },
            {
              key: "parseGeolocationData",
              value: function (e) {
                return Promise.resolve({
                  latitude: e && e.coords.latitude,
                  longitude: e && e.coords.longitude,
                });
              },
            },
            {
              key: "acquireLiveStream",
              value: function (e, t) {
                var i = this,
                  n = this.getLiveStreamAcquisitionDetails(e, t),
                  r = n.isLiveTimecode,
                  a = n.params,
                  s = n.path;
                return this.twitterAuthedHttpClient
                  .dispatch({
                    host: "https://api.twitter.com",
                    method: "GET",
                    params: a,
                    path: s,
                  })
                  .then(
                    function (e) {
                      return e.status < 200 || e.status >= 400
                        ? Promise.reject({ type: $t, reason: de })
                        : (i.dispatch(Si(i.playerId)),
                          Promise.resolve({ body: e.body, isLiveTimecode: r }));
                    },
                    function () {
                      return Promise.reject({ type: $t, reason: de });
                    }
                  );
              },
            },
            {
              key: "getLiveStreamAcquisitionDetails",
              value: function (e, t) {
                var i = t.latitude,
                  n = t.longitude,
                  r = e.client,
                  a = e.source,
                  s = (a && a.trackId) || 0,
                  o = e.tracks[s],
                  l = new y(window.location.href).getHostname(),
                  d = (0, c.Z)(
                    {
                      client: r,
                      use_syndication_guest_id: "tfw" === r,
                      lat: i,
                      lng: n,
                      cookie_set_host: l,
                    },
                    (null == a ? void 0 : a.acquisitionParams) || {}
                  ),
                  u =
                    e.features &&
                    e.features.isLiveTimecodeEnabled &&
                    (o.requestedTimecode > 0 || 0 === o.requestedTimecode);
                return (
                  u && (d.latest_replay_playlist = !0),
                  {
                    params: d,
                    isLiveTimecode: u,
                    path: ""
                      .concat("/1.1/live_video_stream/status/")
                      .concat(o.contentId),
                  }
                );
              },
            },
            {
              key: "parseStreamAcquisitionResponse",
              value: function (e) {
                var t = JSON.parse(e.body);
                return t && t.source && t.source.noRedirectPlaybackUrl
                  ? Promise.resolve({
                      cookieSetUrl: t.source.cookieSetUrl,
                      isLiveTimecode: e.isLiveTimecode,
                      playbackUrl: t.source.noRedirectPlaybackUrl,
                      lifecycleToken: t.lifecycleToken,
                      chatToken: t.chatToken,
                      broadcastShareUrl: t.shareUrl,
                      restrictions: t.restrictions,
                    })
                  : Promise.reject({ type: $t, reason: "LIVE_PARSE_ERROR" });
              },
            },
            {
              key: "setCookies",
              value: function (e) {
                var t = e.cookieSetUrl,
                  i = (0, wt.Z)(e, Xt);
                return t
                  ? this.httpClient
                      .dispatch({
                        method: "GET",
                        path: t,
                        host: "",
                        withCredentials: !0,
                      })
                      .then(
                        function () {
                          return Promise.resolve(e);
                        },
                        function () {
                          return Promise.reject({ type: ei, payload: i });
                        }
                      )
                  : Promise.reject({ type: ei, payload: i });
              },
            },
            {
              key: "checkCookies",
              value: function (e) {
                var t = new y(e.cookieSetUrl);
                return window.location.host === t.getHostname()
                  ? Promise.resolve(e)
                  : this.httpClient
                      .dispatch({
                        method: "GET",
                        path: "https://t.lv.twimg.com/live_video_stream/cookie_check",
                        host: "",
                        withCredentials: !0,
                      })
                      .then(
                        function (t) {
                          return 400 !== t.status
                            ? Promise.resolve(e)
                            : Promise.reject({ type: $t, reason: ve });
                        },
                        function () {
                          return Promise.reject({ type: $t, reason: ve });
                        }
                      );
              },
            },
            {
              key: "handleRejectedPromises",
              value: function (e) {
                if (e.type === ei) return Promise.resolve(e.payload);
                var t = e.reason ? new Error(e.reason) : e;
                return Promise.reject(t);
              },
            },
          ]),
          e
        );
      })();
      i(28436);
      const ii = (function () {
        function e(t) {
          (0, n.Z)(this, e), (this.httpClient = t);
        }
        return (
          (0, r.Z)(e, [
            {
              key: "load",
              value: function (e) {
                var t = this;
                if (!this.httpClient) return Promise.reject(Te);
                var i = e.tracks[0];
                return "vmap" !== i.contentType
                  ? Promise.resolve(e)
                  : this.httpClient
                      .dispatch({
                        method: "GET",
                        path: i.vmapUrl,
                        host: "",
                        withCredentials: !1,
                      })
                      .then(
                        function (n) {
                          if (n.status < 200 || n.status >= 400)
                            throw new Error(be);
                          var r = t.parseVmap(n.body);
                          return (0, c.Z)(
                            (0, c.Z)({}, e),
                            {},
                            { tracks: [(0, c.Z)((0, c.Z)({}, i), r)] }
                          );
                        },
                        function () {
                          throw new Error(be);
                        }
                      );
              },
            },
            {
              key: "parseVmap",
              value: function (e) {
                var t = new window.DOMParser()
                  .parseFromString(e, "application/xml")
                  .getElementsByTagNameNS(
                    "http://twitter.com/schema/videoVMapV2.xsd",
                    "content"
                  )[0];
                if (void 0 === t) throw new Error(Ie);
                var i = t.getElementsByTagName("MediaFile")[0];
                if (void 0 === i) throw new Error(Ie);
                var n = i.textContent
                    .trim()
                    .replace(
                      /^http:\/\/amp\.twimg\.com\//,
                      "https://amp.twimg.com/"
                    ),
                  r =
                    i.getAttribute("type") ||
                    (function (e) {
                      var t = new y(e).getPath();
                      return ".m3u8" === t.slice(t.lastIndexOf("."))
                        ? "application/x-mpegURL"
                        : "video/mp4";
                    })(n);
                return {
                  publisherId: t.getAttribute("ownerId"),
                  contentId: t.getAttribute("contentId"),
                  variants: [{ src: n, type: r }],
                  cta: this.getCta(t),
                };
              },
            },
            {
              key: "getCta",
              value: function (e) {
                var t = e.getElementsByTagNameNS(
                    "http://twitter.com/schema/videoVMapV2.xsd",
                    "cta_open_url"
                  )[0],
                  i = e.getElementsByTagNameNS(
                    "http://twitter.com/schema/videoVMapV2.xsd",
                    "cta_watch_now"
                  )[0];
                return void 0 !== t
                  ? { type: "url", url: t.getAttribute("url") }
                  : void 0 !== i
                  ? { type: "watch", url: i.getAttribute("url") }
                  : void 0;
              },
            },
          ]),
          e
        );
      })();
      var ni = function (e, t, i, n, r, a, s) {
        return [
          new zt(i, s),
          new At(i),
          new Ut(i, a),
          new ii(t),
          new ti(e, t, i, n, r),
        ];
      };
      const ri = function (e, t, i, n) {
        var r = Promise.resolve({ source: e, videoConfig: t });
        return i.reduce(function (e, t) {
          return e.then(function (e) {
            return t.load(e, n);
          });
        }, r);
      };
      var ai,
        si = ["cta", "isLive", "viewCount", "viewerCount"],
        oi = "CONFIGURE_PLAYER",
        ci = function (e, t, i, n, r, a, s, o, c, l) {
          return {
            type: oi,
            source: t,
            session: i,
            analytics: n,
            playerId: e,
            adProvider: r,
            videoConfig: a,
            promotedContext: s,
            initiallyMutedCaptions: o,
            intentToPlayTime: c,
            precache: l,
          };
        },
        li = "RELOADING_PLAYER",
        di = function (e, t, i) {
          return { type: li, playerId: e, source: t, session: i };
        },
        ui = "BROADCAST_UPDATED",
        hi = function (e, t) {
          return { type: ui, updatedState: t, playerId: e };
        },
        pi = "CONFIGURATION_LOADED",
        vi = function (e, t) {
          return { type: pi, playerState: t, playerId: e };
        },
        fi = "FEATURES_LOADED",
        yi = function (e, t) {
          return { type: fi, features: t, playerId: e };
        },
        mi = function (e, t, i, n, r, a) {
          var s =
              arguments.length > 6 && void 0 !== arguments[6]
                ? arguments[6]
                : {},
            o = arguments.length > 7 ? arguments[7] : void 0;
          return function (c) {
            return (
              c(di(e, t, n)),
              ri(
                t,
                i,
                ni(
                  c,
                  K(e),
                  j(e),
                  e,
                  s.showGeolocationPrompt,
                  s.includeBroadcastEventAssociation,
                  o
                ),
                s
              )
                .then(function (t) {
                  c(vi(e, t)), r();
                })
                .catch(function (t) {
                  c(Ii(e, t)), a();
                })
            );
          };
        },
        gi = "PLAYBACK_ERROR",
        Ti = function (e, t) {
          return { type: gi, playerId: e, thrownError: t, isFatal: !0 };
        },
        Ei = "PLAYBACK_RATE_ERROR",
        _i = "QUALITY_LEVEL_SWITCH_ERROR",
        bi = "CONFIGURATION_LOAD_ERROR",
        Ii = function (e, t) {
          return { type: bi, playerId: e, thrownError: t, isFatal: !0 };
        },
        Pi = "ERROR_RESOLVED",
        Si = function (e) {
          return { type: Pi, playerId: e };
        },
        ki = "GEOLOCATION_PROMPT",
        Ci = function (e) {
          return { type: ki, playerId: e };
        },
        wi = function (e) {
          switch (e.message) {
            case re:
            case ae:
            case ce:
            case le:
            case Ee:
            case ue:
            case he:
            case pe:
            case ge:
            case fe:
            case me:
              return !1;
            default:
              return !0;
          }
        },
        Li = function (e) {
          return !!wi(e) && e.message !== ve;
        },
        Ri = function (e, t) {
          var i,
            n = t.currentTrackId,
            r = t.errorInfo,
            a = t.tracks,
            s = r.count + 1,
            o = wi(e),
            c = Li(e) && s <= r.retryMax,
            l =
              "ad" ===
              (null == a || null === (i = a[n]) || void 0 === i
                ? void 0
                : i.displayType)
                ? !c || !o
                : t.errorInfo.adFailed;
          return {
            backoffMs: c ? 1e3 * t.errorInfo.count : Ai.backoffMs,
            count: s,
            canRetry: o,
            autoRetry: c,
            adFailed: l,
          };
        },
        Ai = {
          error: void 0,
          errorInfo: {
            adFailed: !1,
            autoRetry: !1,
            backoffMs: void 0,
            canRetry: !1,
            count: 0,
            retryMax: 0,
          },
          errorData: void 0,
        },
        Mi = i(4942),
        Oi = "GET_FEATURE_VALUE",
        Zi = function (e, t) {
          return { feature: t, playerId: e, type: Oi };
        },
        Ni = i(84506),
        Di = "TICK",
        Vi = "TRACK_FINISHED",
        xi = "NEXT_TRACK",
        Fi = "PLAYER_READY",
        Ui = "ROTATION_UPDATED",
        Bi = function (e, t) {
          return { type: Ui, playerId: e, rotation: t };
        },
        Wi = "HLSJS_READY",
        Hi = new Date("Jan 01 1900 GMT").getTime(),
        Gi = new Date("Jan 01 1970 GMT").getTime() - Hi,
        Ji = "ID3_METADATA",
        Ki = "ID3_TAG_DATA",
        ji = "AVAILABLE_RESOLUTIONS",
        Yi = "BUFFER_START",
        qi = "BUFFER_END",
        Qi = "BITRATE_SWITCHED",
        zi = "ACTIVE_TEXT_CUES_UPDATE",
        Xi = function (e) {
          var t = e.tracks;
          return {
            currentTrack: t.find(function (t) {
              return t.id === e.currentTrackId;
            }),
            otherTracks: t.filter(function (t) {
              return t.id !== e.currentTrackId;
            }),
          };
        },
        $i = function (e, t) {
          var i = Xi(e),
            n = i.currentTrack,
            r = i.otherTracks;
          return (
            r.splice(e.currentTrackId, 0, t(n)),
            (0, c.Z)((0, c.Z)({}, e), {}, { tracks: r })
          );
        },
        en = function (e, t) {
          return $i(e, function (e) {
            return (0, c.Z)((0, c.Z)({}, e), t);
          });
        },
        tn = function (e, t) {
          var i,
            n = Xi(e).currentTrack,
            r = !1 !== n.shouldAutoAdvance || t,
            a =
              "ad" === n.displayType &&
              (null === (i = e.errorInfo) || void 0 === i
                ? void 0
                : i.adFailed);
          if (e.nextTrackIds.length > 0 && r) {
            var s = (0, Ni.Z)(e.nextTrackIds),
              o = s[0],
              l = s.slice(1),
              d = e.tracks,
              u = d.find(function (e) {
                return e.id === o;
              }),
              h = d.filter(function (e) {
                return e.id !== o;
              });
            return (0, c.Z)(
              (0, c.Z)({}, e),
              {},
              {
                currentTrackId: o,
                nextTrackIds: l,
                error: a ? void 0 : e.error,
                controls: (0, c.Z)(
                  (0, c.Z)({}, e.controls),
                  {},
                  {
                    playState: a && !e.isPlaying ? void 0 : Me,
                    captionsState: e.areCaptionsShown ? Ne : De,
                  }
                ),
                intentToPlayTime: void 0,
                tracks: [].concat((0, k.Z)(h), [
                  (0, c.Z)((0, c.Z)({}, u), {}, { playerReady: !1 }),
                ]),
              }
            );
          }
          return (0, c.Z)(
            (0, c.Z)({}, e),
            {},
            {
              intentToPlayTime: void 0,
              isPlaying: !!n.shouldLoop,
              tracksFinished: !n.shouldLoop && 0 === e.nextTrackIds.length,
            }
          );
        },
        nn = "IDLE",
        rn = "BUFFERING_REQUESTED",
        an = "PREBUFFERING_COMPLETED",
        sn = "BUFFERING_COMPLETED",
        on = "SET_BUFFERING_STATUS",
        cn = function (e, t, i) {
          return {
            type: on,
            playerId: e,
            bufferingStatus: t,
            maximumBufferLength: i,
          };
        },
        ln = "SET_TARGET_DURATION",
        dn = "UPDATE_BUFFER_LENGTH",
        un = function (e, t) {
          return { type: dn, maximumBufferLength: t, playerId: e };
        },
        hn = (function () {
          function e(t, i, r, a, s) {
            var o = this,
              c =
                arguments.length > 5 && void 0 !== arguments[5]
                  ? arguments[5]
                  : {};
            (0, n.Z)(this, e),
              (this.onLoadStart = function () {
                o.playerRenderPromise || o.dispatchPlayerReady();
              }),
              (this.domElement = t),
              (this.playerId = i),
              (this.hydraExperienceId = c.hydraExperienceId),
              (this.store = r),
              (this.reload = a),
              (this.showControls = c.showControls),
              (this.objectFitVideo = c.objectFitVideo),
              (this.playerHandlesRotations = c.playerHandlesRotations),
              (this.language = c.language),
              (this.precache = c.precache),
              (this.videoEl = c.videoEl),
              (this.accessibilityLabel = c.accessibilityLabel),
              (this.id3Disabled = !1),
              (this.activeCues = {}),
              (this.shouldRetryAutoplayMuted = c.shouldRetryAutoplayMuted),
              (this.enablePiP = c.enablePiP || !1),
              (this.enableVideoPlayerCaptionRendering =
                c.enableVideoPlayerCaptionRendering || !1),
              (this.shouldCapBitrate = c.shouldCapBitrate),
              (this.captionDefaultOffset = { bottom: 0 }),
              w() ||
                ((this.smartBufferingExperimentEnabled = this.store.dispatch(
                  Zi(this.playerId, Ce)
                )),
                (this.hlsJsSegmentsToPrebuffer = this.precache ? 3 : 0)),
              (this.isHlsWorkerEnabled = r.dispatch(Zi(i, Se)) || !1),
              (this.repositionedCaptionsEnabled =
                this.enableVideoPlayerCaptionRendering &&
                r.dispatch(Zi(i, Pe))),
              r.dispatch(Zi(i, ke)),
              (this.isTranscribedCaptionsEnabled = r.dispatch(Zi(i, we))),
              w()
                ? (this.enableSafariMse = r.dispatch(Zi(i, Le)))
                : (this.enableSafariMse = !1),
              (this.liveAdDomainRegex = /t.lv.twimg.com$|ton.twitter.com$/),
              (this.logger = s),
              (this.onTimeUpdate = this.onTimeUpdate.bind(this)),
              (this.onCanPlay = this.onCanPlay.bind(this)),
              (this.onPlay = this.onPlay.bind(this)),
              (this.onPlaying = this.onPlaying.bind(this)),
              (this.onPause = this.onPause.bind(this)),
              (this.onVolumeChange = this.onVolumeChange.bind(this)),
              (this.onPlaybackRateChange =
                this.onPlaybackRateChange.bind(this)),
              (this.onSeeked = this.onSeeked.bind(this)),
              (this.onSeeking = this.onSeeking.bind(this)),
              (this.onEnded = this.onEnded.bind(this)),
              (this.onError = this.onError.bind(this)),
              (this.onHlsJsError = this.onHlsJsError.bind(this)),
              (this.onId3CueWithInfo = this.onId3CueWithInfo.bind(this)),
              (this.onId3CueWithData = this.onId3CueWithData.bind(this)),
              (this.onFragmentLoading = this.onFragmentLoading.bind(this)),
              (this.onFragmentParsingInitSegment =
                this.onFragmentParsingInitSegment.bind(this)),
              (this.onLevelSwitching = this.onLevelSwitching.bind(this)),
              (this.onLevelLoaded = this.onLevelLoaded.bind(this)),
              (this.onBufferAppended = this.onBufferAppended.bind(this)),
              (this.onBufferEOS = this.onBufferEOS.bind(this)),
              (this.onBufferStart = this.onBufferStart.bind(this)),
              (this.onManifestParsed = this.onManifestParsed.bind(this)),
              (this.onEnterPictureInPicture =
                this.onEnterPictureInPicture.bind(this)),
              (this.onExitPictureInPicture =
                this.onExitPictureInPicture.bind(this)),
              (this.render = this.render.bind(this)),
              (this.dispatchPlayerReady = this.dispatchPlayerReady.bind(this)),
              (this.hlsJsPlay = this.hlsJsPlay.bind(this)),
              (this.shouldUseBitratePersistence =
                this.shouldUseBitratePersistence.bind(this)),
              (this.handleCueChange = this.handleCueChange.bind(this)),
              (this.unsubscribeFromStore = this.store.subscribe(this.render)),
              (this.playPromise = Promise.resolve()),
              this.renderVideoTag(),
              this.render();
          }
          return (
            (0, r.Z)(e, [
              {
                key: "teardownPlayer",
                value: function () {
                  var e =
                      arguments.length > 0 && void 0 !== arguments[0]
                        ? arguments[0]
                        : { forceTeardown: !1, renderNewPlayer: !0 },
                    t = e.forceTeardown,
                    i = void 0 !== t && t,
                    n = e.renderNewPlayer,
                    r = void 0 === n || n;
                  if (i || document.pictureInPictureElement !== this.videoTag) {
                    this.trackDataUsage();
                    var a = this.hlsJs;
                    if (a) {
                      this.smartBufferingExperimentEnabled &&
                        (this.hlsJs.off(
                          ai.Events.BUFFER_APPENDED,
                          this.onBufferAppended
                        ),
                        this.hlsJs.off(ai.Events.BUFFER_EOS, this.onBufferEOS)),
                        this.hlsJs.off(ai.Events.ERROR, this.onHlsJsError),
                        this.hlsJs.off(
                          ai.Events.FRAG_LOADING,
                          this.onFragmentLoading
                        ),
                        this.hlsJs.off(
                          ai.Events.FRAG_PARSING_INIT_SEGMENT,
                          this.onFragmentParsingInitSegment
                        ),
                        this.hlsJs.off(
                          ai.Events.LEVEL_SWITCHING,
                          this.onLevelSwitching
                        ),
                        this.hlsJs.off(
                          ai.Events.LEVEL_LOADED,
                          this.onLevelLoaded
                        ),
                        this.hlsJs.off(
                          ai.Events.MANIFEST_PARSED,
                          this.onManifestParsed
                        ),
                        a.detachMedia();
                      var s = function () {
                        a.destroy();
                      };
                      (this.hlsJs = void 0), this.playPromise.then(s).catch(s);
                    }
                    if (this.videoTag) {
                      if (
                        (this.stopListeningForId3Tags(),
                        this.videoTag.removeEventListener(
                          "timeupdate",
                          this.onTimeUpdate
                        ),
                        this.videoTag.removeEventListener(
                          "canplay",
                          this.onCanPlay
                        ),
                        this.videoTag.removeEventListener("play", this.onPlay),
                        this.videoTag.removeEventListener(
                          "playing",
                          this.onPlaying
                        ),
                        this.videoTag.removeEventListener(
                          "pause",
                          this.onPause
                        ),
                        this.videoTag.removeEventListener(
                          "volumechange",
                          this.onVolumeChange
                        ),
                        this.videoTag.removeEventListener(
                          "ratechange",
                          this.onPlaybackRateChange
                        ),
                        this.videoTag.removeEventListener(
                          "seeked",
                          this.onSeeked
                        ),
                        this.videoTag.removeEventListener(
                          "seeking",
                          this.onSeeking
                        ),
                        this.videoTag.removeEventListener(
                          "ended",
                          this.onEnded
                        ),
                        this.videoTag.removeEventListener(
                          "error",
                          this.onError
                        ),
                        this.videoTag.removeEventListener(
                          "waiting",
                          this.onBufferStart
                        ),
                        this.videoTag.removeEventListener(
                          "loadstart",
                          this.onLoadStart
                        ),
                        this.videoTag.removeEventListener(
                          "enterpictureinpicture",
                          this.onEnterPictureInPicture
                        ),
                        this.videoTag.removeEventListener(
                          "leavepictureinpicture",
                          this.onExitPictureInPicture
                        ),
                        this.videoTag.textTracks)
                      ) {
                        (this.videoTag.textTracks.onaddtrack = void 0),
                          (this.videoTag.textTracks.onchange = void 0);
                        for (
                          var o = 0;
                          o < this.videoTag.textTracks.length;
                          o++
                        )
                          this.videoTag.textTracks[o].oncuechange &&
                            (this.videoTag.textTracks[o].oncuechange = void 0);
                      }
                      try {
                        this.videoTag.pause(),
                          this.videoTag.removeAttribute("src"),
                          this.videoTag.removeAttribute("poster"),
                          this.videoTag.load();
                      } catch (e) {}
                      this.videoTag.parentNode &&
                        this.videoTag.parentNode.removeChild(this.videoTag),
                        (this.videoTag = void 0);
                    }
                    (this.renderedTrackId = void 0),
                      (this.hasEndedOnce = !1),
                      (this.activeCues = void 0),
                      r && (this.renderVideoTag(), (this.activeCues = {}));
                  } else this.teardownRequested = !0;
                },
              },
              {
                key: "teardown",
                value: function () {
                  this.teardownPlayer({ renderNewPlayer: !1 }),
                    this.domElement.parentNode &&
                      this.domElement.parentNode.removeChild(this.domElement),
                    this.unsubscribeFromStore();
                },
              },
              {
                key: "getVideoTag",
                value: function () {
                  return this.videoTag;
                },
              },
              {
                key: "renderVideoTag",
                value: function () {
                  (this.videoTag =
                    this.videoEl || document.createElement("video")),
                    this.videoTag.setAttribute("preload", "none"),
                    this.videoTag.setAttribute("tabindex", "-1"),
                    this.videoTag.setAttribute("playsinline", ""),
                    this.showControls &&
                      this.videoTag.setAttribute("controls", ""),
                    this.accessibilityLabel &&
                      this.videoTag.setAttribute(
                        "aria-label",
                        this.accessibilityLabel
                      ),
                    this.enablePiP ||
                      this.videoTag.setAttribute("disablePictureInPicture", ""),
                    (this.videoTag.style.width = "100%"),
                    (this.videoTag.style.height = "100%"),
                    (this.videoTag.style.position = "absolute"),
                    (this.videoTag.style.backgroundColor = "black"),
                    this.videoTag.addEventListener(
                      "loadstart",
                      this.onLoadStart,
                      !1
                    ),
                    this.videoTag.addEventListener(
                      "timeupdate",
                      this.onTimeUpdate
                    ),
                    this.videoTag.addEventListener("play", this.onPlay),
                    this.videoTag.addEventListener("pause", this.onPause),
                    this.videoTag.addEventListener(
                      "volumechange",
                      this.onVolumeChange
                    ),
                    this.videoTag.addEventListener(
                      "ratechange",
                      this.onPlaybackRateChange
                    ),
                    this.videoTag.addEventListener("seeked", this.onSeeked),
                    this.videoTag.addEventListener("seeking", this.onSeeking),
                    this.videoTag.addEventListener("ended", this.onEnded),
                    this.videoTag.addEventListener("error", this.onError),
                    this.videoTag.addEventListener("playing", this.onPlaying),
                    this.videoTag.addEventListener(
                      "waiting",
                      this.onBufferStart
                    ),
                    this.videoTag.addEventListener("canplay", this.onCanPlay),
                    this.videoTag.addEventListener(
                      "enterpictureinpicture",
                      this.onEnterPictureInPicture
                    ),
                    this.videoTag.addEventListener(
                      "leavepictureinpicture",
                      this.onExitPictureInPicture
                    ),
                    this.videoTag.textTracks &&
                      ((this.videoTag.textTracks.onaddtrack =
                        this.handleTrackAdded.bind(this)),
                      (this.videoTag.textTracks.onchange =
                        this.handleTrackChanged.bind(this))),
                    (this.hasEndedOnce = !1);
                },
              },
              {
                key: "onTimeUpdate",
                value: function () {
                  var e, t;
                  if (this.videoTag) {
                    if (
                      void 0 === this.dateTimeAnchor &&
                      void 0 !== this.videoTag.getStartDate
                    ) {
                      var i = this.videoTag.getStartDate();
                      i &&
                        (this.dateTimeAnchor = {
                          streamTimeMs: 0,
                          absoluteTimeMs: i.getTime(),
                        });
                    }
                    var n,
                      r = 1e3 * this.videoTag.currentTime;
                    void 0 !== this.dateTimeAnchor &&
                      (n =
                        r -
                        this.dateTimeAnchor.streamTimeMs +
                        this.dateTimeAnchor.absoluteTimeMs);
                    var a = 0,
                      s = this.videoTag.currentSrc;
                    if (s) {
                      var o = this.getCurrentTrack();
                      if (void 0 === o) return;
                      var c = o.variants;
                      if (void 0 === c) return;
                      for (var l = 0; l < c.length; l++)
                        if (c[l].src === s) {
                          a = l;
                          break;
                        }
                    }
                    this.store.dispatch(
                      (function (e, t, i, n, r, a, s, o) {
                        return {
                          type: Di,
                          currentTimeMs: t,
                          absoluteTimeMs: i,
                          durationMs: n,
                          playerId: e,
                          hasCaptions: r,
                          currentVariantIndex: a,
                          videoHeight: s,
                          videoWidth: o,
                        };
                      })(
                        this.playerId,
                        r,
                        n,
                        1e3 * this.videoTag.duration,
                        this.hasCaptions(),
                        a,
                        this.videoTag.videoHeight,
                        this.videoTag.videoWidth
                      )
                    );
                    var d =
                      null === (e = this.hlsJs) || void 0 === e
                        ? void 0
                        : e.bandwidthEstimate;
                    void 0 !== d &&
                      !isNaN(d) &&
                      this.store.dispatch({ type: Re, bandwidthEstimate: d }),
                      this.trackDataUsage();
                    var u =
                      null === (t = this.getPlayerState()) ||
                      void 0 === t ||
                      null === (t = t.controls) ||
                      void 0 === t
                        ? void 0
                        : t.playbackTimeRange;
                    if (u) {
                      var h = this.clipScrubTime(u.startTimeS),
                        p = this.clipScrubTime(u.endTimeS),
                        v = window.isFinite(h) && window.isFinite(p) && h < p,
                        f =
                          this.videoTag.currentTime < h ||
                          this.videoTag.currentTime > p;
                      v &&
                        f &&
                        !this.seeking &&
                        (this.videoTag.currentTime = h);
                    }
                  }
                },
              },
              {
                key: "trackDataUsage",
                value: function () {
                  var e = this;
                  Y(this.playerId, function (t) {
                    var i,
                      n = t.getAndReset();
                    n > 0 &&
                      e.store.dispatch(
                        ((i = e.playerId), { type: It, playerId: i, bytes: n })
                      );
                  });
                },
              },
              {
                key: "checkInitialSeek",
                value: function () {
                  var e = this.videoTag,
                    t = this.getInitialTimeCode();
                  this.isSeekable(t) &&
                    !this.hasInitialSeeked &&
                    t > -1 &&
                    ((this.hasInitialSeeked = !0), (e.currentTime = t));
                },
              },
              {
                key: "onCanPlay",
                value: function () {
                  this.checkInitialSeek(), this.onBufferEnd();
                },
              },
              {
                key: "onPlay",
                value: function () {
                  var e = this.videoTag.duration;
                  this.isLooping ||
                    (this.isLive &&
                      (this.hlsJs
                        ? this.hlsJs.liveSyncPosition &&
                          (this.videoTag.currentTime =
                            this.hlsJs.liveSyncPosition)
                        : e &&
                          window.isFinite(e) &&
                          (this.videoTag.currentTime = e)));
                },
              },
              {
                key: "onPlaying",
                value: function () {
                  var e;
                  this.videoTag.paused ||
                    ((this.isEnded = !1),
                    (this.reloadTimecode = void 0),
                    this.store.dispatch(
                      ((e = this.playerId), { type: Ge, playerId: e })
                    ),
                    this.onBufferEnd(),
                    this.onTimeUpdate());
                },
              },
              {
                key: "onPause",
                value: function () {
                  var e;
                  this.videoTag.ended ||
                    this.store.dispatch(
                      ((e = this.playerId), { type: Je, playerId: e })
                    ),
                    this.onBufferEnd();
                },
              },
              {
                key: "onVolumeChange",
                value: function () {
                  var e, t, i;
                  this.store.dispatch(
                    ((e = this.playerId),
                    (t = this.videoTag.muted),
                    (i = this.videoTag.volume),
                    { type: it, isMuted: t, volume: i, playerId: e })
                  ),
                    Q("volume", this.videoTag.volume);
                },
              },
              {
                key: "onPlaybackRateChange",
                value: function () {
                  var e, t;
                  this.store.dispatch(
                    ((e = this.playerId),
                    (t = this.videoTag.playbackRate),
                    { type: Qe, playbackRate: t, playerId: e })
                  );
                },
              },
              {
                key: "onSeeking",
                value: function () {
                  var e;
                  this.seeking ||
                    this.isLooping ||
                    ((this.seeking = !0),
                    this.store.dispatch(
                      ((e = this.playerId), { type: lt, playerId: e })
                    )),
                    this.store.dispatch((0, u.Nu)(this.hydraExperienceId)),
                    (this.hasInitialSeeked = !0);
                },
              },
              {
                key: "onSeeked",
                value: function () {
                  var e, t;
                  (this.seeking = !1),
                    (this.isEnded = !1),
                    (this.isLooping = !1),
                    this.store.dispatch(
                      ((e = this.playerId),
                      (t = this._lastTargetScrubToFraction),
                      { type: ct, lastFulfilledSeek: t, playerId: e })
                    ),
                    this.onBufferEnd(),
                    this.updateRotation();
                },
              },
              {
                key: "onEnterPictureInPicture",
                value: function () {
                  this.store.dispatch(Ct(this.playerId, !0));
                },
              },
              {
                key: "onExitPictureInPicture",
                value: function () {
                  this.teardownRequested &&
                    this.teardownPlayer({ forceTeardown: !0 }),
                    this.store.dispatch(Ct(this.playerId, !1));
                },
              },
              {
                key: "updateRotation",
                value: function () {
                  var e,
                    t,
                    i,
                    n = (this.getId3Track() || {}).cues || [],
                    r = n.length,
                    a = this.videoTag.currentTime;
                  for (e = 0; e < r && n[e].startTime <= a; e++)
                    "TXXX" === (t = n[e]).value.key &&
                      "JSONMetadata" === t.value.info &&
                      (i = t);
                  if (i)
                    try {
                      var s = JSON.parse(i.value.data),
                        o = this.normalizeRotation(s.rotation),
                        c = this.getCurrentTrack();
                      void 0 !== o &&
                        o !== c.rotation &&
                        this.store.dispatch(Bi(this.playerId, o));
                    } catch (e) {}
                },
              },
              {
                key: "onEnded",
                value: function () {
                  var e;
                  this.onBufferEnd(),
                    (this.isEnded = this.hasEndedOnce = !0),
                    this.store.dispatch(
                      ((e = this.playerId), { type: Vi, playerId: e })
                    );
                  var t = this.getCurrentTrack();
                  if (void 0 !== t) {
                    var i = t.shouldLoop;
                    if (((this.shouldLoop = i), this.shouldLoop)) {
                      this.isLooping = !0;
                      var n = this.videoTag.play() || Promise.resolve();
                      this.playPromise = n.catch(function () {});
                    }
                    var r = this.getCurrentTrack(),
                      a = r.isLive,
                      s = r.isLiveTimecode;
                    a &&
                      (s &&
                        this.reload({ requestedTimecode: -1, autoPlay: !0 }),
                      this.reload()),
                      (this.hasInitialSeeked = !1);
                  }
                },
              },
              {
                key: "onHlsJsError",
                value: function (e, t, i) {
                  var n,
                    r = i.response && i.response.code,
                    a = i.networkDetails,
                    s =
                      !(403 !== r || !a) &&
                      (function (e) {
                        var t,
                          i,
                          n = e.response;
                        if ("arraybuffer" === e.responseType) {
                          var r = new Uint8Array(n);
                          i = String.fromCharCode.apply(null, r);
                        } else i = n;
                        try {
                          t = JSON.parse(i);
                        } catch (e) {
                          t = {};
                        }
                        return "CopyrightViolation" === t.error_response;
                      })(a);
                  if (i.fatal || s) {
                    this.teardownPlayer();
                    var o =
                      "broadcast" === e || "live" === e || "periscope" === e;
                    403 === r
                      ? s && o
                        ? this.store.dispatch(Ti(this.playerId, new Error(he)))
                        : s
                        ? this.store.dispatch(Ti(this.playerId, new Error(le)))
                        : o
                        ? this.store.dispatch(Ti(this.playerId, new Error(ue)))
                        : this.store.dispatch(Ti(this.playerId, new Error(me)))
                      : ((r = r ? ":".concat(r) : ""),
                        this.store.dispatch(
                          Ti(
                            this.playerId,
                            new Error(
                              "".concat(i.type, ":").concat(i.details).concat(r)
                            )
                          )
                        ));
                  } else
                    i.details === ai.ErrorDetails.LEVEL_SWITCH_ERROR &&
                      this.store.dispatch(
                        ((n = this.playerId), { type: _i, playerId: n })
                      );
                },
              },
              {
                key: "onError",
                value: function (e, t) {
                  var i = this;
                  if (this.videoTag.error) {
                    var n;
                    switch (this.videoTag.error.code) {
                      case 1:
                        n = "MEDIA_ABORTED";
                        break;
                      case 2:
                        n = "MEDIA_NETWORK_ERROR";
                        break;
                      case 3:
                        n = "MEDIA_DECODE_ERROR";
                        break;
                      case 4:
                        n = ye;
                        break;
                      default:
                        n = "MEDIA_UNKNOWN_CODE_ERROR";
                    }
                    var r = K(this.playerId);
                    n === ye && r && w()
                      ? (function (e, t) {
                          return e
                            .dispatch({
                              host: t,
                              method: "GET",
                              path: "",
                              withCredentials: !1,
                              headers: {},
                            })
                            .then(
                              function (e) {
                                var t;
                                try {
                                  t = JSON.parse(e.body);
                                } catch (e) {
                                  t = {};
                                }
                                return (
                                  "CopyrightViolation" === t.error_response
                                );
                              },
                              function () {
                                return !1;
                              }
                            );
                        })(r, this.videoTag.currentSrc).then(function (e) {
                          e
                            ? i.store.dispatch(Ti(i.playerId, new Error(le)))
                            : i.store.dispatch(Ti(i.playerId, new Error(n))),
                            i.teardownPlayer();
                        })
                      : (this.store.dispatch(Ti(this.playerId, new Error(n))),
                        this.teardownPlayer());
                  }
                },
              },
              {
                key: "normalizeRotation",
                value: function (e) {
                  var t = (90 * Math.floor((Math.floor(e) + 45) / 90)) % 360;
                  return 270 === t ? -90 : t;
                },
              },
              {
                key: "isMissingDataProp",
                value: function (e) {
                  var t,
                    i,
                    n = (0, C.Z)(e);
                  try {
                    for (n.s(); !(i = n.n()).done; ) {
                      var r = i.value;
                      if ("TXXX" === r.value.key) {
                        t = r;
                        break;
                      }
                    }
                  } catch (e) {
                    n.e(e);
                  } finally {
                    n.f();
                  }
                  return (
                    t &&
                    "" === t.value.data &&
                    /\[.*\]|\{.*\}$/.test(t.value.info)
                  );
                },
              },
              {
                key: "onId3CueWithInfo",
                value: function (e) {
                  var t = /(\[|\{)/,
                    i = e.currentTarget.activeCues,
                    n = this.activeCues;
                  this.activeCues = {};
                  var r,
                    a = (0, C.Z)(i);
                  try {
                    for (a.s(); !(r = a.n()).done; ) {
                      var s = r.value,
                        o = s.value,
                        c = o.info,
                        l = o.key,
                        d = [s.startTime, l, c].join("|");
                      if (((this.activeCues[d] = !0), !n[d] && "TXXX" === l)) {
                        var u = c.search(t);
                        if (-1 !== u) {
                          var h = c.slice(0, u),
                            p = c.slice(u);
                          this.parseId3Data(h, p);
                        }
                      }
                    }
                  } catch (e) {
                    a.e(e);
                  } finally {
                    a.f();
                  }
                },
              },
              {
                key: "onId3CueWithData",
                value: function (e) {
                  var t = e.currentTarget.activeCues,
                    i = this.activeCues;
                  this.activeCues = {};
                  var n,
                    r,
                    a = [],
                    s = (0, C.Z)(t);
                  try {
                    for (s.s(); !(n = s.n()).done; ) {
                      var o = n.value,
                        c = o.value,
                        l = c.data,
                        d = c.info,
                        u = c.key,
                        h = [o.startTime, u, d, l].join("|");
                      (this.activeCues[h] = !0),
                        i[h] ||
                          ("TXXX" === u && this.parseId3Data(d, l),
                          o.value && a.push(o.value));
                    }
                  } catch (e) {
                    s.e(e);
                  } finally {
                    s.f();
                  }
                  this.store.dispatch(
                    ((r = this.playerId),
                    { type: Ji, playerId: r, metadata: a })
                  );
                },
              },
              {
                key: "parseId3Data",
                value: function (e, t) {
                  try {
                    var i = JSON.parse(t);
                    if ("JSONMetadata" === e) {
                      var n = this.normalizeRotation(i.rotation);
                      this.store.dispatch(Bi(this.playerId, n)),
                        this.store.dispatch(
                          ((r = this.playerId),
                          (a = i),
                          (s = (Date.now() + Gi) / 1e3),
                          {
                            type: Ki,
                            playerId: r,
                            id3Json: a,
                            currentNtpTime: s,
                          })
                        );
                    } else
                      "HydraAudioLevel" === e
                        ? this.store.dispatch(
                            (0, u.S_)(this.hydraExperienceId, i)
                          )
                        : "HydraParticipants" === e &&
                          this.store.dispatch(
                            (0, u.eu)(this.hydraExperienceId, i)
                          );
                  } catch (e) {}
                  var r, a, s;
                },
              },
              {
                key: "onBufferAppended",
                value: function (e, t) {
                  if (0 === this.pendingSegments) {
                    var i = this.getPlayerState(),
                      n = i.controls,
                      r = i.hasPlaybackStarted,
                      a = i.nextTrackIds,
                      s = (null == n ? void 0 : n.playState) === Me;
                    if (
                      ((this.bufferedSegments += 1), !r && !s && this.hlsJs)
                    ) {
                      this.prebufferedSegments += 1;
                      var o = a && 0 !== a.length;
                      this.prebufferedSegments !== this.expectedSegments || o
                        ? (3 === this.prebufferedSegments ||
                            (this.prebufferedSegments ===
                              this.expectedSegments &&
                              o)) &&
                          ((this.maximumBufferLength =
                            this.hlsJs.config.maxMaxBufferLength =
                              0),
                          this.store.dispatch(cn(this.playerId, an, 0)))
                        : this.store.dispatch(cn(this.playerId, sn));
                    }
                  }
                  this.pendingSegments = null == t ? void 0 : t.pending;
                },
              },
              {
                key: "onBufferEOS",
                value: function (e, t) {
                  var i = this.getPlayerState(),
                    n = i.bufferingStatus,
                    r = i.nextTrackIds,
                    a = n === sn,
                    s = r && 0 !== r.length;
                  this.bufferedSegments !== this.expectedSegments ||
                    a ||
                    s ||
                    !this.hlsJs ||
                    this.store.dispatch(cn(this.playerId, sn));
                },
              },
              {
                key: "onFragmentLoading",
                value: function (e, t) {
                  void 0 !== t &&
                    void 0 !== t.frag &&
                    t.frag.programDateTime &&
                    (this.dateTimeAnchor = {
                      streamTimeMs: 1e3 * t.frag.start,
                      absoluteTimeMs: pn(t.frag.programDateTime),
                    });
                },
              },
              {
                key: "onFragmentParsingInitSegment",
                value: function (e, t) {
                  if (
                    void 0 !== t &&
                    void 0 !== t.frag &&
                    void 0 !== t.frag.level &&
                    void 0 !== this.hlsJs
                  ) {
                    var i = this.hlsJs.levels[t.frag.level];
                    void 0 !== i &&
                      void 0 !== i.details &&
                      void 0 !== i.details.programDateTime &&
                      void 0 !== i.details.fragments &&
                      void 0 !== i.details.fragments[0] &&
                      (this.dateTimeAnchor = {
                        streamTimeMs: 1e3 * i.details.fragments[0].start,
                        absoluteTimeMs: pn(i.details.programDateTime),
                      });
                  }
                },
              },
              {
                key: "onLevelSwitching",
                value: function (e, t) {
                  var i,
                    n =
                      null === (i = this.hlsJs) ||
                      void 0 === i ||
                      null === (i = i.levels) ||
                      void 0 === i ||
                      null === (i = i[t.level]) ||
                      void 0 === i
                        ? void 0
                        : i.bitrate;
                  void 0 !== n &&
                    this.store.dispatch(
                      (function (e, t) {
                        return { type: Qi, playerId: e, bitrate: t };
                      })(this.playerId, n)
                    );
                },
              },
              {
                key: "onLevelLoaded",
                value: function (e, t) {
                  if (this.hlsJs && !this.maximumBufferLength) {
                    var i,
                      n,
                      r =
                        null == t || null === (i = t.details) || void 0 === i
                          ? void 0
                          : i.targetduration;
                    if (
                      ((this.expectedSegments =
                        null == t ||
                        null === (n = t.details) ||
                        void 0 === n ||
                        null === (n = n.fragments) ||
                        void 0 === n
                          ? void 0
                          : n.length),
                      r)
                    ) {
                      var a = r * this.hlsJsSegmentsToPrebuffer;
                      (this.maximumBufferLength =
                        this.hlsJs.config.maxMaxBufferLength =
                          a),
                        this.store.dispatch(
                          (function (e, t) {
                            return { type: ln, targetDuration: t, playerId: e };
                          })(this.playerId, r)
                        );
                    }
                  }
                },
              },
              {
                key: "onBufferStart",
                value: function () {
                  var e = this,
                    t =
                      !this.hasEndedOnce ||
                      (this.videoTag && this.videoTag.currentTime >= 2);
                  (this.shouldLoop && !t) ||
                    ((this.buffering = !0),
                    setTimeout(function () {
                      var t;
                      e.buffering &&
                        e.store.dispatch(
                          ((t = e.playerId), { type: Yi, playerId: t })
                        );
                    }, 20));
                },
              },
              {
                key: "onBufferEnd",
                value: function () {
                  var e;
                  this.buffering &&
                    ((this.buffering = !1),
                    this.store.dispatch(
                      ((e = this.playerId), { type: qi, playerId: e })
                    ));
                },
              },
              {
                key: "getFilteredCaptionTrack",
                value: function () {
                  var e = this.videoTag.textTracks || [];
                  return this.isTranscribedCaptionsEnabled
                    ? e
                    : Array.from(e).filter(function (e) {
                        var t;
                        return !(
                          null !== (t = e.label) &&
                          void 0 !== t &&
                          t.includes("auto-generated")
                        );
                      });
                },
              },
              {
                key: "getCaptionsTrack",
                value: function () {
                  return this.selectedTextTrack
                    ? this.selectedTextTrack
                    : (function (e, t) {
                        if (t) {
                          var i = (0, k.Z)(e).filter(N),
                            n = i.filter(function (e) {
                              return e.kind === A;
                            }),
                            r = i.filter(function (e) {
                              return e.kind === L;
                            }),
                            a = n[0] || r[0];
                          return V(n, t) || V(r, t) || a;
                        }
                      })(this.getFilteredCaptionTrack(), this.language);
                },
              },
              {
                key: "getId3Track",
                value: function () {
                  for (var e = 0; e < this.videoTag.textTracks.length; e++) {
                    var t = this.videoTag.textTracks[e];
                    if (t.kind === R) return t;
                  }
                },
              },
              {
                key: "handleTrackChanged",
                value: function (e) {
                  var t,
                    i = e.target,
                    n = (0, k.Z)(i).filter(function (e) {
                      return e.mode === Z;
                    })[0];
                  n && !this.selectedTextTrack && (this.selectedTextTrack = n),
                    n &&
                      n === this.clonedTextTrack &&
                      F(this.selectedTextTrack, O),
                    this.store.dispatch(
                      ((t = this.playerId),
                      { type: yt, areCaptionsShown: void 0 !== n, playerId: t })
                    );
                },
              },
              {
                key: "handleTrackAdded",
                value: function (e) {
                  var t = e.track,
                    i = L;
                  "metadata" === t.kind && this.startListeningForId3Tags(),
                    (t.kind !== i && "subtitles" !== t.kind) ||
                      (w() &&
                        ((this.id3Disabled = !0),
                        this.stopListeningForId3Tags()),
                      t !== this.selectedTextTrack &&
                        t !== this.clonedTextTrack &&
                        (t.mode = t.kind === i ? O : M),
                      (t.oncuechange = this.handleCueChange));
                },
              },
              {
                key: "handleCueChange",
                value: function (e) {
                  var t,
                    i = e.target,
                    n = this.clonedTextTrack,
                    r = this.selectedTextTrack;
                  if (r && i !== n) {
                    var a,
                      s = r.activeCues,
                      o = (s && (0, k.Z)(s)) || [];
                    if (
                      (this.store.dispatch(
                        ((a = this.playerId),
                        { type: zi, playerId: a, cues: o })
                      ),
                      this.repositionedCaptionsEnabled &&
                        i === r &&
                        n &&
                        r.cues.length !==
                          (null == n || null === (t = n.cues) || void 0 === t
                            ? void 0
                            : t.length))
                    ) {
                      for (var c = n.activeCues, l = 0; l < c.length; l++)
                        x(o, c[l]) || n.removeCue(c[l]);
                      for (var d = 0; d < o.length; d++) {
                        var u = o[d];
                        if (!x(c, u)) {
                          var h = u.endTime,
                            p = u.startTime,
                            v = u.text,
                            f = new VTTCue(p, h, v);
                          n.addCue(f),
                            (f.snapToLines = !1),
                            this.setCaptionOffset(f);
                        }
                      }
                    }
                  }
                },
              },
              {
                key: "setCaptionOffset",
                value: function (e) {
                  var t = this.captionDefaultOffset,
                    i = (null == t ? void 0 : t.bottom) || 0,
                    n = (function () {
                      var e = window.navigator;
                      return /Firefox\/[.0-9]*/.test(e.userAgent);
                    })()
                      ? 10
                      : 0,
                    r = 100 - (i / this.videoTag.offsetHeight) * 100 - n;
                  r !== e.line &&
                    ((e.line = "auto"),
                    isFinite(r) && !1 === e.snapToLines && (e.line = r));
                },
              },
              {
                key: "repositionClonedCues",
                value: function () {
                  for (
                    var e,
                      t =
                        (null === (e = this.clonedTextTrack) || void 0 === e
                          ? void 0
                          : e.cues) || [],
                      i = 0;
                    i < t.length;
                    i++
                  )
                    this.setCaptionOffset(t[i]);
                },
              },
              {
                key: "startListeningForId3Tags",
                value: function () {
                  var e = this.getId3Track();
                  if (void 0 !== e && !this.id3Disabled) {
                    var t = e.cues;
                    void 0 === this.missingDataProp &&
                      t &&
                      (this.missingDataProp = this.isMissingDataProp(t)),
                      (e.oncuechange = this.missingDataProp
                        ? this.onId3CueWithInfo
                        : this.onId3CueWithData),
                      (e.mode = O);
                  }
                },
              },
              {
                key: "stopListeningForId3Tags",
                value: function () {
                  var e = this.getId3Track();
                  void 0 !== e && ((e.oncuechange = null), (e.mode = M));
                },
              },
              {
                key: "handleControlUpdate",
                value: function (e) {
                  var t,
                    i = this;
                  switch (e.muteState) {
                    case Oe:
                      this.videoTag.muted = !0;
                      break;
                    case Ze:
                      this.videoTag.muted = !1;
                  }
                  switch (e.playState) {
                    case Ae:
                      var n = function () {
                        i.videoTag &&
                          (i.videoTag.pause(), i.stopListeningForId3Tags());
                      };
                      this.videoTag.paused ? n() : this.playPromise.then(n);
                      break;
                    case Me:
                      var r = this.hlsJs
                        ? this.hlsJsPlay()
                        : this.videoTag.play() || Promise.resolve();
                      (this.playPromise = r.catch(function (e) {
                        var t;
                        i.videoTag &&
                          i.videoTag.paused &&
                          (i.shouldRetryAutoplayMuted &&
                          e instanceof DOMException &&
                          "NotAllowedError" === e.name
                            ? ((i.shouldRetryAutoplayMuted = !1),
                              i.store.dispatch(je(i.playerId)))
                            : i.store.dispatch(
                                ((t = i.playerId), { type: bt, playerId: t })
                              ));
                      })),
                        this.startListeningForId3Tags();
                  }
                  if (
                    (this.captionDefaultOffset !== e.captionDefaultOffset &&
                      ((this.captionDefaultOffset = e.captionDefaultOffset),
                      this.repositionClonedCues()),
                    e.captionsState &&
                      this.handleCaptionsStateRequest(e.captionsState),
                    !this.seeking)
                  ) {
                    var a = e.seekTarget;
                    window.isFinite(a) &&
                      ((this.videoTag.currentTime = a),
                      (this._lastTargetScrubToFraction = a));
                  }
                  if (
                    (e.volume >= 0 && (this.videoTag.volume = e.volume),
                    e.playbackRate)
                  )
                    try {
                      this.videoTag.playbackRate = e.playbackRate;
                    } catch (e) {
                      this.store.dispatch(
                        ((t = this.playerId), { type: Ei, playerId: t })
                      );
                    }
                  if (void 0 !== e.requestedQualityLevel && this.hlsJs) {
                    var s = e.requestedQualityLevel,
                      o = this.hlsJs,
                      c = o.autoLevelEnabled,
                      l = o.currentLevel,
                      d = o.nextLoadLevel;
                    s !== (c ? -1 : d)
                      ? s < l && -1 !== s
                        ? (this.hlsJs.nextLevel = s)
                        : (this.hlsJs.currentLevel = s)
                      : (c || s === l) &&
                        this.store.dispatch($e(this.playerId, s));
                  }
                  switch (e.pipState) {
                    case Ve:
                      this.videoTag.hasAttribute("disablePictureInPicture") &&
                        this.videoTag.removeAttribute(
                          "disablePictureInPicture"
                        ),
                        document.pictureInPictureEnabled &&
                          this.videoTag &&
                          !this.inProgressPiPRequest &&
                          (this.inProgressPiPRequest = this.videoTag
                            .requestPictureInPicture()
                            .catch(function () {
                              i.store.dispatch(Ti(i.playerId, new Error(_e)));
                            })
                            .finally(function () {
                              i.inProgressPiPRequest = void 0;
                            }));
                      break;
                    case xe:
                      document.pictureInPictureElement &&
                        !this.inProgressPiPRequest &&
                        (this.inProgressPiPRequest = document
                          .exitPictureInPicture()
                          .catch(function () {
                            i.store.dispatch(Ti(i.playerId, new Error(_e)));
                          })
                          .finally(function () {
                            i.inProgressPiPRequest = void 0;
                          }));
                  }
                },
              },
              {
                key: "clipScrubTime",
                value: function (e) {
                  return Math.max(0, Math.min(this.videoTag.duration - 0.5, e));
                },
              },
              {
                key: "hlsJsPlay",
                value: function () {
                  var e = this;
                  return new Promise(function (t) {
                    e.videoTag && (e.videoTag.readyState >= 3 || e.isEnded)
                      ? t()
                      : e.videoTag.addEventListener("canplay", function i() {
                          e.videoTag &&
                            e.videoTag.readyState >= 3 &&
                            (t(), e.videoTag.removeEventListener("canplay", i));
                        });
                  }).then(function () {
                    return (
                      e.checkInitialSeek(),
                      e.videoTag.play() || Promise.resolve()
                    );
                  });
                },
              },
              {
                key: "xhrSetup",
                value: function (e, t, i) {
                  var n = new y(t).getHostname(),
                    r = n && this.liveAdDomainRegex.test(n),
                    a = i === ai.ResourceTypes.KEY;
                  (r || a) && (e.withCredentials = !0);
                },
              },
              {
                key: "hasCaptions",
                value: function () {
                  return void 0 !== this.getCaptionsTrack();
                },
              },
              {
                key: "renderVideoVariant",
                value: function () {
                  var e = this.getCurrentTrack().contentType,
                    t = this.getCurrentTrack().variants,
                    i = this.store.dispatch(
                      Zi(this.playerId, "web_video_hls_variant_version")
                    );
                  i &&
                    "" !== i &&
                    (t = (function (e) {
                      return (
                        arguments.length > 1 && void 0 !== arguments[1]
                          ? arguments[1]
                          : []
                      ).map(S(P, e));
                    })(i, t));
                  var n = this.enableSafariMse,
                    r = this.shouldCapBitrate,
                    a = (function (e) {
                      var t =
                          arguments.length > 1 && void 0 !== arguments[1]
                            ? arguments[1]
                            : {},
                        i = te();
                      w() && !t.enableSafariMse && (i = !1);
                      var n = ie(U),
                        r = i || n,
                        a = $(e, r ? U : B, t.shouldCapBitrate);
                      return r && !a
                        ? {
                            useMse: !1,
                            selectedVariant: $(e, B, t.shouldCapBitrate),
                          }
                        : { useMse: i, selectedVariant: a };
                    })(t, { enableSafariMse: n, shouldCapBitrate: r }),
                    s = a.selectedVariant,
                    o = a.useMse;
                  return s
                    ? o
                      ? this.renderHlsJs(s, r, e)
                      : this.renderHtml5(s)
                    : (this.store.dispatch(Ti(this.playerId, new Error(fe))),
                      Promise.resolve());
                },
              },
              {
                key: "renderHlsJs",
                value: function (e, t, o) {
                  var l = this,
                    d = this.getInitialTimeCode();
                  this.bufferedSegments =
                    this.expectedSegments =
                    this.pendingSegments =
                    this.prebufferedSegments =
                      0;
                  var u = this.store.dispatch(
                      Zi(this.playerId, "web_video_hlsjs_version")
                    ),
                    h = this.store.dispatch(
                      Zi(this.playerId, "web_video_player_size_cap_disabled")
                    );
                  return (function (e) {
                    return ee(
                      "1.1.0" === e
                        ? function () {
                            return Promise.all([i.e(1091), i.e(9351)]).then(
                              i.bind(i, 30876)
                            );
                          }
                        : function () {
                            return i.e(3244).then(i.bind(i, 34149));
                          }
                    ).then(function (e) {
                      return e.default;
                    });
                  })(u)
                    .then(function (i) {
                      ai = i;
                      var u,
                        p,
                        v = {
                          autoStartLoad: !0,
                          enableWorker: l.isHlsWorkerEnabled,
                          fragLoadingMaxRetry: 6,
                          fragLoadingRetryDelay: 500,
                          fragLoadingTimeOut: 2e4,
                          levelLoadingMaxRetry: 4,
                          levelLoadingTimeOut: 2e4,
                          loader:
                            ((u = l.playerId),
                            (p = ai),
                            (function (e) {
                              (0, a.Z)(i, e);
                              var t = (0, s.Z)(i);
                              function i(e) {
                                var r;
                                (0, n.Z)(this, i);
                                var a = (r = t.call(this, e)).load.bind(
                                  (0, G.Z)(r)
                                );
                                return (
                                  (r.load = function (e, t, i) {
                                    var n = i.onSuccess;
                                    (i.onSuccess = function (e, t, i) {
                                      Y(u, function (e) {
                                        e.add(t.total);
                                      }),
                                        n(e, t, i);
                                    }),
                                      a(e, t, i);
                                  }),
                                  r
                                );
                              }
                              return (0, r.Z)(i);
                            })(p.DefaultConfig.loader)),
                          manifestLoadingMaxRetry: 4,
                          manifestLoadingTimeOut: 2e4,
                          maxBufferHole: 1.5,
                          maxSeekHole: 5,
                          startLevel: -1,
                          startPosition: d,
                          xhrSetup: l.xhrSetup.bind(l),
                          capLevelToPlayerSize: !h && !t,
                          debug: {
                            trace: function (e) {
                              l.logger.log("HlsJs.trace", e);
                            },
                            debug: function (e) {
                              l.logger.log("HlsJs.debug", e);
                            },
                            log: function (e) {
                              l.logger.log("HlsJs.log", e);
                            },
                            warn: function (e) {
                              l.logger.log("HlsJs.warn", e);
                            },
                            info: function (e) {
                              l.logger.log("HlsJs.info", e);
                            },
                            error: function (e) {
                              l.logger.log("HlsJs.error", e);
                            },
                          },
                        };
                      l.precache || (v.maxMaxBufferLength = 0),
                        (l.hlsJs = new ai((0, c.Z)({}, v))),
                        l.smartBufferingExperimentEnabled &&
                          (l.hlsJs.on(
                            ai.Events.BUFFER_APPENDED,
                            l.onBufferAppended
                          ),
                          l.hlsJs.on(ai.Events.BUFFER_EOS, l.onBufferEOS)),
                        l.hlsJs.on(ai.Events.ERROR, l.onHlsJsError.bind(l, o)),
                        l.hlsJs.on(ai.Events.FRAG_LOADING, l.onFragmentLoading),
                        l.hlsJs.on(
                          ai.Events.FRAG_PARSING_INIT_SEGMENT,
                          l.onFragmentParsingInitSegment
                        ),
                        l.hlsJs.on(
                          ai.Events.LEVEL_SWITCHING,
                          l.onLevelSwitching
                        ),
                        l.hlsJs.on(ai.Events.LEVEL_LOADED, l.onLevelLoaded),
                        l.hlsJs.on(
                          ai.Events.MANIFEST_PARSED,
                          l.onManifestParsed.bind(l, t, o)
                        ),
                        l.repositionedCaptionsEnabled &&
                          (l.hlsJs.subtitleDisplay = !1),
                        l.hlsJs.attachMedia(l.videoTag),
                        l.hlsJs.loadSource(e.src),
                        l.store.dispatch(
                          (function (e) {
                            return { type: Wi, playerId: e };
                          })(l.playerId)
                        );
                    })
                    .catch(function () {
                      l.store.dispatch(
                        Ti(l.playerId, new Error("".concat(oe, ":HlsJsChunk")))
                      );
                    });
                },
              },
              {
                key: "renderHtml5",
                value: function (e) {
                  return (
                    this.videoTag.setAttribute(
                      "preload",
                      this.precache ? "auto" : "none"
                    ),
                    this.videoTag.setAttribute("src", e.src),
                    this.videoTag.setAttribute("type", e.type),
                    Promise.resolve()
                  );
                },
              },
              {
                key: "onManifestParsed",
                value: function (e, t, i, n) {
                  var r,
                    a = n.levels,
                    s = a.length;
                  this.hlsJs &&
                    e &&
                    (this.hlsJs.autoLevelCapping = s = X(a, e));
                  var o =
                    null === (r = this.store.getState().allPlayers) ||
                    void 0 === r
                      ? void 0
                      : r.mostRecentBandwidthEst;
                  if (
                    this.hlsJs &&
                    this.shouldUseBitratePersistence() &&
                    void 0 !== o
                  ) {
                    var c,
                      l = s === a.length ? a : a.slice(0, s);
                    for (c = 1; c < l.length && !(a[c].bitrate > o); c++);
                    this.hlsJs.startLevel = c - 1;
                  }
                  if ("media_entity" === t) {
                    var d = [];
                    a.forEach(function (e, t) {
                      var i = e.bitrate,
                        n = e.height,
                        r = e.width;
                      d.push({ bitrate: i, height: n, level: t, width: r });
                    }),
                      this.store.dispatch(
                        (function (e, t) {
                          return { type: ji, playerId: e, resolutions: t };
                        })(this.playerId, d)
                      );
                  }
                  if (this.hlsJs) {
                    var u = this.hlsJs,
                      h = u.autoLevelEnabled,
                      p = u.startLevel;
                    h
                      ? this.store.dispatch($e(this.playerId, -1))
                      : this.store.dispatch($e(this.playerId, p));
                  }
                  this.dispatchPlayerReady();
                },
              },
              {
                key: "dispatchPlayerReady",
                value: function () {
                  var e;
                  this.store.dispatch(
                    ((e = this.playerId), { type: Fi, playerId: e })
                  );
                },
              },
              {
                key: "renderContainer",
                value: function () {
                  var e = document.createElement("div");
                  if (
                    ((e.style.position = "relative"),
                    (e.style.width = "100%"),
                    (e.style.height = "100%"),
                    (e.style.backgroundColor = "transparent"),
                    (e.style.overflow = "hidden"),
                    e.appendChild(this.videoTag),
                    (function () {
                      var e = window.navigator;
                      return w() && /iPad|iPhone/.test(e.userAgent);
                    })())
                  ) {
                    var t = document.createElement("style"),
                      i = document.createTextNode(
                        "video::-webkit-media-controls { display: none !important; }"
                      );
                    t.appendChild(i), e.appendChild(t);
                  }
                  (this.domElement.innerHTML = ""),
                    this.domElement.appendChild(e);
                },
              },
              {
                key: "getPlayerState",
                value: function () {
                  return this.store.getState().players[this.playerId] || {};
                },
              },
              {
                key: "getCurrentTrack",
                value: function () {
                  var e = this.getPlayerState();
                  return _(e);
                },
              },
              {
                key: "getInitialTimeCode",
                value: function () {
                  var e = this.reloadTimecode;
                  if (void 0 === this.getCurrentTrack()) return -1;
                  var t = this.getCurrentTrack(),
                    i = t.isLive,
                    n = t.isLiveTimecode,
                    r = t.replayEditedStartTime,
                    a = [e, t.requestedTimecode, r].find(function (e) {
                      return e > 0 || 0 === e;
                    });
                  return (i && !n) || void 0 === a ? -1 : a;
                },
              },
              {
                key: "isUserRequestedCaptions",
                value: function () {
                  return this.getPlayerState().userSpecifiedCaptions;
                },
              },
              {
                key: "isSeekable",
                value: function (e) {
                  if (0 === e || e > 0)
                    for (
                      var t = this.videoTag.seekable, i = t.length, n = 0;
                      n < i;
                      n++
                    )
                      if (t.start(n) <= e && e <= t.end(n)) return !0;
                  return !1;
                },
              },
              {
                key: "cleanupVideoElement",
                value: function () {
                  if (this.hasCaptions()) {
                    var e = this.getCaptionsTrack();
                    if (Array.isArray(e.cues))
                      for (; e.cues.length; ) e.removeCue(e.cues[0]);
                  }
                },
              },
              {
                key: "render",
                value: function () {
                  var e = this,
                    t = this.getPlayerState(),
                    i = t.posterImage;
                  if (void 0 !== t.currentTrackId)
                    if (t.error) this.teardownPlayer();
                    else {
                      var n = this.getCurrentTrack();
                      if (this.renderedTrackId !== t.currentTrackId) {
                        this.cleanupVideoElement(),
                          this.hlsJs &&
                            (this.hlsJs.destroy(), (this.hlsJs = void 0)),
                          i && this.videoTag.setAttribute("poster", i);
                        var r = n.isLive,
                          a = n.reloadTimecode,
                          s = n.shouldLoop;
                        r || (this.reloadTimecode = a),
                          (this.hasInitialSeeked = !1),
                          (this.renderedTrackId = t.currentTrackId),
                          (this.playerRenderPromise =
                            this.renderVideoVariant()),
                          this.playerRenderPromise.then(function () {
                            e.renderContainer(),
                              (e.isLive = r),
                              (e.shouldLoop = s),
                              (e.videoTag.volume = z("volume", 1) || 1),
                              (e.playerRenderPromise = void 0);
                          });
                      }
                      if (n.playerReady) {
                        var o = t.fullscreen.isFullscreen,
                          c = n.rotation;
                        this.handleControlUpdate(t.controls),
                          this.renderRotationAndScale(c, o);
                      }
                      this.hlsJs &&
                        this.maximumBufferLength !== t.maximumBufferLength &&
                        ((this.maximumBufferLength = t.maximumBufferLength),
                        (this.hlsJs.config.maxMaxBufferLength =
                          this.maximumBufferLength));
                    }
                },
              },
              {
                key: "handleCaptionsStateRequest",
                value: function (e) {
                  var t = this.videoTag;
                  if (!(t.readyState < 2))
                    switch (e) {
                      case Ne:
                        this.selectedTextTrack ||
                          (this.selectedTextTrack = this.getCaptionsTrack());
                        var i = this.selectedTextTrack;
                        if (!i) return;
                        var n = i.kind === A;
                        if (
                          (this.repositionedCaptionsEnabled &&
                            n &&
                            (F(this.selectedTextTrack, O),
                            this.clonedTextTrack ||
                              (this.clonedTextTrack = t.addTextTrack(
                                L,
                                "clone"
                              ))),
                          !this.getPlayerState().userSpecifiedCaptions && !n)
                        )
                          return;
                        F((n && this.clonedTextTrack) || i, Z);
                        break;
                      case De:
                        var r = this.clonedTextTrack,
                          a = this.selectedTextTrack;
                        a && a.mode && F(a, a.kind === L ? O : M), r && F(r, M);
                    }
                },
              },
              {
                key: "renderRotationAndScale",
                value: function (e, t) {
                  var i = this.videoTag,
                    n = 100,
                    r = 100,
                    a = 0,
                    s = 0,
                    o = !1 !== this.playerHandlesRotations;
                  if (o && (90 === e || -90 === e)) {
                    var c = i.parentNode || {},
                      l = c.offsetWidth / c.offsetHeight;
                    isFinite(l) &&
                      ((a = (100 - (r = 100 * l)) / 2),
                      (s = (100 - (n = 100 / l)) / 2));
                  }
                  (i.style.width = "".concat(n, "%")),
                    (i.style.height = "".concat(r, "%")),
                    (i.style.top = "".concat(a, "%")),
                    (i.style.left = "".concat(s, "%")),
                    o &&
                      (t
                        ? ((i.style.transform = "rotate(".concat(
                            e,
                            "deg) scale(1.005)"
                          )),
                          (i.style.objectFit = "contain"))
                        : ((i.style.transform = "rotate(".concat(
                            e,
                            "deg) scale(1.005)"
                          )),
                          (i.style.objectFit = this.objectFitVideo)));
                },
              },
              {
                key: "shouldUseBitratePersistence",
                value: function () {
                  return this.store.dispatch(
                    Zi(this.playerId, "web_video_bitrate_persistence_enabled")
                  );
                },
              },
            ]),
            e
          );
        })();
      function pn(e) {
        return void 0 !== e.getTime ? e.getTime() : e;
      }
      const vn = hn;
      var fn = i(14890),
        yn = i(53894),
        mn = "AD_LOADED",
        gn = "REQUEST_FULLSCREEN",
        Tn = "REQUEST_SHRINK",
        En = "SET_FULLSCREEN_STATE",
        _n = function (e, t) {
          return { type: En, playerId: e, isFullscreen: t };
        },
        bn = "PLAY_PREVIEW",
        In = function (e) {
          return { type: bn, playerId: e };
        },
        Pn = "PAUSE_PREVIEW",
        Sn = function (e) {
          return { type: Pn, playerId: e };
        },
        kn = function (e, t) {
          return e[t], (0, wt.Z)(e, [t].map(Lt.Z));
        },
        Cn = function (e) {
          var t = e.intentToPlayTime;
          return void 0 === t ? new Date() : t;
        },
        wn = (0, c.Z)(
          (0, c.Z)(
            (0, c.Z)(
              (0, c.Z)(
                (0, c.Z)(
                  (0, c.Z)(
                    (0, c.Z)(
                      (0, c.Z)((0, c.Z)({}, { adLoaded: !1 }), {
                        isPreview: !1,
                      }),
                      {
                        playbackRate: 1,
                        volume: 1,
                        areCaptionsShown: !1,
                        hasCaptions: !1,
                        hasPlaybackStarted: !1,
                        intentToPlayTime: void 0,
                        inPiPMode: !1,
                        isMuted: !1,
                        isPlaying: !1,
                        isScrubbing: !1,
                        isSeeking: !1,
                        controls: {
                          isHidden: !0,
                          isPosterShown: !0,
                          captionDefaultOffset: { bottom: 0 },
                        },
                      }
                    ),
                    {
                      configuration: { loading: !1, error: void 0 },
                      tracks: [],
                    }
                  ),
                  Ai
                ),
                { fullscreen: { isFullscreen: !1 } }
              ),
              {
                bufferingStatus: void 0,
                isPrecacheEnabled: void 0,
                maximumBufferLength: void 0,
                targetDuration: void 0,
              }
            ),
            { nextTrackIds: [] }
          ),
          {},
          { percentVisible: 1, percentOfViewportOccupied: 1, sizesInfo: {} }
        ),
        Ln = [
          function (e, t) {
            if (t.type === mn) {
              var i = e.tracks,
                n = t.adResponse;
              if (void 0 === n.mediaInfo)
                return (0, c.Z)((0, c.Z)({}, e), {}, { adLoaded: !0 });
              var r = n.mediaInfo.variants.find(function (e) {
                return 0 === e.content_type.indexOf("application/x-mpegURL");
              });
              if (void 0 === r)
                return (0, c.Z)((0, c.Z)({}, e), {}, { adLoaded: !0 });
              var a,
                s = n.promotedContent || {};
              return (
                n.mediaInfo.call_to_action &&
                  (a = {
                    type: n.mediaInfo.call_to_action.type,
                    url: n.mediaInfo.call_to_action.url,
                    click_tracking_embed_details:
                      n.mediaInfo.call_to_action.click_tracking_embed_details,
                  }),
                (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    currentTrackId: 1,
                    nextTrackIds: [0],
                    tracks: [].concat((0, k.Z)(i), [
                      {
                        id: 1,
                        displayType: "ad",
                        cta: a,
                        contentId: n.adId,
                        contentType: "media_entity",
                        publisherId: n.mediaInfo.publisher_id_str,
                        durationMs: n.mediaInfo.duration_millis,
                        shouldLoop: !1,
                        shouldAutoAdvance: n.shouldAutoAdvance,
                        impressionId: s.impressionId,
                        disclosureType: s.disclosureType,
                        dynamicPrerollType: n.dynamicPrerollType,
                        rotation: 0,
                        variants: [{ src: r.url, type: r.content_type }],
                        currentVariantIndex: 0,
                        advertiserName: n.advertiserName,
                        advertiserProfileImageUrl: n.advertiserProfileImageUrl,
                        useRedesignedPrerollUx: n.useRedesignedPrerollUx,
                      },
                    ]),
                    videoAnalyticsScribePassthrough:
                      n.videoAnalyticsScribePassthrough,
                    adLoaded: !0,
                  }
                )
              );
            }
            return e;
          },
          function (e, t) {
            switch (t.type) {
              case oi:
              case li:
                return (0, c.Z)(
                  (0, c.Z)((0, c.Z)({}, e), t.promotedContext),
                  {},
                  {
                    source: t.source,
                    session: t.session,
                    playerId: t.playerId,
                    configuration: { loading: !0 },
                  }
                );
              case pi:
                var i = e.currentTrackId
                    ? e.currentTrackId
                    : t.playerState.currentTrackId,
                  n = [].concat(
                    (0, k.Z)(t.playerState.tracks || []),
                    (0, k.Z)(e.tracks || [])
                  );
                return (
                  t.playerState.features.isDebuggingEnabled &&
                    (f.debuggingEnabled = !0),
                  (0, c.Z)(
                    (0, c.Z)((0, c.Z)({}, e), t.playerState),
                    {},
                    {
                      currentTrackId: i,
                      features: (0, c.Z)(
                        (0, c.Z)({}, e.features),
                        t.playerState.features
                      ),
                      tracks: n,
                      configuration: { loading: !1 },
                    }
                  )
                );
              case fi:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { features: (0, c.Z)((0, c.Z)({}, e.features), t.features) }
                );
              case ui:
                var r = t.updatedState,
                  a = r.cta,
                  s = r.isLive,
                  o = r.viewCount,
                  l = r.viewerCount,
                  d = (0, wt.Z)(r, si),
                  u = (function (e) {
                    var t = e.tracks;
                    return {
                      sourceTrack: t.find(function (t) {
                        return t.id === e.source.trackId;
                      }),
                      otherTracks: t.filter(function (t) {
                        return t.id !== e.source.trackId;
                      }),
                    };
                  })(e),
                  h = u.otherTracks,
                  p = u.sourceTrack;
                return (
                  p &&
                    (0 === p.requestedTimecode || p.requestedTimecode > 0) &&
                    delete d.posterImage,
                  (0, c.Z)(
                    (0, c.Z)((0, c.Z)({}, e), d),
                    {},
                    {
                      tracks: [].concat((0, k.Z)(h), [
                        (0, c.Z)(
                          (0, c.Z)({}, p),
                          {},
                          { cta: a, isLive: s, viewerCount: l, viewCount: o }
                        ),
                      ]),
                    }
                  )
                );
              default:
                return e;
            }
          },
          function (e, t) {
            var i;
            switch (t.type) {
              case oi:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { intentToPlayTime: t.intentToPlayTime }
                );
              case Fe:
              case bn:
                if (e.isPlaying && e.controls.playState !== Ae) return e;
                var n = _(e),
                  r = b(e);
                return (
                  n &&
                    "maxLoopingThresholdSec" in n &&
                    (0 !== n.loopCounter ||
                      n.shouldLoop ||
                      (n.shouldLoop = !0)),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    {
                      intentToPlayTime: Cn(e),
                      tracks: n
                        ? [].concat((0, k.Z)(r), [(0, c.Z)({}, n)])
                        : e.tracks,
                      controls: (0, c.Z)(
                        (0, c.Z)({}, e.controls),
                        {},
                        { playState: Me }
                      ),
                    }
                  )
                );
              case Pn:
              case Be:
              case Tt:
                return e.isPlaying || e.controls.playState === Me
                  ? (0, c.Z)(
                      (0, c.Z)({}, e),
                      {},
                      {
                        controls: (0, c.Z)(
                          (0, c.Z)({}, e.controls),
                          {},
                          { playState: Ae }
                        ),
                      }
                    )
                  : e;
              case He:
                var a = _(e),
                  s = b(e);
                return (
                  a &&
                    ("maxLoopCount" in a || "maxLoopingThresholdSec" in a) &&
                    ((a.loopCounter = 0), (a.shouldLoop = !0)),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    {
                      intentToPlayTime: Cn(e),
                      tracks: a
                        ? [].concat((0, k.Z)(s), [(0, c.Z)({}, a)])
                        : e.tracks,
                      controls: (0, c.Z)(
                        (0, c.Z)({}, e.controls),
                        {},
                        { isReplayButtonShown: !1, playState: Me }
                      ),
                    }
                  )
                );
              case Ge:
                return (
                  (i = kn(e.controls, "playState")),
                  e.controls.playState !== Me &&
                    (i.playState = e.controls.playState),
                  (i.isPosterShown = !1),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    { controls: i, hasPlaybackStarted: !0, isPlaying: !0 }
                  )
                );
              case Je:
                return (
                  (i = kn(e.controls, "playState")),
                  e.controls.playState !== Ae &&
                    (i.playState = e.controls.playState),
                  (0, c.Z)((0, c.Z)({}, e), {}, { controls: i, isPlaying: !1 })
                );
              case Ke:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { muteState: Oe }
                    ),
                  }
                );
              case Ye:
                return (
                  (i = (0, c.Z)(
                    (0, c.Z)({}, e.controls),
                    {},
                    { muteState: Ze }
                  )),
                  0 !== e.volume || e.controls.volume > 0 || (i.volume = 1),
                  (0, c.Z)((0, c.Z)({}, e), {}, { controls: i })
                );
              case et:
                return (
                  (i = (0, c.Z)(
                    (0, c.Z)({}, e.controls),
                    {},
                    { volume: t.volume }
                  )),
                  0 !== t.volume || e.isMuted
                    ? t.volume > 0 && e.isMuted && (i.muteState = Ze)
                    : (i.muteState = Oe),
                  (0, c.Z)((0, c.Z)({}, e), {}, { controls: i })
                );
              case it:
                return (
                  (i = kn(kn(e.controls, "muteState"), "volume")),
                  e.controls.muteState !== Oe || t.isMuted
                    ? e.controls.muteState === Ze &&
                      t.isMuted &&
                      (i.muteState = Ze)
                    : (i.muteState = Oe),
                  t.volume !== e.controls.volume &&
                    (i.volume = e.controls.volume),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    { controls: i, volume: t.volume, isMuted: t.isMuted }
                  )
                );
              case st:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    isSeeking: !0,
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { seekTarget: t.timeS }
                    ),
                  }
                );
              case at:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { isScrubbing: t.isScrubbing }
                );
              case nt:
                var o = t.endTimeS,
                  l = t.startTimeS;
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { playbackTimeRange: { startTimeS: l, endTimeS: o } }
                    ),
                  }
                );
              case ct:
                return (
                  t.lastFulfilledSeek === e.controls.seekTarget
                    ? ((i = kn(e.controls, "scrubToFraction")),
                      (i = kn(e.controls, "seekTarget")))
                    : (i = e.controls),
                  (0, c.Z)((0, c.Z)({}, e), {}, { isSeeking: !1, controls: i })
                );
              case rt:
                return (
                  (i = kn(e.controls, "playbackTimeRange")),
                  (0, c.Z)((0, c.Z)({}, e), {}, { controls: i })
                );
              case lt:
                return (0, c.Z)((0, c.Z)({}, e), {}, { isSeeking: !0 });
              case dt:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { isHidden: !0 }
                    ),
                  }
                );
              case ut:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { isHidden: !1 }
                    ),
                  }
                );
              case ht:
                return e.areCaptionsShown
                  ? e
                  : (0, c.Z)(
                      (0, c.Z)({}, e),
                      {},
                      {
                        userSpecifiedCaptions: t.isUserSet,
                        controls: (0, c.Z)(
                          (0, c.Z)({}, e.controls),
                          {},
                          { captionsState: Ne }
                        ),
                      }
                    );
              case vt:
                return !1 === e.areCaptionsShown
                  ? e
                  : (0, c.Z)(
                      (0, c.Z)({}, e),
                      {},
                      {
                        userSpecifiedCaptions: t.isUserSet,
                        controls: (0, c.Z)(
                          (0, c.Z)({}, e.controls),
                          {},
                          { captionsState: De }
                        ),
                      }
                    );
              case yt:
                return e.areCaptionsShown === t.areCaptionsShown
                  ? e
                  : ((i = kn(e.controls, "captionsState")),
                    (0, c.Z)(
                      (0, c.Z)({}, e),
                      {},
                      { areCaptionsShown: t.areCaptionsShown, controls: i }
                    ));
              case mt:
                var d,
                  u = t.offset.bottom;
                return u ===
                  (null === (d = e.controls.captionDefaultOffset) ||
                  void 0 === d
                    ? void 0
                    : d.bottom)
                  ? e
                  : (0, c.Z)(
                      (0, c.Z)({}, e),
                      {},
                      {
                        controls: (0, c.Z)(
                          (0, c.Z)({}, e.controls),
                          {},
                          { captionDefaultOffset: { bottom: u } }
                        ),
                      }
                    );
              case Vi:
                var h = (0, c.Z)({}, e),
                  p = _(e),
                  v = b(e),
                  f = (0, c.Z)({}, p);
                p && "maxLoopCount" in p
                  ? (p.loopCounter >= p.maxLoopCount - 1
                      ? (f.shouldLoop = !1)
                      : (f.loopCounter += 1),
                    (h.tracks = [].concat((0, k.Z)(v), [f])))
                  : p &&
                    "maxLoopingThresholdSec" in p &&
                    void 0 !== p.durationMs &&
                    ((p.loopCounter + 1) * (p.durationMs / 1e3) >=
                    p.maxLoopingThresholdSec
                      ? ((f.shouldLoop = !1), (f.loopCounter = 0))
                      : (f.loopCounter += 1),
                    (h.tracks = [].concat((0, k.Z)(v), [f])));
                var y = (f || {}).shouldLoop;
                return (
                  0 === e.nextTrackIds.length &&
                    (e.isPreview
                      ? (h.controls = (0, c.Z)(
                          (0, c.Z)({}, e.controls),
                          {},
                          { isPosterShown: !y }
                        ))
                      : (h.controls = (0, c.Z)(
                          (0, c.Z)({}, e.controls),
                          {},
                          {
                            isHidden: y,
                            isReplayButtonShown: !y,
                            playState: y ? void 0 : Ae,
                          }
                        ))),
                  h
                );
              case gt:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    percentVisible: t.percentVisible,
                    percentOfViewportOccupied: t.percentOfViewportOccupied,
                    sizesInfo: t.sizesInfo || {},
                  }
                );
              case bt:
                (i = kn(e.controls, "playState")),
                  e.controls.playState !== Me &&
                    (i.playState = e.controls.playState);
                var m = _(e),
                  g = b(e);
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    controls: (0, c.Z)(
                      (0, c.Z)({}, i),
                      {},
                      { isPosterShown: !0 }
                    ),
                    tracks: [].concat((0, k.Z)(g), [
                      (0, c.Z)((0, c.Z)({}, m), {}, { isBuffering: !1 }),
                    ]),
                  }
                );
              case It:
                var T =
                  void 0 === e.dataUsageBytes
                    ? t.bytes
                    : e.dataUsageBytes + t.bytes;
                return (0, c.Z)((0, c.Z)({}, e), {}, { dataUsageBytes: T });
              case _t:
                var E = e.liveClickthroughClicked || 0;
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { liveClickthroughClicked: 1 + E }
                );
              case Pt:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { pipState: Ve }
                    ),
                  }
                );
              case St:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { pipState: xe }
                    ),
                  }
                );
              case kt:
                return (
                  (i = kn(e.controls, "pipState")),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    { inPiPMode: t.inPiPMode, controls: i }
                  )
                );
              case qe:
                return t.playbackRate <= 0 || t.playbackRate === e.playbackRate
                  ? e
                  : ((i = (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { playbackRate: t.playbackRate }
                    )),
                    (0, c.Z)((0, c.Z)({}, e), {}, { controls: i }));
              case Qe:
                return (
                  (i = kn(e.controls, "playbackRate")),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    { playbackRate: t.playbackRate, controls: i }
                  )
                );
              case ze:
                return t.level === e.qualityLevel
                  ? e
                  : ((i = (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { requestedQualityLevel: t.level }
                    )),
                    (0, c.Z)((0, c.Z)({}, e), {}, { controls: i }));
              case Xe:
                return (
                  (i = kn(e.controls, "requestedQualityLevel")),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    { qualityLevel: t.level, controls: i }
                  )
                );
              default:
                return e;
            }
          },
          function (e, t) {
            switch (t.type) {
              case Di:
                return en(e, {
                  durationMs: t.durationMs,
                  currentTimeMs: t.currentTimeMs,
                  absoluteTimeMs: t.absoluteTimeMs,
                  hasCaptions: t.hasCaptions,
                  currentVariantIndex: t.currentVariantIndex,
                  videoHeight: t.videoHeight,
                  videoWidth: t.videoWidth,
                });
              case Ge:
                return (0, c.Z)(
                  (0, c.Z)(
                    {},
                    $i(e, function (e) {
                      return (0,
                      c.Z)((0, c.Z)({}, e), {}, { playbackCompleted: !1 });
                    })
                  ),
                  {},
                  { tracksFinished: !1 }
                );
              case Fi:
                var i,
                  n =
                    (null == e || null === (i = e.features) || void 0 === i
                      ? void 0
                      : i.web_video_playback_rate_enabled) &&
                    (function (e) {
                      var t = _(e);
                      return (
                        !!t &&
                        "content" === t.displayType &&
                        "gif" !== t.contentType &&
                        !t.isLive &&
                        !e.impressionId
                      );
                    })(e);
                return en(e, { playerReady: !0, playbackRateSupported: n });
              case Ui:
                return en(e, { rotation: t.rotation });
              case Ji:
                var r = t.metadata,
                  a = e;
                return r && (a = en(a, { metadata: r })), a;
              case Ki:
                var s = t.currentNtpTime,
                  o = t.id3Json.ntp,
                  l = e;
                return (
                  o &&
                    (l = en(l, {
                      liveLatencyMs: 1e3 * (s - o),
                      id3NtpTime: o,
                    })),
                  l
                );
              case ji:
                var d = t.resolutions,
                  u = e;
                return d && (u = en(u, { availableResolutions: d })), u;
              case Qi:
                return en(e, { currentBitrate: t.bitrate });
              case Yi:
                return en(e, { isBuffering: !0 });
              case qi:
                return en(e, { isBuffering: !1 });
              case xi:
                return tn(e, !0);
              case Vi:
                var h = $i(e, function (e) {
                  return (0,
                  c.Z)((0, c.Z)({}, e), {}, { playbackCompleted: !0 });
                });
                return tn(h);
              case zi:
                return en(e, { textCues: t.cues });
              default:
                return e;
            }
          },
          function (e, t) {
            switch (t.type) {
              case oi:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { initiallyMutedCaptions: t.initiallyMutedCaptions }
                );
              case bn:
                return e.isPlaying
                  ? e
                  : (0, c.Z)(
                      (0, c.Z)({}, e),
                      {},
                      {
                        isPreview: !0,
                        controls: (0, c.Z)(
                          (0, c.Z)({}, e.controls),
                          {},
                          { muteState: Oe }
                        ),
                      }
                    );
              case Pn:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    isPreview: !0,
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { muteState: Oe }
                    ),
                  }
                );
              case Fe:
              case He:
              case Ye:
              case et:
              case st:
              case gn:
                if (!e.isPreview) return e;
                var i = e.tracks.find(function (t) {
                  return t.id === e.currentTrackId;
                });
                if (!i) return e;
                var n = "gif" === i.contentType ? void 0 : Ze;
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    isPreview: !1,
                    controls: (0, c.Z)(
                      (0, c.Z)({}, e.controls),
                      {},
                      { muteState: n }
                    ),
                  }
                );
              default:
                return e;
            }
          },
          function (e, t) {
            var i, n, r;
            switch (t.type) {
              case pi:
                var a = parseInt(e.features.fatalErrorRetryMax, 10),
                  s = isNaN(a) ? Ai.errorInfo.retryMax : a;
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    errorInfo: (0, c.Z)(
                      (0, c.Z)({}, e.errorInfo),
                      {},
                      { retryMax: s }
                    ),
                  }
                );
              case li:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    error: void 0,
                    errorInfo: (0, c.Z)(
                      (0, c.Z)({}, e.errorInfo),
                      {},
                      { autoRetry: !1, canRetry: !1 }
                    ),
                  }
                );
              case bi:
                var o,
                  l = t.thrownError,
                  d = Ri(l, e);
                return (
                  (l.message !== he && l.message !== le) ||
                    (o = { copyrightHolder: l.copyrightHolder }),
                  (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    {
                      error: l.message,
                      errorData: o,
                      errorInfo: (0, c.Z)((0, c.Z)({}, e.errorInfo), d),
                    }
                  )
                );
              case gi:
                var u = t.thrownError,
                  h = Jt(e.mediaAvailability),
                  p = h ? new Error(h) : u,
                  v = Ri(p, e);
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    error: p.message,
                    errorInfo: (0, c.Z)((0, c.Z)({}, e.errorInfo), v),
                  }
                );
              case Ei:
                return (
                  (n = e.controls)[(r = "playbackRate")],
                  (i = (0, wt.Z)(n, [r].map(Lt.Z))),
                  (0, c.Z)((0, c.Z)({}, e), {}, { controls: i })
                );
              case _i:
                return (
                  (i = (0, c.Z)(
                    (0, c.Z)({}, e.controls),
                    {},
                    { requestedQualityLevel: -1 }
                  )),
                  (0, c.Z)((0, c.Z)({}, e), {}, { controls: i })
                );
              case Pi:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    error: void 0,
                    errorInfo: (0, c.Z)(
                      (0, c.Z)({}, e.errorInfo),
                      {},
                      { autoRetry: !1, canRetry: !1 }
                    ),
                  }
                );
              case ki:
                var f = new Error(pe);
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    error: f.message,
                    errorInfo: (0, c.Z)(
                      (0, c.Z)({}, e.errorInfo),
                      {},
                      { autoRetry: Li(f), canRetry: wi(f) }
                    ),
                  }
                );
              default:
                return e;
            }
          },
          function (e, t) {
            return t.type === En
              ? (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    fullscreen: (0, c.Z)(
                      (0, c.Z)({}, e.fullscreen),
                      {},
                      { isFullscreen: t.isFullscreen }
                    ),
                  }
                )
              : e;
          },
          function (e, t) {
            switch (t.type) {
              case oi:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { isPrecacheEnabled: t.precache }
                );
              case Wi:
                var i;
                if (
                  null == e || null === (i = e.features) || void 0 === i
                    ? void 0
                    : i.web_video_smart_buffering_enabled
                ) {
                  var n = void 0 === e.bufferingStatus ? nn : e.bufferingStatus;
                  return (0, c.Z)(
                    (0, c.Z)({}, e),
                    {},
                    {
                      bufferingStatus: n,
                      maximumBufferLength: void 0,
                      targetDuration: void 0,
                    }
                  );
                }
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { maximumBufferLength: void 0, targetDuration: void 0 }
                );
              case on:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  {
                    bufferingStatus: t.bufferingStatus,
                    maximumBufferLength:
                      void 0 !== t.maximumBufferLength
                        ? t.maximumBufferLength
                        : e.maximumBufferLength,
                  }
                );
              case dn:
                var r;
                return t.maximumBufferLength === e.maximumBufferLength
                  ? e
                  : (0, c.Z)(
                      (0, c.Z)({}, e),
                      {},
                      {
                        bufferingStatus:
                          null != e &&
                          null !== (r = e.features) &&
                          void 0 !== r &&
                          r.web_video_smart_buffering_enabled
                            ? rn
                            : void 0,
                        maximumBufferLength: t.maximumBufferLength,
                      }
                    );
              case ln:
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { targetDuration: t.targetDuration }
                );
              default:
                return e;
            }
          },
        ],
        Rn = "TEARDOWN_PLAYER",
        An = function () {
          var e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : wn,
            t = arguments.length > 1 ? arguments[1] : void 0,
            i = arguments.length > 2 ? arguments[2] : void 0;
          return i.reduce(function (e, i) {
            return i(e, t);
          }, e);
        },
        Mn = {},
        On = {},
        Zn = i(71002);
      const Nn = {
        BROADCAST_EVENT_ASSOCIATION_UPDATED: "broadcastEventAssociationUpdated",
        FULLSCREEN_ENTERED: "fullscreenEntered",
        FULLSCREEN_EXITED: "fullscreenExited",
        HLSJS_INSTANTIATED: "hlsJsInstantiated",
        GEOBLOCK_ERROR: "geoblockError",
        LIVE_ENDED: "liveEnded",
        LIVE_STARTED: "liveStarted",
        LIVE_CLICKTHROUGH: "liveClickthrough",
        MUTE: "mute",
        NO_COOKIES_ERROR: "noCookiesError",
        PAUSE: "pause",
        PICTURE_IN_PICTURE_ENTERED: "pictureInPictureEntered",
        PICTURE_IN_PICTURE_EXITED: "pictureInPictureExited",
        PLAY: "play",
        PLAYBACK_COMPLETE: "playbackComplete",
        READY: "ready",
        UNMUTE: "unmute",
      };
      var Dn,
        Vn =
          ((Dn = {}),
          (0, Mi.Z)(Dn, Wi, Nn.HLSJS_INSTANTIATED),
          (0, Mi.Z)(Dn, Fi, Nn.READY),
          (0, Mi.Z)(Dn, Vi, Nn.PLAYBACK_COMPLETE),
          (0, Mi.Z)(Dn, Je, Nn.PAUSE),
          (0, Mi.Z)(Dn, Ge, Nn.PLAY),
          Dn),
        xn = {},
        Fn = (function () {
          function e(t) {
            var i = this;
            (0, n.Z)(this, e),
              (this.onNativeFullscreenBegin = function () {
                i.setFullscreen(!0);
              }),
              (this.onNativeFullscreenEnd = function () {
                i.setFullscreen(!1);
              }),
              (this.onFullscreenChanged = function () {
                var e =
                  (document.fullscreenElement ||
                    document.webkitFullscreenElement ||
                    document.mozFullScreenElement ||
                    document.msFullscreenElement) === i.fullscreenTarget;
                e ||
                  ((i.fullscreenTarget = void 0), i.removeDocumentListeners()),
                  i.setFullscreen(e);
              }),
              (this.expand = function (e, t, n) {
                t &&
                  ((i.expandTimeout = setTimeout(function () {
                    i.setFullscreen(!1);
                  }, 1e3)),
                  i.fullscreenTarget &&
                    (i.fullscreenTarget.removeEventListener(
                      "touchstart",
                      i._swipeStart
                    ),
                    i.fullscreenTarget.removeEventListener(
                      "transitionend",
                      i._fullscreenTransitionEnd
                    ),
                    i.setFullscreen(!1)),
                  (i.fullscreenTarget = t),
                  (i.playerId = e),
                  i.addDocumentListeners(),
                  t.requestFullscreen
                    ? t.requestFullscreen()
                    : t.mozRequestFullScreen
                    ? t.mozRequestFullScreen()
                    : t.webkitRequestFullscreen
                    ? t.webkitRequestFullscreen()
                    : t.msRequestFullscreen
                    ? t.msRequestFullscreen()
                    : t.webkitEnterFullscreen
                    ? (i.addElementListeners(t), t.webkitEnterFullscreen())
                    : null != n && n.webkitEnterFullscreen
                    ? ((i.fullscreenTarget = n),
                      i.addElementListeners(n),
                      n.webkitEnterFullscreen())
                    : (i.removeDocumentListeners(),
                      i.removeElementListeners(),
                      (i.nonFullscreenStyle = (0, c.Z)({}, t.style)),
                      (i.nonFullscreenPosition = t.getBoundingClientRect()),
                      (t.style.position = "fixed"),
                      (t.style.width = "".concat(
                        i.nonFullscreenPosition.right -
                          i.nonFullscreenPosition.left,
                        "px"
                      )),
                      (t.style.height = "".concat(
                        i.nonFullscreenPosition.bottom -
                          i.nonFullscreenPosition.top,
                        "px"
                      )),
                      (t.style.top = "".concat(
                        i.nonFullscreenPosition.top,
                        "px"
                      )),
                      (t.style.left = "".concat(
                        i.nonFullscreenPosition.left,
                        "px"
                      )),
                      (t.style.zIndex = "100"),
                      window.requestAnimationFrame(function () {
                        (t.style.transition =
                          "width 0.25s, height 0.25s, top 0.25s, left 0.25s"),
                          (t.style.width = "100%"),
                          (t.style.height = "100%"),
                          (t.style.top = "0"),
                          (t.style.left = "0"),
                          t.addEventListener(
                            "transitionend",
                            i._fullscreenTransitionEnd
                          );
                      })));
              }),
              (this.shrink = function (e) {
                e === i.playerId &&
                  (document.exitFullscreen
                    ? document.exitFullscreen()
                    : document.mozCancelFullScreen
                    ? document.mozCancelFullScreen()
                    : document.webkitExitFullscreen
                    ? document.webkitExitFullscreen()
                    : document.msExitFullscreen
                    ? document.msExitFullscreen()
                    : i.fullscreenTarget.webkitExitFullscreen
                    ? i.fullscreenTarget.webkitExitFullscreen()
                    : ((i.fullscreenTarget.style.width = "".concat(
                        i.nonFullscreenPosition.right -
                          i.nonFullscreenPosition.left,
                        "px"
                      )),
                      (i.fullscreenTarget.style.height = "".concat(
                        i.nonFullscreenPosition.bottom -
                          i.nonFullscreenPosition.top,
                        "px"
                      )),
                      (i.fullscreenTarget.style.top = "".concat(
                        i.nonFullscreenPosition.top,
                        "px"
                      )),
                      (i.fullscreenTarget.style.left = "".concat(
                        i.nonFullscreenPosition.left,
                        "px"
                      )),
                      (i.fullscreenTarget.style.transition =
                        "width 0.25s, height 0.25s, top 0.25s, left 0.25s"),
                      i.fullscreenTarget.addEventListener(
                        "transitionend",
                        i._shrinkTransitionEnd
                      ),
                      i.fullscreenTarget.removeEventListener(
                        "touchstart",
                        i._swipeStart
                      )));
              }),
              (this._swipeStart = function (e) {
                i.addSwipeListeners(), (i.touchStart = e.touches[0]);
              }),
              (this._swipeMove = function (e) {
                e.preventDefault();
                var t = e.touches[0].pageY - i.touchStart.pageY;
                i.swipeVector = Math.abs(t);
                var n =
                  (t / i.swipeVector) *
                  Math.min(
                    i.swipeVector,
                    ((i.swipeVector /
                      (i.swipeVector +
                        (3 * i.fullscreenTarget.clientHeight) / 4)) *
                      i.fullscreenTarget.clientHeight *
                      1) /
                      2
                  );
                i.fullscreenTarget.style.top = "".concat(n, "px");
              }),
              (this._swipeEnd = function () {
                i.removeSwipeListeners(),
                  i.swipeVector > i.fullscreenTarget.clientHeight / 4
                    ? i.shrink(i.playerId)
                    : (i.fullscreenTarget.style.top = "0");
              }),
              (this._fullscreenTransitionEnd = function () {
                (i.fullscreenTarget.style.transition = ""),
                  i.fullscreenTarget.removeEventListener(
                    "transitionend",
                    i._fullscreenTransitionEnd
                  ),
                  i.fullscreenTarget.addEventListener(
                    "touchstart",
                    i._swipeStart
                  ),
                  i.setFullscreen(!0);
              }),
              (this._shrinkTransitionEnd = function () {
                i.fullscreenTarget.removeEventListener(
                  "transitionend",
                  i._shrinkTransitionEnd
                ),
                  (i.fullscreenTarget.style.transition = ""),
                  (i.fullscreenTarget.style.position =
                    i.nonFullscreenStyle.position),
                  (i.fullscreenTarget.style.width = i.nonFullscreenStyle.width),
                  (i.fullscreenTarget.style.height =
                    i.nonFullscreenStyle.height),
                  (i.fullscreenTarget.style.top = i.nonFullscreenStyle.top),
                  (i.fullscreenTarget.style.left = i.nonFullscreenStyle.left),
                  (i.fullscreenTarget.style.zIndex =
                    i.nonFullscreenStyle.zIndex),
                  i.setFullscreen(!1),
                  (i.fullscreenTarget = void 0);
              }),
              (this.fullscreenTarget = void 0),
              (this.playerId = void 0),
              (this.onChange = t),
              (this.isFullscreen = !1);
          }
          return (
            (0, r.Z)(e, [
              {
                key: "addDocumentListeners",
                value: function () {
                  document.addEventListener(
                    "webkitfullscreenchange",
                    this.onFullscreenChanged
                  ),
                    document.addEventListener(
                      "mozfullscreenchange",
                      this.onFullscreenChanged
                    ),
                    document.addEventListener(
                      "MSFullscreenChange",
                      this.onFullscreenChanged
                    ),
                    document.addEventListener(
                      "fullscreenchange",
                      this.onFullscreenChanged
                    );
                },
              },
              {
                key: "removeDocumentListeners",
                value: function () {
                  document.removeEventListener(
                    "webkitfullscreenchange",
                    this.onFullscreenChanged
                  ),
                    document.removeEventListener(
                      "mozfullscreenchange",
                      this.onFullscreenChanged
                    ),
                    document.removeEventListener(
                      "MSFullscreenChange",
                      this.onFullscreenChanged
                    ),
                    document.removeEventListener(
                      "fullscreenchange",
                      this.onFullscreenChanged
                    );
                },
              },
              {
                key: "addSwipeListeners",
                value: function () {
                  document.addEventListener("touchend", this._swipeEnd),
                    document.addEventListener("touchmove", this._swipeMove);
                },
              },
              {
                key: "addElementListeners",
                value: function (e) {
                  e.addEventListener(
                    "webkitbeginfullscreen",
                    this.onNativeFullscreenBegin
                  ),
                    e.addEventListener(
                      "webkitendfullscreen",
                      this.onNativeFullscreenEnd
                    );
                },
              },
              {
                key: "removeElementListeners",
                value: function () {
                  var e = this.fullscreenTarget;
                  e &&
                    (e.removeEventListener(
                      "webkitbeginfullscreen",
                      this.onNativeFullscreenBegin
                    ),
                    e.removeEventListener(
                      "webkitendfullscreen",
                      this.onNativeFullscreenEnd
                    ),
                    e.removeEventListener(
                      "transitionend",
                      this._fullscreenTransitionEnd
                    ),
                    e.removeEventListener(
                      "transitionend",
                      this._shrinkTransitionEnd
                    ));
                },
              },
              {
                key: "removeSwipeListeners",
                value: function () {
                  document.removeEventListener("touchend", this._swipeEnd),
                    document.removeEventListener("touchmove", this._swipeMove);
                },
              },
              {
                key: "setFullscreen",
                value: function (e) {
                  clearTimeout(this.expandTimeout),
                    this.onChange(this.playerId, e),
                    e ||
                      (this.cleanup(),
                      (this.fullscreenTarget = void 0),
                      (this.playerId = void 0));
                },
              },
              {
                key: "cleanup",
                value: function () {
                  clearTimeout(this.expandTimeout),
                    this.removeDocumentListeners(),
                    this.removeElementListeners(),
                    this.removeSwipeListeners();
                },
              },
            ]),
            e
          );
        })(),
        Un = (i(80939), "volume"),
        Bn = "captions",
        Wn = "ENABLED",
        Hn = "DISABLED";
      function Gn(e) {
        Q(Bn, e);
      }
      var Jn = sn,
        Kn = nn,
        jn = an,
        Yn = function (e, t) {
          Object.keys(t).forEach(function (i) {
            i = parseInt(i, 10);
            var n = (null == t ? void 0 : t[i]) || {},
              r = n.bufferingStatus,
              a = n.targetDuration;
            r !== Jn &&
              void 0 !== r &&
              r !== jn &&
              a &&
              e.dispatch(cn(i, "BUFFERING_REQUESTED", 3 * a));
          });
        },
        qn = [
          function (e) {
            return function (t) {
              return function (i) {
                switch (i.type) {
                  case oi:
                    Mn[i.playerId] = function () {
                      return "function" == typeof i.adProvider
                        ? i.adProvider()
                        : {};
                    };
                    break;
                  case Rn:
                    delete Mn[i.playerId];
                    break;
                  case pi:
                    var n,
                      r = e.getState().players[i.playerId];
                    if (
                      Mn[i.playerId] &&
                      r &&
                      (null === (n = r.errorInfo) ||
                        void 0 === n ||
                        !n.adFailed)
                    ) {
                      var a = Mn[i.playerId]();
                      e.dispatch(
                        (function (e, t) {
                          return { type: mn, playerId: e, adResponse: t };
                        })(i.playerId, a)
                      );
                    }
                }
                return t(i);
              };
            };
          },
          function (e) {
            return function (t) {
              return function (i) {
                switch (i.type) {
                  case bn:
                    var n = Gt(e, i.playerId) || {},
                      r = n.initiallyMutedCaptions,
                      a = n.userSpecifiedCaptions;
                    r && !a && e.dispatch(pt(i.playerId, !1));
                    break;
                  case Fe:
                  case He:
                  case Ye:
                  case et:
                  case st:
                  case gn:
                    var s = Gt(e, i.playerId) || {},
                      o = s.isPreview,
                      c = s.userSpecifiedCaptions;
                    o && !c && e.dispatch(ft(i.playerId, !1));
                }
                return t(i);
              };
            };
          },
          function (e) {
            return function (t) {
              return function (i) {
                if (i.type === Oi) {
                  var n,
                    r = i.feature,
                    a = i.playerId,
                    s = (function (e) {
                      return (function (e) {
                        return J[e] || {};
                      })(e).featureProvider;
                    })(a);
                  return (
                    s && s.getValue
                      ? ((n = s.getValue(r)),
                        e.dispatch(yi(a, (0, Mi.Z)({}, r, n))))
                      : e.dispatch(yi(a, {})),
                    n
                  );
                }
                return t(i);
              };
            };
          },
          function (e) {
            var t = new Fn(function (t, i) {
              e.dispatch(_n(t, i));
            });
            return function (i) {
              return function (n) {
                var r = e.getState().players[n.playerId],
                  a = n.type;
                return (
                  !r ||
                    (a !== gn && a !== Tn) ||
                    (a === gn
                      ? (e.dispatch(_n(n.playerId, !0)),
                        t.expand(n.playerId, n.containerEl, n.videoEl))
                      : t.shrink(n.playerId)),
                  i(n)
                );
              };
            };
          },
          function (e) {
            return function (t) {
              return function (i) {
                switch (i.type) {
                  case oi:
                    switch (
                      (e.dispatch(
                        tt(
                          i.playerId,
                          ((r = parseFloat(z(Un))), isNaN(r) ? 1 : r)
                        )
                      ),
                      (function () {
                        var e,
                          t = z(Bn);
                        if ((e = t) === Wn || e === Hn) return t;
                      })())
                    ) {
                      case Wn:
                        e.dispatch(pt(i.playerId, !0));
                        break;
                      case Hn:
                        e.dispatch(ft(i.playerId, !0));
                    }
                    break;
                  case it:
                    (n = i.volume) >= 0 && null !== n && Q(Un, n);
                    break;
                  case ht:
                    i.isUserSet && Gn(Wn);
                    break;
                  case vt:
                    i.isUserSet && Gn(Hn);
                }
                var n, r;
                return t(i);
              };
            };
          },
          function (e) {
            return function (t) {
              return function (i) {
                var n,
                  r,
                  a,
                  s,
                  o = e.getState().players,
                  c = o[i.playerId],
                  l = c || {},
                  d = l.bufferingStatus,
                  u = l.controls,
                  h = l.isPlaying,
                  p = l.isPrecacheEnabled,
                  v = l.targetDuration,
                  f =
                    null == c || null === (n = c.features) || void 0 === n
                      ? void 0
                      : n.web_video_smart_buffering_enabled;
                switch (i.type) {
                  case Pn:
                  case Be:
                    f && void 0 !== d && Yn(e, o);
                    break;
                  case bn:
                  case Fe:
                    if (f && void 0 !== d) {
                      var y = d === Jn;
                      if (v) {
                        var m = 3 * v;
                        e.dispatch(un(i.playerId, m));
                      }
                      y ||
                        (function (e, t, i) {
                          Object.keys(t).forEach(function (n) {
                            n = parseInt(n, 10);
                            var r = (null == t ? void 0 : t[n]) || {},
                              a = r.bufferingStatus,
                              s = r.controls,
                              o = r.isPlaying,
                              c = void 0 !== a,
                              l = a === Jn,
                              d = a === jn,
                              u =
                                "PLAY_REQUESTED" ===
                                  (null == s ? void 0 : s.playState) || o;
                            !l &&
                              !u &&
                              c &&
                              n !== i &&
                              !d &&
                              e.dispatch(cn(n, Kn, 0));
                          });
                        })(e, o, i.playerId);
                    } else if (v && !p) {
                      var g = 3 * v;
                      e.dispatch(un(i.playerId, g));
                    }
                    break;
                  case on:
                    if (f) {
                      var T,
                        E = i.bufferingStatus === Jn,
                        _ =
                          "PLAY_REQUESTED" ===
                            (null == c ||
                            null === (T = c.controls) ||
                            void 0 === T
                              ? void 0
                              : T.playState) ||
                          (null == c ? void 0 : c.isPlaying);
                      E && _ && Yn(e, o);
                    }
                    break;
                  case ln:
                    if (i.targetDuration && f) {
                      var b =
                        ((r = o),
                        (a = function (e) {
                          var t;
                          return (
                            ((null == e ? void 0 : e.isPlaying) ||
                              "PLAY_REQUESTED" ===
                                (null == e ||
                                null === (t = e.controls) ||
                                void 0 === t
                                  ? void 0
                                  : t.playState)) &&
                            void 0 !==
                              (null == e ? void 0 : e.bufferingStatus) &&
                            (null == e ? void 0 : e.bufferingStatus) !== Jn
                          );
                        }),
                        void 0 !==
                        (s = Object.keys(r).find(function (e) {
                          return a(r[e]);
                        }))
                          ? r[s]
                          : void 0);
                      if (void 0 === b || b.playerId === i.playerId) {
                        var I = 3 * i.targetDuration;
                        e.dispatch(un(i.playerId, I));
                      } else
                        b.playerId !== i.playerId &&
                          e.dispatch(cn(i.playerId, Kn, 0));
                    } else if (i.targetDuration) {
                      var P =
                          "PLAY_REQUESTED" ===
                            (null == u ? void 0 : u.playState) || h,
                        S = p || P ? 3 * i.targetDuration : 0;
                      e.dispatch(un(i.playerId, S));
                    }
                }
                return t(i);
              };
            };
          },
          function (e) {
            return function (t) {
              return function (i) {
                var n, r;
                if (
                  (void 0 !== i.playerId &&
                    ((n = i.playerId),
                    (r = function (e) {
                      e.log("redux", i.type);
                    }),
                    J[n] && r(J[n].errorLogger)),
                  i.type === oi)
                )
                  return (On[i.playerId] = i.analytics), t(i);
                var a = e.getState().players[i.playerId];
                if (!a) return t(i);
                var s = t(i),
                  o = e.getState().players[i.playerId],
                  c = On[i.playerId];
                if (void 0 !== c) {
                  switch (i.type) {
                    case Di:
                    case lt:
                      c.onTickEvent(o);
                      break;
                    case Vi:
                      c.onTrackFinished(a),
                        o.currentTrackId !== a.currentTrackId &&
                          c.onIntendToPlay(o);
                      break;
                    case xi:
                      var l,
                        d = a.tracks.find(function (e) {
                          return e.id === a.currentTrackId;
                        });
                      "ad" !== d.displayType ||
                        d.playbackCompleted ||
                        !a ||
                        (null !== (l = a.errorInfo) &&
                          void 0 !== l &&
                          l.adFailed) ||
                        c.onAdSkip(a),
                        o.currentTrackId !== a.currentTrackId &&
                          c.onIntendToPlay(o);
                      break;
                    case Fe:
                    case bn:
                      c.onIntendToPlay(o);
                      break;
                    case He:
                      c.onReplay(o);
                      break;
                    case it:
                      a.isMuted && !o.isMuted
                        ? c.onUnmute(a)
                        : !a.isMuted && o.isMuted && c.onMute(a);
                      break;
                    case Tt:
                      c.onCtaClick(a);
                      break;
                    case Et:
                      c.onCtaImpression(a);
                      break;
                    case Rn:
                      c.onTeardown(a), delete On[i.playerId];
                      break;
                    case pi:
                      c.onConfigLoaded(o);
                      break;
                    case bi:
                    case gi:
                      var u,
                        h = o.errorInfo,
                        p = h.autoRetry ? h.count : void 0;
                      (u =
                        i.type === bi || i.type === gi
                          ? i.thrownError.message
                          : i.error),
                        c.onError(a, {
                          error_code: i.type,
                          error_message: u,
                          media_details: {
                            media_error: {
                              category: i.type,
                              is_fatal: i.isFatal,
                              message: u,
                              retry_count: p,
                            },
                          },
                        });
                      break;
                    case Qe:
                      var v = a.controls,
                        f = a.playbackRate,
                        y = { newSpeed: o.playbackRate, oldSpeed: f };
                      void 0 !== v.playbackRate &&
                        c.onPlaybackSpeedChange(o, y);
                      break;
                    case Xe:
                      var m = a.controls,
                        g = {
                          oldLevel: a.qualityLevel,
                          newLevel: o.qualityLevel,
                        };
                      void 0 !== m.requestedQualityLevel &&
                        c.onManualQualityLevelChange(o, g);
                  }
                  o &&
                    o.isPlaying !== a.isPlaying &&
                    (o.isPlaying ? c.onPlay(o) : c.onPause(o));
                }
                return s;
              };
            };
          },
          function (e) {
            return function (t) {
              return function (i) {
                var n,
                  r,
                  a = i.playerId,
                  s = i.type,
                  o = e.getState().players[a],
                  c = t(i),
                  l = e.getState().players[a];
                if (a in xn) {
                  var d = o.tracks.find(function (e) {
                      return "content" === e.displayType;
                    }),
                    u = l.tracks.find(function (e) {
                      return "content" === e.displayType;
                    });
                  switch (s) {
                    case gi:
                      i.thrownError.message === ue
                        ? (n = Nn.GEOBLOCK_ERROR)
                        : i.thrownError.message === ve &&
                          (n = Nn.NO_COOKIES_ERROR);
                      break;
                    case it:
                      !o.isMuted && l.isMuted
                        ? (n = Nn.MUTE)
                        : o.isMuted && !l.isMuted && (n = Nn.UNMUTE);
                      break;
                    case ui:
                      if (
                        (void 0 !== d &&
                          void 0 !== u &&
                          (d.isLive && !u.isLive
                            ? (n = Nn.LIVE_ENDED)
                            : !d.isLive && u.isLive && (n = Nn.LIVE_STARTED)),
                        !n &&
                          (o.eventTitle !== l.eventTitle ||
                            o.eventDescription !== l.eventDescription ||
                            o.eventUrl !== l.eventUrl))
                      ) {
                        var h = l.eventDescription,
                          p = l.eventTitle,
                          v = l.eventUrl;
                        (n = Nn.BROADCAST_EVENT_ASSOCIATION_UPDATED),
                          (r = {
                            eventTitle: p,
                            eventDescription: h,
                            eventUrl: v,
                          });
                      }
                      break;
                    case _t:
                      o.liveClickthroughClicked !== l.liveClickthroughClicked &&
                        (n = Nn.LIVE_CLICKTHROUGH);
                      break;
                    case kt:
                      var f = o.inPiPMode,
                        y = l.inPiPMode;
                      !f && y && (n = Nn.PICTURE_IN_PICTURE_ENTERED),
                        f && !y && (n = Nn.PICTURE_IN_PICTURE_EXITED);
                      break;
                    case En:
                      var m = o.fullscreen.isFullscreen,
                        g = l.fullscreen.isFullscreen;
                      !m && g
                        ? (n = Nn.FULLSCREEN_ENTERED)
                        : m && !g && (n = Nn.FULLSCREEN_EXITED);
                      break;
                    case Vi:
                      var T = _(l);
                      (n = Nn.PLAYBACK_COMPLETE),
                        (r = {
                          shouldLoop: T.shouldLoop,
                          tracksFinished: l.tracksFinished,
                        });
                      break;
                    default:
                      n = Vn[s];
                  }
                  !(function (e, t, i) {
                    t in xn[e] &&
                      (0, Zn.Z)(xn[e][t]) &&
                      xn[e][t].forEach(function (e) {
                        "function" == typeof e && e(i);
                      });
                  })(a, n, r),
                    n === Nn.READY &&
                      (function (e, t) {
                        t in xn[e] && delete xn[e][t];
                      })(a, n);
                }
                return c;
              };
            };
          },
          u.$4,
          yn.Z,
        ];
      const Qn = (0, fn.MT)(
        (0, fn.UY)({
          players: function () {
            var e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              t = arguments.length > 1 ? arguments[1] : void 0,
              i =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : Ln;
            if (void 0 !== t.playerId) {
              if (t.type === Rn) {
                var n = (0, c.Z)({}, e);
                return delete n[t.playerId], n;
              }
              var r = e[t.playerId];
              if (t.type === li) {
                if (!r) return e;
                r = (0, c.Z)(
                  (0, c.Z)({}, wn),
                  {},
                  { errorInfo: r.errorInfo, features: r.features }
                );
              }
              var a = An(r, t, i);
              if (void 0 !== a)
                return (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  (0, Mi.Z)({}, t.playerId, a)
                );
            }
            return e;
          },
          hydraExperiences: u.ZP,
          allPlayers: function () {
            var e =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              t = arguments.length > 1 ? arguments[1] : void 0;
            return t.type === Re
              ? (0, c.Z)(
                  (0, c.Z)({}, e),
                  {},
                  { mostRecentBandwidthEst: t.bandwidthEstimate }
                )
              : e;
          },
        }),
        fn.md.apply(void 0, qn)
      );
      var zn = (function () {
        function e(t) {
          var r = this,
            a = t.source,
            s = void 0 === a ? {} : a,
            o = t.videoConfig,
            l = t.domElement,
            p = t.httpClient,
            v = t.twitterAuthedHttpClient,
            y = t.options,
            m = void 0 === y ? {} : y;
          (0, n.Z)(this, e),
            (this.teardown = function () {
              var e;
              r.broadcastUpdater && r.broadcastUpdater.cancelUpdate(),
                r.unsubscribeCalls.forEach(function (e) {
                  e();
                }),
                (r.unsubscribeCalls = []),
                (e = r.id),
                delete xn[e],
                (r.source = void 0),
                (r.session = void 0),
                void 0 !== r.hydraExperienceId &&
                  Qn.dispatch((0, u.Nt)(r.hydraExperienceId)),
                r.video && r.video.teardown(),
                Qn.dispatch(
                  (function (e) {
                    return { type: Rn, playerId: e };
                  })(r.id)
                ),
                (function (e) {
                  delete J[e];
                })(r.id),
                r.logger.clearLogs(),
                r.rejectPlayerReadyPromise();
            }),
            (this.play = function () {
              return (
                r.initiallyMuted
                  ? r.playPreview()
                  : r.playerReadyPromise.then(function () {
                      r._dispatch(Ue(r.id));
                    }),
                r
              );
            }),
            (this.pause = function () {
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(We(r.id));
                }),
                r
              );
            }),
            (this.replay = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: He, playerId: e }));
                }),
                r
              );
            }),
            (this.mute = function () {
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(je(r.id));
                }),
                r
              );
            }),
            (this.unmute = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: Ye, playerId: e }));
                }),
                r
              );
            }),
            (this.scrubToFraction = function (e) {
              return (
                r.playerReadyPromise.then(function () {
                  var t = Qn.getState(),
                    i = r._getPlayerState(t),
                    n = _(i),
                    a = (n && n.durationMs) * (e / 1e3);
                  r._dispatch(ot(r.id, a));
                }),
                r
              );
            }),
            (this.seekTo = function (e) {
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(ot(r.id, e));
                }),
                r
              );
            }),
            (this.setScrubbing = function (e) {
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(
                    (function (e, t) {
                      return { type: at, isScrubbing: t, playerId: e };
                    })(r.id, e)
                  );
                }),
                r
              );
            }),
            (this.setVolume = function (e) {
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(tt(r.id, e));
                }),
                r
              );
            }),
            (this.setQualityLevel = function (e) {
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(
                    (function (e, t) {
                      return { type: ze, level: t, playerId: e };
                    })(r.id, e)
                  );
                }),
                r
              );
            }),
            (this.setPlaybackRate = function (e) {
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(
                    (function (e, t) {
                      return { type: qe, playbackRate: t, playerId: e };
                    })(r.id, e)
                  );
                }),
                r
              );
            }),
            (this.setPlaybackTimeRange = function (e) {
              var t = e.endTimeS,
                i = e.startTimeS;
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  i <= 0 && t >= r.video.getVideoTag().duration
                    ? r._dispatch(((e = r.id), { type: rt, playerId: e }))
                    : r._dispatch(
                        (function (e, t, i) {
                          return {
                            type: nt,
                            startTimeS: t,
                            endTimeS: i,
                            playerId: e,
                          };
                        })(r.id, i, t)
                      );
                }),
                r
              );
            }),
            (this.fullScreen = function (e) {
              var t,
                i,
                n,
                a = e || r.domElement;
              return (
                Qn.dispatch(
                  ((t = r.id),
                  (i = a),
                  (n = r.video.getVideoTag()),
                  { type: gn, playerId: t, containerEl: i, videoEl: n })
                ),
                r
              );
            }),
            (this.exitFullScreen = function () {
              return (
                Qn.dispatch({ playerId: r.id, type: Tn, element: undefined }), r
              );
            }),
            (this.hideControls = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: dt, playerId: e }));
                }),
                r
              );
            }),
            (this.showControls = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: ut, playerId: e }));
                }),
                r
              );
            }),
            (this.skipBy = function (e) {
              return (
                r.playerReadyPromise.then(function () {
                  var t = Qn.getState(),
                    i = r._getPlayerState(t),
                    n = _(i),
                    a = n && n.currentTimeMs / 1e3,
                    s = Number(e) + Number(a);
                  r._dispatch(ot(r.id, s));
                }),
                r
              );
            }),
            (this.playPreview = function () {
              var e =
                arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              return (
                r.playerReadyPromise.then(function () {
                  var t = Qn.getState(),
                    i = (t && t.players && t.players[r.id]) || {},
                    n = i.hasPlaybackStarted;
                  (!i.isPreview && n) || e
                    ? r._dispatch(Ue(r.id))
                    : (r._dispatch(In(r.id)),
                      r.initiallyMuted && (r.initiallyMuted = !1));
                }),
                r
              );
            }),
            (this.pausePreview = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e = Qn.getState();
                  ((e && e.players && e.players[r.id]) || {}).isPreview
                    ? r._dispatch(Sn(r.id))
                    : r._dispatch(We(r.id));
                }),
                r
              );
            }),
            (this.objectFitVideo = function (e) {
              return (
                -1 !== W.indexOf(e) && r.video && (r.video.objectFitVideo = e),
                r
              );
            }),
            (this.toggleCaptions = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e = Qn.getState(),
                    t = e && e.players && e.players[r.id],
                    i = !(!t || !t.areCaptionsShown);
                  r._dispatch(i ? ft(r.id, !0) : pt(r.id, !0));
                }),
                r
              );
            }),
            (this.setCaptionDefaultOffset = function (e) {
              var t = e.bottom;
              r._dispatch(
                (function (e, t) {
                  return {
                    type: mt,
                    offset: { bottom: t.bottom },
                    playerId: e,
                  };
                })(r.id, { bottom: t })
              );
            }),
            (this.togglePiPMode = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e,
                    t = Qn.getState(),
                    i = t && t.players && t.players[r.id],
                    n = !(!i || !i.inPiPMode);
                  r._dispatch(
                    n
                      ? ((e = r.id), { type: St, playerId: e })
                      : (function (e) {
                          return { type: Pt, playerId: e };
                        })(r.id)
                  );
                }),
                r
              );
            }),
            (this.nextTrack = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: xi, playerId: e }));
                }),
                r
              );
            }),
            (this.triggerError = function (e) {
              var t = new Error(e || "synthetic");
              return Qn.dispatch(Ti(r.id, t)), r;
            }),
            (this.reload = function () {
              var e =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : {},
                t = e.autoPlay,
                i = void 0 !== t && t,
                n = e.requestedTimecode;
              r.playerReadyPromise = new Promise(function (e, t) {
                (r.resolvePlayerReadyPromise = e),
                  (r.rejectPlayerReadyPromise = t);
              }).catch(function () {});
              var a = Qn.getState() || { players: {} },
                s = a.players[r.id],
                o = -1;
              if (s) {
                if (void 0 !== n) r.playerOptions.requestedTimecode = n;
                else if (0 === s.currentTrackId) {
                  var l = _(s);
                  o = l.currentTimeMs / 1e3;
                }
                var d = s.isMuted,
                  u = s.isPlaying,
                  h = s.isPreview,
                  p = u || i;
                r.playerReadyPromise.then(function () {
                  h
                    ? p
                      ? r._dispatch(In(r.id))
                      : r._dispatch(Sn(r.id))
                    : (p && r._dispatch(Ue(r.id)), d && r._dispatch(je(r.id)));
                });
              }
              return (
                r.video && r.video.teardownPlayer(),
                Qn.dispatch(
                  r._reloadPlayer(
                    r.id,
                    r.source,
                    r.videoConfig,
                    r.session,
                    r.resolvePlayerReadyPromise,
                    r.rejectPlayerReadyPromise,
                    (0, c.Z)(
                      (0, c.Z)({}, r.playerOptions),
                      {},
                      { reloadTimecode: o }
                    ),
                    r.logger
                  )
                ),
                r
              );
            }),
            (this.on = function (e, t) {
              return (
                Object.keys(Nn).forEach(function (i) {
                  Nn[i] === e &&
                    (function (e, t, i) {
                      void 0 === xn[e] && (xn[e] = {}),
                        void 0 === xn[e][t] && (xn[e][t] = []),
                        xn[e][t].push(i);
                    })(r.id, e, t);
                }),
                r
              );
            }),
            (this.updatePosition = function (e) {
              var t = e.percentOfViewportOccupied,
                i = e.percentVisible,
                n = e.sizesInfo;
              return (
                r.playerReadyPromise.then(function () {
                  r._dispatch(
                    (function (e, t, i, n) {
                      return {
                        type: gt,
                        playerId: e,
                        percentVisible: t,
                        percentOfViewportOccupied: i,
                        sizesInfo: n,
                      };
                    })(r.id, i, t, n)
                  );
                }),
                r
              );
            }),
            (this.callToActionClicked = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: Tt, playerId: e }));
                }),
                r
              );
            }),
            (this.callToActionImpression = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: Et, playerId: e }));
                }),
                r
              );
            }),
            (this.liveClickthroughClicked = function () {
              return (
                r.playerReadyPromise.then(function () {
                  var e;
                  r._dispatch(((e = r.id), { type: _t, playerId: e }));
                }),
                r
              );
            }),
            (this.subscribe = function (e) {
              var t = Qn.getState(),
                i = r._getPlayerState(t),
                n = r._getHydraState(t),
                a = Qn.subscribe(function () {
                  var t = Qn.getState(),
                    a = r._getPlayerState(t),
                    s = r._getHydraState(t);
                  void 0 !== a &&
                    (i !== a || n !== s) &&
                    ((i = a), (n = s), e(a, s));
                });
              return r.unsubscribeCalls.push(a), a;
            }),
            (this.onStoreUpdate = function (e) {
              var t = _(e),
                i = "ad" === (null == t ? void 0 : t.displayType),
                n = e.errorInfo,
                a = n.adFailed,
                s = n.autoRetry,
                o = n.backoffMs,
                c = i && a && !1 !== t.shouldAutoAdvance;
              (s || c) &&
                setTimeout(function () {
                  r.reload();
                }, (c ? 0 : o) || 0);
            }),
            (this.id = e.id),
            (e.id += 1),
            (this.unsubscribeCalls = []),
            (this.source = s),
            (this.videoConfig = o),
            (this.session = { id: d()() }),
            (this.playbackSessionId = m.playbackSessionId),
            (this.initiallyMuted = m.initiallyMuted),
            (this._reloadPlayer = mi),
            (this.playerReadyPromise = new Promise(function (e, t) {
              (r.resolvePlayerReadyPromise = e),
                (r.rejectPlayerReadyPromise = t);
            })
              .then(Promise.resolve())
              .catch(function () {})),
            m.autoplay && this.play(),
            (this.logger = new f(this.id)),
            i.g.VIDEO_PLAYER_DEBUG_ENABLED && (f.debuggingEnabled = !0),
            (function (e, t, i, n, r, a) {
              J[e] = {
                httpClient: t,
                twitterAuthedHttpClient: i,
                errorLogger: n,
                hlsJsDataUsageTracker: r,
                featureProvider: a,
              };
            })(
              this.id,
              new g(new T(p)),
              new g(new T(v || p)),
              this.logger,
              new h(),
              m.featureProvider
            ),
            this.subscribe(this.onStoreUpdate),
            (this.source.type !== Rt.BROADCAST &&
              this.source.type !== Rt.STATIC_BROADCAST &&
              this.source.type !== Rt.AUDIO_SPACE) ||
              (this.hydraExperienceId = m.hydraExperienceId =
                Qn.dispatch((0, u.mC)())),
            (this.options = m);
          var E = -1,
            b = this.playbackSessionId
              ? (function (e) {
                  if (!e)
                    throw new SyntaxError(
                      "Missing parameter: playbackSessionId"
                    );
                  var t = q.find(function (t) {
                    return t.playbackSessionId === e;
                  });
                  return (
                    (q = q.filter(function (t) {
                      return t.playbackSessionId !== e;
                    })),
                    t
                  );
                })(this.playbackSessionId)
              : void 0;
          b &&
            ((this.options.videoEl = m.videoEl || b.videoEl),
            (E = b.reloadTimecode));
          var I = this.options,
            P = I.featureProvider,
            S = I.includeBroadcastEventAssociation,
            k = I.initiallyMutedCaptions,
            C = I.intentToPlayTime,
            w = I.maxLoopCount,
            L = I.maxLoopingThresholdSec,
            R = I.precache,
            A = I.promotedContext,
            M = I.requestedTimecode,
            O = I.shouldCapBitrate,
            Z = I.showGeolocationPrompt;
          (this.playerOptions = {
            featureProvider: P,
            includeBroadcastEventAssociation: S,
            initiallyMutedCaptions: k,
            intentToPlayTime: C,
            maxLoopCount: w,
            maxLoopingThresholdSec: L,
            precache: R,
            promotedContext: A,
            reloadTimecode: E,
            requestedTimecode: M,
            shouldCapBitrate: O,
            showGeolocationPrompt: Z,
          }),
            Qn.dispatch(
              (function (e, t, i, n, r, a, s, o) {
                var c =
                    arguments.length > 8 && void 0 !== arguments[8]
                      ? arguments[8]
                      : {},
                  l = arguments.length > 9 ? arguments[9] : void 0;
                return function (d) {
                  return (
                    d(
                      ci(
                        e,
                        t,
                        n,
                        r,
                        a,
                        i,
                        c.promotedContext,
                        c.initiallyMutedCaptions,
                        c.intentToPlayTime,
                        c.precache
                      )
                    ),
                    ri(
                      t,
                      i,
                      ni(
                        d,
                        K(e),
                        j(e),
                        e,
                        c.showGeolocationPrompt,
                        c.includeBroadcastEventAssociation,
                        l
                      ),
                      c
                    )
                      .then(function (t) {
                        if ((d(vi(e, t)), s(), xt(t))) {
                          var i = t.source.id,
                            n = new Ft(
                              d,
                              j(e),
                              e,
                              i,
                              c.includeBroadcastEventAssociation
                            );
                          return (
                            n.queueUpdate(t.isLive).catch(function (t) {
                              d(Ii(e, t));
                            }),
                            n
                          );
                        }
                      })
                      .catch(function (t) {
                        d(Ii(e, t)), o();
                      })
                  );
                };
              })(
                this.id,
                s,
                o,
                this.session,
                m.analytics,
                m.adProvider,
                this.resolvePlayerReadyPromise,
                this.rejectPlayerReadyPromise,
                this.playerOptions,
                this.logger
              )
            ).then(function (e) {
              r.broadcastUpdater = e;
            }),
            l && this.attach(l);
        }
        return (
          (0, r.Z)(e, [
            {
              key: "attach",
              value: function (e) {
                this.video ||
                  ((this.domElement = e),
                  (this.video = new vn(
                    this.domElement,
                    this.id,
                    Qn,
                    this.reload,
                    this.logger,
                    this.options
                  )));
              },
            },
            {
              key: "_getPlayerState",
              value: function (e) {
                if (e.players) return e.players[this.id];
              },
            },
            {
              key: "_getHydraState",
              value: function (e) {
                if (void 0 !== this.hydraExperienceId && e.hydraExperiences)
                  return e.hydraExperiences[this.hydraExperienceId];
              },
            },
            {
              key: "_dispatch",
              value: function (e) {
                var t = Qn.getState();
                this._getPlayerState(t)
                  ? Qn.dispatch(e)
                  : this.triggerError(Te);
              },
            },
          ]),
          e
        );
      })();
      zn.id = 0;
      const Xn = zn;
      var $n = { showControls: !0, promotedContext: {} };
      var er = i(45697),
        tr = i.n(er);
      tr().string,
        tr().arrayOf(tr().element),
        tr().func,
        tr().object,
        tr().bool,
        tr().string,
        tr().oneOf(["media_entity", "gif", "vmap", "broadcast"]),
        tr().bool,
        tr().object,
        tr().node,
        tr().shape({
          objectFitVideo: tr().oneOf(W),
          playerHandlesRotations: tr().bool,
        }),
        tr().number,
        tr().bool,
        tr().string,
        tr().shape({ getValue: tr().func }),
        tr().bool,
        tr().object,
        tr().bool,
        tr().bool,
        tr().bool,
        tr().instanceOf(Date),
        tr().string,
        tr().bool,
        tr().number,
        tr().object,
        tr().string,
        tr().string,
        tr().bool,
        tr().object,
        tr().string,
        tr().string,
        tr().func,
        tr().bool,
        tr().bool,
        tr().bool,
        tr().object,
        tr().arrayOf(tr().shape({ src: tr().string, type: tr().string })),
        tr().object,
        tr().object,
        tr().oneOfType([tr().string, tr().number]),
        tr().string;
      var ir = {
          base: {
            height: "100%",
            position: "relative",
            transform: "translateZ(0)",
            width: "100%",
          },
          wrapper: { height: "100%", position: "absolute", width: "100%" },
        },
        nr = (function (e) {
          (0, a.Z)(i, e);
          var t = (0, s.Z)(i);
          function i(e) {
            var r, a, s, o, l, d, u, h, p;
            return (
              (0, n.Z)(this, i),
              ((r = t.call(this, e))._setVideoRef = function (e) {
                e && r.videoPlayer.attach(e);
              }),
              (r._setContainerRef = function (e) {
                r.containerDomElement = e;
              }),
              (r._renderCustomOverlay = function () {
                if (r.props.customOverlay) return r.props.customOverlay;
              }),
              (r.videoPlayer =
                ((a = {
                  source: r.props.videoId,
                  videoConfig: {
                    contentId: r.props.contentId,
                    contentType: r.props.contentType,
                    cta: r.props.cta,
                    durationMs: r.props.durationMs,
                    viewCount: r.props.viewCount,
                    expandedUrl: r.props.expandedUrl,
                    eventId: r.props.eventId,
                    mediaAvailability: r.props.mediaAvailability,
                    publisherId: r.props.publisherId,
                    poster: r.props.poster,
                    loop: r.props.loop,
                    shouldLoadTranslations: r.props.shouldLoadTranslations,
                    variants: r.props.variants,
                    viewCountGraphData: r.props.viewCountGraphData,
                    vmapUrl: r.props.vmapUrl,
                  },
                  httpClient: r.props.httpClient,
                  twitterAuthedHttpClient: r.props.twitterAuthedHttpClient,
                  options: {
                    accessibilityLabel: r.props.accessibilityLabel,
                    additionalBadges: r.props.additionalBadges,
                    autoplay: r.props.autoplay,
                    adProvider: r.props.adProvider,
                    analytics: r.props.analytics,
                    enablePiP: r.props.enablePiP,
                    enableVideoPlayerCaptionRendering:
                      r.props.enableVideoPlayerCaptionRendering,
                    featureProvider: r.props.featureProvider,
                    hlsjsVersion: r.props.hlsjsVersion,
                    includeBroadcastEventAssociation:
                      r.props.includeBroadcastEventAssociation,
                    initiallyMuted: r.props.initiallyMuted,
                    initiallyMutedCaptions: r.props.initiallyMutedCaptions,
                    intentToPlayTime: r.props.intentToPlayTime,
                    language: r.props.language,
                    maxLoopCount: r.props.maxLoopCount,
                    maxLoopingThresholdSec: r.props.maxLoopingThresholdSec,
                    objectFitVideo: r.props.displayOptions.objectFitVideo,
                    playbackSessionId: r.props.playbackSessionId,
                    playerHandlesRotations:
                      r.props.displayOptions.playerHandlesRotations,
                    precache: r.props.precache,
                    promotedContext: r.props.promotedContext,
                    requestedTimecode: r.props.requestedTimecode,
                    showControls: !1,
                    showGeolocationPrompt: r.props.geolocationPrompt,
                    shouldCapBitrate: r.props.shouldCapBitrate,
                    shouldRetryAutoplayMuted: r.props.shouldRetryAutoplayMuted,
                    videoEl: r.props.videoEl,
                  },
                }),
                (s = a.domElement),
                (o = a.source),
                (l = a.videoConfig),
                (d = a.httpClient),
                (u = a.twitterAuthedHttpClient),
                (h = a.options),
                (p = void 0 === h ? {} : h),
                new Xn({
                  videoConfig: l,
                  source: o,
                  domElement: s,
                  httpClient: d,
                  twitterAuthedHttpClient: u,
                  options: (0, c.Z)((0, c.Z)({}, $n), p),
                }))),
              r.props.setPlayerApi && r.props.setPlayerApi(r.videoPlayer),
              r
            );
          }
          return (
            (0, r.Z)(i, [
              {
                key: "componentDidUpdate",
                value: function (e) {
                  var t = this.props.requestedTimecode;
                  e.requestedTimecode !== t && t && this.videoPlayer.seekTo(t);
                },
              },
              {
                key: "componentWillUnmount",
                value: function () {
                  try {
                    this.videoPlayer.teardown();
                  } catch (e) {}
                },
              },
              {
                key: "render",
                value: function () {
                  return o.createElement(
                    "div",
                    {
                      "data-testid": "videoComponent",
                      ref: this._setContainerRef,
                      style: ir.base,
                    },
                    o.createElement("div", {
                      ref: this._setVideoRef,
                      style: ir.wrapper,
                    }),
                    this._renderCustomOverlay()
                  );
                },
              },
            ]),
            i
          );
        })(o.PureComponent);
      (nr.defaultProps = { displayOptions: {}, precache: !0, variants: [] }),
        (nr.propTypes = {});
      var rr = nr;
    },
    26166: (e, t, i) => {
      var n = i(6310);
      e.exports = function (e, t) {
        for (var i = n(e), r = new t(i), a = 0; a < i; a++) r[a] = e[i - a - 1];
        return r;
      };
    },
    16134: (e, t, i) => {
      var n = i(6310),
        r = i(68700),
        a = RangeError;
      e.exports = function (e, t, i, s) {
        var o = n(e),
          c = r(i),
          l = c < 0 ? o + c : c;
        if (l >= o || l < 0) throw new a("Incorrect index");
        for (var d = new t(o), u = 0; u < o; u++) d[u] = u === l ? s : e[u];
        return d;
      };
    },
    83127: (e) => {
      e.exports =
        "function" == typeof Bun && Bun && "string" == typeof Bun.version;
    },
    86761: (e, t, i) => {
      var n = i(68844),
        r = i(10509),
        a = i(48999),
        s = i(36812),
        o = i(96004),
        c = i(97215),
        l = Function,
        d = n([].concat),
        u = n([].join),
        h = {},
        p = function (e, t, i) {
          if (!s(h, t)) {
            for (var n = [], r = 0; r < t; r++) n[r] = "a[" + r + "]";
            h[t] = l("C,a", "return new C(" + u(n, ",") + ")");
          }
          return h[t](e, i);
        };
      e.exports = c
        ? l.bind
        : function (e) {
            var t = r(this),
              i = t.prototype,
              n = o(arguments, 1),
              s = function () {
                var i = d(n, o(arguments));
                return this instanceof s ? p(t, i.length, i) : t.apply(e, i);
              };
            return a(i) && (s.prototype = i), s;
          };
    },
    8552: (e, t, i) => {
      var n,
        r = i(19037),
        a = i(61735),
        s = i(69985),
        o = i(83127),
        c = i(30071),
        l = i(96004),
        d = i(21500),
        u = r.Function,
        h =
          /MSIE .\./.test(c) ||
          (o &&
            ((n = r.Bun.version.split(".")).length < 3 ||
              ("0" === n[0] && (n[1] < 3 || ("3" === n[1] && "0" === n[2])))));
      e.exports = function (e, t) {
        var i = t ? 2 : 1;
        return h
          ? function (n, r) {
              var o = d(arguments.length, 1) > i,
                c = s(n) ? n : u(n),
                h = o ? l(arguments, i) : [],
                p = o
                  ? function () {
                      a(c, this, h);
                    }
                  : c;
              return t ? e(p, r) : e(p);
            }
          : e;
      };
    },
    63975: (e, t, i) => {
      i(79989)({ target: "Array", stat: !0 }, { isArray: i(92297) });
    },
    42227: (e, t, i) => {
      var n = i(79989),
        r = i(68844),
        a = Date,
        s = r(a.prototype.getTime);
      n(
        { target: "Date", stat: !0 },
        {
          now: function () {
            return s(new a());
          },
        }
      );
    },
    30024: (e, t, i) => {
      var n = i(68844),
        r = i(11880),
        a = Date.prototype,
        s = "Invalid Date",
        o = n(a.toString),
        c = n(a.getTime);
      String(new Date(NaN)) !== s &&
        r(a, "toString", function () {
          var e = c(this);
          return e == e ? o(this) : s;
        });
    },
    41517: (e, t, i) => {
      var n = i(79989),
        r = i(86761);
      n(
        { target: "Function", proto: !0, forced: Function.bind !== r },
        { bind: r }
      );
    },
    84254: (e, t, i) => {
      i(35405)("iterator");
    },
    24224: (e, t, i) => {
      var n = i(26166),
        r = i(54872),
        a = r.aTypedArray,
        s = r.exportTypedArrayMethod,
        o = r.getTypedArrayConstructor;
      s("toReversed", function () {
        return n(a(this), o(this));
      });
    },
    61121: (e, t, i) => {
      var n = i(54872),
        r = i(68844),
        a = i(10509),
        s = i(59976),
        o = n.aTypedArray,
        c = n.getTypedArrayConstructor,
        l = n.exportTypedArrayMethod,
        d = r(n.TypedArrayPrototype.sort);
      l("toSorted", function (e) {
        void 0 !== e && a(e);
        var t = o(this),
          i = s(c(t), t);
        return d(i, e);
      });
    },
    37133: (e, t, i) => {
      var n = i(16134),
        r = i(54872),
        a = i(9401),
        s = i(68700),
        o = i(71530),
        c = r.aTypedArray,
        l = r.getTypedArrayConstructor,
        d = r.exportTypedArrayMethod,
        u = !!(function () {
          try {
            new Int8Array(1).with(2, {
              valueOf: function () {
                throw 8;
              },
            });
          } catch (e) {
            return 8 === e;
          }
        })();
      d(
        "with",
        {
          with: function (e, t) {
            var i = c(this),
              r = s(e),
              d = a(i) ? o(t) : +t;
            return n(i, l(i), r, d);
          },
        }.with,
        !u
      );
    },
    10209: (e, t, i) => {
      var n = i(79989),
        r = i(19037),
        a = i(8552)(r.setInterval, !0);
      n(
        { global: !0, bind: !0, forced: r.setInterval !== a },
        { setInterval: a }
      );
    },
    83509: (e, t, i) => {
      var n = i(79989),
        r = i(19037),
        a = i(8552)(r.setTimeout, !0);
      n(
        { global: !0, bind: !0, forced: r.setTimeout !== a },
        { setTimeout: a }
      );
    },
    96869: (e, t, i) => {
      i(10209), i(83509);
    },
    98858: (e, t, i) => {
      var n = i(11880),
        r = i(68844),
        a = i(34327),
        s = i(21500),
        o = URLSearchParams,
        c = o.prototype,
        l = r(c.append),
        d = r(c.delete),
        u = r(c.forEach),
        h = r([].push),
        p = new o("a=1&a=2&b=3");
      p.delete("a", 1),
        p.delete("b", void 0),
        p + "" != "a=2" &&
          n(
            c,
            "delete",
            function (e) {
              var t = arguments.length,
                i = t < 2 ? void 0 : arguments[1];
              if (t && void 0 === i) return d(this, e);
              var n = [];
              u(this, function (e, t) {
                h(n, { key: t, value: e });
              }),
                s(t, 1);
              for (
                var r, o = a(e), c = a(i), p = 0, v = 0, f = !1, y = n.length;
                p < y;

              )
                (r = n[p++]),
                  f || r.key === o ? ((f = !0), d(this, r.key)) : v++;
              for (; v < y; )
                ((r = n[v++]).key === o && r.value === c) ||
                  l(this, r.key, r.value);
            },
            { enumerable: !0, unsafe: !0 }
          );
    },
    61318: (e, t, i) => {
      var n = i(11880),
        r = i(68844),
        a = i(34327),
        s = i(21500),
        o = URLSearchParams,
        c = o.prototype,
        l = r(c.getAll),
        d = r(c.has),
        u = new o("a=1");
      (!u.has("a", 2) && u.has("a", void 0)) ||
        n(
          c,
          "has",
          function (e) {
            var t = arguments.length,
              i = t < 2 ? void 0 : arguments[1];
            if (t && void 0 === i) return d(this, e);
            var n = l(this, e);
            s(t, 1);
            for (var r = a(i), o = 0; o < n.length; )
              if (n[o++] === r) return !0;
            return !1;
          },
          { enumerable: !0, unsafe: !0 }
        );
    },
    33228: (e, t, i) => {
      var n = i(67697),
        r = i(68844),
        a = i(62148),
        s = URLSearchParams.prototype,
        o = r(s.forEach);
      n &&
        !("size" in s) &&
        a(s, "size", {
          get: function () {
            var e = 0;
            return (
              o(this, function () {
                e++;
              }),
              e
            );
          },
          configurable: !0,
          enumerable: !0,
        });
    },
  },
]);
