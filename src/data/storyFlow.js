// RE4 Remake Story Flow - Linear progression through 3 regions

export const storyFlow = [
  // VILLAGE (Chapters 1-6)
  {
    id: 'ch1',
    chapter: 1,
    region: 'village',
    title: '猎杀开始',
    titleEn: 'Hunt Begins',
    location: '村庄边缘',
    description: '里昂踏入欧洲偏远村庄，寻找被绑架的艾什莉',
    boss: null,
    keyItems: ['手枪', '小刀'],
    steps: [
      { id: 'ch1-1', title: '村庄入口', action: '调查废弃车辆，获取初始装备', items: ['手枪弹药', '急救喷雾'] },
      { id: 'ch1-2', title: '遭遇村民', action: '第一场战斗，学习近战和防御', enemy: '村民' },
      { id: 'ch1-3', title: '小屋防守', action: '与路易斯的初次相遇', items: ['霰弹枪'] },
      { id: 'ch1-4', title: '村长宅邸', action: '获得村庄地图', items: ['村庄地图'] }
    ]
  },
  {
    id: 'ch2',
    chapter: 2,
    region: 'village',
    title: '血之祭坛',
    titleEn: 'Blood Altar',
    location: '村庄广场',
    description: '深入村庄，发现邪教仪式的真相',
    boss: null,
    keyItems: ['徽记钥匙', '小钥匙'],
    steps: [
      { id: 'ch2-1', title: '村庄广场', action: '避开电锯男或击败他', enemy: '电锯男(可选)' },
      { id: 'ch2-2', title: '教堂外围', action: '解决狙击手', items: ['步枪弹药'] },
      { id: 'ch2-3', title: '邪教祭坛', action: '调查祭坛，获得重要线索', items: ['邪教文献'] }
    ]
  },
  {
    id: 'ch3',
    chapter: 3,
    region: 'village',
    title: '湖之主',
    titleEn: 'Lord of the Lake',
    location: '湖泊/木屋',
    description: '在湖泊区域与变异鱼怪 Del Lago 激战',
    boss: { name: 'Del Lago', nameCn: '湖怪', type: '主线Boss' },
    keyItems: ['船桨', '渔叉'],
    steps: [
      { id: 'ch3-1', title: '湖边小屋', action: '获得渔船', items: ['船钥匙'] },
      { id: 'ch3-2', title: '湖上遭遇', action: '使用渔叉攻击湖怪', enemy: 'Del Lago' },
      { id: 'ch3-3', title: '沉船探索', action: '搜索沉没的船只', items: ['红宝石', '手雷'] }
    ]
  },
  {
    id: 'ch4',
    chapter: 4,
    region: 'village',
    title: '巨人之战',
    titleEn: 'Giant Battle',
    location: '采石场/教堂',
    description: '遭遇巨人 El Gigante，可选择战斗或潜行',
    boss: { name: 'El Gigante', nameCn: '巨人', type: '主线Boss' },
    keyItems: ['教堂钥匙', '圣水'],
    steps: [
      { id: 'ch4-1', title: '采石场', action: '潜行通过或战斗', enemy: 'El Gigante' },
      { id: 'ch4-2', title: '拯救白狼', action: '(可选)解救被困的白狼', items: ['白狼协助'] },
      { id: 'ch4-3', title: '教堂钟声', action: '敲响钟声引开巨人' },
      { id: 'ch4-4', title: '教堂重逢', action: '在教堂找到艾什莉', items: ['艾什莉加入'] }
    ]
  },
  {
    id: 'ch5',
    chapter: 5,
    region: 'village',
    title: '村庄围攻',
    titleEn: 'Village Siege',
    location: '村庄中心',
    description: '保护艾什莉，从村庄杀出一条血路',
    boss: null,
    keyItems: ['燃烧弹', '冲锋枪'],
    steps: [
      { id: 'ch5-1', title: '护送艾什莉', action: '学习护送机制，保护艾什莉' },
      { id: 'ch5-2', title: '村庄围攻战', action: '抵御大量村民进攻', enemy: '村民大军' },
      { id: 'ch5-3', title: '逃离火海', action: '通过燃烧的建筑', items: ['燃烧弹配方'] }
    ]
  },
  {
    id: 'ch6',
    chapter: 6,
    region: 'village',
    title: '村庄首领',
    titleEn: 'Village Chief',
    location: '村长宅邸',
    description: '与变异村长 Bitores Méndez 决战',
    boss: { name: 'Bitores Méndez', nameCn: '村长门德斯', type: '主线Boss' },
    keyItems: ['地牢钥匙', '独角仙挂件'],
    steps: [
      { id: 'ch6-1', title: '地牢逃脱', action: '挣脱束缚，逃离地牢' },
      { id: 'ch6-2', title: '宅邸探索', action: '寻找村长弱点线索', items: ['村长日记'] },
      { id: 'ch6-3', title: '焚烧Boss', action: '利用油桶和火焰攻击', enemy: 'Bitores Méndez' },
      { id: 'ch6-4', title: '前往城堡', action: '乘缆车离开村庄', items: ['城堡通行证'] }
    ]
  },
  
  // CASTLE (Chapters 7-12)
  {
    id: 'ch7',
    chapter: 7,
    region: 'castle',
    title: '萨拉扎城堡',
    titleEn: 'Salazar Castle',
    location: '城堡大门',
    description: '抵达宏伟的萨拉扎城堡，探索古代建筑',
    boss: null,
    keyItems: ['城堡地图', '金币'],
    steps: [
      { id: 'ch7-1', title: '城堡大门', action: '解开大门机关进入城堡' },
      { id: 'ch7-2', title: '中庭花园', action: '探索花园迷宫', items: ['红草药', '尖晶石'] },
      { id: 'ch7-3', title: '盔甲大厅', action: '躲避活动的盔甲' }
    ]
  },
  {
    id: 'ch8',
    chapter: 8,
    region: 'castle',
    title: '拷问室',
    titleEn: 'Torture Chamber',
    location: '城堡地牢',
    description: '艾什莉被抓，里昂深入险境营救',
    boss: null,
    keyItems: ['拷问室钥匙', '闪光弹'],
    steps: [
      { id: 'ch8-1', title: '追踪艾什莉', action: '跟随痕迹找到拷问室' },
      { id: 'ch8-2', title: '地牢迷宫', action: '在复杂地牢中寻找出路' },
      { id: 'ch8-3', title: '营救成功', action: '救出艾什莉，逃离地牢' }
    ]
  },
  {
    id: 'ch9',
    chapter: 9,
    region: 'castle',
    title: '骑士大厅',
    titleEn: 'Knights Hall',
    location: '城堡主厅',
    description: '在骑士大厅遭遇 Verdugo 追击',
    boss: { name: 'Verdugo', nameCn: '右手', type: '精英敌人' },
    keyItems: ['氮气罐', '冷冻室钥匙'],
    steps: [
      { id: 'ch9-1', title: '骑士盔甲战', action: '击败大量活动盔甲', enemy: '活动盔甲' },
      { id: 'ch9-2', title: 'Verdugo 追击', action: '逃离右手的追杀', enemy: 'Verdugo' },
      { id: 'ch9-3', title: '液氮陷阱', action: '利用液氮削弱Verdugo', items: ['皇冠珠宝'] }
    ]
  },
  {
    id: 'ch10',
    chapter: 10,
    region: 'castle',
    title: '地下矿坑',
    titleEn: 'Underground Mine',
    location: '矿坑/轨道',
    description: '深入地下矿坑，体验惊险矿车追逐',
    boss: null,
    keyItems: ['矿车钥匙', '炸药'],
    steps: [
      { id: 'ch10-1', title: '矿坑探索', action: '在矿坑中寻找出路' },
      { id: 'ch10-2', title: '矿车追逐战', action: '驾驶矿车逃离追击' },
      { id: 'ch10-3', title: '巨人再临', action: '在狭窄空间再次面对巨人', enemy: 'El Gigante' }
    ]
  },
  {
    id: 'ch11',
    chapter: 11,
    region: 'castle',
    title: '克劳萨对决',
    titleEn: 'Krauser Duel',
    location: '城堡废墟',
    description: '与宿敌克劳萨的刀战对决',
    boss: { name: 'Jack Krauser', nameCn: '杰克·克劳萨', type: '主线Boss' },
    keyItems: ['战斗刀', '机密文件'],
    steps: [
      { id: 'ch11-1', title: '废墟探索', action: '在坍塌的废墟中寻找克劳萨' },
      { id: 'ch11-2', title: '刀战教学', action: '学习近战刀战技巧', enemy: 'Jack Krauser(刀战)' },
      { id: 'ch11-3', title: '最终对决', action: '击败变异的克劳萨', enemy: '变异克劳萨' }
    ]
  },
  {
    id: 'ch12',
    chapter: 12,
    region: 'castle',
    title: '萨拉扎决战',
    titleEn: 'Salazar Battle',
    location: '城堡塔楼',
    description: '与城堡主人在塔楼顶决战',
    boss: { name: 'Ramón Salazar', nameCn: '拉蒙·萨拉扎', type: '主线Boss' },
    keyItems: ['塔楼钥匙', '琥珀'],
    steps: [
      { id: 'ch12-1', title: '塔楼攀爬', action: '攀爬塔楼，解决谜题' },
      { id: 'ch12-2', title: '萨拉扎变异', action: '击败变异的萨拉扎', enemy: 'Ramón Salazar' },
      { id: 'ch12-3', title: '前往岛屿', action: '乘船离开城堡', items: ['岛屿地图'] }
    ]
  },
  
  // ISLAND (Chapters 13-16)
  {
    id: 'ch13',
    chapter: 13,
    region: 'island',
    title: '孤岛登陆',
    titleEn: 'Island Landing',
    location: '岛屿海岸',
    description: '登陆神秘岛屿，渗透敌方基地',
    boss: null,
    keyItems: ['岛屿地图', '夜视仪'],
    steps: [
      { id: 'ch13-1', title: '海岸潜入', action: '避开探照灯，潜入基地' },
      { id: 'ch13-2', title: '实验室入口', action: '找到实验室入口', items: ['实验室门禁卡'] },
      { id: 'ch13-3', title: '通讯中断', action: '切断敌人通讯系统' }
    ]
  },
  {
    id: 'ch14',
    chapter: 14,
    region: 'island',
    title: '再生者实验室',
    titleEn: 'Regenerator Lab',
    location: '地下实验室',
    description: '在恐怖实验室中面对再生者',
    boss: null,
    keyItems: ['红外瞄准镜', '培养室钥匙'],
    steps: [
      { id: 'ch14-1', title: '再生者遭遇', action: '首次面对再生者', enemy: '再生者' },
      { id: 'ch14-2', title: '实验室探索', action: '寻找寄生虫样本' },
      { id: 'ch14-3', title: '培养室战斗', action: '在培养室中激战', items: ['寄生虫样本'] }
    ]
  },
  {
    id: 'ch15',
    chapter: 15,
    region: 'island',
    title: '基地核心区',
    titleEn: 'Base Core',
    location: '指挥中心',
    description: '渗透基地核心，寻找萨德勒',
    boss: null,
    keyItems: ['指挥中心钥匙', '炸药'],
    steps: [
      { id: 'ch15-1', title: '指挥中心', action: '潜入指挥中心获取情报' },
      { id: 'ch15-2', title: '逃离爆炸', action: '在基地爆炸前逃离' },
      { id: 'ch15-3', title: '重逢艾达', action: '与艾达短暂重逢', items: ['火箭发射器'] }
    ]
  },
  {
    id: 'ch16',
    chapter: 16,
    region: 'island',
    title: '萨德勒决战',
    titleEn: 'Final Battle',
    location: '古代遗迹',
    description: '与教主奥斯蒙德·萨德勒的最终决战',
    boss: { name: 'Osmund Saddler', nameCn: '奥斯蒙德·萨德勒', type: '最终Boss' },
    keyItems: ['特殊注射器', '应急快艇'],
    steps: [
      { id: 'ch16-1', title: '遗迹探索', action: '在古代遗迹中寻找萨德勒' },
      { id: 'ch16-2', title: '最终Boss战', action: '击败萨德勒的第一形态', enemy: '萨德勒(第一形态)' },
      { id: 'ch16-3', title: '最终变异', action: '击败完全变异的萨德勒', enemy: '萨德勒(最终形态)' },
      { id: 'ch16-4', title: '逃离岛屿', action: '乘快艇与艾什莉逃离', items: ['通关奖励'] }
    ]
  }
]

