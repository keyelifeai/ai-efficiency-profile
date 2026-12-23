(function () {
  "use strict";

  var TOOLS = [
    { id: "qa", label: "对话问答", p: [10, 12, 8, 8, 10] },
    { id: "writing", label: "写作润色", p: [12, 14, 7, 9, 13] },
    { id: "image", label: "AI 绘画", p: [13, 10, 9, 8, 11] },
    { id: "video", label: "视频生成", p: [12, 10, 10, 9, 11] },
    { id: "code", label: "代码辅助", p: [14, 16, 9, 15, 14] },
    { id: "slides", label: "PPT 排版", p: [10, 10, 5, 9, 11] },
    { id: "audio", label: "语音转写", p: [9, 9, 5, 11, 10] },
    { id: "research", label: "资料检索", p: [11, 12, 6, 10, 12] },
    { id: "translate", label: "翻译学习", p: [9, 10, 4, 8, 10] },
    { id: "data", label: "表格分析", p: [11, 13, 6, 12, 13] },
    { id: "kb", label: "知识库管理", p: [12, 14, 7, 14, 14] },
    { id: "local", label: "本地自动化", p: [15, 16, 8, 20, 16] }
  ];

  var SPENDS = [
    { id: "free", label: "零预算入门", bonus: [6, 6, -12, 6, 10] },
    { id: "entry", label: "轻量尝鲜", bonus: [8, 8, 4, 8, 8] },
    { id: "heavy", label: "重度提效", bonus: [12, 14, 16, 14, 12] },
    { id: "pro", label: "全能配置", bonus: [14, 15, 24, 16, 12] }
  ];

  var SCENES = [
    { id: "code", label: "写代码", bonus: [8, 14, 4, 12, 10] },
    { id: "content", label: "做内容", bonus: [12, 8, 4, 10, 12] },
    { id: "work", label: "职场提效", bonus: [8, 10, 4, 12, 10] },
    { id: "study", label: "学习研究", bonus: [10, 11, 4, 10, 14] },
    { id: "team", label: "团队协作", bonus: [6, 12, 8, 14, 12] }
  ];

  var MOMENTS = [
    { id: "quota", label: "高峰期额度告急，切换备用方案", buff: "额度警觉 +18：养成多方案备份习惯" },
    { id: "spaghetti", label: "反复改需求，越改结构越复杂", buff: "存档反射 +16：改动前先保留版本" },
    { id: "dust", label: "收藏了一堆新工具，常用的就三个", buff: "精简定力 +15：先看真实产出再选工具" },
    { id: "prompt", label: "写了一大段指令，结果还是套话", buff: "去水雷达 +17：擅长把大白话讲透" }
  ];

  var AXES = ["提示力", "驾驭力", "投入度", "自动化", "产出值"];

  var ARCHETYPES = [
    { name: "全能配置派", desc: "常用环节都配齐工具，切换顺畅不卡壳" },
    { name: "多线调度官", desc: "把重复工作拆成流程，后台也能稳步交活" },
    { name: "极简效率家", desc: "不追花哨界面，三两件主力工具解决大半需求" },
    { name: "AI 协作者", desc: "懂边界、会核验，把控节奏不被套话带偏" },
    { name: "独立行动派", desc: "想到原型当天开工，一个人能跑通完整链路" },
    { name: "零成本巧匠", desc: "精打细算搭出顺手流程，投入低产出稳" },
    { name: "提示词调校师", desc: "擅长拆解需求细节，一句话也能问出好结果" },
    { name: "内容永动机", desc: "选题整理、润色与排版一把抓，产出稳定持续" },
    { name: "清醒派掌舵人", desc: "不追喧闹概念，只看实际省了多少小时" },
    { name: "工具探索家", desc: "收藏夹常年满载，但核心主力只留顺手的那几个" }
  ];

  var GOOD_BUFFS = [
    "产出加速器 +22：想到点子当天就能跑出初版",
    "防出错直觉 +19：交付前必看实际运行结果",
    "去味滤镜 +21：三秒删掉假大空套话",
    "复利体质 +24：跑通一次流程，后面几十次省力",
    "算账清醒 +20：分得清工具投入与时间价值",
    "信息降噪 +18：新功能发布不慌，先拿旧活实测",
    "模块化思维 +23：习惯把步骤拆清再交给工具",
    "后台托管术 +25：让长任务在后台安静收尾"
  ];

  var BAD_BUFFS = [
    "折腾瘾 -12：一看到新工具就想搬家",
    "深夜调试症 -14：本来改一行，抬头已经两点",
    "书签松鼠病 -10：收藏夹躺着八十份未读指南",
    "过度精修 -11：在边角排版上多花了三小时",
    "额度焦虑 -13：每次开长会话前先瞄一眼进度条",
    "命名困难 -9：文件夹里全是“终版-再改-定稿”"
  ];

  var ADVICES = [
    "先精简旧清单再装新工具，别在空转时研究概念。",
    "试着每周交付一个能用起来的小成品，少只藏不动。",
    "把重复提问收进个人模板库，省去每次从零铺垫。",
    "给自动化流程加一道人工确认闸门，稳妥比全托管重要。",
    "把算力当水电按需切换，别把核心流程锁进单一入口。",
    "多记录真实踩坑和复盘笔记，比只看演示效果更有用。"
  ];

  var state = {
    tools: ["qa", "writing", "code"],
    spend: "entry",
    scene: "content",
    moment: "quota",
    reroll: 0,
    lastResult: null,
    lastPosterDataUrl: ""
  };

  function detectFlexGap() {
    var flex = document.createElement("div");
    flex.style.position = "absolute";
    flex.style.visibility = "hidden";
    flex.style.display = "flex";
    flex.style.flexDirection = "column";
    flex.style.rowGap = "1px";
    flex.appendChild(document.createElement("div"));
    flex.appendChild(document.createElement("div"));
    document.body.appendChild(flex);
    var supported = flex.scrollHeight === 1;
    flex.parentNode.removeChild(flex);
    if (supported) {
      document.documentElement.classList.add("supports-flex-gap");
    }
  }

  function hashStr(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRand(seed) {
    var x = seed || 123456789;
    return function () {
      x ^= x << 13;
      x ^= x >>> 17;
      x ^= x << 5;
      return ((x >>> 0) % 10000) / 10000;
    };
  }

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function byId(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function contains(arr, val) {
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] === val) return true;
    }
    return false;
  }

  function showActionStatus(msg, type) {
    var el = document.getElementById("action-status");
    if (!el) return;
    el.textContent = msg;
    el.className = "action-status" + (type ? " " + type : "");
  }

  function clearActionStatus() {
    var el = document.getElementById("action-status");
    if (!el) return;
    el.textContent = "";
    el.className = "action-status hidden";
  }

  function getMiniTool() {
    if (window.xhs && window.xhs.miniTool) {
      return window.xhs.miniTool;
    }
    return null;
  }

  function prepareTempFile(dataUrl) {
    var miniTool = getMiniTool();
    if (miniTool && typeof miniTool.writeTempFile === "function") {
      return miniTool.writeTempFile({ data: dataUrl }).then(
        function (res) {
          if (res && res.filePath) {
            return res.filePath;
          }
          return dataUrl;
        },
        function () {
          return dataUrl;
        }
      );
    }
    return Promise.resolve(dataUrl);
  }

  function renderForm() {
    var tg = document.getElementById("tools-grid");
    tg.innerHTML = "";
    for (var i = 0; i < TOOLS.length; i++) {
      (function (t) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (contains(state.tools, t.id) ? " active" : "");
        b.textContent = t.label;
        b.addEventListener("click", function () {
          var idx = state.tools.indexOf(t.id);
          if (idx >= 0) {
            if (state.tools.length > 1) state.tools.splice(idx, 1);
          } else {
            state.tools.push(t.id);
          }
          renderForm();
        });
        tg.appendChild(b);
      })(TOOLS[i]);
    }
    document.getElementById("tool-count").textContent = "已选 " + state.tools.length + " 项";

    renderSingle("spend-grid", SPENDS, "spend");
    renderSingle("scene-grid", SCENES, "scene");
    renderSingle("moment-grid", MOMENTS, "moment");
  }

  function renderSingle(containerId, items, key) {
    var el = document.getElementById(containerId);
    el.innerHTML = "";
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "opt" + (state[key] === item.id ? " active" : "");
        b.textContent = item.label;
        b.addEventListener("click", function () {
          state[key] = item.id;
          renderForm();
        });
        el.appendChild(b);
      })(items[i]);
    }
  }

  function computeResult() {
    var nickInput = document.getElementById("nickname").value.trim();
    var nick = nickInput || "效率探索者";
    var seed = hashStr(nick + "|" + state.tools.join(",") + "|" + state.spend + "|" + state.scene + "|" + state.moment + "|" + state.reroll);
    var rnd = seededRand(seed);

    var stats = [40, 42, 30, 34, 42];
    for (var i = 0; i < state.tools.length; i++) {
      var t = byId(TOOLS, state.tools[i]);
      for (var k = 0; k < 5; k++) {
        stats[k] += t.p[k] * 0.55;
      }
    }

    var sp = byId(SPENDS, state.spend);
    var sc = byId(SCENES, state.scene);
    var mm = byId(MOMENTS, state.moment);
    for (var j = 0; j < 5; j++) {
      stats[j] += sp.bonus[j] + sc.bonus[j] + (rnd() * 12 - 5);
      stats[j] = clamp(stats[j], 28, 98);
    }

    var avg = (stats[0] + stats[1] + stats[2] + stats[3] + stats[4]) / 5;
    var score = clamp(3200 + avg * 68 + rnd() * 260, 3200, 9960);
    var beat = clamp((score - 2800) / 73, 18, 98);

    var archIdx = 0;
    if (state.spend === "pro" && stats[2] >= 75) archIdx = 0;
    else if (contains(state.tools, "local") && stats[3] >= 72) archIdx = 1;
    else if (state.scene === "code" && stats[1] >= 70) archIdx = 2;
    else if (state.spend === "free") archIdx = 5;
    else if (state.tools.length >= 8) archIdx = 9;
    else if (state.scene === "content") archIdx = 7;
    else if (state.scene === "team") archIdx = 8;
    else archIdx = Math.floor(rnd() * ARCHETYPES.length);

    var archetype = ARCHETYPES[archIdx];
    var good1 = GOOD_BUFFS[Math.floor(rnd() * GOOD_BUFFS.length)];
    var bad1 = BAD_BUFFS[Math.floor(rnd() * BAD_BUFFS.length)];
    var advice = ADVICES[Math.floor(rnd() * ADVICES.length)];

    return {
      nick: nick,
      stats: stats,
      score: score,
      beat: beat,
      archetype: archetype,
      buffs: [
        { text: good1, debuff: false },
        { text: mm.buff, debuff: false },
        { text: bad1, debuff: true }
      ],
      advice: advice,
      toolCount: state.tools.length
    };
  }

  function renderRadarSvg(stats) {
    var svg = document.getElementById("radar-svg");
    var cx = 160;
    var cy = 142;
    var R = 92;
    var parts = [];

    for (var ring = 1; ring <= 4; ring++) {
      var rr = (R * ring) / 4;
      var pts = [];
      for (var i = 0; i < 5; i++) {
        var ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        pts.push((cx + Math.cos(ang) * rr).toFixed(1) + "," + (cy + Math.sin(ang) * rr).toFixed(1));
      }
      parts.push('<polygon points="' + pts.join(" ") + '" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1" />');
    }

    for (var j = 0; j < 5; j++) {
      var a = -Math.PI / 2 + (j * 2 * Math.PI) / 5;
      var ex = cx + Math.cos(a) * R;
      var ey = cy + Math.sin(a) * R;
      parts.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="rgba(148,163,184,0.2)" stroke-width="1" />');
      var lx = cx + Math.cos(a) * (R + 28);
      var ly = cy + Math.sin(a) * (R + 24);
      parts.push('<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" fill="#cbd5e1" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="middle">' + AXES[j] + "</text>");
    }

    var dataPts = [];
    for (var d = 0; d < 5; d++) {
      var da = -Math.PI / 2 + (d * 2 * Math.PI) / 5;
      var dr = (R * stats[d]) / 100;
      dataPts.push((cx + Math.cos(da) * dr).toFixed(1) + "," + (cy + Math.sin(da) * dr).toFixed(1));
    }
    parts.push('<polygon points="' + dataPts.join(" ") + '" fill="rgba(245,196,81,0.28)" stroke="#f5c451" stroke-width="2.4" />');

    for (var p = 0; p < 5; p++) {
      var pa = -Math.PI / 2 + (p * 2 * Math.PI) / 5;
      var pr = (R * stats[p]) / 100;
      var px = cx + Math.cos(pa) * pr;
      var py = cy + Math.sin(pa) * pr;
      parts.push('<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4" fill="#38bdf8" stroke="#0b0f1a" stroke-width="1.5" />');
    }

    svg.innerHTML = parts.join("");
  }

  function renderResult(res) {
    state.lastResult = res;
    state.lastPosterDataUrl = "";
    clearActionStatus();
    document.getElementById("res-nick").textContent = res.nick + " · 常用 " + res.toolCount + " 项能力";
    document.getElementById("res-archetype").textContent = res.archetype.name;
    document.getElementById("res-score").textContent = formatNumber(res.score);
    document.getElementById("res-beat").textContent = "超过同期 " + res.beat + "% 的效率用户 · " + res.archetype.desc;
    document.getElementById("res-advice").textContent = res.advice;

    renderRadarSvg(res.stats);

    var bars = document.getElementById("stat-bars");
    bars.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      var row = document.createElement("div");
      row.className = "bar-row";
      row.innerHTML =
        '<span class="bar-label">' + AXES[i] + "</span>" +
        '<div class="bar-track"><div class="bar-fill" style="width:' + res.stats[i] + '%"></div></div>' +
        '<span class="bar-val">' + res.stats[i] + "</span>";
      bars.appendChild(row);
    }

    var bl = document.getElementById("buff-list");
    bl.innerHTML = "";
    for (var j = 0; j < res.buffs.length; j++) {
      var item = document.createElement("div");
      item.className = "buff-item" + (res.buffs[j].debuff ? " debuff" : "");
      item.textContent = res.buffs[j].text;
      bl.appendChild(item);
    }

    document.getElementById("form-panel").classList.add("hidden");
    document.getElementById("result-panel").classList.remove("hidden");
    document.getElementById("poster-area").classList.add("hidden");
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var lines = [];
    var current = "";
    for (var i = 0; i < text.length; i++) {
      var next = current + text.charAt(i);
      if (ctx.measureText(next).width > maxWidth && current.length > 0) {
        lines.push(current);
        current = text.charAt(i);
      } else {
        current = next;
      }
    }
    if (current.length > 0) {
      lines.push(current);
    }
    return lines;
  }

  function drawPoster(res) {
    var canvas = document.getElementById("poster-canvas");
    var ctx = canvas.getContext("2d");
    var W = 1080;
    var H = 1440;

    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0b1120");
    bg.addColorStop(0.55, "#111a2e");
    bg.addColorStop(1, "#080c16");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(56,189,248,0.06)";
    ctx.lineWidth = 1;
    for (var gx = 0; gx < W; gx += 72) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (var gy = 0; gy < H; gy += 72) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }

    roundRect(ctx, 48, 48, W - 96, H - 96, 36);
    ctx.strokeStyle = "rgba(245,196,81,0.45)";
    ctx.lineWidth = 3;
    ctx.stroke();

    roundRect(ctx, 88, 92, 356, 50, 25);
    ctx.fillStyle = "rgba(245,196,81,0.14)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245,196,81,0.6)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#f5c451";
    ctx.font = "bold 24px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("2026 年度 AI 效率档案", 118, 126);

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 30px -apple-system, PingFang SC, sans-serif";
    ctx.fillText(res.nick + " · 常用 " + res.toolCount + " 项能力", 92, 206);

    ctx.fillStyle = "#f5c451";
    ctx.font = "bold 76px -apple-system, PingFang SC, sans-serif";
    ctx.fillText(res.archetype.name, 88, 294);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "29px -apple-system, PingFang SC, sans-serif";
    var descLines = wrapLines(ctx, res.archetype.desc, 620);
    ctx.fillText(descLines[0] || "", 92, 346);

    roundRect(ctx, 736, 174, 252, 134, 24);
    ctx.fillStyle = "rgba(245,196,81,0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245,196,81,0.5)";
    ctx.stroke();
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "24px -apple-system, PingFang SC, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("综合效率分", 862, 218);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 58px -apple-system, PingFang SC, sans-serif";
    ctx.fillText(formatNumber(res.score), 862, 282);

    ctx.textAlign = "left";
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 30px -apple-system, PingFang SC, sans-serif";
    ctx.fillText("超过同期 " + res.beat + "% 的效率用户", 92, 398);

    var cx = 540;
    var cy = 668;
    var R = 212;
    for (var ring = 1; ring <= 4; ring++) {
      var rr = (R * ring) / 4;
      ctx.beginPath();
      for (var i = 0; i < 5; i++) {
        var ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        var rx = cx + Math.cos(ang) * rr;
        var ry = cy + Math.sin(ang) * rr;
        if (i === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.strokeStyle = "rgba(148,163,184,0.28)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    for (var j = 0; j < 5; j++) {
      var a = -Math.PI / 2 + (j * 2 * Math.PI) / 5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      ctx.strokeStyle = "rgba(148,163,184,0.24)";
      ctx.stroke();
      ctx.fillStyle = "#f1f5f9";
      ctx.font = "bold 30px -apple-system, PingFang SC, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(AXES[j] + " " + res.stats[j], cx + Math.cos(a) * (R + 60), cy + Math.sin(a) * (R + 50));
    }
    ctx.beginPath();
    for (var d = 0; d < 5; d++) {
      var da = -Math.PI / 2 + (d * 2 * Math.PI) / 5;
      var dr = (R * res.stats[d]) / 100;
      var dx = cx + Math.cos(da) * dr;
      var dy = cy + Math.sin(da) * dr;
      if (d === 0) ctx.moveTo(dx, dy);
      else ctx.lineTo(dx, dy);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(245,196,81,0.30)";
    ctx.fill();
    ctx.strokeStyle = "#f5c451";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#f5c451";
    ctx.font = "bold 32px -apple-system, PingFang SC, sans-serif";
    ctx.fillText("2026 年度特点标签", 92, 976);

    for (var b = 0; b < res.buffs.length; b++) {
      var by = 1002 + b * 74;
      roundRect(ctx, 90, by, 900, 60, 14);
      ctx.fillStyle = "rgba(15,23,42,0.92)";
      ctx.fill();
      ctx.fillStyle = res.buffs[b].debuff ? "#fb7185" : "#34d399";
      ctx.fillRect(90, by + 10, 8, 40);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "28px -apple-system, PingFang SC, sans-serif";
      ctx.fillText(res.buffs[b].text, 118, by + 40);
    }

    roundRect(ctx, 90, 1234, 900, 102, 18);
    ctx.fillStyle = "rgba(245,196,81,0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(245,196,81,0.45)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#fef3c7";
    ctx.font = "bold 26px -apple-system, PingFang SC, sans-serif";
    var adviceLines = wrapLines(ctx, "2027 行动建议：" + res.advice, 840);
    if (adviceLines.length <= 1) {
      ctx.fillText(adviceLines[0] || "", 120, 1295);
    } else {
      ctx.fillText(adviceLines[0], 120, 1276);
      ctx.fillText(adviceLines[1], 120, 1314);
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "24px -apple-system, PingFang SC, sans-serif";
    ctx.fillText("2026 年度 AI 效率档案 · 本地离线生成", W / 2, 1378);

    return canvas.toDataURL("image/png");
  }

  document.getElementById("generate-btn").addEventListener("click", function () {
    state.reroll = 0;
    renderResult(computeResult());
  });

  document.getElementById("reroll-btn").addEventListener("click", function () {
    state.reroll += 1;
    renderResult(computeResult());
  });

  document.getElementById("edit-btn").addEventListener("click", function () {
    clearActionStatus();
    document.getElementById("result-panel").classList.add("hidden");
    document.getElementById("form-panel").classList.remove("hidden");
  });

  document.getElementById("poster-btn").addEventListener("click", function () {
    if (!state.lastResult) return;
    clearActionStatus();
    var dataUrl = drawPoster(state.lastResult);
    state.lastPosterDataUrl = dataUrl;
    document.getElementById("poster-img").src = dataUrl;
    document.getElementById("poster-area").classList.remove("hidden");
    document.getElementById("poster-area").scrollIntoView({ behavior: "smooth" });
  });

  function fallbackCopyText(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  function triggerDownload(href, filename, revokeAfter) {
    var a = document.createElement("a");
    a.href = href;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (revokeAfter) {
      setTimeout(function () {
        URL.revokeObjectURL(href);
      }, 1500);
    }
  }

  document.getElementById("save-album-btn").addEventListener("click", function () {
    if (!state.lastPosterDataUrl || !state.lastResult) {
      showActionStatus("请先生成 3:4 存档海报。", "warn");
      return;
    }
    var safeNick = String(state.lastResult.nick || "用户").replace(/[\\/:*?"<>|\s]+/g, "-").slice(0, 14) || "用户";
    var filename = "2026-AI效率档案-" + safeNick + "-" + state.lastResult.score + ".png";
    var canvas = document.getElementById("poster-canvas");
    if (canvas && typeof canvas.toBlob === "function") {
      canvas.toBlob(function (blob) {
        if (blob) {
          var url = URL.createObjectURL(blob);
          triggerDownload(url, filename, true);
        } else {
          triggerDownload(state.lastPosterDataUrl, filename, false);
        }
        showActionStatus("已开始下载 1080×1440 高清 PNG 海报（手机端也可长按上方图片保存）。", "ok");
      }, "image/png");
    } else {
      triggerDownload(state.lastPosterDataUrl, filename, false);
      showActionStatus("已开始下载 1080×1440 高清 PNG 海报（手机端也可长按上方图片保存）。", "ok");
    }
  });

  document.getElementById("post-note-btn").addEventListener("click", function () {
    if (!state.lastResult) {
      showActionStatus("请先生成年度档案。", "warn");
      return;
    }
    var topBuff = state.lastResult.buffs && state.lastResult.buffs[2] ? state.lastResult.buffs[2].text : "";
    var shareText = "刚测完我的 2026 AI 年度效率档案：称号「" + state.lastResult.archetype.name + "」，综合效率分 " + formatNumber(state.lastResult.score) + "（超过同期 " + state.lastResult.beat + "% 用户），年度特点「" + topBuff + "」——纯本地离线 3 秒生成，免费免登录试玩：https://keyelifeai.github.io/ai-efficiency-profile/";
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(shareText).then(
        function () {
          showActionStatus("已复制晒分文案，可直接粘贴回帖晒图！", "ok");
        },
        function () {
          if (fallbackCopyText(shareText)) {
            showActionStatus("已复制晒分文案，可直接粘贴回帖晒图！", "ok");
          } else {
            showActionStatus("当前环境无法自动复制，请长按海报并手动分享。", "warn");
          }
        }
      );
    } else if (fallbackCopyText(shareText)) {
      showActionStatus("已复制晒分文案，可直接粘贴回帖晒图！", "ok");
    } else {
      showActionStatus("当前环境无法自动复制，请长按海报并手动分享。", "warn");
    }
  });

  detectFlexGap();
  renderForm();
})();
