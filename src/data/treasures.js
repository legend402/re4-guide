// RE4 Remake Treasures Data
// Contains 50+ major treasures from all chapters

export const treasures = [
  // === VILLAGE AREA TREASURES (Chapters 1-6) ===
  
  // Chapter 1 - Village Square
  {
    id: "velvet_blue_1",
    name: "Velvet Blue",
    nameCn: "天鹅绒蓝",
    chapter: 1,
    location: "Village Square",
    locationCn: "村庄广场",
    baseValue: 2500,
    description: "A blue gemstone with a velvety luster. Can be sold to the Merchant.",
    descriptionCn: "一颗带有天鹅绒光泽的蓝色宝石。可以卖给商人。",
    gemSlots: null
  },
  {
    id: "ruby_1",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 1,
    location: "Village Square",
    locationCn: "村庄广场",
    baseValue: 3000,
    description: "A precious red gemstone. Valuable when sold to the Merchant.",
    descriptionCn: "一颗珍贵的红色宝石。卖给商人很有价值。",
    gemSlots: null
  },
  
  // Chapter 2 - Farm
  {
    id: "pearl_pendant_1",
    name: "Pearl Pendant",
    nameCn: "珍珠吊坠",
    chapter: 2,
    location: "Farm",
    locationCn: "农场",
    baseValue: 5000,
    description: "An elegant pendant adorned with a pearl. Hanging from the windmill.",
    descriptionCn: "一个装饰着珍珠的优雅吊坠。挂在风车上。",
    gemSlots: null
  },
  {
    id: "flagon",
    name: "Flagon",
    nameCn: "酒壶",
    chapter: 2,
    location: "Farm",
    locationCn: "农场",
    baseValue: 4000,
    description: "A decorative flagon that can be inlaid with gems to increase its value.",
    descriptionCn: "一个装饰性的酒壶，可以镶嵌宝石来增加价值。",
    gemSlots: {
      circle: 2,
      square: 0
    }
  },
  {
    id: "ruby_2",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 2,
    location: "Farm",
    locationCn: "农场",
    baseValue: 3000,
    description: "A precious red gemstone found in the farm shed.",
    descriptionCn: "在农场棚屋发现的珍贵红色宝石。",
    gemSlots: null
  },
  
  // Chapter 3 - Abandoned Factory
  {
    id: "sapphire_1",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 3,
    location: "Abandoned Factory",
    locationCn: "废弃工厂",
    baseValue: 4000,
    description: "A blue gemstone found inside the kiln.",
    descriptionCn: "在窑炉内发现的蓝色宝石。",
    gemSlots: null
  },
  {
    id: "elegant_mask",
    name: "Elegant Mask",
    nameCn: "优雅面具",
    chapter: 3,
    location: "Abandoned Factory",
    locationCn: "废弃工厂",
    baseValue: 5000,
    description: "An ornate mask that can be decorated with three circular gems.",
    descriptionCn: "一个华丽的面具，可以用三颗圆形宝石装饰。",
    gemSlots: {
      circle: 3,
      square: 0
    }
  },
  {
    id: "sapphire_2",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 3,
    location: "Abandoned Factory",
    locationCn: "废弃工厂",
    baseValue: 4000,
    description: "Found in a chest in the western corner of the factory.",
    descriptionCn: "在工厂西角的宝箱中发现。",
    gemSlots: null
  },
  {
    id: "vintage_compass",
    name: "Vintage Compass",
    nameCn: "复古指南针",
    chapter: 3,
    location: "Abandoned Factory",
    locationCn: "废弃工厂",
    baseValue: 8000,
    description: "An antique compass in a locked drawer.",
    descriptionCn: "上锁抽屉里的古董指南针。",
    gemSlots: null
  },
  
  // Chapter 4 - Valley & Chief's Manor
  {
    id: "ruby_3",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 4,
    location: "Valley",
    locationCn: "山谷",
    baseValue: 3000,
    description: "Found in the northeastern corner of the valley.",
    descriptionCn: "在山谷东北角发现。",
    gemSlots: null
  },
  {
    id: "sapphire_3",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 4,
    location: "Outside Chief's Manor",
    locationCn: "村长庄园外",
    baseValue: 4000,
    description: "Hanging from a tree outside the manor.",
    descriptionCn: "挂在庄园外的树上。",
    gemSlots: null
  },
  {
    id: "pearl_pendant_2",
    name: "Pearl Pendant",
    nameCn: "珍珠吊坠",
    chapter: 4,
    location: "Outside Chief's Manor",
    locationCn: "村长庄园外",
    baseValue: 5000,
    description: "Found hanging above a well near the manor.",
    descriptionCn: "在庄园附近的井上方发现。",
    gemSlots: null
  },
  {
    id: "emerald_1",
    name: "Emerald",
    nameCn: "祖母绿",
    chapter: 4,
    location: "Outside Chief's Manor",
    locationCn: "村长庄园外",
    baseValue: 5000,
    description: "Dropped by the Chainsaw Man enemy.",
    descriptionCn: "电锯男敌人掉落。",
    gemSlots: null
  },
  {
    id: "ruby_4",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 4,
    location: "Village Chief's Manor",
    locationCn: "村庄长庄园",
    baseValue: 3000,
    description: "Found in a drawer at the entrance.",
    descriptionCn: "在入口处的抽屉中发现。",
    gemSlots: null
  },
  
  // Chapter 5 - Town Hall & Church
  {
    id: "velvet_blue_2",
    name: "Velvet Blue",
    nameCn: "天鹅绒蓝",
    chapter: 5,
    location: "Town Hall",
    locationCn: "市政厅",
    baseValue: 2500,
    description: "Hanging from the ceiling of Town Hall.",
    descriptionCn: "挂在市政厅的天花板上。",
    gemSlots: null
  },
  {
    id: "elegant_headdress_1",
    name: "Elegant Headdress",
    nameCn: "优雅头饰",
    chapter: 5,
    location: "Church",
    locationCn: "教堂",
    baseValue: 7000,
    description: "Found behind the church building.",
    descriptionCn: "在教堂建筑后面发现。",
    gemSlots: null
  },
  {
    id: "ruby_5",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 5,
    location: "Quarry",
    locationCn: "采石场",
    baseValue: 3000,
    description: "Hanging from a rope in the quarry.",
    descriptionCn: "挂在采石场的绳子上。",
    gemSlots: null
  },
  {
    id: "brass_pocket_watch",
    name: "Brass Pocket Watch",
    nameCn: "黄铜怀表",
    chapter: 5,
    location: "Quarry",
    locationCn: "采石场",
    baseValue: 8000,
    description: "Found in a chest near the Merchant.",
    descriptionCn: "在商人附近的宝箱中发现。",
    gemSlots: null
  },
  {
    id: "antique_pipe",
    name: "Antique Pipe",
    nameCn: "古董烟斗",
    chapter: 5,
    location: "Farm",
    locationCn: "农场",
    baseValue: 7000,
    description: "Found behind the north wall of the farm.",
    descriptionCn: "在农场北墙后面发现。",
    gemSlots: null
  },
  
  // Chapter 6 - Lake Area
  {
    id: "alexandrite_1",
    name: "Alexandrite",
    nameCn: "亚历山大石",
    chapter: 6,
    location: "Lake",
    locationCn: "湖泊",
    baseValue: 6000,
    description: "Found in a shipwreck in the middle of the lake.",
    descriptionCn: "在湖中央的沉船中发现。",
    gemSlots: null
  },
  {
    id: "velvet_blue_3",
    name: "Velvet Blue",
    nameCn: "天鹅绒蓝",
    chapter: 6,
    location: "Lake",
    locationCn: "湖泊",
    baseValue: 2500,
    description: "Found on the east side of the lake.",
    descriptionCn: "在湖的东侧发现。",
    gemSlots: null
  },
  {
    id: "depraved_idol_1",
    name: "Depraved Idol",
    nameCn: "堕落偶像",
    chapter: 6,
    location: "Lake",
    locationCn: "湖泊",
    baseValue: 15000,
    description: "Reward for completing the Hexagonal Puzzle.",
    descriptionCn: "完成六边形谜题的奖励。",
    gemSlots: null
  },
  {
    id: "splendid_bangle",
    name: "Splendid Bangle",
    nameCn: "华丽手镯",
    chapter: 6,
    location: "Lake",
    locationCn: "湖泊",
    baseValue: 4000,
    description: "Found at a wayshrine in the southwest.",
    descriptionCn: "在西南方的神殿中发现。",
    gemSlots: {
      circle: 0,
      square: 2
    }
  },
  {
    id: "pearl_bangle_1",
    name: "Pearl Bangle",
    nameCn: "珍珠手镯",
    chapter: 6,
    location: "Lakeside Settlement",
    locationCn: "湖边定居点",
    baseValue: 12000,
    description: "Found at a wayshrine in the settlement.",
    descriptionCn: "在定居点的神殿中发现。",
    gemSlots: null
  },
  {
    id: "gold_bar_1",
    name: "Gold Bar",
    nameCn: "金条",
    chapter: 6,
    location: "Lakeside Settlement",
    locationCn: "湖边定居点",
    baseValue: 10000,
    description: "Found in a locked chest in a cabin.",
    descriptionCn: "在小屋的上锁宝箱中发现。",
    gemSlots: null
  },
  {
    id: "red_gemstone_ring",
    name: "Red Gemstone Ring",
    nameCn: "红宝石戒指",
    chapter: 6,
    location: "Lakeside Settlement",
    locationCn: "湖边定居点",
    baseValue: 6000,
    description: "Found in the basement of a building.",
    descriptionCn: "在建筑的地下室发现。",
    gemSlots: null
  },
  {
    id: "ruby_6",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 6,
    location: "Small Cave Shrine",
    locationCn: "小型洞穴神殿",
    baseValue: 3000,
    description: "Found after completing the shrine puzzle.",
    descriptionCn: "完成神殿谜题后发现。",
    gemSlots: null
  },
  {
    id: "velvet_blue_4",
    name: "Velvet Blue",
    nameCn: "天鹅绒蓝",
    chapter: 6,
    location: "Large Cave Shrine",
    locationCn: "大型洞穴神殿",
    baseValue: 2500,
    description: "Hanging from the ceiling of the shrine.",
    descriptionCn: "挂在神殿的天花板上。",
    gemSlots: null
  },
  {
    id: "butterfly_lamp_1",
    name: "Butterfly Lamp",
    nameCn: "蝴蝶灯",
    chapter: 6,
    location: "Quarry",
    locationCn: "采石场",
    baseValue: 6000,
    description: "Found at a wayshrine in the quarry.",
    descriptionCn: "在采石场的神殿中发现。",
    gemSlots: {
      circle: 3,
      square: 0
    }
  },
  {
    id: "yellow_diamond_1",
    name: "Yellow Diamond",
    nameCn: "黄钻",
    chapter: 6,
    location: "Quarry",
    locationCn: "采石场",
    baseValue: 7000,
    description: "Dropped by El Gigante boss.",
    descriptionCn: "巨人BOSS掉落。",
    gemSlots: null
  },
  {
    id: "yellow_diamond_2",
    name: "Yellow Diamond",
    nameCn: "黄钻",
    chapter: 6,
    location: "Church",
    locationCn: "教堂",
    baseValue: 7000,
    description: "Found in a locked chest in the church.",
    descriptionCn: "在教堂的上锁宝箱中发现。",
    gemSlots: null
  },
  {
    id: "elegant_bangle_1",
    name: "Elegant Bangle",
    nameCn: "优雅手镯",
    chapter: 6,
    location: "Village Square",
    locationCn: "村庄广场",
    baseValue: 5000,
    description: "Found in a blue chest in the village square.",
    descriptionCn: "在村庄广场的蓝色宝箱中发现。",
    gemSlots: {
      circle: 2,
      square: 0
    }
  },
  {
    id: "antique_camera",
    name: "Antique Camera",
    nameCn: "古董相机",
    chapter: 6,
    location: "Village Chief's Manor Attic",
    locationCn: "村庄长庄园阁楼",
    baseValue: 10000,
    description: "Found on top of a drawer in the attic.",
    descriptionCn: "在阁楼的抽屉顶部发现。",
    gemSlots: null
  },
  {
    id: "chalice_of_atonement",
    name: "Chalice of Atonement",
    nameCn: "赎罪圣杯",
    chapter: 6,
    location: "Checkpoint",
    locationCn: "检查站",
    baseValue: 7000,
    description: "Found in a chest in a cabin at the checkpoint.",
    descriptionCn: "在检查站小屋的宝箱中发现。",
    gemSlots: {
      circle: 0,
      square: 3
    }
  },
  {
    id: "elegant_headdress_2",
    name: "Elegant Headdress",
    nameCn: "优雅头饰",
    chapter: 6,
    location: "Checkpoint",
    locationCn: "检查站",
    baseValue: 7000,
    description: "Found at a wayshrine in the southwest.",
    descriptionCn: "在西南方的神殿中发现。",
    gemSlots: null
  },
  {
    id: "mendez_false_eye",
    name: "Mendez's False Eye",
    nameCn: "门德斯的义眼",
    chapter: 6,
    location: "Slaughterhouse",
    locationCn: "屠宰场",
    baseValue: 12000,
    description: "Dropped by Chief Mendez after defeating him.",
    descriptionCn: "击败村长门德斯后掉落。",
    gemSlots: null
  },
  {
    id: "emerald_2",
    name: "Emerald",
    nameCn: "祖母绿",
    chapter: 6,
    location: "Outside Castle",
    locationCn: "城堡外",
    baseValue: 5000,
    description: "Hanging from a tree outside the castle.",
    descriptionCn: "挂在城堡外的树上。",
    gemSlots: null
  },
  
  // === CASTLE AREA TREASURES (Chapters 7-12) ===
  
  // Chapter 7 - Castle Entrance
  {
    id: "vintage_compass_2",
    name: "Vintage Compass",
    nameCn: "复古指南针",
    chapter: 7,
    location: "Castle Entrance",
    locationCn: "城堡入口",
    baseValue: 8000,
    description: "Found behind the Merchant at the castle entrance.",
    descriptionCn: "在城堡入口商人后面发现。",
    gemSlots: null
  },
  {
    id: "elegant_bangle_2",
    name: "Elegant Bangle",
    nameCn: "优雅手镯",
    chapter: 7,
    location: "Castle Gate",
    locationCn: "城堡大门",
    baseValue: 5000,
    description: "Found under the turret at the castle gate.",
    descriptionCn: "在城堡大门的炮塔下发现。",
    gemSlots: {
      circle: 2,
      square: 0
    }
  },
  
  // Chapter 8 - Audience Chamber & Treasury
  {
    id: "elegant_perfume_bottle_1",
    name: "Elegant Perfume Bottle",
    nameCn: "优雅香水瓶",
    chapter: 8,
    location: "Audience Chamber",
    locationCn: "觐见室",
    baseValue: 10000,
    description: "Found in the southeast corner of the audience chamber.",
    descriptionCn: "在觐见室的东南角发现。",
    gemSlots: null
  },
  {
    id: "ruby_7",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 8,
    location: "Audience Chamber",
    locationCn: "觐见室",
    baseValue: 3000,
    description: "Hanging from the ceiling of the audience chamber.",
    descriptionCn: "挂在觐见室的天花板上。",
    gemSlots: null
  },
  {
    id: "golden_hourglass",
    name: "Golden Hourglass",
    nameCn: "黄金沙漏",
    chapter: 8,
    location: "Audience Chamber",
    locationCn: "觐见室",
    baseValue: 10000,
    description: "Found after dropping down the hole in the audience chamber.",
    descriptionCn: "从觐见室的洞口跳下后发现。",
    gemSlots: null
  },
  {
    id: "spinel",
    name: "Spinel",
    nameCn: "尖晶石",
    chapter: 8,
    location: "Treasury Hall",
    locationCn: "宝库大厅",
    baseValue: 3000,
    description: "Found on a shelf in the treasury hall.",
    descriptionCn: "在宝库大厅的架子上发现。",
    gemSlots: null
  },
  {
    id: "gold_bangle",
    name: "Gold Bangle",
    nameCn: "金手镯",
    chapter: 8,
    location: "Treasury Hall",
    locationCn: "宝库大厅",
    baseValue: 9800,
    description: "Found on a counter in the treasury hall.",
    descriptionCn: "在宝库大厅的柜台上发现。",
    gemSlots: null
  },
  {
    id: "mirror_with_pearls_rubies",
    name: "Mirror with Pearls & Rubies",
    nameCn: "珍珠红宝石镜子",
    chapter: 8,
    location: "Wine Cellar",
    locationCn: "酒窖",
    baseValue: 10000,
    description: "Found behind the Red Priest in the wine cellar.",
    descriptionCn: "在酒窖的红衣教士后面发现。",
    gemSlots: null
  },
  {
    id: "extravagant_clock",
    name: "Extravagant Clock",
    nameCn: "奢华时钟",
    chapter: 8,
    location: "Bindery",
    locationCn: "装订室",
    baseValue: 9000,
    description: "Found in a chest near the fireplace in the bindery.",
    descriptionCn: "在装订室壁炉附近的宝箱中发现。",
    gemSlots: {
      circle: 1,
      square: 1
    }
  },
  {
    id: "brass_pocket_watch_2",
    name: "Brass Pocket Watch",
    nameCn: "黄铜怀表",
    chapter: 8,
    location: "Bindery",
    locationCn: "装订室",
    baseValue: 8000,
    description: "Found in a locked drawer in the bindery.",
    descriptionCn: "在装订室的上锁抽屉中发现。",
    gemSlots: null
  },
  
  // Chapter 9 - Castle Battlements & Courtyard
  {
    id: "ornate_necklace",
    name: "Ornate Necklace",
    nameCn: "华丽项链",
    chapter: 9,
    location: "Castle Battlements",
    locationCn: "城堡城垛",
    baseValue: 11000,
    description: "Found near the Merchant shop on the battlements.",
    descriptionCn: "在城垛的商店附近发现。",
    gemSlots: {
      circle: 2,
      square: 2
    }
  },
  {
    id: "emerald_3",
    name: "Emerald",
    nameCn: "祖母绿",
    chapter: 9,
    location: "Castle Battlements",
    locationCn: "城堡城垛",
    baseValue: 5000,
    description: "Dropped by El Gigante on the battlements.",
    descriptionCn: "城垛上的巨人掉落。",
    gemSlots: null
  },
  {
    id: "ruby_8",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 9,
    location: "Castle Battlements",
    locationCn: "城堡城垛",
    baseValue: 3000,
    description: "Found on the ceiling of the third tower.",
    descriptionCn: "在第三座塔的天花板上发现。",
    gemSlots: null
  },
  {
    id: "elegant_chessboard",
    name: "Elegant Chessboard",
    nameCn: "优雅棋盘",
    chapter: 9,
    location: "Courtyard",
    locationCn: "庭院",
    baseValue: 13000,
    description: "Found on the east side of the courtyard.",
    descriptionCn: "在庭院的东侧发现。",
    gemSlots: null
  },
  {
    id: "depraved_idol_2",
    name: "Depraved Idol",
    nameCn: "堕落偶像",
    chapter: 9,
    location: "Wine Cellar",
    locationCn: "酒窖",
    baseValue: 15000,
    description: "Found after completing the maze in the wine cellar.",
    descriptionCn: "完成酒窖迷宫后发现。",
    gemSlots: null
  },
  
  // Chapter 10 - Grand Hall & Gallery
  {
    id: "alexandrite_2",
    name: "Alexandrite",
    nameCn: "亚历山大石",
    chapter: 10,
    location: "Grand Hall",
    locationCn: "大厅",
    baseValue: 6000,
    description: "Held by a statue in the grand hall.",
    descriptionCn: "由大厅中的雕像持有。",
    gemSlots: null
  },
  {
    id: "butterfly_lamp_2",
    name: "Butterfly Lamp",
    nameCn: "蝴蝶灯",
    chapter: 10,
    location: "Grand Hall",
    locationCn: "大厅",
    baseValue: 6000,
    description: "Found in a Square Lock Box in the grand hall.",
    descriptionCn: "在大厅的方形锁盒中发现。",
    gemSlots: {
      circle: 3,
      square: 0
    }
  },
  {
    id: "yellow_diamond_3",
    name: "Yellow Diamond",
    nameCn: "黄钻",
    chapter: 10,
    location: "Gallery",
    locationCn: "画廊",
    baseValue: 7000,
    description: "Found in a chest between paintings in the gallery.",
    descriptionCn: "在画廊画作之间的宝箱中发现。",
    gemSlots: null
  },
  {
    id: "gold_bar_2",
    name: "Gold Bar",
    nameCn: "金条",
    chapter: 10,
    location: "Audience Chamber",
    locationCn: "觐见室",
    baseValue: 10000,
    description: "Found in the Merchant's room.",
    descriptionCn: "在商人的房间中发现。",
    gemSlots: null
  },
  {
    id: "justitia_statue",
    name: "Justitia Statue",
    nameCn: "正义女神雕像",
    chapter: 10,
    location: "Audience Chamber",
    locationCn: "觐见室",
    baseValue: 12000,
    description: "Found in a Square Lock Box in the audience chamber.",
    descriptionCn: "在觐见室的方形锁盒中发现。",
    gemSlots: null
  },
  {
    id: "elegant_perfume_bottle_2",
    name: "Elegant Perfume Bottle",
    nameCn: "优雅香水瓶",
    chapter: 10,
    location: "Library",
    locationCn: "图书馆",
    baseValue: 10000,
    description: "Found while playing as Ashley in the library.",
    descriptionCn: "扮演艾什莉时在图书馆中发现。",
    gemSlots: null
  },
  {
    id: "sapphire_4",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 10,
    location: "Library",
    locationCn: "图书馆",
    baseValue: 4000,
    description: "Found on the north side of the library.",
    descriptionCn: "在图书馆的北侧发现。",
    gemSlots: null
  },
  {
    id: "emerald_4",
    name: "Emerald",
    nameCn: "祖母绿",
    chapter: 10,
    location: "Mausoleum",
    locationCn: "陵墓",
    baseValue: 5000,
    description: "Found behind the door in the mausoleum.",
    descriptionCn: "在陵墓的门后发现。",
    gemSlots: null
  },
  {
    id: "golden_lynx",
    name: "Golden Lynx",
    nameCn: "黄金猞猁",
    chapter: 10,
    location: "Library",
    locationCn: "图书馆",
    baseValue: 15000,
    description: "Found in a Square Lock Box in the library.",
    descriptionCn: "在图书馆的方形锁盒中发现。",
    gemSlots: {
      circle: 2,
      square: 1
    }
  },
  
  // Chapter 11 - Ballroom & Depths
  {
    id: "ruby_9",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 11,
    location: "Ballroom",
    locationCn: "舞厅",
    baseValue: 3000,
    description: "Found behind the rubble in the ballroom.",
    descriptionCn: "在舞厅的瓦砾后面发现。",
    gemSlots: null
  },
  {
    id: "ornate_beetle",
    name: "Ornate Beetle",
    nameCn: "华丽甲虫",
    chapter: 11,
    location: "Depths",
    locationCn: "深处",
    baseValue: 12000,
    description: "Found in the depths area of the castle.",
    descriptionCn: "在城堡的深处区域发现。",
    gemSlots: null
  },
  {
    id: "corrupt_ruby",
    name: "Corrupt Ruby",
    nameCn: "腐败红宝石",
    chapter: 11,
    location: "Depths",
    locationCn: "深处",
    baseValue: 11000,
    description: "A corrupted ruby found in the depths.",
    descriptionCn: "在深处发现的腐败红宝石。",
    gemSlots: null
  },
  {
    id: "illuminados_pendant_1",
    name: "Illuminados Pendant",
    nameCn: "光明教团吊坠",
    chapter: 11,
    location: "Depths",
    locationCn: "深处",
    baseValue: 12000,
    description: "A pendant bearing the Los Illuminados symbol.",
    descriptionCn: "带有光明教团标志的吊坠。",
    gemSlots: null
  },
  
  // Chapter 12 - Clock Tower & Specimen Storage
  {
    id: "elegant_crown",
    name: "Elegant Crown",
    nameCn: "优雅皇冠",
    chapter: 12,
    location: "Throne Room",
    locationCn: "王座室",
    baseValue: 19000,
    description: "A magnificent crown that can hold 5 gems. Most valuable combinable treasure.",
    descriptionCn: "一顶可以镶嵌5颗宝石的宏伟皇冠。最有价值的可组合宝物。",
    gemSlots: {
      circle: 2,
      square: 3
    }
  },
  {
    id: "royal_salazar",
    name: "Royal Salazar",
    nameCn: "萨拉查皇家",
    chapter: 12,
    location: "Clock Tower",
    locationCn: "钟楼",
    baseValue: 17000,
    description: "A royal treasure from the Salazar family.",
    descriptionCn: "来自萨拉查家族的皇家宝物。",
    gemSlots: null
  },
  {
    id: "golden_egg",
    name: "Golden Egg",
    nameCn: "金蛋",
    chapter: 12,
    location: "Specimen Storage",
    locationCn: "标本储藏室",
    baseValue: 9000,
    description: "A rare golden egg found in specimen storage.",
    descriptionCn: "在标本储藏室发现的稀有金蛋。",
    gemSlots: null
  },
  {
    id: "pearl_pendant_3",
    name: "Pearl Pendant",
    nameCn: "珍珠吊坠",
    chapter: 12,
    location: "Specimen Storage",
    locationCn: "标本储藏室",
    baseValue: 5000,
    description: "Found in the specimen storage area.",
    descriptionCn: "在标本储藏室区域发现。",
    gemSlots: null
  },
  
  // === ISLAND AREA TREASURES (Chapters 13-16) ===
  
  // Chapter 13 - Wharf & Dock
  {
    id: "pearl_bangle_2",
    name: "Pearl Bangle",
    nameCn: "珍珠手镯",
    chapter: 13,
    location: "Wharf",
    locationCn: "码头",
    baseValue: 12000,
    description: "Found at the wharf area.",
    descriptionCn: "在码头区域发现。",
    gemSlots: null
  },
  {
    id: "velvet_blue_5",
    name: "Velvet Blue",
    nameCn: "天鹅绒蓝",
    chapter: 13,
    location: "Wharf",
    locationCn: "码头",
    baseValue: 2500,
    description: "Found hanging at the wharf.",
    descriptionCn: "在码头悬挂发现。",
    gemSlots: null
  },
  {
    id: "ruby_10",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 13,
    location: "Dock",
    locationCn: "船坞",
    baseValue: 3000,
    description: "Found in the dock area.",
    descriptionCn: "在船坞区域发现。",
    gemSlots: null
  },
  {
    id: "sapphire_5",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 13,
    location: "Comms Building",
    locationCn: "通讯大楼",
    baseValue: 4000,
    description: "Found in the communications building.",
    descriptionCn: "在通讯大楼中发现。",
    gemSlots: null
  },
  {
    id: "alexandrite_3",
    name: "Alexandrite",
    nameCn: "亚历山大石",
    chapter: 13,
    location: "Laboratory",
    locationCn: "实验室",
    baseValue: 6000,
    description: "Found in the laboratory area.",
    descriptionCn: "在实验室区域发现。",
    gemSlots: null
  },
  {
    id: "emerald_5",
    name: "Emerald",
    nameCn: "祖母绿",
    chapter: 13,
    location: "Incubation Lab",
    locationCn: "孵化实验室",
    baseValue: 5000,
    description: "Found in the incubation laboratory.",
    descriptionCn: "在孵化实验室中发现。",
    gemSlots: null
  },
  {
    id: "yellow_diamond_4",
    name: "Yellow Diamond",
    nameCn: "黄钻",
    chapter: 13,
    location: "Waste Disposal",
    locationCn: "废物处理",
    baseValue: 7000,
    description: "Found in the waste disposal area.",
    descriptionCn: "在废物处理区域发现。",
    gemSlots: null
  },
  
  // Chapter 14 - Campsite & Amber Storeroom
  {
    id: "ruby_11",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 14,
    location: "Campsite",
    locationCn: "营地",
    baseValue: 3000,
    description: "Found at the campsite.",
    descriptionCn: "在营地发现。",
    gemSlots: null
  },
  {
    id: "sapphire_6",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 14,
    location: "Amber Storeroom",
    locationCn: "琥珀储藏室",
    baseValue: 4000,
    description: "Found in the amber storeroom.",
    descriptionCn: "在琥珀储藏室发现。",
    gemSlots: null
  },
  {
    id: "emerald_6",
    name: "Emerald",
    nameCn: "祖母绿",
    chapter: 14,
    location: "Amber Storeroom",
    locationCn: "琥珀储藏室",
    baseValue: 5000,
    description: "Found among the amber in the storeroom.",
    descriptionCn: "在储藏室的琥珀中发现。",
    gemSlots: null
  },
  {
    id: "alexandrite_4",
    name: "Alexandrite",
    nameCn: "亚历山大石",
    chapter: 14,
    location: "Navigation Tower",
    locationCn: "导航塔",
    baseValue: 6000,
    description: "Found in the navigation tower.",
    descriptionCn: "在导航塔中发现。",
    gemSlots: null
  },
  {
    id: "gold_bar_3",
    name: "Gold Bar",
    nameCn: "金条",
    chapter: 14,
    location: "Cargo Depot",
    locationCn: "货物仓库",
    baseValue: 10000,
    description: "Found in the cargo depot.",
    descriptionCn: "在货物仓库发现。",
    gemSlots: null
  },
  
  // Chapter 15 - Ruins & Circuit Breaker Room
  {
    id: "velvet_blue_6",
    name: "Velvet Blue",
    nameCn: "天鹅绒蓝",
    chapter: 15,
    location: "Ruins",
    locationCn: "废墟",
    baseValue: 2500,
    description: "Found in the ruins area.",
    descriptionCn: "在废墟区域发现。",
    gemSlots: null
  },
  {
    id: "ruby_12",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 15,
    location: "Circuit Breaker Room",
    locationCn: "断路器室",
    baseValue: 3000,
    description: "Found in the circuit breaker room.",
    descriptionCn: "在断路器室发现。",
    gemSlots: null
  },
  {
    id: "sapphire_7",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 15,
    location: "Sanctuary",
    locationCn: "圣所",
    baseValue: 4000,
    description: "Found in the sanctuary area.",
    descriptionCn: "在圣所区域发现。",
    gemSlots: null
  },
  {
    id: "emerald_7",
    name: "Emerald",
    nameCn: "祖母绿",
    chapter: 15,
    location: "Control Room",
    locationCn: "控制室",
    baseValue: 5000,
    description: "Found in the control room.",
    descriptionCn: "在控制室发现。",
    gemSlots: null
  },
  {
    id: "yellow_diamond_5",
    name: "Yellow Diamond",
    nameCn: "黄钻",
    chapter: 15,
    location: "Control Room",
    locationCn: "控制室",
    baseValue: 7000,
    description: "Found in the control room.",
    descriptionCn: "在控制室发现。",
    gemSlots: null
  },
  
  // Chapter 16 - Final Area
  {
    id: "gold_bar_4",
    name: "Gold Bar",
    nameCn: "金条",
    chapter: 16,
    location: "Pylon Construction Site",
    locationCn: "塔架工地",
    baseValue: 10000,
    description: "Found at the pylon construction site.",
    descriptionCn: "在塔架工地发现。",
    gemSlots: null
  },
  {
    id: "alexandrite_5",
    name: "Alexandrite",
    nameCn: "亚历山大石",
    chapter: 16,
    location: "Pylon Construction Site",
    locationCn: "塔架工地",
    baseValue: 6000,
    description: "Found at the pylon construction site.",
    descriptionCn: "在塔架工地发现。",
    gemSlots: null
  },
  {
    id: "ruby_13",
    name: "Ruby",
    nameCn: "红宝石",
    chapter: 16,
    location: "Campsite",
    locationCn: "营地",
    baseValue: 3000,
    description: "Found at the final campsite.",
    descriptionCn: "在最后的营地发现。",
    gemSlots: null
  },
  {
    id: "sapphire_8",
    name: "Sapphire",
    nameCn: "蓝宝石",
    chapter: 16,
    location: "Cargo Depot",
    locationCn: "货物仓库",
    baseValue: 4000,
    description: "Found in the cargo depot.",
    descriptionCn: "在货物仓库发现。",
    gemSlots: null
  },
  
  // Additional Notable Treasures
  {
    id: "illuminados_pendant_2",
    name: "Illuminados Pendant",
    nameCn: "光明教团吊坠",
    chapter: 16,
    location: "Various Locations",
    locationCn: "多个位置",
    baseValue: 12000,
    description: "A pendant bearing the Los Illuminados symbol. Can be found in multiple locations.",
    descriptionCn: "带有光明教团标志的吊坠。可以在多个位置找到。",
    gemSlots: null
  },
  {
    id: "royal_mask",
    name: "Royal Mask",
    nameCn: "皇家面具",
    chapter: 11,
    location: "Throne Room",
    locationCn: "王座室",
    baseValue: 16000,
    description: "A royal mask from the Salazar family collection.",
    descriptionCn: "来自萨拉查家族收藏的皇家面具。",
    gemSlots: null
  },
  {
    id: "diamond",
    name: "Diamond",
    nameCn: "钻石",
    chapter: 10,
    location: "Grand Hall",
    locationCn: "大厅",
    baseValue: 9000,
    description: "A brilliant diamond found in the castle.",
    descriptionCn: "在城堡中发现的璀璨钻石。",
    gemSlots: null
  }
];

