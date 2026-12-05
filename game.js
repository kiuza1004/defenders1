'use strict';

/**
 * ============================================================================
 * CONFIG: 모든 게임 밸런스, 직업, 스킬, 시너지, 업그레이드, 웨이브 설정 분리
 * ============================================================================
 */
const CONFIG = {
  CANVAS: {
    width: 1280,
    height: 480,
    lanes: 3,
    cols: 6,
    gridStartX: 175,
    colWidth: 106,
    laneTopY: 108,
    laneHeight: 112,
    baseLineX: 145,
    spawnX: 1215
  },

  ECONOMY: {
    initialCost: 28,
    maxCost: 50,
    costRegenPerSec: 2.2,
    initialGold: 90,
    maxPartyUnits: 10,
    retreatRefundRatio: 0.5,
    waveClearHealRatio: 0.5
  },

  BASE: {
    initialMaxHp: 500,
    upgradeHpBonus: 180,
    upgradeHealRatio: 0.42,
    upgradeCostRegenBonus: 0.08,
    upgradeMaxCostBonus: 2,
    unitCapStepLevels: 10,
    maxExtraUnits: 8
  },

  HEROES: {
    knight: {
      id: 'knight',
      name: '기사',
      role: '저지·탱커',
      emoji: '🛡️',
      color: '#3b82f6',
      cost: 12,
      maxHp: 480,
      atk: 26,
      def: 12,
      heal: 0,
      attackInterval: 1.15,
      range: 82,
      blockCount: 3,
      cleaveTargets: 1,
      critChance: 0.05,
      critMultiplier: 1.5,
      preferredCols: [4, 5, 3, 2, 1, 0]
    },
    warrior: {
      id: 'warrior',
      name: '전사',
      role: '근접·광역딜',
      emoji: '⚔️',
      color: '#ef4444',
      cost: 14,
      maxHp: 320,
      atk: 54,
      def: 6,
      heal: 0,
      attackInterval: 0.95,
      range: 148,
      blockCount: 2,
      cleaveTargets: 2,
      critChance: 0.15,
      critMultiplier: 1.6,
      preferredCols: [3, 4, 5, 2, 1, 0]
    },
    archer: {
      id: 'archer',
      name: '궁수',
      role: '원거리·치명',
      emoji: '🏹',
      color: '#22c55e',
      cost: 13,
      maxHp: 185,
      atk: 42,
      def: 2,
      heal: 0,
      attackInterval: 0.75,
      range: 370,
      blockCount: 1,
      cleaveTargets: 1,
      critChance: 0.28,
      critMultiplier: 1.7,
      preferredCols: [1, 2, 0, 3, 4, 5]
    },
    cleric: {
      id: 'cleric',
      name: '성직자',
      role: '회복·지원',
      emoji: '✨',
      color: '#eab308',
      cost: 12,
      maxHp: 220,
      atk: 24,
      def: 4,
      heal: 48,
      attackInterval: 1.2,
      range: 290,
      blockCount: 1,
      cleaveTargets: 1,
      critChance: 0.05,
      critMultiplier: 1.4,
      preferredCols: [0, 1, 2, 3, 4, 5]
    }
  },

  SKILLS: [
    {
      key: '1',
      heroId: 'knight',
      name: '절대 방벽',
      icon: '🛡️',
      cooldown: 14,
      duration: 6,
      damageReduction: 0.55,
      bonusBlock: 2,
      instantHealRatio: 0.28,
      desc: '기사 체력 회복 + 6초간 피해감소·저지+2'
    },
    {
      key: '2',
      heroId: 'warrior',
      name: '대지 분쇄',
      icon: '💥',
      cooldown: 12,
      radius: 215,
      damageMultiplier: 3.1,
      stunDuration: 1.8,
      desc: '전사 주변 광역 참격 + 1.8초 기절'
    },
    {
      key: '3',
      heroId: 'archer',
      name: '화살 폭우',
      icon: '🌧️',
      cooldown: 13,
      rangeBonus: 130,
      damageMultiplier: 2.6,
      slowDuration: 3.5,
      slowRatio: 0.45,
      maxTargetsPerArcher: 6,
      desc: '사거리 확장 일제 사격 + 적 둔화'
    },
    {
      key: '4',
      heroId: 'cleric',
      name: '천상의 축복',
      icon: '🌟',
      cooldown: 16,
      healMultiplier: 3.3,
      baseRepair: 65,
      buffDuration: 5,
      atkSpeedBonus: 0.25,
      desc: '전체 영웅 대회복 + 성문 수리 + 공속업'
    }
  ],

  SYNERGIES: [
    {
      id: 'vanguard',
      name: '🛡️⚔️ 선봉 결속',
      required: ['knight', 'warrior'],
      bonuses: { meleeHpMult: 0.2, meleeDefAdd: 5 },
      desc: '기사+전사: 근접 영웅 최대체력 +20%, 방어력 +5'
    },
    {
      id: 'strike',
      name: '⚔️🏹 화력 집중',
      required: ['warrior', 'archer'],
      bonuses: { globalAtkMult: 0.18 },
      desc: '전사+궁수: 모든 아군 공격력 +18%'
    },
    {
      id: 'templar',
      name: '🛡️✨ 성전사단',
      required: ['knight', 'cleric'],
      bonuses: { healMult: 0.25, knightBlockAdd: 1 },
      desc: '기사+성직자: 치유량 +25%, 기사 저지 수 +1'
    },
    {
      id: 'windgrace',
      name: '🏹✨ 빛의 인도',
      required: ['archer', 'cleric'],
      bonuses: { globalAtkSpeedMult: 0.15, cooldownHaste: 0.15 },
      desc: '궁수+성직자: 공격속도 +15%, 스킬 쿨타임 가속 +15%'
    },
    {
      id: 'grandparty',
      name: '👑 완전체 파티',
      required: ['knight', 'warrior', 'archer', 'cleric'],
      bonuses: { globalAtkMult: 0.15, globalHpMult: 0.15, costRegenMult: 0.25 },
      desc: '4직업 모두 배치: 공/체 +15%, 코스트 회복 +25%'
    }
  ],

  UPGRADES: {
    maxLevel: 100,
    heroBaseCost: 70,
    heroCostStep: 28,
    quadFactor: 0.035,
    hpGrowthPerLv: 0.22,
    atkGrowthPerLv: 0.22,
    healGrowthPerLv: 0.24,
    defGrowthPerLv: 2.6,
    baseUpgradeCost: 75,
    baseCostStep: 30
  },

  ENEMIES: {
    goblin: {
      id: 'goblin',
      name: '고블린 척후병',
      emoji: '👺',
      color: '#4ade80',
      radius: 17,
      maxHp: 115,
      atk: 18,
      def: 1,
      speed: 62,
      range: 28,
      attackInterval: 1.0,
      blockWeight: 1,
      baseDamage: 25,
      goldReward: 12,
      costReward: 1.2
    },
    orc: {
      id: 'orc',
      name: '오크 전사',
      emoji: '👹',
      color: '#f97316',
      radius: 21,
      maxHp: 250,
      atk: 30,
      def: 5,
      speed: 44,
      range: 32,
      attackInterval: 1.25,
      blockWeight: 1,
      baseDamage: 40,
      goldReward: 18,
      costReward: 1.6
    },
    skeleton: {
      id: 'skeleton',
      name: '해골 저격수',
      emoji: '💀',
      color: '#cbd5e1',
      radius: 18,
      maxHp: 155,
      atk: 26,
      def: 2,
      speed: 46,
      range: 215,
      attackInterval: 1.35,
      blockWeight: 1,
      baseDamage: 30,
      goldReward: 16,
      costReward: 1.5
    },
    bat: {
      id: 'bat',
      name: '그림자 박쥐',
      emoji: '🦇',
      color: '#38bdf8',
      radius: 15,
      maxHp: 135,
      atk: 24,
      def: 1,
      speed: 86,
      range: 26,
      attackInterval: 0.85,
      blockWeight: 1,
      baseDamage: 28,
      goldReward: 15,
      costReward: 1.3
    },
    golem: {
      id: 'golem',
      name: '암흑 골렘',
      emoji: '🗿',
      color: '#a855f7',
      radius: 26,
      maxHp: 640,
      atk: 46,
      def: 12,
      speed: 28,
      range: 36,
      attackInterval: 1.65,
      blockWeight: 2,
      baseDamage: 75,
      goldReward: 34,
      costReward: 2.8
    },
    darkmage: {
      id: 'darkmage',
      name: '암흑 마도사',
      emoji: '🧙',
      color: '#c084fc',
      radius: 19,
      maxHp: 240,
      atk: 42,
      def: 4,
      speed: 38,
      range: 265,
      attackInterval: 1.5,
      blockWeight: 1,
      baseDamage: 45,
      goldReward: 26,
      costReward: 2.0
    },
    berserker: {
      id: 'berserker',
      name: '혈투 광전사',
      emoji: '🐗',
      color: '#fb7185',
      radius: 22,
      maxHp: 420,
      atk: 58,
      def: 7,
      speed: 64,
      range: 32,
      attackInterval: 0.95,
      blockWeight: 1,
      baseDamage: 55,
      goldReward: 30,
      costReward: 2.2
    },
    ironknight: {
      id: 'ironknight',
      name: '흑철 중갑병',
      emoji: '🤖',
      color: '#94a3b8',
      radius: 25,
      maxHp: 880,
      atk: 56,
      def: 22,
      speed: 31,
      range: 36,
      attackInterval: 1.5,
      blockWeight: 2,
      baseDamage: 85,
      goldReward: 42,
      costReward: 3.0
    },
    boss_troll: {
      id: 'boss_troll',
      isBoss: true,
      name: '트롤 군주 크로그',
      emoji: '🧌',
      color: '#10b981',
      radius: 32,
      maxHp: 1550,
      atk: 52,
      def: 10,
      speed: 26,
      range: 44,
      attackInterval: 1.45,
      skillType: 'roar',
      skillInterval: 7.0,
      skillRadius: 175,
      skillDamage: 36,
      selfHealRatio: 0.07,
      blockWeight: 3,
      baseDamage: 180,
      goldReward: 160,
      costReward: 6.0
    },
    boss_lich: {
      id: 'boss_lich',
      isBoss: true,
      name: '사령왕 리치 로드',
      emoji: '☠️',
      color: '#8b5cf6',
      radius: 32,
      maxHp: 2150,
      atk: 58,
      def: 13,
      speed: 24,
      range: 235,
      attackInterval: 1.4,
      skillType: 'necromancy',
      skillInterval: 8.0,
      skillRadius: 230,
      allyHealRatio: 0.12,
      summonList: ['skeleton', 'bat'],
      blockWeight: 3,
      baseDamage: 220,
      goldReward: 240,
      costReward: 7.0
    },
    boss_ifrit: {
      id: 'boss_ifrit',
      isBoss: true,
      name: '화염 거신 이프리트',
      emoji: '🔥',
      color: '#f97316',
      radius: 34,
      maxHp: 3100,
      atk: 74,
      def: 18,
      speed: 25,
      range: 48,
      attackInterval: 1.45,
      skillType: 'inferno',
      skillInterval: 6.5,
      skillRadius: 215,
      skillDamage: 66,
      blockWeight: 3,
      baseDamage: 280,
      goldReward: 340,
      costReward: 8.0
    },
    boss_dragon: {
      id: 'boss_dragon',
      isBoss: true,
      name: '심연 고룡 드레드윙',
      emoji: '🐲',
      color: '#06b6d4',
      radius: 35,
      maxHp: 3800,
      atk: 82,
      def: 21,
      speed: 26,
      range: 210,
      attackInterval: 1.4,
      skillType: 'dragonBreath',
      skillInterval: 6.2,
      skillRadius: 240,
      skillDamage: 74,
      blockWeight: 3,
      baseDamage: 340,
      goldReward: 460,
      costReward: 10.0
    },
    boss_balrog: {
      id: 'boss_balrog',
      isBoss: true,
      name: '심연의 마왕 발록',
      emoji: '🐉',
      color: '#dc2626',
      radius: 36,
      maxHp: 4500,
      atk: 88,
      def: 24,
      speed: 23,
      range: 52,
      attackInterval: 1.4,
      skillType: 'apocalypse',
      skillInterval: 6.0,
      skillRadius: 220,
      skillDamage: 80,
      meteorCount: 2,
      meteorDamage: 72,
      blockWeight: 4,
      baseDamage: 400,
      goldReward: 600,
      costReward: 12.0
    }
  },

  CHAPTERS: [
    { chapter: 1, name: '변경 숲 침공', midBoss: 'boss_troll', finalBoss: 'boss_troll' },
    { chapter: 2, name: '저주받은 해골 요새', midBoss: 'boss_troll', finalBoss: 'boss_lich' },
    { chapter: 3, name: '심연의 용암 협곡', midBoss: 'boss_lich', finalBoss: 'boss_ifrit' },
    { chapter: 4, name: '칠흑의 마도 성채', midBoss: 'boss_ifrit', finalBoss: 'boss_dragon' },
    { chapter: 5, name: '강철 군단 대요새', midBoss: 'boss_dragon', finalBoss: 'boss_balrog' },
    { chapter: 6, name: '망자의 대미궁', midBoss: 'boss_lich', finalBoss: 'boss_ifrit' },
    { chapter: 7, name: '폭풍룡의 산맥', midBoss: 'boss_ifrit', finalBoss: 'boss_dragon' },
    { chapter: 8, name: '업화의 지옥문', midBoss: 'boss_dragon', finalBoss: 'boss_balrog' },
    { chapter: 9, name: '마왕성 내부 성소', midBoss: 'boss_ifrit', finalBoss: 'boss_dragon' },
    { chapter: 10, name: '심연의 왕좌 결전', midBoss: 'boss_dragon', finalBoss: 'boss_balrog' }
  ],

  WAVES: [],

  AUDIO: {
    masterVolume: 0.55,
    bgmVolume: 0.15,
    sfxVolume: 0.42,
    normalBpm: 124,
    bossBpm: 148,
    calmBpm: 88,
    minHitSfxIntervalMs: 65
  }
};

