/* ============================================================
 * 奶炎·奶破苍穹 —— Q版对话小游戏 · 引擎
 * ============================================================ */
(function () {
  'use strict';

  const SAVE_KEY = 'naiyan_dp_save_v2';
  const ENDING_KEY = 'naiyan_endings_v1';

  /* ---------- 可调参数 ---------- */
  const CONFIG = {
    typeSpeed: 28,        // 打字机速度（毫秒/字）
    tierNormal: 85,       // 普通结局奶气门槛
    tierPerfect: 110,     // 完美结局奶气门槛
    autoDelay: 1600       // 自动播放停留时长（毫秒）
  };

  /* ---------- 状态 ---------- */
  const state = {
    douqi: 10,
    charm: 10,
    fun: 5,
    scene: null,
    chapter: '序章 · 废物少爷',
    choices: 0,
    startedAt: Date.now()
  };

  let typing = false;
  let typeTimer = null;
  let currentChoices = null;
  let historyLog = [];
  let muted = false;  // 仅控制打字音效和按钮音效（Web Audio beep），不影响角色语音
  let audioCtx = null;
  let bgmEnabled = localStorage.getItem('naiyan_bgm_enabled') !== '0';
  let bgmVolume = Number(localStorage.getItem('naiyan_bgm_volume') || 10);
  // 用新 key 强制语音默认开启（v2：修复音效静音按钮误杀语音的旧版本）
  let voiceEnabled = localStorage.getItem('naiyan_voice_enabled_v2') !== '0';
  let voiceVolume = Number(localStorage.getItem('naiyan_voice_volume_v2') || 80);

  /* ---------- 工具 ---------- */
  const $ = (sel) => document.querySelector(sel);

  function beep(freq, dur, type, gainV, when) {
    if (muted) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime + (when || 0);
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(gainV || 0.06, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + dur + 0.05);
    } catch (e) { /* 音频不可用时静默 */ }
  }

  const sfx = {
    click: () => beep(660, 0.08, 'square', 0.04),
    text: () => beep(880, 0.05, 'sine', 0.02),
    choice: () => { beep(523, 0.09, 'sine', 0.05); beep(784, 0.12, 'sine', 0.05, 0.08); },
    levelup: () => { [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.14, 'triangle', 0.05, i * 0.09)); },
    ending: () => { [392, 523, 659, 784].forEach((f, i) => beep(f, 0.4, 'triangle', 0.05, i * 0.16)); }
  };

  /* ---------- 角色语音（预生成神经音色音频）---------- */
  // 每个对话节点的配音已用微软 Edge 神经 TTS 预生成为 mp3，按节点 id 命名：assets/voice/{id}.mp3
  // 角色音色：奶炎=云希(少年男声)、药老=云扬(中年男声)、奶兰嫣然=晓伊(少女)、奶薰儿/奶杜莎=晓晓(女声，调节语速音调)、旁白=云健(沉稳男声)
  const VOICE_DIR = 'assets/voice/';
  const voiceEl = new Audio();
  voiceEl.preload = 'auto';
  let voiceFade = null;

  function fadeOutVoice(ms) {
    clearInterval(voiceFade);
    const from = voiceEl.volume;
    const steps = Math.max(1, Math.round((ms || 140) / 25));
    let i = 0;
    voiceFade = setInterval(() => {
      i++;
      voiceEl.volume = Math.max(0, from * (1 - i / steps));
      if (i >= steps) {
        clearInterval(voiceFade);
        voiceEl.pause();
        voiceEl.currentTime = 0;
      }
    }, 25);
  }

  function setVoiceFile(nodeId) {
    if (!voiceEnabled) { stopSpeak(); return; }
    if (!voiceEl.paused) fadeOutVoice(120);
    voiceEl.pause();
    voiceEl.currentTime = 0;
    voiceEl.src = VOICE_DIR + nodeId + '.mp3';
    voiceEl.volume = 0;
    voiceEl.play().then(() => {
      clearInterval(voiceFade);
      const target = voiceVolume / 100;
      let v = 0;
      voiceFade = setInterval(() => {
        v = Math.min(target, v + Math.max(0.02, target / 6));
        voiceEl.volume = v;
        if (v >= target) clearInterval(voiceFade);
      }, 30);
    }).catch(() => { /* 无音频或未交互时静默 */ });
  }

  function stopSpeak() {
    clearInterval(voiceFade);
    voiceEl.pause();
    voiceEl.currentTime = 0;
  }

  function testVoice() {
    if (!voiceEnabled) { voiceEnabled = true; updateVoiceUi(); }
    voiceEl.pause();
    voiceEl.currentTime = 0;
    voiceEl.src = VOICE_DIR + 'n1.mp3';
    voiceEl.volume = voiceVolume / 100;
    voiceEl.play().then(() => toast('✓ 正在播放奶炎的声音…')).catch(e => toast('✗ 播放失败：' + e.message));
  }

  /* ---------- 语音开关 UI ---------- */
  function updateVoiceUi() {
    const label = voiceEnabled ? '🗣 语音开' : '🗣 语音关';
    const el1 = $('#btn-title-voice');
    const el2 = $('#btn-menu-voice');
    if (el1) el1.textContent = label;
    if (el2) el2.textContent = label;
    const vol = $('#voice-volume');
    if (vol) vol.value = voiceVolume;
  }

  function toggleVoice() {
    voiceEnabled = !voiceEnabled;
    localStorage.setItem('naiyan_voice_enabled_v2', voiceEnabled ? '1' : '0');
    if (!voiceEnabled) stopSpeak();
    updateVoiceUi();
  }

  /* ---------- 背景音乐 ---------- */
  function updateBgmUi() {
    const label = bgmEnabled ? '🎵 音乐开' : '🎵 音乐关';
    $('#btn-title-bgm').textContent = label;
    $('#btn-menu-bgm').textContent = label;
    $('#bgm-volume').value = bgmVolume;
  }

  function ensureBgm() {
    if (!bgmEnabled) return;
    const audio = $('#bgm');
    audio.volume = bgmVolume / 100;
    const p = audio.play();
    if (p && p.catch) p.catch(() => { /* 等待下一次用户交互 */ });
  }

  function toggleBgm() {
    bgmEnabled = !bgmEnabled;
    localStorage.setItem('naiyan_bgm_enabled', bgmEnabled ? '1' : '0');
    if (bgmEnabled) ensureBgm();
    else $('#bgm').pause();
    updateBgmUi();
  }

  /* ---------- 立绘管理 ---------- */
  const stage = { left: null, right: null };

  function charEl(charId) {
    const el = document.createElement('div');
    el.className = 'char';
    el.dataset.char = charId;
    const conf = CHARACTERS[charId];
    if (conf.img) {
      el.classList.add('is-img');
      el.innerHTML = '<img src="' + conf.img + '" alt="' + conf.name + '" />';
    } else {
      el.innerHTML = conf.svg;
    }
    el.style.setProperty('--char-color', conf.color);
    return el;
  }

  function renderCast(showList) {
    const want = { left: null, right: null };
    (showList || []).forEach(c => { want[c.side] = c; });

    ['left', 'right'].forEach(side => {
      const holder = side === 'left' ? $('#char-left') : $('#char-right');
      const cur = stage[side];
      const next = want[side];

      if (!next) {
        if (cur) {
          holder.querySelector('.char')?.classList.add('char-exit');
          setTimeout(() => { holder.innerHTML = ''; }, 320);
          stage[side] = null;
        }
        return;
      }
      if (!cur || cur.id !== next.id) {
        holder.innerHTML = '';
        const el = charEl(next.id);
        el.classList.add('char-enter');
        holder.appendChild(el);
        stage[side] = next;
        if (next.act) playAct(side, next.act);
      } else {
        stage[side] = next;
        if (next.act) playAct(side, next.act);
      }
    });
  }

  function playAct(side, act) {
    const holder = side === 'left' ? $('#char-left') : $('#char-right');
    const el = holder.querySelector('.char');
    if (!el) return;
    el.classList.remove('act-bounce', 'act-shake');
    void el.offsetWidth; // 重置动画
    el.classList.add('act-' + act);
    setTimeout(() => el.classList.remove('act-bounce', 'act-shake'), 900);
  }

  /* ---------- 背景 ---------- */
  const bgCache = {};
  function preloadBackgrounds() {
    Object.keys(BACKGROUNDS).forEach(k => {
      const img = new Image();
      bgCache[k] = img;
      img.src = BACKGROUNDS[k].src;
    });
  }

  function setBackground(key) {
    const conf = BACKGROUNDS[key];
    if (!conf) return; // 无背景配置时保留当前画面，避免闪成纯色
    const layer = $('#bg-layer');
    $('#stage').classList.toggle('scene-art', !!conf.integrated);
    layer.style.background = conf.fallback || 'linear-gradient(180deg,#241a3d,#3d2a66)';
    layer.style.opacity = '0';
    setTimeout(() => layer.style.opacity = '1', 60);

    const img = $('#bg-img');
    if (!conf.src) { img.removeAttribute('src'); img.style.display = 'none'; return; }
    img.style.display = '';
    const cached = bgCache[key];
    const apply = () => { img.src = conf.src; };
    if (cached && cached.complete && cached.naturalWidth > 0) {
      apply();
    } else {
      const probe = cached || new Image();
      probe.onload = () => { if (probe === cached || bgCache[key] === probe) apply(); };
      probe.onerror = () => { img.removeAttribute('src'); img.style.display = 'none'; };
      probe.src = conf.src;
      if (!bgCache[key]) bgCache[key] = probe;
    }
  }

  /* ---------- 对话框 / 打字机 ---------- */
  function startTyping(text) {
    const box = $('#dialog-text');
    box.textContent = '';
    typing = true;
    let i = 0;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      box.textContent += text[i++];
      if (i % 3 === 0) sfx.text();
      if (i >= text.length) finishTyping();
    }, CONFIG.typeSpeed);
  }

  function finishTyping() {
    clearInterval(typeTimer);
    typeTimer = null;
    typing = false;
    const node = SCENES[state.scene];
    if (node && typeof node.text === 'string') $('#dialog-text').textContent = node.text;
    $('#dialog-hint').classList.add('visible');
    scheduleAuto();
  }

  /* ---------- 场景渲染 ---------- */
  const FX_LABEL = { douqi: '🔥 奶气', charm: '💖 魅力', fun: '😋 快乐' };

  function floatFx(text, index) {
    const layer = $('#fx-layer');
    if (!layer) return;
    const el = document.createElement('div');
    el.className = 'float-fx';
    el.textContent = text;
    el.style.top = (30 + index * 6) + '%';
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1250);
  }

  function applyFx(fx) {
    if (!fx) return;
    const prev = state.douqi;
    let leveled = false;
    let idx = 0;
    Object.keys(fx).forEach(k => {
      if (!fx[k]) return;
      state[k] = Math.max(0, state[k] + fx[k]);
      if (k === 'douqi') leveled = true;
      floatFx((fx[k] > 0 ? '+' : '') + fx[k] + ' ' + (FX_LABEL[k] || k), idx++);
    });
    renderStats(true);
    if (leveled) sfx.levelup();
    if (prev < CONFIG.tierNormal && state.douqi >= CONFIG.tierNormal) {
      toast('🔥 奶气突破 ' + CONFIG.tierNormal + '，普通结局已开启');
    }
    if (prev < CONFIG.tierPerfect && state.douqi >= CONFIG.tierPerfect) {
      setTimeout(() => toast('🔥 奶气突破 ' + CONFIG.tierPerfect + '，完美结局已开启'), 900);
    }
  }

  function renderStats(animate) {
    const map = { douqi: '#stat-douqi', charm: '#stat-charm', fun: '#stat-fun' };
    Object.keys(map).forEach(k => {
      const el = $(map[k]);
      el.textContent = state[k];
      if (animate) {
        el.classList.remove('stat-bump');
        void el.offsetWidth;
        el.classList.add('stat-bump');
      }
    });
    const bar = $('#douqi-bar');
    const pct = Math.min(100, (state.douqi / CONFIG.tierPerfect) * 100);
    bar.style.width = pct + '%';
    bar.classList.toggle('bar-max', state.douqi >= CONFIG.tierPerfect);
    const track = $('#douqi-track');
    if (track) {
      track.title = '奶气 ' + state.douqi + ' · 普通结局 ' + CONFIG.tierNormal + ' · 完美结局 ' + CONFIG.tierPerfect;
    }
  }

  function gotoScene(id) {
    const node = SCENES[id];
    if (!node) return;

    stopSpeak();

    if (node.ending) { showEnding(node.ending); return; }

    if (node.chapter) {
      state.chapter = node.chapter;
      $('#chapter-name').textContent = node.chapter;
      flashChapter();
    }

    state.scene = id;
    currentChoices = null;
    $('#choices').innerHTML = '';
    $('#choices').classList.remove('visible');
    $('#dialog-hint').classList.remove('visible');

    // 选项节点通常不带 bg / show：此时保留当前背景与立绘，避免画面闪空
    if (node.bg) setBackground(node.bg);
    if (node.show !== undefined) renderCast(node.show);

    // 说话人高亮：非说话角色变暗（基于当前台上角色，而不是本节点的 show）
    const cast = [stage.left, stage.right].filter(Boolean);
    const spk = cast.find(c => CHARACTERS[c.id] && CHARACTERS[c.id].name === node.speaker);
    $('#char-left').classList.toggle('dimmed', !!(spk && spk.side === 'right'));
    $('#char-right').classList.toggle('dimmed', !!(spk && spk.side === 'left'));

    if (node.branch) {
      const hit = node.branch.find(b => (b.min === undefined) || state.douqi >= b.min);
      $('#dialog-text').textContent = '';
      setTimeout(() => gotoScene(hit.goto), 500);
      return;
    }

    const spkChar = spk ? CHARACTERS[spk.id] : null;
    if (node.speaker !== undefined && node.speaker !== '') {
      $('#dialog-name').textContent = node.speaker;
      $('#dialog-name').style.setProperty('--name-color', spkChar ? spkChar.color : '#ffd34d');
      $('#dialog-name').style.display = '';
    } else {
      $('#dialog-name').style.display = 'none';
    }

    const speakerName = node.speaker || '旁白';
    historyLog.push({ name: speakerName, text: node.text || '（作出选择）' });

    if (node.choices) {
      $('#dialog-text').textContent = node.text || '（奶炎陷入了沉思……）';
      $('#dialog-hint').classList.add('visible');
      currentChoices = node.choices;
      setTimeout(showChoices, 350);
    } else {
      startTyping(node.text || '');
      setVoiceFile(id);
    }
  }

  function showChoices() {
    const wrap = $('#choices');
    wrap.innerHTML = '';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', '剧情选项');
    currentChoices.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.setAttribute('aria-label', '选项 ' + (idx + 1) + '：' + c.t);
      btn.innerHTML = '<span class="choice-mark" aria-hidden="true">◈</span>' + c.t;
      btn.style.animationDelay = (idx * 0.08) + 's';
      btn.addEventListener('click', (e) => { e.stopPropagation(); pickChoice(c); });
      wrap.appendChild(btn);
    });
    wrap.classList.add('visible');
    const first = wrap.querySelector('.choice-btn');
    if (first) first.focus({ preventScroll: true });
  }

  function pickChoice(c) {
    sfx.choice();
    state.choices++;
    applyFx(c.fx);
    const wrap = $('#choices');
    wrap.classList.remove('visible');
    wrap.innerHTML = '';
    currentChoices = null;
    clearTimeout(autoTimer);
    gotoScene(c.goto);
  }

  function flashChapter() {
    const el = $('#chapter-toast');
    el.textContent = state.chapter;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
  }

  function advance() {
    if (typing) { finishTyping(); sfx.click(); return; }
    if (currentChoices) return;
    stopSpeak();
    clearTimeout(autoTimer);
    const node = SCENES[state.scene];
    if (node && node.next) { sfx.click(); gotoScene(node.next); }
  }

  /* ---------- 自动播放 ---------- */
  let autoPlay = false;
  let autoTimer = null;

  function scheduleAuto() {
    clearTimeout(autoTimer);
    if (!autoPlay) return;
    autoTimer = setTimeout(() => {
      if (!autoPlay || currentChoices) return;
      if (!$('#game-screen').classList.contains('active')) return;
      if (typing) finishTyping();
      else advance();
    }, CONFIG.autoDelay);
  }

  function toggleAuto() {
    autoPlay = !autoPlay;
    const btn = $('#btn-menu-auto');
    if (btn) {
      btn.classList.toggle('active', autoPlay);
      btn.textContent = autoPlay ? '⏸ 自动' : '⏩ 自动';
      btn.setAttribute('aria-pressed', autoPlay ? 'true' : 'false');
    }
    if (autoPlay) { toast('自动播放已开启（遇到选项会暂停）'); scheduleAuto(); }
    else { clearTimeout(autoTimer); toast('自动播放已关闭'); }
  }

  /* ---------- 结局 ---------- */
  const ENDING_KEYS = ['perfect', 'normal', 'funny'];

  function loadCollection() {
    try {
      const arr = JSON.parse(localStorage.getItem(ENDING_KEY));
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function saveCollection(key) {
    const arr = loadCollection();
    if (!arr.includes(key)) arr.push(key);
    localStorage.setItem(ENDING_KEY, JSON.stringify(arr));
    return arr;
  }

  function fmtTime(ms) {
    const total = Math.max(0, Math.round(ms / 1000));
    return Math.floor(total / 60) + ' 分 ' + String(total % 60).padStart(2, '0') + ' 秒';
  }

  function showEnding(key) {
    const e = ENDINGS[key];
    sfx.ending();
    autoPlay = false;
    clearTimeout(autoTimer);
    stopSpeak();
    const autoBtn = $('#btn-menu-auto');
    if (autoBtn) {
      autoBtn.classList.remove('active');
      autoBtn.textContent = '⏩ 自动';
      autoBtn.setAttribute('aria-pressed', 'false');
    }
    state.scene = null;
    $('#game-screen').classList.remove('active');
    const end = $('#end-screen');
    end.classList.add('active');

    $('#end-title').textContent = e.title;
    $('#end-badge').textContent = e.badge;
    $('#end-text').textContent = e.text;
    $('#end-tone').style.setProperty('--tone', e.tone);

    $('#end-douqi').textContent = state.douqi;
    $('#end-charm').textContent = state.charm;
    $('#end-fun').textContent = state.fun;

    let comment = '奶炎的冒险精神可嘉！';
    if (state.fun >= 30) comment = '快乐值拉满！这趟穿越，笑点比奶气还多！';
    else if (state.charm >= 30) comment = '魅力爆棚！全大陆都被这只团子萌到了！';
    else if (state.douqi < 45) comment = '奶气不足？下次记得多做加奶气选择哦！';
    $('#end-comment').textContent = comment;

    // 结局收集与档位提示
    const got = saveCollection(key);
    const names = got.map(k => (ENDINGS[k] ? ENDINGS[k].title : k));
    $('#end-collection').textContent = '结局收集 ' + got.length + ' / ' + ENDING_KEYS.length + '　' + names.join('　·　');

    let tierTip;
    if (state.douqi >= CONFIG.tierPerfect) {
      tierTip = '奶气 ' + state.douqi + '，已达最高档结局';
    } else if (state.douqi >= CONFIG.tierNormal) {
      tierTip = '再攒 ' + (CONFIG.tierPerfect - state.douqi) + ' 点奶气即可解锁完美结局';
    } else {
      tierTip = '再攒 ' + (CONFIG.tierNormal - state.douqi) + ' 点奶气即可解锁普通结局';
    }
    $('#end-next').textContent = tierTip + ' · 共做出 ' + state.choices + ' 次选择 · 用时 ' + fmtTime(Date.now() - state.startedAt);

    // 简易彩带
    const confetti = $('#end-confetti');
    confetti.innerHTML = '';
    for (let i = 0; i < 26; i++) {
      const s = document.createElement('span');
      s.className = 'confetti-piece';
      s.style.left = Math.random() * 100 + '%';
      s.style.animationDelay = (Math.random() * 2.2) + 's';
      s.style.animationDuration = (2.4 + Math.random() * 2) + 's';
      s.style.background = ['#ffd93b', '#e5484d', '#c58bff', '#9be8dd', '#ffd34d'][i % 5];
      confetti.appendChild(s);
    }
    localStorage.removeItem(SAVE_KEY);
  }

  /* ---------- 存档 ---------- */
  function saveGame() {
    if (!state.scene) return;
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      douqi: state.douqi, charm: state.charm, fun: state.fun,
      scene: state.scene, chapter: state.chapter,
      choices: state.choices,
      elapsed: Date.now() - state.startedAt,
      history: historyLog.slice(-30)
    }));
    toast('已存档 ✓');
  }

  function loadGame() {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return false;
    try {
      const d = JSON.parse(raw);
      state.douqi = d.douqi; state.charm = d.charm; state.fun = d.fun;
      state.chapter = d.chapter || '';
      state.choices = d.choices || 0;
      state.startedAt = Date.now() - (d.elapsed || 0);
      historyLog = d.history || [];
      $('#title-screen').classList.remove('active');
      $('#end-screen').classList.remove('active');
      $('#game-screen').classList.add('active');
      $('#chapter-name').textContent = state.chapter;
      renderStats(false);
      gotoScene(d.scene);
      return true;
    } catch (e) { return false; }
  }

  function hasSave() { return !!localStorage.getItem(SAVE_KEY); }

  function newGame() {
    if (hasSave() && !window.confirm('已有存档，开始新游戏会覆盖当前进度。确定要继续吗？')) return;
    state.douqi = 10; state.charm = 10; state.fun = 5;
    state.chapter = '序章 · 废物少爷';
    state.choices = 0;
    state.startedAt = Date.now();
    historyLog = [];
    localStorage.removeItem(SAVE_KEY);
    renderStats(false);
    $('#title-screen').classList.remove('active');
    $('#end-screen').classList.remove('active');
    $('#game-screen').classList.add('active');
    $('#chapter-name').textContent = state.chapter;
    gotoScene('p1');
  }

  /* ---------- 面板 ---------- */
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.remove('show');
    void t.offsetWidth;
    t.classList.add('show');
  }

  function openHistory() {
    const list = $('#history-list');
    list.innerHTML = historyLog.length === 0
      ? '<div class="history-empty">还没有对话记录哦～</div>'
      : historyLog.map(h =>
        '<div class="history-item"><span class="h-name">' + h.name + '：</span>' + h.text + '</div>'
      ).join('');
    $('#history-panel').classList.add('open');
    list.scrollTop = list.scrollHeight;
  }

  /* ---------- 事件绑定 ---------- */
  function bind() {
    $('#bgm').volume = bgmVolume / 100;
    updateBgmUi();
    updateVoiceUi();
    $('#btn-title-bgm').addEventListener('click', toggleBgm);
    $('#btn-menu-bgm').addEventListener('click', toggleBgm);
    $('#btn-title-voice')?.addEventListener('click', toggleVoice);
    $('#btn-menu-voice')?.addEventListener('click', toggleVoice);
    $('#btn-title-testvoice')?.addEventListener('click', testVoice);
    $('#btn-menu-testvoice')?.addEventListener('click', testVoice);
    $('#bgm-volume').addEventListener('input', (e) => {
      bgmVolume = Number(e.currentTarget.value);
      $('#bgm').volume = bgmVolume / 100;
      localStorage.setItem('naiyan_bgm_volume', String(bgmVolume));
      if (bgmVolume > 0) ensureBgm();
    });
    $('#voice-volume')?.addEventListener('input', (e) => {
      voiceVolume = Number(e.currentTarget.value);
      localStorage.setItem('naiyan_voice_volume_v2', String(voiceVolume));
    });
    // 首次交互激活背景音乐
    document.addEventListener('pointerdown', () => { ensureBgm(); }, { once: true });

    $('#dialog-area').addEventListener('click', advance);
    $('#btn-new').addEventListener('click', () => { ensureBgm(); sfx.choice(); newGame(); });
    $('#btn-continue').addEventListener('click', () => { ensureBgm(); sfx.choice(); if (!loadGame()) toast('没有找到存档'); });
    $('#btn-continue').style.display = hasSave() ? '' : 'none';

    $('#btn-menu-history').addEventListener('click', openHistory);
    $('#btn-menu-save').addEventListener('click', saveGame);
    $('#btn-menu-mute').addEventListener('click', (e) => {
      muted = !muted;
      e.currentTarget.textContent = muted ? '🔇 音效关' : '🔊 音效开';
      // 音效静音不影响角色语音（语音由独立的 🗣 按钮控制）
    });
    $('#btn-menu-quit').addEventListener('click', () => {
      clearInterval(typeTimer); typing = false;
      clearTimeout(autoTimer);
      stopSpeak();
      $('#game-screen').classList.remove('active');
      $('#title-screen').classList.add('active');
      $('#btn-continue').style.display = hasSave() ? '' : 'none';
    });
    $('#history-close').addEventListener('click', () => $('#history-panel').classList.remove('open'));
    $('#btn-restart').addEventListener('click', () => {
      sfx.choice();
      $('#end-screen').classList.remove('active');
      $('#title-screen').classList.add('active');
      $('#btn-continue').style.display = hasSave() ? '' : 'none';
    });

    // 自动播放
    $('#btn-menu-auto')?.addEventListener('click', toggleAuto);

    // 窄屏功能抽屉
    const menuToggle = $('#btn-menu-toggle');
    const menuBox = $('#menu-btns');
    function closeMenu() {
      if (!menuBox || !menuBox.classList.contains('open')) return;
      menuBox.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
    menuToggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menuBox.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menuBox?.addEventListener('click', (e) => {
      if (e.target.closest('.menu-btn')) closeMenu();
    });
    document.addEventListener('click', (e) => {
      if (menuBox && menuBox.classList.contains('open') &&
          !menuBox.contains(e.target) && e.target !== menuToggle) closeMenu();
    });

    // 键盘：空格/回车推进，方向键 + 回车选择选项
    document.addEventListener('keydown', (e) => {
      if ($('#history-panel').classList.contains('open')) {
        if (e.key === 'Escape') $('#history-panel').classList.remove('open');
        return;
      }
      if (!$('#game-screen').classList.contains('active')) return;

      if (currentChoices) {
        const btns = Array.from(document.querySelectorAll('#choices .choice-btn'));
        const idx = btns.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          (btns[(idx + 1 + btns.length) % btns.length] || btns[0])?.focus();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          (btns[(idx - 1 + btns.length) % btns.length] || btns[0])?.focus();
        } else if ((e.key === 'Enter' || e.code === 'Space') &&
                   document.activeElement?.classList.contains('choice-btn')) {
          e.preventDefault();
          document.activeElement.click();
        }
        return;
      }

      if (e.code === 'Space' || e.key === 'Enter') {
        ensureBgm();
        e.preventDefault();
        advance();
      }
    });

    // 标题画面主角点击互动
    $('#title-hero').addEventListener('click', () => {
      sfx.choice();
      const img = document.querySelector('#title-hero img');
      if (img) {
        img.classList.remove('act-bounce'); void img.offsetWidth; img.classList.add('act-bounce');
      }
    });
  }

  /* ---------- 启动 ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    preloadBackgrounds();
    bind();
    $('#title-screen').classList.add('active');
  });
})();
