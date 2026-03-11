// RE4 Remake Puzzles Data
// Common puzzles from all three regions: Village, Castle, and Island

export const puzzleTypes = [
  {
    id: 'lock-puzzle',
    name: '锁谜题',
    nameEn: 'Lock Puzzle'
  },
  {
    id: 'statue-puzzle',
    name: '雕像谜题',
    nameEn: 'Statue Puzzle'
  },
  {
    id: 'light-puzzle',
    name: '光线谜题',
    nameEn: 'Light Puzzle'
  },
  {
    id: 'mechanism-puzzle',
    name: '机关谜题',
    nameEn: 'Mechanism Puzzle'
  },
  {
    id: 'chime-puzzle',
    name: '钟声谜题',
    nameEn: 'Chime Puzzle'
  },
  {
    id: 'time-puzzle',
    name: '时间谜题',
    nameEn: 'Time Puzzle'
  },
  {
    id: 'code-puzzle',
    name: '密码谜题',
    nameEn: 'Code Puzzle'
  },
  {
    id: 'key-puzzle',
    name: '钥匙谜题',
    nameEn: 'Key Puzzle'
  }
]

export const regions = [
  {
    id: 'village',
    name: '村庄',
    nameEn: 'Village'
  },
  {
    id: 'castle',
    name: '城堡',
    nameEn: 'Castle'
  },
  {
    id: 'island',
    name: '岛屿',
    nameEn: 'Island'
  }
]

