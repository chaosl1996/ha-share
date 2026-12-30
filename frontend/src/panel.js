/**
 * HA Share 管理面板（panel_custom + Lit）
 *
 * 视图：分享管理 / 审计日志 / 全局设置 + 分享编辑表单
 * 所有后端交互走 hass.callWS（ha_share/* websocket 命令，仅管理员可用）
 */
import { LitElement, html, css } from "lit";

const EMOJI = {
  light: "💡", switch: "🔌", lock: "🔒", cover: "🪟", climate: "🌡️",
  media_player: "🔊", fan: "🌀", sensor: "📟", binary_sensor: "🔎",
  humidifier: "💨", water_heater: "🚿", vacuum: "🤖", button: "🔘",
  scene: "🎬", script: "📜", automation: "⚙️", input_boolean: "🔲",
  input_button: "🔘", input_number: "🔢", input_select: "📋", input_text: "✍️",
  number: "🔢", select: "📋", text: "✍️", siren: "📢", valve: "🔧",
  alarm_control_panel: "🛡️", camera: "📷", weather: "⛅", person: "👤",
  device_tracker: "📍", update: "⬆️", todo: "📝", calendar: "📅",
  air_quality: "🌫️",
};
const domainOf = (eid) => eid.split(".", 1)[0];
const iconOf = (eid) => EMOJI[domainOf(eid)] || "⚡";

const EVENT_TEXT = {
  page_view: "访问页面", password_ok: "密码正确", password_fail: "密码错误",
  call_ok: "控制成功", call_fail: "控制失败", blocked: "被拦截",
};

/* 访客页没有状态可言的域：不显示状态标签，也不显示属性 */
const STATELESS_DOMAINS = new Set(["button", "input_button", "scene", "event"]);
/* 只有这些域访客页才会渲染控制按钮（与 share.html 的 RENDERERS 保持一致） */
const CONTROLLABLE_DOMAINS = new Set([
  "light", "switch", "input_boolean", "siren", "water_heater", "fan", "humidifier",
  "lock", "cover", "valve", "climate", "media_player", "vacuum", "button",
  "input_button", "scene", "script", "automation", "input_number", "number",
  "input_select", "select", "input_text", "text", "alarm_control_panel",
]);
const CARD_EMOJI = ["💡", "🔌", "🔒", "🪟", "🌡️", "🔊", "🌀", "📟", "🚪", "🛏️", "🚿", "🤖", "⛅", "📷"];
/* 状态中文（与访客页 stateTextOf 的常用映射保持一致） */
const STATE_TEXT = {
  on: "已开启", off: "已关闭", open: "已打开", opening: "打开中", closed: "已关闭",
  closing: "关闭中", locked: "已上锁", unlocked: "已解锁", locking: "上锁中",
  unlocking: "解锁中", playing: "播放中", paused: "已暂停", idle: "空闲",
  unavailable: "不可用", unknown: "未知", heat: "制热", cool: "制冷", auto: "自动",
  dry: "除湿", fan_only: "送风", home: "在家", not_home: "离家", cleaning: "清扫中",
  docked: "已回充", returning: "回充中",
};

/** 把 #rrggbb 转成 rgba()，用于生成强调色的弱化底色 */
const withAlpha = (color, a) => {
  const m = /^#([0-9a-f]{6})$/i.exec(String(color || "").trim());
  if (!m) return color;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
};

const fmtTime = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleString("zh-CN", { hour12: false });
};
const toLocalInput = (iso) => {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};
const esc = (s) => String(s ?? "");

/* Noise attributes never offered in the per-attribute picker (mirrors the
   backend HIDDEN_ATTRIBUTES set). */
const PANEL_HIDDEN_ATTRS = new Set([
  "friendly_name", "icon", "entity_picture", "assumed_state", "restored",
  "supported_features", "device_class", "state_class", "editable",
  "code_format", "changed_by", "entity_id",
]);

