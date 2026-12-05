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
    initialCost: 24,
    maxCost: 50,
    costRegenPerSec: 1.9,
    initialGold: 60,
    maxPartyUnits: 10,
    retreatRefundRatio: 0.5,
    waveClearHealRatio: 0.25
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
      cost: 11,
      maxHp: 560,
      atk: 28,
      def: 16,
      heal: 0,
      attackInterval: 1.12,
      range: 86,
      blockCount: 3,
      cleaveTargets: 1,
      armorPierce: 0.15,
      critChance: 0.06,
      critMultiplier: 1.5,
      preferredCols: [4, 5, 3, 2, 1, 0]
    },
    warrior: {
      id: 'warrior',
      name: '전사',
      role: '근접·관통딜',
      emoji: '⚔️',
      color: '#ef4444',
      cost: 13,
      maxHp: 390,
      atk: 58,
      def: 10,
      heal: 0,
      attackInterval: 0.92,
      range: 152,
      blockCount: 2,
      cleaveTargets: 2,
      armorPierce: 0.35,
      critChance: 0.16,
      critMultiplier: 1.6,
      preferredCols: [3, 4, 5, 2, 1, 0]
    },
    archer: {
      id: 'archer',
      name: '궁수',
      role: '원거리·치명',
      emoji: '🏹',
      color: '#22c55e',
      cost: 15,
      maxHp: 130,
      atk: 26,
      def: 1,
      heal: 0,
      attackInterval: 0.92,
      range: 340,
      blockCount: 1,
      cleaveTargets: 1,
      armorPierce: 0,
      critChance: 0.22,
      critMultiplier: 1.55,
      preferredCols: [1, 2, 0, 3, 4, 5]
    },
    cleric: {
      id: 'cleric',
      name: '성직자',
      role: '회복·지원',
      emoji: '✨',
      color: '#eab308',
      cost: 12,
      maxHp: 210,
      atk: 20,
      def: 4,
      heal: 54,
      attackInterval: 1.15,
      range: 285,
      blockCount: 1,
      cleaveTargets: 1,
      armorPierce: 0.2,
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
    heroBaseCost: 75,
    heroCostStep: 32,
    quadFactor: 0.025,
    hpGrowthPerLv: 0.16,
    atkGrowthPerLv: 0.16,
    healGrowthPerLv: 0.19,
    defGrowthPerLv: 2.2,
    baseUpgradeCost: 80,
    baseCostStep: 34
  },

  ENEMIES: {
    goblin: {
      id: 'goblin',
      name: '고블린 척후병',
      emoji: '👺',
      color: '#4ade80',
      radius: 17,
      maxHp: 175,
      atk: 24,
      def: 2,
      speed: 78,
      range: 28,
      attackInterval: 0.9,
      blockWeight: 1,
      rangedResist: 0,
      baseDamage: 30,
      goldReward: 11,
      costReward: 1.0
    },
    orc: {
      id: 'orc',
      name: '오크 전사',
      emoji: '👹',
      color: '#f97316',
      radius: 21,
      maxHp: 420,
      atk: 38,
      def: 8,
      speed: 54,
      range: 32,
      attackInterval: 1.15,
      blockWeight: 1,
      rangedResist: 0.22,
      baseDamage: 45,
      goldReward: 16,
      costReward: 1.4
    },
    skeleton: {
      id: 'skeleton',
      name: '해골 저격수',
      emoji: '💀',
      color: '#cbd5e1',
      radius: 18,
      maxHp: 255,
      atk: 36,
      def: 4,
      speed: 52,
      range: 315,
      attackInterval: 1.25,
      blockWeight: 1,
      rangedResist: 0.1,
      baseDamage: 35,
      goldReward: 15,
      costReward: 1.3
    },
    bat: {
      id: 'bat',
      name: '그림자 박쥐',
      emoji: '🦇',
      color: '#38bdf8',
      radius: 15,
      maxHp: 215,
      atk: 32,
      def: 2,
      speed: 108,
      range: 26,
      attackInterval: 0.8,
      blockWeight: 1,
      rangedResist: 0.12,
      baseDamage: 32,
      goldReward: 14,
      costReward: 1.1
    },
    golem: {
      id: 'golem',
      name: '암흑 골렘',
      emoji: '🗿',
      color: '#a855f7',
      radius: 26,
      maxHp: 1150,
      atk: 62,
      def: 16,
      speed: 36,
      range: 36,
      attackInterval: 1.55,
      blockWeight: 2,
      rangedResist: 0.45,
      baseDamage: 85,
      goldReward: 32,
      costReward: 2.5
    },
    darkmage: {
      id: 'darkmage',
      name: '암흑 마도사',
      emoji: '🧙',
      color: '#c084fc',
      radius: 19,
      maxHp: 410,
      atk: 58,
      def: 6,
      speed: 44,
      range: 340,
      attackInterval: 1.35,
      blockWeight: 1,
      rangedResist: 0.15,
      baseDamage: 50,
      goldReward: 24,
      costReward: 1.8
    },
    berserker: {
      id: 'berserker',
      name: '혈투 광전사',
      emoji: '🐗',
      color: '#fb7185',
      radius: 22,
      maxHp: 720,
      atk: 78,
      def: 10,
      speed: 80,
      range: 32,
      attackInterval: 0.88,
      blockWeight: 1,
      rangedResist: 0.2,
      baseDamage: 65,
      goldReward: 28,
      costReward: 2.0
    },
    ironknight: {
      id: 'ironknight',
      name: '흑철 중갑병',
      emoji: '🤖',
      color: '#94a3b8',
      radius: 25,
      maxHp: 1500,
      atk: 72,
      def: 28,
      speed: 40,
      range: 36,
      attackInterval: 1.4,
      blockWeight: 2,
      rangedResist: 0.55,
      baseDamage: 95,
      goldReward: 38,
      costReward: 2.8
    },
    boss_troll: {
      id: 'boss_troll',
      isBoss: true,
      name: '트롤 군주 크로그',
      emoji: '🧌',
      color: '#10b981',
      radius: 32,
      maxHp: 2800,
      atk: 68,
      def: 14,
      speed: 31,
      range: 44,
      attackInterval: 1.35,
      skillType: 'roar',
      skillInterval: 6.2,
      skillRadius: 185,
      skillDamage: 48,
      selfHealRatio: 0.08,
      blockWeight: 3,
      rangedResist: 0.35,
      baseDamage: 200,
      goldReward: 150,
      costReward: 5.5
    },
    boss_lich: {
      id: 'boss_lich',
      isBoss: true,
      name: '사령왕 리치 로드',
      emoji: '☠️',
      color: '#8b5cf6',
      radius: 32,
      maxHp: 3800,
      atk: 76,
      def: 16,
      speed: 28,
      range: 320,
      attackInterval: 1.3,
      skillType: 'necromancy',
      skillInterval: 7.0,
      skillRadius: 240,
      allyHealRatio: 0.14,
      summonList: ['skeleton', 'bat'],
      blockWeight: 3,
      rangedResist: 0.3,
      baseDamage: 240,
      goldReward: 220,
      costReward: 6.5
    },
    boss_ifrit: {
      id: 'boss_ifrit',
      isBoss: true,
      name: '화염 거신 이프리트',
      emoji: '🔥',
      color: '#f97316',
      radius: 34,
      maxHp: 5400,
      atk: 94,
      def: 22,
      speed: 30,
      range: 48,
      attackInterval: 1.35,
      skillType: 'inferno',
      skillInterval: 5.8,
      skillRadius: 225,
      skillDamage: 82,
      blockWeight: 3,
      rangedResist: 0.4,
      baseDamage: 300,
      goldReward: 310,
      costReward: 7.5
    },
    boss_dragon: {
      id: 'boss_dragon',
      isBoss: true,
      name: '심연 고룡 드레드윙',
      emoji: '🐲',
      color: '#06b6d4',
      radius: 35,
      maxHp: 6800,
      atk: 105,
      def: 25,
      speed: 31,
      range: 300,
      attackInterval: 1.3,
      skillType: 'dragonBreath',
      skillInterval: 5.5,
      skillRadius: 250,
      skillDamage: 92,
      blockWeight: 3,
      rangedResist: 0.35,
      baseDamage: 360,
      goldReward: 420,
      costReward: 9.0
    },
    boss_balrog: {
      id: 'boss_balrog',
      isBoss: true,
      name: '심연의 마왕 발록',
      emoji: '🐉',
      color: '#dc2626',
      radius: 36,
      maxHp: 8500,
      atk: 118,
      def: 30,
      speed: 28,
      range: 52,
      attackInterval: 1.25,
      skillType: 'apocalypse',
      skillInterval: 5.2,
      skillRadius: 235,
      skillDamage: 105,
      meteorCount: 3,
      meteorDamage: 90,
      blockWeight: 4,
      rangedResist: 0.42,
      baseDamage: 450,
      goldReward: 560,
      costReward: 11.0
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
  },

  LORE: {
    storyTitle: '📜 아르카디아 왕국 수호전 - 배경 스토리',
    storyText:
      '평화롭던 아르카디아 왕국을 수호하던 고대의 봉인이 100년 만에 깨어났습니다. 심연의 마왕 발록과 5대 군주 보스들이 10개 대륙의 차원문을 열어 왕국의 최후 보루인 「수호 성문」을 향해 총공세를 개시했습니다. 당신은 왕국 수호기사단장으로서 기사·전사·궁수·성직자 4직업 영웅을 전략적으로 배치하고 육성해, 총 100단계의 침공을 막아내야 합니다!',
    heroGuides: {
      knight: {
        title: '성기사단 선봉장 · 기사',
        bio: '왕국 최전선에서 대형 카이트 방패로 아군을 지키는 철벽 수호자입니다.',
        mechanics:
          '높은 체력·방어력과 기본 저지 수 3을 보유해 적의 진군을 차단하고, 같은 라인 후방의 궁수·성직자를 향해 날아오는 적 원거리 투사체를 몸으로 대신 받아냅니다.',
        growth: '15레벨마다 기본 저지 수 +1 (최대 9명 저지) · 25/50/75레벨 갑주·마법진·빛의 날개 진화'
      },
      warrior: {
        title: '진홍의 대검객 · 전사',
        bio: '거대한 양손 대검으로 중장갑 적의 방어선을 단숨에 분쇄하는 근접 파괴자입니다.',
        mechanics:
          '기사 바로 뒤 칸에서도 기사 앞에 막힌 적을 함께 타격하는 넓은 근접 사거리(152)와 동시 다중 참격(기본 2명), 그리고 적 방어력 35% 관통 능력을 갖춰 골렘·중갑병 처치에 필수적입니다.',
        growth: '20레벨마다 동시 참격 대상 +1 (최대 6명) · 25/50/75레벨 대검·오라·날개 진화'
      },
      archer: {
        title: '에메랄드 엘프 명사수 · 궁수',
        bio: '날카로운 시력으로 치명적인 화살을 쏘아 적의 약점을 꿰뚫는 원거리 저격수입니다.',
        mechanics:
          '높은 치명타율과 긴 사거리(340)로 후열에서 핵심 화력을 지원합니다. 체력이 낮은 유리대포이며 중장갑 적의 원거리 저항(🛡️) 영향을 받으므로 반드시 기사·전사와 함께 편성해야 합니다.',
        growth: '레벨업 시 사거리·치명타 확률 지속 상승 · 25/50/75레벨 황금궁·오라·날개 진화'
      },
      cleric: {
        title: '성소의 축복 대신관 · 성직자',
        bio: '신성한 빛으로 쓰러져가는 전열을 일으켜 세우고 파티의 전투력을 끌어올리는 치유사입니다.',
        mechanics:
          '사거리 내 체력 비율이 가장 낮은 아군을 자동으로 우선 치유하며, 주변 아군이 모두 최대 체력일 때는 방어력 20%를 관통하는 신성 탄환으로 적을 지원 사격합니다.',
        growth: '30/60/90레벨 달성 시 동시 치유 대상 +1명 증가 (최대 4명 동시 회복) · 외형 진화'
      }
    },
    enemyGuides: {
      goblin: {
        role: '고속 돌격병',
        desc: '빠른 이동속도로 떼 지어 몰려오는 척후병입니다. 전열 저지가 비어있으면 순식간에 후열 궁수를 덮칩니다.'
      },
      orc: {
        role: '근접 보병 · 원거리저항 22%',
        desc: '튼튼한 체력과 원거리 피해 저항을 지닌 주력 전사입니다. 기사 저지 + 전사 참격으로 처리하세요.'
      },
      skeleton: {
        role: '전진 원거리 저격수',
        desc: '사거리 315에서 아군을 저격하며 천천히 전진(Attack-Move)합니다. 전열 기사로 화살을 받아내야 후열이 안전합니다.'
      },
      bat: {
        role: '초고속 기습 유닛',
        desc: '매우 빠른 속도로 날아와 전열 저지 수를 순식간에 채우는 교란 몬스터입니다. 궁수 화살 폭우나 전사 광역딜이 효과적입니다.'
      },
      golem: {
        role: '중장갑 탱커 · 원거리저항 45%',
        desc: '저지 수 2를 차지하고 화살 피해를 45% 경감합니다. 방어 관통 근접딜을 가진 전사 배치와 대지 분쇄 스킬이 핵심입니다.'
      },
      darkmage: {
        role: '장거리 마법 포격',
        desc: '사거리 340에서 높은 마법 피해를 퍼부으며 전진합니다. 성직자 치유와 빠른 집중 화력으로 제압해야 합니다.'
      },
      berserker: {
        role: '고화력 돌격 광전사',
        desc: '빠른 속도와 매서운 공격력으로 전열 기사를 강하게 압박합니다. 기사의 [1] 절대 방벽 타이밍이 중요합니다.'
      },
      ironknight: {
        role: '철벽 중갑병 · 원거리저항 55%',
        desc: '높은 방어력(28+)과 대형 방패로 원거리 공격을 55% 막아냅니다. 전사의 방어 관통 참격으로 뚫어내세요.'
      },
      boss_troll: {
        role: '1장 보스 · 재생 & 포효',
        desc: '주기적으로 최대 체력 8%를 자가 회복하고 주변 전열에 충격파를 날립니다. 전사 [2] 대지 분쇄 기절로 딜타임을 여세요.'
      },
      boss_lich: {
        role: '2장 보스 · 원거리 사령 소환',
        desc: '원거리 암흑구 공격과 함께 주변 적군을 치유하고 해골·박쥐를 즉시 소환합니다. 소환 직후 광역 스킬로 정리하세요.'
      },
      boss_ifrit: {
        role: '3장 보스 · 대구경 업화 폭발',
        desc: '넓은 반경(225)에 강력한 화염 폭발을 일으킵니다. 성직자 [4] 천상의 축복으로 전군 체력을 관리하세요.'
      },
      boss_dragon: {
        role: '4장 보스 · 장거리 심연 브레스',
        desc: '원거리 포격과 반경 250의 냉기·암흑 브레스를 뿜는 고룡입니다. 4직업 완전체 시너지와 분산 배치가 유리합니다.'
      },
      boss_balrog: {
        role: '최종 대군주 · 종말 & 운석 낙하',
        desc: '저지 수 4가 필요하며 광역 충격파와 후열 영웅 머리 위 암흑 운석(3발)을 떨어뜨립니다. 모든 액티브 스킬을 연계해 격파하세요.'
      }
    }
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
    if (w === 1) {
      pool = ['goblin', 'orc', 'goblin', 'skeleton', 'orc'];
    } else if (w <= 3) {
      pool = ['goblin', 'orc', 'skeleton', 'bat', 'orc', 'golem'];
    } else if (w <= 8) {
      pool = ['orc', 'skeleton', 'bat', 'golem', 'darkmage', 'orc'];
    } else if (w <= 18) {
      pool = ['bat', 'skeleton', 'golem', 'darkmage', 'berserker', 'ironknight'];
    } else if (w <= 35) {
      pool = ['bat', 'darkmage', 'berserker', 'golem', 'ironknight', 'berserker', 'darkmage'];
    } else {
      pool = ['bat', 'darkmage', 'berserker', 'ironknight', 'darkmage', 'ironknight', 'berserker', 'golem'];
    }

    const totalCount = Math.min(48, 12 + Math.floor(idx * 0.34) + (isBossWave ? 4 : 0));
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

    const spawnInterval = Math.max(0.42, Number((1.28 - idx * 0.009).toFixed(2)));
    const squadSize = w >= 15 ? 3 : w >= 2 ? 2 : 1;
    const baseClear = Math.round(95 + idx * 42 + Math.pow(idx, 1.58) * 5.8);
    const clearGold = isMajorBoss ? Math.round(baseClear * 1.45) : isMidBoss ? Math.round(baseClear * 1.22) : baseClear;

    CONFIG.WAVES.push({
      wave: w,
      isBossWave,
      title,
      spawnInterval,
      squadSize,
      clearGold,
      enemies
    });
  }
})();

const ENEMY_CUSTOM_STORAGE_KEY = 'defenders1_custom_enemies_v1';
const BOOKMARK_STORAGE_KEY = 'defenders1_bookmarks_v1';
const BOOKMARK_SLOT_COUNT = 3;
const ENEMY_IMAGE_DB_NAME = 'defenders1_custom_images_db';
const ENEMY_IMAGE_STORE_NAME = 'enemySprites';
const ENEMY_IMAGE_FALLBACK_KEY = 'defenders1_custom_enemy_images_v1';
const ENEMY_IMAGE_EXPORT_SIZE = 256;
const ENEMY_IMAGE_MAX_RAW_BYTES = 20 * 1024 * 1024; // 원본 최대 20MB (어떤 해상도든 256×256 자동 조정)

const SHOP_ITEMS = [
  {
    id: 'hpBoost',
    key: 'Q',
    icon: '❤️',
    name: '생명력 강화 영약',
    basePrice: 80,
    maxStack: 5,
    duration: 15,
    buffKey: 'hpBoostTimer',
    desc: '모든 영웅 체력 60% 즉시 회복 + 성문 25% 수리 + 15초간 전 영웅 최대체력 +35% 증폭'
  },
  {
    id: 'invincible',
    key: 'W',
    icon: '🛡️',
    name: '황금 무적 영약',
    basePrice: 140,
    maxStack: 5,
    duration: 6,
    buffKey: 'invincibleTimer',
    desc: '6초간 모든 아군 영웅과 성문이 완전 무적 상태가 되어 어떠한 피해도 받지 않습니다'
  },
  {
    id: 'frenzy',
    key: 'E',
    icon: '🔥',
    name: '광폭 화력 비약',
    basePrice: 110,
    maxStack: 5,
    duration: 8,
    buffKey: 'frenzyTimer',
    desc: '8초간 전 영웅 공격력 +55%, 공격속도 +45%, 치명타 확률 +25% 폭발적 강화'
  },
  {
    id: 'freeze',
    key: 'R',
    icon: '❄️',
    name: '절대 빙결 물약',
    basePrice: 120,
    maxStack: 5,
    duration: 4.5,
    buffKey: null,
    desc: '전장의 모든 몬스터·보스를 4.5초간 완전 빙결(기절)시키고 8.5초간 이동속도 40% 둔화'
  },
  {
    id: 'manaSurge',
    key: 'T',
    icon: '💧',
    name: '마나 폭주 영약',
    basePrice: 70,
    maxStack: 5,
    duration: 10,
    buffKey: 'manaSurgeTimer',
    desc: '즉시 소환 코스트 +25 회복 + 10초간 코스트 자연 회복 속도 2배 가속'
  },
  {
    id: 'goldRush',
    key: 'Y',
    icon: '💰',
    name: '황금 축복 비약',
    basePrice: 95,
    maxStack: 5,
    duration: 15,
    buffKey: 'goldRushTimer',
    desc: '15초간 적 처치 골드 2배 획득 + 모든 직업 액티브 스킬 쿨타임 즉시 50% 단축'
  }
];

const ENEMY_VISUAL_OPTIONS = [
  { id: 'bat', label: '🦇 그림자 박쥐형' },
  { id: 'goblin', label: '👺 고블린형' },
  { id: 'orc', label: '👹 오크 전사형' },
  { id: 'berserker', label: '🪓 광전사 뿔형' },
  { id: 'skeleton', label: '💀 스켈레톤 궁수형' },
  { id: 'darkmage', label: '🧙 암흑 마법사형' },
  { id: 'golem', label: '🗿 옵시디언 골렘형' },
  { id: 'ironknight', label: '🛡️ 흑철 중갑기사형' },
  { id: 'boss_troll', label: '👑 보스: 트롤 군주형' },
  { id: 'boss_lich', label: '👑 보스: 리치 군주형' },
  { id: 'boss_ifrit', label: '👑 보스: 화염 날개 군주형' },
  { id: 'boss_dragon', label: '👑 보스: 빙룡 군주형' },
  { id: 'boss_balrog', label: '👑 보스: 마왕 발록형' }
];

const ENEMY_ACCESSORY_OPTIONS = [
  { id: 'none', label: '없음 (기본 외형)' },
  { id: 'crown', label: '👑 황금 왕관' },
  { id: 'horns', label: '😈 악마 뿔' },
  { id: 'fireAura', label: '🔥 화염 오라' },
  { id: 'iceAura', label: '❄️ 서리 오라' },
  { id: 'halo', label: '✨ 황금 후광' }
];

