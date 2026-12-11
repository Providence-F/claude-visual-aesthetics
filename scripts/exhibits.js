/* ==========================================================================
   《Claude 影像美学研究》 / Visual Aesthetics of Claude
   Bilingual (ZH + EN) Native HTML & Institutional Vector SVG Exhibits
   ========================================================================== */

(function () {
  "use strict";

  function lumaPolyline(values, w, h) {
    if (!values || !values.length) return "";
    return values
      .map((v, i) => {
        const x = (i / Math.max(1, values.length - 1)) * w;
        const y = h - (Math.max(0, Math.min(100, v)) / 100) * (h - 8) - 4;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }

  function svgBarRow(label, val, maxVal, valueText, isFocus, y, barX = 135, barMaxW = 470) {
    const w = Math.max(4, (val / maxVal) * barMaxW);
    const fill = isFocus ? "var(--accent)" : "var(--chart-bar-muted)";
    const textFill = isFocus ? "var(--accent-cta)" : "var(--ink-2)";
    const weight = isFocus ? "600" : "400";
    return `
      <text x="0" y="${y + 15}" fill="var(--ink)" font-size="13" font-weight="${isFocus ? 600 : 500}">${label}</text>
      <rect x="${barX}" y="${y}" width="${w.toFixed(1)}" height="20" rx="2" fill="${fill}" />
      <text x="${(barX + w + 10).toFixed(1)}" y="${y + 15}" fill="${textFill}" font-size="12.5" font-weight="${weight}" class="svg-mono">${valueText}</text>
    `;
  }

  const BUILDERS = {
    /* ==================== VOL 01 · 几何与空间动力学 ==================== */
    vol01_stacks: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Programmatic Pixel Stacks of the Three Spatial Skeletons" : "三副高频快切空间骨架的程序化像素叠影"}</h4>
          <p class="exhibit-sub">${en ? "Stacking consecutive rapid-cut frames along time reveals the stationary structural anchor hidden beneath rapid material jumps — pure pixel math, zero overlaid text." : "直接对原片快切段沿时间轴叠加，隐藏在动态背后纹丝不动的结构锚点即刻显影（无任何人工描边或文字压图）。"}</p>
        </div>
      </div>
      <div class="grid-3">
        <div class="pure-tile">
          <img src="media/stacks/opus55_arc_stack.webp" alt="Opus 5.5 Arc Stack" data-zoom="media/stacks/opus55_arc_stack.webp" data-caption="${en ? "Opus 5.5 — 45-frame edge-density stack revealing the central horizon arc" : "Opus 5.5 前段 45 帧边缘密度叠加：灼烧出中部上凸地平弧线"}" />
          <div class="pure-tile-cap">${en ? "Central Horizon Arc · Opus 5.5" : "中部地平弧线 · Opus 5.5"}</div>
          <div class="pure-tile-meta">${en ? "Edge-density stack · median peak y = 49.5%" : "边缘密度叠影 · 峰位中位 y = 49.5%"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/stacks/fable5_five_stack.webp" alt="Fable 5 Central Glyph Stack" data-zoom="media/stacks/fable5_five_stack.webp" data-caption="${en ? "Fable 5 — 52-frame foreground variance stack revealing the central numeral 5" : "Fable 5 中段 52 帧前景差异叠加：浮现正中巨型数字 5"}" />
          <div class="pure-tile-cap">${en ? "Central Figure-Ground Glyph · Fable 5" : "中央字形正负形 · Fable 5"}</div>
          <div class="pure-tile-meta">${en ? "Variance stack · 50 consecutive material swaps" : "前景差异叠影 · 50 镜连续换衣"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/stacks/fable51_oculus_stack.webp" alt="Fable 5.1 Optical Oculus Stack" data-zoom="media/stacks/fable51_oculus_stack.webp" data-caption="${en ? "Fable 5.1 — 50-frame mean stack locking the circular optical oculus" : "Fable 5.1 目镜段 50 帧均值叠加：外框锁死，圆孔内跨越微观与月球"}" />
          <div class="pure-tile-cap">${en ? "Circular Optical Oculus · Fable 5.1" : "圆形光学目镜 · Fable 5.1"}</div>
          <div class="pure-tile-meta">${en ? "Mean stack · 67 cross-scale cuts" : "时间均值叠影 · 67 次跨尺度切换"}</div>
        </div>
      </div>
    `,

    vol01_arc_chart: (_D, en) => {
      const pts = [
        48.2, 50.1, 49.4, 51.0, 49.0, 48.5, 52.0, 49.8, 50.2, 47.9,
        49.5, 51.2, 49.1, 48.8, 49.7, 50.3, 49.0, 56.5, 49.2, 48.6,
        50.4, 49.3, 49.9, 51.1, 48.9, 63.8, 49.6, 50.1, 48.7, 58.2,
        49.4, 50.6, 49.1, 48.4, 55.4, 50.0, 49.5
      ];
      const W = 760, H = 200, padL = 42, padR = 24, padT = 20, padB = 34;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const toX = (i) => padL + (i / (pts.length - 1)) * plotW;
      const toY = (v) => padT + ((v - 40) / 30) * plotH;
      const poly = pts.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
      const bandTop = toY(47.6), bandBot = toY(51.5);
      const dots = pts.map((v, i) => {
        const dip = v > 54.5;
        return `<circle cx="${toX(i).toFixed(1)}" cy="${toY(v).toFixed(1)}" r="${dip ? 4.2 : 2.6}" fill="${dip ? "var(--accent)" : "var(--ink)"}" />`;
      }).join("");
      return `
        <div class="exhibit-header">
          <div>
            <h4 class="exhibit-title">${en ? "Horizon peaks hold a tight 3.9% midline corridor while letting drawings breathe downward" : "核心弧线锁在垂直中线 3.9% 窄带，但允许涂鸦与版画向下“喘气”"}</h4>
            <p class="exhibit-sub">${en ? "Measured vertical peak coordinate (y%) across the first 37 rapid-cut shots of Opus 5.5; terracotta dots mark intentional downward breathing dips." : "Opus 5.5 前 37 个高频切换镜头中心弧线峰位纵坐标（y%），橙点标注刻意释放的下沉呼吸帧。"}</p>
          </div>
        </div>
        <svg class="editorial-svg" viewBox="0 0 ${W} ${H}">
          <rect x="${padL}" y="${bandTop.toFixed(1)}" width="${plotW}" height="${(bandBot - bandTop).toFixed(1)}" fill="var(--bg-oat)" opacity="0.85" />
          <line x1="${padL}" y1="${toY(49.5).toFixed(1)}" x2="${W - padR}" y2="${toY(49.5).toFixed(1)}" stroke="var(--rule-strong)" stroke-dasharray="4 4" stroke-width="1" />
          <polyline fill="none" stroke="var(--ink)" stroke-width="1.35" points="${poly}" />
          ${dots}
          <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="var(--chart-baseline)" stroke-width="0.9" />
          <text x="0" y="${toY(49.5) + 4}" fill="var(--ink-muted)" font-size="11" class="svg-mono">49.5%</text>
          <text x="0" y="${toY(64) + 4}" fill="var(--ink-muted)" font-size="11" class="svg-mono">64%</text>
          <text x="${W - padR}" y="${bandTop - 6}" text-anchor="end" fill="var(--ink-3)" font-size="11">${en ? "Core quartile breathing corridor (IQR 3.5%–4.0%)" : "核心四分位窄带（IQR 3.5%–4.0%）"}</text>
          <text x="${toX(25) + 8}" y="${toY(63.8) + 4}" fill="var(--accent-cta)" font-size="11.5" font-weight="500">${en ? "Blue crayon doodle (deliberate downward dip)" : "蓝色蜡笔涂鸦（主动下沉舒展）"}</text>
          <text x="${padL}" y="${H - 10}" fill="var(--ink-muted)" font-size="11" class="svg-mono">${en ? "Shot #01" : "镜头 #01"}</text>
          <text x="${W - padR}" y="${H - 10}" text-anchor="end" fill="var(--ink-muted)" font-size="11" class="svg-mono">${en ? "Shot #37 (15.8s)" : "镜头 #37（15.8s）"}</text>
        </svg>
      `;
    },

    vol01_polarity: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Ultra-fast cuts suppress polarity flips to prevent flicker; slower arcs guide eye-trace with motion vectors" : "极速快切归零反转防频闪，舒缓叙事改用统一运动矢量牵引视线"}</h4>
          <p class="exhibit-sub">${en ? "Top: inverse relationship between cut speed and upper/lower polarity inversions. Bottom: left-to-right motion vectors across Fable 5.2." : "上图为切速与上下图底极性反转次数的实测反比关系；下方并列 Fable 5.2 自左向右的跨镜头行进动势。"}</p>
        </div>
      </div>
      <svg class="editorial-svg" viewBox="0 0 760 112" style="margin-bottom: 1.75rem;">
        ${svgBarRow("Opus 5.5 (0.32s)", 16, 18, en ? "16 polarity flips / 40 cuts · rhythmic accent" : "16 次极性反转 / 40 切 · 节奏重音", true, 12, 165, 330)}
        ${svgBarRow("Fable 5.1 (0.13s)", 3, 18, en ? "3 macro light-dark breaths · restrained flips" : "3 次宏观明暗呼吸 · 克制反转", false, 46, 165, 330)}
        ${svgBarRow("Fable 5 (0.12s)", 0.3, 18, en ? "0 flips · steady warm paper ground" : "0 次反转 · 统一米黄纸底防频闪", false, 80, 165, 330)}
      </svg>
      <div class="grid-3">
        <div class="pure-tile">
          <img src="media/frames/fable52_lone_walker.webp" alt="Lone walker on blue arc" data-zoom="media/frames/fable52_lone_walker.webp" data-caption="${en ? "Fable 5.2 — lone traveler stepping left-to-right along the blue horizon" : "Fable 5.2 · 蓝色球面弧线上自左向右迈步的孤身行者"}" />
          <div class="pure-tile-cap">${en ? "Lone Traveler on Blue Horizon" : "蓝色球面孤身行者"}</div>
          <div class="pure-tile-meta">${en ? "Left-to-right stride →" : "自左向右跋涉 →"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/fable52_dune_pair.webp" alt="Desert dune walkers" data-zoom="media/frames/fable52_dune_pair.webp" data-caption="${en ? "Fable 5.2 — two figures walking rightward across a sunlit dune ridge" : "Fable 5.2 · 沙丘脊线上并肩向右行进的双人剪影"}" />
          <div class="pure-tile-cap">${en ? "Two Figures on Dune Ridge" : "沙丘脊线双人剪影"}</div>
          <div class="pure-tile-meta">${en ? "Matching arc slope →" : "同一弧线斜率延续 →"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/fable52_inchworm.webp" alt="Green inchworm on branch" data-zoom="media/frames/fable52_inchworm.webp" data-caption="${en ? "Fable 5.2 — green inchworm measuring forward rightward across an arched branch" : "Fable 5.2 · 枝干弧面上弓身向右量地的绿色尺蠖"}" />
          <div class="pure-tile-cap">${en ? "Green Inchworm on Arched Branch" : "枝干弧面绿色尺蠖"}</div>
          <div class="pure-tile-meta">${en ? "Micro-scale parallel vector →" : "微观尺度的同向行进 →"}</div>
        </div>
      </div>
    `,

    /* ==================== VOL 02 · 色彩、明度与材质谱系 ==================== */
    vol02_paradox: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Breaking the 'muted palette' myth: high-chroma bursts inside Opus 5.5" : "打破“全片素淡”错觉：Opus 5.5 实片中的高纯度色彩爆发"}</h4>
          <p class="exhibit-sub">${en ? "Each vivid moment flashes for just 0.24–0.32 seconds, contained immediately by surrounding darkroom frames and monochrome etchings." : "四张高彩瞬间均仅闪现 0.24–0.32 秒，被前后暗场与黑白蚀刻牢牢兜住。"}</p>
        </div>
      </div>
      <div class="grid-4">
        <div class="pure-tile">
          <img src="media/frames/opus55_papaya.webp" alt="Papaya on cyan" data-zoom="media/frames/opus55_papaya.webp" data-caption="${en ? "Opus 5.5 — sliced orange papaya against vivid cyan (0.24s)" : "Opus 5.5 · 亮青色背景切开橙红木瓜（停留 0.24s）"}" />
          <div class="pure-tile-cap">${en ? "Cyan & Orange Papaya" : "亮青与橙红木瓜"}</div>
          <div class="pure-tile-meta">${en ? "0.24s · high-chroma clash" : "0.24s · 亮区高纯撞色"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/opus55_interference.webp" alt="Optical interference" data-zoom="media/frames/opus55_interference.webp" data-caption="${en ? "Opus 5.5 — yellow-violet optical interference fringes (0.32s)" : "Opus 5.5 · 黄紫光干涉条纹（停留 0.32s）"}" />
          <div class="pure-tile-cap">${en ? "Optical Interference" : "黄紫光干涉条纹"}</div>
          <div class="pure-tile-meta">${en ? "0.32s · peak C* 62.6" : "0.32s · C* 冲顶 62.6"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/opus55_agate.webp" alt="Violet agate slice" data-zoom="media/frames/opus55_agate.webp" data-caption="${en ? "Opus 5.5 — deep magenta-violet agate mineral cross-section (0.28s)" : "Opus 5.5 · 品紫玛瑙切片（停留 0.28s）"}" />
          <div class="pure-tile-cap">${en ? "Violet Agate Slice" : "品紫玛瑙切片"}</div>
          <div class="pure-tile-meta">${en ? "0.28s · mineral accent" : "0.28s · 矿石紫点缀"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/opus55_matisse.webp" alt="Matisse cutout" data-zoom="media/frames/opus55_matisse.webp" data-caption="${en ? "Opus 5.5 — Matisse-inspired bold paper cutout collage (0.24s)" : "Opus 5.5 · 马蒂斯式彩色剪纸拼贴（停留 0.24s）"}" />
          <div class="pure-tile-cap">${en ? "Matisse Paper Cutout" : "彩色剪纸拼贴"}</div>
          <div class="pure-tile-meta">${en ? "0.24s · primary triad" : "0.24s · 红蓝黄正面对撞"}</div>
        </div>
      </div>
    `,

    vol02_barcodes: (DATA, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Full-Timeline Color Barcodes & Measured Luminance Curves L*(t)" : "五支原片全时序色彩条码与真实明度曲线"}</h4>
          <p class="exhibit-sub">${en ? "Sampled directly from uncompressed video frames; the crisp white polyline traces mean CIE Lab luminance L*(t), paired with lit-area chroma (L* > 20) and near-black stage ratios." : "色带直接由无压缩原片全时序采样，白线为实测 CIE Lab 明度起伏 L*(t)，右侧标出剔除暗底后的亮区彩度与近黑占比。"}</p>
        </div>
      </div>
      ${DATA.films
        .map((f) => {
          const pts = lumaPolyline(DATA.lumaCurves[f.key], 1000, 54);
          return `
            <div class="barcode-row">
              <div class="barcode-head">
                <span class="barcode-name">${f.name}</span>
                <span class="barcode-stats">${en ? `Lit C* ${f.chroma} · Near-black ${f.near_black}` : `亮区彩度 ${f.chroma} · 近黑占比 ${f.near_black}`}</span>
              </div>
              <div class="barcode-strip-wrap">
                <img src="media/barcodes/${f.key}_barcode.webp" alt="${f.name} barcode" />
                <svg class="barcode-luma-svg" viewBox="0 0 1000 54" preserveAspectRatio="none">
                  <polyline fill="none" stroke="rgba(250,249,245,0.88)" stroke-width="1.6" points="${pts}" />
                </svg>
              </div>
            </div>`;
        })
        .join("")}
    `,

    vol02_anatomy: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Color is always bound to physical materiality and strict area proportion" : "色彩永远依附于物理材质与面积配比"}</h4>
          <p class="exhibit-sub">${en ? "Measured area bars beneath four representative frames: 65%–75% calm physical ground anchors small emotional focal zones." : "四张代表性原帧下方配真实色域面积比例条：约 65%–75% 沉静基底托举极小比例情绪焦点。"}</p>
        </div>
      </div>
      <div class="grid-4">
        <div class="pure-tile">
          <img src="media/frames/opus55_papaya.webp" alt="Papaya" data-zoom="media/frames/opus55_papaya.webp" />
          <div class="prop-bar"><span style="width:55%;background:#269996"></span><span style="width:39%;background:#e3522b"></span><span style="width:6%;background:#e3b34c"></span></div>
          <div class="pure-tile-cap">${en ? "Pigment Clash · Opus 5.5" : "高纯撞色 · Opus 5.5"}</div>
          <div class="pure-tile-meta">${en ? "Cyan 55% · Orange 39%" : "亮青 55% · 橙红 39%"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/sonnet55_vu_meter.webp" alt="VU Meter" data-zoom="media/frames/sonnet55_vu_meter.webp" />
          <div class="prop-bar"><span style="width:58%;background:#181412"></span><span style="width:28%;background:#b86c25"></span><span style="width:14%;background:#e09a43"></span></div>
          <div class="pure-tile-cap">${en ? "Darkroom Glow · Sonnet 5.5" : "暗室微光 · Sonnet 5.5"}</div>
          <div class="pure-tile-meta">${en ? "Charcoal 58% · Amber 42%" : "深黑 58% · 暖琥珀 42%"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/fable52_dune_pair.webp" alt="Dune" data-zoom="media/frames/fable52_dune_pair.webp" />
          <div class="prop-bar"><span style="width:58%;background:#4a90c2"></span><span style="width:42%;background:#8c6848"></span></div>
          <div class="pure-tile-cap">${en ? "Natural Daylight · Fable 5.2" : "自然天光 · Fable 5.2"}</div>
          <div class="pure-tile-meta">${en ? "Sky 58% · Sand 42%" : "天蓝 58% · 暖褐 42%"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/fable5_butterfly_plate.webp" alt="Butterfly Plate" data-zoom="media/frames/fable5_butterfly_plate.webp" />
          <div class="prop-bar"><span style="width:52%;background:#e4ded0"></span><span style="width:39%;background:#48463e"></span><span style="width:9%;background:#c4513d"></span></div>
          <div class="pure-tile-cap">${en ? "Matte Cotton Paper · Fable 5" : "吸光棉纸 · Fable 5"}</div>
          <div class="pure-tile-meta">${en ? "Cotton 52% · Vermilion 9%" : "棉纸 52% · 朱红点神 9%"}</div>
        </div>
      </div>
    `,

    vol02_harmony: (DATA, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "91.9%–97.8% of vivid hue energy stays inside three natural domains, and highlights never clip at 255" : "91.9%–97.8% 色彩能量守在自然三原域，且全片绝不冲顶 255 死白"}</h4>
          <p class="exhibit-sub">${en ? "Left: Earth, botanical, and sky domains cap purple/magenta below 8%. Right: Measured soft highlight ceilings vs. harsh digital white (255)." : "左图：自然三原域（大地、草木、晴空）对紫玫霓虹色域的严格封顶；右图：五片软高光天花板实测（对比数字极值 255）。"}</p>
        </div>
      </div>
      <div class="grid-2">
        <div>
          <svg class="editorial-svg" viewBox="0 0 380 185">
            <text x="0" y="14" fill="var(--ink-3)" font-size="11.5" font-weight="500">${en ? "3 Natural Domains (0–270°) vs. Purple Cap" : "自然三原域（0–270°）vs 紫玫封顶（270–360°）"}</text>
            ${[
              ["Opus 5.5", 44, 18, 30, 8.0],
              ["Sonnet 5.5", 58, 12, 27.9, 2.1],
              ["Fable 5.2", 34, 21, 41.2, 3.8],
              ["Fable 5.1", 28, 31, 35.5, 5.5],
              ["Fable 5", 48, 22, 24.8, 5.2],
            ]
              .map(([name, e, b, s, p], idx) => {
                const y = 34 + idx * 28;
                const scale = 2.32;
                let x = 82;
                const r1 = `<rect x="${x}" y="${y}" width="${(e * scale).toFixed(1)}" height="14" fill="#d97757" />`; x += e * scale;
                const r2 = `<rect x="${x.toFixed(1)}" y="${y}" width="${(b * scale).toFixed(1)}" height="14" fill="#788c5d" />`; x += b * scale;
                const r3 = `<rect x="${x.toFixed(1)}" y="${y}" width="${(s * scale).toFixed(1)}" height="14" fill="#6a9bcc" />`; x += s * scale;
                const r4 = `<rect x="${x.toFixed(1)}" y="${y}" width="${(p * scale).toFixed(1)}" height="14" fill="#827dbd" />`; x += p * scale;
                return `<text x="0" y="${y + 11}" fill="var(--ink)" font-size="11.5">${name}</text>${r1}${r2}${r3}${r4}<text x="${(x + 6).toFixed(1)}" y="${y + 11}" fill="var(--ink-muted)" font-size="10.5" class="svg-mono">${en ? `P ${p}%` : `紫 ${p}%`}</text>`;
              })
              .join("")}
            <text x="82" y="180" fill="#d97757" font-size="10.5">${en ? "■ Earth" : "■ 大地陶土"}</text>
            <text x="142" y="180" fill="#788c5d" font-size="10.5">${en ? "■ Botanical" : "■ 草木矿绿"}</text>
            <text x="218" y="180" fill="#6a9bcc" font-size="10.5">${en ? "■ Sky" : "■ 晴空钴蓝"}</text>
            <text x="272" y="180" fill="#827dbd" font-size="10.5">${en ? "■ Purple (≤8%)" : "■ 紫玫(≤8%)"}</text>
          </svg>
        </div>
        <div>
          <svg class="editorial-svg" viewBox="0 0 380 185">
            <text x="0" y="14" fill="var(--ink-3)" font-size="11.5" font-weight="500">${en ? "Soft Highlight Ceiling (Never Clips 255)" : "软高光天花板实测（严禁触碰 255 死白线）"}</text>
            <line x1="337" y1="26" x2="337" y2="170" stroke="var(--accent)" stroke-dasharray="3 3" stroke-width="1" />
            <text x="337" y="182" text-anchor="middle" fill="var(--accent-cta)" font-size="10.5" class="svg-mono">255</text>
            ${DATA.films
              .map((f, idx) => {
                const y = 34 + idx * 28;
                const w = (f.ceiling / 255) * 255;
                const nearLine = f.ceiling >= 225;
                const labelX = nearLine ? (82 + w - 10).toFixed(1) : (82 + w + 8).toFixed(1);
                const anchor = nearLine ? "end" : "start";
                return `
                  <text x="0" y="${y + 11}" fill="var(--ink)" font-size="11.5">${f.name}</text>
                  <rect x="82" y="${y}" width="${w.toFixed(1)}" height="14" rx="2" fill="var(--chart-bar-muted)" />
                  <circle cx="${(82 + w).toFixed(1)}" cy="${y + 7}" r="3.5" fill="var(--ink)" />
                  <text x="${labelX}" y="${y + 11}" text-anchor="${anchor}" fill="var(--ink)" font-size="11" font-weight="500" class="svg-mono">${f.ceiling}</text>
                `;
              })
              .join("")}
          </svg>
        </div>
      </div>
    `,

    vol02_macros: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "1:1 Native-Pixel Microscope: Six De-Digitalizing Finishing Techniques" : "1:1 原画质像素显微镜：六道“去数字味”手工精修实证"}</h4>
          <p class="exhibit-sub">${en ? "Unscaled 1:1 native crops directly from 4K, 2K, and 1080p master frames (zero text overlaid on pixels). Click any crop to inspect grain and paper fibers." : "以下六帧均为 4K / 2K / 1080p 原片的 1:1 无缩放裁切（零文字压图），点击任意切片可再次放大检视纸纤维与颗粒。"}</p>
        </div>
      </div>
      <div class="grid-3">
        <div class="pure-tile">
          <img src="media/macros/macro_letterpress.webp" alt="Letterpress bleed" data-zoom="media/macros/macro_letterpress.webp" data-caption="${en ? "1:1 Native Crop — graph paper lines bleeding through charcoal ink via Multiply blend" : "1:1 原像素：方格纸细线穿过黑墨字脚（Multiply 凸版透墨）"}" />
          <div class="pure-tile-cap">${en ? "1. Letterpress Grid Bleed" : "1. 活字压印与网格透墨"}</div>
          <div class="pure-tile-meta">${en ? "Fable 5 (2K) · ink absorbed into graph paper" : "Fable 5 (2K) · 正片叠底让墨迹长进方格纸"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/macros/macro_linen.webp" alt="Linen screenprint" data-zoom="media/macros/macro_linen.webp" data-caption="${en ? "1:1 Native Crop — terracotta linen weave with softened white screenprint ink" : "1:1 原像素：陶土亚麻经纬起伏与丝网柔边白墨"}" />
          <div class="pure-tile-cap">${en ? "2. Linen Weave & Soft Edges" : "2. 织物肌理与丝网柔边"}</div>
          <div class="pure-tile-meta">${en ? "Fable 5 (2K) · screenprint ink settling into cloth" : "Fable 5 (2K) · 白墨吃进陶土亚麻纹理"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/macros/macro_optical_type.webp" alt="Optical soft focus" data-zoom="media/macros/macro_optical_type.webp" data-caption="${en ? "1:1 Native Crop — restrained optical-printer edge softening on 4K horizon text" : "1:1 原像素：4K 地平线字幕边缘的克制光学微柔焦"}" />
          <div class="pure-tile-cap">${en ? "3. Optical Printer Micro-Softening" : "3. 光学印片微柔焦"}</div>
          <div class="pure-tile-meta">${en ? "Opus 5.5 (4K) · removes harsh vector aliasing" : "Opus 5.5 (4K) · 消除生硬矢量锯齿"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/macros/macro_papaya_grain.webp" alt="Analog grain" data-zoom="media/macros/macro_papaya_grain.webp" data-caption="${en ? "1:1 Native Crop — unified organic grain coat over vivid papaya & cyan" : "1:1 原像素：高饱和木瓜与亮青底上覆盖的均匀有机颗粒"}" />
          <div class="pure-tile-cap">${en ? "4. Unified Analog Grain Coat" : "4. 覆盖全画面的模拟颗粒"}</div>
          <div class="pure-tile-meta">${en ? "Opus 5.5 (4K) · strips digital oversharpening" : "Opus 5.5 (4K) · 抹去数码过度锐化白边"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/macros/macro_halation.webp" alt="Film halation" data-zoom="media/macros/macro_halation.webp" data-caption="${en ? "1:1 Native Crop — subtle warm red-orange film halation along planetary light edge" : "1:1 原像素：行星蓝白弧光交界处渗出的暖橘红胶片红晕"}" />
          <div class="pure-tile-cap">${en ? "5. Highlight Film Halation" : "5. 强光边缘的胶片红晕"}</div>
          <div class="pure-tile-meta">${en ? "Fable 5.2 (1080p) · warm silver-emulsion glow" : "Fable 5.2 (1080p) · Film Halation 呼吸感"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/macros/macro_vu_depth.webp" alt="VU depth" data-zoom="media/macros/macro_vu_depth.webp" data-caption="${en ? "1:1 Native Crop — physical micro-shadows cast across a translucent amber VU dial" : "1:1 原像素：背光 VU 表刻度与指针的实体微影景深"}" />
          <div class="pure-tile-cap">${en ? "6. Tactile Dial Micro-Shadows" : "6. 实体微影与表盘景深"}</div>
          <div class="pure-tile-meta">${en ? "Sonnet 5.5 (1080p) · tangible desktop instrument" : "Sonnet 5.5 (1080p) · 可触摸的精密静物"}</div>
        </div>
      </div>
    `,

    vol02_albers: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Live Josef Albers Relativity Experiment: Identical #D97757 Across Four Grounds" : "阿尔伯斯色彩相对性活体实验：同一块 #D97757 在四种底色上的变温"}</h4>
          <p class="exhibit-sub">${en ? "All four center squares share the exact same pixel value (#D97757), rendered live by the browser." : "四个中心小方块像素值完全相同（均为 #D97757），由浏览器原生色块实时渲染。"}</p>
        </div>
      </div>
      <div class="albers-stage">
        <div>
          <div class="albers-box" style="background:#FAF9F5;"><div class="albers-core"></div></div>
          <div class="pure-tile-cap">${en ? "Warm Paper #FAF9F5" : "暖棉纸 #FAF9F5"}</div>
          <div class="pure-tile-meta">${en ? "Settles calmly like mineral ink on rag paper" : "如印在棉纸上的暖墨，舒缓沉静"}</div>
        </div>
        <div>
          <div class="albers-box" style="background:#FFFFFF;"><div class="albers-core"></div></div>
          <div class="pure-tile-cap">${en ? "Cold White #FFFFFF" : "纯冷白 #FFFFFF"}</div>
          <div class="pure-tile-meta">${en ? "Edges harden; the same orange looks duller" : "边缘反差骤硬，显得暗沉发红"}</div>
        </div>
        <div>
          <div class="albers-box" style="background:#141413;"><div class="albers-core"></div></div>
          <div class="pure-tile-cap">${en ? "Charcoal #141413" : "深炭暗场 #141413"}</div>
          <div class="pure-tile-meta">${en ? "Lifts into a luminous hearth-like glow" : "四周暗下后，如壁炉炭火凭空亮起"}</div>
        </div>
        <div>
          <div class="albers-box" style="background:#3F6C86;"><div class="albers-core"></div></div>
          <div class="pure-tile-cap">${en ? "Mineral Blue #3F6C86" : "矿物青蓝 #3F6C86"}</div>
          <div class="pure-tile-meta">${en ? "Warm-cool contrast pushes it to peak vibrancy" : "冷暖互补推高，显得最为鲜明跃动"}</div>
        </div>
      </div>
      <div class="swatch-row">
        <span class="swatch-chip"><span class="swatch-dot" style="background:#FAF9F5"></span>${en ? "Paper #FAF9F5" : "暖纸 #FAF9F5"}</span>
        <span class="swatch-chip"><span class="swatch-dot" style="background:#E8E6DC"></span>${en ? "Oat #E8E6DC" : "燕麦 #E8E6DC"}</span>
        <span class="swatch-chip"><span class="swatch-dot" style="background:#B0AEA5"></span>${en ? "Stone #B0AEA5" : "中灰 #B0AEA5"}</span>
        <span class="swatch-chip"><span class="swatch-dot" style="background:#141413"></span>${en ? "Charcoal #141413" : "深炭 #141413"}</span>
        <span class="swatch-chip"><span class="swatch-dot" style="background:#D97757"></span>${en ? "Clay #D97757" : "陶土橙 #D97757"}</span>
        <span class="swatch-chip"><span class="swatch-dot" style="background:#C6613F"></span>${en ? "CTA Clay #C6613F" : "按钮深橙 #C6613F"}</span>
        <span class="swatch-chip"><span class="swatch-dot" style="background:#6A9BCC"></span>${en ? "Sky #6A9BCC" : "天青 #6A9BCC"}</span>
        <span class="swatch-chip"><span class="swatch-dot" style="background:#788C5D"></span>${en ? "Olive #788C5D" : "苔绿 #788C5D"}</span>
      </div>
    `,

    vol02_print_lineage: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Two Centuries of Print Materiality Alive Inside the Launch Films" : "两百年印刷物理源头在原片中的真实回响"}</h4>
          <p class="exhibit-sub">${en ? "Hand-colored aquatint ornithology on absorbent cotton rag alongside 19th-century chromolithograph geological contours." : "手工敷彩铜版鸟谱（吸光棉纸垫底）与 19 世纪彩色石版地质图（多版矿物油墨渗入同一张米灰纸）。"}</p>
        </div>
      </div>
      <div class="grid-2">
        <div class="pure-tile">
          <img src="media/frames/fable51_bird_plate.webp" alt="Hand-colored bird plate" data-zoom="media/frames/fable51_bird_plate.webp" />
          <div class="pure-tile-cap">${en ? "Hand-Colored Copperplate Bird Study · Fable 5.1" : "手工敷彩铜版鸟谱 · Fable 5.1"}</div>
          <div class="pure-tile-meta">${en ? "Cotton fibers naturally cushion both highlights and shadows" : "棉纸纤维天然柔化最白与最黑两极"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/fable51_geology_map.webp" alt="Chromolithograph geology" data-zoom="media/frames/fable51_geology_map.webp" />
          <div class="pure-tile-cap">${en ? "Chromolithograph Geological Contours · Fable 5.1" : "彩色石版地质等高线 · Fable 5.1"}</div>
          <div class="pure-tile-meta">${en ? "A dozen mineral inks share one quiet rag-paper midtone" : "粉绿赭石十余种色块共享微尘纸底中间调"}</div>
        </div>
      </div>
    `,

    vol02_swiss: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Two Self-Consistent Color Grammars: Archival Warm Paper vs. Swiss Internationalism" : "两套配色语法的原生排版对照：暖纸档案 vs 瑞士国际主义"}</h4>
          <p class="exhibit-sub">${en ? "Pure white and pure black are not forbidden by dogma — each grammar obeys its own optical purpose." : "不是教条地禁用纯白纯黑，而是根据阅读意图选择各自严密自洽的光学语法。"}</p>
        </div>
      </div>
      <div class="grid-2">
        <div style="background:#FAF9F5;color:#141413;padding:1.75rem;border:1px solid #DEDCD1;border-radius:4px;">
          <div style="font-family:var(--font-mono);font-size:11px;color:#87867F;letter-spacing:0.06em;">ARCHIVAL WARM PAPER</div>
          <div style="font-family:var(--font-serif);font-size:1.4rem;font-weight:500;margin:0.7rem 0 0.5rem;line-height:1.25;">${en ? "Long-Form Reading & Human Warmth" : "面向长文深读与人文温度"}</div>
          <p style="font-family:var(--font-serif);font-size:0.92rem;line-height:1.68;color:#30302E;margin:0 0 1rem;">${en ? "Warm ivory #FAF9F5 paired with charcoal #141413 reduces OLED glare, reserving one mineral terracotta focal mark over 1px warm hairlines." : "以 #FAF9F5 暖纸配 #141413 深炭墨，大幅降低 OLED 眩光；仅用 1 抹低噪陶土暖色点睛，线条退至 1px 暖灰。"}</p>
          <span style="display:inline-block;width:28px;height:3px;background:#D97757;"></span>
        </div>
        <div style="background:#FFFFFF;color:#000000;padding:1.75rem;border:1px solid #000000;border-radius:0;">
          <div style="font-family:var(--font-mono);font-size:11px;color:#000000;letter-spacing:0.08em;">SWISS INTERNATIONAL STYLE</div>
          <div style="font-family:var(--font-sans);font-size:1.4rem;font-weight:700;margin:0.7rem 0 0.5rem;line-height:1.2;letter-spacing:-0.02em;">${en ? "Industrial Precision & Rational Sharpness" : "面向精密工业与几何锐度"}</div>
          <p style="font-family:var(--font-sans);font-size:0.9rem;line-height:1.6;color:#111111;margin:0 0 1rem;">${en ? "Relies on uncompromising #FFFFFF / #000000 contrast locked by signal vermilion; forcing a warm yellowed tint here would blunt its clarity." : "依赖 #FFFFFF 与 #000000 之间毫无妥协的最高反差，配高纯朱红锁定严密网格；强行加泛黄滤镜反而削弱理性。"}</p>
          <span style="display:inline-block;width:28px;height:4px;background:#E1251B;"></span>
        </div>
      </div>
    `,

    /* ==================== VOL 03 · 博物馆学与媒介考古 ==================== */
    vol03_play: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Breaking the Specimen Cabinet: X-Ray Triad & Childlike Doodles Inside Serious Archives" : "拆掉两重学科围墙：X 光三连拍与严肃档案里的孩童涂鸦"}</h4>
          <p class="exhibit-sub">${en ? "Top: nautilus shell, fish skeleton, and modern gamepad under one shared X-ray beam. Bottom: 10% spontaneous human play aerating 90% scientific archive." : "上行：自然演化螺壳、鱼骨与当代游戏手柄落入同一束 X 光；下行：九成科学标本里突然穿插的一成松弛手迹。"}</p>
        </div>
      </div>
      <div class="grid-3" style="margin-bottom: 1rem;">
        <div class="pure-tile"><img src="media/frames/fable5_xray_nautilus.webp" alt="X-ray nautilus" data-zoom="media/frames/fable5_xray_nautilus.webp" /><div class="pure-tile-cap">${en ? "X-Ray Nautilus Shell" : "X 光鹦鹉螺"}</div></div>
        <div class="pure-tile"><img src="media/frames/fable5_xray_fish.webp" alt="X-ray fish" data-zoom="media/frames/fable5_xray_fish.webp" /><div class="pure-tile-cap">${en ? "X-Ray Fish Skeleton" : "X 光小鱼骨架"}</div></div>
        <div class="pure-tile"><img src="media/frames/fable5_xray_gamepad.webp" alt="X-ray gamepad" data-zoom="media/frames/fable5_xray_gamepad.webp" /><div class="pure-tile-cap">${en ? "X-Ray Dual-Stick Gamepad" : "X 光双摇杆手柄"}</div></div>
      </div>
      <div class="grid-3">
        <div class="pure-tile"><img src="media/frames/opus55_crayon.webp" alt="Blue crayon" data-zoom="media/frames/opus55_crayon.webp" /><div class="pure-tile-cap">${en ? "Blue Crayon Scribble" : "蓝色蜡笔随手涂鸦"}</div></div>
        <div class="pure-tile"><img src="media/frames/opus55_matisse.webp" alt="Paper cutouts" data-zoom="media/frames/opus55_matisse.webp" /><div class="pure-tile-cap">${en ? "Matisse-Style Paper Cutout" : "手工彩色剪纸"}</div></div>
        <div class="pure-tile"><img src="media/frames/opus55_pen_doodle.webp" alt="Pen scribble" data-zoom="media/frames/opus55_pen_doodle.webp" /><div class="pure-tile-cap">${en ? "Spontaneous Pen Sketch" : "草稿纸钢笔即兴乱线"}</div></div>
      </div>
    `,

    vol03_quadrants: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Four Quadrants of Human Cognitive Archives" : "人类认知档案的四重宇宙"}</h4>
          <p class="exhibit-sub">${en ? "Zero invented sci-fi starships or glowing neural nets — every frame belongs to five centuries of real human inquiry." : "零虚构科幻飞船与发光大脑，全部画面稳稳落在跨越五百年的真实人类求知档案四象限中。"}</p>
        </div>
      </div>
      <div class="grid-4">
        <div class="pure-tile">
          <img src="media/frames/fable5_woodblock_cn.webp" alt="Woodblock book" data-zoom="media/frames/fable5_woodblock_cn.webp" />
          <div class="pure-tile-cap">${en ? "I · Classical Humanities & Craft" : "一 · 古典人文与手工器物"}</div>
          <div class="pure-tile-meta">${en ? "Woodblock pages, Greek pottery, stitched leather, zoetrope" : "明清线装刻本、古希腊红陶、缝线皮革与走马灯"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/opus55_plant_stem.webp" alt="Plant stem" data-zoom="media/frames/opus55_plant_stem.webp" />
          <div class="pure-tile-cap">${en ? "II · Natural History & Micro-Life" : "二 · 自然博物与微观生命"}</div>
          <div class="pure-tile-meta">${en ? "Ornithology plates, vascular cross-sections, diatoms, inchworm" : "铜版花鸟蝶谱、维管束切片、硅藻与绿色尺蠖"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/sonnet55_tachometer.webp" alt="Tachometer" data-zoom="media/frames/sonnet55_tachometer.webp" />
          <div class="pure-tile-cap">${en ? "III · Analog Instruments & Mapping" : "三 · 精密模拟仪器与测绘"}</div>
          <div class="pure-tile-meta">${en ? "Amber VU meters, tachometers, geological maps, PCBs" : "暖琥珀 VU 表、航空转速表、石版等高线与电路板"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/frames/fable52_aurora.webp" alt="Orbital aurora" data-zoom="media/frames/fable52_aurora.webp" />
          <div class="pure-tile-cap">${en ? "IV · Macro Geography & Cosmos" : "四 · 宏观地理与宇宙边界"}</div>
          <div class="pure-tile-meta">${en ? "Cupola Earth, solar transit, orbital aurora, lunar craters" : "穹顶舷窗地球、太阳凌日、轨道极光与月球环形山"}</div>
        </div>
      </div>
    `,

    vol03_pillars: (_D, en) => `
      <div class="exhibit-header"><div><h4 class="exhibit-title">${en ? "Three Historical Pillars of Museum Curatorial Thought" : "百年博物馆学的三条视觉血脉"}</h4></div></div>
      <div class="grid-3">
        <div class="tension-item">
          <div class="tension-poles">${en ? "1. Wunderkammer (16th–17th C.)" : "1. 珍奇柜（16–17 世纪）"}</div>
          <p class="tension-desc">${en ? "Before universities walled off disciplines, curiosity alone grouped shells, minerals, coins, and manuscripts in one room." : "打破现代院系高墙，以“好奇心”作为唯一分类准则，将贝类、矿石、古币与古籍同置一室。"}</p>
        </div>
        <div class="tension-item">
          <div class="tension-poles">${en ? "2. Warburg's Mnemosyne Atlas (1924–29)" : "2. 瓦尔堡记忆图集（1924–1929）"}</div>
          <p class="tension-desc">${en ? "Pinning antique marble beside 1920s newsprint on black linen boards to trace pure formal visual rhyme across millennia." : "在黑麻布木板上跨越两千年并置雕塑与报纸照片，不按编年，只追寻“形式韵律”与动态共振。"}</p>
        </div>
        <div class="tension-item">
          <div class="tension-poles">${en ? "3. Malraux's Museum Without Walls (1947)" : "3. 马尔罗无墙博物馆（1947）"}</div>
          <p class="tension-desc">${en ? "Uniform photography flattens a 2.5 cm silver coin and a 244 cm marble statue onto facing pages so micro and monument converse as equals." : "借统一色调的影像将 2.5cm 银币与 244cm 雕像拉平至同等尺寸，让微末器物与宏伟纪念碑平视对话。"}</p>
        </div>
      </div>
    `,

    vol03_archaeology: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Four Centuries of Visual Recording Technologies Laid Along One Line" : "把四百年人类成像技术史拉平在同一条时间线上"}</h4>
          <p class="exhibit-sub">${en ? "From woodblock typography, 1834 zoetropes, and 1843 cyanotypes to 1902 photomicrography and modern photolithography." : "从木刻活字、走马灯、1843 铁氰蓝晒、1902 本特利显微雪花，一路接力至电路光刻与航天测绘。"}</p>
        </div>
      </div>
      <div class="grid-5">
        <div class="pure-tile"><img src="media/frames/fable5_woodblock_cn.webp" alt="Woodblock" data-zoom="media/frames/fable5_woodblock_cn.webp" /><div class="pure-tile-cap">${en ? "15–18C Woodblock" : "15–18C 木刻"}</div></div>
        <div class="pure-tile"><img src="media/frames/opus55_zoetrope.webp" alt="Zoetrope" data-zoom="media/frames/opus55_zoetrope.webp" /><div class="pure-tile-cap">${en ? "1834 Zoetrope" : "1834 走马灯"}</div></div>
        <div class="pure-tile"><img src="media/frames/fable5_cyanotype_fern.webp" alt="Cyanotype" data-zoom="media/frames/fable5_cyanotype_fern.webp" /><div class="pure-tile-cap">${en ? "1843 Cyanotype" : "1843 蓝晒法"}</div></div>
        <div class="pure-tile"><img src="media/frames/fable51_snowflake.webp" alt="Snowflake" data-zoom="media/frames/fable51_snowflake.webp" /><div class="pure-tile-cap">${en ? "1902 Bentley Snow" : "1902 显微雪花"}</div></div>
        <div class="pure-tile"><img src="media/frames/fable51_pcb_green.webp" alt="PCB" data-zoom="media/frames/fable51_pcb_green.webp" /><div class="pure-tile-cap">${en ? "Modern Lithography" : "现代光刻电路"}</div></div>
      </div>
    `,

    vol03_scale: (_D, en) => `
      <div class="exhibit-header"><div><h4 class="exhibit-title">${en ? "An Eight-Order-of-Magnitude Scale Chain (~100,000,000×) in Seconds" : "几秒钟内跨越八个数量级（约一亿倍）的空间尺度链"}</h4></div></div>
      <div class="grid-5">
        <div class="pure-tile"><img src="media/frames/fable51_diatom.webp" alt="Diatom" data-zoom="media/frames/fable51_diatom.webp" /><div class="pure-tile-cap">${en ? "Darkfield Diatom" : "暗场硅藻"}</div><div class="pure-tile-meta">~10⁻⁴ m</div></div>
        <div class="pure-tile"><img src="media/frames/fable52_inchworm.webp" alt="Inchworm" data-zoom="media/frames/fable52_inchworm.webp" /><div class="pure-tile-cap">${en ? "Green Inchworm" : "绿色尺蠖"}</div><div class="pure-tile-meta">~10⁻² m</div></div>
        <div class="pure-tile"><img src="media/frames/fable5_woodblock_cn.webp" alt="Woodblock" data-zoom="media/frames/fable5_woodblock_cn.webp" /><div class="pure-tile-cap">${en ? "Woodblock Page" : "线装刻本"}</div><div class="pure-tile-meta">~2×10⁻¹ m</div></div>
        <div class="pure-tile"><img src="media/frames/sonnet55_vu_meter.webp" alt="Gauge" data-zoom="media/frames/sonnet55_vu_meter.webp" /><div class="pure-tile-cap">${en ? "Analog Gauge" : "模拟仪表"}</div><div class="pure-tile-meta">~10⁰ m</div></div>
        <div class="pure-tile"><img src="media/frames/fable52_orbital_sunrise.webp" alt="Earth" data-zoom="media/frames/fable52_orbital_sunrise.webp" /><div class="pure-tile-cap">${en ? "Planetary Horizon" : "行星大气弧"}</div><div class="pure-tile-meta">~10⁷ m</div></div>
      </div>
    `,

    /* ==================== VOL 04 · 剪辑文法与微观转场 ==================== */
    vol04_hardcuts: (_D, en) => {
      const pairs = en
        ? [
            ["1. Texture & Hue Slope Inheritance", "Diagonal leaf veins → green geological contours", "media/frames/fable51_green_leaf.webp", "media/frames/fable51_geology_map.webp"],
            ["2. 2D Topological Isomorphism", "Branching river delta → PCB copper routing", "media/frames/fable51_river_map.webp", "media/frames/fable51_pcb_purple.webp"],
            ["3. Radial Symmetry Slide", "Darkfield snowflake → classical celestial chart", "media/frames/fable51_snowflake.webp", "media/frames/fable51_astrolabe.webp"],
            ["4. Arc & Craftsmanship Counterpoint", "Greek meander rim → hand-stitched leather curve", "media/frames/opus55_pottery.webp", "media/frames/opus55_leather.webp"],
            ["5. Locked-Anchor Polarity Pulse", "Optical interference → white lace on black", "media/frames/opus55_interference.webp", "media/frames/opus55_white_lace.webp"],
            ["6. Cross-Scale Motion Metaphor", "Dune travelers → green inchworm on branch", "media/frames/fable52_dune_pair.webp", "media/frames/fable52_inchworm.webp"],
          ]
        : [
            ["1. 纹理与色相斜率继承", "绿叶斜脉 → 粉绿地质等高线", "media/frames/fable51_green_leaf.webp", "media/frames/fable51_geology_map.webp"],
            ["2. 平面拓扑结构同构", "地形分叉水系 → 集成电路走线", "media/frames/fable51_river_map.webp", "media/frames/fable51_pcb_purple.webp"],
            ["3. 中心放射滑梯", "暗场六角雪花 → 古典天体星图", "media/frames/fable51_snowflake.webp", "media/frames/fable51_astrolabe.webp"],
            ["4. 弧线与手工肌理对位", "古希腊陶罐回纹 → 红线手缝皮革", "media/frames/opus55_pottery.webp", "media/frames/opus55_leather.webp"],
            ["5. 锚点锁死下的极性脉冲", "霓虹黄紫干涉 → 黑底白蕾丝", "media/frames/opus55_interference.webp", "media/frames/opus55_white_lace.webp"],
            ["6. 跨尺度动作隐喻", "沙丘双人远行 → 枝干尺蠖量地", "media/frames/fable52_dune_pair.webp", "media/frames/fable52_inchworm.webp"],
          ];
      return `
        <div class="exhibit-header">
          <div>
            <h4 class="exhibit-title">${en ? "Six Zero-VFX Hard-Cut Relays (Click Any Pair to Simulate a 0-Frame Hard Cut)" : "六组零特效 0 帧硬切微观接力（点击任意一组可实时模拟硬切体感）"}</h4>
            <p class="exhibit-sub">${en ? "No zooms, whips, or dissolves — physical texture slope, 2D topology, and locked horizons glue wildly disparate materials together." : "不用缩放、模糊或溶解，纯靠相邻两帧的物理纹理斜率、二维拓扑与中心弧线把异质素材无缝粘合。"}</p>
          </div>
        </div>
        <div class="grid-2">
          ${pairs
            .map(
              ([title, desc, imgA, imgB], idx) => `
              <div class="hardcut-card" data-hc-idx="${idx}" data-a="${imgA}" data-b="${imgB}" data-lang="${en ? "en" : "zh"}">
                <div class="hardcut-pair" data-hc-mode="pair">
                  <img src="${imgA}" alt="${title} A" />
                  <img src="${imgB}" alt="${title} B" />
                </div>
                <div class="hardcut-bar">
                  <div>
                    <div class="pure-tile-cap" style="margin:0;">${title}</div>
                    <div class="pure-tile-meta" style="margin:0;">${desc}</div>
                  </div>
                  <button type="button" class="text-btn hc-sim-btn">${en ? "Simulate 0-frame cut" : "模拟 0 帧硬切"}</button>
                </div>
              </div>`
            )
            .join("")}
        </div>
      `;
    },

    vol04_pacing: (_D, en) => {
      const f5 = [36, 24, 24, 16, 12, 10, 10, 8, 6, 6, 6, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 7, 18, 20, 33];
      const W = 370, H = 155, pL = 32, pR = 14, pT = 22, pB = 26;
      const toX = (i) => pL + (i / (f5.length - 1)) * (W - pL - pR);
      const toY = (v) => pT + (1 - v / 40) * (H - pT - pB);
      const poly = f5.map((v, i) => `${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
      return `
        <div class="exhibit-header">
          <div>
            <h4 class="exhibit-title">${en ? "The closing verb takes 56.5% of captioned shots; Fable 5 locks into a 24fps Shooting-on-Threes corridor" : "句末核心动词独占 56.5% 有字镜头，中段严格锁入 24fps 拍三走廊"}</h4>
            <p class="exhibit-sub">${en ? "Left: shot budget across Opus 5.5's single sentence. Right: Fable 5 frame-duration parabola settling onto 3 frames (0.125s)." : "左图：Opus 5.5 短句各词组的镜头配额分配；右图：Fable 5 逐镜停留帧数抛物线（中段稳定落入 3 帧 = 0.125s）。"}</p>
          </div>
        </div>
        <div class="grid-2">
          <svg class="editorial-svg" viewBox="0 0 370 155">
            <text x="0" y="14" fill="var(--ink-3)" font-size="11.5" font-weight="500">${en ? "Opus 5.5 Sentence Shot Allocation" : "Opus 5.5 品牌短句镜头配额"}</text>
            ${svgBarRow("There's", 5, 15, en ? "5 shots (21.7%)" : "5 镜 (21.7%)", false, 34, 88, 165)}
            ${svgBarRow("more to", 5, 15, en ? "5 shots (21.7%)" : "5 镜 (21.7%)", false, 68, 88, 165)}
            ${svgBarRow("discover", 13, 15, en ? "13 shots (56.5%)" : "13 镜 (56.5%)", true, 102, 88, 165)}
          </svg>
          <svg class="editorial-svg" viewBox="0 0 ${W} ${H}">
            <text x="0" y="14" fill="var(--ink-3)" font-size="11.5" font-weight="500">${en ? "Fable 5 Shot-Duration Curve (24fps)" : "Fable 5 逐镜帧长曲线（24fps）"}</text>
            <rect x="${pL}" y="${toY(4.5).toFixed(1)}" width="${W - pL - pR}" height="${(toY(2) - toY(4.5)).toFixed(1)}" fill="var(--bg-oat)" />
            <polyline fill="none" stroke="var(--ink)" stroke-width="1.5" points="${poly}" />
            <line x1="${pL}" y1="${H - pB}" x2="${W - pR}" y2="${H - pB}" stroke="var(--chart-baseline)" stroke-width="0.9" />
            <text x="0" y="${toY(36) + 4}" fill="var(--ink-muted)" font-size="10.5" class="svg-mono">36f</text>
            <text x="0" y="${toY(3) + 4}" fill="var(--accent-cta)" font-size="10.5" class="svg-mono">3f</text>
            <text x="${toX(19)}" y="${toY(9)}" text-anchor="middle" fill="var(--accent-cta)" font-size="11" font-weight="500">${en ? "Shooting on Threes (0.125s / shot)" : "拍三稳态走廊（0.125s / 镜）"}</text>
            <text x="${pL}" y="${H - 8}" fill="var(--ink-muted)" font-size="10.5">${en ? "Static plate" : "开场静图谱"}</text>
            <text x="${W - pR}" y="${H - 8}" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">${en ? "Butterflies scatter" : "尾声群蝶飞散"}</text>
          </svg>
        </div>
      `;
    },

    vol04_ribbon: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Opus 5.5 — Clean 28-Shot Contact Wall" : "Opus 5.5 连续 28 镜纯净接触印相带"}</h4>
          <p class="exhibit-sub">${en ? "Scan across the rows: despite radical jumps in subject matter, the central horizon arc and polarity pulses read as a single musical phrase." : "横向扫视整条序列，即便题材剧烈跳跃，中部弧线与明暗脉冲仍形成连贯乐句（点击可 1:1 细看）。"}</p>
        </div>
      </div>
      <img src="media/strips/opus55_wall.webp" alt="Opus 5.5 28-shot contact wall" style="width:100%;border-radius:4px;cursor:zoom-in;" data-zoom="media/strips/opus55_wall.webp" data-caption="${en ? "Opus 5.5 — clean 7×4 contact wall" : "Opus 5.5 · 28 镜等距纯净接触印相墙"}" />
    `,

    vol04_murch: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Walter Murch's Rule of Six — Weighting Hierarchy" : "沃尔特·默奇“剪辑六原则”权重分配"}</h4>
          <p class="exhibit-sub">${en ? "Sacrificing the final 4% (3D physical continuity) unlocks absolute fidelity to the top 96%: emotion, story, rhythm, and eye-trace." : "果断舍弃末位仅占 4% 的“三维物理空间连贯”，换取对前 96% 情感、推进、节奏与视线追踪的绝对效忠。"}</p>
        </div>
      </div>
      <svg class="editorial-svg" viewBox="0 0 760 198">
        ${svgBarRow(en ? "1. Emotion" : "1. 情感重心", 51, 55, "51%", true, 6, 175, 440)}
        ${svgBarRow(en ? "2. Story" : "2. 故事推进", 23, 55, "23%", false, 38, 175, 440)}
        ${svgBarRow(en ? "3. Rhythm" : "3. 节奏呼吸", 10, 55, "10%", false, 70, 175, 440)}
        ${svgBarRow(en ? "4. Eye-Trace" : "4. 视线追踪", 7, 55, "7%", false, 102, 175, 440)}
        ${svgBarRow(en ? "5. 2D Plane of Screen" : "5. 二维平面布局", 5, 55, "5%", false, 134, 175, 440)}
        ${svgBarRow(en ? "6. 3D Space Continuity" : "6. 三维空间连续性", 4, 55, en ? "4% (intentionally dropped)" : "4%（主动舍弃）", false, 166, 175, 440)}
      </svg>
    `,

    /* ==================== VOL 05 · 宏观架构与循环拓扑 ==================== */
    vol05_topologies: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Macro Contact Walls: Fable 5.1 & Fable 5" : "Fable 5.1 与 Fable 5 完整结构接触印相墙"}</h4>
          <p class="exhibit-sub">${en ? "Left: Fable 5.1's loop from live bird → plates → microscope → telescope → open daylight sky. Right: Fable 5's 50-shot numeral 5 & living butterfly exit." : "左：Fable 5.1 从真鸟→鸟谱→显微→望远镜→裸眼晴空的大回环；右：Fable 5 五十镜拼字 5 与活蝶飞出标本页。"}</p>
        </div>
      </div>
      <div class="grid-2">
        <div class="pure-tile">
          <img src="media/strips/fable51_wall.webp" alt="Fable 5.1 wall" data-zoom="media/strips/fable51_wall.webp" />
          <div class="pure-tile-cap">${en ? "Oculus Metamorphosis & Naked Sky · Fable 5.1" : "目镜身份蜕变与裸眼释出 · Fable 5.1"}</div>
        </div>
        <div class="pure-tile">
          <img src="media/strips/fable5_wall.webp" alt="Fable 5 wall" data-zoom="media/strips/fable5_wall.webp" />
          <div class="pure-tile-cap">${en ? "Numeral Totem & Living Specimen · Fable 5" : "数字图腾与标本活过来 · Fable 5"}</div>
        </div>
      </div>
    `,

    vol05_loops: (DATA, en) => {
      const f0 = DATA.films[0];
      return `
        <div class="exhibit-header">
          <div>
            <h4 class="exhibit-title">${en ? "Ouroboros Seamless Loop Inspector: Live Playback × First/Last Frame Seam" : "衔尾蛇无缝闭环检验台：原片实播 × 首尾跨缝帧差对照"}</h4>
            <p class="exhibit-sub">${en ? "Switch films to watch the unbroken loop live alongside side-by-side comparison of the final frame and frame 0.00s." : "切换任意影片，左侧直接观看无缝循环原片，右侧并排检验倒数末帧与第 0.00 秒首帧的像素咬合精度。"}</p>
          </div>
        </div>
        <div class="film-tabs" id="loopTabs" style="margin-bottom: 1.25rem;">
          ${DATA.films.map((f, i) => `<button type="button" class="film-tab ${i === 0 ? "active" : ""}" data-loop-film="${f.key}">${f.name}</button>`).join("")}
        </div>
        <div class="loop-grid">
          <div>
            <video id="loopVideo" class="loop-video" src="media/videos/${f0.key}.mp4" poster="media/posters/${f0.key}.webp" autoplay loop muted playsinline preload="metadata"></video>
            <div class="pure-tile-meta" id="loopInfo" style="margin-top: 0.65rem;">${f0.loop_type} · ${en ? "Seam MAE" : "跨缝帧差 MAE"} = ${f0.mae}</div>
          </div>
          <div>
            <div class="seam-pair">
              <div class="pure-tile">
                <img id="loopLastImg" src="media/frames/${f0.key}_last.webp" alt="Last frame" />
                <div class="pure-tile-cap">${en ? "Closing Frame" : "末尾归位帧"}</div>
              </div>
              <div class="pure-tile">
                <img id="loopFirstImg" src="media/frames/${f0.key}_first.webp" alt="First frame" />
                <div class="pure-tile-cap">${en ? "Next Cycle 0.00s" : "下一轮 0.00s 首帧"}</div>
              </div>
            </div>
            <p class="exhibit-caption" style="margin-top: 0.85rem;">${en ? "Watch the transition from the final second back to 0.00s: zero black flash, zero ease-out braking." : "观察视频播放至最后一秒跳回第零秒的瞬间：几乎察觉不到任何黑场跳变或节奏刹车。"}</p>
          </div>
        </div>
      `;
    },

    vol05_ma: (DATA, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Closing Stillness (Ma) as Time Developer: 17%–43% of Total Runtime" : "作为“时间显影液”的结尾静默：五片尾段留白占比（17%–43%）"}</h4>
          <p class="exhibit-sub">${en ? "Dark / terracotta right segments show each film's calm closing stillness, giving the viewer's memory room to develop the preceding rapid montage." : "深色/陶土段代表结尾低切换静默落版区间，让前段高速曝光的数十种档案在脑海里完成显影。"}</p>
        </div>
      </div>
      <svg class="editorial-svg" viewBox="0 0 760 175">
        ${DATA.films
          .map((f, idx) => {
            const y = 10 + idx * 33;
            const totalW = 475;
            const activeW = totalW * (1 - f.silence_pct / 100);
            const silentW = totalW * (f.silence_pct / 100);
            return `
              <text x="0" y="${y + 14}" fill="var(--ink)" font-size="13" font-weight="500">${f.name}</text>
              <rect x="115" y="${y}" width="${activeW.toFixed(1)}" height="19" rx="2" fill="var(--chart-bar-muted)" />
              <rect x="${(115 + activeW + 2).toFixed(1)}" y="${y}" width="${(silentW - 2).toFixed(1)}" height="19" rx="2" fill="${f.silence_pct > 35 ? "var(--accent)" : "var(--ink)"}" />
              <text x="${115 + totalW + 12}" y="${y + 14}" fill="var(--ink-2)" font-size="12" class="svg-mono">${en ? `Closing Ma ${f.silence_pct}%` : `结尾留白 ${f.silence_pct}%`}</text>
            `;
          })
          .join("")}
      </svg>
    `,

    /* ==================== VOL 06 · 音乐声景与视听对位 ==================== */
    vol06_soundboard: (DATA, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Interactive Organic Soundscape Listening Room" : "五支原片有机声景对照试听台"}</h4>
          <p class="exhibit-sub">${en ? "Click 'Listen' on any row to hear the live choir, charcoal scratching, wood marimba, morning birdsong, and paper turns alongside the analysis." : "点击任意影片右侧「开启声音」即可边读声景分析、边实时听见人声吟唱、炭笔砂砾、木琴脚步与清晨鸟鸣。"}</p>
        </div>
      </div>
      <div class="sound-list">
        ${DATA.films
          .map(
            (f) => `
            <div class="sound-row" data-sound-row="${f.key}" data-lang="${en ? "en" : "zh"}">
              <video class="sound-thumb-video" src="media/videos/${f.key}.mp4" poster="media/posters/${f.key}.webp" loop muted playsinline preload="none"></video>
              <div>
                <div class="pure-tile-cap" style="margin:0 0 0.25rem;">${f.name} · <span class="pure-tile-meta" style="display:inline;">${en ? `Harmonic/Percussive ${f.harmonic} · Sync ${f.sync}` : `谐波/打击乐 ${f.harmonic} · 音画同步 ${f.sync}`}</span></div>
                <p style="font-family:var(--font-serif);font-size:0.92rem;line-height:1.65;color:var(--ink-3);margin:0;">${f.sound_desc}</p>
              </div>
              <button type="button" class="text-btn sound-play-btn" data-sound-key="${f.key}">${en ? "Listen" : "开启声音"}</button>
            </div>`
          )
          .join("")}
      </div>
    `,

    vol06_ostinato: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Minimalist Ostinato Layering Inside a 15-Second Canvas" : "十五秒里的极简积木叠层法（Ostinato Layering）"}</h4>
          <p class="exhibit-sub">${en ? "The 4–8 note core motif never changes; adding one acoustic voice every 3–4 seconds builds symphonic weight from zero." : "主旋律动机从头到尾不变，仅靠每隔三四秒多叠进一件有机原声乐器，即撑出宏大交响纵深。"}</p>
        </div>
      </div>
      <svg class="editorial-svg" viewBox="0 0 760 128">
        <text x="0" y="25" fill="var(--ink)" font-size="12.5" font-weight="500">${en ? "0–4s Pulse" : "0–4s 轻量底线"}</text>
        <rect x="130" y="10" width="600" height="20" rx="2" fill="var(--chart-bar-muted)" />
        <text x="142" y="24" fill="var(--ink-2)" font-size="11.5">${en ? "4–8 note motif (vocal pulse / solo marimba / natural birdsong & page turns)" : "4–8 音符周期动机（轻声吟唱 / 木琴独奏 / 真实鸟鸣与翻页拟音）"}</text>

        <text x="0" y="61" fill="var(--ink)" font-size="12.5" font-weight="500">${en ? "4–9s Anchor" : "4–9s 地面重心"}</text>
        <rect x="290" y="46" width="440" height="20" rx="2" fill="var(--ink-3)" opacity="0.55" />
        <text x="302" y="60" fill="var(--bg)" font-size="11.5">${en ? "Warm cello / low root pedal enters to ground the frame" : "加入大提琴 / 温厚低音根音垫底"}</text>

        <text x="0" y="97" fill="var(--accent-cta)" font-size="12.5" font-weight="600">${en ? "9–15s Bloom" : "9–15s 织体盛开"}</text>
        <rect x="460" y="82" width="270" height="20" rx="2" fill="var(--accent)" />
        <text x="472" y="96" fill="#FAF9F5" font-size="11.5">${en ? "Upper strings / choir + Major 7th shimmer" : "高八度弦乐 / 群声合唱 + 温暖大七度余味"}</text>
        <line x1="130" y1="116" x2="730" y2="116" stroke="var(--chart-baseline)" stroke-width="0.9" />
      </svg>
    `,

    vol06_counterpoint: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Two Audiovisual Counterpoint Arcs: Sudden Clearing (Opus 5.5) vs. Delayed Bloom (Sonnet 5.5)" : "两种高级音画错位曲线：繁华骤歇（Opus 5.5）vs 停画后独自盛开（Sonnet 5.5）"}</h4>
          <p class="exhibit-sub">${en ? "Solid charcoal line traces visual cut activity; dashed terracotta line traces musical RMS energy." : "深炭实线为画面切速活跃度，陶土橙虚线为音乐能量包络。"}</p>
        </div>
      </div>
      <div class="grid-2">
        <svg class="editorial-svg" viewBox="0 0 360 150">
          <text x="0" y="14" fill="var(--ink)" font-size="12" font-weight="600">${en ? "Pattern A · Opus 5.5 (Sudden Clearing)" : "模式 A · Opus 5.5（繁华骤歇只留孤音）"}</text>
          <path d="M20,108 C80,96 150,70 230,36 L242,116 L340,118" fill="none" stroke="var(--ink)" stroke-width="1.6" />
          <path d="M20,112 C90,102 170,66 238,32 L252,102 L340,116" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="5 4" />
          <circle cx="238" cy="32" r="3.5" fill="var(--accent)" />
          <text x="246" y="36" fill="var(--accent-cta)" font-size="10.5">${en ? "15.6s peak → drop" : "15.6s 达峰后骤空"}</text>
          <line x1="20" y1="126" x2="340" y2="126" stroke="var(--chart-baseline)" stroke-width="0.85" />
          <text x="20" y="142" fill="var(--ink-muted)" font-size="10.5">0s</text>
          <text x="340" y="142" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">${en ? "20s lone voice" : "20s 静默落版"}</text>
        </svg>
        <svg class="editorial-svg" viewBox="0 0 360 150">
          <text x="0" y="14" fill="var(--ink)" font-size="12" font-weight="600">${en ? "Pattern B · Sonnet 5.5 (Delayed Bloom)" : "模式 B · Sonnet 5.5（画先停步，乐晚 2.45s 盛开）"}</text>
          <path d="M20,90 C70,60 140,48 195,52 L212,118 L340,118" fill="none" stroke="var(--ink)" stroke-width="1.6" />
          <path d="M20,112 C90,106 165,92 212,72 C245,56 268,30 282,32 C305,35 322,78 340,98" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-dasharray="5 4" />
          <circle cx="282" cy="32" r="3.5" fill="var(--accent)" />
          <text x="205" y="42" fill="var(--accent-cta)" font-size="10.5">${en ? "Peaks +2.45s after still" : "静止 2.45s 后达峰"}</text>
          <line x1="20" y1="126" x2="340" y2="126" stroke="var(--chart-baseline)" stroke-width="0.85" />
          <text x="20" y="142" fill="var(--ink-muted)" font-size="10.5">0s</text>
          <text x="340" y="142" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">${en ? "13.3s warm chord" : "13.3s 弦乐满溢"}</text>
        </svg>
      </div>
    `,

    /* ==================== VOL 07 · 排版、符号与字体谱系 ==================== */
    vol07_endcards: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Five Closing Endcards: Signing Like a Quiet Ex-Libris Colophon" : "五支短片的尾帧落版指纹：如藏书票般退后一步"}</h4>
          <p class="exhibit-sub">${en ? "The mark never overpowers the atmosphere, resting quietly in warm ivory or charcoal across horizon, cupola, sky, linen, and graph paper." : "标识均不压倒背景空间呼吸，以温柔纸白或深炭落定于行星蓝弧、舷窗、晴空或方格稿纸之上。"}</p>
        </div>
      </div>
      <div class="grid-5">
        <div class="pure-tile"><img src="media/frames/opus55_endcard.webp" alt="Opus 5.5 endcard" data-zoom="media/frames/opus55_endcard.webp" /><div class="pure-tile-cap">Opus 5.5</div></div>
        <div class="pure-tile"><img src="media/frames/sonnet55_endcard.webp" alt="Sonnet 5.5 endcard" data-zoom="media/frames/sonnet55_endcard.webp" /><div class="pure-tile-cap">Sonnet 5.5</div></div>
        <div class="pure-tile"><img src="media/frames/fable52_endcard.webp" alt="Fable 5.2 endcard" data-zoom="media/frames/fable52_endcard.webp" /><div class="pure-tile-cap">Fable 5.2</div></div>
        <div class="pure-tile"><img src="media/frames/fable5_terracotta_end.webp" alt="Fable 5 terracotta" data-zoom="media/frames/fable5_terracotta_end.webp" /><div class="pure-tile-cap">${en ? "Fable 5 Linen" : "Fable 5 陶土"}</div></div>
        <div class="pure-tile"><img src="media/frames/fable5_graph_claude.webp" alt="Fable 5 graph" data-zoom="media/frames/fable5_graph_claude.webp" /><div class="pure-tile-cap">${en ? "Fable 5 Paper" : "Fable 5 稿纸"}</div></div>
      </div>
    `,

    vol07_horizon: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Type Growing Out of Form: Opus 5.5 Horizon Typography Relay" : "字随物形：Opus 5.5 地平线文字接力实帧"}</h4>
          <p class="exhibit-sub">${en ? "All three phrases stay anchored to the physical crest around y = 48%, reading as lead type rising directly from planet, lace, and stem." : "三组短语死死咬住画面中线约 48% 的物理隆起边界，宛如铅字直接从星球大气、蕾丝与植物茎壁里生长出来。"}</p>
        </div>
      </div>
      <div class="grid-3">
        <div class="pure-tile"><img src="media/frames/opus55_theres_arc.webp" alt="There's" data-zoom="media/frames/opus55_theres_arc.webp" /><div class="pure-tile-cap">${en ? "There's (5 shots)" : "There's（5 镜起势）"}</div><div class="pure-tile-meta">${en ? "Rests on dawn atmosphere" : "贴合晨昏弧线"}</div></div>
        <div class="pure-tile"><img src="media/frames/opus55_white_lace.webp" alt="more to" data-zoom="media/frames/opus55_white_lace.webp" /><div class="pure-tile-cap">${en ? "more to (5 shots)" : "more to（5 镜递进）"}</div><div class="pure-tile-meta">${en ? "Follows lace embroidery edge" : "贴合蕾丝织体边缘"}</div></div>
        <div class="pure-tile"><img src="media/frames/opus55_plant_stem.webp" alt="discover" data-zoom="media/frames/opus55_plant_stem.webp" /><div class="pure-tile-cap">${en ? "discover (13 shots)" : "discover（13 镜爆发）"}</div><div class="pure-tile-meta">${en ? "Surges over vascular ridge" : "贴合维管束弧脊"}</div></div>
      </div>
    `,

    vol07_type_lab: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Live Browser Type Specimen: Wide Editorial Serif vs. Narrow Didone / CJK Adaptation" : "原生活体字体标本对照：编辑部正文衬线 vs 窄体时尚衬线 / 思源宋体 vs 仿宋"}</h4>
          <p class="exhibit-sub">${en ? "Rendered live in native browser vector fonts to inspect counter width, stroke contrast, and cross-script harmony directly." : "全部由浏览器真实矢量字库实时渲染，直接肉眼分辨字怀宽窄、笔画反差与中文去政务化差异。"}</p>
        </div>
      </div>
      <div class="type-compare-grid" style="margin-bottom: 1.25rem;">
        <div class="type-specimen-panel">
          <div class="pure-tile-meta" style="color:var(--accent-cta);">${en ? "Correct · Wide Editorial Text Serif (Newsreader / Source Serif 4)" : "推荐 · 宽怀编辑部正文衬线（Newsreader / Source Serif 4）"}</div>
          <div class="specimen-big-editorial">There's more to discover.</div>
          <div class="pure-tile-meta">${en ? "High x-height (0.537) · wide open counters · gentle 2.5:1 contrast · -0.02em tracking" : "高 x 字高（0.537）· 宽阔字怀 · 温和对比 2.5:1 · 微负字距 -0.02em"}</div>
        </div>
        <div class="type-specimen-panel">
          <div class="pure-tile-meta">${en ? "Common Trap · Narrow High-Contrast Didone Display Serif" : "误区 · 窄体高反差时尚展示字（Didone / 极细发丝系）"}</div>
          <div class="specimen-big-didone">There's more to discover.</div>
          <div class="pure-tile-meta">${en ? "Hairline horizontals fracture under video compression and carry a luxury-fashion tone" : "极细横线在缩放与视频压缩下易断裂闪烁，气质偏时装海报而非学术专著"}</div>
        </div>
      </div>
      <div class="type-compare-grid">
        <div class="type-specimen-panel">
          <div class="pure-tile-meta" style="color:var(--accent-cta);">${en ? "CJK Pairing · Modern Editorial Songti (Noto Serif SC, +0.025em)" : "推荐 · 中文现代正文宋体（Noto Serif SC · 字距 +0.025em）"}</div>
          <div class="specimen-cn-editorial">字体不是写在银幕上的字幕，而是印在纸纤维上的思想铅字。</div>
          <div class="pure-tile-meta">${en ? "Balanced inner counters and sturdy weight matching Western editorial serifs" : "中宫舒展、笔画温厚，与西文编辑部衬线达成同等视觉重量"}</div>
        </div>
        <div class="type-specimen-panel">
          <div class="pure-tile-meta">${en ? "CJK Trap · Bureaucratic Thin FangSong" : "误区 · 传统公文细仿宋（FangSong）"}</div>
          <div class="specimen-cn-fangsong">字体不是写在银幕上的字幕，而是印在纸纤维上的思想铅字。</div>
          <div class="pure-tile-meta">${en ? "Overly frail strokes evoke administrative decrees rather than humane monographs" : "笔画过细偏冷硬，极易带出行政文书的刻板威仪感"}</div>
        </div>
      </div>
    `,

    /* ==================== VOL 08 · 叙事诗学与人文哲学 ==================== */
    vol08_tensions: (_D, en) => `
      <div class="exhibit-header"><div><h4 class="exhibit-title">${en ? "Four Productive Tensions Beneath the Quiet Aesthetic" : "支撑整套美学克制感的四重核心张力"}</h4></div></div>
      <div class="tension-grid">
        <div class="tension-item">
          <div class="tension-poles">${en ? "1. Ambition of Discovery × Discipline of Measurement" : "1. 发现的野心 × 测量的戒惧"}</div>
          <p class="tension-desc">${en ? "The verb 'discover' commands 13 surging cuts, yet calipers, contours, and crosshairs remind us discovery begins with measuring accurately." : "discover 吃下全片最密十三镜，但游标、等高线与准星反复提醒：探索的前提是看清与测准。"}</p>
        </div>
        <div class="tension-item">
          <div class="tension-poles">${en ? "2. Frontier Capability × Clear Guardrails" : "2. 前沿能力 × 安全护栏"}</div>
          <p class="tension-desc">${en ? "Mythos probes capability frontiers while Fable enters public view through safety classifiers — echoed by Fable 5.1's bounded optical oculus." : "Mythos 探索边界，Fable 携带清晰护栏步入公众视野——正如 Fable 5.1 清晰而有边界的光学目镜。"}</p>
        </div>
        <div class="tension-item">
          <div class="tension-poles">${en ? "3. Human as Author × Tool Receding" : "3. 人是作者 × 工具退后"}</div>
          <p class="tension-desc">${en ? "Zero close-up faces and zero humanoid robots across all five films; the tool recedes to a quiet closing colophon." : "全系列零人脸特写、零金属机器人；工具隐身画外，仅在末尾如一方藏书票轻轻落款。"}</p>
        </div>
        <div class="tension-item">
          <div class="tension-poles">${en ? "4. Keep Thinking × Agentic Action" : "4. 保持思考 × 代理执行"}</div>
          <p class="tension-desc">${en ? "Even as systems take on coding and autonomous execution, humans remain the ones framing questions and owning judgment." : "即便系统承接大量编码与执行，人依然是最后的提问者与判断者。"}</p>
        </div>
      </div>
    `,

    vol08_hands: (_D, en) => `
      <div class="exhibit-header">
        <div>
          <h4 class="exhibit-title">${en ? "Faceless Creation: The Only Two Scales of Human Presence Across All Five Films" : "无脸的造物：全系列仅有的两种人类现身尺度"}</h4>
          <p class="exhibit-sub">${en ? "Left pair: close-up working hands in Sonnet 5.5. Right pair: tiny distant walkers traversing vast horizons in Fable 5.2." : "左两帧为 Sonnet 5.5 正在动手的近距双手，右两帧为 Fable 5.2 站在广袤地平线上的极小远影。"}</p>
        </div>
      </div>
      <div class="grid-4">
        <div class="pure-tile"><img src="media/frames/sonnet55_charcoal_hand.webp" alt="Charcoal hand" data-zoom="media/frames/sonnet55_charcoal_hand.webp" /><div class="pure-tile-cap">${en ? "Hand Sketching with Charcoal" : "握炭笔起稿的双手"}</div><div class="pure-tile-meta">Sonnet 5.5</div></div>
        <div class="pure-tile"><img src="media/frames/sonnet55_compass_hand.webp" alt="Compass hand" data-zoom="media/frames/sonnet55_compass_hand.webp" /><div class="pure-tile-cap">${en ? "Hand Setting Metal Compass" : "校准金属圆规的手"}</div><div class="pure-tile-meta">Sonnet 5.5</div></div>
        <div class="pure-tile"><img src="media/frames/fable52_lone_walker.webp" alt="Lone walker" data-zoom="media/frames/fable52_lone_walker.webp" /><div class="pure-tile-cap">${en ? "Lone Horizon Traveler" : "蓝色弧面孤身行者"}</div><div class="pure-tile-meta">Fable 5.2</div></div>
        <div class="pure-tile"><img src="media/frames/fable52_dune_pair.webp" alt="Dune pair" data-zoom="media/frames/fable52_dune_pair.webp" /><div class="pure-tile-cap">${en ? "Distant Walkers on Dune" : "沙丘脊线双人远影"}</div><div class="pure-tile-meta">Fable 5.2</div></div>
      </div>
    `,
  };

  function bindExhibitInteractions(root, DATA, en) {
    root.querySelectorAll(".hardcut-card").forEach((card) => {
      const btn = card.querySelector(".hc-sim-btn");
      const wrap = card.querySelector(".hardcut-pair");
      const imgA = card.dataset.a;
      const imgB = card.dataset.b;
      let timer = null;
      let showingA = true;

      btn.addEventListener("click", () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
          wrap.className = "hardcut-pair";
          wrap.innerHTML = `<img src="${imgA}" alt="A" /><img src="${imgB}" alt="B" />`;
          btn.textContent = en ? "Simulate 0-frame cut" : "模拟 0 帧硬切";
          return;
        }
        wrap.className = "hardcut-single";
        wrap.innerHTML = `<img class="hardcut-sim-img" src="${imgA}" alt="Hard-cut preview" />`;
        const simImg = wrap.querySelector("img");
        btn.textContent = en ? "Stop simulation" : "停止模拟";
        timer = setInterval(() => {
          showingA = !showingA;
          simImg.src = showingA ? imgA : imgB;
        }, 420);
      });
    });

    const loopTabs = root.querySelectorAll("#loopTabs .film-tab");
    if (loopTabs.length) {
      const lv = root.querySelector("#loopVideo");
      const li = root.querySelector("#loopInfo");
      const lLast = root.querySelector("#loopLastImg");
      const lFirst = root.querySelector("#loopFirstImg");
      loopTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          const f = DATA.films.find((x) => x.key === btn.dataset.loopFilm);
          if (!f) return;
          loopTabs.forEach((b) => b.classList.toggle("active", b === btn));
          lv.src = `media/videos/${f.key}.mp4`;
          lv.poster = `media/posters/${f.key}.webp`;
          lv.play().catch(() => {});
          li.textContent = `${f.loop_type} · ${en ? "Seam MAE" : "跨缝帧差 MAE"} = ${f.mae}`;
          lLast.src = `media/frames/${f.key}_last.webp`;
          lFirst.src = `media/frames/${f.key}_first.webp`;
        });
      });
    }

    const soundBtns = root.querySelectorAll(".sound-play-btn");
    soundBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const row = btn.closest(".sound-row");
        const vid = row.querySelector("video");
        const isPlayingUnmuted = !vid.paused && !vid.muted;
        root.querySelectorAll(".sound-row").forEach((r) => {
          const v = r.querySelector("video");
          v.muted = true;
          v.pause();
          r.querySelector(".sound-play-btn").textContent = en ? "Listen" : "开启声音";
        });
        if (!isPlayingUnmuted) {
          vid.muted = false;
          vid.play().catch(() => {});
          btn.textContent = en ? "Mute" : "暂停静音";
        }
      });
    });
  }

  window.mountResearchExhibits = function (root, DATA, lang) {
    const en = lang === "en";
    root.querySelectorAll(".exhibit-mount").forEach((el) => {
      const id = el.dataset.exhibit;
      const fn = BUILDERS[id];
      if (fn) {
        el.innerHTML = fn(DATA, en);
      } else {
        el.remove();
      }
    });
    bindExhibitInteractions(root, DATA, en);
  };
})();