class HaSharePanel extends LitElement {
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean, reflect: false },
    _view: { state: true },
    _shares: { state: true },
    _settings: { state: true },
    _effBase: { state: true },
    _draft: { state: true },
    _pickerQuery: { state: true },
    _qrData: { state: true },
    _confirm: { state: true },
    _toastMsg: { state: true },
    _busy: { state: true },
    _settingsDraft: { state: true },
    _logs: { state: true },
    _pwVisible: { state: true },
    _logTotal: { state: true },
    _logFilter: { state: true },
    _sel: { state: true },
    _dznTab: { state: true },
    _pvWide: { state: true },
  };

  constructor() {
    super();
    this.narrow = false;
    this._view = "list";
    this._shares = [];
    this._settings = null;
    this._effBase = "";
    this._draft = null;
    this._pickerQuery = "";
    this._qrData = null;
    this._confirm = null;
    this._toastMsg = null;
    this._busy = false;
    this._settingsDraft = null;
    this._logs = [];
    this._pwVisible = false;
    this._logTotal = 0;
    this._logFilter = { share_id: "", start: "", end: "" };
    this._toastTimer = null;
    this._dragIdx = -1;
    this._sel = -1;
    this._dznTab = "global";
    this._pvWide = false;
  }

  firstUpdated() {
    this._loadAll();
  }

  async _loadAll() {
    if (!this.hass) return;
    try {
      const [s, l] = await Promise.all([
        this.hass.callWS({ type: "ha_share/settings/get" }),
        this.hass.callWS({ type: "ha_share/shares/list" }),
      ]);
      this._settings = s.settings;
      this._effBase = s.effective_base_url || "";
      this._shares = l.shares;
    } catch (err) {
      this._toast("加载失败：" + esc(err), "error");
    }
  }

  /* ============================== 工具 ============================== */
  _toast(text, type) {
    this._toastMsg = { text, type: type || "" };
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { this._toastMsg = null; }, 2600);
  }

  async _copy(text) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      this._toast("已复制到剪贴板", "ok");
    } catch (e) {
      // 非安全上下文回退
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); this._toast("已复制到剪贴板", "ok"); }
      catch (e2) { this._toast("复制失败，请手动复制", "error"); }
      ta.remove();
    }
  }

  _askConfirm(title, text, okLabel, onOk) {
    this._confirm = { title, text, okLabel, onOk };
  }

  _statusOf(share) {
    if (!share.enabled) return { text: "已停用", cls: "st-gray" };
    const now = new Date();
    if (share.start_time && new Date(share.start_time) > now) return { text: "未开始", cls: "st-warn" };
    if (share.end_time && new Date(share.end_time) < now) return { text: "已过期", cls: "st-err" };
    return { text: "进行中", cls: "st-ok" };
  }

  /* ============================== 数据操作 ============================== */
  async _toggleShare(share) {
    try {
      const res = await this.hass.callWS({
        type: "ha_share/shares/toggle", share_id: share.id, enabled: !share.enabled,
      });
      this._replaceShare(res.share);
      this._toast(share.enabled ? "已停用该分享" : "已启用该分享", "ok");
    } catch (err) { this._toast("操作失败：" + esc(err), "error"); }
  }

  async _deleteShare(share) {
    this._askConfirm("删除分享", `确定删除「${share.name}」？该操作不可恢复，链接立即失效。`, "删除", async () => {
      try {
        await this.hass.callWS({ type: "ha_share/shares/delete", share_id: share.id });
        this._shares = this._shares.filter((s) => s.id !== share.id);
        this._toast("已删除", "ok");
      } catch (err) { this._toast("删除失败：" + esc(err), "error"); }
    });
  }

  async _resetCounters(share) {
    this._askConfirm("重置操作次数", `将「${share.name}」内所有可控实体的剩余次数恢复为上限。`, "重置", async () => {
      try {
        const res = await this.hass.callWS({ type: "ha_share/shares/reset_counters", share_id: share.id });
        this._replaceShare(res.share);
        this._toast("已重置全部计数", "ok");
      } catch (err) { this._toast("操作失败：" + esc(err), "error"); }
    });
  }

  _replaceShare(share) {
    const idx = this._shares.findIndex((s) => s.id === share.id);
    if (idx >= 0) this._shares[idx] = share;
    else this._shares.push(share);
    this._shares = [...this._shares];
  }

  async _showQr(share) {
    try {
      const res = await this.hass.callWS({ type: "ha_share/qr", share_id: share.id });
      this._qrData = { name: share.name, url: res.url, png: res.png };
    } catch (err) {
      this._qrData = { name: share.name, url: share.url || null, png: null, error: String(err) };
    }
  }

  /* ============================== 编辑：草稿 ============================== */
  _newDraft() {
    return {
      id: null, name: "", description: "",
      start: "", end: "", poll: "",
      entities: [],
      hasPassword: false, newPassword: "", clearPassword: false,
      ui: { theme: "light", layout: "grid", show_ids: true, card_size: "m", card_radius: 20,
        card_style: "solid", page_bg: "", card_bg: "", text_color: "", accent: "",
        columns: "auto", columns_desktop: "auto", title: "", footer: "" },
    };
  }

  _draftFromShare(share) {
    return {
      id: share.id,
      name: share.name || "",
      description: share.description || "",
      start: toLocalInput(share.start_time),
      end: toLocalInput(share.end_time),
      poll: share.poll_interval != null ? String(share.poll_interval) : "",
      entities: (share.entities || []).map((e) => ({
        entity_id: e.entity_id,
        // 名称留空或与实体 ID 相同时，回退到 HA 的友好名称（历史数据常见这种情况）
        name: (e.name && e.name !== e.entity_id) ? e.name : this._friendlyName(e.entity_id),
        icon: e.icon || "",
        mode: e.mode || "read",
        limitMode: e.limit == null ? "unlimited" : (e.limit === 1 ? "once" : "n"),
        limit: e.limit != null ? String(e.limit) : "3",
        showAttrs: e.attrs ? "custom" : (e.show_attrs !== false ? "all" : "none"),
        attrs: [...(e.attrs || [])],
        attrNames: { ...(e.attr_names || {}) },
        remaining: e.remaining,
        section: e.section || "",
        span: e.span || 1,
      })),
      hasPassword: !!share.has_password,
      newPassword: "", clearPassword: false,
      ui: {
        theme: (share.ui && share.ui.theme) || "light",
        layout: (share.ui && share.ui.layout) || "grid",
        show_ids: share.ui ? share.ui.show_ids !== false : true,
        card_size: (share.ui && share.ui.card_size) || "m",
        card_radius: share.ui && share.ui.card_radius != null ? share.ui.card_radius : 20,
        card_style: (share.ui && share.ui.card_style) || "solid",
        page_bg: (share.ui && share.ui.page_bg) || "",
        card_bg: (share.ui && share.ui.card_bg) || "",
        text_color: (share.ui && share.ui.text_color) || "",
        accent: (share.ui && share.ui.accent) || "",
        columns: (share.ui && share.ui.columns) || "auto",
        columns_desktop: (share.ui && share.ui.columns_desktop) || "auto",
        title: (share.ui && share.ui.title) || "",
        footer: (share.ui && share.ui.footer) || "",
      },
    };
  }

  /** 实体在 HA 中的友好名称，缺失时回退实体 ID */
  _friendlyName(entityId) {
    const st = this.hass && this.hass.states && this.hass.states[entityId];
    return (st && st.attributes && st.attributes.friendly_name) || entityId;
  }

  /** 卡片展示名：自定义名优先，空或等于实体 ID 时用友好名称 */
  _dispName(e) {
    const n = String(e.name || "").trim();
    if (n && n !== e.entity_id) return n;
    return this._friendlyName(e.entity_id);
  }

  /** Attribute keys of an entity, minus the noise attributes (same set as backend HIDDEN_ATTRIBUTES). */
  _entityAttrKeys(entityId) {
    const st = this.hass && this.hass.states && this.hass.states[entityId];
    if (!st || !st.attributes) return [];
    return Object.keys(st.attributes).filter((k) => !PANEL_HIDDEN_ATTRS.has(k));
  }

  _pickerResults() {
    if (!this.hass || !this.hass.states) return [];
    const q = this._pickerQuery.trim().toLowerCase();
    const all = Object.keys(this.hass.states);
    const filtered = q
      ? all.filter((eid) =>
          eid.toLowerCase().includes(q) ||
          String(this.hass.states[eid].attributes?.friendly_name || "").toLowerCase().includes(q))
      : all;
    filtered.sort();
    return filtered.slice(0, 80);
  }

  /* 实体图标：优先管理员自定义，其次实体自身 icon，最后按域回退 emoji */
  _iconTpl(eid, custom) {
    const raw = String(custom || "").trim();
    const st = this.hass && this.hass.states && this.hass.states[eid];
    const icon = raw || (st && st.attributes && st.attributes.icon) || "";
    if (icon.startsWith("mdi:")) return html`<ha-icon class="ic" .icon=${icon}></ha-icon>`;
    if (raw) return html`<span class="ic">${raw}</span>`;
    return html`<span class="ic">${iconOf(eid)}</span>`;
  }

  /* ---------- 已选实体拖动排序（鼠标 + 触屏，pointer 事件） ---------- */
  _dragStart(ev, idx) {
    if (!this._draft) return;
    ev.preventDefault();
    this._dragIdx = idx;
    this.requestUpdate();
    const move = (e) => {
      // 面板运行在 shadow DOM 中，document.elementFromPoint 只能拿到宿主元素，
      // 必须用 renderRoot 才命中内部的 tr
      const root = this.renderRoot;
      const hit = (root && root.elementFromPoint)
        ? root.elementFromPoint(e.clientX, e.clientY)
        : document.elementFromPoint(e.clientX, e.clientY);
      const tr = hit && hit.closest ? hit.closest("[data-idx]") : null;
      if (!tr) return;
      const to = Number(tr.getAttribute("data-idx"));
      if (Number.isNaN(to) || to === this._dragIdx) return;
      const arr = this._draft.entities;
      const [item] = arr.splice(this._dragIdx, 1);
      arr.splice(to, 0, item);
      this._dragIdx = to;
      this.requestUpdate();
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      document.body.style.userSelect = "";
      this._dragIdx = -1;
      this.requestUpdate();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    document.body.style.userSelect = "none";
  }

  _togglePick(entityId) {
    const d = this._draft;
    const idx = d.entities.findIndex((e) => e.entity_id === entityId);
    if (idx >= 0) {
      d.entities.splice(idx, 1);
    } else {
      const st = this.hass.states[entityId];
      d.entities.push({
        entity_id: entityId,
        name: this._friendlyName(entityId),
        icon: "", mode: "read", limitMode: "unlimited", limit: "3",
        showAttrs: "all", attrs: [], attrNames: {}, remaining: null, section: "", span: 1,
      });
    }
    this.requestUpdate();
  }

  async _saveShare() {
    const d = this._draft;
    if (!d.name.trim()) { this._toast("请填写分享名称", "error"); return; }
    if (!d.entities.length) { this._toast("请至少选择一个实体", "error"); return; }
    if (d.start && d.end && new Date(d.start) > new Date(d.end)) {
      this._toast("开始时间不能晚于结束时间", "error"); return;
    }
    const entities = d.entities.map((e) => ({
      entity_id: e.entity_id,
      name: this._dispName(e),
      mode: e.mode,
      limit: e.limitMode === "unlimited" ? null
        : (e.limitMode === "once" ? 1 : Math.max(1, parseInt(e.limit, 10) || 1)),
      icon: e.icon || null,
      show_attrs: e.showAttrs !== "none",
      attrs: e.showAttrs === "custom" ? [...(e.attrs || [])] : null,
      attr_names: e.attrNames && Object.keys(e.attrNames).length ? { ...e.attrNames } : null,
      section: e.section || "",
      span: Number(e.span) || 1,
    }));
    const payload = {
      name: d.name.trim(),
      description: d.description.trim(),
      start_time: d.start || null,
      end_time: d.end || null,
      poll_interval: d.poll ? Math.max(2, Math.min(10, parseInt(d.poll, 10) || 5)) : null,
      entities,
      ui: d.ui,
    };
    if (d.id) payload.id = d.id;
    if (d.newPassword) payload.password = d.newPassword;
    if (d.clearPassword) payload.clear_password = true;

    this._busy = true;
    try {
      const res = await this.hass.callWS({ type: "ha_share/shares/save", share: payload });
      this._replaceShare(res.share);
      this._toast("已保存", "ok");
      let qr = { url: res.share.url, png: null };
      try {
        qr = await this.hass.callWS({ type: "ha_share/qr", share_id: res.share.id });
      } catch (e) { /* 未配置 base_url 时仍显示链接信息 */ }
      this._draft = null;
      this._view = "list";
      this._sel = -1;
      this._qrData = { name: res.share.name, url: qr.url || res.share.url, png: qr.png };
    } catch (err) {
      this._toast("保存失败：" + esc(err), "error");
    } finally {
      this._busy = false;
    }
  }

  /* ============================== 设置 ============================== */
  _notifyOptions() {
    const svc = (this.hass && this.hass.services && this.hass.services.notify) || {};
    return Object.keys(svc)
      .filter((n) => n !== "reload")
      .map((n) => "notify." + n)
      .sort();
  }

  _startEditSettings() {
    this._settingsDraft = { ...this._settings };
  }

  async _saveSettings() {
    const d = this._settingsDraft;
    this._busy = true;
    try {
      const res = await this.hass.callWS({ type: "ha_share/settings/save", settings: d });
      this._settings = res.settings;
      this._effBase = res.effective_base_url || "";
      this._toast("设置已保存", "ok");
    } catch (err) {
      this._toast("保存失败：" + esc(err), "error");
    } finally {
      this._busy = false;
    }
  }

  async _checkUrl() {
    const url = (this._settingsDraft.base_url || this._effBase || "").trim();
    if (!url) { this._toast("请先填写外网基础地址", "error"); return; }
    this._busy = true;
    try {
      const res = await this.hass.callWS({ type: "ha_share/check_url", url });
      if (res.ok) this._toast(`连通正常（HTTP ${res.status}）`, "ok");
      else this._toast("自检失败：" + esc(res.error), "error");
    } catch (err) {
      this._toast("自检失败：" + esc(err), "error");
    } finally {
      this._busy = false;
    }
  }

  /* ============================== 日志 ============================== */
  async _queryLogs() {
    const f = this._logFilter;
    this._busy = true;
    try {
      const res = await this.hass.callWS({
        type: "ha_share/logs/query",
        share_id: f.share_id || undefined,
        start: f.start ? f.start + "T00:00:00" : undefined,
        end: f.end ? f.end + "T23:59:59" : undefined,
        limit: 500,
      });
      this._logs = res.logs;
      this._logTotal = res.total;
    } catch (err) {
      this._toast("查询失败：" + esc(err), "error");
    } finally {
      this._busy = false;
    }
  }

  _exportCsv() {
    if (!this._logs.length) { this._toast("当前没有可导出的日志", "error"); return; }
    const head = ["时间", "IP", "分享", "事件", "实体", "动作", "操作前剩余次数", "详情"];
    const rows = this._logs.map((l) => [
      l.t || "", l.ip || "", l.share_name || "", EVENT_TEXT[l.event] || l.event || "",
      l.entity_id || "", l.action || "",
      l.remaining_before != null ? String(l.remaining_before) : "", l.detail || "",
    ]);
    const csv = [head, ...rows]
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "ha_share_logs.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }

  /* ============================== 样式 ============================== */
  static styles = css`
    :host {
      --hs-primary: var(--primary-color, #3f6bf5);
      --hs-text: var(--primary-text-color, #101828);
      --hs-muted: var(--secondary-text-color, #667085);
      --hs-card: var(--card-background-color, #fff);
      --hs-bg: var(--primary-background-color, #f4f6fb);
      --hs-line: var(--divider-color, #e7ebf2);
      --hs-err: var(--error-color, #dc2f3b);
      --hs-radius: 16px;
      --hs-shadow: 0 1px 2px rgba(16,24,40,.05), 0 12px 30px -22px rgba(16,24,40,.35);
      display: block;
      color: var(--hs-text);
      -webkit-font-smoothing: antialiased;
      font-size: 14px;
    }
    .wrap { max-width: 1000px; margin: 0 auto; padding: 18px 18px 48px; }
    h1 { font-size: 23px; font-weight: 700; letter-spacing: -.02em; margin: 10px 0 6px;
      display: flex; align-items: center; gap: 10px; }
    .sub { color: var(--hs-muted); font-size: 13px; margin: 0 0 14px; word-break: break-all; }

    /* ---------- 顶部页签：胶囊样式 ---------- */
    .tabs { display: flex; gap: 6px; margin-bottom: 18px; padding: 5px;
      background: var(--hs-bg); border: 1px solid var(--hs-line); border-radius: 13px; }
    .tab {
      appearance: none; background: none; border: none; border-radius: 9px;
      padding: 9px 18px; font-size: 13.5px; font-weight: 600; color: var(--hs-muted);
      cursor: pointer; transition: background .15s, color .15s;
    }
    .tab:hover { color: var(--hs-text); }
    .tab.active { color: #fff; background: var(--hs-primary);
      box-shadow: 0 6px 14px -8px var(--hs-primary); }

    /* ---------- 卡片 ---------- */
    .card {
      background: var(--hs-card); border-radius: var(--hs-radius);
      box-shadow: var(--hs-shadow);
      border: 1px solid var(--hs-line);
      padding: 18px; margin-bottom: 16px;
    }
    .row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .row > .row-input { flex: 1; min-width: 0; }
    .grow { flex: 1; }
    .save-bar { position: sticky; bottom: 0; z-index: 5; justify-content: flex-end;
      margin: 4px -18px -6px; padding: 14px 18px calc(14px + env(safe-area-inset-bottom));
      background: var(--hs-bg); border-top: 1px solid var(--hs-line); }

    /* ---------- 按钮 ---------- */
    button.btn {
      appearance: none; border: 1px solid var(--hs-line); background: var(--hs-bg); color: var(--hs-text);
      border-radius: 11px; min-height: 38px; padding: 8px 15px; font-size: 13.5px; font-weight: 600;
      cursor: pointer; white-space: nowrap; transition: filter .15s, transform .06s, opacity .15s;
      font-family: inherit;
    }
    button.btn:active { transform: scale(.98); }
    button.btn:hover { filter: brightness(1.03); }
    button.btn:disabled { opacity: .5; cursor: default; }
    button.btn.primary { background-color: var(--hs-primary); border-color: transparent; color: #fff;
      background-image: linear-gradient(135deg, var(--hs-primary), color-mix(in srgb, var(--hs-primary), #fff 22%));
      box-shadow: 0 8px 18px -12px var(--hs-primary); }
    button.btn.danger { color: var(--hs-err); border-color: color-mix(in srgb, var(--hs-err) 35%, transparent);
      background: color-mix(in srgb, var(--hs-err) 8%, transparent); }
    button.btn.small { min-height: 30px; padding: 4px 10px; font-size: 12px; border-radius: 9px; }
    button.btn.ghost { background: transparent; border-color: transparent; color: var(--hs-muted); }

    /* ---------- 表单 ---------- */
    label.f { display: block; font-size: 12px; font-weight: 600; color: var(--hs-muted); margin: 14px 0 6px; }
    label.f:first-child { margin-top: 0; }
    input[type=text], input[type=number], input[type=password], input[type=datetime-local], select, textarea {
      width: 100%; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--hs-line);
      background: var(--hs-bg); color: var(--hs-text); font-size: 14px; box-sizing: border-box;
      font-family: inherit; transition: border-color .15s, box-shadow .15s;
    }
    textarea { resize: vertical; min-height: 60px; }
    input:focus, select:focus, textarea:focus { outline: none; border-color: var(--hs-primary);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--hs-primary) 16%, transparent); }
    input[type=color] { width: 42px; height: 36px; padding: 2px; border: 1px solid var(--hs-line);
      border-radius: 9px; background: var(--hs-card); cursor: pointer; }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0 16px; }
    .hint { font-size: 12px; color: var(--hs-muted); margin-top: 6px; line-height: 1.55; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; }
    .notify-list { display: flex; flex-direction: column; gap: 6px; max-height: 200px; overflow: auto;
      border: 1px dashed var(--hs-line); border-radius: 10px; padding: 8px 10px; margin-bottom: 8px; }

    /* ---------- 状态徽标 ---------- */
    .st { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px;
      font-weight: 600; white-space: nowrap; flex: none; }
    .st-ok { background: rgba(48,145,80,.14); color: #2e9e5b; }
    .st-warn { background: rgba(240,160,20,.16); color: #c07a0a; }
    .st-err { background: rgba(219,68,55,.13); color: var(--hs-err); }
    .st-gray { background: rgba(128,128,128,.15); color: var(--hs-muted); }

    /* ---------- 分享列表 ---------- */
    .share-head { display: flex; align-items: center; gap: 10px; }
    .share-name { flex: 1; min-width: 0; font-size: 16.5px; font-weight: 650; margin: 0;
      word-break: break-all; letter-spacing: -.01em; }
    .share-meta { font-size: 12px; color: var(--hs-muted); margin-top: 6px; line-height: 1.75; }
    .share-meta .nw { white-space: nowrap; }
    .share-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; }
    .url-row { display: flex; align-items: center; gap: 8px; margin-top: 10px;
      background: var(--hs-bg); border: 1px solid var(--hs-line); border-radius: 11px; padding: 4px 4px 4px 12px; }
    .url-row .mono { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .url-row .btn { flex: none; }

    /* ---------- 实体图标 ---------- */
    .ic { width: 22px; height: 22px; flex: none; display: inline-flex; align-items: center;
      justify-content: center; font-size: 16px; line-height: 1; color: var(--hs-muted); }
    ha-icon.ic { --mdc-icon-size: 20px; color: var(--hs-primary); }

    /* ---------- 实体选择器 ---------- */
    .picker-list {
      max-height: 300px; overflow-y: auto; border: 1px solid var(--hs-line);
      border-radius: 12px; margin-top: 10px; background: var(--hs-card);
    }
    .pick-row {
      display: flex; align-items: center; gap: 10px; padding: 9px 12px; cursor: pointer;
      border-bottom: 1px solid var(--hs-line); font-size: 14px; transition: background .12s;
    }
    .pick-row:last-child { border-bottom: none; }
    .pick-row:hover { background: color-mix(in srgb, var(--hs-primary) 7%, transparent); }
    .pick-row .eid { color: var(--hs-muted); font-size: 12px; flex: none; max-width: 44%;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pick-row .grow { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    input.cb { width: 16px; height: 16px; flex: none; accent-color: var(--hs-primary); }

    /* ---------- 已选实体配置表 ---------- */
    .etab-wrap { overflow-x: auto; border: 1px solid var(--hs-line); border-radius: 12px; }
    table.etab { width: 100%; border-collapse: collapse; font-size: 13px; }
    table.etab th {
      text-align: left; font-size: 12px; color: var(--hs-muted); font-weight: 600;
      padding: 9px 10px; border-bottom: 1px solid var(--hs-line); white-space: nowrap;
      background: var(--hs-bg); position: sticky; top: 0; z-index: 1;
    }
    table.etab td { padding: 10px; border-bottom: 1px solid var(--hs-line); vertical-align: middle; }
    table.etab tbody tr:last-child td { border-bottom: none; }
    table.etab tbody tr { transition: background .12s; }
    table.etab tbody tr:hover { background: color-mix(in srgb, var(--hs-primary) 5%, transparent); }
    .ent-name { font-weight: 600; white-space: nowrap; display: flex; align-items: center; gap: 8px; }
    .ent-name > span { overflow: hidden; text-overflow: ellipsis; }
    .ent-eid { color: var(--hs-muted); font-size: 11px; word-break: break-all; margin-top: 3px; }
    .rem { font-size: 11px; color: var(--hs-muted); white-space: nowrap; margin-top: 3px; }
    .etab-ctl { display: flex; align-items: center; gap: 6px; }
    .row-end { text-align: right; }

    /* 拖拽排序 */
    th.drag-th { width: 34px; text-align: center; color: var(--hs-muted); }
    td.drag-cell { width: 34px; padding: 6px 4px !important; text-align: center; }
    .drag-handle {
      display: inline-flex; align-items: center; justify-content: center;
      width: 26px; height: 34px; border-radius: 8px; color: var(--hs-muted);
      cursor: grab; touch-action: none; user-select: none; -webkit-user-select: none;
      font-size: 15px; letter-spacing: -1px; transition: background .12s, color .12s;
    }
    .drag-handle:hover { background: color-mix(in srgb, var(--hs-primary) 10%, transparent);
      color: var(--hs-primary); }
    .drag-handle:active { cursor: grabbing; }
    tr.dragging { opacity: .55; }
    tr.dragging td { background: color-mix(in srgb, var(--hs-primary) 7%, transparent) !important; }

    /* 自定义属性配置展开行 */
    tr.attr-cfg > td { padding: 4px 10px 14px; border-bottom: 1px solid var(--hs-line); }
    .attr-cfg-box { display: flex; flex-direction: column; gap: 7px; max-height: 280px; overflow-y: auto;
      border: 1px dashed var(--hs-line); border-radius: 12px; padding: 10px 12px; }
    .attr-cfg-row { display: flex; align-items: center; gap: 8px; font-size: 12px; }
    .attr-cfg-row .mono { flex: 0 0 auto; max-width: 44%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .attr-cfg-row input[type=text] { flex: 1; min-width: 0; width: auto; padding: 6px 9px; font-size: 12px; }
    .etab input[type=text] { width: 92px; padding: 6px 8px; font-size: 12px; }
    .etab td[data-l="分区"] input[type=text] { width: 108px; }
    .etab input[type=number] { width: 72px; padding: 6px 8px; font-size: 12px; }
    .etab select { width: auto; padding: 6px 8px; font-size: 12px; }

    /* ---------- 日志表 ---------- */
    table.ltab { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    table.ltab th { text-align: left; color: var(--hs-muted); font-weight: 600; padding: 8px;
      border-bottom: 1px solid var(--hs-line); white-space: nowrap; background: var(--hs-bg); }
    table.ltab td { padding: 8px; border-bottom: 1px solid var(--hs-line); word-break: break-all; }
    .ev-ok { color: #2e9e5b; font-weight: 600; }
    .ev-err { color: var(--hs-err); font-weight: 600; }
    .ev-mut { color: var(--hs-muted); }

    /* ---------- 弹层 ---------- */
    .mask { position: fixed; inset: 0; background: rgba(8,12,18,.5); z-index: 100;
      display: flex; align-items: center; justify-content: center; padding: 20px;
      -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); }
    .dlg { background: var(--hs-card); border-radius: 20px; padding: 22px; width: 100%;
      max-width: 400px; box-shadow: 0 24px 60px rgba(0,0,0,.32); }
    .dlg h3 { margin: 0 0 10px; font-size: 16.5px; }
    .dlg p { margin: 0 0 14px; font-size: 13px; color: var(--hs-muted); line-height: 1.65; }
    .dlg .row { margin-top: 12px; }
    .qr-img { display: block; margin: 8px auto; max-width: 240px; width: 100%; }

    .toast { position: fixed; left: 50%; bottom: calc(34px + env(safe-area-inset-bottom));
      transform: translateX(-50%) translateY(12px);
      background: rgba(18,24,33,.94); color: #fff; padding: 11px 20px; border-radius: 999px;
      font-size: 13px; opacity: 0; pointer-events: none; transition: all .2s; z-index: 120;
      max-width: 84vw; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
    .toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    .toast.ok { background: rgba(38,132,84,.96); }
    .toast.error { background: rgba(186,48,44,.96); }

    .empty { text-align: center; color: var(--hs-muted); padding: 40px 0; font-size: 14px; }
    .back { margin-bottom: 6px; }

    /* ---------- 输入体验 / 可访问性 ---------- */
    button.btn, .tab { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
    button.btn:focus-visible, .tab:focus-visible, input:focus-visible,
    select:focus-visible, textarea:focus-visible {
      outline: 2px solid var(--hs-primary); outline-offset: 2px;
    }
    @media (hover:hover) {
      table.ltab tbody tr:hover { background: rgba(127,127,127,.08); }
    }
    /* 触屏：输入 ≥16px 防 iOS 聚焦自动放大，控件加大到舒适触控尺寸 */
    @media (pointer:coarse) {
      input[type=text], input[type=number], input[type=password],
      input[type=datetime-local], select, textarea { font-size: 16px; }
      button.btn { min-height: 44px; padding: 10px 16px; }
      button.btn.small { min-height: 34px; padding: 8px 12px; font-size: 13px; }
      .tab { padding: 12px 18px; }
      .pick-row { padding: 12px; }
      input.cb { width: 18px; height: 18px; }
      .drag-handle { width: 34px; height: 44px; font-size: 17px; }
    }
    @media (prefers-reduced-motion:reduce) {
      *, *::before, *::after { transition: none !important; animation: none !important; }
    }

    /* ---------- 移动端适配：实体配置表卡片化 ---------- */
    @media (max-width: 640px) {
      .wrap { padding: 12px 12px 40px; }
      h1 { font-size: 20px; }
      .sub { font-size: 12px; }
      .tabs { overflow-x: auto; }
      .tab { padding: 9px 14px; font-size: 13px; flex: none; white-space: nowrap; }
      .grid2 { grid-template-columns: 1fr; }

      .row > .row-input { flex: 1 1 100%; }
      .row > .btn { flex: 1 1 auto; }
      .save-bar { margin: 4px -12px -6px; padding: 12px 12px calc(12px + env(safe-area-inset-bottom)); }
      .etab-ctl { flex-wrap: wrap; }
      .url-row { flex-wrap: nowrap; }
      .url-row .mono { min-width: 0; }
      .share-actions { display: grid; grid-template-columns: repeat(3, 1fr); }
      .share-actions button.btn { width: 100%; box-sizing: border-box; padding: 7px 4px; }
      table.etab tr { max-width: 100%; box-sizing: border-box; }
      table.etab td[data-l] { flex-wrap: wrap; }
      .etab-ctl select { max-width: 100%; }
      .etab select option { white-space: normal; }

      table.etab thead { display: none; }
      table.etab, table.etab tbody, table.etab tr { display: block; width: 100%; }
      .etab-wrap { border: none; overflow: visible; }
      table.etab tr {
        border: 1px solid var(--hs-line); border-radius: 14px;
        padding: 8px 12px 10px; margin: 0 0 12px; position: relative;
        box-shadow: var(--hs-shadow);
      }
      table.etab td {
        display: flex; align-items: center; justify-content: space-between;
        gap: 12px; padding: 7px 0; border-bottom: none;
      }
      table.etab td.ent-cell { display: block; padding: 2px 34px 6px 0; }
      table.etab td.drag-cell {
        position: absolute; top: 6px; right: 6px; width: auto; padding: 0 !important;
      }
      tr.attr-cfg > td { display: block; padding: 4px 0 10px; }
      table.etab td.ent-cell .ent-name { white-space: normal; }
      table.etab td[data-l]::before {
        content: attr(data-l); font-size: 12px; color: var(--hs-muted); flex: none;
      }
      table.etab td[data-l] > select,
      table.etab td[data-l] > input[type=text] { flex: 1; width: auto; }
      .etab-ctl { flex: 1; display: flex; justify-content: flex-end; gap: 8px; }
      .etab-ctl select { flex: 0 0 auto; }
      .etab-ctl input[type=number] { width: 76px; flex: none; }
      table.etab td.row-end { justify-content: flex-end; padding-top: 0; }
      .etab input[type=text] { width: 100%; }
      .etab select { max-width: 62%; }

      table.ltab th, table.ltab td { white-space: nowrap; }
    }

    /* ---------- 可视化设计器：左预览 + 右属性面板 ---------- */
    .dzn { display: grid; grid-template-columns: minmax(0, 1fr) 372px; gap: 16px; align-items: start; }
    .dzn-preview { background: var(--hs-bg); border: 1px solid var(--hs-line);
      border-radius: var(--hs-radius); padding: 12px; }
    .pv-bar { display: flex; align-items: center; gap: 6px; margin-bottom: 10px; }
    .pv-bar .lbl { flex: 1; font-size: 12px; font-weight: 600; color: var(--hs-muted); }
    .pv-frame { margin: 0 auto; width: 100%; max-width: 372px; border-radius: 22px; overflow: hidden;
      border: 1px solid var(--hs-line); box-shadow: 0 18px 40px -30px rgba(16, 24, 40, .7); }
    .pv-frame.wide { max-width: 100%; }

    .pv { padding: 14px 13px 22px; min-height: 340px; font-size: 13px;
      background: var(--pv-page, #f4f6fb); color: var(--pv-text, #101828); }
    .pv-head { margin: 0 2px 12px; }
    .pv-h1 { margin: 0; font-size: 17px; font-weight: 700; letter-spacing: -.02em;
      line-height: 1.3; word-break: break-word; }
    .pv-desc { margin: 5px 0 0; font-size: 11.5px; color: var(--pv-muted);
      line-height: 1.6; white-space: pre-wrap; }
    .pv-sec { margin-bottom: 14px; }
    .pv-sec-head { display: flex; align-items: baseline; gap: 8px; margin: 0 2px 8px; }
    .pv-sec-head span { font-size: 12px; font-weight: 700; letter-spacing: .02em; color: var(--pv-muted); }
    .pv-sec-head b { font-size: 11px; font-weight: 600; color: var(--pv-muted); opacity: .7; }
    .pv-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    /* 宽屏预览模拟桌面：自适应时 3 列 */
    .pv.wide.pv-cols-auto .pv-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .pv-card { position: relative; background: var(--pv-card, #fff); border: 1px solid var(--pv-line);
      border-radius: var(--pv-radius, 20px); padding: var(--pv-pad, 15px 17px); cursor: pointer;
      transition: box-shadow .15s, outline-color .15s; }
    .pv-card:hover { box-shadow: 0 6px 18px -12px rgba(16, 24, 40, .5); }
    .pv-card.sel { outline: 2px solid var(--hs-primary); outline-offset: 1px; }
    .pv-card.sp2 { grid-column: span 2; }
    .pv-card.spfull { grid-column: 1 / -1; }
    /* 与访客页保持一致：仅在“自适应列数”下，带控制按钮的卡片独占整行 */
    .pv.narrow.pv-cols-auto .pv-card:has(.pv-ctl) { grid-column: 1 / -1; }
    .pv-card-head { display: flex; align-items: center; gap: 9px; }
    .pv-icon { flex: none; width: var(--pv-icon, 46px); height: var(--pv-icon, 46px); border-radius: 13px;
      display: flex; align-items: center; justify-content: center; font-size: 19px; line-height: 1;
      background: var(--pv-chip); overflow: hidden; }
    .pv-titles { flex: 1; min-width: 0; }
    .pv-name { font-weight: 650; font-size: var(--pv-name, 15.5px); letter-spacing: -.01em;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pv-sub { margin-top: 2px; font-size: 10.5px; color: var(--pv-muted); overflow: hidden;
      text-overflow: ellipsis; white-space: nowrap; }
    .pv.hide-ids .pv-sub { display: none; }
    .pv-right { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex: none; }
    .pv-chip { display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px;
      border-radius: 999px; font-size: 11px; font-weight: 600; background: var(--pv-chip);
      color: var(--pv-muted); max-width: 118px; overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; }
    .pv-chip.on { background: var(--pv-accent-weak); color: var(--pv-accent); }
    .pv-chip.ok { background: var(--pv-ok-weak); color: var(--pv-ok); }
    .pv-chip.bad { background: rgba(220, 47, 59, .12); color: #dc2f3b; }
    .pv-badge { font-size: 10px; padding: 2px 7px; border-radius: 999px;
      border: 1px solid var(--pv-line); color: var(--pv-muted); white-space: nowrap; }
    .pv-attrs { display: flex; flex-wrap: wrap; gap: 5px 6px; margin-top: 9px; padding-top: 9px;
      border-top: 1px solid var(--pv-line); font-size: 10.5px; color: var(--pv-muted); }
    .pv-attr { background: var(--pv-chip); border-radius: 7px; padding: 3px 7px; max-width: 100%;
      white-space: normal; overflow-wrap: anywhere; }
    .pv-attr b { color: var(--pv-text); font-weight: 600; }
    .pv-ctl { display: flex; gap: 6px; margin-top: 9px; }
    .pv-btn { flex: 1; min-width: 0; text-align: center; font-size: 11.5px; font-weight: 600;
      padding: 5px 2px; border-radius: 9px; background: var(--pv-chip); color: var(--pv-text);
      border: 1px solid var(--pv-line);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .pv-btn.act { background: var(--pv-accent); color: #fff; border-color: transparent; }
    .pv-btn.current { font-weight: 700; }
    .pv-foot { margin-top: 16px; text-align: center; font-size: 11px;
      color: var(--pv-muted); line-height: 1.6; }
    .pv-grip { position: absolute; top: -9px; right: -9px; width: 24px; height: 24px;
      border-radius: 8px; display: flex; align-items: center; justify-content: center;
      font-size: 12px; color: var(--pv-muted); background: var(--pv-card);
      border: 1px solid var(--pv-line); box-shadow: 0 2px 6px rgba(16, 24, 40, .18);
      opacity: 0; cursor: grab; touch-action: none; user-select: none;
      -webkit-user-select: none; transition: opacity .12s; }
    .pv-card:hover .pv-grip, .pv-card.sel .pv-grip { opacity: 1; }
    .pv-style-outline .pv-card { background: transparent; box-shadow: none;
      border-color: color-mix(in srgb, var(--pv-text) 18%, transparent); }
    .pv-style-glass .pv-card { background: color-mix(in srgb, var(--pv-card) 68%, transparent);
      -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
    .pv-layout-cards .pv-grid { grid-template-columns: 1fr; }
    .pv-layout-cards .pv-card.sp2, .pv-layout-cards .pv-card.spfull { grid-column: auto; }
    .pv-layout-compact .pv-card { padding: 10px 11px; }
    .pv-layout-compact .pv-icon { width: 34px; height: 34px; border-radius: 11px; font-size: 16px; }
    .pv-layout-compact .pv-name { font-size: 13px; }
    .pv-layout-compact .pv-sub, .pv-layout-compact .pv-attrs { display: none; }
    .pv-layout-compact.pv-cols-auto .pv-card.sp2,
    .pv-layout-compact.pv-cols-auto .pv-card.spfull,
    .pv-layout-compact.pv-cols-auto .pv-card:has(.pv-ctl) { grid-column: 1 / -1; }

    /* 每行列数：管理员明确指定时，优先于布局的自适应列数 */
    .pv.pv-cols-1 .pv-grid { grid-template-columns: 1fr; }
    .pv.pv-cols-1 .pv-card.sp2, .pv.pv-cols-1 .pv-card.spfull { grid-column: auto; }
    .pv.pv-cols-2 .pv-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
    .pv.pv-cols-2 .pv-card { padding: 12px; }
    .pv.pv-cols-2 .pv-icon { width: 36px; height: 36px; border-radius: 11px; font-size: 17px; }
    .pv.pv-cols-2 .pv-name { font-size: 14px; }
    .pv.pv-cols-2 .pv-sub, .pv.pv-cols-2 .pv-attrs { display: none; }
    /* 两列时卡片很窄：图标与状态一行，名称独占一行，避免名称被截断 */
    .pv.pv-cols-2 .pv-card-head { flex-wrap: wrap; row-gap: 6px; }
    .pv.pv-cols-2 .pv-icon { order: 1; }
    .pv.pv-cols-2 .pv-right { order: 2; flex-direction: row; align-items: center; margin-left: auto; }
    .pv.pv-cols-2 .pv-titles { order: 3; flex: 1 1 100%; }
    .pv.pv-cols-2 .pv-name { white-space: normal; overflow: hidden; text-overflow: clip;
      display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;
      overflow-wrap: anywhere; line-height: 1.35; }

    .dzn-side { position: sticky; top: 12px; }
    .side-card { background: var(--hs-card); border: 1px solid var(--hs-line);
      border-radius: var(--hs-radius); box-shadow: var(--hs-shadow); padding: 16px; }
    .seg { display: flex; gap: 4px; padding: 4px; background: var(--hs-bg);
      border: 1px solid var(--hs-line); border-radius: 11px; }
    .seg button { flex: 1; appearance: none; border: none; background: none; border-radius: 8px;
      padding: 7px 4px; font-size: 12.5px; font-weight: 600; color: var(--hs-muted);
      cursor: pointer; font-family: inherit; white-space: nowrap; }
    .seg button.on { background: var(--hs-card); color: var(--hs-text);
      box-shadow: 0 1px 3px rgba(16, 24, 40, .14); }
    .opt-row { display: flex; align-items: center; gap: 12px; padding: 10px 12px;
      border: 1px solid var(--hs-line); border-radius: 12px; background: var(--hs-bg); }
    .opt-txt { flex: 1; min-width: 0; font-size: 13px; }
    .switch { position: relative; width: 46px; height: 28px; flex: none; cursor: pointer; }
    .switch input { position: absolute; opacity: 0; width: 0; height: 0; }
    .switch .knob { position: absolute; inset: 0; border-radius: 999px; background: var(--hs-bg);
      border: 1px solid var(--hs-line); transition: background .18s, border-color .18s; }
    .switch .knob::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px;
      height: 20px; border-radius: 50%; background: #fff; box-shadow: 0 1px 3px rgba(0, 0, 0, .25);
      transition: transform .18s; }
    .switch input:checked + .knob { background: var(--hs-primary); border-color: transparent; }
    .switch input:checked + .knob::after { transform: translateX(18px); }
    .dzn-color { display: flex; align-items: center; gap: 8px; margin-top: 8px; }
    .dzn-color-lbl { flex: 1; font-size: 12.5px; color: var(--hs-muted); }
    .dzn-color .mono { font-size: 11px; color: var(--hs-muted); min-width: 52px; text-align: right; }
    .dzn-card-head { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 14px; }
    .dzn-card-head b { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; }
    .dzn-card-head .mono { font-size: 11px; color: var(--hs-muted); }
    .emoji-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
    .emoji-btn { width: 32px; height: 32px; border-radius: 9px; border: 1px solid var(--hs-line);
      background: var(--hs-bg); font-size: 16px; cursor: pointer; padding: 0; line-height: 1; }
    .emoji-btn:hover { border-color: var(--hs-primary); }
    .dzn-pick { display: flex; flex-direction: column; gap: 6px; margin-top: 10px;
      max-height: 420px; overflow: auto; }
    .dzn-pick-row { display: flex; align-items: center; gap: 8px; padding: 8px 10px;
      border-radius: 10px; border: 1px solid var(--hs-line); background: var(--hs-bg);
      cursor: pointer; font-size: 13px; text-align: left; font-family: inherit; color: var(--hs-text); }
    .dzn-pick-row.on { border-color: var(--hs-primary); }
    .dzn-pick-row span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    input[type=range].dzn-range { width: 100%; accent-color: var(--hs-primary); }

    @media (max-width: 920px) {
      .dzn { grid-template-columns: 1fr; }
      .dzn-side { position: static; }
      .pv-frame { max-width: 100%; }
    }
    @media (pointer: coarse) {
      .emoji-btn { width: 38px; height: 38px; font-size: 18px; }
      .seg button { padding: 10px 4px; }
    }
  `;

  /* ============================== 渲染 ============================== */
  render() {
    if (!this.hass) return html`<div class="wrap"><div class="empty">正在加载…</div></div>`;
    return html`
      <div class="wrap">
        ${this._view === "edit" ? this._renderEdit()
          : this._view === "design" ? this._renderDesign()
          : this._renderTabs()}
        ${this._view === "list" ? this._renderList() : ""}
        ${this._view === "logs" ? this._renderLogs() : ""}
        ${this._view === "settings" ? this._renderSettings() : ""}
      </div>
      ${this._qrData ? this._renderQrDialog() : ""}
      ${this._confirm ? this._renderConfirm() : ""}
      ${this._toastMsg ? this._renderToast() : ""}
    `;
  }

  _renderTabs() {
    const tabs = [
      ["list", "分享管理"], ["logs", "审计日志"], ["settings", "全局设置"],
    ];
    return html`
      <h1>🔗 HA Share</h1>
      <p class="sub">实体临时分享网关 · 外网基础地址：${this._effBase || "未配置（在全局设置中填写）"}</p>
      <div class="tabs">
        ${tabs.map(([v, label]) => html`
          <button class="tab ${this._view === v ? "active" : ""}" @click=${() => { this._view = v; if (v === "settings" && !this._settingsDraft) this._startEditSettings(); }}>
            ${label}
          </button>`)}
      </div>
    `;
  }

  /* ---------- 分享列表 ---------- */
  _renderList() {
    return html`
      <div class="row" style="justify-content:flex-end;margin-bottom:12px">
        <button class="btn primary" @click=${() => { this._draft = this._newDraft(); this._view = "edit"; }}>＋ 新建分享</button>
      </div>
      ${this._shares.length === 0 ? html`<div class="card"><div class="empty">还没有分享任务，点击右上角「新建分享」创建</div></div>` : ""}
      ${this._shares.map((s) => this._renderShareCard(s))}
    `;
  }

  _renderShareCard(s) {
    const st = this._statusOf(s);
    const ctrl = (s.entities || []).filter((e) => e.mode === "control");
    const counters = ctrl.map((e) =>
      e.limit == null ? "∞" : `${e.remaining ?? e.limit}/${e.limit}`).join(" · ");
    const timeText = s.start_time || s.end_time
      ? `${s.start_time ? fmtTime(s.start_time) : "不限"} ~ ${s.end_time ? fmtTime(s.end_time) : "不限"}`
      : "永久有效";
    return html`
      <div class="card">
        <div class="share-head">
          <p class="share-name">${s.name}</p>
          <span class="st ${st.cls}">${st.text}</span>
        </div>
        <div class="share-meta">
          <div>${s.entities.length} 个实体（${ctrl.length} 个可控制）</div>
          <div>创建于 <span class="nw">${fmtTime(s.created_at)}</span></div>
          <div>有效期：${timeText}${s.has_password ? " · 🔐 密码保护" : ""}</div>
          ${counters ? html`<div>剩余次数：${counters}</div>` : ""}
        </div>
        ${s.url ? html`
          <div class="url-row">
            <span class="mono" title=${s.url}>${s.url}</span>
            <button class="btn small" @click=${() => this._copy(s.url)}>复制</button>
          </div>` : html`<div class="hint">⚠️ 未配置外网基础地址，暂无法生成链接</div>`}
        <div class="share-actions">
          <button class="btn small" @click=${() => { this._draft = this._draftFromShare(s); this._view = "edit"; }}>编辑</button>
          <button class="btn small" @click=${() => this._showQr(s)}>二维码</button>
          ${s.url ? html`<button class="btn small" @click=${() => window.open(s.url, "_blank")}>预览</button>` : ""}
          <button class="btn small" @click=${() => this._toggleShare(s)}>${s.enabled ? "停用" : "启用"}</button>
          ${ctrl.length ? html`<button class="btn small" @click=${() => this._resetCounters(s)}>重置计数</button>` : ""}
          <button class="btn small danger" @click=${() => this._deleteShare(s)}>删除</button>
        </div>
      </div>
    `;
  }

  /* ---------- 编辑表单 ---------- */
  /** 编辑 / UI 编辑共用的页头：返回列表 + 两个顶部页签 */
  _renderFormHeader(title) {
    return html`
      <div class="back"><button class="btn small"
        @click=${() => { this._draft = null; this._view = "list"; }}>← 返回列表</button></div>
      <h1>${title}</h1>
      <div class="tabs">
        <button class="tab ${this._view === "edit" ? "active" : ""}"
          @click=${() => { this._view = "edit"; }}>分享编辑</button>
        <button class="tab ${this._view === "design" ? "active" : ""}"
          @click=${() => this._openDesign()}>UI 编辑</button>
      </div>
    `;
  }

  _renderEdit() {
    const d = this._draft;
    if (!d) return html``;
    return html`
      ${this._renderFormHeader(d.id ? "编辑分享" : "新建分享")}

      <div class="card">
        <label class="f">分享名称 *</label>
        <input type="text" placeholder="例如：给保洁的临时门锁权限" .value=${d.name}
          @input=${(e) => { d.name = e.target.value; }} />
        <label class="f">分享描述（展示在访客页面顶部）</label>
        <textarea .value=${d.description} @input=${(e) => { d.description = e.target.value; }}
          placeholder="例如：周一上门清洁期间可开灯与门锁，用完即止"></textarea>
      </div>

      <div class="card">
        <label class="f">选择实体（支持全部 HA 实体）</label>
        <input type="text" placeholder="搜索实体名称或 ID…" .value=${this._pickerQuery}
          @input=${(e) => { this._pickerQuery = e.target.value; }} />
        <div class="picker-list">
          ${this._pickerResults().map((eid) => {
            const st = this.hass.states[eid];
            const picked = d.entities.some((x) => x.entity_id === eid);
            return html`
              <div class="pick-row" @click=${() => this._togglePick(eid)}>
                <input type="checkbox" class="cb" .checked=${picked} @click=${(e) => e.stopPropagation()} @change=${() => this._togglePick(eid)} />
                ${this._iconTpl(eid)}
                <span class="grow">${st?.attributes?.friendly_name || eid}</span>
                <span class="eid mono">${eid}</span>
              </div>`;
          })}
          ${this._pickerResults().length === 0 ? html`<div class="pick-row" style="color:var(--hs-muted)">没有匹配的实体</div>` : ""}
        </div>

        ${d.entities.length ? html`
          <label class="f">已选实体（拖动左侧 ⠿ 可调整访客页显示顺序）</label>
          <div class="etab-wrap">
            <datalist id="hs-sections">
              ${[...new Set(d.entities.map((x) => x.section).filter(Boolean))].map((s) => html`<option value=${s}></option>`)}
            </datalist>
            <table class="etab">
              <thead><tr>
                <th class="drag-th" title="拖动调整顺序">⇅</th>
                <th>实体</th><th>权限</th><th>次数上限</th><th>分区</th><th>宽度</th><th title="访客页卡片左侧图标：可填 emoji（如 💡）或 mdi 图标名，留空自动使用实体自身图标">图标</th><th>属性</th><th></th>
              </tr></thead>
              <tbody>
                ${d.entities.map((e, i) => html`
                  <tr data-idx=${i} class=${this._dragIdx === i ? "dragging" : ""}>
                    <td class="drag-cell">
                      <span class="drag-handle" title="拖动排序" @pointerdown=${(ev) => this._dragStart(ev, i)}>⠿</span>
                    </td>
                    <td class="ent-cell">
                      <div class="ent-name">${this._iconTpl(e.entity_id, e.icon)}<span>${this._dispName(e)}</span></div>
                      <div class="ent-eid mono">${e.entity_id}</div>
                      ${e.remaining != null ? html`<div class="rem">剩余 ${e.remaining} 次</div>` : ""}
                    </td>
                    <td data-l="权限">
                      <select .value=${e.mode} @change=${(ev) => { e.mode = ev.target.value; this.requestUpdate(); }}>
                        <option value="read">只读</option>
                        <option value="control">允许控制</option>
                      </select>
                    </td>
                    <td data-l="次数上限">
                      ${e.mode === "control" ? html`
                        <div class="etab-ctl">
                          <select .value=${e.limitMode} @change=${(ev) => { e.limitMode = ev.target.value; this.requestUpdate(); }}>
                            <option value="unlimited">不限次数</option>
                            <option value="once">仅 1 次</option>
                            <option value="n">限定 N 次</option>
                          </select>
                          ${e.limitMode === "n" ? html`
                            <input type="number" min="1" max="999" .value=${e.limit}
                              @input=${(ev) => { e.limit = ev.target.value; }} />` : ""}
                        </div>` : html`<span class="etab-ctl">—</span>`}
                    </td>
                    <td data-l="分区">
                      <input type="text" list="hs-sections" placeholder="留空不分组" .value=${e.section || ""}
                        @input=${(ev) => { e.section = ev.target.value; }} />
                    </td>
                    <td data-l="宽度">
                      <select .value=${String(e.span || 1)}
                        @change=${(ev) => { e.span = parseInt(ev.target.value, 10) || 1; this.requestUpdate(); }}>
                        <option value="1">1 列</option>
                        <option value="2">2 列</option>
                        <option value="3">整行</option>
                      </select>
                    </td>
                    <td data-l="图标"><input type="text" placeholder="留空用默认" .value=${e.icon}
                      @input=${(ev) => { e.icon = ev.target.value; }} /></td>
                    <td data-l="属性">
                      <select .value=${e.showAttrs}
                        @change=${(ev) => {
                          e.showAttrs = ev.target.value;
                          if (e.showAttrs === "custom" && !(e.attrs || []).length) {
                            e.attrs = this._entityAttrKeys(e.entity_id);
                          }
                          this.requestUpdate();
                        }}>
                        <option value="all">展示全部</option>
                        <option value="custom">自定义选择</option>
                        <option value="none">不展示</option>
                      </select>
                    </td>
                    <td class="row-end"><button class="btn small danger" @click=${() => this._togglePick(e.entity_id)}>✕</button></td>
                  </tr>
                  ${e.showAttrs === "custom" ? html`
                  <tr class="attr-cfg"><td colspan="9">
                    <div class="attr-cfg-box">
                      <div class="hint">勾选要在访客页展示的属性；右侧输入框可自定义属性显示名称。</div>
                      ${this._entityAttrKeys(e.entity_id).map((k) => html`
                        <label class="attr-cfg-row">
                          <input type="checkbox" class="cb" .checked=${(e.attrs || []).includes(k)}
                            @change=${(ev) => {
                              if (ev.target.checked) { (e.attrs = e.attrs || []).push(k); }
                              else { e.attrs = (e.attrs || []).filter((x) => x !== k); }
                              this.requestUpdate();
                            }} />
                          <span class="mono" title=${k}>${k}</span>
                          <input type="text" placeholder="显示名称（可选）" .value=${(e.attrNames || {})[k] || ""}
                            @input=${(ev) => {
                              e.attrNames = e.attrNames || {};
                              if (ev.target.value) { e.attrNames[k] = ev.target.value; }
                              else { delete e.attrNames[k]; }
                            }} />
                        </label>`)}
                      ${!this._entityAttrKeys(e.entity_id).length ? html`<div class="hint">该实体当前没有可配置的属性</div>` : ""}
                    </div>
                  </td></tr>` : ""}`)}
              </tbody>
            </table>
          </div>
          <div class="hint">仅成功执行控制动作才扣减对应实体自身的次数；查看与刷新不计。</div>` : ""}
      </div>

      <div class="card">
        <label class="f">全局策略（作用于整条链接）</label>
        <div class="grid2">
          <div>
            <label class="f">开始时间（留空 = 立即生效）</label>
            <input type="datetime-local" .value=${d.start}
              @input=${(e) => { d.start = e.target.value; }} />
          </div>
          <div>
            <label class="f">结束时间（留空 = 永久有效）</label>
            <input type="datetime-local" .value=${d.end}
              @input=${(e) => { d.end = e.target.value; }} />
          </div>
        </div>
        <label class="f">访问密码 ${d.id && d.hasPassword && !d.clearPassword ? "（已设置；留空保持不变）" : ""}</label>
        <div class="row">
          <input type="${this._pwVisible ? "text" : "password"}" class="row-input"
            autocomplete="new-password"
            placeholder="${d.clearPassword ? "保存后清除密码" : d.id && d.hasPassword ? "留空保持现有密码" : "可选，留空则无需密码"}"
            .value=${d.clearPassword ? "" : d.newPassword}
            ?disabled=${d.clearPassword}
            @input=${(e) => { d.newPassword = e.target.value; }} />
          <button class="btn" title="显示/隐藏明文" @click=${() => { this._pwVisible = !this._pwVisible; this.requestUpdate(); }}>${this._pwVisible ? "🙈 隐藏" : "👁 显示"}</button>
          <button class="btn" @click=${async () => {
            try {
              const res = await this.hass.callWS({ type: "ha_share/generate_password" });
              d.clearPassword = false;
              d.newPassword = res.password;
              this._pwVisible = true;
              this.requestUpdate();
            } catch (err) { this._toast("生成失败", "error"); }
          }}>🎲 随机</button>
          ${d.id && d.hasPassword && !d.clearPassword ? html`
            <button class="btn danger" @click=${() => { d.clearPassword = true; d.newPassword = ""; this.requestUpdate(); }}>清除密码</button>` : ""}
          ${d.clearPassword ? html`
            <button class="btn" @click=${() => { d.clearPassword = false; this.requestUpdate(); }}>撤销清除</button>` : ""}
        </div>
        ${d.clearPassword ? html`<div class="hint">保存后该分享将不再需要密码即可访问。</div>` : ""}
        <label class="f">状态轮询间隔（秒，留空用全局默认）</label>
        <input type="number" min="2" max="10" .value=${d.poll}
          @input=${(e) => { d.poll = e.target.value; }} />
      </div>

      <div class="row save-bar">
        <button class="btn" @click=${() => { this._draft = null; this._view = "list"; }}>取消</button>
        <button class="btn primary" ?disabled=${this._busy} @click=${() => this._saveShare()}>
          ${this._busy ? "保存中…" : "保存并生成链接"}
        </button>
      </div>
    `;
  }

  /* ============================== 可视化设计器 ============================== */
  _openDesign() {
    const d = this._draft;
    if (!d) return;
    if (!d.entities.length) { this._toast("请先选择至少一个实体", "error"); return; }
    if (this._sel < 0 || this._sel >= d.entities.length) this._sel = 0;
    this._view = "design";
  }

  /** 按实体出现顺序把草稿实体分组（与访客页 share.html 的分区逻辑保持一致） */
  _draftGroups() {
    const groups = [];
    const index = new Map();
    (this._draft.entities || []).forEach((e, i) => {
      const title = String(e.section || "").trim();
      let g = index.get(title);
      if (!g) { g = { title, items: [] }; index.set(title, g); groups.push(g); }
      g.items.push({ e, i });
    });
    return groups;
  }

  _pvTheme() {
    const ui = this._draft.ui;
    const dark = ui.theme === "dark";
    const accent = ui.accent || (dark ? "#7b9bff" : "#3f6bf5");
    return {
      dark, accent,
      page: ui.page_bg || (dark ? "#0c1117" : "#f4f6fb"),
      card: ui.card_bg || (dark ? "#151c25" : "#ffffff"),
      text: ui.text_color || (dark ? "#e9edf4" : "#101828"),
      muted: dark ? "#8e9aab" : "#667085",
      line: dark ? "#232d3a" : "#e7ebf2",
      chip: dark ? "#1d2631" : "#f1f4f9",
    };
  }

  _pvIcon(e) {
    const raw = String(e.icon || "").trim();
    const st = this.hass && this.hass.states && this.hass.states[e.entity_id];
    const icon = raw || (st && st.attributes && st.attributes.icon) || "";
    if (icon.startsWith("mdi:")) {
      return html`<ha-icon .icon=${icon} style="--mdc-icon-size:20px;color:var(--pv-accent)"></ha-icon>`;
    }
    return icon || iconOf(e.entity_id);
  }

  _pvAttrs(e) {
    if (e.showAttrs === "none") return [];
    const st = this.hass && this.hass.states && this.hass.states[e.entity_id];
    if (!st || !st.attributes) return [];
    const keys = e.showAttrs === "custom"
      ? (e.attrs || [])
      : Object.keys(st.attributes).filter((k) => !PANEL_HIDDEN_ATTRS.has(k));
    return keys.slice(0, 4).map((k) => {
      let v = st.attributes[k];
      if (v != null && typeof v === "object") v = JSON.stringify(v);
      v = String(v ?? "—");
      if (v.length > 20) v = v.slice(0, 20) + "…";
      return [(e.attrNames || {})[k] || k, v];
    });
  }

  _renderPreview() {
    const d = this._draft;
    const ui = d.ui;
    const t = this._pvTheme();
    const size = ui.card_size || "m";
    const radius = ui.card_radius != null ? Number(ui.card_radius) : 20;
    const pad = size === "s" ? "11px 13px" : size === "l" ? "19px 21px" : "15px 17px";
    const iconBox = size === "s" ? 38 : size === "l" ? 54 : 46;
    const nameSize = size === "s" ? "13.5px" : size === "l" ? "17px" : "15.5px";
    const vars = [
      `--pv-page:${t.page}`, `--pv-card:${t.card}`, `--pv-text:${t.text}`,
      `--pv-muted:${t.muted}`, `--pv-line:${t.line}`, `--pv-chip:${t.chip}`,
      `--pv-accent:${t.accent}`, `--pv-accent-weak:${withAlpha(t.accent, .15)}`,
      `--pv-radius:${radius}px`, `--pv-pad:${pad}`, `--pv-icon:${iconBox}px`,
      `--pv-name:${nameSize}`,
      `--pv-ok:${t.dark ? "#3ddc9a" : "#12946b"}`,
      `--pv-ok-weak:${t.dark ? "rgba(61,220,154,.16)" : "rgba(18,148,107,.13)"}`,
    ].join(";");
    const groups = this._draftGroups();
    const showTitles = groups.length > 1 || !!(groups[0] && groups[0].title);
    // 手机预览用「手机列数」，宽屏预览用「桌面列数」
    const cols = this._pvWide ? (ui.columns_desktop || "auto") : (ui.columns || "auto");
    const cls = [
      "pv", `pv-style-${ui.card_style || "solid"}`, `pv-layout-${ui.layout || "grid"}`,
      this._pvWide ? "wide" : "narrow",
      `pv-cols-${cols}`,
      ui.show_ids === false ? "hide-ids" : "",
    ].filter(Boolean).join(" ");
    return html`
      <div class=${cls} style=${vars}>
        <div class="pv-head">
          <h2 class="pv-h1">${ui.title || d.name || "分享页面"}</h2>
          ${d.description ? html`<p class="pv-desc">${d.description}</p>` : ""}
        </div>
        ${groups.map((g) => html`
          <section class="pv-sec">
            ${showTitles ? html`<div class="pv-sec-head">
              <span>${g.title || "其他"}</span><b>${g.items.length}</b></div>` : ""}
            <div class="pv-grid">${g.items.map(({ e, i }) => this._renderPvCard(e, i))}</div>
          </section>`)}
        <div class="pv-foot">${ui.footer || ""}</div>
      </div>
    `;
  }

  _renderPvCard(e, i) {
    const st = this.hass && this.hass.states && this.hass.states[e.entity_id];
    const domain = domainOf(e.entity_id);
    const stateless = STATELESS_DOMAINS.has(domain);
    const available = !st || st.state !== "unavailable";
    const rawState = st ? st.state : "";
    const stateText = !st ? "—" : (STATE_TEXT[rawState] || esc(rawState));
    const chipCls = !available ? "bad"
      : (["locked", "closed", "docked"].includes(rawState) ? "ok"
        : (["on", "open", "playing", "home", "unlocked"].includes(rawState) ? "on" : ""));
    const span = Number(e.span) || 1;
    const spanCls = span >= 3 ? " spfull" : span === 2 ? " sp2" : "";
    const attrs = stateless ? [] : this._pvAttrs(e);
    const canControl = available && e.mode === "control" && CONTROLLABLE_DOMAINS.has(domain);
    const limitText = e.limitMode === "unlimited" ? ""
      : (e.remaining != null ? `剩 ${e.remaining} 次`
        : (e.limitMode === "once" ? "1 次" : `${e.limit || "?"} 次`));
    return html`
      <article class="pv-card${spanCls}${this._sel === i ? " sel" : ""}" data-idx=${i}
        @click=${() => { this._sel = i; this._dznTab = "card"; }}>
        <div class="pv-card-head">
          <span class="pv-icon">${this._pvIcon(e)}</span>
          <div class="pv-titles">
            <div class="pv-name">${this._dispName(e)}</div>
            <div class="pv-sub">${e.entity_id}</div>
          </div>
          <div class="pv-right">
            ${stateless ? "" : html`<span class="pv-chip ${chipCls}">${stateText}</span>`}
            ${limitText && canControl ? html`<span class="pv-badge">${limitText}</span>` : ""}
          </div>
        </div>
        ${canControl ? this._pvControls(e) : ""}
        ${attrs.length ? html`
          <div class="pv-attrs">${attrs.map(([k, v]) => html`<span class="pv-attr">${k} <b>${v}</b></span>`)}</div>` : ""}
        <span class="pv-grip" title="拖动排序" @pointerdown=${(ev) => this._dragStart(ev, i)}>⠿</span>
      </article>
    `;
  }

  /** 该域在 HA 中是否注册了某个服务 */
  _svc(domain, name) {
    const svc = this.hass && this.hass.services && this.hass.services[domain];
    return !!(svc && svc[name]);
  }

  /** 该实体当前实际可用的服务（用于决定预览里显示哪些按钮） */
  _availableServices(entityId) {
    const st = this.hass && this.hass.states && this.hass.states[entityId];
    if (!st || st.state === "unavailable") return [];
    const svc = this.hass.services && this.hass.services[domainOf(entityId)];
    if (!svc) return [];
    return Object.keys(svc).filter((s) => s !== "reload");
  }

  /** 预览里的控件缩略：按域 + 实际注册的服务生成，当前状态用卡片头部标签表达 */
  _pvControls(e) {
    const eid = e.entity_id;
    const domain = domainOf(eid);
    const st = this.hass && this.hass.states && this.hass.states[eid];
    const state = st ? st.state : "";
    const a = (st && st.attributes) || {};
    const has = (n) => this._svc(domain, n);
    const on = state === "on";
    const mk = (label, cls) => html`<span class="pv-btn ${cls || ""}">${label}</span>`;
    let items = [];
    switch (domain) {
      case "button":
      case "input_button":
        if (has("press")) items = [mk("执行", "act")];
        break;
      case "scene":
        if (has("turn_on")) items = [mk("应用场景", "act")];
        break;
      case "script":
        if (has("turn_on")) items = [mk("运行", "act")];
        break;
      case "automation":
        if (has("trigger")) items = [mk("触发", "act")];
        else if (has("turn_on")) items = [mk(on ? "关闭" : "开启", "act")];
        break;
      case "lock": {
        const locked = state === "locked";
        if (has("lock")) items.push(mk("上锁", locked ? "" : "act"));
        if (has("unlock")) items.push(mk("解锁", locked ? "act" : ""));
        if (has("open") && !locked) items.push(mk("开门"));
        break;
      }
      case "cover": {
        const open = state === "open" || state === "opening";
        const closed = state === "closed" || state === "closing";
        if (has("open_cover")) items.push(mk("打开", closed ? "act" : ""));
        if (has("stop_cover")) items.push(mk("停止"));
        if (has("close_cover")) items.push(mk("关闭", open ? "act" : ""));
        break;
      }
      case "valve": {
        const open = state === "open" || state === "opening";
        const closed = state === "closed" || state === "closing";
        if (has("open_valve")) items.push(mk("打开", closed ? "act" : ""));
        if (has("stop_valve")) items.push(mk("停止"));
        if (has("close_valve")) items.push(mk("关闭", open ? "act" : ""));
        break;
      }
      case "media_player": {
        if (has("media_previous")) items.push(mk("⏮"));
        if (has("media_play_pause")) items.push(mk(state === "playing" ? "⏸" : "▶", "act"));
        if (has("media_next")) items.push(mk("⏭"));
        break;
      }
      case "vacuum":
        if (has("start")) items.push(mk("启动", "act"));
        if (has("pause")) items.push(mk("暂停"));
        if (has("return_to_base")) items.push(mk("回充"));
        break;
      case "climate":
        if (has("set_hvac_mode") && Array.isArray(a.hvac_modes) && a.hvac_modes.length) items.push(mk("模式"));
        if (has("set_temperature") && a.temperature != null) items.push(mk("温度", "act"));
        break;
      case "fan":
        if (has("turn_on")) items.push(mk("开", on ? "act" : ""));
        if (has("turn_off")) items.push(mk("关", on ? "" : "act"));
        if (has("set_percentage") && a.percentage != null) items.push(mk("风速"));
        break;
      case "humidifier":
        if (has("turn_on")) items.push(mk("开", on ? "act" : ""));
        if (has("turn_off")) items.push(mk("关", on ? "" : "act"));
        if (has("set_humidity") && a.humidity != null) items.push(mk("湿度"));
        break;
      case "light": {
        if (has("turn_on")) items.push(mk("开", on ? "act" : ""));
        if (has("turn_off")) items.push(mk("关", on ? "" : "act"));
        const modes = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [];
        const canDim = modes.some((m) => m !== "onoff")
          || a.brightness != null || a.color_temp_kelvin != null;
        if (canDim) items.push(mk("调节"));
        break;
      }
      case "switch":
      case "input_boolean":
      case "siren":
      case "water_heater":
        if (has("turn_on")) items.push(mk("开", on ? "act" : ""));
        if (has("turn_off")) items.push(mk("关", on ? "" : "act"));
        break;
      case "number":
      case "input_number":
        if (has("set_value")) items.push(mk("设置数值", "act"));
        break;
      case "select":
      case "input_select":
        if (has("select_option")) items.push(mk("选择", "act"));
        break;
      case "text":
      case "input_text":
        if (has("set_value")) items.push(mk("修改", "act"));
        break;
      default:
        break;
    }
    if (!items.length) return null;
    return html`<div class="pv-ctl">${items.slice(0, 3)}</div>`;
  }

  _renderDesign() {
    const d = this._draft;
    if (!d) return html``;
    return html`
      ${this._renderFormHeader("页面设计")}
      <p class="sub">左侧是访客页实时预览：点击卡片在右侧编辑，拖动卡片右上角 ⠿ 调整顺序。</p>
      <datalist id="hs-sections">
        ${[...new Set(d.entities.map((x) => x.section).filter(Boolean))].map((s) => html`<option value=${s}></option>`)}
      </datalist>
      <div class="dzn">
        <div class="dzn-preview">
          <div class="pv-bar">
            <span class="lbl">实时预览 · ${this._pvWide ? "宽屏" : "手机"}</span>
            <button class="btn small" @click=${() => { this._pvWide = false; }}>📱</button>
            <button class="btn small" @click=${() => { this._pvWide = true; }}>💻</button>
          </div>
          <div class="pv-frame ${this._pvWide ? "wide" : ""}">${this._renderPreview()}</div>
        </div>
        <div class="dzn-side">
          <div class="side-card">
            <div class="seg" style="margin-bottom:14px">
              <button class=${this._dznTab === "global" ? "on" : ""}
                @click=${() => { this._dznTab = "global"; }}>全局样式</button>
              <button class=${this._dznTab === "card" ? "on" : ""}
                @click=${() => { this._dznTab = "card"; }}>卡片 · ${this._sel >= 0 ? this._sel + 1 : "—"}</button>
            </div>
            ${this._dznTab === "global" ? this._renderDznGlobal() : this._renderDznCard()}
          </div>
        </div>
      </div>
      <div class="row save-bar">
        <button class="btn" @click=${() => { this._draft = null; this._view = "list"; }}>取消</button>
        <button class="btn primary" ?disabled=${this._busy} @click=${() => this._saveShare()}>
          ${this._busy ? "保存中…" : "保存并生成链接"}
        </button>
      </div>
    `;
  }

  _seg(cur, opts, onPick) {
    return html`
      <div class="seg">
        ${opts.map(([v, label]) => html`
          <button class=${String(cur) === String(v) ? "on" : ""} @click=${() => onPick(v)}>${label}</button>`)}
      </div>`;
  }

  _dznColor(ui, key, label, fallback) {
    return html`
      <div class="dzn-color">
        <span class="dzn-color-lbl">${label}</span>
        <input type="color" .value=${ui[key] || fallback}
          @input=${(e) => { ui[key] = e.target.value; this.requestUpdate(); }} />
        <span class="mono">${ui[key] || "默认"}</span>
        ${ui[key] ? html`<button class="btn small ghost"
          @click=${() => { ui[key] = ""; this.requestUpdate(); }}>重置</button>` : ""}
      </div>`;
  }

  _renderDznGlobal() {
    const ui = this._draft.ui;
    const t = this._pvTheme();
    return html`
      <label class="f" style="margin-top:0">主题</label>
      ${this._seg(ui.theme || "light", [["light", "☀️ 浅色"], ["dark", "🌙 深色"]],
        (v) => { ui.theme = v; this.requestUpdate(); })}

      <label class="f">布局</label>
      ${this._seg(ui.layout || "grid",
        [["grid", "分区网格"], ["cards", "单列大卡"], ["compact", "紧凑"]],
        (v) => { ui.layout = v; this.requestUpdate(); })}

      <label class="f">手机列数（≤759px 宽）</label>
      ${this._seg(ui.columns || "auto", [["auto", "自适应"], ["1", "1 列"], ["2", "2 列"]],
        (v) => { ui.columns = v; this.requestUpdate(); })}

      <label class="f">桌面列数（≥760px 宽）</label>
      ${this._seg(ui.columns_desktop || "auto", [["auto", "自适应"], ["2", "2 列"], ["3", "3 列"], ["4", "4 列"]],
        (v) => { ui.columns_desktop = v; this.requestUpdate(); })}
      <div class="hint" style="margin-top:6px">
        手机与桌面可各配一套。卡片宽度（1 列 / 2 列 / 整行）叠加在列数之上，可混排出「两列 + 单张整行」。
      </div>

      <label class="f">卡片尺寸</label>
      ${this._seg(ui.card_size || "m", [["s", "小"], ["m", "中"], ["l", "大"]],
        (v) => { ui.card_size = v; this.requestUpdate(); })}

      <label class="f">卡片风格</label>
      ${this._seg(ui.card_style || "solid",
        [["solid", "实心"], ["outline", "描边"], ["glass", "毛玻璃"]],
        (v) => { ui.card_style = v; this.requestUpdate(); })}

      <label class="f">卡片圆角 · ${ui.card_radius != null ? ui.card_radius : 20}px</label>
      <input type="range" class="dzn-range" min="0" max="32"
        .value=${String(ui.card_radius != null ? ui.card_radius : 20)}
        @input=${(e) => { ui.card_radius = parseInt(e.target.value, 10) || 0; this.requestUpdate(); }} />

      <div class="opt-row" style="margin-top:14px">
        <div class="opt-txt">
          <b>显示实体 ID</b>
          <div class="hint" style="margin-top:2px">卡片副标题显示 button.xxx 之类的实体 ID</div>
        </div>
        <label class="switch">
          <input type="checkbox" .checked=${ui.show_ids !== false}
            @change=${(e) => { ui.show_ids = e.target.checked; this.requestUpdate(); }} />
          <span class="knob"></span>
        </label>
      </div>

      <label class="f">配色</label>
      ${this._dznColor(ui, "page_bg", "页面背景", t.dark ? "#0c1117" : "#f4f6fb")}
      ${this._dznColor(ui, "card_bg", "卡片背景", t.dark ? "#151c25" : "#ffffff")}
      ${this._dznColor(ui, "text_color", "正文文字", t.dark ? "#e9edf4" : "#101828")}
      ${this._dznColor(ui, "accent", "强调色", t.dark ? "#7b9bff" : "#3f6bf5")}

      <label class="f">页面标题（留空用分享名称）</label>
      <input type="text" .value=${ui.title || ""}
        @input=${(e) => { ui.title = e.target.value; this.requestUpdate(); }} />

      <label class="f">底部备注文字</label>
      <input type="text" .value=${ui.footer || ""}
        @input=${(e) => { ui.footer = e.target.value; this.requestUpdate(); }} />

      <div class="hint">分区名在「卡片」面板里填写；同名实体自动归入同一分区，宽度可选 1 列 / 2 列 / 整行。</div>
    `;
  }

  _renderDznCard() {
    const d = this._draft;
    const i = this._sel;
    const e = i >= 0 ? d.entities[i] : null;
    if (!e) {
      return html`
        <div class="hint">点击左侧预览中的任意卡片开始编辑，也可以从下面选择：</div>
        <div class="dzn-pick">
          ${d.entities.map((x, idx) => html`
            <button class="dzn-pick-row ${this._sel === idx ? "on" : ""}"
              @click=${() => { this._sel = idx; }}>
              <span class="ic">${this._pvIcon(x)}</span>
              <span>${this._dispName(x)}</span>
            </button>`)}
        </div>`;
    }
    return html`
      <div class="dzn-card-head">
        <span class="ic">${this._pvIcon(e)}</span>
        <b>${this._dispName(e)}</b>
        <span class="mono">${i + 1}/${d.entities.length}</span>
      </div>
      <div class="mono" style="font-size:11px;color:var(--hs-muted);word-break:break-all">${e.entity_id}</div>

      <label class="f">显示名称</label>
      <input type="text" .value=${this._dispName(e)}
        @input=${(ev) => { e.name = ev.target.value; this.requestUpdate(); }} />

      <label class="f">图标（emoji 或 mdi:xxx，留空用实体默认）</label>
      <input type="text" .value=${e.icon || ""} placeholder="例如 💡 / mdi:lightbulb"
        @input=${(ev) => { e.icon = ev.target.value; this.requestUpdate(); }} />
      <div class="emoji-row">
        ${CARD_EMOJI.map((em) => html`
          <button class="emoji-btn" title="使用 ${em}"
            @click=${() => { e.icon = em; this.requestUpdate(); }}>${em}</button>`)}
      </div>

      ${(() => {
        const services = this._availableServices(e.entity_id);
        if (!services.length) {
          return html`<label class="f">权限</label>
            <div class="hint">该实体在 HA 里没有可调用的服务，访客页只展示状态，不显示任何按钮。</div>`;
        }
        return html`
          <label class="f">权限</label>
          ${this._seg(e.mode || "read", [["read", "只读"], ["control", "可控制"]],
            (v) => { e.mode = v; this.requestUpdate(); })}
          <div class="hint">可用服务：${services.slice(0, 6).join(" / ")}${services.length > 6 ? " …" : ""}</div>
          ${e.mode === "control" ? html`
            <label class="f">操作次数上限</label>
            <div class="row">
              <select .value=${e.limitMode}
                @change=${(ev) => { e.limitMode = ev.target.value; this.requestUpdate(); }}>
                <option value="unlimited">不限次数</option>
                <option value="once">仅 1 次</option>
                <option value="n">限定 N 次</option>
              </select>
              ${e.limitMode === "n" ? html`
                <input type="number" min="1" max="999" style="width:96px" .value=${e.limit}
                  @input=${(ev) => { e.limit = ev.target.value; }} />` : ""}
            </div>` : ""}`;
      })()}

      <label class="f">分区（留空不分组）</label>
      <input type="text" list="hs-sections" .value=${e.section || ""} placeholder="例如 客厅"
        @input=${(ev) => { e.section = ev.target.value; this.requestUpdate(); }} />

      <label class="f">卡片宽度</label>
      ${this._seg(String(e.span || 1), [["1", "1 列"], ["2", "2 列"], ["3", "整行"]],
        (v) => { e.span = parseInt(v, 10) || 1; this.requestUpdate(); })}
      <div class="hint">「整行」跨满当前所有列；列为 2 时选「2 列」也是整行。</div>

      <label class="f">展示属性</label>
      <select .value=${e.showAttrs}
        @change=${(ev) => {
          e.showAttrs = ev.target.value;
          if (e.showAttrs === "custom" && !(e.attrs || []).length) {
            e.attrs = this._entityAttrKeys(e.entity_id);
          }
          this.requestUpdate();
        }}>
        <option value="all">展示全部</option>
        <option value="custom">自定义选择</option>
        <option value="none">不展示</option>
      </select>
      ${e.showAttrs === "custom" ? html`
        <div class="attr-cfg-box" style="margin-top:8px">
          ${this._entityAttrKeys(e.entity_id).map((k) => html`
            <label class="attr-cfg-row">
              <input type="checkbox" class="cb" .checked=${(e.attrs || []).includes(k)}
                @change=${(ev) => {
                  if (ev.target.checked) { (e.attrs = e.attrs || []).push(k); }
                  else { e.attrs = (e.attrs || []).filter((x) => x !== k); }
                  this.requestUpdate();
                }} />
              <span class="mono" title=${k}>${k}</span>
              <input type="text" placeholder="显示名称（可选）" .value=${(e.attrNames || {})[k] || ""}
                @input=${(ev) => {
                  e.attrNames = e.attrNames || {};
                  if (ev.target.value) { e.attrNames[k] = ev.target.value; }
                  else { delete e.attrNames[k]; }
                }} />
            </label>`)}
          ${!this._entityAttrKeys(e.entity_id).length
            ? html`<div class="hint">该实体当前没有可配置的属性</div>` : ""}
        </div>` : ""}

      <div class="row" style="margin-top:16px">
        <button class="btn small" ?disabled=${i <= 0} @click=${() => this._moveEntity(i, -1)}>↑ 上移</button>
        <button class="btn small" ?disabled=${i >= d.entities.length - 1}
          @click=${() => this._moveEntity(i, 1)}>↓ 下移</button>
        <button class="btn small danger" @click=${() => this._removeEntity(i)}>移除</button>
      </div>
      <div class="row" style="margin-top:10px">
        <button class="btn small ghost" style="width:100%"
          @click=${() => { this._view = "edit"; }}>＋ 添加 / 删除实体（返回表单）</button>
      </div>
    `;
  }

  _moveEntity(i, dir) {
    const arr = this._draft.entities;
    const j = i + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
    this._sel = j;
    this.requestUpdate();
  }

  _removeEntity(i) {
    const d = this._draft;
    d.entities.splice(i, 1);
    if (!d.entities.length) {
      this._sel = -1;
      this._view = "edit";
      this._toast("已移除，请至少保留一个实体", "error");
    } else if (this._sel >= d.entities.length) {
      this._sel = d.entities.length - 1;
    }
    this.requestUpdate();
  }

  /* ---------- 全局设置 ---------- */
  _renderSettings() {
    const d = this._settingsDraft;
    if (!d) return html`<div class="card"><div class="empty">加载中…</div></div>`;
    return html`
      <h1>全局设置</h1>
      <div class="card">
        <label class="f">外网基础地址（生成分享链接时拼接，如 https://ha.example.com）</label>
        <div class="row">
          <input type="text" class="row-input" placeholder="https://你的HA外网域名" .value=${d.base_url || ""}
            @input=${(e) => { d.base_url = e.target.value; }} />
          <button class="btn" ?disabled=${this._busy} @click=${() => this._checkUrl()}>自检</button>
        </div>
        ${this._effBase && !d.base_url ? html`<div class="hint">当前回退使用 HA 外部地址：${this._effBase}</div>` : ""}
        <div class="grid2">
          <div>
            <label class="f">默认状态轮询间隔（2-10 秒）</label>
            <input type="number" min="2" max="10" .value=${d.poll_interval}
              @input=${(e) => { d.poll_interval = parseInt(e.target.value, 10) || 5; }} />
          </div>
          <div>
            <label class="f">日志保留天数</label>
            <input type="number" min="1" max="3650" .value=${d.log_retention_days}
              @input=${(e) => { d.log_retention_days = parseInt(e.target.value, 10) || 90; }} />
          </div>
        </div>
        <div class="grid2">
          <div>
            <label class="f">密码错误最大重试次数</label>
            <input type="number" min="1" max="100" .value=${d.max_password_retries}
              @input=${(e) => { d.max_password_retries = parseInt(e.target.value, 10) || 5; }} />
          </div>
          <div>
            <label class="f">达到上限后锁定时长（分钟）</label>
            <input type="number" min="1" max="1440" .value=${d.lockout_minutes}
              @input=${(e) => { d.lockout_minutes = parseInt(e.target.value, 10) || 10; }} />
          </div>
        </div>
        <label class="f">操作通知（可多选；访客每次控制成功后推送到所选设备）</label>
        ${(() => {
          const chosen = String(d.notify_service || "").split(",").map((s) => s.trim()).filter(Boolean);
          const opts = this._notifyOptions();
          return html`
            <div class="notify-list">
              ${opts.length ? opts.map((n) => html`
                <label class="attr-cfg-row">
                  <input type="checkbox" class="cb" .checked=${chosen.includes(n)}
                    @change=${(e) => {
                      const set = new Set(String(d.notify_service || "").split(",")
                        .map((s) => s.trim()).filter(Boolean));
                      if (e.target.checked) set.add(n); else set.delete(n);
                      d.notify_service = [...set].join(",");
                      this.requestUpdate();
                    }} />
                  <span class="mono">${n}</span>
                </label>`) : html`<div class="hint">没有检测到 notify 服务，请先在 HA 中配置「移动应用」集成。</div>`}
            </div>
            <input type="text" placeholder="也可手动填写，多个用英文逗号分隔"
              .value=${d.notify_service || ""}
              @input=${(e) => { d.notify_service = e.target.value; }} />
            <div class="hint">手机推送依赖 HA 的「移动应用」集成；勾选多个时每台设备都会收到。</div>`;
        })()}
        <div class="row" style="justify-content:flex-end;margin-top:14px">
          <button class="btn primary" ?disabled=${this._busy} @click=${() => this._saveSettings()}>
            ${this._busy ? "保存中…" : "保存设置"}
          </button>
        </div>
      </div>
    `;
  }

  /* ---------- 审计日志 ---------- */
  _renderLogs() {
    const f = this._logFilter;
    return html`
      <h1>审计日志</h1>
      <div class="card">
        <div class="row">
          <select style="width:auto" .value=${f.share_id}
            @change=${(e) => { f.share_id = e.target.value; this.requestUpdate(); }}>
            <option value="">全部分享</option>
            ${this._shares.map((s) => html`<option value=${s.id}>${s.name}</option>`)}
          </select>
          <input type="date" .value=${f.start} @input=${(e) => { f.start = e.target.value; }} />
          <span style="color:var(--hs-muted)">至</span>
          <input type="date" .value=${f.end} @input=${(e) => { f.end = e.target.value; }} />
          <button class="btn primary" ?disabled=${this._busy} @click=${() => this._queryLogs()}>查询</button>
          <button class="btn" @click=${() => this._exportCsv()}>导出 CSV</button>
        </div>
        <div class="hint">共 ${this._logTotal} 条记录${this._logTotal > 500 ? "（仅显示最近 500 条）" : ""}</div>
      </div>
      <div class="card">
        ${this._logs.length === 0 ? html`<div class="empty">暂无日志，点击「查询」加载</div>` : html`
          <div class="etab-wrap">
            <table class="ltab">
              <thead><tr>
                <th>时间</th><th>IP</th><th>分享</th><th>事件</th><th>实体</th><th>动作</th><th>剩余</th><th>详情</th>
              </tr></thead>
              <tbody>
                ${this._logs.map((l) => html`
                  <tr>
                    <td class="mono">${fmtTime(l.t)}</td>
                    <td class="mono">${l.ip || "—"}</td>
                    <td>${l.share_name || "—"}</td>
                    <td class=${l.event === "call_ok" || l.event === "password_ok" ? "ev-ok"
                      : (l.event === "blocked" || l.event === "call_fail" || l.event === "password_fail" ? "ev-err" : "ev-mut")}>
                      ${EVENT_TEXT[l.event] || l.event}</td>
                    <td class="mono">${l.entity_id || "—"}</td>
                    <td class="mono">${l.action || "—"}</td>
                    <td>${l.remaining_before != null ? l.remaining_before : "—"}</td>
                    <td>${l.detail || "—"}</td>
                  </tr>`)}
              </tbody>
            </table>
          </div>`}
      </div>
    `;
  }

  /* ---------- 弹层 ---------- */
  _renderQrDialog() {
    const q = this._qrData;
    return html`
      <div class="mask" @click=${() => { this._qrData = null; }}>
        <div class="dlg" @click=${(e) => e.stopPropagation()}>
          <h3>${q.name || "分享链接"}</h3>
          ${q.png ? html`<img class="qr-img" alt="二维码" src=${q.png} />`
            : html`<p>${q.error ? "二维码生成失败：" + esc(q.error) : "二维码生成失败"}</p>`}
          ${q.url ? html`
            <p class="mono" style="word-break:break-all">${q.url}</p>
            <div class="row">
              <button class="btn grow" @click=${() => this._copy(q.url)}>复制链接</button>
              ${q.png ? html`
                <a class="btn grow" style="text-decoration:none;text-align:center" download="ha_share_qr.png" href=${q.png}>下载二维码</a>` : ""}
              <button class="btn grow" @click=${() => window.open(q.url, "_blank")}>预览</button>
            </div>` : html`<p>未配置外网基础地址，请到「全局设置」填写后重试。</p>`}
          <div class="row"><button class="btn grow" @click=${() => { this._qrData = null; }}>关闭</button></div>
        </div>
      </div>
    `;
  }

  _renderConfirm() {
    const c = this._confirm;
    return html`
      <div class="mask" @click=${() => { this._confirm = null; }}>
        <div class="dlg" @click=${(e) => e.stopPropagation()}>
          <h3>${c.title}</h3>
          <p>${c.text}</p>
          <div class="row">
            <button class="btn grow" @click=${() => { this._confirm = null; }}>取消</button>
            <button class="btn grow danger" @click=${() => { const cb = c.onOk; this._confirm = null; cb && cb(); }}>${c.okLabel || "确认"}</button>
          </div>
        </div>
      </div>
    `;
  }

  _renderToast() {
    const t = this._toastMsg;
    return html`<div class="toast show ${t.type}">${t.text}</div>`;
  }
}

customElements.define("ha-share-panel", HaSharePanel);