// 100단계(10장 x 10웨이브) 캠페인 데이터 생성 (매 5웨이브 중간보스, 10웨이브 대보스)
(function initHundredWaves() {
  const tacticNames = [
    '선봉 정찰대',
    '원거리 견제진',
    '중장갑 돌파군',
    '기습 강습대',
    '중간 보스전',
    '마도 포격전',
    '광전사 돌격진',
    '철벽 포위망',
    '친위대 총공세',
    '챕터 대보스전'
  ];

  for (let w = 1; w <= 100; w++) {
    const idx = w - 1;
    const chIdx = Math.floor(idx / 10);
    const stageInCh = idx % 10;
    const chapter = CONFIG.CHAPTERS[chIdx];
    const isMidBoss = w % 10 === 5;
    const isMajorBoss = w % 10 === 0;
    const isBossWave = isMidBoss || isMajorBoss;

    let pool;
    if (w <= 2) {
      pool = ['goblin', 'goblin', 'orc', 'skeleton'];
    } else if (w <= 5) {
      pool = ['goblin', 'orc', 'skeleton', 'orc', 'golem'];
    } else if (w <= 12) {
      pool = ['orc', 'skeleton', 'bat', 'bat', 'golem', 'darkmage'];
    } else if (w <= 22) {
      pool = ['bat', 'skeleton', 'golem', 'darkmage', 'berserker', 'orc'];
    } else if (w <= 40) {
      pool = ['bat', 'darkmage', 'berserker', 'golem', 'ironknight', 'berserker'];
    } else {
      pool = ['bat', 'darkmage', 'berserker', 'ironknight', 'darkmage', 'ironknight', 'berserker', 'golem'];
    }

    const totalCount = Math.min(40, 10 + Math.floor(idx * 0.28) + (isBossWave ? 3 : 0));
    const enemies = [];
    for (let i = 0; i < totalCount; i++) {
      enemies.push(pool[(i * 3 + w) % pool.length]);
    }

    let title = `${chapter.chapter}장(${w}단계) · ${chapter.name} - ${tacticNames[stageInCh]}`;
    if (isMidBoss) {
      const bId = chapter.midBoss;
      enemies.splice(Math.floor(enemies.length * 0.45), 0, bId);
      if (w >= 55) enemies.splice(Math.floor(enemies.length * 0.75), 0, 'boss_troll');
      title = `⚠️ ${chapter.chapter}장 중간보스 · ${CONFIG.ENEMIES[bId].name}`;
    } else if (isMajorBoss) {
      const bId = chapter.finalBoss;
      enemies.splice(Math.floor(enemies.length * 0.5), 0, bId);
      if (w >= 40) enemies.splice(Math.floor(enemies.length * 0.3), 0, chapter.midBoss);
      if (w === 100) {
        enemies.splice(Math.floor(enemies.length * 0.2), 0, 'boss_lich');
        enemies.splice(Math.floor(enemies.length * 0.4), 0, 'boss_ifrit');
        enemies.splice(Math.floor(enemies.length * 0.65), 0, 'boss_dragon');
        title = '🔥 제100단계 최종 결전 · 심연의 마왕 발록 & 사천왕';
      } else {
        title = `🚨 ${chapter.chapter}장 대보스 · ${CONFIG.ENEMIES[bId].name}`;
      }
    }

    const spawnInterval = Math.max(0.56, Number((1.82 - idx * 0.0125).toFixed(2)));
    const baseClear = Math.round(105 + idx * 44 + Math.pow(idx, 1.62) * 6.2);
    const clearGold = isMajorBoss ? Math.round(baseClear * 1.45) : isMidBoss ? Math.round(baseClear * 1.22) : baseClear;

    CONFIG.WAVES.push({
      wave: w,
      isBossWave,
      title,
      spawnInterval,
      clearGold,
      enemies
    });
  }
})();

/**
 * ============================================================================
 * Web Audio API 신디사이저 사운드 매니저 (외부 음원 없이 BGM + 전투 효과음 합성)
 * ============================================================================
 */
class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.noiseBuffer = null;
    this.muted = false;
    this.unlocked = false;
    this.lastSfxTime = {};
    this.bgmStep = 0;
    this.bgmTimer = 0;
    this.bgmMode = 'normal';

    try {
      this.muted = window.localStorage && window.localStorage.getItem('defenders1_muted') === '1';
    } catch (_) {
      this.muted = false;
    }
  }

  unlock() {
    if (this.muted) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-16, this.ctx.currentTime);
        compressor.knee.setValueAtTime(18, this.ctx.currentTime);
        compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
        compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
        compressor.release.setValueAtTime(0.15, this.ctx.currentTime);

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(CONFIG.AUDIO.masterVolume, this.ctx.currentTime);
        compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
        this.outputNode = compressor;
        this.noiseBuffer = this.createNoiseBuffer(0.22);
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      // 모바일 iOS/Android 무음 잠금 해제용 미세 버퍼 재생
      if (!this.unlocked && this.ctx) {
        const silentBuf = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(this.ctx.destination);
        src.start(0);
        this.unlocked = true;
      }
    } catch (_) {
      // 오디오 미지원 환경 안전 무시
    }
  }

  createNoiseBuffer(durationSec) {
    const length = Math.floor(this.ctx.sampleRate * durationSec);
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      if (window.localStorage) {
        window.localStorage.setItem('defenders1_muted', this.muted ? '1' : '0');
      }
    } catch (_) {}

    if (!this.muted) {
      this.unlock();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setValueAtTime(CONFIG.AUDIO.masterVolume, this.ctx.currentTime);
      }
      this.playTone(523.25, 659.25, 0.1, 'triangle', 0.25, 0);
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    }
    return this.muted;
  }

  canPlaySfx(tag, minIntervalMs = 0) {
    if (this.muted || !this.ctx || this.ctx.state !== 'running') return false;
    if (minIntervalMs > 0) {
      const now = performance.now();
      if (now - (this.lastSfxTime[tag] || 0) < minIntervalMs) return false;
      this.lastSfxTime[tag] = now;
    }
    return true;
  }

  playTone(startFreq, endFreq, duration, type = 'triangle', volume = 0.3, delay = 0) {
    if (this.muted || !this.ctx || !this.outputNode || this.ctx.state !== 'running') return;
    try {
      const t0 = this.ctx.currentTime + delay;
      const t1 = t0 + duration;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, startFreq), t0);
      if (endFreq && endFreq !== startFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t1);
      }

      const peak = Math.max(0.001, volume * CONFIG.AUDIO.sfxVolume);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(peak, t0 + Math.min(0.01, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, t1);

      osc.connect(gain);
      gain.connect(this.outputNode);
      osc.start(t0);
      osc.stop(t1 + 0.01);
    } catch (_) {}
  }

  playNoise(duration, filterFreq = 900, volume = 0.25, delay = 0) {
    if (this.muted || !this.ctx || !this.noiseBuffer || !this.outputNode || this.ctx.state !== 'running') return;
    try {
      const t0 = this.ctx.currentTime + delay;
      const t1 = t0 + duration;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(filterFreq, t0);

      const gain = this.ctx.createGain();
      const peak = Math.max(0.001, volume * CONFIG.AUDIO.sfxVolume);
      gain.gain.setValueAtTime(peak, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t1);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.outputNode);
      src.start(t0);
      src.stop(t1 + 0.01);
    } catch (_) {}
  }

  playSummon() {
    if (!this.canPlaySfx('summon', 40)) return;
    this.playTone(523.25, 523.25, 0.08, 'triangle', 0.35, 0);
    this.playTone(659.25, 659.25, 0.08, 'triangle', 0.35, 0.06);
    this.playTone(783.99, 880.0, 0.14, 'sine', 0.4, 0.12);
  }

  playRetreat() {
    if (!this.canPlaySfx('retreat', 40)) return;
    this.playTone(587.33, 392.0, 0.12, 'sine', 0.32, 0);
    this.playTone(392.0, 261.63, 0.14, 'triangle', 0.28, 0.08);
  }

  playMelee(isCrit = false) {
    if (!this.canPlaySfx('melee', CONFIG.AUDIO.minHitSfxIntervalMs)) return;
    this.playTone(isCrit ? 260 : 175, 58, 0.09, 'sawtooth', isCrit ? 0.42 : 0.26, 0);
    this.playNoise(0.06, isCrit ? 1800 : 950, isCrit ? 0.36 : 0.2, 0);
    if (isCrit) {
      this.playTone(987.77, 1318.5, 0.11, 'triangle', 0.35, 0.02);
    }
  }

  playArrow() {
    if (!this.canPlaySfx('arrow', CONFIG.AUDIO.minHitSfxIntervalMs)) return;
    this.playTone(740, 310, 0.065, 'triangle', 0.22, 0);
  }

  playHeal() {
    if (!this.canPlaySfx('heal', 90)) return;
    this.playTone(698.46, 880.0, 0.11, 'sine', 0.25, 0);
    this.playTone(1046.5, 1174.66, 0.14, 'sine', 0.22, 0.06);
  }

  playSkill(key) {
    if (!this.canPlaySfx(`skill_${key}`, 100)) return;
    if (key === '1') {
      // 절대 방벽
      this.playTone(261.63, 261.63, 0.28, 'triangle', 0.45, 0);
      this.playTone(392.0, 523.25, 0.3, 'triangle', 0.42, 0.05);
      this.playTone(659.25, 783.99, 0.34, 'sine', 0.4, 0.1);
    } else if (key === '2') {
      // 대지 분쇄
      this.playTone(130, 34, 0.34, 'sawtooth', 0.55, 0);
      this.playNoise(0.22, 650, 0.55, 0);
    } else if (key === '3') {
      // 화살 폭우
      for (let i = 0; i < 5; i++) {
        this.playTone(920 - i * 60, 380, 0.07, 'triangle', 0.3, i * 0.045);
      }
      this.playNoise(0.18, 1600, 0.26, 0.04);
    } else if (key === '4') {
      // 천상의 축복
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone(n, n, 0.22, 'sine', 0.36, idx * 0.055);
      });
    }
  }

  playBossShockwave() {
    if (!this.canPlaySfx('bossWave', 200)) return;
    this.playTone(105, 32, 0.42, 'sawtooth', 0.55, 0);
    this.playNoise(0.22, 520, 0.48, 0);
  }

  playBaseHit() {
    if (!this.canPlaySfx('baseHit', 120)) return;
    this.playTone(140, 44, 0.22, 'square', 0.45, 0);
    this.playNoise(0.14, 480, 0.38, 0);
  }

  playUpgrade() {
    if (!this.canPlaySfx('upgrade', 50)) return;
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((n, idx) => {
      this.playTone(n, n, 0.11, 'triangle', 0.36, idx * 0.055);
    });
  }

  playWaveStart(isBoss) {
    if (!this.canPlaySfx('waveStart', 150)) return;
    if (isBoss) {
      this.playTone(146.83, 138.59, 0.25, 'sawtooth', 0.42, 0);
      this.playTone(110.0, 98.0, 0.4, 'sawtooth', 0.48, 0.22);
    } else {
      this.playTone(293.66, 293.66, 0.14, 'triangle', 0.35, 0);
      this.playTone(440.0, 440.0, 0.26, 'triangle', 0.4, 0.13);
    }
  }

  playWaveClear() {
    if (!this.canPlaySfx('waveClear', 200)) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, n, 0.16, 'triangle', 0.4, idx * 0.08);
    });
  }

  playGameEnd(victory) {
    if (!this.canPlaySfx('gameEnd', 200)) return;
    if (victory) {
      const notes = [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5];
      const delays = [0, 0.1, 0.2, 0.32, 0.42, 0.55];
      notes.forEach((n, idx) => {
        this.playTone(n, n, idx === 5 ? 0.45 : 0.14, 'triangle', 0.45, delays[idx]);
      });
    } else {
      const notes = [440.0, 392.0, 349.23, 293.66];
      notes.forEach((n, idx) => {
        this.playTone(n, n * 0.96, 0.24, 'sawtooth', 0.34, idx * 0.16);
      });
    }
  }

  playError() {
    if (!this.canPlaySfx('error', 120)) return;
    this.playTone(190, 145, 0.09, 'sine', 0.24, 0);
  }

  updateBgm(rawDt, phase, paused, isBossWave) {
    if (this.muted || paused || phase === 'ended' || !this.ctx || this.ctx.state !== 'running') {
      return;
    }

    const nextMode = phase === 'intermission' ? 'calm' : isBossWave ? 'boss' : 'normal';
    if (nextMode !== this.bgmMode) {
      this.bgmMode = nextMode;
      this.bgmStep = 0;
    }

    const bpm =
      this.bgmMode === 'boss'
        ? CONFIG.AUDIO.bossBpm
        : this.bgmMode === 'calm'
          ? CONFIG.AUDIO.calmBpm
          : CONFIG.AUDIO.normalBpm;
    const stepDur = 60 / bpm / 2; // 8분음표 간격

    this.bgmTimer -= Math.min(rawDt, 0.1);
    if (this.bgmTimer > 0) return;
    this.bgmTimer += stepDur;

    const bgmScale = CONFIG.AUDIO.bgmVolume / Math.max(0.01, CONFIG.AUDIO.sfxVolume);

    if (this.bgmMode === 'calm') {
      const melody = [349.23, 440.0, 523.25, 440.0, 392.0, 440.0, 349.23, 0];
      const bass = [174.61, 0, 130.81, 0, 146.83, 0, 130.81, 0];
      const idx = this.bgmStep % melody.length;
      if (melody[idx] > 0) this.playTone(melody[idx], melody[idx], stepDur * 0.85, 'sine', 0.55 * bgmScale, 0);
      if (bass[idx] > 0) this.playTone(bass[idx], bass[idx], stepDur * 0.9, 'triangle', 0.5 * bgmScale, 0);
    } else if (this.bgmMode === 'boss') {
      const melody = [
        329.63, 349.23, 329.63, 0, 440.0, 392.0, 349.23, 329.63,
        493.88, 0, 440.0, 392.0, 349.23, 329.63, 293.66, 329.63
      ];
      const bass = [
        82.41, 164.81, 82.41, 164.81, 87.31, 174.61, 82.41, 164.81,
        110.0, 220.0, 98.0, 196.0, 87.31, 174.61, 82.41, 123.47
      ];
      const idx = this.bgmStep % melody.length;
      if (melody[idx] > 0) this.playTone(melody[idx], melody[idx], stepDur * 0.72, 'sawtooth', 0.45 * bgmScale, 0);
      if (bass[idx] > 0) this.playTone(bass[idx], bass[idx], stepDur * 0.75, 'triangle', 0.75 * bgmScale, 0);
    } else {
      const melody = [
        293.66, 0, 349.23, 392.0, 440.0, 0, 392.0, 349.23,
        329.63, 0, 349.23, 440.0, 523.25, 440.0, 392.0, 329.63
      ];
      const bass = [
        146.83, 146.83, 146.83, 146.83, 116.54, 116.54, 130.81, 130.81,
        174.61, 174.61, 146.83, 146.83, 110.0, 110.0, 130.81, 110.0
      ];
      const idx = this.bgmStep % melody.length;
      if (melody[idx] > 0) this.playTone(melody[idx], melody[idx], stepDur * 0.78, 'triangle', 0.65 * bgmScale, 0);
      if (bass[idx] > 0) this.playTone(bass[idx], bass[idx], stepDur * 0.8, 'sine', 0.7 * bgmScale, 0);
    }

    this.bgmStep = (this.bgmStep + 1) % 16;
  }
}

/**
 * ============================================================================
 * 게임 상태 및 유틸리티
 * ============================================================================
 */
const HERO_ORDER = ['knight', 'warrior', 'archer', 'cleric'];

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function getDistance(ax, ay, bx, by) {
  return Math.hypot(bx - ax, by - ay);
}

function getTileCenter(lane, col) {
  const x = CONFIG.CANVAS.gridStartX + col * CONFIG.CANVAS.colWidth + CONFIG.CANVAS.colWidth * 0.5;
  const y = CONFIG.CANVAS.laneTopY + lane * CONFIG.CANVAS.laneHeight + CONFIG.CANVAS.laneHeight * 0.5;
  return { x, y };
}

class DefendersGame {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');

