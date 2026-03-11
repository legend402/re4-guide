export const weapons = [
  // Handguns
  {
    id: 'sg-09-r',
    name: 'SG-09 R',
    nameCn: 'SG-09 R',
    type: 'handgun',
    power: 1.0,
    speed: 1.0,
    reload: 1.0,
    capacity: 10,
    description: 'A reliable standard-issue handgun. Well-balanced stats make it suitable for various situations.',
    descriptionCn: '一把可靠的标准配发手枪。平衡的属性使其适用于各种情况。',
    location: 'Unlocked by default at the start of the game',
    locationCn: '游戏开始时默认解锁',
    upgrades: {
      power: [1.0, 1.2, 1.4, 1.6, 1.8],
      capacity: [10, 12, 14, 16, 18],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: '5x critical hit chance'
    }
  },
  {
    id: 'matilda',
    name: 'Matilda',
    nameCn: '玛蒂尔达',
    type: 'handgun',
    power: 1.3,
    speed: 1.1,
    reload: 1.0,
    capacity: 12,
    description: 'A burst-fire handgun with a high-capacity magazine. Compatible with stock attachment.',
    descriptionCn: '一把可连发的手枪，弹匣容量大。可安装枪托配件。',
    location: 'Trade 10 Spinels with the Merchant (available from Chapter 8)',
    locationCn: '用10个尖晶石与商人交换（第8章起可用）',
    upgrades: {
      power: [1.3, 1.5, 1.7, 1.9, 2.1],
      capacity: [12, 15, 18, 21, 24],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [1.1, 1.2, 1.3, 1.4, 1.5],
      exclusive: '3-round burst capability'
    }
  },
  {
    id: 'punisher',
    name: 'Punisher',
    nameCn: '惩罚者',
    type: 'handgun',
    power: 0.9,
    speed: 1.0,
    reload: 1.0,
    capacity: 10,
    description: 'A handgun with penetrating rounds that can hit multiple enemies in a line.',
    descriptionCn: '一把具有穿透力的手枪，子弹可以穿透排成一列的多个敌人。',
    location: 'Trade 5 Spinels with the Merchant (available from the start)',
    locationCn: '用5个尖晶石与商人交换（开始时即可用）',
    upgrades: {
      power: [0.9, 1.1, 1.3, 1.5, 1.7],
      capacity: [10, 12, 14, 16, 18],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Bullets penetrate up to 5 enemies'
    }
  },
  {
    id: 'red9',
    name: 'Red9',
    nameCn: '红9',
    type: 'handgun',
    power: 1.5,
    speed: 0.9,
    reload: 0.85,
    capacity: 8,
    description: 'A powerful handgun with heavy recoil. Compatible with Red9 stock for improved precision.',
    descriptionCn: '一把威力强大的手枪，后坐力较大。可安装红9枪托以提高精度。',
    location: 'Found in a chest on the wrecked ship in the lake (Chapter 4), or purchase from Merchant (Chapter 5+)',
    locationCn: '在湖中沉船的宝箱中找到（第4章），或从商人处购买（第5章起）',
    upgrades: {
      power: [1.5, 1.8, 2.1, 2.4, 2.7],
      capacity: [8, 10, 12, 14, 16],
      reloadSpeed: [0.85, 0.95, 1.05, 1.15, 1.25],
      rateOfFire: [0.9, 0.96, 1.05, 1.16, 1.26],
      exclusive: '1.5x Power increase'
    }
  },
  {
    id: 'blacktail',
    name: 'Blacktail',
    nameCn: '黑尾',
    type: 'handgun',
    power: 1.4,
    speed: 1.19,
    reload: 1.2,
    capacity: 9,
    description: 'A compact, well-rounded handgun with excellent handling and fire rate.',
    descriptionCn: '一把紧凑均衡的手枪，操控性和射速出色。',
    location: 'Purchase from the Merchant for 24,000 ptas (available from Chapter 7)',
    locationCn: '以24,000比塞塔从商人处购买（第7章起可用）',
    upgrades: {
      power: [1.4, 1.6, 1.9, 2.1, 2.4],
      capacity: [9, 10, 11, 12, 13],
      reloadSpeed: [1.2, 1.3, 1.4, 1.5, 1.6],
      rateOfFire: [1.19, 1.33, 1.63, 1.91, 2.2],
      exclusive: '1.5x Power increase'
    }
  },
  {
    id: 'sentinel-nine',
    name: 'Sentinel Nine',
    nameCn: '哨兵九号',
    type: 'handgun',
    power: 1.1,
    speed: 1.0,
    reload: 1.0,
    capacity: 10,
    description: 'A deluxe edition exclusive handgun with well-balanced stats and laser sight compatibility.',
    descriptionCn: '豪华版专属手枪，属性均衡，可安装激光瞄准器。',
    location: 'Purchase Deluxe or Collector\'s Edition of the game',
    locationCn: '购买豪华版或典藏版游戏',
    upgrades: {
      power: [1.1, 1.3, 1.5, 1.7, 1.9],
      capacity: [10, 12, 14, 16, 18],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Increased critical hit damage'
    }
  },

  // Shotguns
  {
    id: 'w-870',
    name: 'W-870',
    nameCn: 'W-870',
    type: 'shotgun',
    power: 5.6,
    speed: 1.0,
    reload: 1.0,
    capacity: 6,
    description: 'A reliable pump-action shotgun found early in the game. Good for close-range encounters.',
    descriptionCn: '游戏早期可获得的可靠泵动式霰弹枪。适合近距离战斗。',
    location: 'Found in a house in the Village Square, hanging on the wall by the stairs (Chapter 1)',
    locationCn: '在村庄广场的一间房子里，楼梯旁的墙上找到（第1章）',
    upgrades: {
      power: [5.6, 6.2, 6.8, 7.4, 8.0],
      capacity: [6, 8, 10, 12, 14],
      reloadSpeed: [1.0, 1.2, 1.4, 1.6, 1.8],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Increased damage at close range'
    }
  },
  {
    id: 'riot-gun',
    name: 'Riot Gun',
    nameCn: '防暴枪',
    type: 'shotgun',
    power: 6.4,
    speed: 1.0,
    reload: 1.0,
    capacity: 7,
    description: 'A tactical shotgun with tight spread pattern for better accuracy at range.',
    descriptionCn: '一把战术霰弹枪，弹道分布紧凑，中距离精度更好。',
    location: 'Purchase from the Merchant for 28,000 ptas (available from Chapter 6)',
    locationCn: '以28,000比塞塔从商人处购买（第6章起可用）',
    upgrades: {
      power: [6.4, 7.0, 7.6, 8.2, 8.8],
      capacity: [7, 9, 11, 13, 15],
      reloadSpeed: [1.0, 1.2, 1.4, 1.6, 1.8],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Tighter spread pattern'
    }
  },
  {
    id: 'striker',
    name: 'Striker',
    nameCn: '打击者',
    type: 'shotgun',
    power: 9.0,
    speed: 1.0,
    reload: 1.0,
    capacity: 12,
    description: 'A powerful semi-automatic shotgun with high capacity and devastating power.',
    descriptionCn: '一把威力强大的半自动霰弹枪，容量大，破坏力惊人。',
    location: 'Purchase from the Merchant for 52,000 ptas (available from Chapter 10)',
    locationCn: '以52,000比塞塔从商人处购买（第10章起可用）',
    upgrades: {
      power: [9.0, 10.0, 11.0, 12.0, 13.0],
      capacity: [12, 15, 18, 21, 24],
      reloadSpeed: [1.0, 1.2, 1.4, 1.6, 1.8],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Wider spread pattern'
    }
  },
  {
    id: 'skull-shaker',
    name: 'Skull Shaker',
    nameCn: '碎颅者',
    type: 'shotgun',
    power: 5.4,
    speed: 1.0,
    reload: 1.0,
    capacity: 6,
    description: 'A deluxe edition exclusive sawed-off shotgun with powerful close-range damage.',
    descriptionCn: '豪华版专属短管霰弹枪，近距离伤害巨大。',
    location: 'Purchase Deluxe or Collector\'s Edition of the game',
    locationCn: '购买豪华版或典藏版游戏',
    upgrades: {
      power: [5.4, 6.0, 6.6, 7.2, 7.8],
      capacity: [6, 8, 10, 12, 14],
      reloadSpeed: [1.0, 1.2, 1.4, 1.6, 1.8],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Increased stagger power'
    }
  },

  // Rifles
  {
    id: 'sr-m1903',
    name: 'SR M1903',
    nameCn: 'SR M1903',
    type: 'rifle',
    power: 2.5,
    speed: 0.8,
    reload: 0.8,
    capacity: 5,
    description: 'A bolt-action sniper rifle with high precision. Compatible with scope attachments.',
    descriptionCn: '一把高精度的栓动狙击步枪。可安装瞄准镜配件。',
    location: 'Purchase from the Merchant for 12,000 ptas (available from Chapter 2)',
    locationCn: '以12,000比塞塔从商人处购买（第2章起可用）',
    upgrades: {
      power: [2.5, 3.0, 3.5, 4.0, 4.5],
      capacity: [5, 7, 9, 11, 13],
      reloadSpeed: [0.8, 0.9, 1.0, 1.1, 1.2],
      rateOfFire: [0.8, 0.9, 1.0, 1.1, 1.2],
      exclusive: '3x damage to weak points'
    }
  },
  {
    id: 'stingray',
    name: 'Stingray',
    nameCn: '黄貂鱼',
    type: 'rifle',
    power: 3.3,
    speed: 1.0,
    reload: 1.0,
    capacity: 12,
    description: 'A semi-automatic rifle with good damage and fire rate. Ideal for mid to long range.',
    descriptionCn: '一把半自动步枪，伤害和射速都不错。适合中远距离作战。',
    location: 'Purchase from the Merchant for 30,000 ptas (available from Chapter 7)',
    locationCn: '以30,000比塞塔从商人处购买（第7章起可用）',
    upgrades: {
      power: [3.3, 3.8, 4.3, 4.8, 5.3],
      capacity: [12, 15, 18, 21, 24],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Penetrating rounds'
    }
  },
  {
    id: 'cqbr-assault-rifle',
    name: 'CQBR Assault Rifle',
    nameCn: 'CQBR突击步枪',
    type: 'rifle',
    power: 2.0,
    speed: 1.2,
    reload: 1.0,
    capacity: 20,
    description: 'A fully automatic assault rifle with high capacity and good versatility.',
    descriptionCn: '一把全自动突击步枪，弹匣容量大，通用性好。',
    location: 'Found in a Square Lock Box in the Library (Chapter 10), or purchase from Merchant for 40,000 ptas (Chapter 11+)',
    locationCn: '在图书馆的方形锁盒中找到（第10章），或以40,000比塞塔从商人处购买（第11章起）',
    upgrades: {
      power: [2.0, 2.3, 2.6, 2.9, 3.2],
      capacity: [20, 24, 28, 32, 36],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [1.2, 1.3, 1.4, 1.5, 1.6],
      exclusive: 'High-power rounds'
    }
  },

  // SMGs
  {
    id: 'tmp',
    name: 'TMP',
    nameCn: 'TMP',
    type: 'smg',
    power: 0.5,
    speed: 2.5,
    reload: 1.0,
    capacity: 30,
    description: 'A compact submachine gun with high fire rate. Compatible with TMP stock attachment.',
    descriptionCn: '一把紧凑的冲锋枪，射速高。可安装TMP枪托配件。',
    location: 'Purchase from the Merchant for 15,000 ptas (available from Chapter 3)',
    locationCn: '以15,000比塞塔从商人处购买（第3章起可用）',
    upgrades: {
      power: [0.5, 0.6, 0.7, 0.8, 0.9],
      capacity: [30, 36, 42, 48, 54],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [2.5, 2.7, 2.9, 3.1, 3.3],
      exclusive: 'Increased stagger power'
    }
  },
  {
    id: 'le-5',
    name: 'LE 5',
    nameCn: 'LE 5',
    type: 'smg',
    power: 0.8,
    speed: 2.0,
    reload: 1.0,
    capacity: 30,
    description: 'A silenced submachine gun with good accuracy and stealth capabilities.',
    descriptionCn: '一把消音冲锋枪，精度高，适合潜行作战。',
    location: 'Found in a locked door in the Freezer (Chapter 13), or purchase from Merchant',
    locationCn: '在冷冻室的上锁门内找到（第13章），或从商人处购买',
    upgrades: {
      power: [0.8, 0.9, 1.0, 1.1, 1.2],
      capacity: [30, 36, 42, 48, 54],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [2.0, 2.2, 2.4, 2.6, 2.8],
      exclusive: 'Silent operation maintained'
    }
  },
  {
    id: 'chicago-sweeper',
    name: 'Chicago Sweeper',
    nameCn: '芝加哥扫荡者',
    type: 'smg',
    power: 0.4,
    speed: 3.0,
    reload: 1.0,
    capacity: 50,
    description: 'A Thompson submachine gun with massive magazine capacity. Can get infinite ammo.',
    descriptionCn: '一把汤姆逊冲锋枪，弹匣容量巨大。可获得无限弹药。',
    location: 'Beat Professional difficulty with A-Rank',
    locationCn: '以A级评价通关专业难度',
    upgrades: {
      power: [0.4, 0.5, 0.6, 0.7, 0.8],
      capacity: [50, 60, 70, 80, 100],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [3.0, 3.2, 3.4, 3.6, 4.0],
      exclusive: 'Infinite ammo when fully upgraded'
    }
  },

  // Magnums
  {
    id: 'broken-butterfly',
    name: 'Broken Butterfly',
    nameCn: '折翼蝴蝶',
    type: 'magnum',
    power: 15.0,
    speed: 0.8,
    reload: 0.7,
    capacity: 6,
    description: 'A powerful magnum revolver with devastating stopping power. Slow but lethal.',
    descriptionCn: '一把威力巨大的左轮手枪，停止作用惊人。射速慢但致命。',
    location: 'Purchase from the Merchant for 38,000 ptas (available from Chapter 7)',
    locationCn: '以38,000比塞塔从商人处购买（第7章起可用）',
    upgrades: {
      power: [15.0, 18.0, 21.0, 24.0, 27.0],
      capacity: [6, 8, 10, 12, 14],
      reloadSpeed: [0.7, 0.8, 0.9, 1.0, 1.1],
      rateOfFire: [0.8, 0.9, 1.0, 1.1, 1.2],
      exclusive: 'Massive damage increase to weak points'
    }
  },
  {
    id: 'killer7',
    name: 'Killer7',
    nameCn: '杀手7',
    type: 'magnum',
    power: 20.0,
    speed: 1.0,
    reload: 0.9,
    capacity: 7,
    description: 'A semi-automatic magnum with excellent balance of power and fire rate.',
    descriptionCn: '一把半自动马格南手枪，威力和射速平衡出色。',
    location: 'Purchase from the Merchant for 77,700 ptas (available from Chapter 11)',
    locationCn: '以77,700比塞塔从商人处购买（第11章起可用）',
    upgrades: {
      power: [20.0, 24.0, 28.0, 32.0, 36.0],
      capacity: [7, 9, 11, 13, 15],
      reloadSpeed: [0.9, 1.0, 1.1, 1.2, 1.3],
      rateOfFire: [1.0, 1.1, 1.2, 1.3, 1.4],
      exclusive: 'Critical hit damage boost'
    }
  },
  {
    id: 'handcannon',
    name: 'Handcannon',
    nameCn: '手炮',
    type: 'magnum',
    power: 12.0,
    speed: 0.8,
    reload: 0.7,
    capacity: 5,
    description: 'An unlockable magnum with devastating power. Can get infinite ammo.',
    descriptionCn: '一把可解锁的马格南手枪，威力惊人。可获得无限弹药。',
    location: 'Beat Professional without bonus weapons, or get S Rank on all Mercenaries stages',
    locationCn: '不使用奖励武器通关专业难度，或在佣兵模式所有关卡获得S级评价',
    upgrades: {
      power: [12.0, 15.0, 18.0, 21.0, 24.0],
      capacity: [5, 7, 9, 11, 15],
      reloadSpeed: [0.7, 0.8, 0.9, 1.0, 1.1],
      rateOfFire: [0.8, 0.9, 1.0, 1.1, 1.2],
      exclusive: 'Infinite ammo when fully upgraded'
    }
  },

  // Melee
  {
    id: 'combat-knife',
    name: 'Combat Knife',
    nameCn: '战斗刀',
    type: 'melee',
    power: 1.0,
    speed: 1.0,
    reload: null,
    capacity: null,
    description: 'Your standard combat knife. Useful for parrying and melee attacks.',
    descriptionCn: '你的标准战斗刀。用于格挡和近战攻击。',
    location: 'Unlocked by default at the start of the game',
    locationCn: '游戏开始时默认解锁',
    upgrades: {
      durability: [1.0, 1.2, 1.4, 1.6, 2.0],
      attackPower: [1.0, 1.1, 1.2, 1.3, 1.5],
      exclusive: 'Increased parry window'
    }
  },
  {
    id: 'boot-knife',
    name: 'Boot Knife',
    nameCn: '靴刀',
    type: 'melee',
    power: 0.8,
    speed: 1.2,
    reload: null,
    capacity: null,
    description: 'A small knife found while exploring. Less durable but faster than Combat Knife.',
    descriptionCn: '探索时找到的小刀。耐久度低但速度比战斗刀快。',
    location: 'Found abundantly while exploring throughout the game',
    locationCn: '在游戏过程中探索时大量发现',
    upgrades: null
  },
  {
    id: 'kitchen-knife',
    name: 'Kitchen Knife',
    nameCn: '菜刀',
    type: 'melee',
    power: 0.7,
    speed: 1.0,
    reload: null,
    capacity: null,
    description: 'A basic kitchen knife. Low durability but gets the job done.',
    descriptionCn: '一把普通的菜刀。耐久度低但能应付基本需求。',
    location: 'Found abundantly while exploring throughout the game',
    locationCn: '在游戏过程中探索时大量发现',
    upgrades: null
  },
  {
    id: 'fighting-knife',
    name: 'Fighting Knife',
    nameCn: '格斗刀',
    type: 'melee',
    power: 1.2,
    speed: 1.1,
    reload: null,
    capacity: null,
    description: 'A powerful knife obtained from defeating Krauser. Excellent for combat.',
    descriptionCn: '击败克劳瑟后获得的强力刀具。战斗性能出色。',
    location: 'Defeat Krauser (Transformed) at the end of Chapter 13',
    locationCn: '在第13章末尾击败变异克劳瑟',
    upgrades: {
      durability: [1.0, 1.2, 1.4, 1.6, 2.0],
      attackPower: [1.2, 1.4, 1.6, 1.8, 2.0],
      exclusive: 'Increased damage to Plaga'
    }
  },
  {
    id: 'primal-knife',
    name: 'Primal Knife',
    nameCn: '原始刀',
    type: 'melee',
    power: 1.5,
    speed: 1.0,
    reload: null,
    capacity: null,
    description: 'An ancient knife with infinite durability when fully upgraded.',
    descriptionCn: '一把古老的刀具，完全升级后拥有无限耐久度。',
    location: 'Find and destroy all 16 Clockwork Castellans',
    locationCn: '找到并摧毁所有16个发条城堡人',
    upgrades: {
      durability: [1.0, 1.5, 2.0, 2.5, 999],
      attackPower: [1.5, 1.7, 1.9, 2.1, 2.5],
      exclusive: 'Infinite durability'
    }
  },

  // Special
  {
    id: 'rocket-launcher',
    name: 'Rocket Launcher',
    nameCn: '火箭筒',
    type: 'special',
    power: 999,
    speed: 0.5,
    reload: null,
    capacity: 1,
    description: 'A single-use rocket launcher. Devastating damage but expensive and disposable.',
    descriptionCn: '一次性火箭筒。伤害惊人但价格昂贵且用完即弃。',
    location: 'Purchase from the Merchant for 80,000 ptas (available from Chapter 5)',
    locationCn: '以80,000比塞塔从商人处购买（第5章起可用）',
    upgrades: null
  },
  {
    id: 'infinite-rocket-launcher',
    name: 'Infinite Rocket Launcher',
    nameCn: '无限火箭筒',
    type: 'special',
    power: 999,
    speed: 0.5,
    reload: null,
    capacity: 999,
    description: 'A rocket launcher with infinite ammo. The ultimate weapon for chaos.',
    descriptionCn: '拥有无限弹药的火箭筒。制造混乱的终极武器。',
    location: 'Purchase from the Merchant in New Game Plus for 2,000,000 ptas',
    locationCn: '在二周目中以2,000,000比塞塔从商人处购买',
    upgrades: null
  },
  {
    id: 'bolt-thrower',
    name: 'Bolt Thrower',
    nameCn: '弩箭发射器',
    type: 'special',
    power: 1.2,
    speed: 0.8,
    reload: 1.0,
    capacity: 3,
    description: 'A crossbow that fires retrievable bolts. Silent and ammo-efficient.',
    descriptionCn: '一把可回收弩箭的弩。静音且节省弹药。',
    location: 'Purchase from the Merchant for 10,000 ptas (available from Chapter 2)',
    locationCn: '以10,000比塞塔从商人处购买（第2章起可用）',
    upgrades: {
      power: [1.2, 1.5, 1.8, 2.1, 2.4],
      capacity: [3, 4, 5, 6, 7],
      reloadSpeed: [1.0, 1.1, 1.2, 1.3, 1.4],
      rateOfFire: [0.8, 0.9, 1.0, 1.1, 1.2],
      exclusive: 'Explosive bolts'
    }
  }
];