const DEFAULT_ENEMIES = JSON.parse(JSON.stringify(CONFIG.ENEMIES));
const DEFAULT_ENEMY_GUIDES = JSON.parse(JSON.stringify(CONFIG.LORE.enemyGuides));

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidHexColor(value) {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

function shadeHex(hex, delta) {
  if (!isValidHexColor(hex)) return '#64748b';
  const clean = hex.trim().slice(1);
  const r = clamp(parseInt(clean.slice(0, 2), 16) + delta, 0, 255);
  const g = clamp(parseInt(clean.slice(2, 4), 16) + delta, 0, 255);
  const b = clamp(parseInt(clean.slice(4, 6), 16) + delta, 0, 255);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

class CustomImageStore {
  constructor() {
    this.dbPromise = null;
  }

  openDb() {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve) => {
      try {
        if (!window.indexedDB) {
          resolve(null);
          return;
        }
        const req = window.indexedDB.open(ENEMY_IMAGE_DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(ENEMY_IMAGE_STORE_NAME)) {
            db.createObjectStore(ENEMY_IMAGE_STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return this.dbPromise;
  }

  readFallbackMap() {
    try {
      if (!window.localStorage) return {};
      const raw = window.localStorage.getItem(ENEMY_IMAGE_FALLBACK_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  writeFallbackMap(map) {
    try {
      if (!window.localStorage) return;
      if (!map || Object.keys(map).length === 0) {
        window.localStorage.removeItem(ENEMY_IMAGE_FALLBACK_KEY);
      } else {
        window.localStorage.setItem(ENEMY_IMAGE_FALLBACK_KEY, JSON.stringify(map));
      }
    } catch (_) {}
  }

  async getAll() {
    const db = await this.openDb();
    if (!db) return this.readFallbackMap();
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(ENEMY_IMAGE_STORE_NAME, 'readonly');
        const store = tx.objectStore(ENEMY_IMAGE_STORE_NAME);
        const result = {};
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = (e) => {
          const cursor = e.target.result;
          if (cursor) {
            if (typeof cursor.value === 'string') {
              result[String(cursor.key)] = cursor.value;
            }
            cursor.continue();
          } else {
            resolve(result);
          }
        };
        cursorReq.onerror = () => resolve(this.readFallbackMap());
      } catch (_) {
        resolve(this.readFallbackMap());
      }
    });
  }

  async set(enemyId, dataUrl) {
    const db = await this.openDb();
    if (!db) {
      const map = this.readFallbackMap();
      map[enemyId] = dataUrl;
      this.writeFallbackMap(map);
      return;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(ENEMY_IMAGE_STORE_NAME, 'readwrite');
        tx.objectStore(ENEMY_IMAGE_STORE_NAME).put(dataUrl, enemyId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async remove(enemyId) {
    const db = await this.openDb();
    if (!db) {
      const map = this.readFallbackMap();
      delete map[enemyId];
      this.writeFallbackMap(map);
      return;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(ENEMY_IMAGE_STORE_NAME, 'readwrite');
        tx.objectStore(ENEMY_IMAGE_STORE_NAME).delete(enemyId);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }

  async clear() {
    const db = await this.openDb();
    if (!db) {
      this.writeFallbackMap({});
      return;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(ENEMY_IMAGE_STORE_NAME, 'readwrite');
        tx.objectStore(ENEMY_IMAGE_STORE_NAME).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch (_) {
        resolve();
      }
    });
  }
}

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
      shopBtn: document.getElementById('shopBtn'),
      bookmarkBtn: document.getElementById('bookmarkBtn'),
      menuBtn: document.getElementById('menuBtn'),
      fullscreenBtn: document.getElementById('fullscreenBtn'),
      soundBtn: document.getElementById('soundBtn'),
      speedBtn: document.getElementById('speedBtn'),
      pauseBtn: document.getElementById('pauseBtn'),
      retreatModeBtn: document.getElementById('retreatModeBtn'),
      heroCardsContainer: document.getElementById('heroCardsContainer'),
      skillCardsContainer: document.getElementById('skillCardsContainer'),
      activeBuffBanner: document.getElementById('activeBuffBanner'),
      potionQuickBar: document.getElementById('potionQuickBar'),
      battleToast: document.getElementById('battleToast'),
      resumeUpgradeModalBtn: document.getElementById('resumeUpgradeModalBtn'),
      upgradeModal: document.getElementById('upgradeModal'),
      upgradeModalTitle: document.getElementById('upgradeModalTitle'),
      upgradeModalReward: document.getElementById('upgradeModalReward'),
      modalGoldText: document.getElementById('modalGoldText'),
      upgradeList: document.getElementById('upgradeList'),
      upgradeBookmarkBtn: document.getElementById('upgradeBookmarkBtn'),
      upgradeShopBtn: document.getElementById('upgradeShopBtn'),
      inspectFieldBtn: document.getElementById('inspectFieldBtn'),
      nextWaveBtn: document.getElementById('nextWaveBtn'),
      gameMenuModal: document.getElementById('gameMenuModal'),
      menuTabs: document.getElementById('menuTabs'),
      menuTabContent: document.getElementById('menuTabContent'),
      menuTopCloseBtn: document.getElementById('menuTopCloseBtn'),
      menuResumeBookmarkBtn: document.getElementById('menuResumeBookmarkBtn'),
      closeMenuBtn: document.getElementById('closeMenuBtn'),
      shopModal: document.getElementById('shopModal'),
      shopGoldText: document.getElementById('shopGoldText'),
      shopItemList: document.getElementById('shopItemList'),
      closeShopBtn: document.getElementById('closeShopBtn'),
      bookmarkModal: document.getElementById('bookmarkModal'),
      bookmarkSlotList: document.getElementById('bookmarkSlotList'),
      bookmarkTopCloseBtn: document.getElementById('bookmarkTopCloseBtn'),
      closeBookmarkBtn: document.getElementById('closeBookmarkBtn'),
      gameEndModal: document.getElementById('gameEndModal'),
      endTitle: document.getElementById('endTitle'),
      endSummary: document.getElementById('endSummary'),
      endStats: document.getElementById('endStats'),
      endReturnBookmarkBtn: document.getElementById('endReturnBookmarkBtn'),
      endOpenBookmarksBtn: document.getElementById('endOpenBookmarksBtn'),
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
    this.menuOpen = false;
    this.shopOpen = false;
    this.bookmarkOpen = false;
    this.activeMenuTab = 'story';
    this.pausedBeforeMenu = false;
    this.pausedBeforeShop = false;
    this.pausedBeforeBookmark = false;
    this.hasStartedBattle = false;
    this.bookmarks = [null, null, null];
    this.customEnemies = {};
    this.customEnemyImageUrls = {};
    this.customEnemyImages = {};
    this.imageStore = new CustomImageStore();
    this.editingEnemyId = null;
    this.sound = new SoundManager();

    this.loadBookmarksFromStorage();
    this.loadCustomEnemies();
    this.loadCustomEnemyImages();
    this.resetState();
    this.bindEvents();
    this.syncSoundButton();
    this.syncFullscreenButton();
    this.handleViewportScale();
    this.openGameMenu('story', true);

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

    this.potions = {};
    for (const item of SHOP_ITEMS) {
      this.potions[item.id] = 0;
    }
    this.potionBuffs = {
      hpBoostTimer: 0,
      invincibleTimer: 0,
      frenzyTimer: 0,
      manaSurgeTimer: 0,
      goldRushTimer: 0
    };

    this.activeSynergies = new Set();
    this.synergyMods = this.computeSynergyMods();

    this.totalKills = 0;
    this.totalGoldEarned = CONFIG.ECONOMY.initialGold;
    this.nextEntityId = 1;

    this.dom.upgradeModal.classList.add('hidden');
    this.dom.gameEndModal.classList.add('hidden');
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');
    if (this.dom.gameMenuModal) {
      this.dom.gameMenuModal.classList.add('hidden');
    }
    if (this.dom.shopModal) {
      this.dom.shopModal.classList.add('hidden');
    }
    if (this.dom.bookmarkModal) {
      this.dom.bookmarkModal.classList.add('hidden');
    }
    this.menuOpen = false;
    this.shopOpen = false;
    this.bookmarkOpen = false;
    this.pausedBeforeMenu = false;
    this.pausedBeforeShop = false;
    this.pausedBeforeBookmark = false;
    this.dom.pauseBtn.innerHTML = '⏸<span class="btn-label"> 정지</span>';
    this.dom.pauseBtn.classList.remove('active-toggle');
    this.dom.speedBtn.textContent = '⏩ 1x';
    this.dom.speedBtn.classList.remove('active-toggle');

    this.startWave(0);
    this.renderStaticUI();
    this.syncBookmarkButtons();
    this.updateDynamicUI();
  }

  bindEvents() {
    window.addEventListener('resize', () => this.handleViewportScale());
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.handleViewportScale(), 80);
      setTimeout(() => this.handleViewportScale(), 320);
    });
    if (window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
      window.visualViewport.addEventListener('resize', () => this.handleViewportScale());
      window.visualViewport.addEventListener('scroll', () => this.handleViewportScale());
    }
    if (typeof document.addEventListener === 'function') {
      const onFsChange = () => {
        this.syncFullscreenButton();
        setTimeout(() => this.handleViewportScale(), 60);
      };
      document.addEventListener('fullscreenchange', onFsChange);
      document.addEventListener('webkitfullscreenchange', onFsChange);
    }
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

    if (this.dom.shopBtn) {
      this.dom.shopBtn.addEventListener('click', () => {
        if (this.shopOpen) {
          this.closeShopModal();
        } else {
          this.openShopModal();
        }
      });
    }

    if (this.dom.bookmarkBtn) {
      this.dom.bookmarkBtn.addEventListener('click', () => {
        if (this.bookmarkOpen) {
          this.closeBookmarkModal();
        } else {
          this.openBookmarkModal();
        }
      });
    }

    if (this.dom.closeShopBtn) {
      this.dom.closeShopBtn.addEventListener('click', () => this.closeShopModal());
    }
    if (this.dom.bookmarkTopCloseBtn) {
      this.dom.bookmarkTopCloseBtn.addEventListener('click', () => this.closeBookmarkModal());
    }
    if (this.dom.closeBookmarkBtn) {
      this.dom.closeBookmarkBtn.addEventListener('click', () => this.closeBookmarkModal());
    }
    if (this.dom.upgradeBookmarkBtn) {
      this.dom.upgradeBookmarkBtn.addEventListener('click', () => this.openBookmarkModal());
    }
    if (this.dom.upgradeShopBtn) {
      this.dom.upgradeShopBtn.addEventListener('click', () => this.openShopModal());
    }
    if (this.dom.menuResumeBookmarkBtn) {
      this.dom.menuResumeBookmarkBtn.addEventListener('click', () => {
        const latest = this.getLatestBookmarkSlot();
        if (latest !== -1) {
          this.loadBookmark(latest);
        } else {
          this.openBookmarkModal();
        }
      });
    }
    if (this.dom.endReturnBookmarkBtn) {
      this.dom.endReturnBookmarkBtn.addEventListener('click', () => {
        const latest = this.getLatestBookmarkSlot();
        if (latest !== -1) {
          this.loadBookmark(latest);
        }
      });
    }
    if (this.dom.endOpenBookmarksBtn) {
      this.dom.endOpenBookmarksBtn.addEventListener('click', () => this.openBookmarkModal());
    }

    if (this.dom.menuBtn) {
      this.dom.menuBtn.addEventListener('click', () => {
        if (this.menuOpen) {
          this.closeGameMenu();
        } else {
          this.openGameMenu(this.activeMenuTab, false);
        }
      });
    }

    if (this.dom.menuTopCloseBtn) {
      this.dom.menuTopCloseBtn.addEventListener('click', () => this.closeGameMenu());
    }
    if (this.dom.closeMenuBtn) {
      this.dom.closeMenuBtn.addEventListener('click', () => this.closeGameMenu());
    }
    if (this.dom.menuTabs) {
      this.dom.menuTabs.addEventListener('click', (e) => {
        const btn = e.target && e.target.closest ? e.target.closest('.menu-tab-btn') : null;
        if (!btn || !btn.dataset.tab) return;
        this.editingEnemyId = null;
        this.activeMenuTab = btn.dataset.tab;
        this.renderMenuTab(this.activeMenuTab);
      });
    }

    if (this.dom.fullscreenBtn) {
      if (window.defendersDesktop) {
        this.dom.fullscreenBtn.classList.add('hidden');
      } else {
        this.dom.fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
      }
    }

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
      const targetTag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      const isTypingInput = targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT';
      if (isTypingInput) {
        if (e.key === 'Escape' && this.menuOpen) {
          if (this.editingEnemyId) {
            this.editingEnemyId = null;
            this.renderMenuTab('enemies');
          } else {
            this.closeGameMenu();
          }
        }
        return;
      }

      if (e.key === 'Escape') {
        if (this.bookmarkOpen) {
          this.closeBookmarkModal();
          return;
        }
        if (this.shopOpen) {
          this.closeShopModal();
          return;
        }
        if (this.menuOpen) {
          if (this.editingEnemyId) {
            this.editingEnemyId = null;
            this.renderMenuTab('enemies');
            return;
          }
          this.closeGameMenu();
          return;
        }
        this.retreatMode = false;
        this.selectedHeroId = null;
        this.updateDynamicUI();
        return;
      }

      if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        if (this.bookmarkOpen) {
          this.closeBookmarkModal();
        } else {
          this.openBookmarkModal();
        }
        return;
      }

      if (this.phase === 'ended') return;

      if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        this.activateSkill(e.key);
      } else if (['q', 'w', 'e', 'r', 't', 'y'].includes(e.key.toLowerCase())) {
        if (!this.menuOpen && !this.shopOpen && !this.bookmarkOpen) {
          const matchedItem = SHOP_ITEMS.find((it) => it.key === e.key.toUpperCase());
          if (matchedItem) {
            e.preventDefault();
            this.usePotion(matchedItem.id);
          }
        }
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        if (this.shopOpen) {
          this.closeShopModal();
        } else {
          this.openShopModal();
        }
      } else if (e.code === 'Space') {
        if (
          this.dom.upgradeModal.classList.contains('hidden') &&
          !this.menuOpen &&
          !this.shopOpen &&
          !this.bookmarkOpen
        ) {
          e.preventDefault();
          this.togglePause();
        }
      } else if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        if (this.menuOpen) {
          this.closeGameMenu();
        } else {
          this.openGameMenu(this.activeMenuTab, false);
        }
      } else if (e.key === 'f' || e.key === 'F') {
        if (!window.defendersDesktop) {
          e.preventDefault();
          this.toggleFullscreen();
        }
      } else if (e.key === 'm' || e.key === 'M') {
        const muted = this.sound.toggleMute();
        this.syncSoundButton();
        this.showToast(muted ? '🔇 사운드 음소거' : '🔊 사운드 켜짐');
      }
    });
  }

  isFullscreenActive() {
    return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  }

  syncFullscreenButton() {
    if (!this.dom.fullscreenBtn) return;
    const active = this.isFullscreenActive();
    this.dom.fullscreenBtn.textContent = active ? '🗗' : '⛶';
    this.dom.fullscreenBtn.classList.toggle('active-toggle', active);
    this.dom.fullscreenBtn.title = active
      ? '전체화면 종료 (ESC / F)'
      : '전체화면 전환 (모바일 브라우저 주소창 숨기기 · 단축키 F)';
  }

  async toggleFullscreen() {
    const docEl = document.documentElement;
    try {
      if (this.isFullscreenActive()) {
        const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
        if (typeof exitFn === 'function') {
          await exitFn.call(document);
        }
        this.syncFullscreenButton();
        this.showToast('🗗 전체화면 종료');
        return;
      }

      const reqFn = docEl && (docEl.requestFullscreen || docEl.webkitRequestFullscreen);
      if (typeof reqFn === 'function') {
        try {
          await reqFn.call(docEl, { navigationUI: 'hide' });
        } catch (_) {
          await reqFn.call(docEl);
        }
        this.syncFullscreenButton();
        setTimeout(() => this.handleViewportScale(), 80);
        this.showToast('⛶ 전체화면 모드! (브라우저 주소창 숨김)');
        return;
      }
    } catch (_) {
      // iOS Safari 등 Fullscreen API 미지원/차단 환경 안내
    }

    this.showToast('📱 아이폰/미지원 브라우저는 공유(□↑) → [홈 화면에 추가]로 실행하면 주소창 없이 전체화면으로 즐길 수 있습니다!');
  }

  handleViewportScale() {
    this.dom.appContainer.style.transform = 'none';
    const vv = window.visualViewport;
    const isSmallViewport =
      (window.innerWidth || 1280) < 1280 || (window.innerHeight || 720) < 720;
    if (isSmallViewport && vv && vv.height > 150) {
      document.documentElement.style.setProperty('--app-height', `${Math.floor(vv.height)}px`);
      document.documentElement.style.setProperty('--app-width', `${Math.floor(vv.width)}px`);
    } else if (document.documentElement && document.documentElement.style) {
      document.documentElement.style.removeProperty('--app-height');
      document.documentElement.style.removeProperty('--app-width');
    }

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
    this.dom.pauseBtn.innerHTML = this.paused
      ? '▶<span class="btn-label"> 계속</span>'
      : '⏸<span class="btn-label"> 정지</span>';
    this.dom.pauseBtn.classList.toggle('active-toggle', this.paused);
  }

  /**
   * ============================================================================
   * 게임 메뉴 (스토리 · 기본정보 · 영웅/몬스터 도감)
   * ============================================================================
   */
  openGameMenu(tab = 'story', isInitialLaunch = false) {
    if (!this.dom.gameMenuModal) return;
    if (!this.menuOpen) {
      this.pausedBeforeMenu = this.paused;
    }
    this.menuOpen = true;
    this.paused = true;
    this.dom.pauseBtn.innerHTML = '▶<span class="btn-label"> 계속</span>';
    this.dom.pauseBtn.classList.add('active-toggle');

    this.activeMenuTab = tab;
    if (this.dom.closeMenuBtn) {
      this.dom.closeMenuBtn.textContent =
        isInitialLaunch && !this.hasStartedBattle ? '⚔️ 게임 시작하기 (출격!)' : '⚔️ 전장으로 돌아가기';
    }
    this.renderMenuTab(tab);
    this.syncBookmarkButtons();
    this.dom.gameMenuModal.classList.remove('hidden');
  }

  closeGameMenu() {
    if (!this.menuOpen || !this.dom.gameMenuModal) return;
    this.menuOpen = false;
    this.editingEnemyId = null;
    this.dom.gameMenuModal.classList.add('hidden');

    if (!this.hasStartedBattle) {
      this.hasStartedBattle = true;
      this.paused = false;
      this.showToast('영웅 선택 후 타일 터치로 배치하세요! (카드 연속 2회 터치: 자동 배치)');
    } else {
      this.paused = this.pausedBeforeMenu;
    }
    this.dom.pauseBtn.innerHTML = this.paused
      ? '▶<span class="btn-label"> 계속</span>'
      : '⏸<span class="btn-label"> 정지</span>';
    this.dom.pauseBtn.classList.toggle('active-toggle', this.paused);
  }

  /**
   * ============================================================================
   * 책갈피 (체크포인트 영구 저장 · 게임 종료 후에도 회귀 가능)
   * ============================================================================
   */
  loadBookmarksFromStorage() {
    this.bookmarks = Array.from({ length: BOOKMARK_SLOT_COUNT }, () => null);
    try {
      if (!window.localStorage) return;
      const raw = window.localStorage.getItem(BOOKMARK_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      for (let i = 0; i < BOOKMARK_SLOT_COUNT; i++) {
        const bm = parsed[i];
        if (bm && typeof bm === 'object' && Number.isInteger(bm.waveIndex) && bm.levels) {
          this.bookmarks[i] = bm;
        }
      }
    } catch (_) {
      this.bookmarks = Array.from({ length: BOOKMARK_SLOT_COUNT }, () => null);
    }
  }

  saveBookmarksToStorage() {
    try {
      if (!window.localStorage) return;
      window.localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(this.bookmarks));
    } catch (_) {}
  }

  getLatestBookmarkSlot() {
    let bestIdx = -1;
    let bestTime = -1;
    for (let i = 0; i < this.bookmarks.length; i++) {
      const bm = this.bookmarks[i];
      if (bm && (bm.savedAt || 0) >= bestTime) {
        bestTime = bm.savedAt || 0;
        bestIdx = i;
      }
    }
    return bestIdx;
  }

  formatBookmarkTime(ts) {
    try {
      const d = new Date(ts);
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    } catch (_) {
      return '';
    }
  }

  syncBookmarkButtons() {
    const latestIdx = this.getLatestBookmarkSlot();
    const latest = latestIdx !== -1 ? this.bookmarks[latestIdx] : null;
    const waveLabel = latest ? `WAVE ${latest.waveIndex + 1}` : '';

    if (this.dom.menuResumeBookmarkBtn) {
      if (latest) {
        this.dom.menuResumeBookmarkBtn.textContent = `🔖 책갈피 회귀 (${waveLabel})`;
        this.dom.menuResumeBookmarkBtn.classList.remove('hidden');
      } else {
        this.dom.menuResumeBookmarkBtn.classList.add('hidden');
      }
    }

    if (this.dom.endReturnBookmarkBtn) {
      if (latest) {
        this.dom.endReturnBookmarkBtn.textContent = `🔖 책갈피로 회귀 (${waveLabel} · 슬롯 ${latestIdx + 1})`;
        this.dom.endReturnBookmarkBtn.classList.remove('hidden');
      } else {
        this.dom.endReturnBookmarkBtn.classList.add('hidden');
      }
    }

    if (this.dom.endOpenBookmarksBtn) {
      this.dom.endOpenBookmarksBtn.classList.toggle('hidden', !latest);
    }
  }

  openBookmarkModal() {
    if (!this.dom.bookmarkModal) return;
    if (!this.bookmarkOpen) {
      this.pausedBeforeBookmark = this.paused;
    }
    if (this.shopOpen) this.closeShopModal();
    this.bookmarkOpen = true;
    if (this.phase !== 'ended') {
      this.paused = true;
      this.dom.pauseBtn.textContent = '▶ 계속';
      this.dom.pauseBtn.classList.add('active-toggle');
    }
    this.renderBookmarkSlots();
    this.dom.bookmarkModal.classList.remove('hidden');
  }

  closeBookmarkModal() {
    if (!this.bookmarkOpen || !this.dom.bookmarkModal) return;
    this.bookmarkOpen = false;
    this.dom.bookmarkModal.classList.add('hidden');
    if (this.phase !== 'ended' && !this.menuOpen && !this.shopOpen) {
      this.paused = this.pausedBeforeBookmark;
      this.dom.pauseBtn.textContent = this.paused ? '▶ 계속' : '⏸ 정지';
      this.dom.pauseBtn.classList.toggle('active-toggle', this.paused);
    }
  }

  saveBookmark(slotIdx) {
    if (slotIdx < 0 || slotIdx >= BOOKMARK_SLOT_COUNT) return false;
    if (this.phase === 'ended') {
      this.sound.playError();
      this.showToast('게임 종료 상태에서는 새 책갈피를 저장할 수 없습니다.');
      return false;
    }

    const waveCfg = CONFIG.WAVES[this.waveIndex] || { title: `WAVE ${this.waveIndex + 1}` };
    const snapshot = {
      version: 1,
      slot: slotIdx + 1,
      savedAt: Date.now(),
      waveIndex: this.waveIndex,
      waveTitle: waveCfg.title,
      phase: this.phase === 'intermission' ? 'intermission' : 'combat',
      gold: this.gold,
      cost: Math.floor(this.cost),
      maxCost: this.maxCost,
      baseHp: Math.max(1, Math.round(this.baseHp)),
      baseMaxHp: this.baseMaxHp,
      levels: { ...this.levels },
      heroes: this.heroes
        .filter((h) => h.hp > 0)
        .map((h) => ({
          type: h.type,
          lane: h.lane,
          col: h.col,
          hp: Math.max(1, Math.round(h.hp))
        })),
      potions: { ...this.potions },
      totalKills: this.totalKills,
      totalGoldEarned: this.totalGoldEarned
    };

    this.bookmarks[slotIdx] = snapshot;
    this.saveBookmarksToStorage();
    this.syncBookmarkButtons();
    if (this.bookmarkOpen) this.renderBookmarkSlots();
    this.sound.playUpgrade();
    this.showToast(`🔖 책갈피 슬롯 ${slotIdx + 1} 저장 완료! (WAVE ${snapshot.waveIndex + 1})`);
    return true;
  }

  loadBookmark(slotIdx) {
    const bm = this.bookmarks[slotIdx];
    if (!bm) {
      this.sound.playError();
      this.showToast('저장된 책갈피가 없는 슬롯입니다.');
      return false;
    }

    // 모든 모달 정리
    this.menuOpen = false;
    this.shopOpen = false;
    this.bookmarkOpen = false;
    this.hasStartedBattle = true;
    this.dom.gameEndModal.classList.add('hidden');
    this.dom.upgradeModal.classList.add('hidden');
    this.dom.resumeUpgradeModalBtn.classList.add('hidden');
    if (this.dom.gameMenuModal) this.dom.gameMenuModal.classList.add('hidden');
    if (this.dom.shopModal) this.dom.shopModal.classList.add('hidden');
    if (this.dom.bookmarkModal) this.dom.bookmarkModal.classList.add('hidden');

    // 저장된 게임 상태 복원
    this.waveIndex = clamp(bm.waveIndex || 0, 0, CONFIG.WAVES.length - 1);
    this.levels = {
      knight: clamp(bm.levels.knight || 1, 1, CONFIG.UPGRADES.maxLevel),
      warrior: clamp(bm.levels.warrior || 1, 1, CONFIG.UPGRADES.maxLevel),
      archer: clamp(bm.levels.archer || 1, 1, CONFIG.UPGRADES.maxLevel),
      cleric: clamp(bm.levels.cleric || 1, 1, CONFIG.UPGRADES.maxLevel),
      base: clamp(bm.levels.base || 1, 1, CONFIG.UPGRADES.maxLevel)
    };
    this.gold = Math.max(0, Math.round(bm.gold || 0));
    this.maxCost = Math.max(
      CONFIG.ECONOMY.maxCost,
      CONFIG.ECONOMY.maxCost + (this.levels.base - 1) * CONFIG.BASE.upgradeMaxCostBonus
    );
    this.cost = clamp(bm.cost || CONFIG.ECONOMY.initialCost, 0, this.maxCost);
    this.baseMaxHp = this.computeBaseMaxHp(this.levels.base);
    this.baseHp = clamp(bm.baseHp || this.baseMaxHp, 1, this.baseMaxHp);
    this.totalKills = Math.max(0, bm.totalKills || 0);
    this.totalGoldEarned = Math.max(this.gold, bm.totalGoldEarned || this.gold);

    this.potions = {};
    for (const item of SHOP_ITEMS) {
      this.potions[item.id] = clamp(
        bm.potions && Number.isFinite(bm.potions[item.id]) ? Math.floor(bm.potions[item.id]) : 0,
        0,
        item.maxStack
      );
    }
    this.potionBuffs = {
      hpBoostTimer: 0,
      invincibleTimer: 0,
      frenzyTimer: 0,
      manaSurgeTimer: 0,
      goldRushTimer: 0
    };
    this.skillCooldowns = { '1': 0, '2': 0, '3': 0, '4': 0 };
    this.globalBuffs = { clericHasteTimer: 0 };

    // 전장 엔티티 초기화 및 영웅 복원
    this.heroes = [];
    this.enemies = [];
    this.projectiles = [];
    this.effects = [];
    this.floatingTexts = [];
    this.retreatMode = false;
    this.nextEntityId = 1;

    if (Array.isArray(bm.heroes)) {
      for (const hData of bm.heroes) {
        const cfg = CONFIG.HEROES[hData.type];
        if (!cfg) continue;
        const lane = clamp(Math.floor(hData.lane), 0, CONFIG.CANVAS.lanes - 1);
        const col = clamp(Math.floor(hData.col), 0, CONFIG.CANVAS.cols - 1);
        if (this.getHeroAt(lane, col)) continue;
        const center = getTileCenter(lane, col);
        const base = this.computeHeroBaseStats(hData.type);
        this.heroes.push({
          uid: this.nextEntityId++,
          type: hData.type,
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
        });
      }
    }

    this.refreshAllHeroStats(false);
    // 시너지 반영 후 저장 당시 체력으로 정확히 보정
    if (Array.isArray(bm.heroes)) {
      for (let i = 0; i < this.heroes.length && i < bm.heroes.length; i++) {
        this.heroes[i].hp = clamp(bm.heroes[i].hp || this.heroes[i].maxHp, 1, this.heroes[i].maxHp);
      }
    }

    this.paused = false;
    this.dom.pauseBtn.innerHTML = '⏸<span class="btn-label"> 정지</span>';
    this.dom.pauseBtn.classList.remove('active-toggle');

    if (bm.phase === 'intermission' && this.waveIndex < CONFIG.WAVES.length - 1) {
      this.phase = 'intermission';
      this.spawnQueue = [];
      this.renderStaticUI();
      this.openUpgradeModal(false);
      this.showToast(`🔖 책갈피 슬롯 ${slotIdx + 1} (WAVE ${this.waveIndex + 1} 정비)로 회귀했습니다!`);
    } else {
      this.phase = 'combat';
      this.startWave(this.waveIndex);
      this.renderStaticUI();
      this.showToast(`🔖 책갈피 슬롯 ${slotIdx + 1} (WAVE ${this.waveIndex + 1})로 회귀했습니다!`);
    }

    this.syncBookmarkButtons();
    this.updateDynamicUI();
    return true;
  }

  deleteBookmark(slotIdx) {
    if (slotIdx < 0 || slotIdx >= BOOKMARK_SLOT_COUNT) return;
    this.bookmarks[slotIdx] = null;
    this.saveBookmarksToStorage();
    this.syncBookmarkButtons();
    if (this.bookmarkOpen) this.renderBookmarkSlots();
    this.showToast(`🗑️ 책갈피 슬롯 ${slotIdx + 1}이 삭제되었습니다.`);
  }

  renderBookmarkSlots() {
    if (!this.dom.bookmarkSlotList) return;
    this.dom.bookmarkSlotList.innerHTML = '';

    for (let i = 0; i < BOOKMARK_SLOT_COUNT; i++) {
      const bm = this.bookmarks[i];
      const card = document.createElement('div');
      card.className = `bookmark-slot-card${bm ? ' is-filled' : ''}`;

      if (bm) {
        const potionCount = Object.values(bm.potions || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
        const phaseLabel = bm.phase === 'intermission' ? '정비 중' : '전투 시작';
        card.innerHTML = `
          <div class="bookmark-slot-info">
            <div class="bookmark-slot-title">🔖 슬롯 ${i + 1} · WAVE ${bm.waveIndex + 1} (${phaseLabel})</div>
            <div class="bookmark-slot-meta">
              💰 ${bm.gold}G · 🏰 성문 ${bm.baseHp}/${bm.baseMaxHp} · 👥 파티 ${Array.isArray(bm.heroes) ? bm.heroes.length : 0}명 · 🧪 물약 ${potionCount}개<br />
              레벨: 🛡️${bm.levels.knight} / ⚔️${bm.levels.warrior} / 🏹${bm.levels.archer} / ✨${bm.levels.cleric} / 🏰${bm.levels.base}
            </div>
            <div class="bookmark-slot-time">저장 시각: ${this.formatBookmarkTime(bm.savedAt)}</div>
          </div>
          <div class="bookmark-slot-actions">
            <button type="button" class="mini-action-btn edit-btn" data-bm-load="${i}">⏪ 이 시점으로 회귀</button>
            ${this.phase !== 'ended' ? `<button type="button" class="mini-action-btn" data-bm-save="${i}">💾 현재 상태 덮어쓰기</button>` : ''}
            <button type="button" class="mini-action-btn danger-btn" data-bm-del="${i}">🗑️ 삭제</button>
          </div>
        `;
      } else {
        card.innerHTML = `
          <div class="bookmark-slot-info">
            <div class="bookmark-slot-title">🔖 슬롯 ${i + 1} (비어 있음)</div>
            <div class="bookmark-slot-meta">현재 웨이브·영웅 배치·레벨·골드·보유 물약을 체크해 두면 패배하거나 게임을 꺼도 바로 회귀할 수 있습니다.</div>
          </div>
          <div class="bookmark-slot-actions">
            <button type="button" class="mini-action-btn edit-btn" data-bm-save="${i}" ${this.phase === 'ended' ? 'disabled' : ''}>🔖 여기에 책갈피 체크</button>
          </div>
        `;
      }

      const loadBtn = card.querySelector(`[data-bm-load="${i}"]`);
      if (loadBtn) loadBtn.addEventListener('click', () => this.loadBookmark(i));

      const saveBtn = card.querySelector(`[data-bm-save="${i}"]`);
      if (saveBtn) saveBtn.addEventListener('click', () => this.saveBookmark(i));

      const delBtn = card.querySelector(`[data-bm-del="${i}"]`);
      if (delBtn) delBtn.addEventListener('click', () => this.deleteBookmark(i));

      this.dom.bookmarkSlotList.appendChild(card);
    }
  }

  /**
   * ============================================================================
   * 물약 상점 (골드 구매 · 체력 증폭 · 무적 · 광폭 · 빙결 · 마나 · 골드 2배)
   * ============================================================================
   */
  getShopItemPrice(item) {
    const w = this.waveIndex;
    const raw = item.basePrice * (1 + w * 0.22 + Math.pow(w, 1.35) * 0.015);
    return Math.max(item.basePrice, Math.round(raw / 5) * 5);
  }

  openShopModal() {
    if (!this.dom.shopModal || this.phase === 'ended') return;
    if (!this.shopOpen) {
      this.pausedBeforeShop = this.paused;
    }
    if (this.bookmarkOpen) this.closeBookmarkModal();
    this.shopOpen = true;
    this.paused = true;
    this.dom.pauseBtn.innerHTML = '▶<span class="btn-label"> 계속</span>';
    this.dom.pauseBtn.classList.add('active-toggle');
    this.renderShopItems();
    this.dom.shopModal.classList.remove('hidden');
  }

  closeShopModal() {
    if (!this.shopOpen || !this.dom.shopModal) return;
    this.shopOpen = false;
    this.dom.shopModal.classList.add('hidden');
    if (this.phase !== 'ended' && !this.menuOpen && !this.bookmarkOpen) {
      this.paused = this.pausedBeforeShop;
      this.dom.pauseBtn.textContent = this.paused ? '▶ 계속' : '⏸ 정지';
      this.dom.pauseBtn.classList.toggle('active-toggle', this.paused);
    }
  }

  renderShopItems() {
    if (!this.dom.shopItemList || !this.dom.shopGoldText) return;
    this.dom.shopGoldText.textContent = `${this.gold} G`;
    this.dom.shopItemList.innerHTML = '';

    for (const item of SHOP_ITEMS) {
      const price = this.getShopItemPrice(item);
      const count = this.potions[item.id] || 0;
      const isFull = count >= item.maxStack;
      const canBuy = !isFull && this.gold >= price;
      const canUse = count > 0 && this.phase !== 'ended';

      const card = document.createElement('div');
      card.className = 'shop-item-card';
      card.innerHTML = `
        <div class="shop-item-top">
          <span class="shop-item-name">${item.icon} ${item.name}</span>
          <span class="shop-item-stock${count > 0 ? ' has-stock' : ''}">보유 ${count} / ${item.maxStack}</span>
        </div>
        <div class="shop-item-desc">${item.desc}</div>
        <div class="shop-item-meta">단축키 [${item.key}] · 지속 ${item.duration}초 · WAVE ${this.waveIndex + 1} 시세</div>
        <div class="shop-item-actions">
          <button type="button" class="shop-buy-btn" ${canBuy ? '' : 'disabled'}>
            ${isFull ? '보관 한도 도달' : `💰 ${price} G 구매`}
          </button>
          <button type="button" class="shop-use-btn" ${canUse ? '' : 'disabled'}>✨ 사용</button>
        </div>
      `;

      card.querySelector('.shop-buy-btn').addEventListener('click', () => this.buyShopItem(item.id));
      card.querySelector('.shop-use-btn').addEventListener('click', () => {
        if (this.usePotion(item.id)) {
          this.renderShopItems();
        }
      });

      this.dom.shopItemList.appendChild(card);
    }
  }

  buyShopItem(itemId) {
    const item = SHOP_ITEMS.find((it) => it.id === itemId);
    if (!item) return false;
    const count = this.potions[item.id] || 0;
    if (count >= item.maxStack) {
      this.sound.playError();
      this.showToast(`${item.name}은(는) 최대 ${item.maxStack}개까지 보관할 수 있습니다.`);
      return false;
    }

    const price = this.getShopItemPrice(item);
    if (this.gold < price) {
      this.sound.playError();
      this.showToast(`골드가 부족합니다! (필요: ${price} G)`);
      return false;
    }

    this.gold -= price;
    this.potions[item.id] = count + 1;
    this.sound.playUpgrade();
    this.showToast(`🛒 ${item.icon} ${item.name} 구매 완료! (보유: ${this.potions[item.id]}개)`);

    if (this.shopOpen) this.renderShopItems();
    if (!this.dom.upgradeModal.classList.contains('hidden')) {
      this.renderUpgradeCards();
    }
    this.updateDynamicUI();
    return true;
  }

  usePotion(itemId) {
    if (this.phase === 'ended') return false;
    const item = SHOP_ITEMS.find((it) => it.id === itemId);
    if (!item) return false;

    const count = this.potions[item.id] || 0;
    if (count <= 0) {
      this.sound.playError();
      this.showToast(`${item.icon} ${item.name}이(가) 없습니다. 상점(S)에서 골드로 구매하세요!`);
      return false;
    }

    this.potions[item.id] = count - 1;
    this.sound.playSkill('4');

    if (item.id === 'hpBoost') {
      // 체력 증폭 + 전 영웅 60% 회복 + 성문 25% 수리
      this.potionBuffs.hpBoostTimer = item.duration;
      this.refreshAllHeroStats(true);
      for (const h of this.heroes) {
        const healAmt = Math.round(h.maxHp * 0.6);
        h.hp = Math.min(h.maxHp, h.hp + healAmt);
        this.addFloatingText(h.x, h.y - 28, `❤️ +${healAmt}`, '#4ade80');
        this.effects.push({
          type: 'ring',
          x: h.x,
          y: h.y,
          radius: 12,
          maxRadius: 58,
          color: '#4ade80',
          alpha: 0.9,
          duration: 0.45,
          elapsed: 0
        });
      }
      const baseHeal = Math.round(this.baseMaxHp * 0.25);
      this.baseHp = Math.min(this.baseMaxHp, this.baseHp + baseHeal);
      this.addFloatingText(CONFIG.CANVAS.baseLineX + 20, 220, `🏰 성문 +${baseHeal}`, '#86efac');
      this.showToast(`❤️ 생명력 강화 영약 발동! (15초간 최대체력 +35% & 대량 회복)`);
    } else if (item.id === 'invincible') {
      // 6초간 전 영웅 & 성문 완전 무적
      this.potionBuffs.invincibleTimer = item.duration;
      for (const h of this.heroes) {
        this.addFloatingText(h.x, h.y - 30, '🛡️ 완전 무적!', '#fde047');
        this.effects.push({
          type: 'ring',
          x: h.x,
          y: h.y,
          radius: 14,
          maxRadius: 68,
          color: '#facc15',
          alpha: 0.95,
          duration: 0.5,
          elapsed: 0
        });
      }
      this.effects.push({
        type: 'shockwave',
        x: CONFIG.CANVAS.baseLineX,
        y: 270,
        radius: 20,
        maxRadius: 170,
        color: '#facc15',
        alpha: 0.9,
        duration: 0.55,
        elapsed: 0
      });
      this.showToast(`🛡️ 황금 무적 영약 발동! (${item.duration}초간 모든 아군·성문 피해 0)`);
    } else if (item.id === 'frenzy') {
      // 8초간 광폭 화력
      this.potionBuffs.frenzyTimer = item.duration;
      for (const h of this.heroes) {
        this.addFloatingText(h.x, h.y - 28, '🔥 광폭화!', '#fb7185');
        this.effects.push({
          type: 'ring',
          x: h.x,
          y: h.y,
          radius: 10,
          maxRadius: 60,
          color: '#f43f5e',
          alpha: 0.9,
          duration: 0.42,
          elapsed: 0
        });
      }
      this.showToast(`🔥 광폭 화력 비약 발동! (${item.duration}초간 공격+55% · 공속+45% · 치명+25%)`);
    } else if (item.id === 'freeze') {
      // 전장 모든 적 4.5초 빙결 + 8.5초 둔화
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        e.stunTimer = Math.max(e.stunTimer, item.duration);
        e.slowTimer = Math.max(e.slowTimer, item.duration + 4);
        e.slowRatio = Math.max(e.slowRatio || 0, 0.4);
        this.addFloatingText(e.x, e.y - 28, '❄️ 빙결!', '#7dd3fc');
      }
      this.effects.push({
        type: 'shockwave',
        x: 680,
        y: 260,
        radius: 30,
        maxRadius: 560,
        color: '#38bdf8',
        alpha: 0.85,
        duration: 0.65,
        elapsed: 0
      });
      this.showToast(`❄️ 절대 빙결 물약 발동! (전장 모든 적 ${item.duration}초간 빙결)`);
    } else if (item.id === 'manaSurge') {
      // 코스트 +25 + 10초간 회복 2배
      this.cost = Math.min(this.maxCost, this.cost + 25);
      this.potionBuffs.manaSurgeTimer = item.duration;
      this.addFloatingText(300, 140, '💧 소환 코스트 +25 & 2배 회복!', '#38bdf8');
      this.showToast(`💧 마나 폭주 영약 발동! (코스트 +25 & ${item.duration}초간 회복 2배)`);
    } else if (item.id === 'goldRush') {
      // 15초간 처치 골드 2배 + 액티브 스킬 쿨타임 50% 단축
      this.potionBuffs.goldRushTimer = item.duration;
      for (const k of ['1', '2', '3', '4']) {
        this.skillCooldowns[k] = Number((this.skillCooldowns[k] * 0.5).toFixed(2));
      }
      this.effects.push({
        type: 'shockwave',
        x: 560,
        y: 260,
        radius: 25,
        maxRadius: 340,
        color: '#fbbf24',
        alpha: 0.85,
        duration: 0.55,
        elapsed: 0
      });
      this.showToast(`💰 황금 축복 비약 발동! (${item.duration}초간 처치 골드 2배 + 스킬 쿨타임 50% 단축)`);
    }

    this.updateDynamicUI();
    return true;
  }

  renderMenuTab(tab) {
    if (!this.dom.menuTabContent || !this.dom.menuTabs) return;

    for (const btn of this.dom.menuTabs.children) {
      btn.classList.toggle('active', btn.dataset.tab === tab);
    }

    const container = this.dom.menuTabContent;
    container.innerHTML = '';

    if (tab === 'story') {
      const chaptersHtml = CONFIG.CHAPTERS.map(
        (ch) => `
          <div class="chapter-chip">
            <b>${ch.chapter}장 (${(ch.chapter - 1) * 10 + 1}~${ch.chapter * 10}단계)</b>
            <span>${ch.name}</span>
          </div>
        `
      ).join('');

      container.innerHTML = `
        <div class="story-banner">
          <h3>${CONFIG.LORE.storyTitle}</h3>
          <p>${CONFIG.LORE.storyText}</p>
        </div>

        <div class="info-two-col">
          <div class="info-panel">
            <h4>🎮 기본 조작 및 배치 가이드</h4>
            <ul class="info-list">
              <li><strong>영웅 소환:</strong> 하단 직업 카드를 선택 후 전장 타일(3라인 × 6열)을 클릭/터치하면 코스트를 소모해 배치됩니다.</li>
              <li><strong>빠른 자동 배치:</strong> 영웅 카드를 연속 2회 터치(더블클릭)하면 직업 추천 열의 빈 칸에 자동 배치됩니다.</li>
              <li><strong>퇴각 및 재배치:</strong> 배치된 영웅을 우클릭하거나 [🔄 퇴각 모드]로 클릭하면 소환 코스트의 50%를 환급받습니다.</li>
              <li><strong>단축키 안내:</strong> <strong>1~4</strong> 액티브 스킬 · <strong>Space</strong> 일시정지 · <strong>M</strong> 사운드 음소거 · <strong>H</strong> 게임 메뉴 · <strong>ESC</strong> 취소</li>
            </ul>
          </div>

          <div class="info-panel">
            <h4>🧠 핵심 전략 &amp; 상성 공략</h4>
            <ul class="info-list">
              <li><strong>전열·후열 조합 필수:</strong> 오크·골렘·흑철 중갑병·보스는 <strong>원거리 화살 저항(🛡️ 22~55%)</strong>을 지녀 궁수 단독으로는 돌파당합니다.</li>
              <li><strong>전사 방어 관통:</strong> 전사는 적 방어력 35%를 관통하는 근접 다중 참격을 가해 중장갑 적을 빠르게 제압합니다.</li>
              <li><strong>성직자 &amp; 기사 연계:</strong> 전열 기사가 적의 돌격과 원거리 저격을 받아내고, 후열 성직자가 체력을 유지해야 합니다.</li>
              <li><strong>100레벨 성장 &amp; 진화:</strong> 웨이브 클리어 골드로 Lv.100까지 강화하며 25/50/75레벨마다 영웅 외형이 진화합니다.</li>
            </ul>
          </div>
        </div>

        <div class="info-panel">
          <h4>🗺️ 10장 · 100단계 캠페인 로드맵 (매 5단계 중간보스 · 10단계 대보스)</h4>
          <div class="chapter-roadmap">${chaptersHtml}</div>
        </div>
      `;
    } else if (tab === 'heroes') {
      const grid = document.createElement('div');
      grid.className = 'guide-hero-grid';

      for (const heroId of HERO_ORDER) {
        const cfg = CONFIG.HEROES[heroId];
        const guide = CONFIG.LORE.heroGuides[heroId];
        const skill = CONFIG.SKILLS.find((s) => s.heroId === heroId);
        const stats = this.computeHeroBaseStats(heroId);
        const curLv = this.levels[heroId];

        const card = document.createElement('div');
        card.className = 'guide-hero-card';
        const specialChip =
          heroId === 'cleric'
            ? `✨ 치유 ${stats.heal} (${stats.healTargets}인)`
            : heroId === 'warrior'
              ? `⚔️ 공 ${stats.atk} · 관통 ${Math.round(cfg.armorPierce * 100)}%`
              : heroId === 'archer'
                ? `🏹 공 ${stats.atk} · 치명 ${Math.round(stats.critChance * 100)}%`
                : `🛡️ 방어 ${stats.def} · 저지 ${stats.blockCount}`;

        card.innerHTML = `
          <div class="portrait-frame">
            <canvas class="portrait-canvas" width="82" height="82"></canvas>
          </div>
          <div class="guide-hero-body">
            <div class="guide-hero-head">
              <span class="guide-hero-title">${cfg.emoji} ${guide.title} <small style="color:#fde047;">Lv.${curLv}</small></span>
              <span class="guide-role-pill">${cfg.role} · 💧${cfg.cost}</span>
            </div>
            <div class="guide-stat-chips">
              <span class="guide-chip">❤️ HP ${stats.maxHp}</span>
              <span class="guide-chip">${specialChip}</span>
              <span class="guide-chip">🎯 사거리 ${stats.range}</span>
            </div>
            <p class="guide-desc-text"><strong>[배경]</strong> ${guide.bio}<br /><strong>[전투 기능]</strong> ${guide.mechanics}</p>
            <div class="guide-skill-box">
              <strong>[${skill.key}] ${skill.icon} ${skill.name}</strong> (쿨타임 ${skill.cooldown}초)<br />
              ${skill.desc}
            </div>
            <div class="guide-perk-text">⭐ 성장 특전: ${guide.growth}</div>
          </div>
        `;
        const pCanvas = card.querySelector('.portrait-canvas');
        this.renderHeroPortrait(pCanvas, heroId);
        grid.appendChild(card);
      }

      container.appendChild(grid);
    } else if (tab === 'synergy') {
      const synTitle = document.createElement('div');
      synTitle.className = 'bestiary-section-title';
      synTitle.textContent = '✨ 5종 파티 직업 조합 시너지 (전장에 해당 직업 동시 배치 시 자동 발동)';
      container.appendChild(synTitle);

      const synGrid = document.createElement('div');
      synGrid.className = 'synergy-guide-grid';
      for (const syn of CONFIG.SYNERGIES) {
        const isActive = this.activeSynergies.has(syn.id);
        const reqNames = syn.required.map((id) => `${CONFIG.HEROES[id].emoji}${CONFIG.HEROES[id].name}`).join(' + ');
        const card = document.createElement('div');
        card.className = `synergy-guide-card${isActive ? ' is-active' : ''}`;
        card.innerHTML = `
          <div class="synergy-guide-top">
            <span>${syn.name}</span>
            <span class="synergy-status-tag">${isActive ? '발동 중' : '미발동'}</span>
          </div>
          <div class="guide-desc-text"><strong>필요 조합:</strong> ${reqNames}</div>
          <div class="guide-desc-text">${syn.desc}</div>
        `;
        synGrid.appendChild(card);
      }
      container.appendChild(synGrid);

      const growthPanel = document.createElement('div');
      growthPanel.className = 'info-panel';
      growthPanel.innerHTML = `
        <h4>🏰 성벽 증축 · 100레벨 육성 및 외형 진화 안내</h4>
        <ul class="info-list">
          <li><strong>영웅 외형 진화 단계:</strong> Lv.1 기본 무장 → <strong>Lv.25 실버 무장 강화</strong> → <strong>Lv.50 황금 장식 &amp; 발밑 룬 마법진</strong> → <strong>Lv.75~100 신화 빛의 날개</strong></li>
          <li><strong>성벽 증축 혜택:</strong> 레벨업마다 성문 최대 내구도 대폭 증가, 즉시 42% 수리, 최대 코스트 한도 +2(최대 248), 코스트 자연 회복 가속</li>
          <li><strong>최대 파티원 확장:</strong> 성벽 10레벨마다 배치 가능 인원이 +1명 늘어나 기본 10명에서 <strong>최대 18명(전장 전 타일 배치)</strong>까지 확장됩니다.</li>
          <li><strong>편의 기능:</strong> 정비 모달에서 <strong>[+5] 연속 강화</strong>를 지원하며, 상단 HUD에서 <strong>1x / 2x / 3x 배속</strong> 전환이 가능합니다.</li>
        </ul>
      `;
      container.appendChild(growthPanel);
    } else if (tab === 'enemies') {
      if (this.editingEnemyId && CONFIG.ENEMIES[this.editingEnemyId]) {
        this.renderEnemyEditor(container, this.editingEnemyId);
        return;
      }

      const totalEnemies = Object.keys(CONFIG.ENEMIES).length;
      const customCount = Object.keys(CONFIG.ENEMIES).filter((id) => this.isEnemyCustomized(id)).length;

      const toolbar = document.createElement('div');
      toolbar.className = 'bestiary-toolbar';
      toolbar.innerHTML = `
        <div class="bestiary-toolbar-note">
          🛠️ <strong>개별 캐릭터 커스텀 저장: ${customCount} / ${totalEnemies}종</strong> · 투명 PNG 그림으로 저장해 수정한 뒤 불러오면 게임에 즉시 반영됩니다.
        </div>
        <div class="bestiary-toolbar-actions">
          <button type="button" class="mini-action-btn danger-btn" id="resetAllEnemiesBtn">🔄 전체 기본값 초기화</button>
        </div>
      `;
      const resetAllBtn = toolbar.querySelector('#resetAllEnemiesBtn');
      if (resetAllBtn) {
        resetAllBtn.addEventListener('click', () => {
          this.resetAllCustomEnemies();
          this.renderMenuTab('enemies');
        });
      }
      container.appendChild(toolbar);

      const normalTitle = document.createElement('div');
      normalTitle.className = 'bestiary-section-title';
      normalTitle.textContent = '👾 일반 · 정예 몬스터 도감 (8종)';
      container.appendChild(normalTitle);

      const normalGrid = document.createElement('div');
      normalGrid.className = 'bestiary-grid';

      const bossTitle = document.createElement('div');
      bossTitle.className = 'bestiary-section-title';
      bossTitle.textContent = '👑 5대 군주 보스 도감 (매 5단계 중간보스 · 10단계 대보스)';

      const bossGrid = document.createElement('div');
      bossGrid.className = 'bestiary-grid';

      for (const enemyCfg of Object.values(CONFIG.ENEMIES)) {
        const gInfo = CONFIG.LORE.enemyGuides[enemyCfg.id] || { role: '몬스터', desc: '' };
        const isCustom = this.isEnemyCustomized(enemyCfg.id);
        const hasCustomImg = this.hasCustomEnemyImage(enemyCfg.id);
        const card = document.createElement('div');
        card.className = `bestiary-card${enemyCfg.isBoss ? ' boss-card' : ''}${isCustom ? ' custom-modified' : ''}`;
        const resistBadge =
          enemyCfg.rangedResist > 0 ? `🛡️원거리저항 ${Math.round(enemyCfg.rangedResist * 100)}%` : '🏹원거리 취약';
        const customBadgeHtml = hasCustomImg
          ? '<span class="custom-badge">🖼️ 커스텀 그림</span>'
          : isCustom
            ? '<span class="custom-badge">✨ 커스텀</span>'
            : '';

        card.innerHTML = `
          <div class="bestiary-portrait">
            <canvas class="bestiary-canvas" width="68" height="68"></canvas>
          </div>
          <div class="bestiary-info">
            <div class="bestiary-name-row">
              <span class="bestiary-name">${escapeHtml(enemyCfg.emoji)} ${escapeHtml(enemyCfg.name)}${customBadgeHtml}</span>
              <span class="bestiary-tag">${escapeHtml(gInfo.role)}</span>
            </div>
            <div class="guide-stat-chips">
              <span class="guide-chip">❤️ HP ${enemyCfg.maxHp}</span>
              <span class="guide-chip">⚔️ 공 ${enemyCfg.atk}</span>
              <span class="guide-chip">🛡️ 방 ${enemyCfg.def}</span>
              <span class="guide-chip">🧱 저지 ${enemyCfg.blockWeight}</span>
              <span class="guide-chip">${resistBadge}</span>
            </div>
            <p class="bestiary-desc">${escapeHtml(gInfo.desc)}</p>
            <div class="bestiary-card-actions">
              <button type="button" class="mini-action-btn edit-btn" data-action="edit">✏️ 수정 · 그림 적용</button>
              <button type="button" class="mini-action-btn" data-action="exportPng">🖼️ PNG 저장</button>
              ${isCustom ? '<button type="button" class="mini-action-btn danger-btn" data-action="reset">↺ 복원</button>' : ''}
            </div>
          </div>
        `;
        const eCanvas = card.querySelector('.bestiary-canvas');
        this.renderEnemyPortrait(eCanvas, enemyCfg, 68);

        const editBtn = card.querySelector('[data-action="edit"]');
        if (editBtn) {
          editBtn.addEventListener('click', () => {
            this.editingEnemyId = enemyCfg.id;
            this.renderMenuTab('enemies');
          });
        }
        const exportPngBtn = card.querySelector('[data-action="exportPng"]');
        if (exportPngBtn) {
          exportPngBtn.addEventListener('click', () => {
            this.exportEnemyPng(enemyCfg.id, enemyCfg, this.customEnemyImages[enemyCfg.id] || null);
          });
        }
        const resetBtn = card.querySelector('[data-action="reset"]');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            this.resetSingleCustomEnemy(enemyCfg.id);
            this.renderMenuTab('enemies');
          });
        }

        if (enemyCfg.isBoss) {
          bossGrid.appendChild(card);
        } else {
          normalGrid.appendChild(card);
        }
      }

      container.appendChild(normalGrid);
      container.appendChild(bossTitle);
      container.appendChild(bossGrid);
    }
  }

  /**
   * ============================================================================
   * 몬스터 · 보스 개별 커스텀 저장 / 투명 PNG 내보내기·불러오기 / 실시간 전장 반영
   * ============================================================================
   */
  hasCustomEnemyImage(enemyId) {
    return Boolean(this.customEnemyImageUrls && this.customEnemyImageUrls[enemyId]);
  }

  isEnemyCustomized(enemyId) {
    return Boolean((this.customEnemies && this.customEnemies[enemyId]) || this.hasCustomEnemyImage(enemyId));
  }

  decodeImageElement(dataUrl) {
    return new Promise((resolve) => {
      if (!dataUrl || typeof Image === 'undefined') {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = dataUrl;
    });
  }

  async loadCustomEnemyImages() {
    if (!this.imageStore) return;
    try {
      const savedMap = await this.imageStore.getAll();
      let loadedAny = false;
      for (const [enemyId, dataUrl] of Object.entries(savedMap || {})) {
        if (!DEFAULT_ENEMIES[enemyId] || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) continue;
        this.customEnemyImageUrls[enemyId] = dataUrl;
        const imgEl = await this.decodeImageElement(dataUrl);
        if (imgEl) {
          this.customEnemyImages[enemyId] = imgEl;
          loadedAny = true;
        }
      }
      if (loadedAny && this.menuOpen && this.activeMenuTab === 'enemies' && !this.editingEnemyId) {
        this.renderMenuTab('enemies');
      }
    } catch (_) {}
  }

  async setCustomEnemyImage(enemyId, dataUrl) {
    if (!DEFAULT_ENEMIES[enemyId]) return;
    if (!dataUrl) {
      delete this.customEnemyImageUrls[enemyId];
      delete this.customEnemyImages[enemyId];
      if (this.imageStore) await this.imageStore.remove(enemyId);
      return;
    }
    this.customEnemyImageUrls[enemyId] = dataUrl;
    const imgEl = await this.decodeImageElement(dataUrl);
    if (imgEl) {
      this.customEnemyImages[enemyId] = imgEl;
    }
    if (this.imageStore) await this.imageStore.set(enemyId, dataUrl);
  }

  getCustomEnemyImage(enemy) {
    if (!enemy) return null;
    if (enemy.overrideImageEl) return enemy.overrideImageEl;
    const img = this.customEnemyImages && this.customEnemyImages[enemy.type];
    if (img && img.complete !== false && (img.naturalWidth === undefined || img.naturalWidth > 0)) {
      return img;
    }
    return null;
  }

  renderEnemyToExportCanvas(enemyId, cfg, customImgEl = null) {
    const size = ENEMY_IMAGE_EXPORT_SIZE;
    const offscreen = document.createElement('canvas');
    offscreen.width = size;
    offscreen.height = size;
    const octx = offscreen.getContext('2d');
    if (!octx) return offscreen;

    octx.clearRect(0, 0, size, size);
    const enemyObj = {
      uid: 3,
      type: enemyId,
      visualType: (cfg && cfg.visualType) || enemyId,
      accessory: (cfg && cfg.accessory) || 'none',
      color: (cfg && cfg.color) || DEFAULT_ENEMIES[enemyId].color,
      customColor: Boolean(cfg && cfg.customColor),
      isBoss: Boolean(DEFAULT_ENEMIES[enemyId] && DEFAULT_ENEMIES[enemyId].isBoss),
      overrideImageEl: customImgEl || null
    };

    // 로컬 좌표 (-29..+29, -32.6..+25.4) -> 256x256 투명 PNG에 1:1 정밀 매핑
    const unitScale = size / 58;
    octx.save();
    octx.translate(size * 0.5, size * 0.5 + 3.6 * unitScale);
    octx.scale(unitScale, unitScale);
    this.drawEnemyBody(octx, enemyObj, 1.2, 0, 0);
    octx.restore();
    return offscreen;
  }

  dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl).split(',');
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const binary = atob(parts[1] || '');
    const arr = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      arr[i] = binary.charCodeAt(i);
    }
    return new Blob([arr], { type: mime });
  }

  async exportEnemyPng(enemyId, cfg, customImgEl = null) {
    const def = DEFAULT_ENEMIES[enemyId];
    if (!def) return { canceled: true };
    const safeName = String((cfg && cfg.name) || def.name)
      .replace(/[<>:"/\\|?*\s]+/g, '_')
      .slice(0, 24);
    const fileName = `defenders1_${enemyId}_${safeName || enemyId}.png`;

    const canvas = this.renderEnemyToExportCanvas(enemyId, cfg || CONFIG.ENEMIES[enemyId], customImgEl);
    const dataUrl = canvas.toDataURL('image/png');

    try {
      // 1) Electron 데스크톱 앱: 네이티브 경로 지정 저장 대화상자
      if (window.defendersDesktop && typeof window.defendersDesktop.savePngFile === 'function') {
        const res = await window.defendersDesktop.savePngFile(fileName, dataUrl);
        if (res && res.canceled) {
          this.showToast('그림 파일 저장이 취소되었습니다.');
          return res;
        }
        if (res && res.error) {
          this.showToast(`⚠️ 그림 저장 오류: ${res.error}`);
          return res;
        }
        this.showToast(`🖼️ 그림 파일 저장 완료! (${res && res.filePath ? res.filePath : fileName})`);
        return res;
      }

      // 2) 웹 브라우저(Chrome/Edge 등): File System Access API 경로 지정 탐색기 창
      if (typeof window.showSaveFilePicker === 'function') {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: fileName,
            types: [
              {
                description: '투명 PNG 그림 파일 (*.png)',
                accept: { 'image/png': ['.png'] }
              }
            ]
          });
          const writable = await handle.createWritable();
          await writable.write(this.dataUrlToBlob(dataUrl));
          await writable.close();
          this.showToast(`🖼️ 선택한 위치에 그림 파일 저장 완료! (${handle.name || fileName})`);
          return { canceled: false, filePath: handle.name || fileName };
        } catch (err) {
          if (err && err.name === 'AbortError') {
            this.showToast('그림 파일 저장이 취소되었습니다.');
            return { canceled: true };
          }
        }
      }

      // 3) 모바일 / 미지원 브라우저 폴백: 투명 PNG 즉시 다운로드
      const blob = this.dataUrlToBlob(dataUrl);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 500);
      this.showToast(`🖼️ 투명 PNG(${ENEMY_IMAGE_EXPORT_SIZE}×${ENEMY_IMAGE_EXPORT_SIZE}) 저장 완료!`);
      return { canceled: false, filePath: fileName };
    } catch (_) {
      this.showToast('⚠️ 그림 파일 저장에 실패했습니다.');
      return { canceled: false, error: 'export_failed' };
    }
  }

  normalizeImageElementToPngDataUrl(img) {
    const target = ENEMY_IMAGE_EXPORT_SIZE;
    const origW = Math.max(1, img.naturalWidth || img.width || target);
    const origH = Math.max(1, img.naturalHeight || img.height || target);
    const canvas = document.createElement('canvas');
    canvas.width = target;
    canvas.height = target;
    const nctx = canvas.getContext('2d');
    if (!nctx) return null;

    nctx.clearRect(0, 0, target, target);
    nctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in nctx) {
      nctx.imageSmoothingQuality = 'high';
    }

    if (origW === target && origH === target) {
      // 내보낸 256x256 투명 PNG를 그대로 수정해 다시 넣는 경우 픽셀 1:1 유지
      nctx.drawImage(img, 0, 0, target, target);
    } else {
      // 어떤 크기·비율의 이미지든 왜곡 없이 투명 256x256 캔버스 중앙에 자동 맞춤
      const scale = Math.min(target / origW, target / origH);
      const drawW = Math.max(1, Math.round(origW * scale));
      const drawH = Math.max(1, Math.round(origH * scale));
      const dx = Math.round((target - drawW) * 0.5);
      const dy = Math.round((target - drawH) * 0.5);
      nctx.drawImage(img, dx, dy, drawW, drawH);
    }

    return {
      canvas,
      dataUrl: canvas.toDataURL('image/png'),
      origW,
      origH,
      resized: origW !== target || origH !== target
    };
  }

  hasMeaningfulTransparency(canvas) {
    try {
      const ctx = canvas.getContext('2d');
      if (!ctx || typeof ctx.getImageData !== 'function') return false;
      const { width, height } = canvas;
      const data = ctx.getImageData(0, 0, width, height).data;
      if (!data || data.length < 4) return false;
      let transparentCount = 0;
      const total = width * height;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] < 240) transparentCount++;
      }
      return transparentCount / total >= 0.04;
    } catch (_) {
      return false;
    }
  }

  cloneCanvas(srcCanvas) {
    const out = document.createElement('canvas');
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    const octx = out.getContext('2d');
    if (octx) {
      octx.clearRect(0, 0, out.width, out.height);
      octx.drawImage(srcCanvas, 0, 0);
    }
    return out;
  }

  trimAndCenterCanvas(srcCanvas, margin = 10) {
    const target = ENEMY_IMAGE_EXPORT_SIZE;
    try {
      const sctx = srcCanvas.getContext('2d');
      if (!sctx || typeof sctx.getImageData !== 'function') return this.cloneCanvas(srcCanvas);
      const w = srcCanvas.width;
      const h = srcCanvas.height;
      const data = sctx.getImageData(0, 0, w, h).data;
      if (!data || data.length < 4) return this.cloneCanvas(srcCanvas);

      let minX = w;
      let minY = h;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          if (data[(y * w + x) * 4 + 3] > 18) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      const cropW = maxX - minX + 1;
      const cropH = maxY - minY + 1;
      if (maxX < minX || cropW < 6 || cropH < 6) {
        return this.cloneCanvas(srcCanvas);
      }

      const out = document.createElement('canvas');
      out.width = target;
      out.height = target;
      const octx = out.getContext('2d');
      if (!octx) return this.cloneCanvas(srcCanvas);

      octx.clearRect(0, 0, target, target);
      octx.imageSmoothingEnabled = true;
      if ('imageSmoothingQuality' in octx) octx.imageSmoothingQuality = 'high';

      const avail = target - margin * 2;
      const scale = Math.min(avail / cropW, avail / cropH);
      const drawW = Math.max(1, Math.round(cropW * scale));
      const drawH = Math.max(1, Math.round(cropH * scale));
      const dx = Math.round((target - drawW) * 0.5);
      const dy = Math.round((target - drawH) * 0.5);
      octx.drawImage(srcCanvas, minX, minY, cropW, cropH, dx, dy, drawW, drawH);
      return out;
    } catch (_) {
      return this.cloneCanvas(srcCanvas);
    }
  }

  applyAutoBgRemovalCanvas(srcCanvas, tolerance = 38) {
    const work = this.cloneCanvas(srcCanvas);
    try {
      const ctx = work.getContext('2d');
      if (!ctx || typeof ctx.getImageData !== 'function') return work;
      const w = work.width;
      const h = work.height;
      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      if (!data || data.length < 4) return work;

      const total = w * h;
      const tol = clamp(Number(tolerance) || 38, 6, 110);
      const colorDist = (r1, g1, b1, r2, g2, b2) =>
        Math.sqrt((r1 - r2) * (r1 - r2) + (g1 - g2) * (g1 - g2) + (b1 - b2) * (b1 - b2));

      // 1. 테두리 픽셀(특히 좌/우/상단 우선)에서 대표 배경색 버킷 분석
      const borderIndices = [];
      for (let x = 0; x < w; x++) {
        borderIndices.push(x);
        borderIndices.push((h - 1) * w + x);
      }
      for (let y = 1; y < h - 1; y++) {
        borderIndices.push(y * w);
        borderIndices.push(y * w + (w - 1));
      }

      const buckets = new Map();
      let opaqueBorderCount = 0;
      for (const pIdx of borderIndices) {
        const off = pIdx * 4;
        if (data[off + 3] < 20) continue;
        opaqueBorderCount++;
        const key = ((data[off] >> 4) << 8) | ((data[off + 1] >> 4) << 4) | (data[off + 2] >> 4);
        let b = buckets.get(key);
        if (!b) {
          b = { count: 0, r: 0, g: 0, b: 0 };
          buckets.set(key, b);
        }
        b.count++;
        b.r += data[off];
        b.g += data[off + 1];
        b.b += data[off + 2];
      }

      const palette = [];
      if (opaqueBorderCount > 0) {
        const sorted = Array.from(buckets.values()).sort((a, b) => b.count - a.count);
        for (const item of sorted.slice(0, 4)) {
          if (palette.length === 0 || item.count / opaqueBorderCount >= 0.08) {
            palette.push([item.r / item.count, item.g / item.count, item.b / item.count]);
          }
        }
      }
      // 좌상단·우상단 모서리 색상도 대표 배경 후보에 추가
      for (const cornerIdx of [0, w - 1]) {
        const off = cornerIdx * 4;
        if (data[off + 3] >= 20) {
          const cr = data[off];
          const cg = data[off + 1];
          const cb = data[off + 2];
          if (!palette.some(([pr, pg, pb]) => colorDist(cr, cg, cb, pr, pg, pb) < 22)) {
            palette.push([cr, cg, cb]);
          }
        }
      }
      if (palette.length === 0) return work;

      const minPaletteDist = (r, g, b) => {
        let best = 999;
        for (let i = 0; i < palette.length; i++) {
          const d = colorDist(r, g, b, palette[i][0], palette[i][1], palette[i][2]);
          if (d < best) best = d;
        }
        return best;
      };

      // 2. 테두리에서 시작하는 BFS Flood-Fill로 연결된 바탕만 투명 제거
      const visited = new Uint8Array(total);
      const removed = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      for (const pIdx of borderIndices) {
        if (visited[pIdx]) continue;
        const off = pIdx * 4;
        if (data[off + 3] < 20 || minPaletteDist(data[off], data[off + 1], data[off + 2]) <= tol * 1.15) {
          visited[pIdx] = 1;
          removed[pIdx] = 1;
          queue[tail++] = pIdx;
        }
      }

      const maxGlobalDist = tol * 1.38;
      const maxStepDist = Math.max(14, tol * 0.72);
      let removedCount = tail;

      while (head < tail) {
        const cur = queue[head++];
        const cx = cur % w;
        const cy = (cur - cx) / w;
        const cOff = cur * 4;
        const cr = data[cOff];
        const cg = data[cOff + 1];
        const cb = data[cOff + 2];
        const cTransparent = data[cOff + 3] < 20;

        const neighbors = [];
        if (cx > 0) neighbors.push(cur - 1);
        if (cx < w - 1) neighbors.push(cur + 1);
        if (cy > 0) neighbors.push(cur - w);
        if (cy < h - 1) neighbors.push(cur + w);

        for (let i = 0; i < neighbors.length; i++) {
          const nxt = neighbors[i];
          if (visited[nxt]) continue;
          const nOff = nxt * 4;
          const na = data[nOff + 3];
          if (na < 20) {
            visited[nxt] = 1;
            removed[nxt] = 1;
            queue[tail++] = nxt;
            removedCount++;
            continue;
          }
          const nr = data[nOff];
          const ng = data[nOff + 1];
          const nb = data[nOff + 2];
          const pDist = minPaletteDist(nr, ng, nb);
          const sDist = cTransparent ? pDist : colorDist(cr, cg, cb, nr, ng, nb);
          if (pDist <= maxGlobalDist && sDist <= maxStepDist) {
            visited[nxt] = 1;
            removed[nxt] = 1;
            queue[tail++] = nxt;
            removedCount++;
          }
        }
      }

      // 안전장치: 이미지 전체(96% 초과)가 지워지면 원본 유지
      if (removedCount >= total * 0.96) {
        return work;
      }

      for (let i = 0; i < total; i++) {
        if (removed[i]) {
          data[i * 4 + 3] = 0;
        }
      }

      // 3. 경계 안티앨리어싱(1px 페더링)으로 흰 테두리 잔상 완화
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (removed[idx]) continue;
          const off = idx * 4;
          if (data[off + 3] < 20) continue;
          if (removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w]) {
            const d = minPaletteDist(data[off], data[off + 1], data[off + 2]);
            if (d < tol * 1.65) {
              const factor = clamp((d - tol * 0.55) / Math.max(1, tol * 1.1), 0.12, 0.92);
              data[off + 3] = Math.round(data[off + 3] * factor);
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      return this.trimAndCenterCanvas(work, 10);
    } catch (_) {
      return work;
    }
  }

  applyMagicWandAtCanvas(workCanvas, px, py, tolerance = 42) {
    try {
      const ctx = workCanvas.getContext('2d');
      if (!ctx || typeof ctx.getImageData !== 'function') return { erased: 0 };
      const w = workCanvas.width;
      const h = workCanvas.height;
      const sx = clamp(Math.floor(px), 0, w - 1);
      const sy = clamp(Math.floor(py), 0, h - 1);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;
      if (!data || data.length < 4) return { erased: 0 };

      const startIdx = sy * w + sx;
      const sOff = startIdx * 4;
      if (data[sOff + 3] < 18) return { erased: 0 };

      const sr = data[sOff];
      const sg = data[sOff + 1];
      const sb = data[sOff + 2];
      const tol = clamp(Number(tolerance) || 42, 8, 120);
      const stepTol = Math.max(16, tol * 0.85);
      const colorDist = (r1, g1, b1, r2, g2, b2) =>
        Math.sqrt((r1 - r2) * (r1 - r2) + (g1 - g2) * (g1 - g2) + (b1 - b2) * (b1 - b2));

      const total = w * h;
      const visited = new Uint8Array(total);
      const removed = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      visited[startIdx] = 1;
      removed[startIdx] = 1;
      queue[tail++] = startIdx;

      while (head < tail) {
        const cur = queue[head++];
        const cx = cur % w;
        const cy = (cur - cx) / w;
        const cOff = cur * 4;
        const cr = data[cOff];
        const cg = data[cOff + 1];
        const cb = data[cOff + 2];

        const neighbors = [];
        if (cx > 0) neighbors.push(cur - 1);
        if (cx < w - 1) neighbors.push(cur + 1);
        if (cy > 0) neighbors.push(cur - w);
        if (cy < h - 1) neighbors.push(cur + w);

        for (let i = 0; i < neighbors.length; i++) {
          const nxt = neighbors[i];
          if (visited[nxt]) continue;
          const nOff = nxt * 4;
          if (data[nOff + 3] < 18) continue;
          const nr = data[nOff];
          const ng = data[nOff + 1];
          const nb = data[nOff + 2];
          if (colorDist(sr, sg, sb, nr, ng, nb) <= tol && colorDist(cr, cg, cb, nr, ng, nb) <= stepTol) {
            visited[nxt] = 1;
            removed[nxt] = 1;
            queue[tail++] = nxt;
          }
        }
      }

      for (let i = 0; i < total; i++) {
        if (removed[i]) data[i * 4 + 3] = 0;
      }

      // 1px 경계 부드럽게 처리
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const idx = y * w + x;
          if (removed[idx]) continue;
          const off = idx * 4;
          if (data[off + 3] < 18) continue;
          if (removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w]) {
            const d = colorDist(sr, sg, sb, data[off], data[off + 1], data[off + 2]);
            if (d < tol * 1.45) {
              data[off + 3] = Math.round(data[off + 3] * 0.45);
            }
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      return { erased: tail };
    } catch (_) {
      return { erased: 0 };
    }
  }

  applyCircleTokenCanvas(srcCanvas, borderColor = '#fbbf24') {
    const size = ENEMY_IMAGE_EXPORT_SIZE;
    const out = document.createElement('canvas');
    out.width = size;
    out.height = size;
    const ctx = out.getContext('2d');
    if (!ctx) return out;

    const cx = size * 0.5;
    const cy = size * 0.5;
    const radius = size * 0.43;

    // 원본에서 여백 제외 후 원 안에 꽉 차게(cover) 중앙 배치
    const trimmed = this.trimAndCenterCanvas(srcCanvas, 0);

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
    const pad = size * 0.06;
    ctx.drawImage(trimmed, pad, pad, size - pad * 2, size - pad * 2);
    ctx.restore();

    // 깔끔한 RPG 유닛 메달 테두리
    ctx.save();
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 1, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = isValidHexColor(borderColor) ? borderColor : '#fbbf24';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 1, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    return out;
  }

  async loadAiBgRemoverModule() {
    if (this._aiBgRemoverFn) return this._aiBgRemoverFn;
    const dynamicImport = new Function('u', 'return import(u)');
    const endpoints = [
      'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/+esm',
      'https://esm.sh/@imgly/background-removal@1.5.5'
    ];
    let lastError = null;
    for (const url of endpoints) {
      try {
        const mod = await dynamicImport(url);
        const fn = mod && (mod.removeBackground || mod.default);
        if (typeof fn === 'function') {
          this._aiBgRemoverFn = fn;
          return fn;
        }
      } catch (err) {
        lastError = err;
      }
    }
    throw lastError || new Error('AI 누끼 모듈을 불러올 수 없습니다. 인터넷 연결을 확인해 주세요.');
  }

  async runAiBackgroundRemoval(sourceCanvas, onProgress) {
    const notify = (msg) => {
      if (typeof onProgress === 'function') onProgress(msg);
    };
    notify('🤖 무료 AI 모델 연결 중...');
    const removeBackground = await this.loadAiBgRemoverModule();
    const inputBlob = this.dataUrlToBlob(sourceCanvas.toDataURL('image/png'));

    const resultBlob = await removeBackground(inputBlob, {
      model: 'isnet_quint8',
      device: 'cpu',
      progress: (key, current, total) => {
        if (total > 0) {
          const pct = Math.min(100, Math.round((current / total) * 100));
          notify(`🤖 AI 모델 다운로드/분석 중... ${pct}%`);
        } else {
          notify('🤖 AI가 캐릭터와 배경을 분리하는 중...');
        }
      }
    });

    const blobUrl = URL.createObjectURL(resultBlob);
    try {
      const img = await this.decodeImageElement(blobUrl);
      if (!img) throw new Error('AI 결과 이미지를 해석하지 못했습니다.');
      const normalized = this.normalizeImageElementToPngDataUrl(img);
      const trimmedCanvas = this.trimAndCenterCanvas(normalized.canvas, 10);
      const dataUrl = trimmedCanvas.toDataURL('image/png');
      const finalImg = (await this.decodeImageElement(dataUrl)) || img;
      notify('✅ AI 정밀 누끼 완료!');
      return { canvas: trimmedCanvas, dataUrl, imageEl: finalImg };
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  }

  importEnemyImageFile(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error('파일이 선택되지 않았습니다.'));
        return;
      }
      const isImageType =
        (file.type && file.type.startsWith('image/')) ||
        /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(file.name || '');
      if (!isImageType) {
        reject(new Error('PNG, JPG, WebP 등 그림 파일만 불러올 수 있습니다.'));
        return;
      }
      if (file.size > ENEMY_IMAGE_MAX_RAW_BYTES) {
        reject(new Error('파일 용량이 20MB를 초과합니다. 20MB 이하의 그림 파일을 선택해 주세요.'));
        return;
      }

      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const rawUrl = String(reader.result || '');
          const img = await this.decodeImageElement(rawUrl);
          if (!img) {
            reject(new Error('그림 파일을 읽을 수 없습니다. 손상되지 않은 이미지인지 확인해 주세요.'));
            return;
          }
          const normalized = this.normalizeImageElementToPngDataUrl(img);
          if (!normalized || !normalized.dataUrl) {
            reject(new Error('이미지 변환 중 오류가 발생했습니다.'));
            return;
          }
          const alreadyTransparent = this.hasMeaningfulTransparency(normalized.canvas);
          let processedCanvas = normalized.canvas;
          let autoBgRemoved = false;
          if (!alreadyTransparent) {
            processedCanvas = this.applyAutoBgRemovalCanvas(normalized.canvas, 38);
            autoBgRemoved = true;
          }
          const finalDataUrl = processedCanvas.toDataURL('image/png');
          const finalImg = (await this.decodeImageElement(finalDataUrl)) || img;
          resolve({
            sourceCanvas: normalized.canvas,
            workCanvas: processedCanvas,
            dataUrl: finalDataUrl,
            imageEl: finalImg,
            origW: normalized.origW,
            origH: normalized.origH,
            resized: normalized.resized,
            alreadyTransparent,
            autoBgRemoved
          });
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error('파일을 읽는 중 오류가 발생했습니다.'));
      reader.readAsDataURL(file);
    });
  }

  sanitizeEnemyDraft(enemyId, raw) {
    const def = DEFAULT_ENEMIES[enemyId];
    const defGuide = DEFAULT_ENEMY_GUIDES[enemyId] || { role: '몬스터', desc: '' };
    const src = raw && typeof raw === 'object' ? raw : {};

    const name = String(src.name == null ? def.name : src.name).trim().slice(0, 20) || def.name;
    const emoji = String(src.emoji == null ? def.emoji : src.emoji).trim().slice(0, 4) || def.emoji;
    const color = isValidHexColor(src.color) ? src.color.trim().toLowerCase() : def.color.toLowerCase();
    const radius = Math.round(clamp(Number.isFinite(Number(src.radius)) ? Number(src.radius) : def.radius, 12, 48));
    const visualType = DEFAULT_ENEMIES[src.visualType] ? src.visualType : def.id;
    const validAcc = ENEMY_ACCESSORY_OPTIONS.some((o) => o.id === src.accessory);
    const accessory = validAcc ? src.accessory : 'none';

    const maxHp = Math.round(clamp(Number.isFinite(Number(src.maxHp)) ? Number(src.maxHp) : def.maxHp, 10, 999999));
    const atk = Math.round(clamp(Number.isFinite(Number(src.atk)) ? Number(src.atk) : def.atk, 1, 99999));
    const defStat = Math.round(clamp(Number.isFinite(Number(src.def)) ? Number(src.def) : def.def, 0, 9999));
    const speed = Math.round(clamp(Number.isFinite(Number(src.speed)) ? Number(src.speed) : def.speed, 8, 220));
    const range = Math.round(clamp(Number.isFinite(Number(src.range)) ? Number(src.range) : def.range, 20, 420));

    let resistVal = Number.isFinite(Number(src.rangedResist)) ? Number(src.rangedResist) : def.rangedResist;
    if (resistVal > 1) resistVal = resistVal / 100;
    const rangedResist = Number(clamp(resistVal, 0, 0.9).toFixed(2));

    const blockWeight = Math.round(
      clamp(Number.isFinite(Number(src.blockWeight)) ? Number(src.blockWeight) : def.blockWeight, 1, 5)
    );
    const goldReward = Math.round(
      clamp(Number.isFinite(Number(src.goldReward)) ? Number(src.goldReward) : def.goldReward, 1, 99999)
    );
    const desc = String(src.desc == null ? defGuide.desc : src.desc).trim().slice(0, 160) || defGuide.desc;

    return {
      name,
      emoji,
      color,
      radius,
      visualType,
      accessory,
      maxHp,
      atk,
      def: defStat,
      speed,
      range,
      rangedResist,
      blockWeight,
      goldReward,
      desc
    };
  }

  applyEnemyOverride(enemyId, override) {
    const cfg = CONFIG.ENEMIES[enemyId];
    const def = DEFAULT_ENEMIES[enemyId];
    if (!cfg || !def || !override) return;

    cfg.name = override.name;
    cfg.emoji = override.emoji;
    cfg.color = override.color;
    cfg.customColor = override.color.toLowerCase() !== def.color.toLowerCase();
    cfg.radius = override.radius;
    cfg.visualType = override.visualType;
    cfg.accessory = override.accessory;
    cfg.maxHp = override.maxHp;
    cfg.atk = override.atk;
    cfg.def = override.def;
    cfg.speed = override.speed;
    cfg.range = override.range;
    cfg.rangedResist = override.rangedResist;
    cfg.blockWeight = override.blockWeight;
    cfg.goldReward = override.goldReward;

    if (CONFIG.LORE.enemyGuides[enemyId]) {
      CONFIG.LORE.enemyGuides[enemyId].desc = override.desc;
    }

    this.syncActiveEnemiesWithConfig(enemyId);
  }

  syncActiveEnemiesWithConfig(enemyId) {
    if (!Array.isArray(this.enemies) || this.enemies.length === 0) return;
    const cfg = CONFIG.ENEMIES[enemyId];
    if (!cfg) return;

    for (const enemy of this.enemies) {
      if (enemy.type !== enemyId) continue;
      const hpScale = enemy.hpScale || 1;
      const atkScale = enemy.atkScale || 1;
      const goldScale = enemy.goldScale || 1;
      const defBonus = enemy.defBonus || 0;
      const speedScale = enemy.speedScale || 1;

      const hpRatio = enemy.maxHp > 0 ? clamp(enemy.hp / enemy.maxHp, 0.05, 1) : 1;
      const nextMaxHp = Math.max(10, Math.round(cfg.maxHp * hpScale));

      enemy.name = cfg.name;
      enemy.emoji = cfg.emoji;
      enemy.color = cfg.color;
      enemy.customColor = Boolean(cfg.customColor);
      enemy.radius = cfg.radius;
      enemy.visualType = cfg.visualType || enemy.type;
      enemy.accessory = cfg.accessory || 'none';
      enemy.maxHp = nextMaxHp;
      enemy.hp = Math.max(1, Math.round(nextMaxHp * hpRatio));
      enemy.atk = Math.max(1, Math.round(cfg.atk * atkScale));
      enemy.def = cfg.def + defBonus;
      enemy.speed = cfg.speed * speedScale;
      enemy.range = cfg.range;
      enemy.rangedResist = cfg.rangedResist || 0;
      enemy.blockWeight = cfg.blockWeight;
      enemy.goldReward = Math.max(1, Math.round(cfg.goldReward * goldScale));
    }
  }

  loadCustomEnemies() {
    this.customEnemies = {};
    try {
      if (!window.localStorage) return;
      const raw = window.localStorage.getItem(ENEMY_CUSTOM_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return;

      for (const [enemyId, entry] of Object.entries(parsed)) {
        if (!DEFAULT_ENEMIES[enemyId]) continue;
        const clean = this.sanitizeEnemyDraft(enemyId, entry);
        this.customEnemies[enemyId] = clean;
        this.applyEnemyOverride(enemyId, clean);
      }
    } catch (_) {
      this.customEnemies = {};
    }
  }

  saveCustomEnemiesStorage() {
    try {
      if (!window.localStorage) return;
      if (Object.keys(this.customEnemies).length === 0) {
        window.localStorage.removeItem(ENEMY_CUSTOM_STORAGE_KEY);
      } else {
        window.localStorage.setItem(ENEMY_CUSTOM_STORAGE_KEY, JSON.stringify(this.customEnemies));
      }
    } catch (_) {
      // 스토리지 비활성화 환경 안전 무시
    }
  }

  async saveSingleCustomEnemy(enemyId, rawDraft, imageDataUrl = undefined) {
    if (!DEFAULT_ENEMIES[enemyId]) return null;
    const clean = this.sanitizeEnemyDraft(enemyId, rawDraft);
    this.customEnemies[enemyId] = clean;
    this.applyEnemyOverride(enemyId, clean);
    this.saveCustomEnemiesStorage();

    if (imageDataUrl !== undefined) {
      await this.setCustomEnemyImage(enemyId, imageDataUrl);
    }

    if (this.sound) this.sound.playUpgrade();
    this.showToast(`💾 ${clean.emoji} ${clean.name} 저장 완료! 게임에 즉시 적용됩니다.`);
    return clean;
  }

  resetSingleCustomEnemy(enemyId) {
    const def = DEFAULT_ENEMIES[enemyId];
    if (!def) return;
    delete this.customEnemies[enemyId];
    delete this.customEnemyImageUrls[enemyId];
    delete this.customEnemyImages[enemyId];
    if (this.imageStore) {
      this.imageStore.remove(enemyId);
    }
    Object.assign(CONFIG.ENEMIES[enemyId], JSON.parse(JSON.stringify(def)), {
      visualType: enemyId,
      accessory: 'none',
      customColor: false
    });
    if (DEFAULT_ENEMY_GUIDES[enemyId]) {
      CONFIG.LORE.enemyGuides[enemyId] = JSON.parse(JSON.stringify(DEFAULT_ENEMY_GUIDES[enemyId]));
    }
    this.syncActiveEnemiesWithConfig(enemyId);
    this.saveCustomEnemiesStorage();
    this.showToast(`↺ ${def.emoji} ${def.name} 기본값(그림 포함)으로 복원되었습니다.`);
  }

  resetAllCustomEnemies() {
    for (const enemyId of Object.keys(DEFAULT_ENEMIES)) {
      const def = DEFAULT_ENEMIES[enemyId];
      Object.assign(CONFIG.ENEMIES[enemyId], JSON.parse(JSON.stringify(def)), {
        visualType: enemyId,
        accessory: 'none',
        customColor: false
      });
      if (DEFAULT_ENEMY_GUIDES[enemyId]) {
        CONFIG.LORE.enemyGuides[enemyId] = JSON.parse(JSON.stringify(DEFAULT_ENEMY_GUIDES[enemyId]));
      }
      this.syncActiveEnemiesWithConfig(enemyId);
    }
    this.customEnemies = {};
    this.customEnemyImageUrls = {};
    this.customEnemyImages = {};
    if (this.imageStore) {
      this.imageStore.clear();
    }
    this.saveCustomEnemiesStorage();
    this.showToast('🔄 모든 몬스터·보스 도감(커스텀 그림 포함)이 기본값으로 초기화되었습니다.');
  }

  renderEnemyEditor(container, enemyId) {
    const cfg = CONFIG.ENEMIES[enemyId];
    const gInfo = CONFIG.LORE.enemyGuides[enemyId] || { role: '몬스터', desc: '' };
    if (!cfg) return;

    let pendingImageDataUrl = this.customEnemyImageUrls[enemyId] || null;
    let pendingImageEl = this.customEnemyImages[enemyId] || null;
    let sourceCanvas = pendingImageEl ? this.normalizeImageElementToPngDataUrl(pendingImageEl).canvas : null;
    let workCanvas = sourceCanvas ? this.cloneCanvas(sourceCanvas) : null;
    let bgMode = 'original'; // 'autoCutout' | 'circle' | 'original' | 'ai'
    let bgTolerance = 38;
    let wandMode = false;
    let wandUndoStack = [];
    let aiBusy = false;

    const visualOptionsHtml = ENEMY_VISUAL_OPTIONS.map(
      (opt) =>
        `<option value="${opt.id}"${(cfg.visualType || cfg.id) === opt.id ? ' selected' : ''}>${escapeHtml(opt.label)}</option>`
    ).join('');

    const accOptionsHtml = ENEMY_ACCESSORY_OPTIONS.map(
      (opt) =>
        `<option value="${opt.id}"${(cfg.accessory || 'none') === opt.id ? ' selected' : ''}>${escapeHtml(opt.label)}</option>`
    ).join('');

    const panel = document.createElement('div');
    panel.className = 'enemy-editor-panel';
    panel.innerHTML = `
      <div class="editor-header">
        <div class="editor-title">✏️ 개별 캐릭터 편집 — ${escapeHtml(cfg.emoji)} ${escapeHtml(cfg.name)} (${cfg.isBoss ? '군주 보스' : '몬스터'})</div>
        <button type="button" class="mini-action-btn" id="editorBackTopBtn">← 도감 목록</button>
      </div>

      <div class="editor-layout">
        <div class="editor-preview-box">
          <canvas class="editor-preview-canvas" id="editorPreviewCanvas" width="132" height="132"></canvas>
          <div class="editor-preview-name" id="editorPreviewName">${escapeHtml(cfg.emoji)} ${escapeHtml(cfg.name)}</div>
          <div class="bestiary-toolbar-note" id="editorPreviewMeta">크기 ${cfg.radius} · HP ${cfg.maxHp} · 공격 ${cfg.atk}</div>
          <div class="editor-image-status" id="editorImageStatus"></div>

          <div class="editor-bg-tools${pendingImageDataUrl ? '' : ' hidden'}" id="editorBgTools">
            <div class="bg-mode-row">
              <button type="button" class="bg-mode-btn" data-bg-mode="autoCutout">✂️ 누끼</button>
              <button type="button" class="bg-mode-btn" data-bg-mode="circle">⭕ 원형</button>
              <button type="button" class="bg-mode-btn active" data-bg-mode="original">🖼️ 원본</button>
            </div>
            <div class="bg-slider-row">
              <label for="edBgTolerance"><span>배경 제거 민감도</span><span id="edBgTolVal">38</span></label>
              <input id="edBgTolerance" type="range" min="10" max="90" step="2" value="38" />
            </div>
            <div class="bg-extra-row">
              <button type="button" class="mini-action-btn" id="edWandToggleBtn">🪄 클릭 지우개</button>
              <button type="button" class="mini-action-btn" id="edWandUndoBtn" disabled>↩️ 되돌리기</button>
            </div>
            <button type="button" class="mini-action-btn ai-btn" id="edAiCutoutBtn">🤖 AI 정밀 누끼 (복잡한 사진)</button>
            <div class="ai-progress-text" id="edAiProgress"></div>
          </div>

          <div class="editor-image-tip">외부 사각형 사진 불러올 시 바탕 자동 제거<br />남은 바탕은 클릭 지우개·AI 누끼로 정리</div>
        </div>

        <div class="editor-form-grid">
          <div class="editor-field">
            <label for="edName">캐릭터 이름</label>
            <input id="edName" type="text" maxlength="20" value="${escapeHtml(cfg.name)}" />
          </div>
          <div class="editor-field">
            <label for="edEmoji">아이콘 (이모지)</label>
            <input id="edEmoji" type="text" maxlength="4" value="${escapeHtml(cfg.emoji)}" />
          </div>
          <div class="editor-field">
            <label for="edColor">테마 색상</label>
            <input id="edColor" type="color" value="${escapeHtml(isValidHexColor(cfg.color) ? cfg.color : '#22c55e')}" />
          </div>

          <div class="editor-field">
            <label for="edVisualType">기본 외형 모델</label>
            <select id="edVisualType">${visualOptionsHtml}</select>
          </div>
          <div class="editor-field">
            <label for="edAccessory">특수 장식 · 오라</label>
            <select id="edAccessory">${accOptionsHtml}</select>
          </div>
          <div class="editor-field">
            <label for="edRadius">캐릭터 크기 (12~48)</label>
            <input id="edRadius" type="number" min="12" max="48" step="1" value="${cfg.radius}" />
          </div>

          <div class="editor-field">
            <label for="edMaxHp">기본 체력 HP</label>
            <input id="edMaxHp" type="number" min="10" max="999999" step="10" value="${cfg.maxHp}" />
          </div>
          <div class="editor-field">
            <label for="edAtk">기본 공격력 ATK</label>
            <input id="edAtk" type="number" min="1" max="99999" step="1" value="${cfg.atk}" />
          </div>
          <div class="editor-field">
            <label for="edDef">기본 방어력 DEF</label>
            <input id="edDef" type="number" min="0" max="9999" step="1" value="${cfg.def}" />
          </div>

          <div class="editor-field">
            <label for="edSpeed">이동 속도 (8~220)</label>
            <input id="edSpeed" type="number" min="8" max="220" step="2" value="${cfg.speed}" />
          </div>
          <div class="editor-field">
            <label for="edRange">사거리 (20~420)</label>
            <input id="edRange" type="number" min="20" max="420" step="5" value="${cfg.range}" />
          </div>
          <div class="editor-field">
            <label for="edRangedResist">원거리 저항 % (0~90)</label>
            <input id="edRangedResist" type="number" min="0" max="90" step="5" value="${Math.round((cfg.rangedResist || 0) * 100)}" />
          </div>

          <div class="editor-field">
            <label for="edBlockWeight">저지 소모 (1~5)</label>
            <input id="edBlockWeight" type="number" min="1" max="5" step="1" value="${cfg.blockWeight}" />
          </div>
          <div class="editor-field">
            <label for="edGoldReward">기본 골드 보상</label>
            <input id="edGoldReward" type="number" min="1" max="99999" step="5" value="${cfg.goldReward}" />
          </div>
          <div class="editor-field">
            <label>캐릭터 ID</label>
            <input type="text" value="${escapeHtml(enemyId)}" disabled />
          </div>

          <div class="editor-field full-span">
            <label for="edDesc">도감 설명</label>
            <input id="edDesc" type="text" maxlength="160" value="${escapeHtml(gInfo.desc)}" />
          </div>
        </div>
      </div>

      <div class="editor-actions">
        <div class="editor-actions-left">
          <button type="button" class="mini-action-btn" id="editorExportPngBtn">🖼️ 그림 파일로 저장 (.png)</button>
          <button type="button" class="mini-action-btn edit-btn" id="editorImportImgBtn">📂 수정한 그림 불러오기</button>
          <input type="file" id="editorImportImgInput" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp,image/svg+xml,image/*" style="display:none;" />
          <button type="button" class="mini-action-btn" id="editorClearImgBtn">🧹 기본 그림으로</button>
          <button type="button" class="mini-action-btn danger-btn" id="editorResetOneBtn">↺ 전체 기본값 복원</button>
        </div>
        <div class="editor-actions-right">
          <button type="button" class="mini-action-btn" id="editorCancelBtn">← 취소</button>
          <button type="button" class="mini-action-btn edit-btn" id="editorSaveBtn">💾 이 캐릭터 저장 · 게임 적용</button>
        </div>
      </div>
    `;

    container.appendChild(panel);

    const fields = {
      name: panel.querySelector('#edName'),
      emoji: panel.querySelector('#edEmoji'),
      color: panel.querySelector('#edColor'),
      visualType: panel.querySelector('#edVisualType'),
      accessory: panel.querySelector('#edAccessory'),
      radius: panel.querySelector('#edRadius'),
      maxHp: panel.querySelector('#edMaxHp'),
      atk: panel.querySelector('#edAtk'),
      def: panel.querySelector('#edDef'),
      speed: panel.querySelector('#edSpeed'),
      range: panel.querySelector('#edRange'),
      rangedResist: panel.querySelector('#edRangedResist'),
      blockWeight: panel.querySelector('#edBlockWeight'),
      goldReward: panel.querySelector('#edGoldReward'),
      desc: panel.querySelector('#edDesc')
    };

    const previewCanvas = panel.querySelector('#editorPreviewCanvas');
    const previewName = panel.querySelector('#editorPreviewName');
    const previewMeta = panel.querySelector('#editorPreviewMeta');
    const imageStatus = panel.querySelector('#editorImageStatus');
    const bgToolsBox = panel.querySelector('#editorBgTools');
    const bgTolInput = panel.querySelector('#edBgTolerance');
    const bgTolVal = panel.querySelector('#edBgTolVal');
    const wandToggleBtn = panel.querySelector('#edWandToggleBtn');
    const wandUndoBtn = panel.querySelector('#edWandUndoBtn');
    const aiCutoutBtn = panel.querySelector('#edAiCutoutBtn');
    const aiProgressEl = panel.querySelector('#edAiProgress');
    const bgModeBtns = Array.from(panel.querySelectorAll ? panel.querySelectorAll('[data-bg-mode]') : []);

    const readDraft = () =>
      this.sanitizeEnemyDraft(enemyId, {
        name: fields.name.value,
        emoji: fields.emoji.value,
        color: fields.color.value,
        visualType: fields.visualType.value,
        accessory: fields.accessory.value,
        radius: Number(fields.radius.value),
        maxHp: Number(fields.maxHp.value),
        atk: Number(fields.atk.value),
        def: Number(fields.def.value),
        speed: Number(fields.speed.value),
        range: Number(fields.range.value),
        rangedResist: Number(fields.rangedResist.value) / 100,
        blockWeight: Number(fields.blockWeight.value),
        goldReward: Number(fields.goldReward.value),
        desc: fields.desc.value
      });

    const applyDraftToInputs = (draft) => {
      fields.name.value = draft.name;
      fields.emoji.value = draft.emoji;
      fields.color.value = draft.color;
      fields.visualType.value = draft.visualType;
      fields.accessory.value = draft.accessory;
      fields.radius.value = String(draft.radius);
      fields.maxHp.value = String(draft.maxHp);
      fields.atk.value = String(draft.atk);
      fields.def.value = String(draft.def);
      fields.speed.value = String(draft.speed);
      fields.range.value = String(draft.range);
      fields.rangedResist.value = String(Math.round(draft.rangedResist * 100));
      fields.blockWeight.value = String(draft.blockWeight);
      fields.goldReward.value = String(draft.goldReward);
      fields.desc.value = draft.desc;
    };

    const syncBgToolsUi = () => {
      if (bgToolsBox) {
        bgToolsBox.classList.toggle('hidden', !pendingImageDataUrl);
      }
      for (const btn of bgModeBtns) {
        btn.classList.toggle('active', btn.dataset && btn.dataset.bgMode === bgMode);
      }
      if (wandToggleBtn) {
        wandToggleBtn.classList.toggle('wand-on', wandMode);
        wandToggleBtn.textContent = wandMode ? '🪄 지우개 ON (클릭)' : '🪄 클릭 지우개';
      }
      if (wandUndoBtn) {
        wandUndoBtn.disabled = wandUndoStack.length === 0;
      }
      if (previewCanvas) {
        previewCanvas.classList.toggle('wand-active', Boolean(wandMode && pendingImageDataUrl));
      }
    };

    const updatePreview = () => {
      const draft = readDraft();
      const def = DEFAULT_ENEMIES[enemyId];
      previewName.textContent = `${draft.emoji} ${draft.name}`;
      previewMeta.textContent = `크기 ${draft.radius} · HP ${draft.maxHp} · 공격 ${draft.atk} · 저항 ${Math.round(draft.rangedResist * 100)}%`;
      if (imageStatus) {
        if (!pendingImageDataUrl) {
          imageStatus.textContent = '🎨 기본 일러스트 사용 중';
        } else if (bgMode === 'ai') {
          imageStatus.textContent = '🤖 AI 정밀 누끼 적용됨';
        } else if (bgMode === 'circle') {
          imageStatus.textContent = '⭕ 원형 프레임 적용됨';
        } else if (bgMode === 'autoCutout') {
          imageStatus.textContent = '✂️ 자동 누끼 적용됨';
        } else {
          imageStatus.textContent = '🖼️ 커스텀 그림 적용됨';
        }
        imageStatus.classList.toggle('has-image', Boolean(pendingImageDataUrl));
      }

      syncBgToolsUi();

      if (wandMode && workCanvas && previewCanvas) {
        // 클릭 지우개 ON: 256×256 작업 캔버스를 1:1 픽셀 좌표로 정확히 표시
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const size = 132;
        previewCanvas.width = size * dpr;
        previewCanvas.height = size * dpr;
        const pctx = previewCanvas.getContext('2d');
        if (pctx) {
          pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          pctx.clearRect(0, 0, size, size);
          pctx.drawImage(workCanvas, 0, 0, size, size);
        }
        return;
      }

      this.renderEnemyPortrait(
        previewCanvas,
        {
          id: enemyId,
          isBoss: Boolean(cfg.isBoss),
          color: draft.color,
          customColor: draft.color.toLowerCase() !== def.color.toLowerCase(),
          radius: draft.radius,
          visualType: draft.visualType,
          accessory: draft.accessory,
          overrideImageEl: pendingImageEl || null,
          useNoCustomImage: !pendingImageDataUrl
        },
        132
      );
    };

    const commitWorkCanvas = async (nextCanvas) => {
      workCanvas = nextCanvas;
      pendingImageDataUrl = workCanvas.toDataURL('image/png');
      pendingImageEl = (await this.decodeImageElement(pendingImageDataUrl)) || pendingImageEl;
      updatePreview();
    };

    const rebuildFromSourceByMode = async (mode) => {
      if (!sourceCanvas) return;
      bgMode = mode;
      wandUndoStack = [];
      let nextCanvas;
      if (mode === 'autoCutout') {
        nextCanvas = this.applyAutoBgRemovalCanvas(sourceCanvas, bgTolerance);
      } else if (mode === 'circle') {
        nextCanvas = this.applyCircleTokenCanvas(sourceCanvas, fields.color.value);
      } else {
        nextCanvas = this.cloneCanvas(sourceCanvas);
      }
      await commitWorkCanvas(nextCanvas);
    };

    for (const el of Object.values(fields)) {
      if (!el) continue;
      el.addEventListener('input', () => {
        if (el === fields.color && bgMode === 'circle' && sourceCanvas) {
          rebuildFromSourceByMode('circle');
          return;
        }
        updatePreview();
      });
      el.addEventListener('change', () => {
        if (el === fields.color && bgMode === 'circle' && sourceCanvas) {
          rebuildFromSourceByMode('circle');
          return;
        }
        updatePreview();
      });
    }

    for (const btn of bgModeBtns) {
      btn.addEventListener('click', () => {
        if (aiBusy || !sourceCanvas) return;
        const mode = btn.dataset && btn.dataset.bgMode;
        if (!mode) return;
        if (aiProgressEl) aiProgressEl.textContent = '';
        rebuildFromSourceByMode(mode);
      });
    }

    if (bgTolInput) {
      bgTolInput.addEventListener('input', () => {
        bgTolerance = Number(bgTolInput.value) || 38;
        if (bgTolVal) bgTolVal.textContent = String(bgTolerance);
        if (bgMode === 'autoCutout' && sourceCanvas && !aiBusy) {
          rebuildFromSourceByMode('autoCutout');
        }
      });
    }

    if (wandToggleBtn) {
      wandToggleBtn.addEventListener('click', () => {
        if (!workCanvas || aiBusy) return;
        wandMode = !wandMode;
        updatePreview();
        if (wandMode) {
          this.showToast('🪄 미리보기에서 지울 배경 부분을 클릭하세요!');
        }
      });
    }

    if (wandUndoBtn) {
      wandUndoBtn.addEventListener('click', async () => {
        if (wandUndoStack.length === 0 || aiBusy) return;
        const prevCanvas = wandUndoStack.pop();
        await commitWorkCanvas(prevCanvas);
        this.showToast('↩️ 클릭 지우개 직전 단계로 되돌렸습니다.');
      });
    }

    if (previewCanvas) {
      previewCanvas.addEventListener('click', async (e) => {
        if (!wandMode || !workCanvas || aiBusy) return;
        const rect = previewCanvas.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) return;
        const px = ((e.clientX - rect.left) / rect.width) * workCanvas.width;
        const py = ((e.clientY - rect.top) / rect.height) * workCanvas.height;

        const snapshot = this.cloneCanvas(workCanvas);
        const res = this.applyMagicWandAtCanvas(workCanvas, px, py, bgTolerance);
        if (res.erased > 0) {
          wandUndoStack.push(snapshot);
          if (wandUndoStack.length > 15) wandUndoStack.shift();
          await commitWorkCanvas(workCanvas);
        } else {
          this.showToast('이미 투명한 영역입니다. 지울 배경 색상을 클릭해 주세요.');
        }
      });
    }

    if (aiCutoutBtn) {
      aiCutoutBtn.addEventListener('click', async () => {
        if (!sourceCanvas || aiBusy) return;
        aiBusy = true;
        aiCutoutBtn.disabled = true;
        wandMode = false;
        updatePreview();
        try {
          const aiRes = await this.runAiBackgroundRemoval(sourceCanvas, (msg) => {
            if (aiProgressEl) aiProgressEl.textContent = msg;
          });
          bgMode = 'ai';
          wandUndoStack = [];
          workCanvas = aiRes.canvas;
          pendingImageDataUrl = aiRes.dataUrl;
          pendingImageEl = aiRes.imageEl;
          if (this.sound) this.sound.playUpgrade();
          this.showToast('🤖 AI 정밀 누끼 완료! 저장 버튼을 눌러 게임에 적용하세요.');
        } catch (err) {
          const msg = err && err.message ? err.message : 'AI 누끼 처리에 실패했습니다.';
          if (aiProgressEl) aiProgressEl.textContent = `⚠️ ${msg}`;
          this.showToast(`⚠️ ${msg} (자동 누끼/클릭 지우개/원형 모드를 사용해 보세요)`);
        } finally {
          aiBusy = false;
          aiCutoutBtn.disabled = false;
          updatePreview();
        }
      });
    }

    const backToList = () => {
      this.editingEnemyId = null;
      this.renderMenuTab('enemies');
    };

    panel.querySelector('#editorBackTopBtn').addEventListener('click', backToList);
    panel.querySelector('#editorCancelBtn').addEventListener('click', backToList);

    panel.querySelector('#editorSaveBtn').addEventListener('click', async () => {
      if (aiBusy) return;
      await this.saveSingleCustomEnemy(enemyId, readDraft(), pendingImageDataUrl);
      this.editingEnemyId = null;
      this.renderMenuTab('enemies');
    });

    panel.querySelector('#editorClearImgBtn').addEventListener('click', () => {
      if (aiBusy) return;
      pendingImageDataUrl = null;
      pendingImageEl = null;
      sourceCanvas = null;
      workCanvas = null;
      wandMode = false;
      wandUndoStack = [];
      bgMode = 'original';
      if (aiProgressEl) aiProgressEl.textContent = '';
      updatePreview();
      this.showToast('🧹 기본 일러스트로 되돌렸습니다. 저장 버튼을 눌러 적용하세요.');
    });

    panel.querySelector('#editorResetOneBtn').addEventListener('click', () => {
      if (aiBusy) return;
      this.resetSingleCustomEnemy(enemyId);
      pendingImageDataUrl = null;
      pendingImageEl = null;
      sourceCanvas = null;
      workCanvas = null;
      wandMode = false;
      wandUndoStack = [];
      bgMode = 'original';
      if (aiProgressEl) aiProgressEl.textContent = '';
      const restored = this.sanitizeEnemyDraft(enemyId, CONFIG.ENEMIES[enemyId]);
      applyDraftToInputs(restored);
      updatePreview();
    });

    panel.querySelector('#editorExportPngBtn').addEventListener('click', () => {
      const draft = readDraft();
      const def = DEFAULT_ENEMIES[enemyId];
      this.exportEnemyPng(
        enemyId,
        {
          ...draft,
          customColor: draft.color.toLowerCase() !== def.color.toLowerCase()
        },
        pendingImageEl
      );
    });

    const importImgInput = panel.querySelector('#editorImportImgInput');
    panel.querySelector('#editorImportImgBtn').addEventListener('click', () => {
      if (aiBusy) return;
      importImgInput.value = '';
      importImgInput.click();
    });
    importImgInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const res = await this.importEnemyImageFile(file);
        sourceCanvas = res.sourceCanvas;
        workCanvas = res.workCanvas;
        pendingImageDataUrl = res.dataUrl;
        pendingImageEl = res.imageEl;
        wandMode = false;
        wandUndoStack = [];
        bgMode = res.autoBgRemoved ? 'autoCutout' : 'original';
        if (aiProgressEl) aiProgressEl.textContent = '';
        updatePreview();

        if (res.autoBgRemoved) {
          this.showToast('✂️ 사각형 배경을 자동 제거했습니다! 남은 배경은 클릭 지우개·AI 누끼로 정리하세요.');
        } else {
          const resizeMsg = res.resized
            ? `(${res.origW}×${res.origH} → ${ENEMY_IMAGE_EXPORT_SIZE}×${ENEMY_IMAGE_EXPORT_SIZE} 자동 맞춤)`
            : `(${ENEMY_IMAGE_EXPORT_SIZE}×${ENEMY_IMAGE_EXPORT_SIZE})`;
          this.showToast(`🖼️ 투명 PNG 불러오기 완료 ${resizeMsg}! 저장 버튼을 눌러 적용하세요.`);
        }
      } catch (err) {
        this.showToast(`⚠️ ${err && err.message ? err.message : '그림 파일을 불러올 수 없습니다.'}`);
      }
    });

    updatePreview();
  }

  renderHeroPortrait(canvas, heroType) {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 82;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const pctx = canvas.getContext('2d');
    if (!pctx) return;

    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pctx.clearRect(0, 0, size, size);
    pctx.save();
    pctx.translate(size * 0.48, size * 0.57);
    pctx.scale(1.42, 1.42);
    const heroLv = this.levels[heroType] || 1;
    const tier = Math.min(3, Math.floor((heroLv - 1) / 25));
    this.drawHeroBody(pctx, { uid: 7, type: heroType, shieldBuffTimer: 0 }, tier, 1.2, 0, false);
    pctx.restore();
  }

  renderEnemyPortrait(canvas, enemyCfg, size = 68) {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const pctx = canvas.getContext('2d');
    if (!pctx) return;

    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pctx.clearRect(0, 0, size, size);
    pctx.save();
    pctx.translate(size * 0.52, size * 0.6);
    const sizeRatio = size / 68;
    const radiusScale = clamp((enemyCfg.radius || 20) / (enemyCfg.isBoss ? 34 : 20), 0.78, 1.32);
    const baseScale = enemyCfg.isBoss ? 1.02 : 1.18;
    pctx.scale(baseScale * sizeRatio * radiusScale, baseScale * sizeRatio * radiusScale);
    this.drawEnemyBody(
      pctx,
      {
        uid: 3,
        type: enemyCfg.id,
        visualType: enemyCfg.visualType || enemyCfg.id,
        accessory: enemyCfg.accessory || 'none',
        color: enemyCfg.color,
        customColor: Boolean(enemyCfg.customColor),
        isBoss: Boolean(enemyCfg.isBoss),
        overrideImageEl: enemyCfg.overrideImageEl || null,
        useNoCustomImage: Boolean(enemyCfg.useNoCustomImage)
      },
      1.2,
      0,
      0
    );
    pctx.restore();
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
    const hpScale = 1 + w * 0.28 + Math.pow(w, 1.65) * 0.036;
    const atkScale = 1 + w * 0.17 + Math.pow(w, 1.45) * 0.022;
    const goldScale = 1 + w * 0.32 + Math.pow(w, 1.52) * 0.072;
    const speedScale = 1 + Math.min(0.38, w * 0.0045);
    const defBonus = Math.floor(w * 2.4);
    const maxHp = Math.round(cfg.maxHp * hpScale);

    if (cfg.isBoss && forcedType === null) {
      this.showToast(`⚠️ 보스 출현: ${cfg.emoji} ${cfg.name}!`);
      this.sound.playWaveStart(true);
    }

    this.enemies.push({
      uid: this.nextEntityId++,
      type: enemyType,
      visualType: cfg.visualType || enemyType,
      accessory: cfg.accessory || 'none',
      isBoss: Boolean(cfg.isBoss),
      name: cfg.name,
      emoji: cfg.emoji,
      color: cfg.color,
      customColor: Boolean(cfg.customColor),
      radius: cfg.radius,
      lane,
      x: forcedX !== null ? forcedX : CONFIG.CANVAS.spawnX,
      y: laneCenterY + jitterY,
      maxHp,
      hp: maxHp,
      atk: Math.round(cfg.atk * atkScale),
      def: cfg.def + defBonus,
      speed: cfg.speed * speedScale,
      range: cfg.range,
      attackInterval: cfg.attackInterval,
      attackCooldown: 0.25,
      attackAnim: 0,
      blockWeight: cfg.blockWeight,
      rangedResist: cfg.rangedResist || 0,
      baseDamage: cfg.baseDamage,
      goldReward: Math.round(cfg.goldReward * goldScale),
      costReward: cfg.costReward,
      blockedById: null,
      stunTimer: 0,
      slowTimer: 0,
      slowRatio: 0,
      skillType: cfg.skillType || null,
      skillInterval: cfg.skillInterval || 0,
      skillTimer: cfg.skillInterval ? cfg.skillInterval * 0.65 : 0,
      skillCfg: cfg,
      hpScale,
      atkScale,
      goldScale,
      speedScale,
      defBonus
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
      range: Math.round(cfg.range + (heroType === 'archer' ? lv * 1.2 : heroType === 'cleric' ? lv * 1.4 : 0)),
      attackInterval: cfg.attackInterval,
      blockCount: cfg.blockCount + bonusBlock,
      cleaveTargets: cfg.cleaveTargets + bonusCleave,
      armorPierce: cfg.armorPierce || 0,
      healTargets,
      critChance: Math.min(0.45, cfg.critChance + (heroType === 'archer' ? lv * 0.002 : 0))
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
      const potionHpBonus = this.potionBuffs && this.potionBuffs.hpBoostTimer > 0 ? 0.35 : 0;
      const hpMult = 1 + this.synergyMods.globalHpMult + (isMelee ? this.synergyMods.meleeHpMult : 0) + potionHpBonus;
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
      hero.armorPierce = base.armorPierce || 0;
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
            this.damageEnemy(e, rawDmg, true, { armorPierce: 0.4, isRanged: false });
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
          this.damageEnemy(t, dmg, true, { isRanged: true });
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
      const manaPotionMult = this.potionBuffs && this.potionBuffs.manaSurgeTimer > 0 ? 2 : 1;
      const regenRate =
        (CONFIG.ECONOMY.costRegenPerSec + baseRegenBonus) * (1 + this.synergyMods.costRegenMult) * manaPotionMult;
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
    if (this.potionBuffs) {
      const hadHpBoost = this.potionBuffs.hpBoostTimer > 0;
      for (const bKey of ['hpBoostTimer', 'invincibleTimer', 'frenzyTimer', 'manaSurgeTimer', 'goldRushTimer']) {
        if (this.potionBuffs[bKey] > 0) {
          this.potionBuffs[bKey] = Math.max(0, this.potionBuffs[bKey] - dt);
        }
      }
      if (hadHpBoost && this.potionBuffs.hpBoostTimer <= 0) {
        this.refreshAllHeroStats(false);
      }
    }

    // 3. 전투 페이즈 스폰 처리 (2단계부터 다중 라인 동시 돌격 분대 투입)
    if (this.phase === 'combat') {
      if (this.spawnQueue.length > 0) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          const waveCfg = CONFIG.WAVES[this.waveIndex];
          const maxSquad = waveCfg && waveCfg.squadSize ? waveCfg.squadSize : 1;
          const burstCount =
            maxSquad > 1 && this.spawnQueue.length >= 2 && this.spawnQueue.length % 2 === 0
              ? Math.min(maxSquad, this.spawnQueue.length)
              : 1;
          const startLane = Math.floor(Math.random() * CONFIG.CANVAS.lanes);
          for (let b = 0; b < burstCount; b++) {
            const nextType = this.spawnQueue[0];
            const forcedLane = CONFIG.ENEMIES[nextType] && CONFIG.ENEMIES[nextType].isBoss
              ? 1
              : burstCount > 1
                ? (startLane + b) % CONFIG.CANVAS.lanes
                : null;
            this.spawnNextEnemy(null, forcedLane);
          }
          this.spawnTimer = this.currentSpawnInterval * (burstCount > 1 ? 1.35 : 1);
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
    const frenzyActive = Boolean(this.potionBuffs && this.potionBuffs.frenzyTimer > 0);
    const speedMultiplier =
      1 +
      this.synergyMods.globalAtkSpeedMult +
      (this.globalBuffs.clericHasteTimer > 0 ? CONFIG.SKILLS[3].atkSpeedBonus : 0) +
      (frenzyActive ? 0.45 : 0);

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

      const effectiveCritChance = Math.min(0.95, hero.critChance + (frenzyActive ? 0.25 : 0));
      const isCrit = Math.random() < effectiveCritChance;
      const atkBoostMult = frenzyActive ? 1.55 : 1;
      const dmg = Math.round(hero.atk * atkBoostMult * (isCrit ? hero.critMultiplier : 1));
      hero.attackAnim = 0.24;

      if (hero.type === 'knight' || hero.type === 'warrior') {
        const hitTargets = candidates.slice(0, hero.cleaveTargets);
        this.sound.playMelee(isCrit);
        for (const target of hitTargets) {
          this.damageEnemy(target, dmg, isCrit, { armorPierce: hero.armorPierce || 0, isRanged: false });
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
          isRanged: hero.type === 'archer',
          armorPierce: hero.armorPierce || 0,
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

      // 공격 가능 영웅 판별 (저지 중이거나 원거리 적의 사거리 내 전열/인접 라인 영웅)
      let attackTarget = blocker;
      if (!attackTarget && enemy.range > 60) {
        const sameLaneHeroes = this.heroes
          .filter(
            (h) =>
              h.hp > 0 &&
              h.lane === enemy.lane &&
              enemy.x > h.x &&
              enemy.x - h.x <= enemy.range
          )
          .sort((a, b) => b.x - a.x);
        if (sameLaneHeroes.length > 0) {
          attackTarget = sameLaneHeroes[0];
        } else {
          const nearHeroes = this.heroes
            .filter((h) => h.hp > 0 && enemy.x > h.x && getDistance(enemy.x, enemy.y, h.x, h.y) <= enemy.range)
            .sort((a, b) => b.x - a.x);
          if (nearHeroes.length > 0) {
            attackTarget = nearHeroes[0];
          }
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
      }

      // 저지되지 않은 적은 계속 전진 (원거리 적은 사격 직후 짧은 모션 후 천천히 전진해 교착 방지)
      if (!blocker && (!attackTarget || (enemy.range > 60 && enemy.attackAnim <= 0))) {
        const advanceFactor = attackTarget ? 0.55 : 1;
        const moveSpeed = enemy.speed * advanceFactor * (enemy.slowTimer > 0 ? 1 - enemy.slowRatio : 1);
        enemy.x -= moveSpeed * dt;

        // 성문 도달 시 기지 피해 (황금 무적 영약 발동 중에는 피해 완전 무효화)
        if (enemy.x <= CONFIG.CANVAS.baseLineX) {
          const isInvincible = Boolean(this.potionBuffs && this.potionBuffs.invincibleTimer > 0);
          enemy.hp = 0;
          enemy.breached = true;
          if (isInvincible) {
            this.addFloatingText(CONFIG.CANVAS.baseLineX + 12, enemy.y - 18, '🛡️ 성문 무적!', '#fde047');
            this.effects.push({
              type: 'ring',
              x: CONFIG.CANVAS.baseLineX,
              y: enemy.y,
              radius: 10,
              maxRadius: 48,
              color: '#facc15',
              alpha: 0.9,
              duration: 0.35,
              elapsed: 0
            });
          } else {
            this.baseHp = Math.max(0, this.baseHp - enemy.baseDamage);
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

  damageEnemy(enemy, rawDamage, isCrit = false, options = {}) {
    if (enemy.hp <= 0) return;
    const pierce = options.armorPierce || 0;
    const effectiveDef = Math.round(enemy.def * (1 - pierce));
    let finalDmg = Math.max(1, rawDamage - effectiveDef);

    const resisted = Boolean(options.isRanged && enemy.rangedResist > 0);
    if (resisted) {
      finalDmg = Math.max(1, Math.round(finalDmg * (1 - enemy.rangedResist)));
    }

    enemy.hp -= finalDmg;

    this.addFloatingText(
      enemy.x + (Math.random() - 0.5) * 14,
      enemy.y - enemy.radius - 6,
      isCrit ? `💥${finalDmg}!` : resisted ? `🛡️-${finalDmg}` : `-${finalDmg}`,
      isCrit ? '#fbbf24' : resisted ? '#94a3b8' : '#f8fafc'
    );

    if (enemy.hp <= 0 && !enemy.rewarded) {
      enemy.rewarded = true;
      const goldMult = this.potionBuffs && this.potionBuffs.goldRushTimer > 0 ? 2 : 1;
      const earned = Math.round(enemy.goldReward * goldMult);
      this.gold += earned;
      this.totalGoldEarned += earned;
      this.cost = Math.min(this.maxCost, this.cost + enemy.costReward);
      this.totalKills += 1;
      this.addFloatingText(
        enemy.x,
        enemy.y - 26,
        goldMult > 1 ? `+${earned}G (x2)` : `+${earned}G`,
        '#fde047'
      );
    }
  }

  damageHero(hero, rawDamage) {
    if (hero.hp <= 0) return;
    if (this.potionBuffs && this.potionBuffs.invincibleTimer > 0) {
      this.addFloatingText(hero.x, hero.y - 24, '🛡️ 무적!', '#fde047');
      return;
    }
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
            this.damageEnemy(target, p.value, p.isCrit, {
              isRanged: Boolean(p.isRanged),
              armorPierce: p.armorPierce || 0
            });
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
    if (this.dom.shopModal) this.dom.shopModal.classList.add('hidden');
    this.shopOpen = false;
    this.syncBookmarkButtons();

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

    // 4. 전장 물약 퀵바 6종
    if (this.dom.potionQuickBar) {
      this.dom.potionQuickBar.innerHTML = '';
      for (const item of SHOP_ITEMS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'potion-quick-btn';
        btn.dataset.potionId = item.id;
        btn.title = `[${item.key}] ${item.name} - ${item.desc}`;
        btn.innerHTML = `
          <span class="potion-quick-key">${item.key}</span>
          <span>${item.icon}</span>
          <span class="potion-quick-count">0</span>
        `;
        btn.addEventListener('click', () => this.usePotion(item.id));
        this.dom.potionQuickBar.appendChild(btn);
      }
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

    // 물약 퀵바 수량 및 활성 버프 표시
    if (this.dom.potionQuickBar) {
      for (const btn of this.dom.potionQuickBar.children) {
        const pid = btn.dataset.potionId;
        const item = SHOP_ITEMS.find((it) => it.id === pid);
        const count = (this.potions && this.potions[pid]) || 0;
        const countEl = btn.querySelector('.potion-quick-count');
        if (countEl) countEl.textContent = String(count);
        btn.disabled = count <= 0 || this.phase === 'ended';
        btn.classList.toggle('has-stock', count > 0);
        const activeTimer = item && item.buffKey && this.potionBuffs ? this.potionBuffs[item.buffKey] : 0;
        btn.classList.toggle('is-active-buff', activeTimer > 0);
      }
    }

    // 상단 활성 물약 버프 배너 갱신
    if (this.dom.activeBuffBanner && this.potionBuffs) {
      const activePills = [];
      if (this.potionBuffs.invincibleTimer > 0) {
        activePills.push(`<span class="buff-pill buff-invincible">🛡️ 무적 ${this.potionBuffs.invincibleTimer.toFixed(1)}s</span>`);
      }
      if (this.potionBuffs.hpBoostTimer > 0) {
        activePills.push(`<span class="buff-pill buff-hp">❤️ 체력+35% ${this.potionBuffs.hpBoostTimer.toFixed(1)}s</span>`);
      }
      if (this.potionBuffs.frenzyTimer > 0) {
        activePills.push(`<span class="buff-pill buff-frenzy">🔥 광폭화 ${this.potionBuffs.frenzyTimer.toFixed(1)}s</span>`);
      }
      if (this.potionBuffs.manaSurgeTimer > 0) {
        activePills.push(`<span class="buff-pill buff-mana">💧 마나2배 ${this.potionBuffs.manaSurgeTimer.toFixed(1)}s</span>`);
      }
      if (this.potionBuffs.goldRushTimer > 0) {
        activePills.push(`<span class="buff-pill buff-gold">💰 골드2배 ${this.potionBuffs.goldRushTimer.toFixed(1)}s</span>`);
      }
      if (activePills.length > 0) {
        this.dom.activeBuffBanner.innerHTML = activePills.join('');
        this.dom.activeBuffBanner.classList.remove('hidden');
      } else {
        this.dom.activeBuffBanner.innerHTML = '';
        this.dom.activeBuffBanner.classList.add('hidden');
      }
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

  drawGlossyEye(ctx, x, y, rx, ry, irisColor, blinking = false, fierce = false) {
    if (blinking) {
      ctx.strokeStyle = '#1e1b2e';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x, y + 0.5, rx, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
      return;
    }

    // 흰자 + 어두운 홍채 베이스
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x, y, rx + 0.6, ry + 0.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#171326';
    ctx.beginPath();
    ctx.ellipse(x + 0.3, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // 하단 컬러 홍채 광채
    ctx.fillStyle = irisColor;
    ctx.beginPath();
    ctx.arc(x + 0.4, y + ry * 0.32, rx * 0.72, 0, Math.PI);
    ctx.fill();

    // 상단 화이트 반짝임(캐치라이트)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x - rx * 0.22, y - ry * 0.35, Math.max(0.75, rx * 0.38), 0, Math.PI * 2);
    ctx.fill();

    if (fierce) {
      ctx.strokeStyle = '#1e1b2e';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(x - rx - 1, y - ry - 1.2);
      ctx.lineTo(x + rx + 1, y - ry + 0.4);
      ctx.stroke();
    }
  }

  drawCuteHeroHead(ctx, opts) {
    const { irisColor, blinking, swinging, expression = 'happy' } = opts;
    // 입체 복숭아빛 피부 그라데이션
    const skinGrad = ctx.createRadialGradient(-2, -14, 1.5, 0, -11, 10.5);
    skinGrad.addColorStop(0, '#fff5ec');
    skinGrad.addColorStop(0.72, '#fed7ba');
    skinGrad.addColorStop(1, '#f3b289');

    ctx.fillStyle = skinGrad;
    ctx.strokeStyle = '#4a2511';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, -11, 9.2, 8.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 발그레한 볼터치
    ctx.fillStyle = 'rgba(251, 113, 133, 0.46)';
    ctx.beginPath();
    ctx.ellipse(-3.6, -8.5, 2.3, 1.3, 0, 0, Math.PI * 2);
    ctx.ellipse(5.8, -8.5, 2.1, 1.25, 0, 0, Math.PI * 2);
    ctx.fill();

    // 크고 반짝이는 눈 2개 (우측 3/4 시선)
    this.drawGlossyEye(ctx, -1.2, -11.2, 2.1, 2.6, irisColor, blinking, expression === 'fierce');
    this.drawGlossyEye(ctx, 4.6, -11.2, 1.9, 2.5, irisColor, blinking, expression === 'fierce');

    // 표정 입매
    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 1.15;
    if (swinging) {
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.ellipse(2.1, -7.2, 2.1, 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expression === 'gentle') {
      ctx.beginPath();
      ctx.arc(2.0, -7.8, 2.1, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(0.4, -7.4);
      ctx.quadraticCurveTo(2.3, -6.1, 4.0, -7.6);
      ctx.stroke();
    }
  }

  renderHero(ctx, hero, sx, sy, uScale, vw) {
    const hx = hero.x * sx;
    const hy = hero.y * sy;
    const hr = 23 * uScale;
    const nowSec = performance.now() * 0.001;
    const heroLv = this.levels[hero.type] || 1;
    const tier = Math.min(3, Math.floor((heroLv - 1) / 25)); // 0:기본, 1:실버(25+), 2:골드(50+), 3:신화(75~100)
    const swing = hero.attackAnim > 0 ? Math.sin((hero.attackAnim / 0.24) * Math.PI) : 0;
    const bob = Math.sin(nowSec * 3.8 + hero.uid * 1.3) * 1.5;
    const blinking = Math.sin(nowSec * 1.15 + hero.uid * 2.9) > 0.965 && swing === 0;

    // 1. 발밑 그림자 및 고레벨 마법진/버프 오라
    ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
    ctx.beginPath();
    ctx.ellipse(hx, hy + hr * 0.94, hr * 0.92, Math.max(4, 6.2 * uScale), 0, 0, Math.PI * 2);
    ctx.fill();

    if (tier >= 2) {
      ctx.save();
      ctx.strokeStyle = tier === 3 ? 'rgba(250, 204, 21, 0.78)' : 'rgba(56, 189, 248, 0.56)';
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

    if (this.potionBuffs && this.potionBuffs.invincibleTimer > 0) {
      ctx.save();
      ctx.strokeStyle = '#facc15';
      ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
      ctx.lineWidth = Math.max(2.2, 3.4 * uScale);
      ctx.beginPath();
      ctx.arc(hx, hy, hr + 9 * uScale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (this.potionBuffs && this.potionBuffs.frenzyTimer > 0) {
      ctx.save();
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = Math.max(1.8, 2.6 * uScale);
      ctx.beginPath();
      ctx.arc(hx, hy, hr + 6 * uScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (this.potionBuffs && this.potionBuffs.hpBoostTimer > 0) {
      ctx.save();
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = Math.max(1.6, 2.2 * uScale);
      ctx.beginPath();
      ctx.arc(hx, hy, hr + 5 * uScale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (this.globalBuffs.clericHasteTimer > 0) {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.72)';
      ctx.lineWidth = Math.max(1.5, 2 * uScale);
      ctx.beginPath();
      ctx.arc(hx, hy, hr + 3.5 * uScale, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. 리얼하고 귀여운 치비 RPG 영웅 렌더링
    ctx.save();
    ctx.translate(hx + swing * 4.5 * uScale, hy + bob * uScale);
    ctx.scale(uScale, uScale);
    this.drawHeroBody(ctx, hero, tier, nowSec, swing, blinking);
    ctx.restore();

    // 3. 체력 바 & 저지 현황 배지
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

  drawHeroBody(ctx, hero, tier, nowSec, swing, blinking) {
    // 신화 티어(Lv.75+) 깃털 빛의 날개
    if (tier >= 3) {
      const wingWave = Math.sin(nowSec * 5 + hero.uid) * 2.5;
      ctx.fillStyle = 'rgba(254, 240, 138, 0.82)';
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-4, -2);
      ctx.quadraticCurveTo(-24, -20 + wingWave, -22, 0);
      ctx.quadraticCurveTo(-18, 9, -5, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    const capeWave = Math.sin(nowSec * 5.2 + hero.uid) * 2.6;

    if (hero.type === 'knight') {
      // 입체 망토
      const capeGrad = ctx.createLinearGradient(-18, -4, -3, 18);
      capeGrad.addColorStop(0, tier >= 2 ? '#2563eb' : '#1d4ed8');
      capeGrad.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = capeGrad;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-5, -5);
      ctx.quadraticCurveTo(-21, 4 + capeWave, -17, 17);
      ctx.quadraticCurveTo(-10, 18, -4, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 둥근 강철 부츠
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#0f172a';
      ctx.beginPath();
      ctx.ellipse(-4.5, 16, 4.2, 3.2, 0, 0, Math.PI * 2);
      ctx.ellipse(4.0, 16, 4.2, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 광택 판금 갑옷
      const armorGrad = ctx.createLinearGradient(-10, -4, 10, 14);
      armorGrad.addColorStop(0, '#f8fafc');
      armorGrad.addColorStop(0.55, tier >= 1 ? '#cbd5e1' : '#94a3b8');
      armorGrad.addColorStop(1, '#475569');
      ctx.fillStyle = armorGrad;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-9, -3);
      ctx.quadraticCurveTo(0, -6, 9, -3);
      ctx.lineTo(8, 13);
      ctx.quadraticCurveTo(0, 15.5, -8, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 흉갑 황금 십자 장식 & 견갑
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 10);
      ctx.moveTo(-4, 4);
      ctx.lineTo(4, 4);
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(-8.5, -1, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 귀여운 얼굴 (오픈 바이저 투구)
      this.drawCuteHeroHead(ctx, {
        irisColor: '#38bdf8',
        blinking,
        swinging: swing > 0.35,
        expression: 'happy'
      });

      // 투구 깃털 장식
      ctx.fillStyle = tier >= 2 ? '#facc15' : '#3b82f6';
      ctx.strokeStyle = '#1e3a8a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-2, -20);
      ctx.quadraticCurveTo(-15, -27 + capeWave * 0.6, -15, -14);
      ctx.quadraticCurveTo(-8, -15, -2, -17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 광택 기사 투구 크라운 (얼굴이 보이도록 상단 덮개)
      const helmGrad = ctx.createLinearGradient(-9, -21, 9, -12);
      helmGrad.addColorStop(0, '#ffffff');
      helmGrad.addColorStop(0.6, '#cbd5e1');
      helmGrad.addColorStop(1, '#64748b');
      ctx.fillStyle = helmGrad;
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(0, -13, 9.5, Math.PI * 1.02, Math.PI * 1.98);
      ctx.quadraticCurveTo(0, -14.5, -9.5, -13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 투구 황금 테두리
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-8.5, -14);
      ctx.quadraticCurveTo(0, -16.5, 8.5, -14);
      ctx.stroke();

      // 오른손 강철 브로드소드
      ctx.save();
      ctx.translate(-3, 2);
      ctx.rotate(-0.45 + swing * 1.2);
      const bladeGrad = ctx.createLinearGradient(0, -4, 22, 2);
      bladeGrad.addColorStop(0, '#ffffff');
      bladeGrad.addColorStop(0.5, '#cbd5e1');
      bladeGrad.addColorStop(1, '#94a3b8');
      ctx.fillStyle = bladeGrad;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -2.2);
      ctx.lineTo(18, -3.6);
      ctx.lineTo(22.5, -0.5);
      ctx.lineTo(18, 2.4);
      ctx.lineTo(0, 1.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-1.5, -5.2, 3.2, 9.5);
      ctx.restore();

      // 왼손 입체 카이트 방패 + 보석
      const shieldGrad = ctx.createLinearGradient(6, -6, 17, 14);
      shieldGrad.addColorStop(0, hero.shieldBuffTimer > 0 ? '#7dd3fc' : '#60a5fa');
      shieldGrad.addColorStop(1, hero.shieldBuffTimer > 0 ? '#0284c7' : '#1d4ed8');
      ctx.fillStyle = shieldGrad;
      ctx.strokeStyle = tier >= 1 ? '#fde047' : '#f1f5f9';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(6.5, -5.5);
      ctx.lineTo(17.5, -5.5);
      ctx.lineTo(17.5, 5.5);
      ctx.quadraticCurveTo(12, 16, 6.5, 5.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(12, 2.5, 2.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (hero.type === 'warrior') {
      // 휘날리는 진홍 스카프 꼬리
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#7f1d1d';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.quadraticCurveTo(-22, -4 + capeWave, -20, 10);
      ctx.quadraticCurveTo(-13, 10, -6, 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 전투 부츠
      ctx.fillStyle = '#451a03';
      ctx.strokeStyle = '#1c1917';
      ctx.beginPath();
      ctx.ellipse(-4.5, 16, 4.3, 3.2, 0, 0, Math.PI * 2);
      ctx.ellipse(4.5, 16, 4.3, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 진홍·가죽 갑주 + 털 장식 견갑
      const bodyGrad = ctx.createLinearGradient(-10, -4, 10, 14);
      bodyGrad.addColorStop(0, '#b91c1c');
      bodyGrad.addColorStop(1, '#450a0a');
      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = '#1e1b2e';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-9.5, -3);
      ctx.lineTo(9.5, -3);
      ctx.lineTo(8.5, 13.5);
      ctx.quadraticCurveTo(0, 15.5, -8.5, 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 금색 버클 벨트
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-8.5, 7, 17, 3.2);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-2.5, 6.5, 5, 4.2);

      // 복슬복슬한 흰 털 견갑
      ctx.fillStyle = '#f5f5f4';
      ctx.strokeStyle = '#78716c';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(-8.5, -2.5, 4.5, 0, Math.PI * 2);
      ctx.arc(-5, -3.8, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 당차고 귀여운 얼굴
      this.drawCuteHeroHead(ctx, {
        irisColor: '#f59e0b',
        blinking,
        swinging: swing > 0.3,
        expression: 'fierce'
      });

      // 풍성한 뾰족 흑갈색 헤어 + 하이라이트 + 진홍 머리띠
      ctx.fillStyle = '#3b1f1a';
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-9.5, -12);
      ctx.lineTo(-11, -19);
      ctx.lineTo(-5.5, -23.5);
      ctx.lineTo(-1, -19);
      ctx.lineTo(3.5, -24);
      ctx.lineTo(7, -18.5);
      ctx.lineTo(10, -15.5);
      ctx.lineTo(8.5, -12);
      ctx.quadraticCurveTo(0, -15.5, -9.5, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-9.2, -16.2, 18.4, 3);

      // 입체 양손 대검 (화염 광채 엣지)
      ctx.save();
      ctx.translate(4.5, 2);
      ctx.rotate(-0.85 + swing * 1.7);
      const gsGrad = ctx.createLinearGradient(0, -5, 28, 5);
      gsGrad.addColorStop(0, '#ffffff');
      gsGrad.addColorStop(0.55, tier >= 2 ? '#fde047' : '#cbd5e1');
      gsGrad.addColorStop(1, '#ef4444');
      ctx.fillStyle = gsGrad;
      ctx.strokeStyle = '#991b1b';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, -3.8);
      ctx.lineTo(22.5, -5.2);
      ctx.lineTo(28, 0);
      ctx.lineTo(22.5, 5.2);
      ctx.lineTo(0, 3.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-2, -7.2, 3.8, 14.4);
      ctx.restore();
    } else if (hero.type === 'archer') {
      // 등 뒤 화살통 + 깃털 화살
      ctx.fillStyle = '#78350f';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1;
      ctx.fillRect(-13, -11, 5.5, 14);
      ctx.strokeRect(-13, -11, 5.5, 14);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-14, -15, 2.2, 4.5);
      ctx.fillRect(-10.5, -15.5, 2.2, 5);

      // 에메랄드 레인저 망토
      const cloakGrad = ctx.createLinearGradient(-18, -4, -2, 17);
      cloakGrad.addColorStop(0, '#22c55e');
      cloakGrad.addColorStop(1, '#14532d');
      ctx.fillStyle = cloakGrad;
      ctx.strokeStyle = '#052e16';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-5, -4);
      ctx.quadraticCurveTo(-19, 5 + capeWave, -15, 16);
      ctx.lineTo(-4, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 부츠 & 숲의 튜닉
      ctx.fillStyle = '#713f12';
      ctx.beginPath();
      ctx.ellipse(-4, 16, 3.8, 3, 0, 0, Math.PI * 2);
      ctx.ellipse(4, 16, 3.8, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      const tunicGrad = ctx.createLinearGradient(-8, -4, 8, 14);
      tunicGrad.addColorStop(0, '#4ade80');
      tunicGrad.addColorStop(1, '#15803d');
      ctx.fillStyle = tunicGrad;
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(-8, -3);
      ctx.lineTo(8, -3);
      ctx.lineTo(9.5, 13.5);
      ctx.quadraticCurveTo(0, 15.5, -9, 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-6, -2);
      ctx.lineTo(6.5, 12);
      ctx.stroke();

      // 귀여운 엘프 귀 (볼터치 팁)
      ctx.fillStyle = '#fed7ba';
      ctx.strokeStyle = '#7c2d12';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-8, -11.5);
      ctx.lineTo(-15.5, -14);
      ctx.lineTo(-8, -7.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 상큼한 엘프 얼굴
      this.drawCuteHeroHead(ctx, {
        irisColor: '#10b981',
        blinking,
        swinging: swing > 0.35,
        expression: 'happy'
      });

      // 부드러운 금발 앞머리 + 레인저 모자 & 황금 깃털
      ctx.fillStyle = '#fde047';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-9, -12);
      ctx.quadraticCurveTo(-5, -18, 0, -15.5);
      ctx.quadraticCurveTo(5, -18, 9, -12);
      ctx.lineTo(8, -15);
      ctx.lineTo(-8, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#15803d';
      ctx.strokeStyle = '#052e16';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-10.5, -14.5);
      ctx.quadraticCurveTo(-1, -25.5, 10.5, -14.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-2, -20.5);
      ctx.quadraticCurveTo(-11, -26.5 + capeWave * 0.4, -14, -21);
      ctx.stroke();

      // 정밀 리커브 장궁
      ctx.save();
      ctx.translate(9.5 - swing * 2.5, 1);
      ctx.strokeStyle = tier >= 2 ? '#fde047' : '#d97706';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(-3, 0, 13.5, -1.15, 1.15);
      ctx.stroke();

      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(2.2, -12);
      ctx.lineTo(-2 - swing * 3.5, 0);
      ctx.lineTo(2.2, 12);
      ctx.stroke();

      if (swing < 0.6) {
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.moveTo(-1, 0);
        ctx.lineTo(14.5, 0);
        ctx.stroke();
      }
      ctx.restore();
    } else if (hero.type === 'cleric') {
      // 머리 위 빛나는 신성 헤일로
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, -23.5, 8.2, 2.7, 0, 0, Math.PI * 2);
      ctx.stroke();

      // 레이어드 순백·금빛 사제 드레스
      const robeGrad = ctx.createLinearGradient(-10, -4, 10, 18);
      robeGrad.addColorStop(0, '#ffffff');
      robeGrad.addColorStop(0.7, '#f1f5f9');
      robeGrad.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = robeGrad;
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-7.5, -3);
      ctx.lineTo(7.5, -3);
      ctx.lineTo(11.5, 17);
      ctx.quadraticCurveTo(0, 19.5, -11.5, 17);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 하늘빛 리본 & 금빛 영대
      ctx.fillStyle = '#eab308';
      ctx.fillRect(-4.2, -2, 2.6, 18);
      ctx.fillRect(1.6, -2, 2.6, 18);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, 1.5, 2.6, 0, Math.PI * 2);
      ctx.fill();

      // 뒷머리 (부드러운 라벤더-실버 단발)
      ctx.fillStyle = '#c4b5fd';
      ctx.strokeStyle = '#6d28d9';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(-1, -11, 10.6, 9.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 포근하고 사랑스러운 얼굴
      this.drawCuteHeroHead(ctx, {
        irisColor: '#60a5fa',
        blinking,
        swinging: swing > 0.35,
        expression: 'gentle'
      });

      // 앞머리 & 사파이어 보석 서클릿
      ctx.fillStyle = '#ddd6fe';
      ctx.strokeStyle = '#6d28d9';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, -13.5, 9.5, Math.PI * 1.05, Math.PI * 1.95);
      ctx.quadraticCurveTo(0, -13, -9.2, -13.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fde047';
      ctx.fillRect(-7, -17.5, 14, 2.4);
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(1, -16.5, 2.3, 0, Math.PI * 2);
      ctx.fill();

      // 날개 달린 태양 크리스탈 지팡이
      ctx.save();
      ctx.translate(11, 2 - swing * 4);
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(0, 15.5);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.quadraticCurveTo(-9, -22, -6.5, -11.5);
      ctx.moveTo(0, -15);
      ctx.quadraticCurveTo(9, -22, 6.5, -11.5);
      ctx.fill();
      ctx.stroke();

      const orbGrad = ctx.createRadialGradient(-1, -17, 1, 0, -16, 5.5 + swing * 2.5);
      orbGrad.addColorStop(0, '#ffffff');
      orbGrad.addColorStop(0.5, '#fde047');
      orbGrad.addColorStop(1, '#f59e0b');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(0, -16, 4.6 + swing * 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  renderEnemy(ctx, enemy, sx, sy, uScale) {
    const ex = enemy.x * sx;
    const ey = enemy.y * sy;
    const er = enemy.radius * uScale;
    const nowSec = performance.now() * 0.001;
    const stride = enemy.blockedById ? 0 : Math.sin(nowSec * 8.5 + enemy.uid) * 2.4;
    const swing = enemy.attackAnim > 0 ? Math.sin((enemy.attackAnim / 0.24) * Math.PI) : 0;

    // 1. 발밑 그림자 & 보스 회전 마법진 오라
    ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
    ctx.beginPath();
    ctx.ellipse(ex, ey + er * 0.96, er * 0.98, Math.max(3.5, 6.5 * uScale), 0, 0, Math.PI * 2);
    ctx.fill();

    if (enemy.isBoss) {
      ctx.save();
      ctx.strokeStyle = enemy.color;
      ctx.globalAlpha = 0.58 + Math.sin(nowSec * 4) * 0.22;
      ctx.lineWidth = Math.max(2, 2.8 * uScale);
      ctx.beginPath();
      ctx.ellipse(ex, ey + er * 0.9, er * 1.28, Math.max(6, 10 * uScale), 0, 0, Math.PI * 2);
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

    // 2. 리얼하고 개성·귀여움이 살아있는 몬스터·보스 일러스트 (좌측 성문 방향 주시)
    const unitRatio = enemy.radius / 20;
    ctx.save();
    ctx.translate(ex - swing * 4.5 * uScale, ey - Math.abs(stride) * 0.65 * uScale);
    ctx.scale(uScale * unitRatio, uScale * unitRatio);
    this.drawEnemyBody(ctx, enemy, nowSec, stride, swing);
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

  drawEnemyBody(ctx, enemy, nowSec, stride, swing) {
    const model = enemy.visualType || enemy.type;
    const acc = enemy.accessory || 'none';
    const useCustom = Boolean(enemy.customColor && isValidHexColor(enemy.color));
    const cLight = useCustom ? shadeHex(enemy.color, 38) : null;
    const cBase = useCustom ? enemy.color : null;
    const cDark = useCustom ? shadeHex(enemy.color, -46) : null;

    const customImg = enemy.useNoCustomImage ? null : this.getCustomEnemyImage(enemy);

    // 배경 오라 (화염 / 서리)
    if (acc === 'fireAura' || acc === 'iceAura') {
      const isFire = acc === 'fireAura';
      const pulse = 1 + Math.sin(nowSec * 7 + (enemy.uid || 1)) * 0.08;
      ctx.save();
      const auraGrad = ctx.createRadialGradient(0, -2, 3, 0, -2, 23 * pulse);
      auraGrad.addColorStop(0, isFire ? 'rgba(251, 146, 60, 0.55)' : 'rgba(125, 211, 252, 0.52)');
      auraGrad.addColorStop(0.65, isFire ? 'rgba(239, 68, 68, 0.25)' : 'rgba(56, 189, 248, 0.24)');
      auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(0, -2, 23 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = isFire ? '#fb923c' : '#7dd3fc';
      ctx.lineWidth = 1.3;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(0, -2, 18.5 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (customImg) {
      // 사용자가 수정·적용한 커스텀 투명 PNG 그림 렌더링 (내보내기 256×256 규격과 1:1 정밀 매핑)
      ctx.save();
      const tilt = -swing * 0.16 + Math.sin(stride) * 0.035;
      if (tilt !== 0) {
        ctx.rotate(tilt);
      }
      ctx.drawImage(customImg, -29, -32.6, 58, 58);
      ctx.restore();
    } else if (model === 'bat') {
      const flap = Math.sin(nowSec * 19 + enemy.uid) * 10.5;
      const wingGrad = ctx.createLinearGradient(-22, -12, 22, 8);
      wingGrad.addColorStop(0, useCustom ? cBase : '#4338ca');
      wingGrad.addColorStop(1, useCustom ? cDark : '#1e1b4b');
      ctx.fillStyle = wingGrad;
      ctx.strokeStyle = useCustom ? cLight : '#38bdf8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(-18, -18 + flap, -23, 4 + flap * 0.5);
      ctx.quadraticCurveTo(-12, 5, 0, 3);
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(18, -18 + flap, 23, 4 + flap * 0.5);
      ctx.quadraticCurveTo(12, 5, 0, 3);
      ctx.fill();
      ctx.stroke();

      // 통통하고 귀여운 박쥐 몸통 + 쫑긋 귀
      const batBody = ctx.createRadialGradient(-2, -3, 1, 0, 0, 9.5);
      batBody.addColorStop(0, useCustom ? cLight : '#4f46e5');
      batBody.addColorStop(1, useCustom ? cDark : '#1e1b4b');
      ctx.fillStyle = batBody;
      ctx.strokeStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-6, -6);
      ctx.lineTo(-9, -14);
      ctx.lineTo(-2, -8);
      ctx.moveTo(6, -6);
      ctx.lineTo(9, -14);
      ctx.lineTo(2, -8);
      ctx.fill();

      this.drawGlossyEye(ctx, -4.2, -1, 1.8, 2.2, '#f43f5e', false, true);
      this.drawGlossyEye(ctx, 1.2, -1, 1.8, 2.2, '#f43f5e', false, true);
      // 귀여운 송곳니
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-3.4, 3.2, 1.5, 2.4);
      ctx.fillRect(0.2, 3.2, 1.5, 2.4);
    } else if (model === 'goblin') {
      ctx.fillStyle = useCustom ? cDark : '#3f6212';
      ctx.beginPath();
      ctx.ellipse(-3.5 + stride * 0.4, 15, 3.4, 2.6, 0, 0, Math.PI * 2);
      ctx.ellipse(3.5 - stride * 0.4, 15, 3.4, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = useCustom ? cDark : '#92400e';
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-7.5, -2);
      ctx.lineTo(7.5, -2);
      ctx.lineTo(6.8, 12.5);
      ctx.quadraticCurveTo(0, 14.5, -6.8, 12.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const gobSkin = ctx.createRadialGradient(-2, -12, 1, 0, -9.5, 9.5);
      gobSkin.addColorStop(0, useCustom ? cLight : '#86efac');
      gobSkin.addColorStop(0.7, useCustom ? cBase : '#22c55e');
      gobSkin.addColorStop(1, useCustom ? cDark : '#15803d');
      ctx.fillStyle = gobSkin;
      ctx.strokeStyle = useCustom ? cDark : '#14532d';
      ctx.beginPath();
      ctx.ellipse(0, -9.5, 8.6, 7.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 장난꾸러기 롱 이어
      ctx.beginPath();
      ctx.moveTo(6.5, -10.5);
      ctx.lineTo(17, -14.5);
      ctx.lineTo(7.5, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      this.drawGlossyEye(ctx, -4.5, -10, 1.9, 2.2, '#facc15', false, true);
      this.drawGlossyEye(ctx, 1.0, -10, 1.8, 2.1, '#facc15', false, true);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-3.6, -5.6, 1.8, 2.2);

      // 단검
      ctx.save();
      ctx.translate(-8.5, 2);
      ctx.rotate(0.3 - swing * 1.15);
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(0, -2.4);
      ctx.lineTo(-13, 0);
      ctx.lineTo(0, 2.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (model === 'orc' || model === 'berserker') {
      const isZerk = model === 'berserker';
      ctx.fillStyle = '#292524';
      ctx.beginPath();
      ctx.ellipse(-4.5 + stride * 0.4, 15.5, 4.2, 3, 0, 0, Math.PI * 2);
      ctx.ellipse(4.5 - stride * 0.4, 15.5, 4.2, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      const torsoGrad = ctx.createLinearGradient(-10, -4, 10, 14);
      torsoGrad.addColorStop(0, useCustom ? cBase : isZerk ? '#be123c' : '#c2410c');
      torsoGrad.addColorStop(1, useCustom ? cDark : isZerk ? '#4c0519' : '#431407');
      ctx.fillStyle = torsoGrad;
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-10, -4);
      ctx.lineTo(10, -4);
      ctx.lineTo(8.8, 13);
      ctx.quadraticCurveTo(0, 15.5, -9, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      const headGrad = ctx.createRadialGradient(-2, -13, 1.5, 0, -10.5, 10);
      headGrad.addColorStop(0, useCustom ? cLight : isZerk ? '#fda4af' : '#a3e635');
      headGrad.addColorStop(1, useCustom ? cBase : isZerk ? '#e11d48' : '#4d7c0f');
      ctx.fillStyle = headGrad;
      ctx.strokeStyle = '#1c1917';
      ctx.beginPath();
      ctx.ellipse(0, -10.5, 9.2, 8.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 귀여운-야성 어금니 2개
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-6, -5.5);
      ctx.lineTo(-7.5, -9.8);
      ctx.lineTo(-4, -6.5);
      ctx.moveTo(0.5, -5.5);
      ctx.lineTo(1.8, -9.5);
      ctx.lineTo(-1.2, -6.5);
      ctx.fill();

      if (isZerk) {
        ctx.fillStyle = '#fef3c7';
        ctx.strokeStyle = '#78350f';
        ctx.beginPath();
        ctx.moveTo(-5, -16.5);
        ctx.quadraticCurveTo(-13, -22, -9, -25.5);
        ctx.lineTo(-2, -17.5);
        ctx.moveTo(5, -16.5);
        ctx.quadraticCurveTo(13, -22, 9, -25.5);
        ctx.lineTo(2, -17.5);
        ctx.fill();
        ctx.stroke();
      }

      this.drawGlossyEye(ctx, -4.5, -11.5, 1.9, 2.2, '#fde047', false, true);
      this.drawGlossyEye(ctx, 1.5, -11.5, 1.8, 2.1, '#fde047', false, true);

      // 양날 전투 도끼
      ctx.save();
      ctx.translate(-9.5, 1);
      ctx.rotate(0.5 - swing * 1.35);
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(0, 10);
      ctx.stroke();
      ctx.fillStyle = useCustom ? cLight : isZerk ? '#fb7185' : '#e2e8f0';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.quadraticCurveTo(-12, -13, -11, -1);
      ctx.lineTo(0, -3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (model === 'skeleton') {
      ctx.fillStyle = useCustom ? cDark : '#334155';
      ctx.strokeStyle = useCustom ? cLight : '#0f172a';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-6.5, -4);
      ctx.lineTo(7.5, -4);
      ctx.lineTo(9.5, 15);
      ctx.lineTo(-7.5, 15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = useCustom ? cLight : '#f8fafc';
      ctx.lineWidth = 1.8;
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        ctx.moveTo(-4, 0.5 + r * 3.4);
        ctx.lineTo(4, 0.5 + r * 3.4);
        ctx.stroke();
      }

      const skullGrad = ctx.createRadialGradient(-2, -13, 1.5, 0, -10.5, 9);
      skullGrad.addColorStop(0, useCustom ? cLight : '#ffffff');
      skullGrad.addColorStop(1, useCustom ? cBase : '#cbd5e1');
      ctx.fillStyle = skullGrad;
      ctx.strokeStyle = '#334155';
      ctx.beginPath();
      ctx.ellipse(0, -10.5, 8.4, 7.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      this.drawGlossyEye(ctx, -4.0, -10.5, 2.0, 2.3, useCustom ? cDark : '#a855f7', false, false);
      this.drawGlossyEye(ctx, 1.4, -10.5, 1.8, 2.2, useCustom ? cDark : '#a855f7', false, false);

      ctx.strokeStyle = useCustom ? cLight : '#e2e8f0';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(-6, 1, 10.5, Math.PI * 0.65, Math.PI * 1.35);
      ctx.stroke();
    } else if (model === 'darkmage') {
      const cloakGrad = ctx.createLinearGradient(-8, -4, 10, 17);
      cloakGrad.addColorStop(0, useCustom ? cBase : '#581c87');
      cloakGrad.addColorStop(1, useCustom ? cDark : '#1e1b4b');
      ctx.fillStyle = cloakGrad;
      ctx.strokeStyle = useCustom ? cLight : '#c084fc';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-6.5, -4);
      ctx.lineTo(6.5, -4);
      ctx.lineTo(10.5, 16.5);
      ctx.quadraticCurveTo(0, 18.5, -9.5, 16.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -10, 7.6, 0, Math.PI * 2);
      ctx.fill();

      // 스타일리시한 큰 마법사 모자
      ctx.fillStyle = useCustom ? cBase : '#6b21a8';
      ctx.strokeStyle = useCustom ? cLight : '#d8b4fe';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-12.5, -13);
      ctx.lineTo(12.5, -13);
      ctx.lineTo(3, -27);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      this.drawGlossyEye(ctx, -3.8, -10, 1.8, 2.1, useCustom ? cLight : '#e879f9', false, false);
      this.drawGlossyEye(ctx, 1.2, -10, 1.7, 2.0, useCustom ? cLight : '#e879f9', false, false);

      const orbPulse = Math.sin(nowSec * 6 + enemy.uid) * 1.8;
      const orbGrad = ctx.createRadialGradient(-14, -4 + orbPulse, 1, -13, -3 + orbPulse, 5);
      orbGrad.addColorStop(0, '#ffffff');
      orbGrad.addColorStop(0.5, useCustom ? cLight : '#e879f9');
      orbGrad.addColorStop(1, useCustom ? cDark : '#7e22ce');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(-13, -3 + orbPulse, 4.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (model === 'golem' || model === 'ironknight') {
      const isKnight = model === 'ironknight';
      const bodyGrad = ctx.createLinearGradient(-12, -8, 12, 14);
      bodyGrad.addColorStop(0, useCustom ? cBase : isKnight ? '#64748b' : '#5b21b6');
      bodyGrad.addColorStop(1, useCustom ? cDark : isKnight ? '#1e293b' : '#1e1b4b');
      ctx.fillStyle = bodyGrad;
      ctx.strokeStyle = useCustom ? cLight : isKnight ? '#cbd5e1' : '#c084fc';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-11.5, -7);
      ctx.lineTo(11.5, -7);
      ctx.lineTo(13, 13.5);
      ctx.lineTo(-12.5, 13.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = useCustom ? cBase : isKnight ? '#475569' : '#4c1d95';
      ctx.beginPath();
      ctx.arc(0, -12, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      this.drawGlossyEye(ctx, -4.2, -12.2, 1.8, 2.0, isKnight ? '#ef4444' : '#e879f9', false, true);
      this.drawGlossyEye(ctx, 1.2, -12.2, 1.7, 1.9, isKnight ? '#ef4444' : '#e879f9', false, true);

      ctx.fillStyle = useCustom ? cLight : isKnight ? '#f43f5e' : '#e879f9';
      ctx.beginPath();
      ctx.arc(0, 2.5, 3.8, 0, Math.PI * 2);
      ctx.fill();

      if (isKnight) {
        const shGrad = ctx.createLinearGradient(-16, -6, -9, 13);
        shGrad.addColorStop(0, useCustom ? cLight : '#94a3b8');
        shGrad.addColorStop(1, useCustom ? cDark : '#1e293b');
        ctx.fillStyle = shGrad;
        ctx.strokeStyle = '#f1f5f9';
        ctx.fillRect(-16, -6, 6.8, 17);
        ctx.strokeRect(-16, -6, 6.8, 17);
      }
    } else {
      // 5대 보스 고유 정밀·카리스마·귀여운 치비 군주 일러스트
      const wingFlap = Math.sin(nowSec * 5.2) * 4.5;
      if (model === 'boss_balrog' || model === 'boss_dragon' || model === 'boss_ifrit') {
        const wGrad = ctx.createLinearGradient(2, -16, 24, 10);
        wGrad.addColorStop(0, useCustom ? cBase : model === 'boss_dragon' ? '#22d3ee' : '#ef4444');
        wGrad.addColorStop(1, useCustom ? cDark : model === 'boss_dragon' ? '#164e63' : '#450a0a');
        ctx.fillStyle = wGrad;
        ctx.strokeStyle = enemy.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(2, -4);
        ctx.quadraticCurveTo(25, -24 + wingFlap, 23, 6);
        ctx.quadraticCurveTo(13, 9, 4, 6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      const bBody = ctx.createLinearGradient(-12, -6, 12, 15);
      bBody.addColorStop(0, useCustom ? cBase : '#3f3f46');
      bBody.addColorStop(1, useCustom ? cDark : '#18181b');
      ctx.fillStyle = bBody;
      ctx.strokeStyle = enemy.color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-11.5, -5);
      ctx.lineTo(11.5, -5);
      ctx.lineTo(13.5, 14.5);
      ctx.quadraticCurveTo(0, 17, -13.5, 14.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = enemy.color;
      ctx.beginPath();
      ctx.arc(0, 3.5, 4.6, 0, Math.PI * 2);
      ctx.fill();

      const bHeadColor = useCustom
        ? cLight
        : model === 'boss_troll'
          ? '#10b981'
          : model === 'boss_lich'
            ? '#f1f5f9'
            : model === 'boss_dragon'
              ? '#0891b2'
              : '#27272a';
      ctx.fillStyle = bHeadColor;
      ctx.strokeStyle = enemy.color;
      ctx.beginPath();
      ctx.ellipse(0, -11.5, 9.2, 8.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 황금 군주 왕관
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-7.5, -17.5);
      ctx.lineTo(-9.5, -26);
      ctx.lineTo(-3, -20);
      ctx.lineTo(0, -27.5);
      ctx.lineTo(3, -20);
      ctx.lineTo(9.5, -26);
      ctx.lineTo(7.5, -17.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      this.drawGlossyEye(ctx, -4.4, -12, 2.0, 2.4, '#fef08a', false, true);
      this.drawGlossyEye(ctx, 1.8, -12, 1.9, 2.3, '#fef08a', false, true);

      // 보스 전용 대형 무기
      ctx.save();
      ctx.translate(-12, 1);
      ctx.rotate(0.4 - swing * 1.25);
      ctx.fillStyle = enemy.color;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.lineTo(-7.5, -6);
      ctx.lineTo(-2.5, 13);
      ctx.lineTo(3, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 추가 커스텀 장식 (왕관 / 악마 뿔 / 황금 후광)
    const isBossModel = model.startsWith('boss_');
    if (acc === 'crown' && !isBossModel) {
      const topY = model === 'bat' ? -9 : -17.5;
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-6.5, topY);
      ctx.lineTo(-8, topY - 7);
      ctx.lineTo(-2.5, topY - 2.5);
      ctx.lineTo(0, topY - 8.5);
      ctx.lineTo(2.5, topY - 2.5);
      ctx.lineTo(8, topY - 7);
      ctx.lineTo(6.5, topY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'horns') {
      const topY = model === 'bat' ? -8 : isBossModel ? -18.5 : -16.5;
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#450a0a';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(-5.5, topY);
      ctx.quadraticCurveTo(-14.5, topY - 5, -11, topY - 12);
      ctx.lineTo(-2.5, topY - 2);
      ctx.moveTo(5.5, topY);
      ctx.quadraticCurveTo(14.5, topY - 5, 11, topY - 12);
      ctx.lineTo(2.5, topY - 2);
      ctx.fill();
      ctx.stroke();
    } else if (acc === 'halo') {
      const haloY = model === 'bat' ? -15 : isBossModel ? -30 : -23.5;
      const floatY = Math.sin(nowSec * 4.5) * 1.4;
      ctx.save();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, haloY + floatY, 9.5, 3, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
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