    this.dom = {
      appContainer: document.getElementById('appContainer'),
      waveText: document.getElementById('waveText'),
      waveSubText: document.getElementById('waveSubText'),
      baseHpBar: document.getElementById('baseHpBar'),
      baseHpText: document.getElementById('baseHpText'),
      costBar: document.getElementById('costBar'),
      costText: document.getElementById('costText'),
      goldText: document.getElementById('goldText'),
      unitCountText: document.getElementById('unitCountText'),
      synergyList: document.getElementById('synergyList'),
      soundBtn: document.getElementById('soundBtn'),
      speedBtn: document.getElementById('speedBtn'),
      pauseBtn: document.getElementById('pauseBtn'),
      retreatModeBtn: document.getElementById('retreatModeBtn'),
      heroCardsContainer: document.getElementById('heroCardsContainer'),
      skillCardsContainer: document.getElementById('skillCardsContainer'),
      battleToast: document.getElementById('battleToast'),
      resumeUpgradeModalBtn: document.getElementById('resumeUpgradeModalBtn'),
      upgradeModal: document.getElementById('upgradeModal'),
      upgradeModalTitle: document.getElementById('upgradeModalTitle'),
      upgradeModalReward: document.getElementById('upgradeModalReward'),
      modalGoldText: document.getElementById('modalGoldText'),
      upgradeList: document.getElementById('upgradeList'),
      inspectFieldBtn: document.getElementById('inspectFieldBtn'),
      nextWaveBtn: document.getElementById('nextWaveBtn'),
      gameEndModal: document.getElementById('gameEndModal'),
      endTitle: document.getElementById('endTitle'),
      endSummary: document.getElementById('endSummary'),
      endStats: document.getElementById('endStats'),
      restartBtn: document.getElementById('restartBtn')
    };

    this.toastTimer = null;
    this.lastTimestamp = performance.now();
    this.hoverTile = null;
    this.viewW = CONFIG.CANVAS.width;
    this.viewH = CONFIG.CANVAS.height;
    this.dpr = 1;
    this.lastTapHeroId = null;
    this.lastTapTime = 0;
    this.sound = new SoundManager();

    this.resetState();
    this.bindEvents();
    this.syncSoundButton();
    this.handleViewportScale();
    this.showToast('영웅 선택 후 타일 터치로 배치하세요! (카드 연속 2회 터치: 자동 배치)');