// Region information
export const regions = [
  { 
    id: 'village', 
    name: '村庄', 
    nameEn: 'Village',
    chapters: '1-6',
    color: 'from-emerald-600 to-green-700',
    bgColor: 'bg-emerald-500/10',
    description: '欧洲偏远村庄，邪教Las Plagas的发源地'
  },
  { 
    id: 'castle', 
    name: '城堡', 
    nameEn: 'Castle',
    chapters: '7-12',
    color: 'from-purple-600 to-violet-700',
    bgColor: 'bg-purple-500/10',
    description: '萨拉扎家族的古老城堡，充满机关与秘密'
  },
  { 
    id: 'island', 
    name: '岛屿', 
    nameEn: 'Island',
    chapters: '13-16',
    color: 'from-red-600 to-rose-700',
    bgColor: 'bg-red-500/10',
    description: '邪教总部所在岛屿，最终决战的舞台'
  }
]

// Get flow by chapter
export const getFlowByChapter = (chapterNum) => {
  return storyFlow.find(ch => ch.chapter === chapterNum)
}

// Get flow by region
export const getFlowByRegion = (regionId) => {
  return storyFlow.filter(ch => ch.region === regionId)
}

// Get next chapter
export const getNextChapter = (currentChapter) => {
  const next = storyFlow.find(ch => ch.chapter === currentChapter + 1)
  return next || null
}

// Get previous chapter
export const getPrevChapter = (currentChapter) => {
  if (currentChapter <= 1) return null
  const prev = storyFlow.find(ch => ch.chapter === currentChapter - 1)
  return prev || null
}

// Get total chapters
export const getTotalChapters = () => storyFlow.length

// Get bosses list
export const getBossesList = () => {
  return storyFlow
    .filter(ch => ch.boss)
    .map(ch => ({
      chapter: ch.chapter,
      ...ch.boss
    }))
}

// Get chapter statistics by region
export const getRegionStats = () => {
  return regions.map(region => ({
    ...region,
    chapterCount: storyFlow.filter(ch => ch.region === region.id).length
  }))
}