// Helper function to get treasures by chapter
export const getTreasuresByChapter = (chapter) => {
  return treasures.filter(treasure => treasure.chapter === chapter);
};

// Helper function to get combinable treasures (with gem slots)
export const getCombinableTreasures = () => {
  return treasures.filter(treasure => treasure.gemSlots !== null);
};

// Helper function to get treasures by location
export const getTreasuresByLocation = (location) => {
  return treasures.filter(treasure => 
    treasure.location.toLowerCase().includes(location.toLowerCase())
  );
};

// Helper function to calculate total base value
export const getTotalBaseValue = () => {
  return treasures.reduce((total, treasure) => total + treasure.baseValue, 0);
};

// Treasure categories
export const treasureCategories = {
  gems: ['Ruby', 'Sapphire', 'Emerald', 'Diamond', 'Alexandrite', 'Spinel', 'Velvet Blue', 'Yellow Diamond', 'Corrupt Ruby'],
  combinable: ['Flagon', 'Elegant Mask', 'Butterfly Lamp', 'Elegant Bangle', 'Splendid Bangle', 
               'Chalice of Atonement', 'Ornate Necklace', 'Extravagant Clock', 'Golden Lynx', 'Elegant Crown'],
  valuables: ['Gold Bar', 'Pearl Pendant', 'Pearl Bangle', 'Vintage Compass', 'Brass Pocket Watch', 
              'Antique Pipe', 'Antique Camera', 'Elegant Headdress', 'Elegant Chessboard'],
  special: ['Mendez\'s False Eye', 'Depraved Idol', 'Golden Egg', 'Royal Mask', 'Justitia Statue']
};
