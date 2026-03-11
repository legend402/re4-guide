// RE4 Remake Chapters Data
// 16 chapters divided into 3 regions: Village (1-6), Castle (7-12), Island (13-16)

export const regions = [
  {
    id: 'village',
    name: '村庄',
    nameEn: 'The Village',
    chapters: [1, 2, 3, 4, 5, 6],
    description: '游戏开始区域，充满敌意的村庄和周边环境',
    color: '#8B4513'
  },
  {
    id: 'castle',
    name: '城堡',
    nameEn: 'The Castle',
    chapters: [7, 8, 9, 10, 11, 12],
    description: '萨拉查家族的古老城堡，充满陷阱和谜题',
    color: '#4A0E0E'
  },
  {
    id: 'island',
    name: '岛屿',
    nameEn: 'The Island',
    chapters: [13, 14, 15, 16],
    description: '洛斯伊卢米纳多斯的研究基地，最终战场',
    color: '#1A1A2E'
  }
]

export const chapters = [
  // ============== VILLAGE REGION (Chapters 1-6) ==============
  {
    id: 'ch1',
    chapter: 1,
    title: '村庄',
    titleEn: 'The Village',
    region: 'village',
    location: '猎人小屋 / 湖边聚落',
    description: '里昂首次进入神秘村庄，面对恐怖的村民袭击，必须存活并寻找线索',
    objectives: [
      '调查失踪的警员',
      '进入猎人小屋',
      '找到村庄入口',
      '在村庄袭击中存活',
      '前往湖边'
    ],
    keyItems: ['猎人小屋钥匙', '徽记钥匙'],
    puzzles: ['hunter-lodge-escape'],
    bosses: ['dr-salvador'],
    enemies: ['Ganado', 'Dr. Salvador'],
    tips: '利用房屋进行防守，收集所有弹药，在教堂钟声响起前坚持战斗',
    detailedSteps: [
      '从警车出发，沿着小路前进',
      '绕过铁丝网，进入猎人小屋',
      '调查小屋内物品，遭遇第一个敌人',
      '获得猎人小屋钥匙后逃离',
      '进入村庄，触发大规模袭击',
      '在房屋内防守，利用窗户射击敌人',
      '坚持到教堂钟声响起',
      '沿着路径前往湖边'
    ]
  },
  {
    id: 'ch2',
    chapter: 2,
    title: '废弃工厂',
    titleEn: 'The Factory',
    region: 'village',
    location: '废弃工厂 / 村长宅邸',
    description: '里昂被俘后逃脱，探索废弃工厂，前往村长宅邸寻找线索',
    objectives: [
      '从囚禁中逃脱',
      '探索废弃工厂',
      '找到村长宅邸',
      '获取关键道具'
    ],
    keyItems: ['工厂钥匙', '村长宅邸钥匙'],
    puzzles: ['factory-power'],
    bosses: [],
    enemies: ['Ganado', 'Colmillo'],
    tips: '注意工厂内的陷阱，收集武器升级物资',
    detailedSteps: [
      '在废弃工厂醒来',
      '找到逃脱路线',
      '解决工厂内的敌人',
      '恢复电力供应',
      '获得工厂钥匙',
      '前往村长宅邸区域'
    ]
  },
  {
    id: 'ch3',
    chapter: 3,
    title: '教堂墓地',
    titleEn: 'The Churchyard',
    region: 'village',
    location: '墓地 / 矿坑',
    description: '里昂继续搜寻艾什莉，但道路被阻，需要寻找其他路径',
    objectives: [
      '探索墓地区域',
      '进入矿坑',
      '找到通往教堂的路径',
      '解决商人请求任务'
    ],
    keyItems: ['墓园钥匙', '矿坑钥匙'],
    puzzles: ['church-path'],
    bosses: [],
    enemies: ['Ganado', 'Colmillo', 'Novistador'],
    tips: '墓地区域有多个商人请求任务，矿坑内光线昏暗需谨慎行动',
    detailedSteps: [
      '进入墓地区域',
      '探索地下墓穴',
      '解决墓园谜题',
      '进入矿坑隧道',
      '避开或消灭昆虫敌人',
      '找到通往教堂区域的出口'
    ]
  },
  {
    id: 'ch4',
    chapter: 4,
    title: '湖泊',
    titleEn: 'The Lake',
    region: 'village',
    location: '湖泊 / 水下洞穴',
    description: '在湖泊遭遇巨大水怪，探索水下洞穴寻找关键道具',
    objectives: [
      '前往湖泊码头',
      '乘船渡湖',
      '击败湖之主',
      '探索水下洞穴',
      '获取徽章钥匙'
    ],
    keyItems: ['湖泊徽章', '教堂钥匙'],
    puzzles: ['lake-caves'],
    bosses: ['del-lago'],
    enemies: ['Del Lago'],
    tips: '与湖之主的战斗需要正确使用鱼叉，注意船只稳定性',
    detailedSteps: [
      '到达湖泊码头',
      '登上小船',
      '遭遇巨大水怪Del Lago',
      '使用鱼叉攻击怪物',
      '被拖入水下后探索洞穴',
      '找到湖泊徽章',
      '返回水面继续前进'
    ]
  },
  {
    id: 'ch5',
    chapter: 5,
    title: '教堂',
    titleEn: 'The Church',
    region: 'village',
    location: '教堂 / 墓地',
    description: '终于进入教堂找到艾什莉，但逃离之路充满危险',
    objectives: [
      '进入教堂',
      '找到艾什莉',
      '解决教堂谜题',
      '与艾什莉一起逃离',
      '返回村庄'
    ],
    keyItems: ['教堂徽章', '蓝眼宝石'],
    puzzles: ['church-stained-glass'],
    bosses: [],
    enemies: ['Ganado', 'Zealot'],
    tips: '教堂彩色玻璃谜题需要正确调整角度，保护艾什莉是关键',
    detailedSteps: [
      '使用教堂钥匙开门',
      '进入教堂内部',
      '解决彩色玻璃谜题',
      '在祭坛后找到艾什莉',
      '保护艾什莉离开教堂',
      '一起返回村庄区域'
    ]
  },
  {
    id: 'ch6',
    chapter: 6,
    title: '村庄堡垒',
    titleEn: 'Village Fort',
    region: 'village',
    location: '村庄要塞 / 悬崖',
    description: '与艾什莉一起逃离村庄，面对大量敌人的围攻',
    objectives: [
      '保护艾什莉',
      '突破村庄防御',
      '击败比托雷斯·门德斯',
      '前往城堡区域'
    ],
    keyItems: ['假眼'],
    puzzles: [],
    bosses: ['bitores-mendez'],
    enemies: ['Ganado', 'Colmillo', 'Bitores Mendez'],
    tips: '村长战斗分两阶段，利用环境和武器优势，确保艾什莉安全',
    detailedSteps: [
      '带着艾什莉前进',
      '使用藏身处让艾什莉躲避',
      '清理沿途敌人',
      '进入村长所在区域',
      '与比托雷斯·门德斯战斗',
      '击败村长后获得假眼',
      '前往城堡方向'
    ]
  },

  // ============== CASTLE REGION (Chapters 7-12) ==============
  {
    id: 'ch7',
    chapter: 7,
    title: '城堡',
    titleEn: 'The Castle',
    region: 'castle',
    location: '城堡大门 / 地牢 / 水厅',
    description: '进入萨拉查的城堡，面对更强大的敌人和复杂的谜题',
    objectives: [
      '突破城堡大门',
      '探索城堡地牢',
      '解决宝库谜题',
      '穿越水厅',
      '前往中庭与路易斯会合'
    ],
    keyItems: ['地牢钥匙', '宝库钥匙', '剑形纹章'],
    puzzles: ['treasury-sword', 'water-hall'],
    bosses: ['garrador'],
    enemies: ['Castle Ganado', 'Garrador', 'Parasite'],
    tips: '城堡敌人装备更精良，宝库剑谜题需要正确放置四把剑',
    detailedSteps: [
      '过桥进入城堡区域',
      '使用投石机摧毁城门',
      '进入城堡内部',
      '探索地牢，避开陷阱',
      '获得地牢钥匙',
      '进入宝库，解决剑谜题',
      '穿越水厅，小心掉落',
      '击败首次遭遇的Garrador'
    ]
  },
  {
    id: 'ch8',
    chapter: 8,
    title: '觐见厅',
    titleEn: 'Audience Chamber',
    region: 'castle',
    location: '觐见厅 / 庭院',
    description: '深入城堡核心区域，遭遇萨拉查的追击',
    objectives: [
      '进入觐见厅',
      '解决庭院谜题',
      '找到继续前进的路径',
      '保护艾什莉'
    ],
    keyItems: ['觐见厅钥匙', '狮头纹章'],
    puzzles: ['courtyard-chimes'],
    bosses: [],
    enemies: ['Castle Ganado', 'Zealot', 'Novistador'],
    tips: '庭院钟谜题需要按正确顺序敲响钟声，注意隐形虫敌人',
    detailedSteps: [
      '进入宏伟的觐见厅',
      '遭遇萨拉查的影像',
      '探索周边房间',
      '进入庭院区域',
      '解决钟声谜题',
      '对付隐形虫敌人',
      '找到通往深处的路径'
    ]
  },
  {
    id: 'ch9',
    chapter: 9,
    title: '深渊',
    titleEn: 'The Depths',
    region: 'castle',
    location: '城堡深处 / 下水道',
    description: '坠入城堡地下，探索黑暗的深渊区域',
    objectives: [
      '在深渊中存活',
      '找到出路',
      '解决下水道谜题',
      '重新与艾什莉会合'
    ],
    keyItems: ['深渊钥匙', '下水道阀门'],
    puzzles: ['sewer-valves'],
    bosses: ['verdigro'],
    enemies: ['Novistador', 'Regenerador'],
    tips: '深渊区域光线极暗，隐形虫是主要威胁，保持警惕',
    detailedSteps: [
      '从高处坠落',
      '在黑暗深渊中探索',
      '避开隐形虫群',
      '找到下水道入口',
      '操作阀门系统',
      '寻找返回上层的路径',
      '重新与艾什莉会合'
    ]
  },
  {
    id: 'ch10',
    chapter: 10,
    title: '钟楼',
    titleEn: 'The Clocktower',
    region: 'castle',
    location: '钟楼 / 走廊',
    description: '攀登钟楼，解决时钟谜题，继续追踪艾什莉',
    objectives: [
      '进入钟楼',
      '解决时钟谜题',
      '攀登至钟楼顶部',
      '找到艾什莉'
    ],
    keyItems: ['钟楼钥匙', '时钟齿轮'],
    puzzles: ['clocktower-time'],
    bosses: [],
    enemies: ['Castle Ganado', 'Zealot', 'Armored Ganado'],
    tips: '钟楼谜题涉及时间调整，装甲敌人需要使用强力武器',
    detailedSteps: [
      '进入钟楼区域',
      '解决时钟谜题',
      '使用齿轮系统',
      '沿着楼梯攀登',
      '对付装甲敌人',
      '到达钟楼顶部'
    ]
  },
  {
    id: 'ch11',
    chapter: 11,
    title: '码头',
    titleEn: 'The Pier',
    region: 'castle',
    location: '码头 / 祭坛',
    description: '艾什莉被带往码头，里昂必须在祭坛前展开营救',
    objectives: [
      '追踪艾什莉',
      '探索码头区域',
      '进入祭坛',
      '阻止仪式'
    ],
    keyItems: ['码头钥匙', '祭坛徽章'],
    puzzles: ['altar-puzzle'],
    bosses: ['verdugo'],
    enemies: ['Castle Ganado', 'Zealot', 'Verdugo'],
    tips: 'Verdugo战斗难度较高，利用液氮罐造成大量伤害',
    detailedSteps: [
      '追踪艾什莉的踪迹',
      '探索码头仓库',
      '穿过货物区域',
      '进入地下祭坛',
      '与Verdugo战斗',
      '击败后继续追踪'
    ]
  },
  {
    id: 'ch12',
    chapter: 12,
    title: '瞭望塔',
    titleEn: 'The Watchtower',
    region: 'castle',
    location: '瞭望塔 / 城堡出口',
    description: '城堡区域的最终章，与萨拉查进行决战',
    objectives: [
      '攀登瞭望塔',
      '与拉蒙·萨拉查决战',
      '逃离崩塌的城堡',
      '前往岛屿'
    ],
    keyItems: ['瞭望塔钥匙'],
    puzzles: [],
    bosses: ['salazar'],
    enemies: ['Castle Ganado', 'Zealot', 'Salazar'],
    tips: '萨拉查战斗需要攻击其弱点，注意躲避其攻击模式',
    detailedSteps: [
      '进入瞭望塔',
      '乘坐升降机上塔',
      '面对萨拉查',
      '攻击萨拉查的仆从弱点',
      '击败萨拉查',
      '逃离崩塌的城堡',
      '乘船前往岛屿'
    ]
  },

  // ============== ISLAND REGION (Chapters 13-16) ==============
  {
    id: 'ch13',
    chapter: 13,
    title: '岛屿',
    titleEn: 'The Island',
    region: 'island',
    location: '码头 / 监控设施 / 实验室',
    description: '抵达洛斯伊卢米纳多斯的岛屿基地，营救艾什莉',
    objectives: [
      '潜入岛屿设施',
      '获得门禁卡',
      '升级门禁卡至3级',
      '找到艾什莉的位置',
      '营救艾什莉'
    ],
    keyItems: ['1级门禁卡', '2级门禁卡', '3级门禁卡', '扳手'],
    puzzles: ['freezer-puzzle', 'dissection-door'],
    bosses: [],
    enemies: ['Soldier Ganado', 'Brute', 'Iron Maiden'],
    tips: '岛屿区域敌人火力强大，优先获取高级门禁卡，注意再生者',
    detailedSteps: [
      '从码头登陆',
      '避开或破坏自动炮塔',
      '进入监控建筑',
      '获得1级门禁卡',
      '探索解剖室',
      '解决解剖门谜题',
      '获得2级门禁卡',
      '进入冷冻室解决谜题',
      '获得扳手',
      '升级至3级门禁卡',
      '找到艾什莉被关押的位置'
    ]
  },
  {
    id: 'ch14',
    chapter: 14,
    title: '货运场',
    titleEn: 'Cargo Yard',
    region: 'island',
    location: '货运场 / 废弃码头',
    description: '艾什莉再次被带走，里昂独自在货运场战斗',
    objectives: [
      '穿越货运场',
      '击败大量敌人',
      '找到通往实验室的路',
      '追踪艾什莉'
    ],
    keyItems: ['货运场钥匙', '通讯设备'],
    puzzles: [],
    bosses: ['krauser-1'],
    enemies: ['Soldier Ganado', 'Brute', 'Regenerador', 'Krauser'],
    tips: '货运场战斗激烈，合理利用掩体， Krauser首次战斗是QTE',
    detailedSteps: [
      '艾什莉被直升机带走',
      '独自进入货运场',
      '面对大规模敌人围攻',
      '利用集装箱作为掩体',
      '对付重型敌人',
      '首次遭遇克劳萨',
      '完成QTE战斗',
      '继续追踪艾什莉'
    ]
  },
  {
    id: 'ch15',
    chapter: 15,
    title: '幽闭',
    titleEn: 'Claustrophobia',
    region: 'island',
    location: '研究实验室 / 培养设施',
    description: '深入实验室核心，与克劳萨进行最终对决',
    objectives: [
      '进入实验室深处',
      '找到艾什莉',
      '与克劳萨决战',
      '阻止 Saddler 的计划'
    ],
    keyItems: ['实验室钥匙', '琥珀样本'],
    puzzles: ['lab-terminal'],
    bosses: ['krauser-2'],
    enemies: ['Soldier Ganado', 'Regenerador', 'Iron Maiden', 'Krauser'],
    tips: '克劳萨最终战需要掌握其攻击模式，利用闪避和反击',
    detailedSteps: [
      '进入实验室深处',
      '对付大量再生者',
      '找到培养设施',
      '发现艾什莉的位置',
      '与克劳萨进行最终对决',
      '击败克劳萨',
      '前往 Saddler 所在位置'
    ]
  },
  {
    id: 'ch16',
    chapter: 16,
    title: '逃脱',
    titleEn: 'The Escape',
    region: 'island',
    location: '路易斯实验室 / 装载区 / 地下通道',
    description: '最终章，与萨德勒决战并逃离岛屿',
    objectives: [
      '在路易斯实验室恢复',
      '前往装载区',
      '与萨德勒进行最终决战',
      '驾驶摩托艇逃离岛屿'
    ],
    keyItems: ['火箭筒', '路易斯的药剂'],
    puzzles: [],
    bosses: ['saddler'],
    enemies: ['Saddler'],
    tips: '萨德勒战斗分多阶段，正确使用火箭筒是关键，保护艾什莉',
    detailedSteps: [
      '在路易斯实验室醒来',
      '收集所有文件和物品',
      '艾什莉注射药剂',
      '前往装载区',
      '面对萨德勒',
      '攻击萨德勒的弱点',
      '艾达提供火箭筒',
      '使用火箭筒击败萨德勒',
      '与艾什莉驾驶摩托艇逃离',
      '完成地下通道QTE',
      '成功逃离岛屿'
    ]
  }
]

// Helper functions
export const getChapterById = (id) => chapters.find(ch => ch.id === id)

export const getChapterByNumber = (num) => chapters.find(ch => ch.chapter === num)

export const getChaptersByRegion = (regionId) => chapters.filter(ch => ch.region === regionId)

export const getRegionById = (id) => regions.find(r => r.id === id)

export const getChapterCount = () => chapters.length

export const getTotalBosses = () => {
  const allBosses = chapters.flatMap(ch => ch.bosses)
  return [...new Set(allBosses)].length
}

export const getTotalEnemies = () => {
  const allEnemies = chapters.flatMap(ch => ch.enemies)
  return [...new Set(allEnemies)].length
}

export default {
  chapters,
  regions,
  getChapterById,
  getChapterByNumber,
  getChaptersByRegion,
  getRegionById,
  getChapterCount,
  getTotalBosses,
  getTotalEnemies
}
