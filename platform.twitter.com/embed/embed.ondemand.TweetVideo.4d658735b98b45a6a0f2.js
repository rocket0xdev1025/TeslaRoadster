"use strict";
(self.webpackChunkembed_iframe = self.webpackChunkembed_iframe || []).push([
  [4347],
  {
    652: (e, t, n) => {
      n.r(t),
        n.d(t, {
          default: () => Ze,
          getAspectRatio: () => he,
          isPlayerStateEligibleForRelatedVideos: () => ge,
        });
      var r = n(87462),
        a = n(63366),
        i = n(67294),
        l = n(97326),
        o = n(94578),
        s = n(4942),
        c = n(25304),
        u = n(97677),
        m = n(39958),
        d = n(64123),
        p = n(67177),
        f =
          "/data/jenkins/workspace/source_7/syndication/embed-iframe/src/components/ABImpressionScribe/index.js",
        b = (function (e) {
          function t() {
            for (
              var t, n = arguments.length, r = new Array(n), a = 0;
              a < n;
              a++
            )
              r[a] = arguments[a];
            return (
              (t = e.call.apply(e, [this].concat(r)) || this),
              (0, s.Z)((0, l.Z)(t), "state", { seen: !1 }),
              (0, s.Z)((0, l.Z)(t), "handleInViewport", function (e) {
                var n = e.isIntersecting,
                  r = t.state.seen,
                  a = t.props.experimentKey,
                  i = m.Z.getFeatureData(a);
                i &&
                  t.isExperimentBucketed(i) &&
                  n &&
                  !r &&
                  ((0, c.jq)(a, i), t.setState({ seen: !0 }));
              }),
              (0, s.Z)((0, l.Z)(t), "isExperimentBucketed", function (e) {
                return !!e.version;
              }),
              t
            );
          }
          return (
            (0, o.Z)(t, e),
            (t.prototype.render = function () {
              var e = this.state.seen;
              return i.createElement(
                u.Z,
                {
                  disabled: e,
                  onChange: this.handleInViewport,
                  threshold: 1,
                  __self: this,
                  __source: { fileName: f, lineNumber: 46, columnNumber: 7 },
                },
                i.createElement(p.Z, {
                  style: _.root,
                  __self: this,
                  __source: { fileName: f, lineNumber: 47, columnNumber: 9 },
                })
              );
            }),
            t
          );
        })(i.Component),
        _ = d.Z.create({
          root: {
            backgroundColor: "transparent",
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            padding: 0,
            borderWidth: 0,
          },
        }),
        y = (n(22675), n(58054)),
        N = n(53070),
        h = n(50277),
        g = n(34902),
        v = n(74387),
        Z = n.n(v),
        w = n(75208),
        k = n(11537),
        x = n(44165),
        E = n(68646),
        C = n(80228),
        R = n(60798),
        I = n(76290),
        A = n(81443),
        S =
          "/data/jenkins/workspace/source_7/syndication/embed-iframe/src/components/TweetVideo/overlays/PausedPlayerCTA/index.js",
        P = void 0,
        T = Z().c42a1986,
        V = Z().d707d70e,
        j = d.Z.create(function (e) {
          return {
            root: { position: "absolute", right: "8px", top: "12px" },
            button: {
              alignContent: "center",
              display: "flex",
              justifySelf: "end",
            },
          };
        });
      const L = function (e) {
        var t = e.link,
          n = e.playerApi,
          r = e.playerState,
          a = (function (e) {
            switch (e) {
              case R.bx.MAIN:
                return c.I3;
              case R.bx.PARENT:
                return c.r4;
              default:
                return E.Z;
            }
          })(e.section);
        return r && n
          ? r.isPlaying || r.tracksFinished || r.error
            ? null
            : i.createElement(
                I.Z,
                {
                  __self: P,
                  __source: { fileName: S, lineNumber: 48, columnNumber: 7 },
                },
                function (e) {
                  var n = e.windowWidth < C.e ? "xSmall" : "small",
                    l = r.hasPlaybackStarted ? V : T;
                  return i.createElement(
                    p.Z,
                    {
                      style: j.root,
                      __self: P,
                      __source: {
                        fileName: S,
                        lineNumber: 57,
                        columnNumber: 13,
                      },
                    },
                    i.createElement(
                      A.ZP,
                      {
                        accessibilityLabel: l,
                        link: t,
                        onPress: a,
                        size: n,
                        style: j.button,
                        type: "onMediaDominantColorFilled",
                        __self: P,
                        __source: {
                          fileName: S,
                          lineNumber: 58,
                          columnNumber: 15,
                        },
                      },
                      l
                    )
                  );
                }
              )
          : null;
      };
      var B = n(86218),
        M = n(2883),
        W = n(49333),
        F = n(32492),
        z = n(86034),
        H = n(14525),
        O = n(19935),
        D = n(47098),
        X = n(32986),
        U = n(30942),
        K =
          "/data/jenkins/workspace/source_7/syndication/embed-iframe/src/components/TweetVideo/overlays/RelatedVideosOverlay/index.js",
        q = void 0,
        G = Z().d58baa7f,
        Y = Z().f01cd6ba,
        J = Z().fb85f798,
        Q = Z().gda64931,
        $ = d.Z.create(function (e) {
          var t = D.Z.hexToRgba,
            n = D.Z.rgbaToCss;
          return {
            root: {
              display: "flex",
              justifyContent: "flex-end",
              paddingVertical: e.spaces.space16,
              height: "calc(100% - 60px)",
            },
            tinyRoot: {
              paddingVertical: e.spaces.space4,
              height: "calc(100% - 40px)",
            },
            tinyRootAndWideContainer: {
              paddingVertical: e.spaces.space0,
              paddingBottom: e.spaces.space4,
              height: "calc(100% - 30px)",
            },
            imageStyles: {
              margin: "0 auto",
              minWidth: "100%",
              minHeight: "100%",
              borderRadius: e.borderRadii.medium,
            },
            narrowerImage: { width: "100%", height: "auto" },
            widerImage: {
              height: "100%",
              marginStart: B.Z.getConstants().isRTL ? void 0 : "50%",
              transform: B.Z.getConstants().isRTL ? void 0 : "translateX(-50%)",
              minHeight: "100%",
            },
            backdrop: {
              backgroundColor: n(t(e.colors.alwaysBaseGray1100, 0.8)),
              position: "absolute",
              display: "block",
              width: "100%",
              height: "100%",
            },
            title: {
              paddingHorizontal: e.spaces.space12,
              paddingVertical: e.spaces.space2,
              marginBottom: e.spaces.space16,
            },
            tinyTitle: { marginBottom: e.spaces.space4 },
            carouselItem: {
              borderRadius: e.borderRadii.medium,
              marginHorizontal: e.spaces.space8,
              overflow: "hidden",
              textAlign: "center",
              position: "relative",
              display: "flex",
            },
            tinyCarouselItem: { marginHorizontal: e.spaces.space4 },
            firstItem: { marginStart: e.spaces.space12 },
            lastItem: { marginEnd: e.spaces.space12 },
            playIcon: {
              position: "absolute",
              top: "50%",
              start: B.Z.getConstants().isRTL ? void 0 : "50%",
              end: B.Z.getConstants().isRTL ? "50%" : void 0,
              transform: "translate(-50%, -50%)",
              width: e.spaces.space48,
              height: e.spaces.space48,
              fill: e.colors.primaryOnWhite,
            },
            tinyIcon: { width: e.spaces.space28, height: e.spaces.space28 },
            mediaLabel: {
              marginStart: -e.spacesPx.space8,
              marginBottom: -e.spacesPx.space8,
            },
            viewCount: { marginStart: e.spaces.space2 },
            carouselChildren: { paddingVertical: e.spaces.space2 },
          };
        });
      const ee = function (e) {
        var t = e.containerRef,
          n = e.link,
          r = e.playerApi,
          a = e.playerState,
          l = e.relatedVideos,
          o = e.videoAspectRatio,
          s = e.section,
          u = t.getBoundingClientRect().width,
          m = (function (e) {
            switch (e) {
              case R.bx.MAIN:
                return c.A6;
              case R.bx.PARENT:
                return c.Lp;
              default:
                return E.Z;
            }
          })(s);
        return a && r && l && t
          ? i.createElement(
              I.Z,
              {
                __self: q,
                __source: { fileName: K, lineNumber: 149, columnNumber: 5 },
              },
              function (e) {
                var s = e.windowWidth,
                  c = s < C.e,
                  d = s < 300 && o >= 1.7;
                return i.createElement(
                  i.Fragment,
                  null,
                  i.createElement(p.Z, {
                    style: [$.backdrop],
                    __self: q,
                    __source: {
                      fileName: K,
                      lineNumber: 156,
                      columnNumber: 13,
                    },
                  }),
                  i.createElement(
                    p.Z,
                    {
                      style: [
                        $.root,
                        c && $.tinyRoot,
                        d && $.tinyRootAndWideContainer,
                      ],
                      __self: q,
                      __source: {
                        fileName: K,
                        lineNumber: 157,
                        columnNumber: 13,
                      },
                    },
                    i.createElement(
                      z.ZP,
                      {
                        color: "white",
                        numberOfLines: 1,
                        size: c ? "subtext1" : "headline2",
                        style: [$.title, c && $.tinyTitle],
                        weight: "bold",
                        __self: q,
                        __source: {
                          fileName: K,
                          lineNumber: 164,
                          columnNumber: 15,
                        },
                      },
                      c ? J : Y
                    ),
                    u > 0 &&
                      i.createElement(
                        H.Z,
                        {
                          accessibilityLabel: Y,
                          childrenStyle: $.carouselChildren,
                          visibleItemIndex: 0,
                          __self: q,
                          __source: {
                            fileName: K,
                            lineNumber: 175,
                            columnNumber: 17,
                          },
                        },
                        (function (e) {
                          var t = o > 1,
                            n = (u - (t ? 40 : 0)) / 2.5,
                            r = n / (t ? 1.5 : 1),
                            a = n / r;
                          return l.map(function (t, l, o) {
                            var s = t.rest_id,
                              c = t.w,
                              u = t.h,
                              d = t.media_url_https,
                              p = t.view_count,
                              f = t.screen_name,
                              b = G(p),
                              _ = p
                                ? Q({ numVideos: p, formattedNumVideos: b })
                                : "";
                            if (
                              null == c ||
                              null == u ||
                              null == d ||
                              null == f
                            )
                              return null;
                            var y,
                              N = a > c / u ? $.narrowerImage : $.widerImage;
                            return i.createElement(
                              M.Z,
                              {
                                key: s,
                                link: (0, h.sp)({ id: s, screenName: f }),
                                onPress:
                                  ((y = l),
                                  function (e) {
                                    return m(e, y);
                                  }),
                                style: [
                                  $.carouselItem,
                                  e && $.tinyCarouselItem,
                                  { width: n + "px", height: r + "px" },
                                  0 === l && $.firstItem,
                                  l === o.length - 1 && $.lastItem,
                                ],
                                visibleItemIndex: 0,
                                __self: q,
                                __source: {
                                  fileName: K,
                                  lineNumber: 108,
                                  columnNumber: 11,
                                },
                              },
                              i.createElement(W.Z, {
                                accessibilityLabel: "",
                                accessible: !1,
                                source: d + "?format=jpg&name=small",
                                style: [$.imageStyles, N],
                                __self: q,
                                __source: {
                                  fileName: K,
                                  lineNumber: 121,
                                  columnNumber: 13,
                                },
                              }),
                              i.createElement(X.Z, {
                                accessibilityLabel: _,
                                style: [$.playIcon, e && $.tinyIcon],
                                __self: q,
                                __source: {
                                  fileName: K,
                                  lineNumber: 127,
                                  columnNumber: 13,
                                },
                              }),
                              !e &&
                                p &&
                                i.createElement(
                                  F.Z,
                                  {
                                    align: "left",
                                    "aria-hidden": !0,
                                    style: $.mediaLabel,
                                    __self: q,
                                    __source: {
                                      fileName: K,
                                      lineNumber: 132,
                                      columnNumber: 15,
                                    },
                                  },
                                  i.createElement(U.Z, {
                                    __self: q,
                                    __source: {
                                      fileName: K,
                                      lineNumber: 133,
                                      columnNumber: 17,
                                    },
                                  }),
                                  i.createElement(
                                    z.ZP,
                                    {
                                      "aria-hidden": !0,
                                      style: $.viewCount,
                                      __self: q,
                                      __source: {
                                        fileName: K,
                                        lineNumber: 134,
                                        columnNumber: 17,
                                      },
                                    },
                                    b
                                  )
                                )
                            );
                          });
                        })(c)
                      )
                  ),
                  i.createElement(O.Z, {
                    containerRef: t,
                    customControlBarIcon: !!n && {
                      icon: i.createElement(k.Z, {
                        __self: q,
                        __source: {
                          fileName: K,
                          lineNumber: 189,
                          columnNumber: 25,
                        },
                      }),
                      tooltipLabel: Q,
                      link: (0, h.CX)(n),
                    },
                    hideControls: !1,
                    playerApi: r,
                    playerState: a,
                    showScrubber: !c,
                    __self: q,
                    __source: {
                      fileName: K,
                      lineNumber: 184,
                      columnNumber: 13,
                    },
                  }),
                  ")"
                );
              }
            )
          : null;
      };
      var te = n(60890),
        ne = n(32189),
        re =
          "/data/jenkins/workspace/source_7/syndication/embed-iframe/src/components/TweetVideo/overlays/VideoRepliesCTA/index.js",
        ae = void 0,
        ie = d.Z.create(function (e) {
          return {
            root: {
              textAlign: "center",
              justifyContent: "center",
              alignItems: "center",
              top: "45%",
            },
            pill: { bottom: "8px", color: "white" },
          };
        }),
        le = Z().c7d0c936;
      const oe = function (e) {
        var t = e.link,
          n = e.playerApi,
          r = e.playerState,
          a = (function (e) {
            switch (e) {
              case R.bx.MAIN:
                return c.fW;
              case R.bx.PARENT:
                return c.iR;
              default:
                return E.Z;
            }
          })(e.section);
        return r &&
          n &&
          r.tracks.length > 0 &&
          !1 === r.tracks[0].shouldLoop &&
          r.tracks[0].playbackCompleted
          ? i.createElement(
              p.Z,
              {
                style: ie.root,
                __self: ae,
                __source: { fileName: re, lineNumber: 63, columnNumber: 7 },
              },
              i.createElement(ne.Z, {
                compact: !0,
                link: t,
                onClick: a,
                selected: !0,
                style: ie.pill,
                text: le,
                __self: ae,
                __source: { fileName: re, lineNumber: 64, columnNumber: 9 },
              })
            )
          : null;
      };
      var se = n(57296),
        ce = n(94805),
        ue = n(78878),
        me = n(78539),
        de = n(7187),
        pe = n(53100),
        fe = {
          dispatch: function () {
            return Promise.resolve({ status: 200, headers: {}, body: "" });
          },
        },
        be = ["aspectRatio", "contentType", "durationMs"],
        _e =
          "/data/jenkins/workspace/source_7/syndication/embed-iframe/src/components/TweetVideo/TweetVideo.js",
        ye = void 0,
        Ne = Z().jfbc3a86,
        he = function (e) {
          if (Array.isArray(e) && 2 === e.length) {
            var t = e[0] > 0 ? e[0] : 16,
              n = e[1] > 0 ? e[1] : 9;
            return Math.max(1, t / n);
          }
          return "number" == typeof e ? e : 16 / 9;
        },
        ge = function (e) {
          return (
            null != e &&
            !e.isPlaying &&
            !e.error &&
            e.hasPlaybackStarted &&
            !(e.fullscreen && e.fullscreen.isFullscreen)
          );
        },
        ve = function (e) {
          return !!((e && e < 1e3) || (e && e <= 3e3));
        };
      const Ze = function (e) {
        var t = e.api,
          n = e.isInCard,
          l = e.link,
          o = e.section,
          s = e.style,
          u = e.possiblySensitive,
          d = e.tweetId,
          f = e.video,
          _ = f.aspectRatio,
          v = f.contentType,
          Z = f.durationMs,
          C = (0, a.Z)(f, be),
          I = i.useMemo(
            function () {
              var e;
              return "broadcast" ===
                (null == C || null == (e = C.videoId) ? void 0 : e.type)
                ? new g.ZP()
                : fe;
            },
            [C]
          ),
          A = i.useMemo(function () {
            return (function (e, t) {
              void 0 === t && (t = fe);
              var n = !1,
                r = {
                  log: function (t) {
                    var r = t.category,
                      a = t.namespace;
                    r &&
                      "client_event" === r &&
                      a &&
                      ("video_player" === a.element ||
                        "gif_player" === a.element) &&
                      (n ||
                        "intent_to_play" !== a.action ||
                        ((0, pe.v)(e), (n = !0)),
                      (0, pe.A)(e, a.element, a.action));
                  },
                };
              return new de.Z(r, r, t, { scribeContext: {} });
            })(o, I);
          }),
          S = i.useState(void 0),
          P = S[0],
          T = S[1],
          V = he(_),
          j = V <= 2,
          B = (0, me.xD)() && j && !C.sensitiveMediaWarning && !u;
        return (
          i.useEffect(function () {
            B &&
              t &&
              t.RelatedVideos &&
              (function (e, t) {
                var n = m.Z.getFeatures(),
                  r = w.Z.getLocale();
                return e.RelatedVideos.fetch({
                  id: t,
                  features: (0, N.Z)(n),
                  lang: r,
                });
              })(t, d)
                .then(function (e) {
                  T(e);
                })
                .catch(function (e) {
                  e &&
                    (R.ZP.scribe(se.eX.NO_RESULTS, {
                      section: se.bx.MAIN,
                      component: se.z8.VIDEO,
                    }),
                    (0, x.u)(e));
                });
          }, []),
          i.createElement(
            p.Z,
            {
              onClick: te.U,
              style: [!n && we.withBorder, s],
              __self: ye,
              __source: { fileName: _e, lineNumber: 152, columnNumber: 5 },
            },
            i.createElement(b, {
              experimentKey: me.pe.RelatedVideos.key,
              __self: ye,
              __source: { fileName: _e, lineNumber: 154, columnNumber: 7 },
            }),
            i.createElement(
              ce.Z,
              (0, r.Z)(
                {
                  analytics: A,
                  aspectRatio: V,
                  basePlayerClass: y.Y7,
                  configType: "static",
                  contentType: v,
                  durationMs: Z,
                  httpClient: I,
                  loop: ve(Z),
                  size: "fill",
                },
                C,
                {
                  __self: ye,
                  __source: { fileName: _e, lineNumber: 155, columnNumber: 7 },
                }
              ),
              function (e) {
                var t = e.guestsState,
                  n = e.playerApi,
                  r = e.playerState,
                  a = e.containerRef,
                  s = !!l && {
                    icon: i.createElement(k.Z, {
                      __self: ye,
                      __source: {
                        fileName: _e,
                        lineNumber: 169,
                        columnNumber: 19,
                      },
                    }),
                    tooltipLabel: Ne,
                    link: (0, h.CX)(l),
                    onPress: function (e) {
                      n.pause(),
                        (function (e) {
                          switch (e) {
                            case se.bx.MAIN:
                              return c.jh;
                            case se.bx.PARENT:
                              return c.tS;
                            default:
                              return E.Z;
                          }
                        })(o)(e);
                    },
                  };
                return i.createElement(
                  i.Fragment,
                  null,
                  (function (e) {
                    return B && null != e && e.length > 0;
                  })(P) &&
                    ge(r) &&
                    P
                    ? i.createElement(ee, {
                        containerRef: a,
                        link: l,
                        playerApi: n,
                        playerState: r,
                        relatedVideos: (0, me.hf)()
                          ? P.slice(0, 3)
                          : P.slice(0, 10),
                        section: o,
                        videoAspectRatio: V,
                        __self: ye,
                        __source: {
                          fileName: _e,
                          lineNumber: 183,
                          columnNumber: 17,
                        },
                      })
                    : i.createElement(
                        i.Fragment,
                        null,
                        i.createElement(ue.Z, {
                          containerRef: a,
                          customControlBarIcon: s,
                          guestsState: t,
                          playerApi: n,
                          playerState: r,
                          __self: ye,
                          __source: {
                            fileName: _e,
                            lineNumber: 194,
                            columnNumber: 19,
                          },
                        }),
                        i.createElement(L, {
                          link: l,
                          playerApi: n,
                          playerState: r,
                          section: o,
                          __self: ye,
                          __source: {
                            fileName: _e,
                            lineNumber: 201,
                            columnNumber: 19,
                          },
                        }),
                        i.createElement(oe, {
                          link: l,
                          playerApi: n,
                          playerState: r,
                          section: o,
                          __self: ye,
                          __source: {
                            fileName: _e,
                            lineNumber: 202,
                            columnNumber: 19,
                          },
                        })
                      )
                );
              }
            )
          )
        );
      };
      var we = d.Z.create(function (e) {
        return {
          withBorder: {
            borderWidth: e.spaces.space1,
            borderStyle: "solid",
            borderColor: e.colors.nestedBorderColor,
            borderRadius: e.borderRadii.large,
            overflow: "hidden",
          },
        };
      });
    },
    60890: (e, t, n) => {
      n.d(t, { U: () => r });
      var r = function (e) {
        e.stopPropagation();
      };
    },
  },
]);
