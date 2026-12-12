"use client";
import { jsxs as u, jsx as e, Fragment as bt } from "react/jsx-runtime";
import N, { useId as te, useRef as A, useEffect as ie, useState as U, useCallback as De, useContext as Dt, createContext as Wt } from "react";
import { createPortal as at } from "react-dom";
const Tt = "_button_k9fti_1", St = "_loading_k9fti_40", Mt = "_sm_k9fti_47", Rt = "_md_k9fti_53", Ft = "_lg_k9fti_59", zt = "_primary_k9fti_66", At = "_secondary_k9fti_82", Ht = "_outline_k9fti_95", Ot = "_ghost_k9fti_108", Pt = "_danger_k9fti_120", Kt = "_soft_k9fti_133", Ut = "_iconOnly_k9fti_142", Vt = "_fullWidth_k9fti_147", Gt = "_pulse_k9fti_153", Xt = "_buttonPulse_k9fti_1", Yt = "_shine_k9fti_157", Jt = "_buttonShine_k9fti_1", Qt = "_spinner_k9fti_172", Zt = "_spin_k9fti_172", _e = {
  button: Tt,
  loading: St,
  sm: Mt,
  md: Rt,
  lg: Ft,
  primary: zt,
  secondary: At,
  outline: Ht,
  ghost: Ot,
  danger: Pt,
  soft: Kt,
  iconOnly: Ut,
  fullWidth: Vt,
  pulse: Gt,
  buttonPulse: Xt,
  shine: Yt,
  buttonShine: Jt,
  spinner: Qt,
  spin: Zt
}, en = N.forwardRef(
  ({
    variant: t = "primary",
    size: o = "md",
    animation: n = "none",
    loading: s = !1,
    fullWidth: r = !1,
    iconOnly: l = !1,
    leftIcon: d,
    rightIcon: c,
    children: a,
    className: i,
    disabled: _,
    ...b
  }, p) => {
    const g = [
      _e.button,
      _e[t],
      _e[o],
      n !== "none" ? _e[n] : "",
      r ? _e.fullWidth : "",
      l ? _e.iconOnly : "",
      s ? _e.loading : "",
      i ?? ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ u(
      "button",
      {
        ref: p,
        className: g,
        disabled: _ || s,
        "aria-busy": s,
        ...b,
        children: [
          s && /* @__PURE__ */ e("span", { className: _e.spinner, "aria-hidden": "true" }),
          !s && d && /* @__PURE__ */ e("span", { "aria-hidden": "true", children: d }),
          !(l && s) && a,
          !s && c && /* @__PURE__ */ e("span", { "aria-hidden": "true", children: c })
        ]
      }
    );
  }
);
en.displayName = "Button";
const tn = "_wrapper_1jhq3_1", nn = "_label_1jhq3_15", on = "_required_1jhq3_29", sn = "_inputWrapper_1jhq3_39", rn = "_input_1jhq3_39", an = "_error_1jhq3_85", ln = "_iconLeft_1jhq3_86", cn = "_iconRight_1jhq3_86", dn = "_inputGroup_1jhq3_87", _n = "_addon_1jhq3_90", un = "_groupError_1jhq3_94", hn = "_groupDisabled_1jhq3_96", pn = "_inputFloating_1jhq3_97", mn = "_sm_1jhq3_98", fn = "_md_1jhq3_99", bn = "_lg_1jhq3_100", gn = "_floatingLabelEl_1jhq3_103", vn = "_hasLeft_1jhq3_184", yn = "_hasRight_1jhq3_192", wn = "_hint_1jhq3_240", $n = "_errorText_1jhq3_252", kn = "_floatingWrapper_1jhq3_268", Nn = "_floatingLabelSm_1jhq3_348", xn = "_floatingLabelMd_1jhq3_350", jn = "_floatingLabelLg_1jhq3_352", Bn = "_floatingLabelWithLeft_1jhq3_358", Ln = "_floatingLabelError_1jhq3_398", I = {
  wrapper: tn,
  label: nn,
  required: on,
  inputWrapper: sn,
  input: rn,
  error: an,
  iconLeft: ln,
  iconRight: cn,
  inputGroup: dn,
  addon: _n,
  groupError: un,
  groupDisabled: hn,
  inputFloating: pn,
  sm: mn,
  md: fn,
  lg: bn,
  floatingLabelEl: gn,
  hasLeft: vn,
  hasRight: yn,
  hint: wn,
  errorText: $n,
  floatingWrapper: kn,
  floatingLabelSm: Nn,
  floatingLabelMd: xn,
  floatingLabelLg: jn,
  floatingLabelWithLeft: Bn,
  floatingLabelError: Ln
}, Cn = () => /* @__PURE__ */ e("svg", { width: "16", height: "16", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
  }
) }), In = N.forwardRef(
  ({
    label: t,
    size: o = "md",
    error: n,
    hint: s,
    leftIcon: r,
    rightIcon: l,
    leadingAddon: d,
    trailingAddon: c,
    search: a = !1,
    searchIcon: i,
    searchIconPosition: _ = "left",
    leftIconClassName: b,
    rightIconClassName: p,
    required: g,
    fullWidth: w,
    floatingLabel: v,
    className: j,
    id: h,
    placeholder: k,
    "aria-describedby": y,
    ...f
  }, $) => {
    const E = te(), L = h ?? E, W = L ? `${L}-error` : void 0, B = L ? `${L}-hint` : void 0, z = d != null || c != null, V = a || !!i, we = i ?? /* @__PURE__ */ e(Cn, {});
    let Y = r, T = l, $e = !1, ke = !1;
    V && (_ === "right" ? T || (T = we, ke = !0) : Y || (Y = we, $e = !0));
    const Ae = [
      I.input,
      I[o],
      v ? I.inputFloating : "",
      n ? I.error : "",
      Y ? I.hasLeft : "",
      T ? I.hasRight : "",
      j ?? ""
    ].filter(Boolean).join(" "), We = [
      I.floatingLabelEl,
      I[`floatingLabel${o.charAt(0).toUpperCase() + o.slice(1)}`],
      Y ? I.floatingLabelWithLeft : "",
      n ? I.floatingLabelError : ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ u("div", { className: I.wrapper, children: [
      t && !v && /* @__PURE__ */ u("label", { htmlFor: L, className: I.label, children: [
        t,
        g && /* @__PURE__ */ e("span", { className: I.required, "aria-hidden": "true", children: "*" })
      ] }),
      /* @__PURE__ */ u("div", { className: z ? [I.inputGroup, I[o], n ? I.groupError : "", f.disabled ? I.groupDisabled : ""].filter(Boolean).join(" ") : void 0, children: [
        d != null && /* @__PURE__ */ e("span", { id: `${L}-leading`, className: I.addon, children: d }),
        /* @__PURE__ */ u(
          "div",
          {
            className: `${I.inputWrapper}${v ? ` ${I.floatingWrapper}` : ""}`,
            children: [
              Y && /* @__PURE__ */ e(
                "span",
                {
                  className: [I.iconLeft, b ?? ""].filter(Boolean).join(" "),
                  "data-slot": "left-icon",
                  "data-search-icon": $e ? "true" : void 0,
                  "aria-hidden": "true",
                  children: Y
                }
              ),
              /* @__PURE__ */ e(
                "input",
                {
                  ref: $,
                  id: L,
                  className: Ae,
                  required: g,
                  "aria-invalid": !!n,
                  "aria-describedby": [y, n ? W : null, s && !n ? B : null, d != null ? `${L}-leading` : null, c != null ? `${L}-trailing` : null].filter(Boolean).join(" ") || void 0,
                  placeholder: v ? " " : k,
                  ...f
                }
              ),
              t && v && /* @__PURE__ */ u("label", { htmlFor: L, className: We, children: [
                t,
                g && /* @__PURE__ */ e("span", { className: I.required, "aria-hidden": "true", children: "*" })
              ] }),
              T && /* @__PURE__ */ e(
                "span",
                {
                  className: [I.iconRight, p ?? ""].filter(Boolean).join(" "),
                  "data-slot": "right-icon",
                  "data-search-icon": ke ? "true" : void 0,
                  "aria-hidden": "true",
                  children: T
                }
              )
            ]
          }
        ),
        c != null && /* @__PURE__ */ e("span", { id: `${L}-trailing`, className: I.addon, children: c })
      ] }),
      n && /* @__PURE__ */ e("span", { id: W, className: I.errorText, role: "alert", children: n }),
      s && !n && /* @__PURE__ */ e("span", { id: B, className: I.hint, children: s })
    ] });
  }
);
In.displayName = "Input";
const qn = "_title_3f7c8_1", En = "_xs_3f7c8_17", Dn = "_sm_3f7c8_27", Wn = "_md_3f7c8_37", Tn = "_lg_3f7c8_47", Sn = "_xl_3f7c8_57", Mn = "_xxl_3f7c8_67", Rn = "_light_3f7c8_79", Fn = "_normal_3f7c8_87", zn = "_medium_3f7c8_95", An = "_semibold_3f7c8_103", Hn = "_bold_3f7c8_111", On = "_extrabold_3f7c8_119", Pn = "_left_3f7c8_129", Kn = "_center_3f7c8_137", Un = "_right_3f7c8_145", Vn = "_muted_3f7c8_163", Gn = "_primary_3f7c8_171", Xn = "_gradient_3f7c8_179", Me = {
  title: qn,
  xs: En,
  sm: Dn,
  md: Wn,
  lg: Tn,
  xl: Sn,
  xxl: Mn,
  light: Rn,
  normal: Fn,
  medium: zn,
  semibold: An,
  bold: Hn,
  extrabold: On,
  left: Pn,
  center: Kn,
  right: Un,
  default: "_default_3f7c8_155",
  muted: Vn,
  primary: Gn,
  gradient: Xn
}, Yn = {
  h1: "xxl",
  h2: "xl",
  h3: "lg",
  h4: "md",
  h5: "sm",
  h6: "xs"
}, Tu = ({
  as: t,
  level: o = "h1",
  size: n,
  weight: s = "bold",
  align: r = "left",
  color: l = "default",
  children: d,
  className: c,
  ...a
}) => {
  const i = t ?? o, _ = n ?? Yn[i], b = [
    Me.title,
    Me[_],
    Me[s],
    Me[r],
    Me[l],
    c ?? ""
  ].filter(Boolean).join(" ");
  return N.createElement(i, { className: b, ...a }, d);
}, Jn = "_badge_1ts0m_1", Qn = "_sm_1ts0m_47", Zn = "_md_1ts0m_57", eo = "_lg_1ts0m_67", to = "_info_1ts0m_91", no = "_success_1ts0m_103", oo = "_warning_1ts0m_115", so = "_danger_1ts0m_127", ro = "_primary_1ts0m_139", ao = "_soft_1ts0m_152", io = "_outline_1ts0m_153", lo = "_solid_1ts0m_154", co = "_dot_1ts0m_155", _o = "_pulse_1ts0m_171", uo = "_badgePulse_1ts0m_1", ho = "_badgeDotPulse_1ts0m_1", po = "_shine_1ts0m_187", mo = "_badgeShine_1ts0m_1", xe = {
  badge: Jn,
  sm: Qn,
  md: Zn,
  lg: eo,
  default: "_default_1ts0m_79",
  info: to,
  success: no,
  warning: oo,
  danger: so,
  primary: ro,
  soft: ao,
  outline: io,
  solid: lo,
  dot: co,
  pulse: _o,
  badgePulse: uo,
  badgeDotPulse: ho,
  shine: po,
  badgeShine: mo
}, Su = ({
  variant: t = "default",
  size: o = "md",
  animation: n = "none",
  dot: s = !1,
  appearance: r,
  leftIcon: l,
  children: d,
  className: c,
  ...a
}) => {
  const i = [
    xe.badge,
    xe[t],
    xe[o],
    r ? xe[r] : "",
    n !== "none" ? xe[n] : "",
    c ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: i, ...a, children: [
    s && /* @__PURE__ */ e("span", { className: xe.dot, "aria-hidden": "true" }),
    !s && l && /* @__PURE__ */ e("span", { "aria-hidden": "true", children: l }),
    d
  ] });
}, fo = "_card_xtxrh_1", bo = "_bordered_xtxrh_22", go = "_shadow_xtxrh_29", vo = "_elevated_xtxrh_37", yo = "_ghost_xtxrh_45", wo = "_sm_xtxrh_57", $o = "_cardHeader_xtxrh_57", ko = "_cardBody_xtxrh_59", No = "_cardFooter_xtxrh_61", xo = "_md_xtxrh_69", jo = "_lg_xtxrh_81", Bo = "_hoverable_xtxrh_142", ye = {
  card: fo,
  bordered: bo,
  shadow: go,
  elevated: vo,
  ghost: yo,
  sm: wo,
  cardHeader: $o,
  cardBody: ko,
  cardFooter: No,
  md: xo,
  lg: jo,
  hoverable: Bo
}, gt = ({ children: t, className: o, ...n }) => /* @__PURE__ */ e("div", { className: `${ye.cardHeader} ${o ?? ""}`, ...n, children: t });
gt.displayName = "Card.Header";
const vt = ({ children: t, className: o, ...n }) => /* @__PURE__ */ e("div", { className: `${ye.cardBody} ${o ?? ""}`, ...n, children: t });
vt.displayName = "Card.Body";
const yt = ({ children: t, className: o, ...n }) => /* @__PURE__ */ e("div", { className: `${ye.cardFooter} ${o ?? ""}`, ...n, children: t });
yt.displayName = "Card.Footer";
const Lo = ({
  variant: t = "bordered",
  size: o = "md",
  hoverable: n = !1,
  children: s,
  className: r,
  ...l
}) => {
  const d = [
    ye.card,
    ye[t],
    ye[o],
    n ? ye.hoverable : "",
    r ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("div", { className: d, ...l, children: s });
}, Ze = Lo;
Ze.Header = gt;
Ze.Body = vt;
Ze.Footer = yt;
Ze.displayName = "Card";
const Co = "_root_1ns2c_1", Io = "_background_1ns2c_23", qo = "_interactive_1ns2c_37", Eo = "_content_1ns2c_45", Ue = {
  root: Co,
  background: Io,
  interactive: qo,
  content: Eo
}, Do = {
  subtle: {
    "--vui-ambient-opacity": "0.62",
    "--vui-ambient-blur": "88px",
    "--vui-ambient-scale": "0.92"
  },
  medium: {
    "--vui-ambient-opacity": "0.82",
    "--vui-ambient-blur": "112px",
    "--vui-ambient-scale": "1"
  },
  vivid: {
    "--vui-ambient-opacity": "1",
    "--vui-ambient-blur": "136px",
    "--vui-ambient-scale": "1.08"
  }
}, Wo = {
  slow: {
    "--vui-ambient-duration": "24s",
    "--vui-ambient-speed-multiplier": "0.72"
  },
  medium: {
    "--vui-ambient-duration": "18s",
    "--vui-ambient-speed-multiplier": "1"
  },
  fast: {
    "--vui-ambient-duration": "13s",
    "--vui-ambient-speed-multiplier": "1.25"
  }
}, Mu = ({
  background: t,
  contentClassName: o,
  intensity: n = "medium",
  speed: s = "medium",
  interactive: r = !1,
  className: l,
  style: d,
  children: c,
  ...a
}) => {
  const i = [
    Ue.root,
    r ? Ue.interactive : "",
    l ?? ""
  ].filter(Boolean).join(" "), _ = [Ue.content, o ?? ""].filter(Boolean).join(" "), b = {
    ...Do[n],
    ...Wo[s],
    ...d
  };
  return /* @__PURE__ */ u("div", { className: i, style: b, ...a, children: [
    t ? /* @__PURE__ */ e("div", { className: Ue.background, children: t }) : null,
    /* @__PURE__ */ e("div", { className: _, children: c })
  ] });
}, To = "_root_do658_1", So = "_orb_do658_15", Mo = "_floatOrb_do658_1", Ro = "_primary_do658_37", Fo = "_secondary_do658_49", zo = "_accent_do658_65", Ao = "_highlight_do658_79", Ho = "_hero_do658_95", Oo = "_diagonal_do658_135", Po = "_spotlight_do658_175", oe = {
  root: To,
  orb: So,
  floatOrb: Mo,
  primary: Ro,
  secondary: Fo,
  accent: zo,
  highlight: Ao,
  hero: Ho,
  diagonal: Oo,
  spotlight: Po
}, Ru = ({
  variant: t = "hero",
  className: o,
  ...n
}) => {
  const s = [oe.root, oe[t], o ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: s, "aria-hidden": "true", ...n, children: [
    /* @__PURE__ */ e("span", { className: `${oe.orb} ${oe.primary}` }),
    /* @__PURE__ */ e("span", { className: `${oe.orb} ${oe.secondary}` }),
    /* @__PURE__ */ e("span", { className: `${oe.orb} ${oe.accent}` }),
    /* @__PURE__ */ e("span", { className: `${oe.orb} ${oe.highlight}` })
  ] });
}, Ko = "_root_11m7a_1", Uo = "_grid_11m7a_17", Vo = "_glow_11m7a_19", Go = "_beam_11m7a_21", Xo = "_sweepBeam_11m7a_1", Yo = "_spotlight_11m7a_97", Jo = "_panel_11m7a_113", Re = {
  root: Ko,
  grid: Uo,
  glow: Vo,
  beam: Go,
  sweepBeam: Xo,
  default: "_default_11m7a_89",
  spotlight: Yo,
  panel: Jo
}, Fu = ({
  variant: t = "default",
  className: o,
  ...n
}) => {
  const s = [Re.root, Re[t], o ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: s, "aria-hidden": "true", ...n, children: [
    /* @__PURE__ */ e("span", { className: Re.grid }),
    /* @__PURE__ */ e("span", { className: Re.glow }),
    /* @__PURE__ */ e("span", { className: Re.beam })
  ] });
}, Qo = "_wrapper_frjg1_1", Zo = "_wrapperFullWidth_frjg1_13", es = "_label_frjg1_21", ts = "_required_frjg1_35", ns = "_textarea_frjg1_45", os = "_hasError_frjg1_105", ss = "_sm_frjg1_123", rs = "_md_frjg1_133", as = "_lg_frjg1_143", is = "_none_frjg1_155", ls = "_vertical_frjg1_163", cs = "_horizontal_frjg1_171", ds = "_both_frjg1_179", _s = "_fullWidth_frjg1_187", us = "_hint_frjg1_195", hs = "_errorText_frjg1_207", Z = {
  wrapper: Qo,
  wrapperFullWidth: Zo,
  label: es,
  required: ts,
  textarea: ns,
  hasError: os,
  sm: ss,
  md: rs,
  lg: as,
  none: is,
  vertical: ls,
  horizontal: cs,
  both: ds,
  fullWidth: _s,
  hint: us,
  errorText: hs
}, ps = N.forwardRef(
  ({
    label: t,
    size: o = "md",
    error: n,
    hint: s,
    required: r,
    fullWidth: l = !1,
    resize: d = "vertical",
    className: c,
    id: a,
    ...i
  }, _) => {
    const b = te(), p = a ?? b, g = p ? `${p}-error` : void 0, w = p ? `${p}-hint` : void 0, v = [
      Z.textarea,
      Z[o],
      Z[d],
      n ? Z.hasError : "",
      l ? Z.fullWidth : "",
      c ?? ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ u("div", { className: `${Z.wrapper}${l ? ` ${Z.wrapperFullWidth}` : ""}`, children: [
      t && /* @__PURE__ */ u("label", { htmlFor: p, className: Z.label, children: [
        t,
        r && /* @__PURE__ */ e("span", { className: Z.required, "aria-hidden": "true", children: "*" })
      ] }),
      /* @__PURE__ */ e(
        "textarea",
        {
          ref: _,
          id: p,
          className: v,
          required: r,
          "aria-invalid": !!n,
          "aria-describedby": [n ? g : null, s && !n ? w : null].filter(Boolean).join(" ") || void 0,
          ...i
        }
      ),
      n && /* @__PURE__ */ e("span", { id: g, className: Z.errorText, role: "alert", children: n }),
      s && !n && /* @__PURE__ */ e("span", { id: w, className: Z.hint, children: s })
    ] });
  }
);
ps.displayName = "Textarea";
const ms = "_wrapper_1ynn7_1", fs = "_wrapperFullWidth_1ynn7_8", bs = "_label_1ynn7_12", gs = "_required_1ynn7_19", vs = "_selectWrapper_1ynn7_24", ys = "_hiddenSelect_1ynn7_32", ws = "_trigger_1ynn7_40", $s = "_hasError_1ynn7_89", ks = "_sm_1ynn7_98", Ns = "_md_1ynn7_104", xs = "_lg_1ynn7_110", js = "_fullWidth_1ynn7_116", Bs = "_valueText_1ynn7_122", Ls = "_placeholder_1ynn7_132", Cs = "_chevron_1ynn7_136", Is = "_isOpen_1ynn7_170", qs = "_menu_1ynn7_174", Es = "_option_1ynn7_192", Ds = "_optionFocused_1ynn7_213", Ws = "_optionSelected_1ynn7_217", Ts = "_optionLabel_1ynn7_228", Ss = "_optionIcon_1ynn7_235", Ms = "_optionDescription_1ynn7_236", Rs = "_optionCheck_1ynn7_238", Fs = "_optionCheckVisible_1ynn7_249", zs = "_hint_1ynn7_259", As = "_errorText_1ynn7_265", q = {
  wrapper: ms,
  wrapperFullWidth: fs,
  label: bs,
  required: gs,
  selectWrapper: vs,
  hiddenSelect: ys,
  trigger: ws,
  hasError: $s,
  sm: ks,
  md: Ns,
  lg: xs,
  fullWidth: js,
  valueText: Bs,
  placeholder: Ls,
  chevron: Cs,
  isOpen: Is,
  menu: qs,
  option: Es,
  optionFocused: Ds,
  optionSelected: Ws,
  optionLabel: Ts,
  optionIcon: Ss,
  optionDescription: Ms,
  optionCheck: Rs,
  optionCheckVisible: Fs,
  hint: zs,
  errorText: As
};
function Hs(t) {
  return N.Children.toArray(t).flatMap((o) => {
    if (!N.isValidElement(o) || o.type !== "option")
      return [];
    const n = o.props.value ?? (typeof o.props.children == "string" ? o.props.children : null), s = typeof o.props.children == "string" ? o.props.children : String(n ?? "");
    return n == null ? [] : [
      {
        value: String(n),
        label: s,
        disabled: !!o.props.disabled
      }
    ];
  });
}
const Os = N.forwardRef(
  ({
    label: t,
    size: o = "md",
    error: n,
    hint: s,
    required: r,
    fullWidth: l = !1,
    options: d,
    placeholder: c,
    className: a,
    id: i,
    children: _,
    value: b,
    defaultValue: p,
    onChange: g,
    onBlur: w,
    onFocus: v,
    onKeyDown: j,
    disabled: h,
    name: k,
    autoComplete: y,
    form: f,
    "aria-label": $,
    "aria-labelledby": E,
    "aria-describedby": L,
    ...W
  }, B) => {
    const z = N.useRef(null), V = N.useRef(null), we = N.useId(), Y = N.useRef(null);
    N.useImperativeHandle(B, () => z.current);
    const T = i ?? `vui-select-${we.replace(/:/g, "")}`, $e = T ? `${T}-error` : void 0, ke = T ? `${T}-hint` : void 0, Ae = T ? `${T}-listbox` : void 0, We = T ? `${T}-label` : void 0, Lt = [L, n ? $e : s ? ke : void 0].filter(Boolean).join(" ") || void 0, D = N.useMemo(
      () => d || Hs(_),
      [_, d]
    ), Ne = b !== void 0, tt = D.find((m) => !m.disabled), He = String(
      p ?? (c ? "" : tt?.value ?? "")
    ), [Oe, nt] = N.useState(He), Te = String(Ne ? b ?? "" : Oe), [G, J] = N.useState(!1), [ne, me] = N.useState(-1), Pe = N.useRef({ text: "", time: 0 }), it = N.useRef(null);
    N.useEffect(() => {
      if (!G) {
        Pe.current.text = "";
        return;
      }
      if (h || !D.length) {
        J(!1);
        return;
      }
      if (!D[ne] || D[ne].disabled) {
        me(D.findIndex((fe) => !fe.disabled));
        return;
      }
      const m = it.current, x = m?.children[ne];
      if (!m || !x) return;
      const C = m.getBoundingClientRect(), Q = x.getBoundingClientRect();
      Q.top < C.top ? m.scrollTop += Q.top - C.top : Q.bottom > C.bottom && (m.scrollTop += Q.bottom - C.bottom);
    }, [G, h, ne, D]), N.useEffect(() => {
      const m = z.current?.form;
      if (!m || Ne) return;
      const x = (C) => {
        queueMicrotask(() => {
          C.defaultPrevented || !z.current || (nt(He), z.current.value = He, J(!1));
        });
      };
      return m.addEventListener("reset", x), () => m.removeEventListener("reset", x);
    }, [f, Ne, He]), N.useEffect(() => {
      if (Ne || !D.length) return;
      !D.some((x) => x.value === Oe) && !(c && Oe === "") && nt(tt?.value ?? "");
    }, [D, Ne, Oe, tt, c]), N.useEffect(() => {
      const m = (x) => {
        Y.current && !Y.current.contains(x.target) && J(!1);
      };
      return document.addEventListener("mousedown", m), () => document.removeEventListener("mousedown", m);
    }, []);
    const Ke = D.find((m) => m.value === Te), Ct = Ke?.label ?? c ?? "", It = [
      q.trigger,
      q[o],
      n ? q.hasError : "",
      l ? q.fullWidth : "",
      G ? q.isOpen : "",
      a ?? ""
    ].filter(Boolean).join(" "), lt = (m) => {
      Ne || nt(m);
      const x = z.current;
      x && (Object.getOwnPropertyDescriptor(
        HTMLSelectElement.prototype,
        "value"
      )?.set?.call(x, m), x.dispatchEvent(new Event("change", { bubbles: !0 })));
    }, ot = () => {
      if (h || !D.length) return;
      J(!0);
      const m = D.findIndex(
        (C) => C.value === Te && !C.disabled
      );
      if (m >= 0) {
        me(m);
        return;
      }
      const x = D.findIndex((C) => !C.disabled);
      me(x);
    }, ct = (m) => {
      if (!D.length) return;
      let x = ne;
      for (let C = 0; C < D.length; C += 1)
        if (x = (x + m + D.length) % D.length, !D[x].disabled) {
          me(x);
          return;
        }
    }, qt = (m) => {
      if (j?.(m), !m.defaultPrevented) {
        if (m.key.length === 1 && m.key !== " " && !m.altKey && !m.ctrlKey && !m.metaKey && !m.nativeEvent.isComposing) {
          const x = Date.now(), C = m.key.toLowerCase(), Q = x - Pe.current.time < 600 ? Pe.current.text : "", fe = Q === C ? C : Q + C;
          Pe.current = { text: fe, time: x };
          const Et = G ? ne : D.findIndex((Se) => Se.value === Te), st = D.length;
          for (let Se = 0; Se < st; Se++) {
            const dt = (Et + (fe.length === 1 ? 1 : 0) + Se + st) % st, _t = D[dt];
            if (!_t.disabled && _t.label.toLowerCase().startsWith(fe)) {
              m.preventDefault(), J(!0), me(dt);
              break;
            }
          }
          return;
        }
        if (!G && (m.key === "ArrowDown" || m.key === "ArrowUp")) {
          m.preventDefault(), ot();
          return;
        }
        if (!G && (m.key === "Enter" || m.key === " ")) {
          m.preventDefault(), ot();
          return;
        }
        if (G) {
          if (m.key === "Tab") {
            J(!1);
            return;
          }
          if (m.key === "Home" || m.key === "End") {
            m.preventDefault();
            const x = D.map((C, Q) => C.disabled ? -1 : Q).filter((C) => C >= 0);
            me(
              m.key === "Home" ? x[0] ?? -1 : x[x.length - 1] ?? -1
            );
            return;
          }
          if (m.key === "Escape") {
            m.preventDefault(), m.stopPropagation(), J(!1);
            return;
          }
          if (m.key === "ArrowDown") {
            m.preventDefault(), ct(1);
            return;
          }
          if (m.key === "ArrowUp") {
            m.preventDefault(), ct(-1);
            return;
          }
          if (m.key === "Enter" || m.key === " ") {
            m.preventDefault();
            const x = D[ne];
            x && !x.disabled && (lt(x.value), J(!1));
          }
        }
      }
    };
    return /* @__PURE__ */ u("div", { className: `${q.wrapper}${l ? ` ${q.wrapperFullWidth}` : ""}`, children: [
      t && /* @__PURE__ */ u("label", { id: We, htmlFor: `${T}-trigger`, className: q.label, children: [
        t,
        r && /* @__PURE__ */ e("span", { className: q.required, "aria-hidden": "true", children: "*" })
      ] }),
      /* @__PURE__ */ u("div", { className: q.selectWrapper, ref: Y, children: [
        /* @__PURE__ */ u(
          "select",
          {
            ref: z,
            id: T,
            className: q.hiddenSelect,
            value: Te,
            required: r,
            disabled: h,
            name: k,
            form: f,
            autoComplete: y,
            "aria-invalid": !!n,
            "aria-describedby": [n ? $e : null, s && !n ? ke : null].filter(Boolean).join(" ") || void 0,
            "aria-hidden": "true",
            tabIndex: -1,
            onChange: g ?? (() => {
            }),
            onFocus: () => V.current?.focus(),
            ...W,
            children: [
              c && /* @__PURE__ */ e("option", { value: "", disabled: r, children: c }),
              D.map((m) => /* @__PURE__ */ e("option", { value: m.value, disabled: m.disabled, children: m.label }, m.value))
            ]
          }
        ),
        /* @__PURE__ */ u(
          "button",
          {
            ref: V,
            id: `${T}-trigger`,
            type: "button",
            className: It,
            disabled: h,
            role: "combobox",
            "aria-invalid": !!n,
            "aria-label": $,
            "aria-labelledby": E || (t ? We : void 0),
            "aria-describedby": Lt,
            "aria-required": r || void 0,
            "aria-haspopup": "listbox",
            "aria-expanded": G,
            "aria-controls": G ? Ae : void 0,
            "aria-activedescendant": G && ne >= 0 ? `${T}-option-${ne}` : void 0,
            onClick: () => G ? J(!1) : ot(),
            onKeyDown: qt,
            onFocus: (m) => v?.(m),
            onBlur: (m) => {
              w?.(m), Y.current?.contains(m.relatedTarget) || J(!1);
            },
            children: [
              Ke?.icon && /* @__PURE__ */ e("span", { className: q.optionIcon, "aria-hidden": "true", children: Ke.icon }),
              /* @__PURE__ */ e(
                "span",
                {
                  className: `${q.valueText}${Ke ? "" : ` ${q.placeholder}`}`,
                  children: Ct
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e("span", { className: q.chevron, "aria-hidden": "true", children: /* @__PURE__ */ e("svg", { width: "16", height: "16", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ e(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: 2,
            d: "M19 9l-7 7-7-7"
          }
        ) }) }),
        G && /* @__PURE__ */ e(
          "ul",
          {
            ref: it,
            id: Ae,
            role: "listbox",
            "aria-label": $,
            "aria-labelledby": E || (t ? We : void 0),
            className: q.menu,
            children: D.map((m, x) => {
              const C = m.value === Te, Q = x === ne;
              return /* @__PURE__ */ e("li", { role: "presentation", children: /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  role: "option",
                  id: `${T}-option-${x}`,
                  tabIndex: -1,
                  "aria-selected": C,
                  "aria-label": m.label,
                  "aria-describedby": m.description ? `${T}-option-${x}-description` : void 0,
                  className: [
                    q.option,
                    C ? q.optionSelected : "",
                    Q ? q.optionFocused : ""
                  ].filter(Boolean).join(" "),
                  disabled: m.disabled,
                  onMouseMove: () => {
                    m.disabled || me(x);
                  },
                  onMouseDown: (fe) => fe.preventDefault(),
                  onClick: () => {
                    lt(m.value), J(!1), V.current?.focus();
                  },
                  children: [
                    m.icon && /* @__PURE__ */ e("span", { className: q.optionIcon, "aria-hidden": "true", children: m.icon }),
                    /* @__PURE__ */ u("span", { className: q.optionLabel, children: [
                      /* @__PURE__ */ e("span", { children: m.label }),
                      m.description && /* @__PURE__ */ e("span", { id: `${T}-option-${x}-description`, className: q.optionDescription, children: m.description })
                    ] }),
                    /* @__PURE__ */ e(
                      "span",
                      {
                        className: `${q.optionCheck}${C ? ` ${q.optionCheckVisible}` : ""}`,
                        "aria-hidden": "true",
                        children: /* @__PURE__ */ e(
                          "svg",
                          {
                            width: "14",
                            height: "14",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            stroke: "currentColor",
                            children: /* @__PURE__ */ e(
                              "path",
                              {
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                strokeWidth: 2.25,
                                d: "M5 13l4 4L19 7"
                              }
                            )
                          }
                        )
                      }
                    )
                  ]
                }
              ) }, m.value);
            })
          }
        )
      ] }),
      n && /* @__PURE__ */ e("span", { id: $e, className: q.errorText, role: "alert", children: n }),
      s && !n && /* @__PURE__ */ e("span", { id: ke, className: q.hint, children: s })
    ] });
  }
);
Os.displayName = "Select";
const Ps = "_wrapper_u1o1m_1", Ks = "_row_u1o1m_13", Us = "_checkbox_u1o1m_27", Vs = "_hasError_u1o1m_101", Gs = "_sm_u1o1m_119", Xs = "_md_u1o1m_147", Ys = "_lg_u1o1m_175", Js = "_label_u1o1m_203", Qs = "_description_u1o1m_225", Zs = "_errorText_u1o1m_245", er = "_card_u1o1m_253", se = {
  wrapper: Ps,
  row: Ks,
  checkbox: Us,
  hasError: Vs,
  sm: Gs,
  md: Xs,
  lg: Ys,
  label: Js,
  description: Qs,
  errorText: Zs,
  card: er
}, tr = N.forwardRef(
  ({ label: t, description: o, error: n, size: s = "md", variant: r = "default", className: l, id: d, ...c }, a) => {
    const i = te(), _ = d ?? i, b = _ ? `${_}-error` : void 0, p = _ && o ? `${_}-desc` : void 0, g = [
      se.checkbox,
      se[s],
      n ? se.hasError : "",
      l ?? ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ u("label", { htmlFor: _, className: `${se.wrapper} ${se[s]} ${r === "card" ? se.card : ""}`, children: [
      /* @__PURE__ */ u("span", { className: se.row, children: [
        /* @__PURE__ */ e(
          "input",
          {
            ref: a,
            type: "checkbox",
            id: _,
            className: g,
            "aria-invalid": !!n,
            "aria-labelledby": t ? `${_}-label` : void 0,
            "aria-describedby": [n ? b : null, n ? null : p].filter(Boolean).join(" ") || void 0,
            ...c
          }
        ),
        t && /* @__PURE__ */ e("span", { id: `${_}-label`, className: se.label, children: t })
      ] }),
      o && !n && /* @__PURE__ */ e("span", { id: p, className: se.description, children: o }),
      n && /* @__PURE__ */ e("span", { id: b, className: se.errorText, role: "alert", children: n })
    ] });
  }
);
tr.displayName = "Checkbox";
const nr = "_fieldset_oa252_1", or = "_legend_oa252_19", sr = "_required_oa252_37", rr = "_group_oa252_47", ar = "_vertical_oa252_55", ir = "_horizontal_oa252_65", lr = "_option_oa252_77", cr = "_radio_oa252_89", dr = "_hasError_oa252_159", _r = "_sm_oa252_169", ur = "_md_oa252_171", hr = "_lg_oa252_173", pr = "_optionContent_oa252_177", mr = "_optionIcon_oa252_186", fr = "_optionMeta_oa252_187", br = "_cards_oa252_188", gr = "_optionLabel_oa252_207", vr = "_optionDescription_oa252_233", yr = "_hint_oa252_245", wr = "_errorText_oa252_257", R = {
  fieldset: nr,
  legend: or,
  required: sr,
  group: rr,
  vertical: ar,
  horizontal: ir,
  option: lr,
  radio: cr,
  hasError: dr,
  sm: _r,
  md: ur,
  lg: hr,
  optionContent: pr,
  optionIcon: mr,
  optionMeta: fr,
  cards: br,
  optionLabel: gr,
  optionDescription: vr,
  hint: yr,
  errorText: wr
}, zu = ({
  name: t,
  label: o,
  options: n,
  value: s,
  defaultValue: r,
  onChange: l,
  size: d = "md",
  orientation: c = "vertical",
  variant: a = "default",
  error: i,
  hint: _,
  required: b
}) => {
  const g = `vui-radiogroup-${N.useId().replace(/:/g, "")}`, w = `${g}-error`, v = `${g}-hint`, j = s !== void 0;
  return /* @__PURE__ */ u(
    "fieldset",
    {
      className: `${R.fieldset} ${R[d]}`,
      "aria-describedby": [i ? w : null, _ && !i ? v : null].filter(Boolean).join(" ") || void 0,
      children: [
        o && /* @__PURE__ */ u("legend", { className: R.legend, children: [
          o,
          b && /* @__PURE__ */ e("span", { className: R.required, "aria-hidden": "true", children: "*" })
        ] }),
        /* @__PURE__ */ e("div", { className: `${R.group} ${R[c]} ${a === "cards" ? R.cards : ""}`, children: n.map((h) => {
          const k = `${g}-${h.value}`, y = j ? { checked: s === h.value } : { defaultChecked: r === h.value };
          return /* @__PURE__ */ u("label", { className: R.option, htmlFor: k, children: [
            /* @__PURE__ */ e(
              "input",
              {
                type: "radio",
                id: k,
                name: t,
                value: h.value,
                disabled: h.disabled,
                required: b,
                onChange: () => l?.(h.value),
                className: `${R.radio} ${i ? R.hasError : ""}`,
                "aria-invalid": i ? !0 : void 0,
                "aria-labelledby": `${k}-label`,
                "aria-describedby": h.description ? `${k}-description` : void 0,
                ...y
              }
            ),
            h.icon && /* @__PURE__ */ e("span", { className: R.optionIcon, "aria-hidden": "true", children: h.icon }),
            /* @__PURE__ */ u("span", { className: R.optionContent, children: [
              /* @__PURE__ */ e("span", { id: `${k}-label`, className: R.optionLabel, children: h.label }),
              h.description && /* @__PURE__ */ e("span", { id: `${k}-description`, className: R.optionDescription, children: h.description }),
              h.meta && /* @__PURE__ */ e("span", { className: R.optionMeta, children: h.meta })
            ] })
          ] }, h.value);
        }) }),
        i && /* @__PURE__ */ e("span", { id: w, className: R.errorText, role: "alert", children: i }),
        _ && !i && /* @__PURE__ */ e("span", { id: v, className: R.hint, children: _ })
      ]
    }
  );
}, $r = "_wrapper_bvkv8_1", kr = "_labelRow_bvkv8_13", Nr = "_track_bvkv8_29", xr = "_input_bvkv8_45", jr = "_thumb_bvkv8_59", Br = "_labelText_bvkv8_126", Lr = "_sm_bvkv8_144", Cr = "_md_bvkv8_156", Ir = "_lg_bvkv8_168", qr = "_description_bvkv8_192", ue = {
  wrapper: $r,
  labelRow: kr,
  track: Nr,
  input: xr,
  thumb: jr,
  labelText: Br,
  sm: Lr,
  md: Cr,
  lg: Ir,
  description: qr
}, Er = N.forwardRef(
  ({ label: t, description: o, size: n = "md", className: s, id: r, ...l }, d) => {
    const c = te(), a = r ?? c, i = a && o ? `${a}-desc` : void 0;
    return /* @__PURE__ */ u("div", { className: `${ue.wrapper} ${ue[n]}`, children: [
      /* @__PURE__ */ u("label", { className: ue.labelRow, htmlFor: a, children: [
        /* @__PURE__ */ u("span", { className: ue.track, children: [
          /* @__PURE__ */ e(
            "input",
            {
              ref: d,
              type: "checkbox",
              role: "switch",
              id: a,
              className: `${ue.input} ${s ?? ""}`,
              "aria-describedby": i || void 0,
              ...l
            }
          ),
          /* @__PURE__ */ e("span", { className: ue.thumb, "aria-hidden": "true" })
        ] }),
        t && /* @__PURE__ */ e("span", { className: ue.labelText, children: t })
      ] }),
      o && /* @__PURE__ */ e("span", { id: i, className: ue.description, children: o })
    ] });
  }
);
Er.displayName = "Switch";
const Dr = "_overlay_1t05u_1", Wr = "_overlayFadeIn_1t05u_1", Tr = "_dialog_1t05u_37", Sr = "_dialogSlideUp_1t05u_1", Mr = "_sm_1t05u_77", Rr = "_md_1t05u_79", Fr = "_lg_1t05u_81", zr = "_xl_1t05u_83", Ar = "_header_1t05u_89", Hr = "_title_1t05u_101", Or = "_description_1t05u_117", Pr = "_body_1t05u_131", Kr = "_footer_1t05u_141", Ur = "_closeBtn_1t05u_161", ae = {
  overlay: Dr,
  overlayFadeIn: Wr,
  dialog: Tr,
  dialogSlideUp: Sr,
  sm: Mr,
  md: Rr,
  lg: Fr,
  xl: zr,
  header: Ar,
  title: Hr,
  description: Or,
  body: Pr,
  footer: Kr,
  closeBtn: Ur
}, ut = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])', wt = ({ children: t, className: o, ...n }) => /* @__PURE__ */ e("div", { className: `${ae.header} ${o ?? ""}`, ...n, children: t });
wt.displayName = "Dialog.Header";
const $t = ({ children: t, className: o, ...n }) => /* @__PURE__ */ e("div", { className: `${ae.body} ${o ?? ""}`, ...n, children: t });
$t.displayName = "Dialog.Body";
const kt = ({ children: t, className: o, ...n }) => /* @__PURE__ */ e("div", { className: `${ae.footer} ${o ?? ""}`, ...n, children: t });
kt.displayName = "Dialog.Footer";
const Vr = ({
  open: t,
  onClose: o,
  title: n,
  description: s,
  size: r = "md",
  children: l,
  className: d,
  closeOnOverlayClick: c = !0
}) => {
  const a = A(null), i = te(), _ = `vui-dialog-title-${i}`, b = `vui-dialog-desc-${i}`, p = A(o);
  p.current = o;
  const g = A(null);
  if (ie(() => {
    if (!t) return;
    g.current = document.activeElement;
    const v = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const h = requestAnimationFrame(() => {
      a.current?.querySelectorAll(ut)?.[0]?.focus();
    }), k = (y) => {
      if (y.key === "Escape") {
        p.current();
        return;
      }
      if (y.key === "Tab" && a.current) {
        const f = Array.from(
          a.current.querySelectorAll(ut)
        );
        if (f.length === 0) {
          y.preventDefault();
          return;
        }
        const $ = f[0], E = f[f.length - 1];
        y.shiftKey ? document.activeElement === $ && (E.focus(), y.preventDefault()) : document.activeElement === E && ($.focus(), y.preventDefault());
      }
    };
    return document.addEventListener("keydown", k), () => {
      cancelAnimationFrame(h), document.removeEventListener("keydown", k), document.body.style.overflow = v, g.current?.focus();
    };
  }, [t]), !t) return null;
  const w = (v) => {
    c && v.target === v.currentTarget && o();
  };
  return /* @__PURE__ */ e("div", { className: ae.overlay, onClick: w, role: "presentation", children: /* @__PURE__ */ u(
    "div",
    {
      ref: a,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": n ? _ : void 0,
      "aria-describedby": n && s ? b : void 0,
      className: [ae.dialog, ae[r], d ?? ""].filter(Boolean).join(" "),
      children: [
        n && /* @__PURE__ */ u("div", { className: ae.header, children: [
          /* @__PURE__ */ e("p", { id: _, className: ae.title, children: n }),
          s && /* @__PURE__ */ e("p", { id: b, className: ae.description, children: s })
        ] }),
        l,
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: ae.closeBtn,
            onClick: o,
            "aria-label": "Close dialog",
            children: /* @__PURE__ */ e(
              "svg",
              {
                width: "18",
                height: "18",
                fill: "none",
                viewBox: "0 0 24 24",
                stroke: "currentColor",
                "aria-hidden": "true",
                children: /* @__PURE__ */ e(
                  "path",
                  {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M6 18L18 6M6 6l12 12"
                  }
                )
              }
            )
          }
        )
      ]
    }
  ) });
}, et = Vr;
et.Header = wt;
et.Body = $t;
et.Footer = kt;
et.displayName = "Dialog";
const Gr = "_wrapper_kmlc5_1", Xr = "_tooltip_kmlc5_11", Yr = "_visible_kmlc5_49", Jr = "_top_kmlc5_59", Qr = "_bottom_kmlc5_71", Zr = "_left_kmlc5_83", ea = "_right_kmlc5_95", ta = "_arrow_kmlc5_109", na = "_arrowTop_kmlc5_121", oa = "_arrowBottom_kmlc5_139", sa = "_arrowLeft_kmlc5_157", ra = "_arrowRight_kmlc5_175", je = {
  wrapper: Gr,
  tooltip: Xr,
  visible: Yr,
  top: Jr,
  bottom: Qr,
  left: Zr,
  right: ea,
  arrow: ta,
  arrowTop: na,
  arrowBottom: oa,
  arrowLeft: sa,
  arrowRight: ra
}, Au = ({
  content: t,
  children: o,
  placement: n = "top",
  delay: s = 0
}) => {
  const [r, l] = U(!1), c = `vui-tooltip-${te().replace(/:/g, "")}`, a = N.useRef(null), i = () => {
    a.current && clearTimeout(a.current), s > 0 ? a.current = setTimeout(() => l(!0), s) : l(!0);
  }, _ = () => {
    a.current && clearTimeout(a.current), l(!1);
  };
  N.useEffect(
    () => () => {
      a.current && clearTimeout(a.current);
    },
    []
  ), N.useEffect(() => {
    const p = (g) => {
      g.key === "Escape" && _();
    };
    return document.addEventListener("keydown", p), () => document.removeEventListener("keydown", p);
  }, []);
  const b = N.cloneElement(o, {
    "aria-describedby": [o.props["aria-describedby"], r ? c : void 0].filter(Boolean).join(" ") || void 0
  });
  return /* @__PURE__ */ u(
    "span",
    {
      className: je.wrapper,
      onMouseEnter: i,
      onMouseLeave: _,
      onFocus: i,
      onBlur: _,
      children: [
        b,
        /* @__PURE__ */ u(
          "span",
          {
            id: c,
            role: "tooltip",
            className: [je.tooltip, je[n], r ? je.visible : ""].filter(Boolean).join(" "),
            "aria-hidden": !r,
            children: [
              t,
              /* @__PURE__ */ e(
                "span",
                {
                  className: `${je.arrow} ${je[`arrow${n.charAt(0).toUpperCase()}${n.slice(1)}`]}`,
                  "aria-hidden": "true"
                }
              )
            ]
          }
        )
      ]
    }
  );
}, aa = "_tabs_9u1en_1", ia = "_tablist_9u1en_9", la = "_underline_9u1en_19", ca = "_tab_9u1en_1", da = "_activeTab_9u1en_45", _a = "_pills_9u1en_56", ua = "_boxed_9u1en_98", ha = "_panel_9u1en_150", Be = {
  tabs: aa,
  tablist: ia,
  underline: la,
  tab: ca,
  activeTab: da,
  pills: _a,
  boxed: ua,
  panel: ha
}, Hu = ({
  items: t,
  defaultValue: o,
  value: n,
  onChange: s,
  variant: r = "underline"
}) => {
  const l = te(), d = n !== void 0, [c, a] = U(
    o ?? t.find((h) => !h.disabled)?.value ?? ""
  ), i = d ? n : c, _ = t.filter((h) => !h.disabled), b = _.find((h) => h.value === i)?.value ?? _[0]?.value, p = A(null), g = (h) => {
    d || a(h), s?.(h);
  }, w = (h, k) => {
    const y = _.findIndex(($) => $.value === t[k].value);
    if (!_.length) return;
    let f = null;
    if (h.key === "ArrowRight" ? f = (y + 1) % _.length : h.key === "ArrowLeft" ? f = (y - 1 + _.length) % _.length : h.key === "Home" ? f = 0 : h.key === "End" && (f = _.length - 1), f !== null) {
      h.preventDefault();
      const $ = _[f];
      g($.value), Array.from(
        p.current?.querySelectorAll("[role=tab]") ?? []
      ).find((L) => L.dataset.value === $.value)?.focus();
    }
  }, v = (h) => `vui-${l}-tabpanel-${h}`, j = (h) => `vui-${l}-tab-${h}`;
  return /* @__PURE__ */ u("div", { className: Be.tabs, children: [
    /* @__PURE__ */ e(
      "div",
      {
        ref: p,
        role: "tablist",
        className: [Be.tablist, Be[r]].filter(Boolean).join(" "),
        children: t.map((h, k) => /* @__PURE__ */ e(
          "button",
          {
            id: j(h.value),
            role: "tab",
            type: "button",
            "data-value": h.value,
            "aria-selected": b === h.value,
            "aria-controls": v(h.value),
            disabled: h.disabled,
            tabIndex: b === h.value ? 0 : -1,
            className: [Be.tab, b === h.value ? Be.activeTab : ""].filter(Boolean).join(" "),
            onClick: () => g(h.value),
            onKeyDown: (y) => w(y, k),
            children: h.label
          },
          h.value
        ))
      }
    ),
    t.map((h) => /* @__PURE__ */ e(
      "div",
      {
        id: v(h.value),
        role: "tabpanel",
        "aria-labelledby": j(h.value),
        hidden: b !== h.value,
        tabIndex: 0,
        className: Be.panel,
        children: h.children
      },
      h.value
    ))
  ] });
}, pa = "_accordion_n0dlq_1", ma = "_bordered_n0dlq_13", fa = "_item_n0dlq_25", ba = "_flush_n0dlq_33", ga = "_separated_n0dlq_41", va = "_heading_n0dlq_69", ya = "_trigger_n0dlq_79", wa = "_icon_n0dlq_143", $a = "_open_n0dlq_159", ka = "_contentOuter_n0dlq_169", Na = "_contentInner_n0dlq_189", le = {
  accordion: pa,
  bordered: ma,
  item: fa,
  flush: ba,
  separated: ga,
  heading: va,
  trigger: ya,
  icon: wa,
  open: $a,
  contentOuter: ka,
  contentInner: Na
}, Ou = ({
  items: t,
  defaultValue: o,
  value: n,
  onChange: s,
  multiple: r = !1,
  variant: l = "bordered"
}) => {
  const d = n !== void 0, c = (p) => p ? Array.isArray(p) ? p : [p] : [], [a, i] = U(c(o)), _ = d ? c(n) : a, b = (p) => {
    let g;
    _.includes(p) ? g = _.filter((w) => w !== p) : g = r ? [..._, p] : [p], d || i(g), s?.(r ? g : g[0] ?? "");
  };
  return /* @__PURE__ */ e("div", { className: [le.accordion, le[l]].filter(Boolean).join(" "), children: t.map((p) => {
    const g = _.includes(p.value), w = `vui-accordion-trigger-${p.value}`, v = `vui-accordion-panel-${p.value}`;
    return /* @__PURE__ */ u(
      "div",
      {
        className: [le.item, g ? le.open : ""].filter(Boolean).join(" "),
        children: [
          /* @__PURE__ */ e("h3", { className: le.heading, children: /* @__PURE__ */ u(
            "button",
            {
              id: w,
              type: "button",
              "aria-expanded": g,
              "aria-controls": v,
              disabled: p.disabled,
              className: le.trigger,
              onClick: () => !p.disabled && b(p.value),
              children: [
                /* @__PURE__ */ e("span", { children: p.title }),
                /* @__PURE__ */ e("span", { className: le.icon, "aria-hidden": "true", children: /* @__PURE__ */ e(
                  "svg",
                  {
                    width: "16",
                    height: "16",
                    fill: "none",
                    viewBox: "0 0 24 24",
                    stroke: "currentColor",
                    children: /* @__PURE__ */ e(
                      "path",
                      {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                        d: "M19 9l-7 7-7-7"
                      }
                    )
                  }
                ) })
              ]
            }
          ) }),
          /* @__PURE__ */ e(
            "div",
            {
              id: v,
              role: "region",
              "aria-labelledby": w,
              className: le.contentOuter,
              children: /* @__PURE__ */ e("div", { className: le.contentInner, children: p.content })
            }
          )
        ]
      },
      p.value
    );
  }) });
}, xa = "_alert_1d0wp_1", ja = "_icon_1d0wp_23", Ba = "_content_1d0wp_37", La = "_title_1d0wp_47", Ca = "_body_1d0wp_61", Ia = "_closeBtn_1d0wp_69", qa = "_info_1d0wp_127", Ea = "_success_1d0wp_139", Da = "_warning_1d0wp_151", Wa = "_danger_1d0wp_163", be = {
  alert: xa,
  icon: ja,
  content: Ba,
  title: La,
  body: Ca,
  closeBtn: Ia,
  info: qa,
  success: Ea,
  warning: Da,
  danger: Wa
}, Ta = () => /* @__PURE__ */ e("svg", { width: "20", height: "20", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  }
) }), Sa = () => /* @__PURE__ */ e("svg", { width: "20", height: "20", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  }
) }), Ma = () => /* @__PURE__ */ e("svg", { width: "20", height: "20", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
  }
) }), Ra = () => /* @__PURE__ */ e("svg", { width: "20", height: "20", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", children: /* @__PURE__ */ e(
  "path",
  {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 2,
    d: "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
  }
) }), Fa = {
  info: /* @__PURE__ */ e(Ta, {}),
  success: /* @__PURE__ */ e(Sa, {}),
  warning: /* @__PURE__ */ e(Ma, {}),
  danger: /* @__PURE__ */ e(Ra, {})
}, Pu = ({
  variant: t = "info",
  title: o,
  icon: n,
  onClose: s,
  children: r,
  className: l,
  ...d
}) => {
  const c = [be.alert, be[t], l ?? ""].filter(Boolean).join(" "), a = n !== void 0 ? n : Fa[t];
  return /* @__PURE__ */ u("div", { className: c, role: "alert", ...d, children: [
    a && /* @__PURE__ */ e("span", { className: be.icon, "aria-hidden": "true", children: a }),
    /* @__PURE__ */ u("div", { className: be.content, children: [
      o && /* @__PURE__ */ e("p", { className: be.title, children: o }),
      /* @__PURE__ */ e("div", { className: be.body, children: r })
    ] }),
    s && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: be.closeBtn,
        onClick: s,
        "aria-label": "Dismiss alert",
        children: /* @__PURE__ */ e(
          "svg",
          {
            width: "16",
            height: "16",
            fill: "none",
            viewBox: "0 0 24 24",
            stroke: "currentColor",
            "aria-hidden": "true",
            children: /* @__PURE__ */ e(
              "path",
              {
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: 2,
                d: "M6 18L18 6M6 6l12 12"
              }
            )
          }
        )
      }
    )
  ] });
}, za = "_divider_togac_1", Aa = "_horizontal_togac_11", Ha = "_vertical_togac_23", Oa = "_withLabel_togac_37", Pa = "_label_togac_65", Ve = {
  divider: za,
  horizontal: Aa,
  vertical: Ha,
  withLabel: Oa,
  label: Pa
}, Ku = ({
  orientation: t = "horizontal",
  label: o,
  className: n,
  ...s
}) => {
  const r = [
    Ve.divider,
    Ve[t],
    o ? Ve.withLabel : "",
    n ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      role: "separator",
      "aria-orientation": t,
      className: r,
      ...s,
      children: o && /* @__PURE__ */ e("span", { className: Ve.label, children: o })
    }
  );
}, Ka = "_spinner_19val_1", Ua = "_svg_19val_15", Va = "_spin_19val_1", Ga = "_track_19val_33", Xa = "_arc_19val_41", Ya = "_sm_19val_53", Ja = "_md_19val_65", Qa = "_lg_19val_77", Za = "_primary_19val_91", ei = "_muted_19val_99", ti = "_white_19val_107", Le = {
  spinner: Ka,
  svg: Ua,
  spin: Va,
  track: Ga,
  arc: Xa,
  sm: Ya,
  md: Ja,
  lg: Qa,
  primary: Za,
  muted: ei,
  white: ti
}, Uu = ({
  size: t = "md",
  color: o = "primary",
  label: n = "Loading…",
  className: s,
  ...r
}) => {
  const l = [Le.spinner, Le[t], Le[o], s ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ e("span", { className: l, role: "status", "aria-label": n, ...r, children: /* @__PURE__ */ u(
    "svg",
    {
      className: Le.svg,
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ e(
          "circle",
          {
            className: Le.track,
            cx: "12",
            cy: "12",
            r: "10",
            stroke: "currentColor",
            strokeWidth: "3"
          }
        ),
        /* @__PURE__ */ e(
          "circle",
          {
            className: Le.arc,
            cx: "12",
            cy: "12",
            r: "10",
            stroke: "currentColor",
            strokeWidth: "3",
            strokeLinecap: "round"
          }
        )
      ]
    }
  ) });
}, ni = "_block_bhe54_1", oi = "_stack_bhe54_25", rt = {
  block: ni,
  stack: oi
}, ge = (t) => {
  if (t !== void 0)
    return typeof t == "number" ? `${t}px` : t;
}, Vu = ({
  width: t,
  height: o,
  radius: n,
  lines: s,
  gap: r,
  className: l,
  style: d,
  ...c
}) => {
  if (s && s > 1) {
    const a = ge(r) ?? "0.5rem";
    return /* @__PURE__ */ e(
      "span",
      {
        className: [rt.stack, l ?? ""].filter(Boolean).join(" "),
        style: { gap: a, ...d },
        "aria-hidden": "true",
        ...c,
        children: Array.from({ length: s }).map((i, _) => {
          const b = _ === s - 1;
          return /* @__PURE__ */ e(
            "span",
            {
              className: rt.block,
              style: {
                width: b ? "75%" : ge(t) ?? "100%",
                height: ge(o) ?? "1rem",
                borderRadius: ge(n) ?? "var(--vui-radius-sm, 0.375rem)"
              }
            },
            _
          );
        })
      }
    );
  }
  return /* @__PURE__ */ e(
    "span",
    {
      className: [rt.block, l ?? ""].filter(Boolean).join(" "),
      style: {
        width: ge(t),
        height: ge(o) ?? "1rem",
        borderRadius: ge(n) ?? "var(--vui-radius-sm, 0.375rem)",
        ...d
      },
      "aria-hidden": "true",
      ...c
    }
  );
}, si = "_wrapper_1t4rx_1", ri = "_labelRow_1t4rx_15", ai = "_label_1t4rx_15", ii = "_value_1t4rx_43", li = "_track_1t4rx_59", ci = "_sm_1t4rx_73", di = "_md_1t4rx_75", _i = "_lg_1t4rx_77", ui = "_bar_1t4rx_81", hi = "_primary_1t4rx_93", pi = "_success_1t4rx_95", mi = "_warning_1t4rx_97", fi = "_danger_1t4rx_99", he = {
  wrapper: si,
  labelRow: ri,
  label: ai,
  value: ii,
  track: li,
  sm: ci,
  md: di,
  lg: _i,
  bar: ui,
  primary: hi,
  success: pi,
  warning: mi,
  danger: fi
}, Gu = ({
  value: t,
  variant: o = "primary",
  size: n = "md",
  label: s,
  showValue: r = !1,
  className: l,
  "aria-label": d,
  "aria-labelledby": c,
  "aria-describedby": a,
  ...i
}) => {
  const _ = Number.isFinite(t) ? Math.min(100, Math.max(0, t)) : 0;
  return /* @__PURE__ */ u("div", { className: [he.wrapper, l ?? ""].filter(Boolean).join(" "), ...i, children: [
    (s || r) && /* @__PURE__ */ u("div", { className: he.labelRow, children: [
      s && /* @__PURE__ */ e("span", { className: he.label, children: s }),
      r && /* @__PURE__ */ u("span", { className: he.value, children: [
        _,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e(
      "div",
      {
        className: [he.track, he[n]].filter(Boolean).join(" "),
        role: "progressbar",
        "aria-valuenow": _,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-label": d ?? s ?? `${_}%`,
        "aria-labelledby": c,
        "aria-describedby": a,
        children: /* @__PURE__ */ e(
          "div",
          {
            className: [he.bar, he[o]].filter(Boolean).join(" "),
            style: { width: `${_}%` }
          }
        )
      }
    )
  ] });
}, bi = "_container_7wdjc_1", gi = "_toast_7wdjc_27", vi = "_slideUp_7wdjc_1", yi = "_message_7wdjc_61", wi = "_close_7wdjc_75", $i = "_info_7wdjc_125", ki = "_success_7wdjc_137", Ni = "_warning_7wdjc_149", xi = "_danger_7wdjc_161", ze = {
  container: bi,
  toast: gi,
  slideUp: vi,
  message: yi,
  close: wi,
  info: $i,
  success: ki,
  warning: Ni,
  danger: xi
}, Nt = Wt(null);
let ji = 0;
const Bi = () => /* @__PURE__ */ e(
  "svg",
  {
    width: "14",
    height: "14",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    "aria-hidden": "true",
    children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" })
  }
), Li = ({ item: t, onRemove: o }) => {
  const n = A(null);
  ie(() => {
    const r = t.duration ?? 4e3;
    return r > 0 && (n.current = setTimeout(() => o(t.id), r)), () => {
      n.current && clearTimeout(n.current);
    };
  }, [t.id, t.duration, o]);
  const s = [ze.toast, ze[t.variant ?? "info"]].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: s, role: "alert", "aria-live": "assertive", children: [
    /* @__PURE__ */ e("span", { className: ze.message, children: t.message }),
    /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: ze.close,
        onClick: () => o(t.id),
        "aria-label": "Dismiss notification",
        children: /* @__PURE__ */ e(Bi, {})
      }
    )
  ] });
}, Xu = ({ children: t }) => {
  const [o, n] = U([]), [s, r] = U(!1);
  ie(() => r(!0), []);
  const l = De((c) => {
    const a = `toast-${++ji}`;
    n((i) => [...i, { ...c, id: a }]);
  }, []), d = De((c) => {
    n((a) => a.filter((i) => i.id !== c));
  }, []);
  return /* @__PURE__ */ u(Nt.Provider, { value: { addToast: l, removeToast: d }, children: [
    t,
    s && at(
      /* @__PURE__ */ e("div", { className: ze.container, "aria-label": "Notifications", children: o.map((c) => /* @__PURE__ */ e(Li, { item: c, onRemove: d }, c.id)) }),
      document.body
    )
  ] });
}, Yu = () => {
  const t = Dt(Nt);
  if (!t)
    throw new Error("useToast must be used inside <ToastProvider>");
  return t;
}, Ci = "_avatar_rlwt5_1", Ii = "_neutral_rlwt5_22", qi = "_blue_rlwt5_25", Ei = "_violet_rlwt5_28", Di = "_rose_rlwt5_31", Wi = "_amber_rlwt5_34", Ti = "_emerald_rlwt5_37", Si = "_xs_rlwt5_40", Mi = "_sm_rlwt5_45", Ri = "_md_rlwt5_50", Fi = "_lg_rlwt5_55", zi = "_xl_rlwt5_60", Ai = "_circle_rlwt5_65", Hi = "_square_rlwt5_68", Oi = "_ring_rlwt5_71", Pi = "_img_rlwt5_75", Ki = "_initials_rlwt5_82", Ui = "_fallbackIcon_rlwt5_86", Vi = "_status_rlwt5_91", Gi = "_online_rlwt5_104", Xi = "_away_rlwt5_107", Yi = "_busy_rlwt5_110", Ji = "_offline_rlwt5_113", Qi = "_statusPulse_rlwt5_123", Zi = "_avatarStatusPulse_rlwt5_1", el = "_group_rlwt5_126", tl = "_groupItem_rlwt5_132", nl = "_overflow_rlwt5_148", S = {
  avatar: Ci,
  neutral: Ii,
  blue: qi,
  violet: Ei,
  rose: Di,
  amber: Wi,
  emerald: Ti,
  xs: Si,
  sm: Mi,
  md: Ri,
  lg: Fi,
  xl: zi,
  circle: Ai,
  square: Hi,
  ring: Oi,
  img: Pi,
  initials: Ki,
  fallbackIcon: Ui,
  status: Vi,
  online: Gi,
  away: Xi,
  busy: Yi,
  offline: Ji,
  statusPulse: Qi,
  avatarStatusPulse: Zi,
  group: el,
  groupItem: tl,
  overflow: nl
}, ht = ["blue", "violet", "rose", "amber", "emerald"];
function ol(t) {
  let o = 0;
  for (const n of t)
    o = o * 31 + n.codePointAt(0) >>> 0;
  return ht[o % ht.length];
}
const xt = N.forwardRef(
  ({
    src: t,
    alt: o,
    name: n,
    size: s = "md",
    shape: r = "circle",
    status: l,
    statusAnimation: d = "none",
    tone: c = "auto",
    ring: a = !1,
    className: i,
    ..._
  }, b) => {
    const [p, g] = U(), w = n?.trim().split(/\s+/).filter(Boolean) ?? [], v = w.length ? (Array.from(w[0])[0] + (w.length > 1 ? Array.from(w[w.length - 1])[0] : "")).toUpperCase() : null, j = c === "auto" ? n?.trim() ? ol(n.trim()) : "neutral" : c, h = [o?.trim() || n?.trim() || "Avatar", l].filter(Boolean).join(", ");
    return /* @__PURE__ */ u(
      "span",
      {
        ref: b,
        className: [
          S.avatar,
          S[s],
          S[r],
          S[j],
          a ? S.ring : "",
          i
        ].filter(Boolean).join(" "),
        role: "img",
        "aria-label": h,
        ..._,
        children: [
          t && t !== p ? /* @__PURE__ */ e(
            "img",
            {
              src: t,
              alt: "",
              className: S.img,
              onError: () => g(t)
            },
            t
          ) : v ? /* @__PURE__ */ e("span", { className: S.initials, "aria-hidden": "true", children: v }) : /* @__PURE__ */ u(
            "svg",
            {
              className: S.fallbackIcon,
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.6",
              "aria-hidden": "true",
              children: [
                /* @__PURE__ */ e("circle", { cx: "12", cy: "8", r: "3.5" }),
                /* @__PURE__ */ e("path", { d: "M5 20v-2a7 7 0 0 1 14 0v2", strokeLinecap: "round" })
              ]
            }
          ),
          l && /* @__PURE__ */ e(
            "span",
            {
              className: [
                S.status,
                S[l],
                d === "pulse" ? S.statusPulse : ""
              ].filter(Boolean).join(" "),
              "aria-hidden": "true"
            }
          )
        ]
      }
    );
  }
);
xt.displayName = "Avatar";
const jt = ({
  children: t,
  size: o = "md",
  max: n = 5,
  className: s,
  ...r
}) => {
  const l = N.Children.toArray(t).filter(
    (i) => N.isValidElement(i)
  ), d = Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 5, c = l.slice(d), a = `${c.length} more members${c.some((i) => i.props.name) ? ": " + c.map((i) => i.props.name).filter(Boolean).join(", ") : ""}`;
  return /* @__PURE__ */ u(
    "span",
    {
      className: [S.group, s].filter(Boolean).join(" "),
      role: "group",
      "aria-label": "Team members",
      ...r,
      children: [
        l.slice(0, d).map((i, _) => /* @__PURE__ */ e(
          "span",
          {
            className: S.groupItem,
            title: i.props.name,
            children: N.cloneElement(i, { size: o })
          },
          i.key ?? _
        )),
        c.length > 0 && /* @__PURE__ */ e("span", { className: S.groupItem, children: /* @__PURE__ */ u(
          "span",
          {
            className: [
              S.avatar,
              S[o],
              S.circle,
              S.neutral,
              S.overflow
            ].join(" "),
            role: "img",
            "aria-label": a,
            title: a,
            children: [
              "+",
              c.length
            ]
          }
        ) })
      ]
    }
  );
};
jt.displayName = "Avatar.Group";
const Ju = Object.assign(xt, { Group: jt }), sl = "_tag_13xr3_1", rl = "_sm_13xr3_27", al = "_md_13xr3_37", il = "_lg_13xr3_47", ll = "_info_13xr3_71", cl = "_success_13xr3_83", dl = "_warning_13xr3_95", _l = "_danger_13xr3_107", ul = "_primary_13xr3_119", hl = "_label_13xr3_131", pl = "_icon_13xr3_139", ml = "_close_13xr3_149", Ce = {
  tag: sl,
  sm: rl,
  md: al,
  lg: il,
  default: "_default_13xr3_59",
  info: ll,
  success: cl,
  warning: dl,
  danger: _l,
  primary: ul,
  label: hl,
  icon: pl,
  close: ml
}, Qu = ({
  variant: t = "default",
  size: o = "md",
  onClose: n,
  leftIcon: s,
  children: r,
  className: l,
  ...d
}) => {
  const c = [Ce.tag, Ce[t], Ce[o], l ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: c, ...d, children: [
    s && /* @__PURE__ */ e("span", { className: Ce.icon, "aria-hidden": "true", children: s }),
    /* @__PURE__ */ e("span", { className: Ce.label, children: r }),
    n && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: Ce.close,
        onClick: (a) => {
          a.stopPropagation(), n();
        },
        "aria-label": "Remove",
        children: /* @__PURE__ */ e("svg", { width: "10", height: "10", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5, d: "M6 18L18 6M6 6l12 12" }) })
      }
    )
  ] });
}, fl = "_root_1ez7g_1", bl = "_icon_1ez7g_21", gl = "_title_1ez7g_45", vl = "_description_1ez7g_61", yl = "_action_1ez7g_77", Fe = {
  root: fl,
  icon: bl,
  title: gl,
  description: vl,
  action: yl
}, Zu = ({
  icon: t,
  title: o,
  description: n,
  action: s,
  className: r,
  ...l
}) => /* @__PURE__ */ u("div", { className: [Fe.root, r ?? ""].filter(Boolean).join(" "), ...l, children: [
  t && /* @__PURE__ */ e("span", { className: Fe.icon, "aria-hidden": "true", children: t }),
  /* @__PURE__ */ e("p", { className: Fe.title, children: o }),
  n && /* @__PURE__ */ e("p", { className: Fe.description, children: n }),
  s && /* @__PURE__ */ e("div", { className: Fe.action, children: s })
] }), wl = "_nav_2mf5u_1", $l = "_list_2mf5u_9", kl = "_item_2mf5u_29", Nl = "_separator_2mf5u_39", xl = "_crumb_2mf5u_53", jl = "_link_2mf5u_65", Bl = "_current_2mf5u_99", ce = {
  nav: wl,
  list: $l,
  item: kl,
  separator: Nl,
  crumb: xl,
  link: jl,
  current: Bl
}, Ll = () => /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 18l6-6-6-6" }) }), e1 = ({
  items: t,
  separator: o,
  className: n,
  ...s
}) => {
  const r = o ?? /* @__PURE__ */ e(Ll, {});
  return /* @__PURE__ */ e("nav", { "aria-label": "Breadcrumb", className: [ce.nav, n ?? ""].filter(Boolean).join(" "), ...s, children: /* @__PURE__ */ e("ol", { className: ce.list, children: t.map((l, d) => {
    const c = d === t.length - 1;
    return /* @__PURE__ */ u("li", { className: ce.item, children: [
      d > 0 && /* @__PURE__ */ e("span", { className: ce.separator, "aria-hidden": "true", children: r }),
      c || !l.href ? /* @__PURE__ */ e(
        "span",
        {
          className: [ce.crumb, c ? ce.current : ce.link].filter(Boolean).join(" "),
          "aria-current": c ? "page" : void 0,
          children: l.label
        }
      ) : /* @__PURE__ */ e("a", { href: l.href, className: [ce.crumb, ce.link].filter(Boolean).join(" "), children: l.label })
    ] }, d);
  }) }) });
}, Cl = "_nav_bkqpr_1", Il = "_list_bkqpr_10", ql = "_btn_bkqpr_21", El = "_disabled_bkqpr_42", Dl = "_active_bkqpr_42", Wl = "_dots_bkqpr_65", P = {
  nav: Cl,
  list: Il,
  btn: ql,
  disabled: El,
  active: Dl,
  dots: Wl
};
function Ge(t, o) {
  const n = o - t + 1;
  return Array.from({ length: n }, (s, r) => t + r);
}
function Tl(t, o, n) {
  const s = n * 2 + 5;
  if (o <= s)
    return Ge(1, o);
  const r = Math.max(t - n, 1), l = Math.min(t + n, o), d = r > 2, c = l < o - 1;
  return !d && c ? [...Ge(1, 3 + n * 2), "...", o] : d && !c ? [1, "...", ...Ge(o - (2 + n * 2), o)] : [1, "...", ...Ge(r, l), "...", o];
}
const Sl = () => /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 18l-6-6 6-6" }) }), Ml = () => /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 18l6-6-6-6" }) }), Rl = () => /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M11 17l-5-5 5-5M18 17l-5-5 5-5" }) }), Fl = () => /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 17l5-5-5-5M6 17l5-5-5-5" }) }), t1 = ({
  page: t,
  totalPages: o,
  onChange: n,
  siblingCount: s = 1,
  showFirstLast: r = !0,
  className: l,
  ...d
}) => {
  const c = Tl(t, o, s), a = (i) => {
    i < 1 || i > o || i === t || n(i);
  };
  return /* @__PURE__ */ e(
    "nav",
    {
      "aria-label": "Pagination",
      className: [P.nav, l ?? ""].filter(Boolean).join(" "),
      ...d,
      children: /* @__PURE__ */ u("ul", { className: P.list, children: [
        r && /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: [P.btn, t === 1 ? P.disabled : ""].filter(Boolean).join(" "),
            onClick: () => a(1),
            disabled: t === 1,
            "aria-label": "First page",
            children: /* @__PURE__ */ e(Rl, {})
          }
        ) }),
        /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: [P.btn, t === 1 ? P.disabled : ""].filter(Boolean).join(" "),
            onClick: () => a(t - 1),
            disabled: t === 1,
            "aria-label": "Previous page",
            children: /* @__PURE__ */ e(Sl, {})
          }
        ) }),
        c.map(
          (i, _) => i === "..." ? /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e("span", { className: P.dots, children: "…" }) }, `dots-${_}`) : /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
            "button",
            {
              type: "button",
              className: [P.btn, i === t ? P.active : ""].filter(Boolean).join(" "),
              onClick: () => a(i),
              "aria-label": `Page ${i}`,
              "aria-current": i === t ? "page" : void 0,
              children: i
            }
          ) }, i)
        ),
        /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: [P.btn, t === o ? P.disabled : ""].filter(Boolean).join(" "),
            onClick: () => a(t + 1),
            disabled: t === o,
            "aria-label": "Next page",
            children: /* @__PURE__ */ e(Ml, {})
          }
        ) }),
        r && /* @__PURE__ */ e("li", { children: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            className: [P.btn, t === o ? P.disabled : ""].filter(Boolean).join(" "),
            onClick: () => a(o),
            disabled: t === o,
            "aria-label": "Last page",
            children: /* @__PURE__ */ e(Fl, {})
          }
        ) })
      ] })
    }
  );
}, zl = "_root_qjqrq_1", Al = "_horizontal_qjqrq_11", Hl = "_vertical_qjqrq_21", Ol = "_step_qjqrq_31", Pl = "_connector_qjqrq_67", Kl = "_indicator_qjqrq_77", Ul = "_circle_qjqrq_113", Vl = "_pending_qjqrq_181", Gl = "_active_qjqrq_193", Xl = "_completed_qjqrq_205", Yl = "_content_qjqrq_227", Jl = "_label_qjqrq_259", Ql = "_description_qjqrq_283", K = {
  root: zl,
  horizontal: Al,
  vertical: Hl,
  step: Ol,
  connector: Pl,
  indicator: Kl,
  circle: Ul,
  pending: Vl,
  active: Gl,
  completed: Xl,
  content: Yl,
  label: Jl,
  description: Ql
}, Zl = () => /* @__PURE__ */ e("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5, d: "M5 13l4 4L19 7" }) }), n1 = ({
  steps: t,
  currentStep: o,
  orientation: n = "horizontal",
  variant: s = "default",
  className: r,
  ...l
}) => {
  const d = [
    K.root,
    K[n],
    K[s],
    r ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      className: d,
      role: "list",
      "aria-label": "Steps",
      ...l,
      children: t.map((c, a) => {
        const i = a + 1, _ = i < o, b = i === o, p = a === t.length - 1, g = [
          K.step,
          _ ? K.completed : "",
          b ? K.active : "",
          !_ && !b ? K.pending : ""
        ].filter(Boolean).join(" ");
        return /* @__PURE__ */ u(
          "div",
          {
            className: g,
            role: "listitem",
            "aria-current": b ? "step" : void 0,
            "aria-label": s === "compact" ? c.label : void 0,
            children: [
              /* @__PURE__ */ u("div", { className: K.indicator, children: [
                /* @__PURE__ */ e("span", { className: K.circle, children: _ ? /* @__PURE__ */ e(Zl, {}) : /* @__PURE__ */ e("span", { children: i }) }),
                !p && /* @__PURE__ */ e("span", { className: K.connector, "aria-hidden": "true" })
              ] }),
              s !== "compact" && /* @__PURE__ */ u("div", { className: K.content, children: [
                /* @__PURE__ */ e("span", { className: K.label, children: c.label }),
                c.description && /* @__PURE__ */ e("span", { className: K.description, children: c.description })
              ] })
            ]
          },
          a
        );
      })
    }
  );
}, ec = "_triggerWrapper_19jeq_1", tc = "_popover_19jeq_11", nc = "_fadeIn_19jeq_1", oc = "_arrow_19jeq_47", sc = "_bottom_19jeq_67", rc = "_top_19jeq_83", ac = "_right_19jeq_99", ic = "_left_19jeq_115", Xe = {
  triggerWrapper: ec,
  popover: tc,
  fadeIn: nc,
  arrow: oc,
  bottom: sc,
  top: rc,
  right: ac,
  left: ic
};
function lc(t, o, n) {
  const { top: s, left: r, bottom: l, right: d, width: c, height: a } = t, i = o.offsetWidth, _ = o.offsetHeight, b = 8;
  switch (n) {
    case "top":
      return { top: s - _ - b + window.scrollY, left: r + c / 2 - i / 2 + window.scrollX };
    case "bottom":
      return { top: l + b + window.scrollY, left: r + c / 2 - i / 2 + window.scrollX };
    case "left":
      return { top: s + a / 2 - _ / 2 + window.scrollY, left: r - i - b + window.scrollX };
    case "right":
      return { top: s + a / 2 - _ / 2 + window.scrollY, left: d + b + window.scrollX };
  }
}
const o1 = ({
  trigger: t,
  content: o,
  placement: n = "bottom",
  open: s,
  onOpenChange: r,
  className: l
}) => {
  const d = s !== void 0, [c, a] = U(!1), i = d ? s : c, _ = A(null), b = A(null), [p, g] = U({ top: 0, left: 0 }), w = De(
    (h) => {
      d || a(h), r?.(h);
    },
    [d, r]
  ), v = De(() => {
    if (!_.current || !b.current) return;
    const h = _.current.getBoundingClientRect();
    g(lc(h, b.current, n));
  }, [n]);
  ie(() => {
    if (i)
      return v(), window.addEventListener("resize", v), window.addEventListener("scroll", v, !0), () => {
        window.removeEventListener("resize", v), window.removeEventListener("scroll", v, !0);
      };
  }, [i, v]), ie(() => {
    if (!i) return;
    const h = (y) => {
      !_.current?.contains(y.target) && !b.current?.contains(y.target) && w(!1);
    }, k = (y) => {
      y.key === "Escape" && w(!1);
    };
    return document.addEventListener("mousedown", h), document.addEventListener("keydown", k), () => {
      document.removeEventListener("mousedown", h), document.removeEventListener("keydown", k);
    };
  }, [i, w]);
  const j = [Xe.popover, Xe[n], l ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ u(bt, { children: [
    /* @__PURE__ */ e(
      "span",
      {
        ref: _,
        className: Xe.triggerWrapper,
        onClick: () => w(!i),
        "aria-expanded": i,
        "aria-haspopup": "true",
        children: t
      }
    ),
    i && typeof document < "u" && at(
      /* @__PURE__ */ u(
        "div",
        {
          ref: b,
          className: j,
          style: { top: p.top, left: p.left },
          role: "dialog",
          children: [
            /* @__PURE__ */ e("div", { className: Xe.arrow, "aria-hidden": "true" }),
            o
          ]
        }
      ),
      document.body
    )
  ] });
}, cc = "_triggerWrapper_12t8q_1", dc = "_menu_12t8q_11", _c = "_item_12t8q_45", uc = "_itemDisabled_12t8q_81", hc = "_itemIcon_12t8q_111", pc = "_separator_12t8q_125", Ie = {
  triggerWrapper: cc,
  menu: dc,
  item: _c,
  itemDisabled: uc,
  itemIcon: hc,
  separator: pc
};
function mc(t, o, n) {
  const { top: s, left: r, bottom: l, right: d } = t, c = o.offsetHeight, a = o.offsetWidth, i = 4;
  switch (n) {
    case "bottom-start":
      return { top: l + i + window.scrollY, left: r + window.scrollX };
    case "bottom-end":
      return { top: l + i + window.scrollY, left: d - a + window.scrollX };
    case "top-start":
      return { top: s - c - i + window.scrollY, left: r + window.scrollX };
    case "top-end":
      return { top: s - c - i + window.scrollY, left: d - a + window.scrollX };
    default:
      return { top: l + i + window.scrollY, left: r + window.scrollX };
  }
}
const s1 = ({
  trigger: t,
  items: o,
  placement: n = "bottom-start",
  className: s
}) => {
  const [r, l] = U(!1), d = te(), c = A("first"), a = A({ text: "", time: 0 }), i = A(null), _ = A(null), [b, p] = U({ top: 0, left: 0 }), g = () => i.current?.querySelector("button, a, [tabindex]")?.focus(), w = () => Array.from(
    _.current?.querySelectorAll('[role="menuitem"]:not(:disabled)') ?? []
  ), v = N.isValidElement(t) && t.props.disabled, j = {
    "aria-haspopup": "menu",
    "aria-expanded": r,
    "aria-controls": r ? d : void 0
  }, h = N.isValidElement(t) ? N.cloneElement(t, j) : /* @__PURE__ */ e("button", { type: "button", ...j, children: t }), k = De(() => {
    if (!i.current || !_.current) return;
    const f = i.current.getBoundingClientRect();
    p(mc(f, _.current, n));
  }, [n]);
  ie(() => {
    if (r)
      return k(), window.addEventListener("resize", k), window.addEventListener("scroll", k, !0), () => {
        window.removeEventListener("resize", k), window.removeEventListener("scroll", k, !0);
      };
  }, [r, k]), ie(() => {
    if (!r) return;
    const f = w();
    ((c.current === "last" ? f[f.length - 1] : f[0]) ?? _.current)?.focus();
  }, [r]), ie(() => {
    if (!r) return;
    const f = (E) => {
      !i.current?.contains(E.target) && !_.current?.contains(E.target) && l(!1);
    }, $ = (E) => {
      E.key === "Escape" && (l(!1), i.current?.querySelector("button, a, [tabindex]")?.focus());
    };
    return document.addEventListener("mousedown", f), document.addEventListener("keydown", $), () => {
      document.removeEventListener("mousedown", f), document.removeEventListener("keydown", $);
    };
  }, [r]);
  const y = (f) => {
    f.disabled || (l(!1), g(), f.onClick?.());
  };
  return /* @__PURE__ */ u(bt, { children: [
    /* @__PURE__ */ e(
      "span",
      {
        ref: i,
        className: Ie.triggerWrapper,
        onClick: () => {
          v || (c.current = "first", l((f) => !f));
        },
        onKeyDown: (f) => {
          v || f.defaultPrevented || (f.key === "ArrowDown" || f.key === "ArrowUp") && (f.preventDefault(), c.current = f.key === "ArrowUp" ? "last" : "first", l(!0));
        },
        children: h
      }
    ),
    r && typeof document < "u" && at(
      /* @__PURE__ */ e(
        "div",
        {
          ref: _,
          className: [Ie.menu, s ?? ""].filter(Boolean).join(" "),
          style: { top: b.top, left: b.left },
          role: "menu",
          id: d,
          tabIndex: -1,
          "aria-label": "Actions",
          onKeyDown: (f) => {
            const $ = w(), E = $.indexOf(document.activeElement);
            if (f.key === "Tab") {
              g(), l(!1);
              return;
            }
            if (["ArrowDown", "ArrowUp", "Home", "End"].includes(f.key)) {
              if (f.preventDefault(), !$.length) return;
              const L = f.key === "Home" ? 0 : f.key === "End" ? $.length - 1 : (E + (f.key === "ArrowDown" ? 1 : -1) + $.length) % $.length;
              $[L]?.focus();
            } else if (f.key.length === 1 && f.key !== " " && !f.ctrlKey && !f.metaKey && !f.altKey) {
              const L = Date.now();
              a.current.text = (L - a.current.time < 500 ? a.current.text : "") + f.key.toLowerCase(), a.current.time = L;
              const W = a.current.text, z = [
                ...$.slice(E + 1),
                ...$.slice(0, E + 1)
              ].find(
                (V) => V.textContent?.trim().toLowerCase().startsWith(W)
              );
              z && (f.preventDefault(), z.focus());
            }
          },
          children: o.map((f, $) => f.separator ? /* @__PURE__ */ e("div", { className: Ie.separator, role: "separator" }, $) : /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              role: "menuitem",
              tabIndex: -1,
              className: [Ie.item, f.disabled ? Ie.itemDisabled : ""].filter(Boolean).join(" "),
              onClick: () => y(f),
              disabled: f.disabled,
              children: [
                f.icon && /* @__PURE__ */ e("span", { className: Ie.itemIcon, "aria-hidden": "true", children: f.icon }),
                /* @__PURE__ */ e("span", { children: f.label })
              ]
            },
            $
          ))
        }
      ),
      document.body
    )
  ] });
}, fc = "_wrapper_14dz1_1", bc = "_wrapperDisabled_14dz1_15", gc = "_labelRow_14dz1_25", vc = "_label_14dz1_25", yc = "_valueDisplay_14dz1_49", wc = "_trackWrapper_14dz1_61", $c = "_sm_14dz1_73", kc = "_md_14dz1_75", Nc = "_lg_14dz1_77", xc = "_trackBg_14dz1_81", jc = "_trackFill_14dz1_101", Bc = "_input_14dz1_121", re = {
  wrapper: fc,
  wrapperDisabled: bc,
  labelRow: gc,
  label: vc,
  valueDisplay: yc,
  trackWrapper: wc,
  sm: $c,
  md: kc,
  lg: Nc,
  trackBg: xc,
  trackFill: jc,
  input: Bc
}, r1 = ({
  min: t = 0,
  max: o = 100,
  step: n = 1,
  value: s,
  defaultValue: r,
  onChange: l,
  label: d,
  showValue: c = !1,
  size: a = "md",
  disabled: i,
  className: _,
  id: b,
  ...p
}) => {
  const g = te(), w = b ?? g, v = N.useRef(null), [j, h] = N.useState(() => Number(r ?? (t + o) / 2)), k = Math.max(t, Math.min(o, s ?? j)), y = o > t ? (k - t) / (o - t) * 100 : 0;
  return N.useEffect(() => {
    const f = v.current;
    if (!f || s !== void 0) return;
    const $ = () => h(f.valueAsNumber);
    $();
    const E = f.form, L = () => queueMicrotask($);
    return E?.addEventListener("reset", L), () => E?.removeEventListener("reset", L);
  }, [t, o, n, s, r, p.form]), /* @__PURE__ */ u("div", { className: [re.wrapper, i ? re.wrapperDisabled : "", _ ?? ""].filter(Boolean).join(" "), children: [
    (d || c) && /* @__PURE__ */ u("div", { className: re.labelRow, children: [
      d && /* @__PURE__ */ e("label", { htmlFor: w, className: re.label, children: d }),
      c && /* @__PURE__ */ e("span", { className: re.valueDisplay, children: k })
    ] }),
    /* @__PURE__ */ u("div", { className: [re.trackWrapper, re[a]].filter(Boolean).join(" "), children: [
      /* @__PURE__ */ e("div", { className: re.trackBg }),
      /* @__PURE__ */ e("div", { className: re.trackFill, style: { width: `${y}%` } }),
      /* @__PURE__ */ e(
        "input",
        {
          ref: v,
          id: w,
          type: "range",
          min: t,
          max: o,
          step: n,
          value: s,
          defaultValue: s === void 0 ? r : void 0,
          disabled: i,
          onChange: (f) => {
            const $ = f.target.valueAsNumber;
            s === void 0 && h($), l?.($);
          },
          className: re.input,
          "aria-valuemin": t,
          "aria-valuemax": o,
          "aria-valuenow": k,
          ...p
        }
      )
    ] })
  ] });
}, Lc = "_root_1c8dd_1", Cc = "_label_1c8dd_13", Ic = "_required_1c8dd_27", qc = "_wrapper_1c8dd_35", Ec = "_hasError_1c8dd_65", Dc = "_disabled_1c8dd_81", Wc = "_sm_1c8dd_93", Tc = "_md_1c8dd_95", Sc = "_lg_1c8dd_97", Mc = "_input_1c8dd_101", Rc = "_stepBtn_1c8dd_143", Fc = "_errorMsg_1c8dd_191", zc = "_hintMsg_1c8dd_205", X = {
  root: Lc,
  label: Cc,
  required: Ic,
  wrapper: qc,
  hasError: Ec,
  disabled: Dc,
  sm: Wc,
  md: Tc,
  lg: Sc,
  input: Mc,
  stepBtn: Rc,
  errorMsg: Fc,
  hintMsg: zc
}, a1 = ({
  value: t,
  onChange: o,
  min: n,
  max: s,
  step: r = 1,
  label: l,
  error: d,
  hint: c,
  size: a = "md",
  disabled: i,
  required: _,
  id: b,
  className: p,
  ...g
}) => {
  const w = te(), v = b ?? w, j = `${v}-hint`, h = `${v}-error`, k = () => {
    const $ = (t ?? 0) - r;
    n !== void 0 && $ < n || o?.($);
  }, y = () => {
    const $ = (t ?? 0) + r;
    s !== void 0 && $ > s || o?.($);
  }, f = [
    X.wrapper,
    X[a],
    d ? X.hasError : "",
    i ? X.disabled : "",
    p ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: X.root, children: [
    l && /* @__PURE__ */ u("label", { htmlFor: v, className: X.label, children: [
      l,
      _ && /* @__PURE__ */ e("span", { className: X.required, "aria-hidden": "true", children: " *" })
    ] }),
    /* @__PURE__ */ u("div", { className: f, children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: X.stepBtn,
          onClick: k,
          disabled: i || n !== void 0 && (t ?? 0) <= n,
          "aria-label": "Decrease value",
          tabIndex: -1,
          children: /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5, d: "M5 12h14" }) })
        }
      ),
      /* @__PURE__ */ e(
        "input",
        {
          id: v,
          type: "number",
          className: X.input,
          value: t,
          min: n,
          max: s,
          step: r,
          disabled: i,
          required: _,
          "aria-invalid": !!d,
          "aria-describedby": d ? h : c ? j : void 0,
          onChange: ($) => o?.($.target.valueAsNumber),
          ...g
        }
      ),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: X.stepBtn,
          onClick: y,
          disabled: i || s !== void 0 && (t ?? 0) >= s,
          "aria-label": "Increase value",
          tabIndex: -1,
          children: /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5, d: "M12 5v14M5 12h14" }) })
        }
      )
    ] }),
    d && /* @__PURE__ */ e("p", { id: h, className: X.errorMsg, role: "alert", children: d }),
    !d && c && /* @__PURE__ */ e("p", { id: j, className: X.hintMsg, children: c })
  ] });
}, Ac = "_root_2f4o2_1", Hc = "_label_2f4o2_13", Oc = "_zone_2f4o2_27", Pc = "_zoneDisabled_2f4o2_57", Kc = "_dragging_2f4o2_67", Uc = "_zoneError_2f4o2_77", Vc = "_hiddenInput_2f4o2_95", Gc = "_uploadIcon_2f4o2_103", Xc = "_zoneText_2f4o2_111", Yc = "_zoneLink_2f4o2_121", Jc = "_zoneHint_2f4o2_135", Qc = "_errorMsg_2f4o2_145", Zc = "_fileList_2f4o2_157", ed = "_fileItem_2f4o2_175", td = "_fileName_2f4o2_195", nd = "_fileSize_2f4o2_215", od = "_removeBtn_2f4o2_227", F = {
  root: Ac,
  label: Hc,
  zone: Oc,
  zoneDisabled: Pc,
  dragging: Kc,
  zoneError: Uc,
  hiddenInput: Vc,
  uploadIcon: Gc,
  zoneText: Xc,
  zoneLink: Yc,
  zoneHint: Jc,
  errorMsg: Qc,
  fileList: Zc,
  fileItem: ed,
  fileName: td,
  fileSize: nd,
  removeBtn: od
}, sd = () => /* @__PURE__ */ e("svg", { width: "32", height: "32", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5, d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" }) });
function pt(t) {
  return t < 1024 ? `${t} B` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)} KB` : `${(t / (1024 * 1024)).toFixed(1)} MB`;
}
const i1 = ({
  accept: t,
  multiple: o = !1,
  maxSize: n,
  onChange: s,
  label: r,
  hint: l,
  error: d,
  disabled: c = !1,
  className: a,
  id: i
}) => {
  const _ = te(), b = i ?? _, p = A(null), [g, w] = U(!1), [v, j] = U([]), [h, k] = U(null), y = d ?? h, f = (W) => {
    if (!W) return;
    const B = Array.from(W);
    if (n && B.filter((we) => we.size > n).length > 0) {
      k(`File exceeds maximum size of ${pt(n)}.`);
      return;
    }
    k(null);
    const z = o ? B : B.slice(0, 1);
    j(z), s?.(z);
  }, $ = (W) => {
    W.preventDefault(), w(!1), c || f(W.dataTransfer.files);
  }, E = (W) => {
    const B = v.filter((z, V) => V !== W);
    j(B), s?.(B);
  }, L = [
    F.zone,
    g ? F.dragging : "",
    y ? F.zoneError : "",
    c ? F.zoneDisabled : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: [F.root, a ?? ""].filter(Boolean).join(" "), children: [
    r && /* @__PURE__ */ e("span", { className: F.label, children: r }),
    /* @__PURE__ */ u(
      "label",
      {
        htmlFor: b,
        className: L,
        onDragOver: (W) => {
          W.preventDefault(), c || w(!0);
        },
        onDragLeave: () => w(!1),
        onDrop: $,
        children: [
          /* @__PURE__ */ e(
            "input",
            {
              ref: p,
              id: b,
              type: "file",
              accept: t,
              multiple: o,
              disabled: c,
              className: F.hiddenInput,
              onChange: (W) => f(W.target.files)
            }
          ),
          /* @__PURE__ */ e("span", { className: F.uploadIcon, children: /* @__PURE__ */ e(sd, {}) }),
          /* @__PURE__ */ u("span", { className: F.zoneText, children: [
            /* @__PURE__ */ e("span", { className: F.zoneLink, children: "Choose files" }),
            " or drag and drop"
          ] }),
          l && /* @__PURE__ */ e("span", { className: F.zoneHint, children: l })
        ]
      }
    ),
    y && /* @__PURE__ */ e("p", { className: F.errorMsg, role: "alert", children: y }),
    v.length > 0 && /* @__PURE__ */ e("ul", { className: F.fileList, children: v.map((W, B) => /* @__PURE__ */ u("li", { className: F.fileItem, children: [
      /* @__PURE__ */ e("span", { className: F.fileName, children: W.name }),
      /* @__PURE__ */ e("span", { className: F.fileSize, children: pt(W.size) }),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: F.removeBtn,
          onClick: () => E(B),
          "aria-label": `Remove ${W.name}`,
          children: /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5, d: "M6 18L18 6M6 6l12 12" }) })
        }
      )
    ] }, B)) })
  ] });
}, rd = "_wrapper_tdl30_1", ad = "_table_tdl30_15", id = "_sm_tdl30_29", ld = "_th_tdl30_29", cd = "_sortButton_tdl30_31", dd = "_td_tdl30_33", _d = "_md_tdl30_43", ud = "_lg_tdl30_57", hd = "_sortable_tdl30_127", pd = "_sortActive_tdl30_145", md = "_sortIcon_tdl30_153", fd = "_tr_tdl30_173", bd = "_striped_tdl30_221", gd = "_bordered_tdl30_239", vd = "_empty_tdl30_249", H = {
  wrapper: rd,
  table: ad,
  sm: id,
  th: ld,
  sortButton: cd,
  td: dd,
  md: _d,
  lg: ud,
  sortable: hd,
  sortActive: pd,
  sortIcon: md,
  tr: fd,
  striped: bd,
  bordered: gd,
  empty: vd
}, yd = () => /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M5 15l7-7 7 7" }) }), wd = () => /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }) }), $d = () => /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M8 9l4-4 4 4M16 15l-4 4-4-4" }) });
function l1({
  columns: t,
  data: o,
  getRowKey: n,
  emptyMessage: s = "No data available.",
  sortKey: r,
  sortDir: l,
  onSort: d,
  striped: c = !1,
  bordered: a = !1,
  size: i = "md",
  className: _,
  "aria-label": b,
  "aria-labelledby": p,
  "aria-describedby": g,
  ...w
}) {
  const v = (h) => {
    if (!h.sortable || !d) return;
    const k = r === h.key && l === "asc" ? "desc" : "asc";
    d(h.key, k);
  }, j = [
    H.table,
    H[i],
    c ? H.striped : "",
    a ? H.bordered : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e(
    "div",
    {
      className: [H.wrapper, _ ?? ""].filter(Boolean).join(" "),
      ...w,
      children: /* @__PURE__ */ u("table", { className: j, "aria-label": b, "aria-labelledby": p, "aria-describedby": g, children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { children: t.map((h) => {
          const k = h.sortable && d, y = r === h.key && l !== void 0, f = [
            H.th,
            k ? H.sortable : "",
            y ? H.sortActive : ""
          ].filter(Boolean).join(" ");
          return /* @__PURE__ */ e(
            "th",
            {
              className: f,
              scope: "col",
              "aria-sort": y ? l === "asc" ? "ascending" : "descending" : void 0,
              children: k ? /* @__PURE__ */ u("button", { type: "button", className: H.sortButton, onClick: () => v(h), children: [
                h.header,
                /* @__PURE__ */ e("span", { className: H.sortIcon, children: y ? l === "asc" ? /* @__PURE__ */ e(yd, {}) : /* @__PURE__ */ e(wd, {}) : /* @__PURE__ */ e($d, {}) })
              ] }) : h.header
            },
            h.key
          );
        }) }) }),
        /* @__PURE__ */ e("tbody", { children: o.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: t.length, className: H.empty, children: s }) }) : o.map((h, k) => /* @__PURE__ */ e("tr", { className: H.tr, children: t.map((y) => {
          const f = h[y.key], $ = y.render ? y.render(f, h, k) : f;
          return y.rowHeader ? /* @__PURE__ */ e("th", { scope: "row", className: H.td, children: $ }, y.key) : /* @__PURE__ */ e("td", { className: H.td, children: $ }, y.key);
        }) }, n?.(h, k) ?? k)) })
      ] })
    }
  );
}
const kd = "_root_15xyh_1", Nd = "_sent_15xyh_17", xd = "_received_15xyh_25", jd = "_ai_15xyh_27", Bd = "_system_15xyh_35", Ld = "_avatarSlot_15xyh_45", Cd = "_avatar_15xyh_45", Id = "_avatarSpacer_15xyh_73", qd = "_content_15xyh_83", Ed = "_header_15xyh_119", Dd = "_username_15xyh_133", Wd = "_time_15xyh_145", Td = "_bubble_15xyh_157", Sd = "_first_15xyh_213", Md = "_middle_15xyh_221", Rd = "_last_15xyh_229", Fd = "_systemText_15xyh_281", zd = "_body_15xyh_299", Ad = "_cursor_15xyh_309", Hd = "_cursorBlink_15xyh_1", Od = "_footer_15xyh_331", Pd = "_actions_15xyh_345", Kd = "_status_15xyh_355", Ud = "_statusRead_15xyh_365", M = {
  root: kd,
  sent: Nd,
  received: xd,
  ai: jd,
  system: Bd,
  avatarSlot: Ld,
  avatar: Cd,
  avatarSpacer: Id,
  content: qd,
  header: Ed,
  username: Dd,
  time: Wd,
  bubble: Td,
  first: Sd,
  middle: Md,
  last: Rd,
  systemText: Fd,
  body: zd,
  cursor: Ad,
  cursorBlink: Hd,
  footer: Od,
  actions: Pd,
  status: Kd,
  statusRead: Ud
};
function Vd() {
  return /* @__PURE__ */ e("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e("polyline", { points: "20 6 9 17 4 12" }) });
}
function mt() {
  return /* @__PURE__ */ u("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("path", { d: "M18 6 7 17l-5-5" }),
    /* @__PURE__ */ e("path", { d: "m22 10-9.5 9.5L10 17" })
  ] });
}
const Gd = {
  sent: /* @__PURE__ */ e(Vd, {}),
  delivered: /* @__PURE__ */ e(mt, {}),
  read: /* @__PURE__ */ e(mt, {})
}, c1 = ({
  variant: t = "received",
  avatar: o,
  username: n,
  timestamp: s,
  status: r,
  grouping: l = "single",
  isStreaming: d = !1,
  actions: c,
  children: a,
  className: i,
  ..._
}) => {
  const b = [
    M.root,
    M[t],
    M[l],
    i ?? ""
  ].filter(Boolean).join(" ");
  if (t === "system")
    return /* @__PURE__ */ e("div", { className: b, ..._, children: /* @__PURE__ */ e("div", { className: M.systemText, children: a }) });
  const p = o && (l === "single" || l === "last"), g = (n || s) && (l === "single" || l === "first");
  return /* @__PURE__ */ u("div", { className: b, ..._, children: [
    /* @__PURE__ */ e("div", { className: M.avatarSlot, children: p ? /* @__PURE__ */ e("div", { className: M.avatar, children: o }) : /* @__PURE__ */ e("div", { className: M.avatarSpacer }) }),
    /* @__PURE__ */ u("div", { className: M.content, children: [
      g && /* @__PURE__ */ u("div", { className: M.header, children: [
        n && /* @__PURE__ */ e("span", { className: M.username, children: n }),
        s && /* @__PURE__ */ e("span", { className: M.time, children: s })
      ] }),
      /* @__PURE__ */ e("div", { className: M.bubble, children: /* @__PURE__ */ u("div", { className: M.body, children: [
        a,
        d && /* @__PURE__ */ e("span", { className: M.cursor, "aria-hidden": "true" })
      ] }) }),
      (c || r) && /* @__PURE__ */ u("div", { className: M.footer, children: [
        c && /* @__PURE__ */ e("div", { className: M.actions, children: c }),
        r && t === "sent" && /* @__PURE__ */ e("span", { className: `${M.status} ${r === "read" ? M.statusRead : ""}`, "aria-label": r, children: Gd[r] })
      ] })
    ] })
  ] });
}, Xd = "_root_dhl9j_1", Yd = "_disabled_dhl9j_32", Jd = "_textarea_dhl9j_42", Qd = "_slot_dhl9j_92", Zd = "_attachButton_dhl9j_104", e_ = "_sendButton_dhl9j_104", ve = {
  root: Xd,
  disabled: Yd,
  textarea: Jd,
  slot: Qd,
  attachButton: Zd,
  sendButton: e_
};
function t_() {
  return /* @__PURE__ */ u("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("line", { x1: "22", y1: "2", x2: "11", y2: "13" }),
    /* @__PURE__ */ e("polygon", { points: "22 2 15 22 11 13 2 9 22 2" })
  ] });
}
const n_ = N.forwardRef(
  ({
    value: t,
    defaultValue: o,
    onChange: n,
    onKeyDown: s,
    onSend: r,
    onAttach: l,
    maxRows: d = 5,
    leftSlot: c,
    rightSlot: a,
    showSendButton: i = !0,
    sendOnEnter: _ = !0,
    placeholder: b = "Type a message…",
    disabled: p,
    className: g,
    ...w
  }, v) => {
    const j = A(null);
    N.useImperativeHandle(v, () => j.current);
    const [h, k] = N.useState(String(o ?? "")), y = t ?? h, f = De(() => {
      const B = j.current;
      if (!B) return;
      B.style.height = "auto";
      const V = (parseFloat(getComputedStyle(B).lineHeight) || 20) * d;
      B.style.height = `${Math.min(B.scrollHeight, V)}px`;
    }, [d, j]);
    ie(() => {
      f();
    }, [y, f]);
    const $ = (B) => {
      t === void 0 && k(B.target.value), n?.(B.target.value);
    }, E = () => {
      !p && y.trim() && r && (r(y.trim()), t === void 0 && k(""), j.current?.focus());
    }, L = (B) => {
      s?.(B), r && _ && B.key === "Enter" && !B.shiftKey && !B.defaultPrevented && !B.nativeEvent.isComposing && (B.preventDefault(), E());
    }, W = [ve.root, p ? ve.disabled : "", g ?? ""].filter(Boolean).join(" ");
    return /* @__PURE__ */ u("div", { className: W, children: [
      c && /* @__PURE__ */ e("div", { className: ve.slot, children: c }),
      l && /* @__PURE__ */ e("button", { type: "button", className: ve.attachButton, "aria-label": "Attach file", disabled: p, onClick: l, children: /* @__PURE__ */ e("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ e("path", { d: "m20 11-9 9a5.66 5.66 0 0 1-8-8L13 2a4.24 4.24 0 1 1 6 6L9 18a2.12 2.12 0 0 1-3-3l9-9" }) }) }),
      /* @__PURE__ */ e(
        "textarea",
        {
          ref: j,
          className: ve.textarea,
          value: y,
          onChange: $,
          onKeyDown: L,
          placeholder: b,
          disabled: p,
          rows: 1,
          ...w
        }
      ),
      a && /* @__PURE__ */ e("div", { className: ve.slot, children: a }),
      i && /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          className: ve.sendButton,
          onClick: E,
          disabled: p || !r || !y.trim(),
          "aria-label": "Send message",
          children: /* @__PURE__ */ e(t_, {})
        }
      )
    ] });
  }
);
n_.displayName = "ChatInput";
const o_ = "_list_1rcm3_1", s_ = "_empty_1rcm3_13", r_ = "_item_1rcm3_27", a_ = "_active_1rcm3_75", i_ = "_avatarWrapper_1rcm3_91", l_ = "_avatar_1rcm3_91", c_ = "_avatarFallback_1rcm3_121", d_ = "_onlineDot_1rcm3_147", __ = "_info_1rcm3_169", u_ = "_topRow_1rcm3_185", h_ = "_name_1rcm3_199", p_ = "_time_1rcm3_217", m_ = "_lastMessage_1rcm3_231", f_ = "_unread_1rcm3_249", O = {
  list: o_,
  empty: s_,
  item: r_,
  active: a_,
  avatarWrapper: i_,
  avatar: l_,
  avatarFallback: c_,
  onlineDot: d_,
  info: __,
  topRow: u_,
  name: h_,
  time: p_,
  lastMessage: m_,
  unread: f_
}, d1 = ({
  conversations: t,
  activeId: o,
  onSelect: n,
  emptyText: s = "No conversations",
  className: r,
  ...l
}) => {
  const d = [O.list, r ?? ""].filter(Boolean).join(" ");
  if (t.length === 0)
    return /* @__PURE__ */ e("div", { className: d, ...l, children: /* @__PURE__ */ e("p", { className: O.empty, children: s }) });
  const c = Math.max(0, t.findIndex((a) => a.id === o));
  return /* @__PURE__ */ e("div", { className: d, role: "listbox", "aria-label": "Conversations", ...l, children: t.map((a, i) => {
    const _ = a.id === o, b = [O.item, _ ? O.active : ""].filter(Boolean).join(" ");
    return /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        role: "option",
        "aria-selected": _,
        tabIndex: i === c ? 0 : -1,
        className: b,
        onClick: () => n?.(a.id),
        onKeyDown: (p) => {
          const g = t.length - 1, w = p.key === "ArrowDown" ? Math.min(i + 1, g) : p.key === "ArrowUp" ? Math.max(i - 1, 0) : p.key === "Home" ? 0 : p.key === "End" ? g : null;
          if (w === null) return;
          p.preventDefault(), p.currentTarget.parentElement?.querySelectorAll('[role="option"]')?.[w]?.focus(), w !== i && n?.(t[w].id);
        },
        children: [
          /* @__PURE__ */ u("div", { className: O.avatarWrapper, children: [
            a.avatar ? /* @__PURE__ */ e("div", { className: O.avatar, children: a.avatar }) : /* @__PURE__ */ e("div", { className: O.avatarFallback, "aria-hidden": "true", children: a.name.charAt(0).toUpperCase() }),
            a.online && /* @__PURE__ */ e("span", { className: O.onlineDot, "aria-label": "Online" })
          ] }),
          /* @__PURE__ */ u("div", { className: O.info, children: [
            /* @__PURE__ */ u("div", { className: O.topRow, children: [
              /* @__PURE__ */ e("span", { className: O.name, children: a.name }),
              a.timestamp && /* @__PURE__ */ e("span", { className: O.time, children: a.timestamp })
            ] }),
            a.lastMessage && /* @__PURE__ */ e("p", { className: O.lastMessage, children: a.lastMessage })
          ] }),
          a.unread != null && a.unread > 0 && /* @__PURE__ */ e("span", { className: O.unread, "aria-label": `${a.unread} unread`, children: a.unread > 99 ? "99+" : a.unread })
        ]
      },
      a.id
    );
  }) });
}, b_ = "_window_4qdpb_1", g_ = "_header_4qdpb_21", v_ = "_messages_4qdpb_29", y_ = "_footer_4qdpb_47", Ye = {
  window: b_,
  header: g_,
  messages: v_,
  footer: y_
}, w_ = N.forwardRef(
  ({ header: t, footer: o, autoScroll: n = !0, children: s, className: r, ...l }, d) => {
    const c = A(null), a = A(!0);
    ie(() => {
      n && a.current && c.current && (c.current.scrollTop = c.current.scrollHeight);
    }, [s, n]);
    const i = [Ye.window, r ?? ""].filter(Boolean).join(" ");
    return /* @__PURE__ */ u("div", { ref: d, className: i, ...l, children: [
      t && /* @__PURE__ */ e("div", { className: Ye.header, children: t }),
      /* @__PURE__ */ e(
        "div",
        {
          ref: c,
          className: Ye.messages,
          onScroll: ({ currentTarget: _ }) => {
            const { scrollHeight: b, clientHeight: p, scrollTop: g } = _;
            a.current = b - p - g <= 32;
          },
          children: s
        }
      ),
      o && /* @__PURE__ */ e("div", { className: Ye.footer, children: o })
    ] });
  }
);
w_.displayName = "ChatWindow";
const $_ = "_header_1vji5_1", k_ = "_left_1vji5_23", N_ = "_backButton_1vji5_39", x_ = "_avatarWrapper_1vji5_89", j_ = "_avatar_1vji5_89", B_ = "_statusDot_1vji5_119", L_ = "_online_1vji5_139", C_ = "_offline_1vji5_147", I_ = "_away_1vji5_155", q_ = "_info_1vji5_163", E_ = "_title_1vji5_175", D_ = "_subtitle_1vji5_193", W_ = "_actions_1vji5_209", ee = {
  header: $_,
  left: k_,
  backButton: N_,
  avatarWrapper: x_,
  avatar: j_,
  statusDot: B_,
  online: L_,
  offline: C_,
  away: I_,
  info: q_,
  title: E_,
  subtitle: D_,
  actions: W_
};
function T_() {
  return /* @__PURE__ */ u("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("line", { x1: "19", y1: "12", x2: "5", y2: "12" }),
    /* @__PURE__ */ e("polyline", { points: "12 19 5 12 12 5" })
  ] });
}
const _1 = ({
  title: t,
  subtitle: o,
  avatar: n,
  status: s,
  actions: r,
  onBack: l,
  className: d,
  ...c
}) => {
  const a = [ee.header, d ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: a, ...c, children: [
    /* @__PURE__ */ u("div", { className: ee.left, children: [
      l && /* @__PURE__ */ e("button", { type: "button", className: ee.backButton, onClick: l, "aria-label": "Go back", children: /* @__PURE__ */ e(T_, {}) }),
      n && /* @__PURE__ */ u("div", { className: ee.avatarWrapper, children: [
        /* @__PURE__ */ e("div", { className: ee.avatar, children: n }),
        s && /* @__PURE__ */ e("span", { className: `${ee.statusDot} ${ee[s]}`, "aria-label": s })
      ] }),
      /* @__PURE__ */ u("div", { className: ee.info, children: [
        /* @__PURE__ */ e("span", { className: ee.title, children: t }),
        o && /* @__PURE__ */ e("span", { className: ee.subtitle, children: o })
      ] })
    ] }),
    r && /* @__PURE__ */ e("div", { className: ee.actions, children: r })
  ] });
}, S_ = "_indicator_1qihv_1", M_ = "_dots_1qihv_15", R_ = "_dot_1qihv_15", F_ = "_text_1qihv_67", qe = {
  indicator: S_,
  dots: M_,
  dot: R_,
  text: F_
};
function z_(t) {
  return t.length === 0 ? "" : t.length === 1 ? `${t[0]} is typing` : t.length === 2 ? `${t[0]} and ${t[1]} are typing` : `${t[0]} and ${t.length - 1} others are typing`;
}
const u1 = ({
  users: t = [],
  className: o,
  ...n
}) => {
  const s = [qe.indicator, o ?? ""].filter(Boolean).join(" "), r = z_(t);
  return /* @__PURE__ */ u("div", { className: s, role: "status", "aria-label": r || "Someone is typing", ...n, children: [
    /* @__PURE__ */ u("span", { className: qe.dots, "aria-hidden": "true", children: [
      /* @__PURE__ */ e("span", { className: qe.dot }),
      /* @__PURE__ */ e("span", { className: qe.dot }),
      /* @__PURE__ */ e("span", { className: qe.dot })
    ] }),
    r && /* @__PURE__ */ e("span", { className: qe.text, children: r })
  ] });
}, A_ = "_timestamp_1hxhr_1", H_ = "_line_1hxhr_17", O_ = "_text_1hxhr_29", Je = {
  timestamp: A_,
  line: H_,
  text: O_
}, h1 = ({
  children: t,
  className: o,
  ...n
}) => {
  const s = [Je.timestamp, o ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: s, role: "separator", "aria-label": typeof t == "string" ? t : void 0, ...n, children: [
    /* @__PURE__ */ e("span", { className: Je.line, "aria-hidden": "true" }),
    /* @__PURE__ */ e("span", { className: Je.text, children: t }),
    /* @__PURE__ */ e("span", { className: Je.line, "aria-hidden": "true" })
  ] });
}, P_ = "_reaction_1ehup_1", K_ = "_active_1ehup_49", U_ = "_emoji_1ehup_69", V_ = "_count_1ehup_79", Qe = {
  reaction: P_,
  active: K_,
  emoji: U_,
  count: V_
}, G_ = N.forwardRef(
  ({ emoji: t, count: o = 1, active: n = !1, className: s, ...r }, l) => {
    const d = [
      Qe.reaction,
      n ? Qe.active : "",
      s ?? ""
    ].filter(Boolean).join(" ");
    return /* @__PURE__ */ u(
      "button",
      {
        ref: l,
        type: "button",
        className: d,
        "aria-pressed": n,
        "aria-label": `${t} ${o}`,
        ...r,
        children: [
          /* @__PURE__ */ e("span", { className: Qe.emoji, children: t }),
          /* @__PURE__ */ e("span", { className: Qe.count, children: o })
        ]
      }
    );
  }
);
G_.displayName = "ChatReaction";
const X_ = "_attachment_182ke_1", Y_ = "_file_182ke_17", J_ = "_video_182ke_19", Q_ = "_audio_182ke_21", Z_ = "_icon_182ke_35", eu = "_info_182ke_59", tu = "_fileName_182ke_75", nu = "_fileSize_182ke_93", ou = "_downloadButton_182ke_103", su = "_image_182ke_155", ru = "_imageButton_182ke_171", de = {
  attachment: X_,
  file: Y_,
  video: J_,
  audio: Q_,
  icon: Z_,
  info: eu,
  fileName: tu,
  fileSize: nu,
  downloadButton: ou,
  image: su,
  imageButton: ru
};
function Bt() {
  return /* @__PURE__ */ u("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
    /* @__PURE__ */ e("polyline", { points: "14 2 14 8 20 8" })
  ] });
}
function au() {
  return /* @__PURE__ */ e("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ e("polygon", { points: "5 3 19 12 5 21 5 3" }) });
}
function iu() {
  return /* @__PURE__ */ u("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("path", { d: "M9 18V5l12-2v13" }),
    /* @__PURE__ */ e("circle", { cx: "6", cy: "18", r: "3" }),
    /* @__PURE__ */ e("circle", { cx: "18", cy: "16", r: "3" })
  ] });
}
function lu() {
  return /* @__PURE__ */ u("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", children: [
    /* @__PURE__ */ e("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    /* @__PURE__ */ e("polyline", { points: "7 10 12 15 17 10" }),
    /* @__PURE__ */ e("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
  ] });
}
const cu = {
  file: Bt,
  video: au,
  audio: iu
}, p1 = ({
  variant: t = "file",
  src: o,
  fileName: n,
  fileSize: s,
  onDownload: r,
  onPreview: l,
  className: d,
  ...c
}) => {
  const a = [de.attachment, de[t], d ?? ""].filter(Boolean).join(" ");
  if (t === "image" && o)
    return /* @__PURE__ */ e("div", { className: a, ...c, children: /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: de.imageButton,
        onClick: l,
        "aria-label": n ? `Preview ${n}` : "Preview image",
        children: /* @__PURE__ */ e("img", { src: o, alt: n ?? "Attachment", className: de.image, loading: "lazy" })
      }
    ) });
  const i = cu[t] ?? Bt;
  return /* @__PURE__ */ u("div", { className: a, ...c, children: [
    /* @__PURE__ */ e("span", { className: de.icon, "aria-hidden": "true", children: /* @__PURE__ */ e(i, {}) }),
    /* @__PURE__ */ u("div", { className: de.info, children: [
      /* @__PURE__ */ e("span", { className: de.fileName, children: n ?? "File" }),
      s && /* @__PURE__ */ e("span", { className: de.fileSize, children: s })
    ] }),
    r && /* @__PURE__ */ e(
      "button",
      {
        type: "button",
        className: de.downloadButton,
        onClick: r,
        "aria-label": `Download ${n ?? "file"}`,
        children: /* @__PURE__ */ e(lu, {})
      }
    )
  ] });
}, du = "_status_5u1vj_1", _u = "_dot_5u1vj_15", uu = "_label_5u1vj_27", hu = "_sm_5u1vj_39", pu = "_md_5u1vj_49", mu = "_lg_5u1vj_59", fu = "_online_5u1vj_71", bu = "_offline_5u1vj_79", gu = "_away_5u1vj_87", vu = "_busy_5u1vj_95", yu = "_dnd_5u1vj_103", wu = "_pulse_5u1vj_113", $u = "_statusPulse_5u1vj_1", Ee = {
  status: du,
  dot: _u,
  label: uu,
  sm: hu,
  md: pu,
  lg: mu,
  online: fu,
  offline: bu,
  away: gu,
  busy: vu,
  dnd: yu,
  pulse: wu,
  statusPulse: $u
}, ft = {
  online: "Online",
  offline: "Offline",
  away: "Away",
  busy: "Busy",
  dnd: "Do not disturb"
}, m1 = ({
  variant: t = "offline",
  size: o = "md",
  showLabel: n = !1,
  pulse: s = !1,
  className: r,
  ...l
}) => {
  const d = [
    Ee.status,
    Ee[t],
    Ee[o],
    s && t === "online" ? Ee.pulse : "",
    r ?? ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("span", { className: d, role: "status", "aria-label": ft[t], ...l, children: [
    /* @__PURE__ */ e("span", { className: Ee.dot, "aria-hidden": "true" }),
    n && /* @__PURE__ */ e("span", { className: Ee.label, children: ft[t] })
  ] });
}, ku = "_thread_1p41p_1", Nu = "_summary_1p41p_13", xu = "_participants_1p41p_61", ju = "_participant_1p41p_61", Bu = "_replyText_1p41p_101", Lu = "_lastReply_1p41p_115", Cu = "_content_1p41p_127", Iu = "_expanded_1p41p_141", pe = {
  thread: ku,
  summary: Nu,
  participants: xu,
  participant: ju,
  replyText: Bu,
  lastReply: Lu,
  content: Cu,
  expanded: Iu
};
function qu({ expanded: t }) {
  return /* @__PURE__ */ e(
    "svg",
    {
      width: "14",
      height: "14",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: { transition: "transform 0.2s", transform: t ? "rotate(90deg)" : "rotate(0deg)" },
      children: /* @__PURE__ */ e("polyline", { points: "9 18 15 12 9 6" })
    }
  );
}
const f1 = ({
  replyCount: t = 0,
  lastReplyTimestamp: o,
  participants: n = [],
  expanded: s = !1,
  onToggle: r,
  children: l,
  className: d,
  ...c
}) => {
  const a = [pe.thread, s ? pe.expanded : "", d ?? ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ u("div", { className: a, ...c, children: [
    /* @__PURE__ */ u(
      "button",
      {
        type: "button",
        className: pe.summary,
        onClick: r,
        "aria-expanded": s,
        children: [
          n.length > 0 && /* @__PURE__ */ e("div", { className: pe.participants, children: n.slice(0, 3).map((i, _) => /* @__PURE__ */ e("span", { className: pe.participant, "aria-hidden": "true", children: i }, _)) }),
          /* @__PURE__ */ e("span", { className: pe.replyText, children: t === 1 ? "1 reply" : `${t} replies` }),
          o && /* @__PURE__ */ u("span", { className: pe.lastReply, children: [
            "Last reply ",
            o
          ] }),
          /* @__PURE__ */ e(qu, { expanded: s })
        ]
      }
    ),
    s && l && /* @__PURE__ */ e("div", { className: pe.content, children: l })
  ] });
};
export {
  Ou as Accordion,
  Pu as Alert,
  Mu as AnimatedBackground,
  Ju as Avatar,
  Su as Badge,
  e1 as Breadcrumb,
  en as Button,
  Ze as Card,
  p1 as ChatAttachment,
  c1 as ChatBubble,
  _1 as ChatHeader,
  n_ as ChatInput,
  d1 as ChatList,
  G_ as ChatReaction,
  m1 as ChatStatus,
  f1 as ChatThread,
  h1 as ChatTimestamp,
  w_ as ChatWindow,
  tr as Checkbox,
  et as Dialog,
  Ku as Divider,
  s1 as Dropdown,
  Zu as EmptyState,
  i1 as FileUpload,
  Ru as GradientOrbs,
  Fu as GridGlow,
  In as Input,
  a1 as NumberInput,
  t1 as Pagination,
  o1 as Popover,
  Gu as Progress,
  zu as RadioGroup,
  Os as Select,
  Vu as Skeleton,
  r1 as Slider,
  Uu as Spinner,
  n1 as Stepper,
  Er as Switch,
  l1 as Table,
  Hu as Tabs,
  Qu as Tag,
  ps as Textarea,
  Tu as Title,
  Xu as ToastProvider,
  Au as Tooltip,
  u1 as TypingIndicator,
  Yu as useToast
};