// Weapon type definitions
export const weaponTypes = {
  handgun: {
    name: 'Handgun',
    nameCn: '手枪',
    description: 'Reliable sidearms with balanced stats'
  },
  shotgun: {
    name: 'Shotgun',
    nameCn: '霰弹枪',
    description: 'Powerful close-range weapons'
  },
  rifle: {
    name: 'Rifle',
    nameCn: '步枪',
    description: 'Long-range precision weapons'
  },
  smg: {
    name: 'SMG',
    nameCn: '冲锋枪',
    description: 'High fire rate automatic weapons'
  },
  magnum: {
    name: 'Magnum',
    nameCn: '马格南',
    description: 'High-power handguns'
  },
  melee: {
    name: 'Melee',
    nameCn: '近战',
    description: 'Close combat weapons'
  },
  special: {
    name: 'Special',
    nameCn: '特殊武器',
    description: 'Unique and powerful weapons'
  }
};

// Helper function to get weapons by type
export const getWeaponsByType = (type) => {
  return weapons.filter(weapon => weapon.type === type);
};

// Helper function to get weapon by ID
export const getWeaponById = (id) => {
  return weapons.find(weapon => weapon.id === id);
};

// Helper function to search weapons
export const searchWeapons = (query) => {
  const lowerQuery = query.toLowerCase();
  return weapons.filter(weapon => 
    weapon.name.toLowerCase().includes(lowerQuery) ||
    weapon.nameCn.includes(query) ||
    weapon.description.toLowerCase().includes(lowerQuery)
  );
};