    requestAnimationFrame((ts) => this.gameLoop(ts));
  }

  resetState() {
    this.waveIndex = 0;
    this.phase = 'combat'; // 'combat' | 'intermission' | 'ended'
    this.paused = false;
    this.gameSpeed = 1;

    this.cost = CONFIG.ECONOMY.initialCost;
    this.maxCost = CONFIG.ECONOMY.maxCost;
    this.gold = CONFIG.ECONOMY.initialGold;

    this.levels = {
      knight: 1,
      warrior: 1,
      archer: 1,
      cleric: 1,
      base: 1
    };

    this.baseMaxHp = CONFIG.BASE.initialMaxHp;
    this.baseHp = this.baseMaxHp;

    this.selectedHeroId = 'knight';
    this.retreatMode = false;

    this.heroes = [];
    this.enemies = [];
    this.projectiles = [];
    this.effects = [];
    this.floatingTexts = [];

    this.skillCooldowns = { '1': 0, '2': 0, '3': 0, '4': 0 };
    this.globalBuffs = {
      clericHasteTimer: 0
    };

    this.activeSynergies = new Set();
    this.synergyMods = this.computeSynergyMods();

    this.totalKills = 0;
    this.totalGoldEarned = CONFIG.ECONOMY.initialGold;
    this.nextEntityId = 1;

    this.dom.upgradeModal.classList.add('hidden');
    this.dom.gameEndModal.classList.add('hidden');
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');

    this.startWave(0);
    this.renderStaticUI();
    this.updateDynamicUI();
  }

  bindEvents() {
    window.addEventListener('resize', () => this.handleViewportScale());
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.handleViewportScale(), 80);
    });
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this.resizeObserver = new ResizeObserver(() => this.handleViewportScale());
      this.resizeObserver.observe(this.canvas.parentElement);
    }

    // 브라우저/모바일 첫 사용자 입력 시 오디오 컨텍스트 잠금 해제
    const unlockAudio = () => this.sound.unlock();
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('mousedown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    this.dom.soundBtn.addEventListener('click', () => {
      const muted = this.sound.toggleMute();
      this.syncSoundButton();
      this.showToast(muted ? '🔇 사운드 음소거' : '🔊 사운드 켜짐');
    });

    this.dom.speedBtn.addEventListener('click', () => {
      this.gameSpeed = this.gameSpeed === 1 ? 2 : this.gameSpeed === 2 ? 3 : 1;
      this.dom.speedBtn.textContent = `⏩ ${this.gameSpeed}x`;
      this.dom.speedBtn.classList.toggle('active-toggle', this.gameSpeed > 1);
    });

    this.dom.pauseBtn.addEventListener('click', () => this.togglePause());

    this.dom.retreatModeBtn.addEventListener('click', () => {
      this.retreatMode = !this.retreatMode;
      if (this.retreatMode) {
        this.selectedHeroId = null;
        this.showToast('퇴각할 아군 영웅을 클릭하면 코스트 50%를 돌려받습니다.');
      }
      this.updateDynamicUI();
    });

    this.dom.inspectFieldBtn.addEventListener('click', () => {
      this.dom.upgradeModal.classList.add('hidden');
      this.dom.resumeUpgradeModalBtn.classList.remove('hidden');
      this.showToast('전장 정비 중입니다. 우측 하단 버튼으로 다음 웨이브를 시작하세요.');
    });

    this.dom.resumeUpgradeModalBtn.addEventListener('click', () => {
      this.openUpgradeModal(false);
    });

    this.dom.nextWaveBtn.addEventListener('click', () => {
      if (this.phase !== 'intermission') return;
      this.dom.upgradeModal.classList.add('hidden');
      this.dom.resumeUpgradeModalBtn.classList.add('hidden');
      this.startWave(this.waveIndex + 1);
    });

    this.dom.restartBtn.addEventListener('click', () => {
      this.resetState();
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const pos = this.getCanvasPos(e);
      this.hoverTile = this.getTileFromPos(pos.x, pos.y);
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.hoverTile = null;
    });

    this.canvas.addEventListener('click', (e) => {
      if (this.phase === 'ended') return;
      const pos = this.getCanvasPos(e);
      const tile = this.getTileFromPos(pos.x, pos.y);
      if (!tile) return;

      if (this.retreatMode) {
        this.retreatHeroAt(tile.lane, tile.col);
        return;
      }

      if (this.selectedHeroId) {
        this.deployHero(this.selectedHeroId, tile.lane, tile.col);
      } else {
        const existing = this.getHeroAt(tile.lane, tile.col);
        if (existing) {
          this.showToast(`${existing.name} (Lv.${this.levels[existing.type]}) - 우클릭 시 퇴각`);
        }
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      if (this.phase === 'ended') return;
      const pos = this.getCanvasPos(e);
      const tile = this.getTileFromPos(pos.x, pos.y);
      if (tile) {
        this.retreatHeroAt(tile.lane, tile.col);
      }
    });

    window.addEventListener('keydown', (e) => {
      if (this.phase === 'ended') return;

      if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        this.activateSkill(e.key);
      } else if (e.code === 'Space') {
        if (this.dom.upgradeModal.classList.contains('hidden')) {
          e.preventDefault();
          this.togglePause();
        }
      } else if (e.key === 'm' || e.key === 'M') {
        const muted = this.sound.toggleMute();
        this.syncSoundButton();
        this.showToast(muted ? '🔇 사운드 음소거' : '🔊 사운드 켜짐');
      } else if (e.key === 'Escape') {
        this.retreatMode = false;
        this.selectedHeroId = null;
        this.updateDynamicUI();
      }
    });
  }

  handleViewportScale() {
    this.dom.appContainer.style.transform = 'none';
    const wrapper = this.canvas.parentElement;
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const cssW = Math.max(260, Math.floor(rect.width || CONFIG.CANVAS.width));
    const cssH = Math.max(150, Math.floor(rect.height || CONFIG.CANVAS.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (this.viewW === cssW && this.viewH === cssH && this.dpr === dpr && this.canvas.width === Math.round(cssW * dpr)) {
      return;
    }

    this.viewW = cssW;
    this.viewH = cssH;
    this.dpr = dpr;
    this.canvas.width = Math.round(cssW * dpr);
    this.canvas.height = Math.round(cssH * dpr);
  }

  getCanvasPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    const width = rect.width || CONFIG.CANVAS.width;
    const height = rect.height || CONFIG.CANVAS.height;
    const x = ((clientX - rect.left) / width) * CONFIG.CANVAS.width;
    const y = ((clientY - rect.top) / height) * CONFIG.CANVAS.height;
    return { x, y };
  }

  getTileFromPos(x, y) {
    const col = Math.floor((x - CONFIG.CANVAS.gridStartX) / CONFIG.CANVAS.colWidth);
    const lane = Math.floor((y - CONFIG.CANVAS.laneTopY) / CONFIG.CANVAS.laneHeight);
    if (col >= 0 && col < CONFIG.CANVAS.cols && lane >= 0 && lane < CONFIG.CANVAS.lanes) {
      return { lane, col };
    }
    return null;
  }

  syncSoundButton() {
    if (!this.dom.soundBtn) return;
    this.dom.soundBtn.textContent = this.sound.muted ? '🔇' : '🔊';
    this.dom.soundBtn.classList.toggle('muted-toggle', this.sound.muted);
  }

  togglePause() {
    this.paused = !this.paused;
    this.dom.pauseBtn.textContent = this.paused ? '▶ 계속' : '⏸ 정지';
    this.dom.pauseBtn.classList.toggle('active-toggle', this.paused);
  }

  showToast(msg) {
    this.dom.battleToast.textContent = msg;
    this.dom.battleToast.classList.remove('hidden');
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.dom.battleToast.classList.add('hidden');
    }, 2400);
  }

  /**
   * ============================================================================
   * 웨이브 및 스폰 관리
   * ============================================================================
   */
  startWave(index) {
    this.waveIndex = index;
    this.phase = 'combat';
    const waveCfg = CONFIG.WAVES[this.waveIndex];

    this.spawnQueue = [...waveCfg.enemies];
    this.spawnTimer = 0.8;
    this.currentSpawnInterval = waveCfg.spawnInterval;

    this.showToast(`⚔️ WAVE ${waveCfg.wave}: ${waveCfg.title}`);
    this.sound.playWaveStart(Boolean(waveCfg.isBossWave));
    this.updateDynamicUI();
  }

  spawnNextEnemy(forcedType = null, forcedLane = null, forcedX = null) {
    let enemyType = forcedType;
    if (!enemyType) {
      if (this.spawnQueue.length === 0) return;
      enemyType = this.spawnQueue.shift();
    }
    const cfg = CONFIG.ENEMIES[enemyType];
    if (!cfg) return;

    // 보스는 중앙 라인(1) 우선 출현, 일반 몬스터는 균형 랜덤 라인 출현
    const lane =
      forcedLane !== null
        ? forcedLane
        : cfg.isBoss
          ? 1
          : Math.floor(Math.random() * CONFIG.CANVAS.lanes);
    const laneCenterY =
      CONFIG.CANVAS.laneTopY + lane * CONFIG.CANVAS.laneHeight + CONFIG.CANVAS.laneHeight * 0.5;
    const jitterY = cfg.isBoss ? 0 : (Math.random() - 0.5) * 18;

    // 100웨이브 점진적 난이도 및 보상 스케일링
    const w = this.waveIndex;
    const hpScale = 1 + w * 0.24 + Math.pow(w, 1.72) * 0.042;
    const atkScale = 1 + w * 0.16 + Math.pow(w, 1.48) * 0.024;
    const goldScale = 1 + w * 0.34 + Math.pow(w, 1.54) * 0.078;
    const defBonus = Math.floor(w * 2.2);
    const maxHp = Math.round(cfg.maxHp * hpScale);

    if (cfg.isBoss && forcedType === null) {
      this.showToast(`⚠️ 보스 출현: ${cfg.emoji} ${cfg.name}!`);
      this.sound.playWaveStart(true);
    }

    this.enemies.push({
      uid: this.nextEntityId++,
      type: enemyType,
      isBoss: Boolean(cfg.isBoss),
      name: cfg.name,
      emoji: cfg.emoji,
      color: cfg.color,
      radius: cfg.radius,
      lane,
      x: forcedX !== null ? forcedX : CONFIG.CANVAS.spawnX,
      y: laneCenterY + jitterY,
      maxHp,
      hp: maxHp,
      atk: Math.round(cfg.atk * atkScale),
      def: cfg.def + defBonus,
      speed: cfg.speed * (1 + Math.min(0.35, w * 0.004)),
      range: cfg.range,
      attackInterval: cfg.attackInterval,
      attackCooldown: 0.3,
      attackAnim: 0,
      blockWeight: cfg.blockWeight,
      baseDamage: cfg.baseDamage,
      goldReward: Math.round(cfg.goldReward * goldScale),
      costReward: cfg.costReward,
      blockedById: null,
      stunTimer: 0,
      slowTimer: 0,
      slowRatio: 0,
      skillType: cfg.skillType || null,
      skillInterval: cfg.skillInterval || 0,
      skillTimer: cfg.skillInterval ? cfg.skillInterval * 0.75 : 0,
      skillCfg: cfg,
      atkScale
    });
  }

  /**
   * ============================================================================
   * 영웅 소환 / 배치 / 시너지 / 업그레이드 계산
   * ============================================================================
   */
  getMaxPartyUnits() {
    const extra = Math.min(
      CONFIG.BASE.maxExtraUnits,
      Math.floor((this.levels.base - 1) / CONFIG.BASE.unitCapStepLevels)
    );
    return CONFIG.ECONOMY.maxPartyUnits + extra;
  }

  getHeroAt(lane, col) {
    return this.heroes.find((h) => h.lane === lane && h.col === col);
  }

  computeHeroBaseStats(heroType) {
    const cfg = CONFIG.HEROES[heroType];
    const lv = this.levels[heroType] - 1;
    const quad = Math.pow(lv, 1.55) * CONFIG.UPGRADES.quadFactor;
    const hpFactor = 1 + lv * CONFIG.UPGRADES.hpGrowthPerLv + quad;
    const atkFactor = 1 + lv * CONFIG.UPGRADES.atkGrowthPerLv + quad;
    const healFactor = 1 + lv * CONFIG.UPGRADES.healGrowthPerLv + quad;
    const bonusBlock = heroType === 'knight' ? Math.floor((lv + 1) / 15) : 0;
    const bonusCleave = heroType === 'warrior' ? Math.floor((lv + 1) / 20) : 0;
    const healTargets = heroType === 'cleric' ? 1 + Math.floor((lv + 1) / 30) : 1;

    return {
      maxHp: Math.round(cfg.maxHp * hpFactor),
      atk: Math.round(cfg.atk * atkFactor),
      def: Math.round(cfg.def + lv * CONFIG.UPGRADES.defGrowthPerLv),
      heal: Math.round(cfg.heal * healFactor),
      range: Math.round(cfg.range + (heroType === 'archer' ? lv * 2.2 : heroType === 'cleric' ? lv * 1.8 : 0)),
      attackInterval: cfg.attackInterval,
      blockCount: cfg.blockCount + bonusBlock,
      cleaveTargets: cfg.cleaveTargets + bonusCleave,
      healTargets,
      critChance: Math.min(0.55, cfg.critChance + (heroType === 'archer' ? lv * 0.003 : 0))
    };
  }

  computeSynergyMods() {
    const presentClasses = new Set(this.heroes.map((h) => h.type));
    const activeIds = new Set();
    const mods = {
      meleeHpMult: 0,
      meleeDefAdd: 0,
      globalAtkMult: 0,
      globalHpMult: 0,
      healMult: 0,
      knightBlockAdd: 0,
      globalAtkSpeedMult: 0,
      cooldownHaste: 0,
      costRegenMult: 0
    };

    for (const syn of CONFIG.SYNERGIES) {
      const fulfilled = syn.required.every((cls) => presentClasses.has(cls));
      if (fulfilled) {
        activeIds.add(syn.id);
        for (const [k, v] of Object.entries(syn.bonuses)) {
          mods[k] = (mods[k] || 0) + v;
        }
      }
    }

    this.activeSynergies = activeIds;
    return mods;
  }

  refreshAllHeroStats(healDelta = true) {
    this.synergyMods = this.computeSynergyMods();

    for (const hero of this.heroes) {
      const base = this.computeHeroBaseStats(hero.type);
      const isMelee = hero.type === 'knight' || hero.type === 'warrior';
      const hpMult = 1 + this.synergyMods.globalHpMult + (isMelee ? this.synergyMods.meleeHpMult : 0);
      const atkMult = 1 + this.synergyMods.globalAtkMult;
      const healMult = 1 + this.synergyMods.healMult;

      const prevMax = hero.maxHp;
      hero.maxHp = Math.round(base.maxHp * hpMult);
      if (healDelta && hero.maxHp > prevMax) {
        hero.hp = Math.min(hero.maxHp, hero.hp + (hero.maxHp - prevMax));
      } else {
        hero.hp = Math.min(hero.maxHp, hero.hp);
      }

      hero.atk = Math.round(base.atk * atkMult);
      hero.def = base.def + (isMelee ? this.synergyMods.meleeDefAdd : 0);
      hero.heal = Math.round(base.heal * healMult);
      hero.range = base.range;
      hero.baseAttackInterval = base.attackInterval;
      hero.cleaveTargets = base.cleaveTargets;
      hero.healTargets = base.healTargets || 1;
      hero.critChance = base.critChance;
      hero.baseBlockCount =
        base.blockCount + (hero.type === 'knight' ? this.synergyMods.knightBlockAdd : 0);
    }
  }

  deployHero(heroType, lane, col) {
    const cfg = CONFIG.HEROES[heroType];
    if (!cfg) return false;

    if (this.getHeroAt(lane, col)) {
      this.sound.playError();
      this.showToast('이미 영웅이 배치된 타일입니다!');
      return false;
    }

    const maxUnits = this.getMaxPartyUnits();
    if (this.heroes.length >= maxUnits) {
      this.sound.playError();
      this.showToast(`최대 배치 인원(${maxUnits}명)에 도달했습니다! (성벽 증축 시 확장)`);
      return false;
    }

    if (this.cost < cfg.cost) {
      this.sound.playError();
      this.showToast(`소환 코스트가 부족합니다! (필요: ${cfg.cost})`);
      return false;
    }

    this.cost -= cfg.cost;
    const center = getTileCenter(lane, col);
    const base = this.computeHeroBaseStats(heroType);

    const hero = {
      uid: this.nextEntityId++,
      type: heroType,
      name: cfg.name,
      emoji: cfg.emoji,
      color: cfg.color,
      lane,
      col,
      x: center.x,
      y: center.y,
      maxHp: base.maxHp,
      hp: base.maxHp,
      atk: base.atk,
      def: base.def,
      heal: base.heal,
      range: base.range,
      baseAttackInterval: base.attackInterval,
      attackCooldown: 0.15,
      attackAnim: 0,
      baseBlockCount: base.blockCount,
      cleaveTargets: cfg.cleaveTargets,
      critChance: cfg.critChance,
      critMultiplier: cfg.critMultiplier,
      shieldBuffTimer: 0
    };

    this.heroes.push(hero);
    this.refreshAllHeroStats(true);
    this.effects.push({
      type: 'ring',
      x: hero.x,
      y: hero.y,
      radius: 12,
      maxRadius: 46,
      color: cfg.color,
      alpha: 0.9,
      duration: 0.4,
      elapsed: 0
    });
    this.addFloatingText(hero.x, hero.y - 26, `${cfg.emoji} ${cfg.name} 참전!`, '#fde047');
    this.sound.playSummon();
    this.updateDynamicUI();
    return true;
  }

  autoDeployHero(heroType) {
    const cfg = CONFIG.HEROES[heroType];
    if (!cfg) return;

    // 적들이 더 많이 몰려오거나 비어있는 라인을 우선 탐색
    const laneOrder = [1, 0, 2].sort((a, b) => {
      const countA = this.heroes.filter((h) => h.lane === a && h.type === heroType).length;
      const countB = this.heroes.filter((h) => h.lane === b && h.type === heroType).length;
      return countA - countB;
    });

    for (const col of cfg.preferredCols) {
      for (const lane of laneOrder) {
        if (!this.getHeroAt(lane, col)) {
          this.deployHero(heroType, lane, col);
          return;
        }
      }
    }
    this.showToast('배치 가능한 빈 타일이 없습니다!');
  }

  retreatHeroAt(lane, col) {
    const idx = this.heroes.findIndex((h) => h.lane === lane && h.col === col);
    if (idx === -1) return;

    const hero = this.heroes[idx];
    const refund = Math.floor(CONFIG.HEROES[hero.type].cost * CONFIG.ECONOMY.retreatRefundRatio);
    this.cost = Math.min(this.maxCost, this.cost + refund);

    this.releaseBlockedEnemies(hero.uid);
    this.heroes.splice(idx, 1);
    this.retreatMode = false;
    this.refreshAllHeroStats(false);

    this.addFloatingText(hero.x, hero.y - 20, `퇴각 +${refund}💧`, '#93c5fd');
    this.sound.playRetreat();
    this.updateDynamicUI();
  }

  releaseBlockedEnemies(heroUid) {
    for (const enemy of this.enemies) {
      if (enemy.blockedById === heroUid) {
        enemy.blockedById = null;
      }
    }
  }

  getHeroBlockCapacity(hero) {
    const bonus = hero.shieldBuffTimer > 0 ? CONFIG.SKILLS[0].bonusBlock : 0;
    return hero.baseBlockCount + bonus;
  }

  getHeroCurrentBlockLoad(heroUid) {
    let sum = 0;
    for (const e of this.enemies) {
      if (e.hp > 0 && e.blockedById === heroUid) {
        sum += e.blockWeight;
      }
    }
    return sum;
  }

  /**
   * ============================================================================
   * 액티브 스킬 (단축키 1 ~ 4)
   * ============================================================================
   */
  activateSkill(key) {
    const skill = CONFIG.SKILLS.find((s) => s.key === key);
    if (!skill) return;

    if (this.skillCooldowns[key] > 0) {
      this.sound.playError();
      this.showToast(`${skill.name} 쿨타임 중입니다! (${this.skillCooldowns[key].toFixed(1)}초)`);
      return;
    }

    const casters = this.heroes.filter((h) => h.type === skill.heroId);
    if (casters.length === 0) {
      this.sound.playError();
      const heroName = CONFIG.HEROES[skill.heroId].name;
      this.showToast(`전장에 배치된 [${heroName}] 영웅이 있어야 사용 가능합니다!`);
      return;
    }

    this.skillCooldowns[key] = skill.cooldown;
    this.sound.playSkill(key);

    if (key === '1') {
      // 기사: 절대 방벽
      for (const k of casters) {
        const healAmt = Math.round(k.maxHp * skill.instantHealRatio);
        k.hp = Math.min(k.maxHp, k.hp + healAmt);
        k.shieldBuffTimer = skill.duration;
        this.effects.push({
          type: 'ring',
          x: k.x,
          y: k.y,
          radius: 16,
          maxRadius: 72,
          color: '#60a5fa',
          alpha: 0.95,
          duration: 0.55,
          elapsed: 0
        });
        this.addFloatingText(k.x, k.y - 28, `🛡️방벽 +${healAmt}`, '#60a5fa');
      }
      this.showToast('🛡️ [절대 방벽] 발동! 기사 피해감소 및 저지력 상승!');
    } else if (key === '2') {
      // 전사: 대지 분쇄
      let hitCount = 0;
      for (const w of casters) {
        this.effects.push({
          type: 'shockwave',
          x: w.x + 25,
          y: w.y,
          radius: 15,
          maxRadius: skill.radius,
          color: '#f87171',
          alpha: 0.9,
          duration: 0.45,
          elapsed: 0
        });
        const rawDmg = Math.round(w.atk * skill.damageMultiplier);
        for (const e of this.enemies) {
          if (e.hp <= 0) continue;
          if (getDistance(w.x, w.y, e.x, e.y) <= skill.radius) {
            this.damageEnemy(e, rawDmg, true);
            e.stunTimer = Math.max(e.stunTimer, skill.stunDuration);
            hitCount++;
          }
        }
      }
      this.showToast(`💥 [대지 분쇄] 발동! 광역 참격 및 기절! (${hitCount}회 타격)`);
    } else if (key === '3') {
      // 궁수: 화살 폭우
      for (const a of casters) {
        const maxRange = a.range + skill.rangeBonus;
        const targets = this.enemies
          .filter((e) => e.hp > 0 && getDistance(a.x, a.y, e.x, e.y) <= maxRange)
          .sort((x, y) => x.x - y.x)
          .slice(0, skill.maxTargetsPerArcher);

        for (const t of targets) {
          const dmg = Math.round(a.atk * skill.damageMultiplier);
          this.effects.push({
            type: 'arrowRain',
            x: t.x,
            y: t.y,
            color: '#4ade80',
            duration: 0.45,
            elapsed: 0
          });
          this.damageEnemy(t, dmg, true);
          t.slowTimer = Math.max(t.slowTimer, skill.slowDuration);
          t.slowRatio = skill.slowRatio;
        }
      }
      this.showToast('🌧️ [화살 폭우] 발동! 전방 적 일제 관통 사격 및 둔화!');
    } else if (key === '4') {
      // 성직자: 천상의 축복
      const totalHealPower = casters.reduce((acc, c) => acc + Math.round(c.heal * skill.healMultiplier), 0);
      for (const h of this.heroes) {
        h.hp = Math.min(h.maxHp, h.hp + totalHealPower);
        this.effects.push({
          type: 'ring',
          x: h.x,
          y: h.y,
          radius: 10,
          maxRadius: 48,
          color: '#fde047',
          alpha: 0.9,
          duration: 0.5,
          elapsed: 0
        });
        this.addFloatingText(h.x, h.y - 26, `+${totalHealPower}✨`, '#4ade80');
      }
      this.baseHp = Math.min(this.baseMaxHp, this.baseHp + skill.baseRepair);
      this.globalBuffs.clericHasteTimer = skill.buffDuration;
      this.showToast(`🌟 [천상의 축복] 발동! 전군 치유 및 성문 +${skill.baseRepair} 수리!`);
    }

    this.updateDynamicUI();
  }

  /**
   * ============================================================================
   * 메인 업데이트 루프
   * ============================================================================
   */
  gameLoop(timestamp) {
    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;

    if (!this.paused && this.phase !== 'ended') {
      const dt = Math.min(rawDt, 0.05) * this.gameSpeed;
      this.update(dt);
    }
    const currentWaveCfg = CONFIG.WAVES[this.waveIndex];
    this.sound.updateBgm(rawDt, this.phase, this.paused, Boolean(currentWaveCfg && currentWaveCfg.isBossWave));

    this.render();
    requestAnimationFrame((ts) => this.gameLoop(ts));
  }

  update(dt) {
    // 1. 코스트 회복 (전투 중일 때 회복)
    if (this.phase === 'combat') {
      const baseRegenBonus = (this.levels.base - 1) * CONFIG.BASE.upgradeCostRegenBonus;
      const regenRate =
        (CONFIG.ECONOMY.costRegenPerSec + baseRegenBonus) * (1 + this.synergyMods.costRegenMult);
      this.cost = Math.min(this.maxCost, this.cost + regenRate * dt);
    }

    // 2. 스킬 쿨타임 및 버프 타이머 갱신
    const cdRate = 1 + this.synergyMods.cooldownHaste;
    for (const key of ['1', '2', '3', '4']) {
      if (this.skillCooldowns[key] > 0) {
        this.skillCooldowns[key] = Math.max(0, this.skillCooldowns[key] - dt * cdRate);
      }
    }
    if (this.globalBuffs.clericHasteTimer > 0) {
      this.globalBuffs.clericHasteTimer = Math.max(0, this.globalBuffs.clericHasteTimer - dt);
    }

    // 3. 전투 페이즈 스폰 처리
    if (this.phase === 'combat') {
      if (this.spawnQueue.length > 0) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawnNextEnemy();
          this.spawnTimer = this.currentSpawnInterval;
        }
      }
    }

    // 4. 영웅 행동 업데이트
    this.updateHeroes(dt);

    // 5. 적 이동·저지·공격 업데이트
    this.updateEnemies(dt);

    // 6. 투사체 및 시각 이펙트 업데이트
    this.updateProjectiles(dt);
    this.updateEffects(dt);

    // 7. 사망 처리 및 웨이브 종료 판정
    this.cleanupEntities();

    if (this.baseHp <= 0 && this.phase !== 'ended') {
      this.baseHp = 0;
      this.finishGame(false);
      return;
    }

    if (this.phase === 'combat' && this.spawnQueue.length === 0 && this.enemies.length === 0) {
      this.onWaveCleared();
    }

    this.updateDynamicUI();
  }

  updateHeroes(dt) {
    const speedMultiplier =
      1 +
      this.synergyMods.globalAtkSpeedMult +
      (this.globalBuffs.clericHasteTimer > 0 ? CONFIG.SKILLS[3].atkSpeedBonus : 0);

    for (const hero of this.heroes) {
      if (hero.shieldBuffTimer > 0) {
        hero.shieldBuffTimer = Math.max(0, hero.shieldBuffTimer - dt);
      }
      if (hero.attackAnim > 0) {
        hero.attackAnim = Math.max(0, hero.attackAnim - dt);
      }

      hero.attackCooldown -= dt * speedMultiplier;
      if (hero.attackCooldown > 0) continue;

      if (hero.type === 'cleric') {
        // 회복 우선: 사거리 내 체력이 깎인 아군 치유 (30/60/90레벨 달성 시 다중 치유)
        const injured = this.heroes
          .filter((ally) => ally.hp < ally.maxHp && getDistance(hero.x, hero.y, ally.x, ally.y) <= hero.range)
          .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp);

        if (injured.length > 0) {
          const targets = injured.slice(0, hero.healTargets || 1);
          for (const target of targets) {
            this.projectiles.push({
              kind: 'heal',
              x: hero.x,
              y: hero.y - 10,
              targetHeroId: target.uid,
              tx: target.x,
              ty: target.y,
              speed: 430,
              value: hero.heal,
              color: '#fde047'
            });
          }
          hero.attackAnim = 0.24;
          this.sound.playHeal();
          hero.attackCooldown = hero.baseAttackInterval;
          continue;
        }
      }

      // 공격 대상 탐색 (기사는 같은 라인 우선, 전사/궁수/성직자는 사거리 내 가장 앞선 적 우선)
      const candidates = this.enemies.filter((e) => {
        if (e.hp <= 0) return false;
        if (hero.type === 'knight' && e.lane !== hero.lane) return false;
        if (hero.type === 'warrior' && e.lane !== hero.lane && Math.abs(e.y - hero.y) > 95) return false;
        return getDistance(hero.x, hero.y, e.x, e.y) <= hero.range;
      });

      if (candidates.length === 0) continue;

      // 자신을 때리고 있는(저지된) 적 또는 가장 성문에 가까운 적 우선
      candidates.sort((a, b) => {
        const aBlocked = a.blockedById === hero.uid ? -1 : 0;
        const bBlocked = b.blockedById === hero.uid ? -1 : 0;
        if (aBlocked !== bBlocked) return aBlocked - bBlocked;
        return a.x - b.x;
      });

      const isCrit = Math.random() < hero.critChance;
      const dmg = Math.round(hero.atk * (isCrit ? hero.critMultiplier : 1));
      hero.attackAnim = 0.24;

      if (hero.type === 'knight' || hero.type === 'warrior') {
        const hitTargets = candidates.slice(0, hero.cleaveTargets);
        this.sound.playMelee(isCrit);
        for (const target of hitTargets) {
          this.damageEnemy(target, dmg, isCrit);
          this.effects.push({
            type: 'slash',
            x: target.x,
            y: target.y,
            color: hero.color,
            duration: 0.22,
            elapsed: 0
          });
        }
      } else {
        const target = candidates[0];
        this.sound.playArrow();
        this.projectiles.push({
          kind: 'enemyHit',
          x: hero.x + 12,
          y: hero.y - 8,
          targetEnemyId: target.uid,
          tx: target.x,
          ty: target.y,
          speed: hero.type === 'archer' ? 540 : 420,
          value: dmg,
          isCrit,
          color: hero.type === 'archer' ? '#4ade80' : '#fef08a'
        });
      }

      hero.attackCooldown = hero.baseAttackInterval;
    }
  }

  updateEnemies(dt) {
    for (const enemy of this.enemies) {
      if (enemy.hp <= 0) continue;
      if (enemy.attackAnim > 0) {
        enemy.attackAnim = Math.max(0, enemy.attackAnim - dt);
      }

      if (enemy.stunTimer > 0) {
        enemy.stunTimer = Math.max(0, enemy.stunTimer - dt);
        continue;
      }

      if (enemy.slowTimer > 0) {
        enemy.slowTimer = Math.max(0, enemy.slowTimer - dt);
      }

      // 보스 고유 스킬 패턴 처리
      if (enemy.skillType) {
        enemy.skillTimer -= dt;
        if (enemy.skillTimer <= 0) {
          enemy.skillTimer = enemy.skillInterval;
          this.executeBossSkill(enemy);
        }
      }

      // 현재 저지 중인 영웅 유효성 확인
      let blocker = enemy.blockedById
        ? this.heroes.find((h) => h.uid === enemy.blockedById && h.hp > 0)
        : null;

      if (!blocker) {
        enemy.blockedById = null;
        // 같은 라인 전방 근접 거리에서 저지 여유가 있는 영웅 탐색
        const laneHeroes = this.heroes
          .filter((h) => h.lane === enemy.lane && h.hp > 0)
          .sort((a, b) => b.x - a.x);

        for (const h of laneHeroes) {
          const dx = enemy.x - h.x;
          if (dx >= -14 && dx <= 38) {
            const cap = this.getHeroBlockCapacity(h);
            const load = this.getHeroCurrentBlockLoad(h.uid);
            if (load + enemy.blockWeight <= cap) {
              enemy.blockedById = h.uid;
              blocker = h;
              enemy.x = h.x + 30;
              break;
            }
          }
        }
      }

      // 공격 가능 영웅 판별 (저지 중이거나 원거리 적의 사거리 내 전열 영웅)
      let attackTarget = blocker;
      if (!attackTarget && enemy.range > 60) {
        const inRangeHeroes = this.heroes
          .filter(
            (h) =>
              h.hp > 0 &&
              h.lane === enemy.lane &&
              enemy.x > h.x &&
              enemy.x - h.x <= enemy.range
          )
          .sort((a, b) => b.x - a.x);
        if (inRangeHeroes.length > 0) {
          attackTarget = inRangeHeroes[0];
        }
      }

      if (attackTarget) {
        enemy.attackCooldown -= dt;
        if (enemy.attackCooldown <= 0) {
          enemy.attackAnim = 0.24;
          if (enemy.range > 60 && !blocker) {
            this.projectiles.push({
              kind: 'heroHit',
              x: enemy.x - 10,
              y: enemy.y - 6,
              targetHeroId: attackTarget.uid,
              tx: attackTarget.x,
              ty: attackTarget.y,
              speed: 360,
              value: enemy.atk,
              color: '#f87171'
            });
          } else {
            this.damageHero(attackTarget, enemy.atk);
          }
          enemy.attackCooldown = enemy.attackInterval;
        }
      } else {
        // 이동
        const moveSpeed = enemy.speed * (enemy.slowTimer > 0 ? 1 - enemy.slowRatio : 1);
        enemy.x -= moveSpeed * dt;

        // 성문 도달 시 기지 피해
        if (enemy.x <= CONFIG.CANVAS.baseLineX) {
          this.baseHp = Math.max(0, this.baseHp - enemy.baseDamage);
          enemy.hp = 0;
          enemy.breached = true;
          this.addFloatingText(CONFIG.CANVAS.baseLineX + 10, enemy.y - 18, `🏰 -${enemy.baseDamage}`, '#ef4444');
          this.sound.playBaseHit();
          this.effects.push({
            type: 'ring',
            x: CONFIG.CANVAS.baseLineX,
            y: enemy.y,
            radius: 8,
            maxRadius: 42,
            color: '#ef4444',
            alpha: 0.9,
            duration: 0.35,
            elapsed: 0
          });
        }
      }
    }
  }

  executeBossSkill(boss) {
    const scfg = boss.skillCfg;
    const scale = boss.atkScale || 1;
    this.sound.playBossShockwave();

    if (scfg.skillType === 'roar') {
      // 트롤 군주: 자가 재생 + 전열 충격파
      const healAmt = Math.round(boss.maxHp * scfg.selfHealRatio);
      boss.hp = Math.min(boss.maxHp, boss.hp + healAmt);
      const dmg = Math.round(scfg.skillDamage * scale);
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 18,
        maxRadius: scfg.skillRadius,
        color: '#10b981',
        alpha: 0.88,
        duration: 0.55,
        elapsed: 0
      });
      for (const h of this.heroes) {
        if (getDistance(boss.x, boss.y, h.x, h.y) <= scfg.skillRadius) {
          this.damageHero(h, dmg);
        }
      }
      this.addFloatingText(boss.x, boss.y - 42, `🧌 포효 재생 +${healAmt}!`, '#34d399');
    } else if (scfg.skillType === 'necromancy') {
      // 사령왕 리치: 주변 적 치유 + 하수인 소환
      for (const ally of this.enemies) {
        if (ally.hp > 0 && getDistance(boss.x, boss.y, ally.x, ally.y) <= scfg.skillRadius) {
          const heal = Math.round(ally.maxHp * scfg.allyHealRatio);
          ally.hp = Math.min(ally.maxHp, ally.hp + heal);
        }
      }
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 16,
        maxRadius: scfg.skillRadius,
        color: '#a855f7',
        alpha: 0.88,
        duration: 0.6,
        elapsed: 0
      });
      for (let i = 0; i < scfg.summonList.length; i++) {
        const sLane = (boss.lane + i) % CONFIG.CANVAS.lanes;
        const sx = clamp(boss.x - 35, CONFIG.CANVAS.baseLineX + 60, CONFIG.CANVAS.spawnX);
        this.spawnNextEnemy(scfg.summonList[i], sLane, sx);
      }
      this.addFloatingText(boss.x, boss.y - 42, '☠️ 사령 소환진!', '#c084fc');
    } else if (scfg.skillType === 'inferno') {
      // 화염 거신 이프리트: 대구경 화염 폭발
      const dmg = Math.round(scfg.skillDamage * scale);
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 20,
        maxRadius: scfg.skillRadius,
        color: '#f97316',
        alpha: 0.9,
        duration: 0.6,
        elapsed: 0
      });
      for (const h of this.heroes) {
        if (getDistance(boss.x, boss.y, h.x, h.y) <= scfg.skillRadius) {
          this.damageHero(h, dmg);
        }
      }
      this.addFloatingText(boss.x, boss.y - 44, '🔥 업화 폭발!', '#fb923c');
    } else if (scfg.skillType === 'dragonBreath') {
      // 심연 고룡 드레드윙: 냉기·암흑 브레스 충격파
      const dmg = Math.round(scfg.skillDamage * scale);
      this.effects.push({
        type: 'shockwave',
        x: boss.x - 20,
        y: boss.y,
        radius: 20,
        maxRadius: scfg.skillRadius,
        color: '#06b6d4',
        alpha: 0.9,
        duration: 0.6,
        elapsed: 0
      });
      for (const h of this.heroes) {
        if (getDistance(boss.x, boss.y, h.x, h.y) <= scfg.skillRadius) {
          this.damageHero(h, dmg);
        }
      }
      this.addFloatingText(boss.x, boss.y - 44, '🐲 심연 브레스!', '#22d3ee');
    } else if (scfg.skillType === 'apocalypse') {
      // 심연의 마왕 발록: 광역 충격파 + 무작위 아군 운석 낙하
      const dmg = Math.round(scfg.skillDamage * scale);
      this.effects.push({
        type: 'shockwave',
        x: boss.x,
        y: boss.y,
        radius: 24,
        maxRadius: scfg.skillRadius,
        color: '#dc2626',
        alpha: 0.92,
        duration: 0.65,
        elapsed: 0
      });
      for (const h of this.heroes) {
        if (getDistance(boss.x, boss.y, h.x, h.y) <= scfg.skillRadius) {
          this.damageHero(h, dmg);
        }
      }
      const targets = [...this.heroes].sort(() => Math.random() - 0.5).slice(0, scfg.meteorCount);
      const meteorDmg = Math.round(scfg.meteorDamage * scale);
      for (const t of targets) {
        this.effects.push({
          type: 'ring',
          x: t.x,
          y: t.y,
          radius: 8,
          maxRadius: 62,
          color: '#f43f5e',
          alpha: 0.95,
          duration: 0.5,
          elapsed: 0
        });
        this.damageHero(t, meteorDmg);
        this.addFloatingText(t.x, t.y - 36, '☄️ 암흑 운석!', '#fb7185');
      }
      this.addFloatingText(boss.x, boss.y - 46, '🐉 심연의 종말!', '#f87171');
    }
  }

  damageEnemy(enemy, rawDamage, isCrit = false) {
    if (enemy.hp <= 0) return;
    const finalDmg = Math.max(1, rawDamage - enemy.def);
    enemy.hp -= finalDmg;

    this.addFloatingText(
      enemy.x + (Math.random() - 0.5) * 14,
      enemy.y - enemy.radius - 6,
      isCrit ? `💥${finalDmg}!` : `-${finalDmg}`,
      isCrit ? '#fbbf24' : '#f8fafc'
    );

    if (enemy.hp <= 0 && !enemy.rewarded) {
      enemy.rewarded = true;
      this.gold += enemy.goldReward;
      this.totalGoldEarned += enemy.goldReward;
      this.cost = Math.min(this.maxCost, this.cost + enemy.costReward);
      this.totalKills += 1;
      this.addFloatingText(enemy.x, enemy.y - 26, `+${enemy.goldReward}G`, '#fde047');
    }
  }

  damageHero(hero, rawDamage) {
    if (hero.hp <= 0) return;
    let dmg = Math.max(1, rawDamage - hero.def);
    if (hero.shieldBuffTimer > 0) {
      dmg = Math.max(1, Math.round(dmg * (1 - CONFIG.SKILLS[0].damageReduction)));
    }
    hero.hp -= dmg;
    this.addFloatingText(hero.x, hero.y - 24, `-${dmg}`, '#fca5a5');

    if (hero.hp <= 0) {
      this.releaseBlockedEnemies(hero.uid);
      this.addFloatingText(hero.x, hero.y - 34, `${hero.name} 쓰러짐!`, '#ef4444');
    }
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];

      if (p.kind === 'enemyHit') {
        const target = this.enemies.find((e) => e.uid === p.targetEnemyId && e.hp > 0);
        if (target) {
          p.tx = target.x;
          p.ty = target.y;
        }
        const dist = getDistance(p.x, p.y, p.tx, p.ty);
        if (dist <= p.speed * dt + 8) {
          if (target) {
            if (p.isCrit) this.sound.playMelee(true);
            this.damageEnemy(target, p.value, p.isCrit);
          }
          this.projectiles.splice(i, 1);
          continue;
        }
      } else if (p.kind === 'heal') {
        const target = this.heroes.find((h) => h.uid === p.targetHeroId && h.hp > 0);
        if (target) {
          p.tx = target.x;
          p.ty = target.y;
        }
        const dist = getDistance(p.x, p.y, p.tx, p.ty);
        if (dist <= p.speed * dt + 8) {
          if (target) {
            target.hp = Math.min(target.maxHp, target.hp + p.value);
            this.addFloatingText(target.x, target.y - 22, `+${p.value}`, '#4ade80');
          }
          this.projectiles.splice(i, 1);
          continue;
        }
      } else if (p.kind === 'heroHit') {
        const target = this.heroes.find((h) => h.uid === p.targetHeroId && h.hp > 0);
        if (target) {
          p.tx = target.x;
          p.ty = target.y;
        }
        const dist = getDistance(p.x, p.y, p.tx, p.ty);
        if (dist <= p.speed * dt + 8) {
          if (target) this.damageHero(target, p.value);
          this.projectiles.splice(i, 1);
          continue;
        }
      }

      const angle = Math.atan2(p.ty - p.y, p.tx - p.x);
      p.x += Math.cos(angle) * p.speed * dt;
      p.y += Math.sin(angle) * p.speed * dt;
    }
  }

  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.elapsed += dt;
      if (fx.elapsed >= fx.duration) {
        this.effects.splice(i, 1);
      }
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.elapsed += dt;
      ft.y -= 24 * dt;
      if (ft.elapsed >= ft.duration) {
        this.floatingTexts.splice(i, 1);
      }
    }
  }

  addFloatingText(x, y, text, color) {
    this.floatingTexts.push({
      x,
      y,
      text,
      color,
      duration: 0.9,
      elapsed: 0
    });
  }

  cleanupEntities() {
    const prevHeroCount = this.heroes.length;
    this.heroes = this.heroes.filter((h) => h.hp > 0);
    if (this.heroes.length !== prevHeroCount) {
      this.refreshAllHeroStats(false);
    }

    this.enemies = this.enemies.filter((e) => e.hp > 0);
  }

  /**
   * ============================================================================
   * 웨이브 클리어 / 업그레이드 모달 / 게임 종료
   * ============================================================================
   */
  onWaveCleared() {
    const waveCfg = CONFIG.WAVES[this.waveIndex];
    this.gold += waveCfg.clearGold;
    this.totalGoldEarned += waveCfg.clearGold;

    if (this.waveIndex >= CONFIG.WAVES.length - 1) {
      this.finishGame(true);
      return;
    }

    this.phase = 'intermission';
    this.sound.playWaveClear();
    // 생존한 파티 영웅 정비 회복
    for (const h of this.heroes) {
      const heal = Math.round(h.maxHp * CONFIG.ECONOMY.waveClearHealRatio);
      h.hp = Math.min(h.maxHp, h.hp + heal);
    }

    this.openUpgradeModal(true, waveCfg.clearGold);
  }

  getUpgradeCost(targetKey, lvOverride = null) {
    const lv = lvOverride !== null ? lvOverride : this.levels[targetKey];
    const curve = Math.floor(Math.pow(lv - 1, 1.45) * 6);
    if (targetKey === 'base') {
      return CONFIG.UPGRADES.baseUpgradeCost + (lv - 1) * CONFIG.UPGRADES.baseCostStep + curve;
    }
    return CONFIG.UPGRADES.heroBaseCost + (lv - 1) * CONFIG.UPGRADES.heroCostStep + curve;
  }

  getBulkUpgradeInfo(targetKey, maxSteps = 5) {
    let lv = this.levels[targetKey];
    let totalCost = 0;
    let steps = 0;
    while (steps < maxSteps && lv < CONFIG.UPGRADES.maxLevel) {
      const nextCost = this.getUpgradeCost(targetKey, lv);
      if (this.gold < totalCost + nextCost) break;
      totalCost += nextCost;
      lv++;
      steps++;
    }
    return { steps, totalCost };
  }

  computeBaseMaxHp(baseLv) {
    const lv = baseLv - 1;
    const quad = Math.pow(lv, 1.55) * CONFIG.UPGRADES.quadFactor;
    return Math.round(CONFIG.BASE.initialMaxHp * (1 + lv * 0.25 + quad));
  }

  buyUpgrade(targetKey, count = 1) {
    let upgraded = 0;
    const prevUnitCap = this.getMaxPartyUnits();

    for (let i = 0; i < count; i++) {
      if (this.levels[targetKey] >= CONFIG.UPGRADES.maxLevel) break;
      const cost = this.getUpgradeCost(targetKey);
      if (this.gold < cost) break;

      this.gold -= cost;
      this.levels[targetKey] += 1;
      upgraded++;

      if (targetKey === 'base') {
        this.baseMaxHp = this.computeBaseMaxHp(this.levels.base);
        const healAmt = Math.round(this.baseMaxHp * CONFIG.BASE.upgradeHealRatio);
        this.baseHp = Math.min(this.baseMaxHp, this.baseHp + healAmt);
        this.maxCost = CONFIG.ECONOMY.maxCost + (this.levels.base - 1) * CONFIG.BASE.upgradeMaxCostBonus;
      }
    }

    if (upgraded === 0) return;
    this.sound.playUpgrade();

    if (targetKey === 'base') {
      const newUnitCap = this.getMaxPartyUnits();
      const capMsg = newUnitCap > prevUnitCap ? ` · 최대 파티원 ${newUnitCap}명으로 확장!` : '';
      this.showToast(`🏰 성문 증축 완료! (Lv.${this.levels.base}${capMsg})`);
    } else {
      this.refreshAllHeroStats(true);
      const name = CONFIG.HEROES[targetKey].name;
      this.showToast(`⬆️ ${name} 클래스 강화 완료! (Lv.${this.levels[targetKey]})`);
    }

    this.renderUpgradeCards();
    this.renderStaticUI();
    this.updateDynamicUI();
  }

  openUpgradeModal(justCleared, bonusGold = 0) {
    const waveNum = this.waveIndex + 1;
    this.dom.upgradeModalTitle.textContent = `🎉 WAVE ${waveNum} 클리어!`;
    if (justCleared) {
      this.dom.upgradeModalReward.textContent =
        `클리어 보상 +${bonusGold} G 획득 & 생존 영웅 체력 50% 회복! 다음 웨이브(Wave ${waveNum + 1})를 대비해 강화하세요.`;
    }
    this.dom.nextWaveBtn.textContent = `⚔️ WAVE ${waveNum + 1} 출격!`;
    this.renderUpgradeCards();
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');
    this.dom.upgradeModal.classList.remove('hidden');
  }

  renderUpgradeCards() {
    this.dom.modalGoldText.textContent = `${this.gold} G`;
    const items = [
      {
        key: 'knight',
        icon: '🛡️',
        title: '기사단 훈련',
        desc: '체력·공격·방어 상승 (15레벨마다 저지+1, 25단위 외형 진화)'
      },
      {
        key: 'warrior',
        icon: '⚔️',
        title: '전사 길드 단련',
        desc: '공격·체력·방어 상승 (20레벨마다 동시참격+1, 외형 진화)'
      },
      {
        key: 'archer',
        icon: '🏹',
        title: '명사수 개량',
        desc: '공격·사거리·치명타 상승 (25단위 외형 진화, 최대 Lv.100)'
      },
      {
        key: 'cleric',
        icon: '✨',
        title: '성소 축성',
        desc: '치유량·반경 상승 (30레벨마다 동시치유+1, 외형 진화)'
      },
      {
        key: 'base',
        icon: '🏰',
        title: '성벽 증축·수리',
        desc: '성문HP 대폭 증가 + 42% 수리 + 코스트상한 증가 (10레벨마다 인원+1)'
      }
    ];

    this.dom.upgradeList.innerHTML = '';
    for (const item of items) {
      const lv = this.levels[item.key];
      const isMax = lv >= CONFIG.UPGRADES.maxLevel;
      const cost = this.getUpgradeCost(item.key);
      const canBuy = !isMax && this.gold >= cost;
      const bulk = this.getBulkUpgradeInfo(item.key, 5);

      const card = document.createElement('div');
      card.className = 'upgrade-item';
      card.innerHTML = `
        <div class="upgrade-item-icon">${item.icon}</div>
        <div class="upgrade-item-title">${item.title}</div>
        <div class="upgrade-item-lv">Lv.${lv} / ${CONFIG.UPGRADES.maxLevel} ${isMax ? '(MAX)' : `→ Lv.${lv + 1}`}</div>
        <div class="upgrade-item-desc">${item.desc}</div>
        <div class="upgrade-btn-row">
          <button class="upgrade-buy-btn single-btn" type="button" ${canBuy ? '' : 'disabled'}>
            ${isMax ? '최대 레벨' : `💰 ${cost} G`}
          </button>
          ${!isMax ? `<button class="upgrade-buy-btn bulk-btn" type="button" ${bulk.steps >= 2 ? '' : 'disabled'} title="가능한 만큼 최대 5레벨 연속 강화">+${Math.max(2, bulk.steps)}</button>` : ''}
        </div>
      `;
      card.querySelector('.single-btn').addEventListener('click', () => this.buyUpgrade(item.key, 1));
      const bulkBtn = card.querySelector('.bulk-btn');
      if (bulkBtn) {
        bulkBtn.addEventListener('click', () => this.buyUpgrade(item.key, 5));
      }
      this.dom.upgradeList.appendChild(card);
    }
  }

  finishGame(victory) {
    this.phase = 'ended';
    this.sound.playGameEnd(victory);
    this.dom.upgradeModal.classList.add('hidden');
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');

    this.dom.endTitle.textContent = victory ? '🏆 최종 승리!' : '💀 성문 함락...';
    this.dom.endSummary.textContent = victory
      ? `${CONFIG.WAVES.length}단계 심연의 마왕군과 5대 군주 보스의 침공을 모두 제압하고 왕국을 수호했습니다!`
      : `WAVE ${this.waveIndex + 1} (${CONFIG.WAVES[this.waveIndex].title})에서 성문이 무너졌습니다.`;

    this.dom.endStats.innerHTML = `
      <div class="end-stat-row">도달 웨이브: <strong>WAVE ${this.waveIndex + 1} / ${CONFIG.WAVES.length}</strong></div>
      <div class="end-stat-row">처치한 적: <strong>${this.totalKills}마리</strong></div>
      <div class="end-stat-row">남은 성문 내구도: <strong>${this.baseHp} / ${this.baseMaxHp}</strong></div>
      <div class="end-stat-row">총 획득 골드: <strong>${this.totalGoldEarned} G</strong></div>
      <div class="end-stat-row">기사 / 전사 레벨: <strong>Lv.${this.levels.knight} / Lv.${this.levels.warrior}</strong></div>
      <div class="end-stat-row">궁수 / 성직자 레벨: <strong>Lv.${this.levels.archer} / Lv.${this.levels.cleric}</strong></div>
    `;

    this.dom.gameEndModal.classList.remove('hidden');
    this.updateDynamicUI();
  }

  /**
   * ============================================================================
   * DOM UI 렌더링 (정적 생성 + 동적 상태 반영)
   * ============================================================================
   */
  renderStaticUI() {
    // 1. 시너지 배지 목록
    this.dom.synergyList.innerHTML = '';
    for (const syn of CONFIG.SYNERGIES) {
      const badge = document.createElement('div');
      badge.className = 'synergy-badge';
      badge.dataset.synId = syn.id;
      badge.title = syn.desc;
      badge.textContent = syn.name;
      this.dom.synergyList.appendChild(badge);
    }

    // 2. 영웅 소환 카드 4종
    this.dom.heroCardsContainer.innerHTML = '';
    for (const heroId of HERO_ORDER) {
      const cfg = CONFIG.HEROES[heroId];
      const stats = this.computeHeroBaseStats(heroId);
      const card = document.createElement('div');
      card.className = 'hero-card';
      card.dataset.heroId = heroId;

      const mainStatLabel = heroId === 'cleric' ? `치유 ${stats.heal}` : `공격 ${stats.atk}`;
      const subStatLabel = heroId === 'knight' || heroId === 'warrior'
        ? `저지 ${stats.blockCount}`
        : `사거리 ${stats.range}`;

      card.innerHTML = `
        <div class="hero-card-top">
          <div class="hero-identity">
            <span class="hero-emoji">${cfg.emoji}</span>
            <div class="hero-name-wrap">
              <span class="hero-name">${cfg.name} <span class="hero-lv-tag">Lv.${this.levels[heroId]}</span></span>
              <span class="hero-role">${cfg.role}</span>
            </div>
          </div>
          <span class="hero-cost-badge">💧 ${cfg.cost}</span>
        </div>
        <div class="hero-stats-line">
          <span>❤️ ${stats.maxHp}</span>
          <span>⚔️ ${mainStatLabel}</span>
          <span>🎯 ${subStatLabel}</span>
        </div>
      `;

      card.addEventListener('click', () => {
        const now = performance.now();
        this.retreatMode = false;

        if (this.lastTapHeroId === heroId && now - this.lastTapTime < 350) {
          this.selectedHeroId = heroId;
          this.lastTapTime = 0;
          this.autoDeployHero(heroId);
          return;
        }

        this.lastTapHeroId = heroId;
        this.lastTapTime = now;
        this.selectedHeroId = this.selectedHeroId === heroId ? null : heroId;
        this.updateDynamicUI();
      });

      this.dom.heroCardsContainer.appendChild(card);
    }

    // 3. 액티브 스킬 카드 4종
    this.dom.skillCardsContainer.innerHTML = '';
    for (const skill of CONFIG.SKILLS) {
      const card = document.createElement('div');
      card.className = 'skill-card';
      card.dataset.skillKey = skill.key;
      card.innerHTML = `
        <span class="skill-key">${skill.key}</span>
        <div class="skill-icon">${skill.icon}</div>
        <div class="skill-name">${skill.name}</div>
        <div class="skill-desc">${skill.desc}</div>
        <div class="skill-cd-overlay hidden"></div>
      `;
      card.addEventListener('click', () => this.activateSkill(skill.key));
      this.dom.skillCardsContainer.appendChild(card);
    }
  }

  updateDynamicUI() {
    const waveNum = this.waveIndex + 1;
    this.dom.waveText.textContent = `WAVE ${waveNum} / ${CONFIG.WAVES.length}`;

    if (this.phase === 'intermission') {
      this.dom.waveSubText.textContent = '정비 및 강화 중';
    } else {
      const remaining = this.spawnQueue.length + this.enemies.length;
      this.dom.waveSubText.textContent = `남은 적: ${remaining}명`;
    }

    const hpPct = clamp((this.baseHp / this.baseMaxHp) * 100, 0, 100);
    this.dom.baseHpBar.style.width = `${hpPct}%`;
    this.dom.baseHpText.textContent = `${this.baseHp} / ${this.baseMaxHp}`;

    const costPct = clamp((this.cost / this.maxCost) * 100, 0, 100);
    this.dom.costBar.style.width = `${costPct}%`;
    this.dom.costText.textContent = `${Math.floor(this.cost)} / ${this.maxCost}`;

    const maxUnits = this.getMaxPartyUnits();
    this.dom.goldText.textContent = `${this.gold} G`;
    this.dom.unitCountText.textContent = `${this.heroes.length} / ${maxUnits}`;

    this.dom.retreatModeBtn.classList.toggle('active', this.retreatMode);

    // 시너지 배지 활성 표시
    for (const badge of this.dom.synergyList.children) {
      badge.classList.toggle('active', this.activeSynergies.has(badge.dataset.synId));
    }

    // 영웅 카드 활성/선택 표시
    for (const card of this.dom.heroCardsContainer.children) {
      const hid = card.dataset.heroId;
      const enoughCost = this.cost >= CONFIG.HEROES[hid].cost && this.heroes.length < maxUnits;
      card.classList.toggle('selected', this.selectedHeroId === hid);
      card.classList.toggle('disabled', !enoughCost);
    }

    // 스킬 카드 쿨타임 및 조건 표시
    const deployedTypes = new Set(this.heroes.map((h) => h.type));
    for (const card of this.dom.skillCardsContainer.children) {
      const key = card.dataset.skillKey;
      const skill = CONFIG.SKILLS.find((s) => s.key === key);
      const hasCaster = deployedTypes.has(skill.heroId);
      const cd = this.skillCooldowns[key];
      const overlay = card.querySelector('.skill-cd-overlay');

      card.classList.toggle('locked', !hasCaster);
      card.classList.toggle('ready', hasCaster && cd <= 0);

      if (cd > 0) {
        overlay.classList.remove('hidden');
        overlay.textContent = `${cd.toFixed(1)}s`;
      } else {
        overlay.classList.add('hidden');
      }
    }
  }

  /**
   * ============================================================================
   * HTML5 Canvas 렌더링 (도형 + 그라데이션 + 이모지)
   * ============================================================================
   */
  render() {
    if (!this.viewW || !this.viewH) {
      this.handleViewportScale();
    }
    const ctx = this.ctx;
    const { width, height, lanes, cols, gridStartX, colWidth, laneTopY, laneHeight, baseLineX } =
      CONFIG.CANVAS;

    const vw = this.viewW || width;
    const vh = this.viewH || height;
    const dpr = this.dpr || 1;
    const sx = vw / width;
    const sy = vh / height;
    const uScale = clamp(Math.min(sx * 1.85, sy * 0.95), 0.54, 1.05);
    const vLaneTop = laneTopY * sy;
    const vLaneH = laneHeight * sy;
    const vBaseX = baseLineX * sx;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    // 1. 배경 하늘 및 원경 산맥
    const skyGrad = ctx.createLinearGradient(0, 0, 0, vLaneTop);
    skyGrad.addColorStop(0, '#0b1324');
    skyGrad.addColorStop(1, '#1c2b45');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, vw, vLaneTop);

    ctx.fillStyle = '#152136';
    ctx.beginPath();
    ctx.moveTo(0, vLaneTop);
    ctx.lineTo(220 * sx, 42 * sy);
    ctx.lineTo(440 * sx, vLaneTop);
    ctx.lineTo(700 * sx, 35 * sy);
    ctx.lineTo(960 * sx, vLaneTop);
    ctx.lineTo(1160 * sx, 48 * sy);
    ctx.lineTo(vw, vLaneTop);
    ctx.closePath();
    ctx.fill();

    // 2. 전장 지면 및 3개 라인 트랙
    ctx.fillStyle = '#18222f';
    ctx.fillRect(0, vLaneTop, vw, vh - vLaneTop);

    for (let r = 0; r < lanes; r++) {
      const y = vLaneTop + r * vLaneH;
      const padY = Math.max(2, 4 * sy);
      ctx.fillStyle = r % 2 === 0 ? '#1e2b3c' : '#1a2534';
      ctx.fillRect(vBaseX, y + padY, vw - vBaseX, vLaneH - padY * 2);

      // 라인 중앙 유도선
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(vBaseX, y + vLaneH * 0.5);
      ctx.lineTo(vw - Math.max(24, 60 * sx), y + vLaneH * 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // 3. 아군 배치 그리드 (3행 x 6열)
    for (let r = 0; r < lanes; r++) {
      for (let c = 0; c < cols; c++) {
        const tx = (gridStartX + c * colWidth) * sx;
        const ty = vLaneTop + r * vLaneH;
        const tw = colWidth * sx;
        const th = vLaneH;
        const padX = Math.max(1.5, 4 * sx);
        const padY = Math.max(2, 6 * sy);
        const isVanguard = c >= 3;
        const occupied = Boolean(this.getHeroAt(r, c));

        if (this.retreatMode && occupied) {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.18)';
          ctx.fillRect(tx + padX, ty + padY, tw - padX * 2, th - padY * 2);
        } else if (this.selectedHeroId && !occupied) {
          ctx.fillStyle = 'rgba(251, 191, 36, 0.06)';
          ctx.fillRect(tx + padX, ty + padY, tw - padX * 2, th - padY * 2);
        }

        ctx.strokeStyle = isVanguard ? 'rgba(59, 130, 246, 0.24)' : 'rgba(34, 197, 94, 0.22)';
        ctx.lineWidth = 1;
        ctx.strokeRect(tx + padX, ty + padY, tw - padX * 2, th - padY * 2);

        // 호버 타일 및 사거리 미리보기
        if (this.hoverTile && this.hoverTile.lane === r && this.hoverTile.col === c) {
          if (this.retreatMode && occupied) {
            ctx.fillStyle = 'rgba(239, 68, 68, 0.32)';
            ctx.fillRect(tx + padX, ty + padY, tw - padX * 2, th - padY * 2);
          } else if (this.selectedHeroId && !occupied) {
            ctx.fillStyle = 'rgba(251, 191, 36, 0.24)';
            ctx.fillRect(tx + padX, ty + padY, tw - padX * 2, th - padY * 2);

            const center = getTileCenter(r, c);
            const previewStats = this.computeHeroBaseStats(this.selectedHeroId);
            ctx.beginPath();
            ctx.ellipse(
              center.x * sx,
              center.y * sy,
              previewStats.range * sx,
              previewStats.range * sy,
              0,
              0,
              Math.PI * 2
            );
            ctx.fillStyle = 'rgba(96, 165, 250, 0.09)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(96, 165, 250, 0.45)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
      }
    }

    // 구역 안내 라벨 (모바일 좁은 폭 대응 축약)
    const compactLabel = vw < 620;
    const labelFontPx = Math.max(9, Math.round(11 * uScale));
    ctx.font = `bold ${labelFontPx}px "Malgun Gothic", sans-serif`;
    ctx.fillStyle = 'rgba(134, 239, 172, 0.6)';
    ctx.textAlign = 'center';
    ctx.fillText(
      compactLabel ? '후열 (원딜·힐)' : '◀ 후열 배치 구역 (궁수·성직자 추천) ▶',
      (gridStartX + colWidth * 1.5) * sx,
      Math.max(12, vLaneTop - 7)
    );
    ctx.fillStyle = 'rgba(147, 197, 253, 0.65)';
    ctx.fillText(
      compactLabel ? '전열 (탱·근딜)' : '◀ 전열 저지 구역 (기사·전사 추천) ▶',
      (gridStartX + colWidth * 4.5) * sx,
      Math.max(12, vLaneTop - 7)
    );

    // 4. 좌측 아군 왕국 성벽 & 우측 마왕군 차원문
    this.renderCastle(ctx, sx, sy, uScale, vw);
    this.renderEnemyPortal(ctx, sx, sy, uScale, vw);

    // 5. 아군 영웅 렌더링
    for (const hero of this.heroes) {
      this.renderHero(ctx, hero, sx, sy, uScale, vw);
    }

    // 6. 적 몬스터 렌더링
    for (const enemy of this.enemies) {
      this.renderEnemy(ctx, enemy, sx, sy, uScale);
    }

    // 7. 투사체 렌더링
    for (const p of this.projectiles) {
      ctx.beginPath();
      const pr = Math.max(3.2, (p.kind === 'heal' ? 6 : 5) * uScale);
      ctx.arc(p.x * sx, p.y * sy, pr, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    }

    // 8. 이펙트 및 플로팅 데미지 텍스트 렌더링
    this.renderEffects(ctx, sx, sy, uScale);
    this.renderBossBanner(ctx, vw);
  }

  renderCastle(ctx, sx, sy, uScale, vw) {
    const { laneTopY, laneHeight, lanes, baseLineX } = CONFIG.CANVAS;
    const wallX = Math.max(4, 18 * sx);
    const wallY = Math.max(14, (laneTopY - 18) * sy);
    const wallW = Math.max(26, (baseLineX - 24) * sx);
    const wallH = (laneHeight * lanes + 24) * sy;

    const wallGrad = ctx.createLinearGradient(0, 0, baseLineX * sx, 0);
    wallGrad.addColorStop(0, '#1e293b');
    wallGrad.addColorStop(1, '#334155');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(wallX, wallY, wallW, wallH);

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = Math.max(1.2, 2 * uScale);
    ctx.strokeRect(wallX, wallY, wallW, wallH);

    // 성벽 흉벽(Battlements)
    const merlonCount = vw < 520 ? 3 : 4;
    const merlonStep = wallW / merlonCount;
    const merlonH = Math.max(6, 12 * sy);
    for (let i = 0; i < merlonCount; i++) {
      ctx.fillStyle = '#475569';
      ctx.fillRect(wallX + i * merlonStep + 2, wallY - merlonH, Math.max(6, merlonStep * 0.65), merlonH + 1);
    }

    const cx = wallX + wallW * 0.5;
    const cy = wallY + wallH * 0.5;
    ctx.font = `${Math.max(20, Math.round(38 * uScale))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🏰', cx, cy - 10 * uScale);

    ctx.font = `bold ${Math.max(9, Math.round(12 * uScale))}px "Malgun Gothic", sans-serif`;
    ctx.fillStyle = '#fde047';
    ctx.fillText(vw < 560 ? `Lv.${this.levels.base}` : `수호 성문 Lv.${this.levels.base}`, cx, cy + 22 * uScale);
  }

  renderEnemyPortal(ctx, sx, sy, uScale, vw) {
    const { laneTopY, laneHeight, lanes } = CONFIG.CANVAS;
    const pulse = Math.sin(performance.now() * 0.004) * 4 * uScale;
    const px = vw - Math.max(16, 38 * sx);
    const outerR = Math.max(15, 32 * uScale) + pulse;

    for (let r = 0; r < lanes; r++) {
      const cy = (laneTopY + r * laneHeight + laneHeight * 0.5) * sy;
      const grad = ctx.createRadialGradient(px, cy, 3, px, cy, outerR);
      grad.addColorStop(0, 'rgba(220, 38, 38, 0.85)');
      grad.addColorStop(0.55, 'rgba(126, 34, 206, 0.55)');
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, cy, outerR, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = `${Math.max(14, Math.round(24 * uScale))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🌀', px, cy);
    }
  }

  renderHero(ctx, hero, sx, sy, uScale, vw) {
    const hx = hero.x * sx;
    const hy = hero.y * sy;
    const hr = 22 * uScale;
    const nowSec = performance.now() * 0.001;
    const heroLv = this.levels[hero.type] || 1;
    const tier = Math.min(3, Math.floor((heroLv - 1) / 25)); // 0:기본, 1:실버(25+), 2:골드(50+), 3:신화(75~100)
    const swing = hero.attackAnim > 0 ? Math.sin((hero.attackAnim / 0.24) * Math.PI) : 0;
    const bob = Math.sin(nowSec * 3.6 + hero.uid * 1.3) * 1.4;

    // 1. 발밑 그림자 및 고레벨 마법진/버프 오라
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(hx, hy + hr * 0.95, hr * 0.95, Math.max(4, 6.5 * uScale), 0, 0, Math.PI * 2);
    ctx.fill();

    if (tier >= 2) {
      ctx.save();
      ctx.strokeStyle = tier === 3 ? 'rgba(250, 204, 21, 0.7)' : 'rgba(56, 189, 248, 0.5)';
      ctx.lineWidth = Math.max(1.2, 1.8 * uScale);
      ctx.beginPath();
      ctx.ellipse(hx, hy + hr * 0.88, hr * 1.12, Math.max(5, 8 * uScale), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (hero.shieldBuffTimer > 0) {
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = Math.max(2, 3 * uScale);
      ctx.beginPath();
      ctx.arc(hx, hy, hr + 7 * uScale, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (this.globalBuffs.clericHasteTimer > 0) {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.68)';
      ctx.lineWidth = Math.max(1.5, 2 * uScale);
      ctx.beginPath();
      ctx.arc(hx, hy, hr + 3.5 * uScale, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. 섬세한 커스텀 2D 캐릭터 일러스트 렌더링 (로컬 좌표계)
    ctx.save();
    ctx.translate(hx + swing * 4.5 * uScale, hy + bob * uScale);
    ctx.scale(uScale, uScale);

    // 신화 티어(Lv.75+) 빛의 날개 장식
    if (tier >= 3) {
      ctx.fillStyle = 'rgba(254, 240, 138, 0.65)';
      ctx.beginPath();
      ctx.moveTo(-4, -2);
      ctx.quadraticCurveTo(-24, -18, -20, 2);
      ctx.quadraticCurveTo(-15, 8, -4, 4);
      ctx.fill();
    }

    const capeWave = Math.sin(nowSec * 5.2 + hero.uid) * 2.5;

    if (hero.type === 'knight') {
      // 망토
      ctx.fillStyle = tier >= 2 ? '#1d4ed8' : '#1e40af';
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.quadraticCurveTo(-19, 4 + capeWave, -16, 17);
      ctx.lineTo(-4, 14);
      ctx.closePath();
      ctx.fill();

      // 강철 부츠
      ctx.fillStyle = '#64748b';
      ctx.fillRect(-7, 12, 5, 7);
      ctx.fillRect(1, 12, 5, 7);

      // 판금 갑옷 몸통
      ctx.fillStyle = tier >= 1 ? '#cbd5e1' : '#94a3b8';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-9, -4);
      ctx.lineTo(8, -4);
      ctx.lineTo(7, 13);
      ctx.lineTo(-8, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 흉갑 십자 문양
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.lineTo(0, 9);
      ctx.moveTo(-4, 3);
      ctx.lineTo(4, 3);
      ctx.stroke();

      // 기사 투구 & 깃털 장식
      ctx.fillStyle = tier >= 2 ? '#facc15' : '#3b82f6';
      ctx.beginPath();
      ctx.moveTo(-2, -20);
      ctx.quadraticCurveTo(-14, -25 + capeWave * 0.5, -13, -13);
      ctx.quadraticCurveTo(-6, -14, -2, -16);
      ctx.fill();

      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, -11, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 바이저 슬릿 & 눈빛
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-2, -13, 8, 3.2);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(2, -12.3, 3, 1.8);

      // 오른손 장검 (공격 시 회전)
      ctx.save();
      ctx.translate(-2, 1);
      ctx.rotate(-0.45 + swing * 1.15);
      ctx.fillStyle = tier >= 1 ? '#f8fafc' : '#cbd5e1';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(18, -4);
      ctx.lineTo(22, -1);
      ctx.lineTo(18, 2);
      ctx.lineTo(0, 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-1, -5, 3, 9);
      ctx.restore();

      // 왼손 대형 카이트 실드
      ctx.fillStyle = hero.shieldBuffTimer > 0 ? '#38bdf8' : '#2563eb';
      ctx.strokeStyle = tier >= 1 ? '#fde047' : '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(6, -6);
      ctx.lineTo(16, -6);
      ctx.lineTo(16, 5);
      ctx.quadraticCurveTo(11, 15, 6, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (hero.type === 'warrior') {
      // 진홍색 전장 스카프
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-5, -5);
      ctx.quadraticCurveTo(-21, -2 + capeWave, -19, 12);
      ctx.lineTo(-6, 6);
      ctx.closePath();
      ctx.fill();

      // 전투 부츠
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-8, 12, 5.5, 7);
      ctx.fillRect(2, 12, 5.5, 7);

      // 흑철·가죽 브리간딘 갑주
      ctx.fillStyle = '#7f1d1d';
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-9, -4);
      ctx.lineTo(9, -4);
      ctx.lineTo(8, 13);
      ctx.lineTo(-8, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 금색 벨트 및 견갑
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-8, 7, 16, 3);
      ctx.fillStyle = tier >= 1 ? '#fca5a5' : '#991b1b';
      ctx.beginPath();
      ctx.arc(-8, -2, 5, 0, Math.PI * 2);
      ctx.fill();

      // 얼굴 & 야성적인 헤어·머리띠
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(0, -11, 7.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-8, -15, 16, 3.2);

      // 날카로운 흑발 & 뿔 장식
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(-9, -14);
      ctx.lineTo(-5, -22);
      ctx.lineTo(0, -17);
      ctx.lineTo(4, -23);
      ctx.lineTo(8, -14);
      ctx.closePath();
      ctx.fill();

      // 강렬한 눈매
      ctx.fillStyle = '#111827';
      ctx.fillRect(1, -11.5, 4.5, 2.2);

      // 양손 대검 (참격 스윙 애니메이션)
      ctx.save();
      ctx.translate(4, 1);
      ctx.rotate(-0.85 + swing * 1.65);
      ctx.fillStyle = tier >= 2 ? '#fef08a' : '#e2e8f0';
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, -3.5);
      ctx.lineTo(22, -4.5);
      ctx.lineTo(27, 0);
      ctx.lineTo(22, 4.5);
      ctx.lineTo(0, 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-2, -7, 3.5, 14);
      ctx.restore();
    } else if (hero.type === 'archer') {
      // 화살통 (등 뒤)
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-12, -12, 5, 14);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(-13, -15, 2, 4);
      ctx.fillRect(-10, -15, 2, 4);

      // 숲의 레인저 망토
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(-5, -5);
      ctx.quadraticCurveTo(-18, 5 + capeWave, -14, 16);
      ctx.lineTo(-3, 13);
      ctx.closePath();
      ctx.fill();

      // 가죽 부츠 & 튜닉
      ctx.fillStyle = '#713f12';
      ctx.fillRect(-6, 12, 4.5, 7);
      ctx.fillRect(2, 12, 4.5, 7);

      ctx.fillStyle = '#16a34a';
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-8, -4);
      ctx.lineTo(7, -4);
      ctx.lineTo(8, 13);
      ctx.lineTo(-7, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 대각선 가죽 스트랩
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-6, -3);
      ctx.lineTo(6, 11);
      ctx.stroke();

      // 엘프 귀 & 얼굴 & 후드 모자
      ctx.fillStyle = '#ffedd5';
      ctx.beginPath();
      ctx.arc(0, -11, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, -11);
      ctx.lineTo(-12, -13);
      ctx.lineTo(-6, -8);
      ctx.fill();

      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.moveTo(-9, -12);
      ctx.quadraticCurveTo(-2, -23, 9, -13);
      ctx.closePath();
      ctx.fill();

      // 깃털 장식 & 에메랄드 눈동자
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-3, -18);
      ctx.quadraticCurveTo(-10, -24, -12, -20);
      ctx.stroke();

      ctx.fillStyle = '#059669';
      ctx.fillRect(2.5, -12, 2.5, 2.5);

      // 리커브 장궁 & 화살
      ctx.save();
      ctx.translate(9 - swing * 2.5, 0);
      ctx.strokeStyle = tier >= 2 ? '#fde047' : '#d97706';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(-3, 0, 13, -1.15, 1.15);
      ctx.stroke();

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(2, -11.5);
      ctx.lineTo(-2 - swing * 3, 0);
      ctx.lineTo(2, 11.5);
      ctx.stroke();

      if (swing < 0.6) {
        ctx.strokeStyle = '#86efac';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-1, 0);
        ctx.lineTo(14, 0);
        ctx.stroke();
      }
      ctx.restore();
    } else if (hero.type === 'cleric') {
      // 머리 위 신성 헤일로 링
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, -22, 7.5, 2.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 백색·금빛 사제 로브
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-7, -4);
      ctx.lineTo(7, -4);
      ctx.lineTo(10, 17);
      ctx.lineTo(-10, 17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 금빛 스톨(영대) 리본
      ctx.fillStyle = '#eab308';
      ctx.fillRect(-4, -3, 2.5, 18);
      ctx.fillRect(1.5, -3, 2.5, 18);

      // 온화한 얼굴 & 주교 서클릿
      ctx.fillStyle = '#ffedd5';
      ctx.beginPath();
      ctx.arc(0, -11, 7.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(-2, -13, 7.8, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(2, -14, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#334155';
      ctx.fillRect(2, -11, 2.4, 2);

      // 날개 달린 태양 성소 지팡이
      ctx.save();
      ctx.translate(10, 2 - swing * 4);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(0, 15);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.quadraticCurveTo(-8, -21, -6, -12);
      ctx.moveTo(0, -15);
      ctx.quadraticCurveTo(8, -21, 6, -12);
      ctx.fill();

      ctx.fillStyle = swing > 0 ? '#fef08a' : '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, -16, 4.2 + swing * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();

    // 3. 체력 바 & 레벨·저지 현황 배지
    const barW = Math.min(CONFIG.CANVAS.colWidth * sx - 4, Math.max(26, 46 * uScale));
    const barH = Math.max(4, Math.round(6 * uScale));
    const bx = hx - barW * 0.5;
    const by = hy - hr - barH - 7 * uScale;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(bx, by, barW, barH);
    ctx.fillStyle = tier >= 3 ? '#facc15' : '#22c55e';
    ctx.fillRect(bx, by, barW * clamp(hero.hp / hero.maxHp, 0, 1), barH);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, barW, barH);

    const load = this.getHeroCurrentBlockLoad(hero.uid);
    const cap = this.getHeroBlockCapacity(hero);
    ctx.font = `bold ${Math.max(8.5, Math.round(10 * uScale))}px "Malgun Gothic", sans-serif`;
    ctx.fillStyle = load >= cap ? '#fca5a5' : '#cbd5e1';
    ctx.fillText(vw < 560 ? `${load}/${cap}` : `저지 ${load}/${cap}`, hx, hy + hr + 10 * uScale);
  }

  renderEnemy(ctx, enemy, sx, sy, uScale) {
    const ex = enemy.x * sx;
    const ey = enemy.y * sy;
    const er = enemy.radius * uScale;
    const nowSec = performance.now() * 0.001;
    const stride = enemy.blockedById ? 0 : Math.sin(nowSec * 8 + enemy.uid) * 2.2;
    const swing = enemy.attackAnim > 0 ? Math.sin((enemy.attackAnim / 0.24) * Math.PI) : 0;

    // 1. 발밑 그림자 & 보스 전용 회전 마법진 오라
    ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    ctx.beginPath();
    ctx.ellipse(ex, ey + er * 0.96, er * 0.98, Math.max(3.5, 6.5 * uScale), 0, 0, Math.PI * 2);
    ctx.fill();

    if (enemy.isBoss) {
      ctx.save();
      ctx.strokeStyle = enemy.color;
      ctx.globalAlpha = 0.55 + Math.sin(nowSec * 4) * 0.2;
      ctx.lineWidth = Math.max(2, 2.8 * uScale);
      ctx.beginPath();
      ctx.ellipse(ex, ey + er * 0.9, er * 1.25, Math.max(6, 10 * uScale), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (enemy.slowTimer > 0) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = Math.max(1.8, 2.5 * uScale);
      ctx.beginPath();
      ctx.arc(ex, ey, er + 3.5 * uScale, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. 몬스터·보스별 정밀 커스텀 2D 일러스트 렌더링 (좌측 성문 방향 주시)
    const unitRatio = enemy.radius / 20;
    ctx.save();
    ctx.translate(ex - swing * 4.5 * uScale, ey - Math.abs(stride) * 0.6 * uScale);
    ctx.scale(uScale * unitRatio, uScale * unitRatio);

    if (enemy.type === 'bat') {
      const flap = Math.sin(nowSec * 18 + enemy.uid) * 10;
      ctx.fillStyle = '#312e81';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(-18, -16 + flap, -22, 4 + flap * 0.5);
      ctx.quadraticCurveTo(-10, 4, 0, 3);
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(18, -16 + flap, 22, 4 + flap * 0.5);
      ctx.quadraticCurveTo(10, 4, 0, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-5, -2, 2.5, 2.2);
      ctx.fillRect(-1, -2, 2.5, 2.2);
    } else if (enemy.type === 'goblin') {
      ctx.fillStyle = '#365314';
      ctx.fillRect(-5 + stride * 0.4, 10, 4, 6);
      ctx.fillRect(1 - stride * 0.4, 10, 4, 6);

      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(-7, -2);
      ctx.lineTo(7, -2);
      ctx.lineTo(6, 11);
      ctx.lineTo(-6, 11);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(0, -9, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(5, -10);
      ctx.lineTo(15, -14);
      ctx.lineTo(6, -6);
      ctx.fill();

      ctx.fillStyle = '#facc15';
      ctx.fillRect(-5, -11, 3, 2.4);

      ctx.save();
      ctx.translate(-8, 2);
      ctx.rotate(0.3 - swing * 1.1);
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(-12, 0);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (enemy.type === 'orc' || enemy.type === 'berserker') {
      const isZerk = enemy.type === 'berserker';
      ctx.fillStyle = '#292524';
      ctx.fillRect(-6 + stride * 0.4, 11, 5, 7);
      ctx.fillRect(2 - stride * 0.4, 11, 5, 7);

      ctx.fillStyle = isZerk ? '#9f1239' : '#9a3412';
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-10, -4);
      ctx.lineTo(10, -4);
      ctx.lineTo(8, 12);
      ctx.lineTo(-9, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isZerk ? '#fb7185' : '#65a30d';
      ctx.beginPath();
      ctx.arc(0, -10, 8.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.lineTo(-8, -10);
      ctx.lineTo(-4, -7);
      ctx.fill();
      if (isZerk) {
        ctx.beginPath();
        ctx.moveTo(-4, -16);
        ctx.lineTo(-10, -23);
        ctx.lineTo(-1, -17);
        ctx.moveTo(4, -16);
        ctx.lineTo(10, -23);
        ctx.lineTo(1, -17);
        ctx.fill();
      }

      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-5.5, -12, 3.2, 2.2);

      ctx.save();
      ctx.translate(-9, 0);
      ctx.rotate(0.5 - swing * 1.3);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(0, 10);
      ctx.stroke();
      ctx.fillStyle = isZerk ? '#f43f5e' : '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.quadraticCurveTo(-11, -12, -10, -2);
      ctx.lineTo(0, -3);
      ctx.fill();
      ctx.restore();
    } else if (enemy.type === 'skeleton') {
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.lineTo(7, -4);
      ctx.lineTo(9, 14);
      ctx.lineTo(-7, 14);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.6;
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        ctx.moveTo(-4, 0 + r * 3.5);
        ctx.lineTo(4, 0 + r * 3.5);
        ctx.stroke();
      }

      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.arc(0, -10, 7.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#a855f7';
      ctx.fillRect(-5, -11.5, 2.8, 2.8);

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-6, 1, 10, Math.PI * 0.65, Math.PI * 1.35);
      ctx.stroke();
    } else if (enemy.type === 'darkmage') {
      ctx.fillStyle = '#3b0764';
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-6, -4);
      ctx.lineTo(6, -4);
      ctx.lineTo(10, 16);
      ctx.lineTo(-9, 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.arc(0, -10, 6.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#581c87';
      ctx.beginPath();
      ctx.moveTo(-11, -13);
      ctx.lineTo(11, -13);
      ctx.lineTo(2, -26);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#e879f9';
      ctx.fillRect(-4.5, -11, 2.6, 2.2);

      const orbPulse = Math.sin(nowSec * 6 + enemy.uid) * 1.5;
      ctx.fillStyle = '#c084fc';
      ctx.beginPath();
      ctx.arc(-13, -3 + orbPulse, 4.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (enemy.type === 'golem' || enemy.type === 'ironknight') {
      const isKnight = enemy.type === 'ironknight';
      ctx.fillStyle = isKnight ? '#334155' : '#2e1065';
      ctx.strokeStyle = isKnight ? '#94a3b8' : '#a855f7';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-11, -7);
      ctx.lineTo(11, -7);
      ctx.lineTo(13, 13);
      ctx.lineTo(-12, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isKnight ? '#475569' : '#4c1d95';
      ctx.beginPath();
      ctx.arc(0, -12, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isKnight ? '#ef4444' : '#e879f9';
      ctx.fillRect(-5, -13, 4.5, 2.4);
      ctx.beginPath();
      ctx.arc(0, 2, 3.8, 0, Math.PI * 2);
      ctx.fill();

      if (isKnight) {
        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#cbd5e1';
        ctx.fillRect(-15, -5, 6, 16);
        ctx.strokeRect(-15, -5, 6, 16);
      }
    } else {
      const wingFlap = Math.sin(nowSec * 5) * 4;
      if (enemy.type === 'boss_balrog' || enemy.type === 'boss_dragon' || enemy.type === 'boss_ifrit') {
        ctx.fillStyle = enemy.type === 'boss_dragon' ? 'rgba(8, 145, 178, 0.8)' : 'rgba(153, 27, 27, 0.82)';
        ctx.strokeStyle = enemy.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(2, -4);
        ctx.quadraticCurveTo(24, -22 + wingFlap, 22, 5);
        ctx.quadraticCurveTo(13, 8, 4, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = '#18181b';
      ctx.strokeStyle = enemy.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-11, -5);
      ctx.lineTo(11, -5);
      ctx.lineTo(13, 14);
      ctx.lineTo(-13, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = enemy.color;
      ctx.beginPath();
      ctx.arc(0, 3, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = enemy.type === 'boss_troll' ? '#059669' : enemy.type === 'boss_lich' ? '#e2e8f0' : '#27272a';
      ctx.beginPath();
      ctx.arc(0, -11, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(-7, -17);
      ctx.lineTo(-9, -25);
      ctx.lineTo(-3, -19);
      ctx.lineTo(0, -26);
      ctx.lineTo(3, -19);
      ctx.lineTo(9, -25);
      ctx.lineTo(7, -17);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-5.5, -12.5, 4, 2.5);

      ctx.save();
      ctx.translate(-11, 1);
      ctx.rotate(0.4 - swing * 1.2);
      ctx.fillStyle = enemy.color;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(-7, -6);
      ctx.lineTo(-2, 12);
      ctx.lineTo(3, 12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    if (enemy.stunTimer > 0) {
      ctx.font = `${Math.max(11, Math.round(14 * uScale))}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('💫', ex, ey - er - 14 * uScale);
    }

    // 3. 체력 바
    const barW = Math.max(24 * uScale, er * 2);
    const barH = Math.max(3.5, (enemy.isBoss ? 8 : 5) * uScale);
    const bx = ex - barW * 0.5;
    const by = ey - er - barH - 6 * uScale;
    ctx.fillStyle = '#090d16';
    ctx.fillRect(bx, by, barW, barH);
    ctx.fillStyle = enemy.isBoss ? enemy.color : '#ef4444';
    ctx.fillRect(bx, by, barW * clamp(enemy.hp / enemy.maxHp, 0, 1), barH);
  }

  renderEffects(ctx, sx, sy, uScale) {
    for (const fx of this.effects) {
      const progress = clamp(fx.elapsed / fx.duration, 0, 1);
      const vx = fx.x * sx;
      const vy = fx.y * sy;

      if (fx.type === 'ring' || fx.type === 'shockwave') {
        const r = fx.radius + (fx.maxRadius - fx.radius) * progress;
        ctx.save();
        ctx.globalAlpha = (1 - progress) * (fx.alpha || 0.8);
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = (fx.type === 'shockwave' ? 5 : 3) * uScale;
        ctx.beginPath();
        ctx.ellipse(vx, vy, Math.max(4, r * sx), Math.max(4, r * sy), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (fx.type === 'slash') {
        const d = 16 * uScale;
        ctx.save();
        ctx.globalAlpha = 1 - progress;
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = Math.max(2, 3 * uScale);
        ctx.beginPath();
        ctx.moveTo(vx - d, vy - d);
        ctx.lineTo(vx + d, vy + d);
        ctx.stroke();
        ctx.restore();
      } else if (fx.type === 'arrowRain') {
        ctx.save();
        ctx.globalAlpha = 1 - progress;
        ctx.strokeStyle = fx.color;
        ctx.lineWidth = Math.max(1.6, 2.5 * uScale);
        for (let k = -1; k <= 1; k++) {
          const ox = k * 9 * uScale;
          ctx.beginPath();
          ctx.moveTo(vx + ox - 12 * uScale, vy - (52 - progress * 34) * uScale);
          ctx.lineTo(vx + ox, vy + progress * 10 * uScale);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    ctx.font = `bold ${Math.max(10, Math.round(13 * uScale))}px "Malgun Gothic", sans-serif`;
    ctx.textAlign = 'center';
    for (const ft of this.floatingTexts) {
      const alpha = clamp(1 - ft.elapsed / ft.duration, 0, 1);
      const vx = ft.x * sx;
      const vy = ft.y * sy;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#000000';
      ctx.fillText(ft.text, vx + 1, vy + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, vx, vy);
      ctx.restore();
    }
  }

  renderBossBanner(ctx, vw) {
    const activeBosses = this.enemies
      .filter((e) => e.isBoss && e.hp > 0)
      .sort((a, b) => b.maxHp - a.maxHp);
    if (activeBosses.length === 0) return;
    const boss = activeBosses[0];

    const bw = Math.min(440, vw - 40);
    const bh = vw < 520 ? 11 : 15;
    const bx = (vw - bw) * 0.5;
    const by = 10;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.fillRect(bx - 10, by - 6, bw + 20, bh + 24);
    ctx.strokeStyle = boss.color || '#dc2626';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(bx - 10, by - 6, bw + 20, bh + 24);

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(bx, by + 11, bw, bh);
    ctx.fillStyle = boss.color || '#dc2626';
    ctx.fillRect(bx, by + 11, bw * clamp(boss.hp / boss.maxHp, 0, 1), bh);

    ctx.font = `bold ${vw < 520 ? 10 : 12}px "Malgun Gothic", sans-serif`;
    ctx.fillStyle = '#fef2f2';
    ctx.textAlign = 'center';
    const extraCount = activeBosses.length > 1 ? ` 외 ${activeBosses.length - 1}` : '';
    ctx.fillText(`${boss.emoji} ${boss.name}${extraCount} (${boss.hp} / ${boss.maxHp})`, vw * 0.5, by + 3);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.defendersGame = new DefendersGame();
});