export const puzzles = [
  // ==================== VILLAGE REGION ====================
  {
    id: 'village-church-bell',
    name: '教堂钟声',
    nameEn: 'Church Bell Puzzle',
    chapter: 1,
    chapterTitle: '村庄',
    region: 'village',
    regionName: '村庄',
    location: '教堂墓地',
    type: 'chime-puzzle',
    typeLabel: '钟声谜题',
    description: '在教堂墓地需要敲响钟声，让教堂钟塔上的钟声响起，从而打开通往教堂的路径。',
    hint: '钟声响起的时间顺序是关键。需要先敲响最大的钟，然后依次敲响较小的钟。',
    solution: [
      '从墓地入口开始，观察钟塔',
      '敲响第一个钟（最左边）',
      '接着敲响中间的钟',
      '最后敲响右侧最大的钟',
      '听到钟塔响起钟声后，通往教堂的路径打开'
    ],
    solutionCode: '钟声顺序: 小 → 中 → 大',
    reward: '获得教堂钥匙，进入教堂区域',
    difficulty: '简单',
    tips: [
      '仔细观察每个钟的大小差异',
      '钟声响起时有明显的听觉提示',
      '需要依次敲响三个钟，顺序不能打乱'
    ],
    locations: ['Chapter 1 - The Churchyard']
  },
  {
    id: 'village-safe-cabin-1',
    name: '猎人小屋保险箱',
    nameEn: 'Hunter Lodge Safe',
    chapter: 1,
    chapterTitle: '村庄',
    region: 'village',
    regionName: '村庄',
    location: '猎人小屋',
    type: 'code-puzzle',
    typeLabel: '密码谜题',
    description: '在猎人小屋内发现一个保险箱，需要找到正确的密码才能打开获取物品。',
    hint: '仔细搜索小屋内的笔记和物品，密码线索隐藏在村民的信件中。',
    solution: [
      '在猎人小屋搜索，找到老人的日记本',
      '阅读日记内容，发现密码线索',
      '输入密码：左转5次，右转3次，左转1次',
      '保险箱打开，获得雷管和绷带'
    ],
    solutionCode: '密码: 5-3-1',
    reward: '雷管 x2, 绷带 x2, 复活药水',
    difficulty: '中等',
    tips: [
      '日记本在厨房的桌子上',
      '密码是数字而不是角度',
      '保险箱位置在房间角落的保险柜'
    ],
    locations: ['Chapter 1 - Hunter Lodge']
  },
  {
    id: 'village-safe-cabin-2',
    name: '村长宅邸保险箱',
    nameEn: "Mayor's House Safe",
    chapter: 2,
    chapterTitle: '废弃工厂',
    region: 'village',
    regionName: '村庄',
    location: '村长宅邸',
    type: 'code-puzzle',
    typeLabel: '密码谜题',
    description: '在村长宅邸的高级房间中找到保险箱，需要破解密码获取重要道具。',
    hint: '密码与本章发现的地点和物品相关，尝试结合村庄的历史信息。',
    solution: [
      '在村长宅邸书房搜索，找到地图和书籍',
      '结合地图标记和书籍中的符号',
      '输入密码：左转2次，右转4次，左转2次',
      '保险箱打开，获得收藏品'
    ],
    solutionCode: '密码: 2-4-2',
    reward: '收藏品 - 村长的私人收藏',
    difficulty: '困难',
    tips: [
      '地图上的标记位置很重要',
      '书中的符号代表数字',
      '尝试不同的组合直到成功'
    ],
    locations: ["Chapter 2 - Mayor's House"]
  },
  {
    id: 'village-lake-caves',
    name: '水下洞穴',
    nameEn: 'Lake Caves Puzzle',
    chapter: 4,
    chapterTitle: '湖泊',
    region: 'village',
    regionName: '村庄',
    location: '水下洞穴',
    type: 'light-puzzle',
    typeLabel: '光线谜题',
    description: '在洞穴中需要调整光照系统才能进入深层区域。',
    hint: '每个灯的开关都有不同的效果，观察灯光在洞穴中的分布。',
    solution: [
      '先按开关1，观察灯光移动方向',
      '再按开关2，调整另一个方向的灯光',
      '依次尝试所有开关的组合',
      '最终使所有灯亮起，通道打开'
    ],
    solutionCode: '灯光模式: 全亮模式',
    reward: '湖泊徽章，进入教堂的钥匙',
    difficulty: '中等',
    tips: [
      '注意观察每个开关控制哪盏灯',
      '需要尝试多种组合',
      '灯光正确时有明显提示音'
    ],
    locations: ['Chapter 4 - Lake Caves']
  },
  {
    id: 'village-church-glass',
    name: '彩色玻璃谜题',
    nameEn: 'Church Stained Glass Puzzle',
    chapter: 5,
    chapterTitle: '教堂',
    region: 'village',
    regionName: '村庄',
    location: '教堂',
    type: 'light-puzzle',
    typeLabel: '光线谜题',
    description: '在教堂内部需要调整彩色玻璃的角度，让光照穿过正确的图案。',
    hint: '每种颜色对应不同的图案，需要让光束穿过每个颜色区域的中心。',
    solution: [
      '站在控制台前，观察彩色玻璃的图案',
      '转动控制杆，调整玻璃角度',
      '让光束穿过红色区域中心',
      '接着调整绿色和蓝色区域',
      '所有颜色对齐后，祭坛开启'
    ],
    solutionCode: '调整角度: 红→绿→蓝',
    reward: '教堂徽章，艾什莉的位置信息',
    difficulty: '困难',
    tips: [
      '颜色顺序是固定的',
      '需要仔细对准图案中心',
      '调整时要耐心，光束会对齐时会有提示'
    ],
    locations: ['Chapter 5 - The Church']
  },

  // ==================== CASTLE REGION ====================
  {
    id: 'castle-treasury-sword',
    name: '宝库剑谜题',
    nameEn: 'Treasury Sword Puzzle',
    chapter: 7,
    chapterTitle: '城堡',
    region: 'castle',
    regionName: '城堡',
    location: '宝库',
    type: 'statue-puzzle',
    typeLabel: '雕像谜题',
    description: '在城堡宝库中，需要正确放置四把剑来激活宝库大门。',
    hint: '观察墙壁上的剑架和护身符，剑的朝向需要与护身符对齐。',
    solution: [
      '站在剑架前，观察墙上四个剑架的位置',
      '将第一把剑（剑柄朝右）放入左上方的剑架',
      '第二把剑（剑尖朝右）放入右上方',
      '第三把剑（剑尖朝左）放入左下方',
      '第四把剑（剑柄朝左）放入右下方',
      '所有剑对齐后，宝库大门开启'
    ],
    solutionCode: '剑架配置: 上右-上左-下左-下右',
    reward: '狮头纹章，大量宝藏和弹药',
    difficulty: '困难',
    tips: [
      '剑架有前后两个位置，注意区分',
      '剑的朝向很重要，剑柄和剑尖有区别',
      '可以尝试不同的组合，会有错误提示'
    ],
    locations: ['Chapter 7 - The Treasury']
  },
  {
    id: 'castle-courtyard-chimes',
    name: '庭院钟声',
    nameEn: 'Courtyard Chimes Puzzle',
    chapter: 8,
    chapterTitle: '觐见厅',
    region: 'castle',
    regionName: '城堡',
    location: '庭院',
    type: 'chime-puzzle',
    typeLabel: '钟声谜题',
    description: '在城堡庭院中需要按正确顺序敲响五个钟，开启通往深处的路径。',
    hint: '钟声响起时会产生共鸣，找到共鸣最强的钟声序列。',
    solution: [
      '站在庭院中央，观察五个钟的分布',
      '先敲响左边的钟，然后是中间的钟',
      '接着敲响右侧的钟，然后回到左边',
      '最后敲响上方最大的钟',
      '所有钟声响起后，通往深处的门打开'
    ],
    solutionCode: '钟声序列: 左 → 中 → 右 → 左 → 上',
    reward: '狮头纹章，通往城堡深处的路径',
    difficulty: '困难',
    tips: [
      '钟声有回响效果，听清最后的共鸣',
      '需要精确的顺序，敲错会重置',
      '可以先尝试简单的序列'
    ],
    locations: ['Chapter 8 - The Courtyard']
  },
  {
    id: 'castle-sewer-valves',
    name: '下水道阀门',
    nameEn: 'Sewer Valves Puzzle',
    chapter: 9,
    chapterTitle: '深渊',
    region: 'castle',
    regionName: '城堡',
    location: '下水道',
    type: 'mechanism-puzzle',
    typeLabel: '机关谜题',
    description: '在城堡下水道中需要控制三个阀门来清除积水，找到出口。',
    hint: '阀门控制水流方向，需要找到正确的阀门组合来开启出口。',
    solution: [
      '站在控制台前，观察三个阀门的位置',
      '首先打开阀门A，水流向第一个方向',
      '然后打开阀门B，水流向另一个方向',
      '接着关闭阀门A，观察水流变化',
      '最后调整阀门C，水流汇合到出口',
      '出口开启，可以离开下水道'
    ],
    solutionCode: '阀门组合: A开-B开-A关-C调整',
    reward: '深渊钥匙，回到城堡上层',
    difficulty: '中等',
    tips: [
      '阀门有开和关两种状态',
      '观察水流方向是关键',
      '需要反复尝试直到水流正确'
    ],
    locations: ['Chapter 9 - The Sewers']
  },
  {
    id: 'castle-clocktower-time',
    name: '钟楼时钟',
    nameEn: 'Clocktower Clock Puzzle',
    chapter: 10,
    chapterTitle: '钟楼',
    region: 'castle',
    regionName: '城堡',
    location: '钟楼',
    type: 'time-puzzle',
    typeLabel: '时间谜题',
    description: '在钟楼顶部需要调整时钟的指针，使其指向正确的时间以开启升降机。',
    hint: '时钟显示的时间与房间内其他线索相关，注意观察指针位置。',
    solution: [
      '站在时钟控制台前，观察三个指针',
      '将时针指向6点钟方向',
      '将分针指向12点钟方向',
      '将秒针指向3点钟方向',
      '时钟启动，升降机开始运作'
    ],
    solutionCode: '时间设置: 6:12:3',
    reward: '钟楼钥匙，通往塔顶的路径',
    difficulty: '简单',
    tips: [
      '时针较短，分针较长',
      '指针需要精确对准刻度',
      '调整时要小心，弄错会重置'
    ],
    locations: ['Chapter 10 - The Clocktower']
  },
  {
    id: 'castle-altar-puzzle',
    name: '祭坛谜题',
    nameEn: 'Altar Puzzle',
    chapter: 11,
    chapterTitle: '码头',
    region: 'castle',
    regionName: '城堡',
    location: '地下祭坛',
    type: 'statue-puzzle',
    typeLabel: '雕像谜题',
    description: '在祭坛前需要调整四个雕像的位置，使其与祭坛上的孔位匹配。',
    hint: '每个雕像有明显的特征，观察祭坛上的孔位标记。',
    solution: [
      '站在祭坛前，观察四个孔位的位置',
      '第一个雕像（手持匕首）放入右上孔位',
      '第二个雕像（持盾牌）放入右下孔位',
      '第三个雕像（持武器）放入左下孔位',
      '第四个雕像（持盾牌）放入左上孔位',
      '所有雕像对齐后，祭坛开启'
    ],
    solutionCode: '雕像排列: 右上-右下-左下-左上',
    reward: '祭坛徽章，Verdugo出现',
    difficulty: '中等',
    tips: [
      '雕像可以从不同角度放入',
      '注意观察孔位的方向标记',
      '需要尝试不同的组合'
    ],
    locations: ['Chapter 11 - The Altar']
  },

  // ==================== ISLAND REGION ====================
  {
    id: 'island-freezer-puzzle',
    name: '冷冻室谜题',
    nameEn: 'Freezer Puzzle',
    chapter: 13,
    chapterTitle: '岛屿',
    region: 'island',
    regionName: '岛屿',
    location: '冷冻室',
    type: 'mechanism-puzzle',
    typeLabel: '机关谜题',
    description: '在冷冻室需要操作三个控制台来降低温度，获得扳手道具。',
    hint: '每个控制台有温度和旋转按钮，需要找到正确的组合。',
    solution: [
      '站在第一个控制台前，调节温度到最低',
      '旋转按钮直到指示灯变绿',
      '移动到第二个控制台，重复相同操作',
      '最后移动到第三个控制台',
      '三个控制台激活后，门打开，获得扳手'
    ],
    solutionCode: '温度: 最低 + 指示灯变绿',
    reward: '扳手，可以修复门禁卡读卡器',
    difficulty: '中等',
    tips: [
      '温度按钮会循环变化',
      '等待指示灯完全变绿',
      '需要三个控制台都成功'
    ],
    locations: ['Chapter 13 - The Freezer']
  },
  {
    id: 'island-dissection-door',
    name: '解剖室门',
    nameEn: 'Dissection Door Puzzle',
    chapter: 13,
    chapterTitle: '岛屿',
    region: 'island',
    regionName: '岛屿',
    location: '解剖室',
    type: 'mechanism-puzzle',
    typeLabel: '机关谜题',
    description: '在解剖室门口需要调整门禁卡等级才能通过。',
    hint: '使用已有的门禁卡等级1，结合找到的扳手进行升级。',
    solution: [
      '将等级1门禁卡插入读卡器',
      '使用扳手拆开读卡器外壳',
      '按照说明安装升级芯片',
      '重新组装读卡器',
      '重新插入门禁卡，等级提升到2级',
      '门打开，可以进入下一个区域'
    ],
    solutionCode: '升级: 等级1 → 等级2',
    reward: '2级门禁卡，进入研究实验室',
    difficulty: '中等',
    tips: [
      '先插入门禁卡再拆开',
      '按照箭头指示安装芯片',
      '升级后可以读取更高等级的门禁卡'
    ],
    locations: ['Chapter 13 - The Dissection Room']
  },
  {
    id: 'island-terminal',
    name: '实验室终端',
    nameEn: 'Lab Terminal Puzzle',
    chapter: 15,
    chapterTitle: '幽闭',
    region: 'island',
    regionName: '岛屿',
    location: '实验室',
    type: 'code-puzzle',
    typeLabel: '密码谜题',
    description: '在实验室需要破解安全终端来获取关键信息。',
    hint: '终端显示了SADDLER的实验记录，密码与章节序号和收集品数量有关。',
    solution: [
      '观察终端屏幕上的实验记录',
      '注意到记录编号与当前章节有关',
      '密码基于章节编号和收集品数量',
      '输入密码：1-5-3-2',
      '终端解锁，获取重要文档'
    ],
    solutionCode: '密码: 1-5-3-2',
    reward: '琥珀样本，了解实验真相',
    difficulty: '困难',
    tips: [
      '记录编号是提示',
      '收集品数量会增加密码',
      '密码会因章节变化而改变'
    ],
    locations: ['Chapter 15 - The Laboratory']
  }
]

// Helper functions
export const getPuzzleById = (id) => puzzles.find(p => p.id === id)

export const getPuzzlesByChapter = (chapterNumber) => {
  return puzzles.filter(p => p.chapter === chapterNumber)
}

export const getPuzzlesByRegion = (regionId) => {
  return puzzles.filter(p => p.region === regionId)
}

export const getPuzzlesByType = (typeId) => {
  return puzzles.filter(p => p.type === typeId)
}

export const getRegionById = (id) => regions.find(r => r.id === id)

export const getTypeById = (id) => puzzleTypes.find(t => t.id === id)

export const getAllRegions = () => regions

export const getAllTypes = () => puzzleTypes

export const getTotalPuzzles = () => puzzles.length

export default {
  puzzleTypes,
  regions,
  puzzles,
  getPuzzleById,
  getPuzzlesByChapter,
  getPuzzlesByRegion,
  getPuzzlesByType,
  getRegionById,
  getTypeById,
  getAllRegions,
  getAllTypes,
  getTotalPuzzles
}
