// RE4 Remake Merchant Requests Data
// 19 requests across all chapters - optional side missions rewarding Spinels

export const requests = [
  // ============== VILLAGE REGION (Chapters 1-5) ==============
  {
    id: 'req-blue-medallions-1',
    name: 'Destroy the Blue Medallions 1',
    nameCn: '摧毁蓝色徽章 1',
    chapter: 1,
    location: 'Farm',
    locationCn: '农场',
    objective: 'Destroy 5 blue medallions hanging around the farm area',
    objectiveCn: '摧毁农场区域悬挂的5个蓝色徽章',
    reward: '3 Spinel',
    rewardCn: '3个尖晶石',
    tips: 'Look for medallions hanging from trees and buildings. Use your pistol to shoot them from a distance. The request note is on the 2nd floor window of the farmhouse.',
    tipsCn: '寻找悬挂在树木和建筑物上的徽章。使用手枪从远处射击。请求便条在农舍二楼的窗户上。',
    noteLocation: '2nd floor window of the farmhouse, directly south of the request note',
    noteLocationCn: '农舍二楼窗户，请求便条正南方'
  },
  {
    id: 'req-pest-control-1',
    name: 'Pest Control',
    nameCn: '害虫防治',
    chapter: 2,
    location: 'Abandoned Factory',
    locationCn: '废弃工厂',
    objective: 'Exterminate 3 rats in the Abandoned Factory',
    objectiveCn: '消灭废弃工厂中的3只老鼠',
    reward: '3 Spinel',
    rewardCn: '3个尖晶石',
    tips: 'Rat 1: Hallway turn with oil spills. Rat 2: Near windows by bear trap. Rat 3: Near furnaces. Shoot them from a distance to avoid startling them.',
    tipsCn: '老鼠1：有油渍的走廊转角。老鼠2：捕兽夹附近的窗户边。老鼠3：熔炉附近。从远处射击以避免惊吓它们。',
    noteLocation: 'Posted on a boiler beside the Merchant after escaping the factory',
    noteLocationCn: '逃离工厂后张贴在商人旁边的锅炉上'
  },
  {
    id: 'req-viper-hunter',
    name: 'Viper Hunter',
    nameCn: '毒蛇猎人',
    chapter: 3,
    location: 'Town Hall / Quarry / Fish Farm',
    locationCn: '镇公所 / 采石场 / 养鱼场',
    objective: 'Find and sell 3 vipers to the Merchant',
    objectiveCn: '找到并卖给商人3条毒蛇',
    reward: '4 Spinel',
    rewardCn: '4个尖晶石',
    tips: 'Listen for hissing sounds to locate vipers. Use guns to kill them - they can attack if you get too close. Vipers can be found in Town Hall, along the path, and especially in the Fish Farm area.',
    tipsCn: '听嘶嘶声来定位毒蛇。使用枪械杀死它们 - 靠太近会被攻击。毒蛇可在镇公所、沿途以及养鱼场区域找到。',
    noteLocation: 'Posted on a wall near the Merchant outside Town Hall',
    noteLocationCn: '张贴在镇公所外商人附近的墙上'
  },
  {
    id: 'req-grave-robber',
    name: 'Grave Robber',
    nameCn: '盗墓者',
    chapter: 3,
    location: 'Church',
    locationCn: '教堂',
    objective: 'Destroy the 2 tombstone emblems in the graveyard',
    objectiveCn: '摧毁墓地中的2个墓碑徽章',
    reward: '2 Spinel',
    rewardCn: '2个尖晶石',
    tips: 'The tombstones are in the middle of the graveyard, between the largest tree and the exit. Clear the Ganados first to avoid being disturbed. You can use your knife to destroy the emblems.',
    tipsCn: '墓碑位于墓地中央，在最大的树和出口之间。先清理村民以避免被打扰。可以用刀摧毁徽章。',
    noteLocation: 'Small shed behind the church, after escaping through the window',
    noteLocationCn: '教堂后面的小棚屋，从窗户逃离后'
  },
  {
    id: 'req-blue-medallions-2',
    name: 'Destroy the Blue Medallions 2',
    nameCn: '摧毁蓝色徽章 2',
    chapter: 3,
    location: 'Quarry ~ Fish Farm',
    locationCn: '采石场 ~ 养鱼场',
    objective: 'Destroy 7 blue medallions in the Quarry and Fish Farm area',
    objectiveCn: '摧毁采石场和养鱼场区域的7个蓝色徽章',
    reward: '4 Spinel',
    rewardCn: '4个尖晶石',
    tips: 'Some medallions are hidden and require careful exploration. Look high and low, including on boats and behind structures.',
    tipsCn: '一些徽章隐藏着，需要仔细探索。高处和低处都要看，包括船上和建筑物后面。',
    noteLocation: 'Posted on a pillar at the entrance of the Quarry',
    noteLocationCn: '张贴在采石场入口的柱子上'
  },
  {
    id: 'req-egg-hunt',
    name: 'Egg Hunt',
    nameCn: '寻找金蛋',
    chapter: 4,
    location: 'Mural Cave / Lake Area',
    locationCn: '壁画洞穴 / 湖泊区域',
    objective: 'Find and sell a golden egg to the Merchant',
    objectiveCn: '找到并卖给商人一个金蛋',
    reward: '3 Spinel',
    rewardCn: '3个尖晶石',
    tips: 'Golden eggs are rare drops from chickens. Check chicken coops around the lake area. This request can be completed even after Chapter 4.',
    tipsCn: '金蛋是鸡的稀有掉落物。检查湖泊区域的鸡舍。此请求可以在第四章之后完成。',
    noteLocation: 'Posted on the wall inside the cave where you find a boat',
    noteLocationCn: '张贴在找到船只的洞穴内墙上'
  },
  {
    id: 'req-catch-big-fish',
    name: 'Catch Me a Big Fish',
    nameCn: '钓大鱼',
    chapter: 4,
    location: 'Lake',
    locationCn: '湖泊',
    objective: 'Find and sell a Lunker Bass to the Merchant',
    objectiveCn: '找到并卖给商人一条大鲈鱼',
    reward: '4 Spinel',
    rewardCn: '4个尖晶石',
    tips: 'The Lunker Bass swims in the southeast corner of the lake, near the boathouse. Use your harpoon from the boat to kill it. It is much larger than regular fish.',
    tipsCn: '大鲈鱼在湖泊东南角游动，靠近船屋。从小船上用鱼叉杀死它。它比普通鱼大得多。',
    noteLocation: 'Behind the locked Insignia Door at Lakeside Settlement',
    noteLocationCn: '湖边聚落上锁的徽章门后面'
  },
  {
    id: 'req-savage-mutt-1',
    name: 'A Savage Mutt',
    nameCn: '凶猛的野狗',
    chapter: 5,
    location: 'Village Chief\'s Manor',
    locationCn: '村长宅邸',
    objective: 'Defeat the wild Colmillo dog in the village',
    objectiveCn: '击败村庄中的野生科尔米洛犬',
    reward: '8 Spinel',
    rewardCn: '8个尖晶石',
    tips: 'Visit the Village Chief\'s Manor attic first. The dog will appear at the gate when you leave, then flee to the village square. This Colmillo has a scorpion tail - use high damage weapons. Drops an Alexandrite.',
    tipsCn: '先去村长宅邸的阁楼。离开时狗会出现在门口，然后逃到村庄广场。这只科尔米洛犬有蝎子尾巴 - 使用高伤害武器。掉落一颗紫翠玉。',
    noteLocation: 'Posted on a wall near the Merchant at Town Hall',
    noteLocationCn: '张贴在镇公所商人附近的墙上'
  },

  // ============== CASTLE REGION (Chapters 7-12) ==============
  {
    id: 'req-blue-medallions-3',
    name: 'Destroy the Blue Medallions 3',
    nameCn: '摧毁蓝色徽章 3',
    chapter: 7,
    location: 'Castle Gate',
    locationCn: '城堡大门',
    objective: 'Destroy 6 blue medallions at the Castle Gate area',
    objectiveCn: '摧毁城堡大门区域的6个蓝色徽章',
    reward: '5 Spinel',
    rewardCn: '5个尖晶石',
    tips: 'Explore the castle gate thoroughly. Some medallions are placed in hard-to-see locations around the battlements.',
    tipsCn: '彻底探索城堡大门。一些徽章放置在城垛周围难以看见的位置。',
    noteLocation: 'Posted on the wall beside the double doors on the eastern section of Castle Gate',
    noteLocationCn: '张贴在城堡大门东侧双开门旁边的墙上'
  },
  {
    id: 'req-blue-medallions-4',
    name: 'Destroy the Blue Medallions 4',
    nameCn: '摧毁蓝色徽章 4',
    chapter: 9,
    location: 'Castle',
    locationCn: '城堡',
    objective: 'Destroy 6 blue medallions in the Castle area',
    objectiveCn: '摧毁城堡区域的6个蓝色徽章',
    reward: '5 Spinel',
    rewardCn: '5个尖晶石',
    tips: 'Search the Grand Hall and surrounding areas. Look for medallions in chandeliers, behind pillars, and in side rooms.',
    tipsCn: '搜索大殿和周边区域。寻找吊灯中、柱子后面和侧室中的徽章。',
    noteLocation: 'Posted on a wall in the Castle area',
    noteLocationCn: '张贴在城堡区域的墙上'
  },
  {
    id: 'req-pest-control-2',
    name: 'More Pest Control',
    nameCn: '更多害虫防治',
    chapter: 9,
    location: 'Grand Hall ~ Library',
    locationCn: '大殿 ~ 图书馆',
    objective: 'Exterminate 3 rats in the castle',
    objectiveCn: '消灭城堡中的3只老鼠',
    reward: '3 Spinel',
    rewardCn: '3个尖晶石',
    tips: 'Rat 1: Dining Hall entrance. Rat 2: Corridor between Armory and Grand Hall. Rat 3: Mausoleum hallway (Chapter 10). Must complete across two chapters.',
    tipsCn: '老鼠1：餐厅入口。老鼠2：军械库和大殿之间的走廊。老鼠3：陵墓走廊（第10章）。必须在两章内完成。',
    noteLocation: 'Posted on a wall by the entrance of the Dining Hall',
    noteLocationCn: '张贴在餐厅入口处的墙上'
  },
  {
    id: 'req-merciless-knight',
    name: 'Merciless Knight',
    nameCn: '无情骑士',
    chapter: 10,
    location: 'Mausoleum',
    locationCn: '陵墓',
    objective: 'Defeat the armored Garrador in the Mausoleum',
    objectiveCn: '击败陵墓中的装甲加拉多',
    reward: '8 Spinel',
    rewardCn: '8个尖晶石',
    tips: 'This Garrador wears armor and is more aggressive. Use the environment - explosive barrels and stealth attacks on its back parasite. Keep your distance when it charges.',
    tipsCn: '这只加拉多穿着盔甲，更具攻击性。利用环境 - 爆炸桶和偷袭其背部寄生虫。冲锋时保持距离。',
    noteLocation: 'On a dresser in a room between Grand Hall and Library',
    noteLocationCn: '在大殿和图书馆之间房间的梳妆台上'
  },
  {
    id: 'req-insect-hive',
    name: 'Insect Hive',
    nameCn: '昆虫巢穴',
    chapter: 11,
    location: 'Hive',
    locationCn: '蜂巢',
    objective: 'Destroy 6 insect nests in the Hive area',
    objectiveCn: '摧毁蜂巢区域的6个昆虫巢',
    reward: '4 Spinel',
    rewardCn: '4个尖晶石',
    tips: 'Look for nests on walls and ceilings. Shoot them from a distance. Some nests are in dark corners - use your flashlight.',
    tipsCn: '寻找墙壁和天花板上的巢穴。从远处射击。一些巢穴在黑暗角落 - 使用手电筒。',
    noteLocation: 'Posted on a wooden pallet east of the Hive area',
    noteLocationCn: '张贴在蜂巢区域东侧的木托盘上'
  },
  {
    id: 'req-jewel-thief',
    name: 'Jewel Thief',
    nameCn: '珠宝大盗',
    chapter: 12,
    location: 'Courtyard',
    locationCn: '庭院',
    objective: 'Retrieve the crown jewel from the crow in the Courtyard',
    objectiveCn: '从庭院的乌鸦那里取回皇冠珠宝',
    reward: '3 Spinel',
    rewardCn: '3个尖晶石',
    tips: 'Look for a crow flying around the courtyard carrying something shiny. Shoot it down and collect the jewel it drops.',
    tipsCn: '寻找一只在庭院周围飞行的乌鸦，它叼着闪亮的东西。将其击落并收集掉落的珠宝。',
    noteLocation: 'Near the Ballroom by the entrance of Merchant\'s shop',
    noteLocationCn: '舞厅附近商人店铺入口处'
  },
  {
    id: 'req-disgrace-salazar',
    name: 'The Disgrace of the Salazar Family',
    nameCn: '萨拉查家族的耻辱',
    chapter: 12,
    location: 'Throne Room',
    locationCn: '王座厅',
    objective: 'Destroy the portrait of the disgraced Salazar family member',
    objectiveCn: '摧毁耻辱的萨拉查家族成员的肖像',
    reward: '4 Spinel',
    rewardCn: '4个尖晶石',
    tips: 'Find the covered portrait in the Throne Room area. Shoot it to destroy it. The portrait is of the family member who betrayed the cult.',
    tipsCn: '在王座厅区域找到被遮盖的肖像。射击将其摧毁。肖像是背叛邪教的家庭成员。',
    noteLocation: 'On a wall near Merchant\'s shop at Ballroom, beside Jewel Thief request',
    noteLocationCn: '舞厅商人店铺附近的墙上，在珠宝大盗请求旁边'
  },

  // ============== ISLAND REGION (Chapters 14-15) ==============
  {
    id: 'req-blue-medallions-5',
    name: 'Destroy the Blue Medallions 5',
    nameCn: '摧毁蓝色徽章 5',
    chapter: 14,
    location: 'Cargo Depot',
    locationCn: '货运站',
    objective: 'Destroy 5 blue medallions in the Cargo Depot area',
    objectiveCn: '摧毁货运站区域的5个蓝色徽章',
    reward: '5 Spinel',
    rewardCn: '5个尖晶石',
    tips: 'Search around shipping containers and warehouse structures. Some medallions are placed high up on cranes and containers.',
    tipsCn: '搜索集装箱和仓库结构周围。一些徽章放置在起重机和集装箱的高处。',
    noteLocation: 'By the entrance of the Merchant shop',
    noteLocationCn: '商人店铺入口处'
  },
  {
    id: 'req-pest-control-3',
    name: 'Even More Pest Control',
    nameCn: '更多害虫防治',
    chapter: 14,
    location: 'Waste Disposal',
    locationCn: '废物处理厂',
    objective: 'Exterminate 4 rats in the Waste Disposal area',
    objectiveCn: '消灭废物处理厂区域的4只老鼠',
    reward: '3 Spinel',
    rewardCn: '3个尖晶石',
    tips: 'Rat 1: Across the bridge Ashley raises, to the right. Rat 2: Near the bin bags where Regenerator came from. Rat 3: Along the northern edge. Rat 4: Near the entrance, right of calibration puzzle.',
    tipsCn: '老鼠1：艾希莉升起的桥对面，右侧。老鼠2：再生者出现的垃圾袋附近。老鼠3：沿北边缘。老鼠4：入口附近，校准谜题右侧。',
    noteLocation: 'On a crate near the Merchant east of Waste Disposal',
    noteLocationCn: '废物处理厂东侧商人附近的板条箱上'
  },
  {
    id: 'req-wandering-dead',
    name: 'The Wandering Dead',
    nameCn: '游荡的亡者',
    chapter: 14,
    location: 'Incubation Lab',
    locationCn: '培养实验室',
    objective: 'Defeat the special Regenerator in the Incubation Lab',
    objectiveCn: '击败培养实验室中的特殊再生者',
    reward: '8 Spinel',
    rewardCn: '8个尖晶石',
    tips: 'This Regenerator wanders around the lab area. Use a rifle with thermal scope to target its parasites. It has more health than regular Regenerators.',
    tipsCn: '这只再生者在实验室区域游荡。使用带热成像瞄准镜的步枪攻击其寄生虫。它比普通再生者有更多生命值。',
    noteLocation: 'On a crate directly north of the Cargo Depot area',
    noteLocationCn: '货运站区域正北方的板条箱上'
  },
  {
    id: 'req-blue-medallions-6',
    name: 'Destroy the Blue Medallions 6',
    nameCn: '摧毁蓝色徽章 6',
    chapter: 15,
    location: 'Cliffside Ruins',
    locationCn: '悬崖遗迹',
    objective: 'Destroy 5 blue medallions in the Cliffside Ruins',
    objectiveCn: '摧毁悬崖遗迹的5个蓝色徽章',
    reward: '5 Spinel',
    rewardCn: '5个尖晶石',
    tips: 'The final Blue Medallions request. Search the ruins carefully - some medallions are hidden in crumbled structures and along cliff edges.',
    tipsCn: '最后的蓝色徽章请求。仔细搜索遗迹 - 一些徽章隐藏在倒塌的结构中和悬崖边缘。',
    noteLocation: 'Near the exit of the Cliffside Ruins',
    noteLocationCn: '悬崖遗迹出口附近'
  }
]

// Request categories for easier filtering
export const requestCategories = [
  {
    id: 'blue-medallions',
    name: 'Destroy the Blue Medallions',
    nameCn: '摧毁蓝色徽章',
    description: 'Find and destroy blue medallions hanging in various locations',
    descriptionCn: '找到并摧毁悬挂在各处的蓝色徽章',
    requestIds: ['req-blue-medallions-1', 'req-blue-medallions-2', 'req-blue-medallions-3', 'req-blue-medallions-4', 'req-blue-medallions-5', 'req-blue-medallions-6']
  },
  {
    id: 'pest-control',
    name: 'Pest Control',
    nameCn: '害虫防治',
    description: 'Exterminate rats infesting various areas',
    descriptionCn: '消灭侵扰各区域的老鼠',
    requestIds: ['req-pest-control-1', 'req-pest-control-2', 'req-pest-control-3']
  },
  {
    id: 'hunting',
    name: 'Hunting Requests',
    nameCn: '狩猎请求',
    description: 'Hunt and sell animals or defeat special enemies',
    descriptionCn: '狩猎并出售动物或击败特殊敌人',
    requestIds: ['req-viper-hunter', 'req-catch-big-fish', 'req-savage-mutt-1', 'req-merciless-knight', 'req-wandering-dead']
  },
  {
    id: 'destruction',
    name: 'Destruction Requests',
    nameCn: '破坏请求',
    description: 'Destroy specific objects or targets',
    descriptionCn: '摧毁特定物体或目标',
    requestIds: ['req-grave-robber', 'req-insect-hive', 'req-jewel-thief', 'req-disgrace-salazar']
  },
  {
    id: 'collection',
    name: 'Collection Requests',
    nameCn: '收集请求',
    description: 'Find and deliver specific items',
    descriptionCn: '找到并交付特定物品',
    requestIds: ['req-egg-hunt']
  }
]

// Helper functions
export const getRequestById = (id) => requests.find(req => req.id === id)

export const getRequestsByChapter = (chapterNum) => requests.filter(req => req.chapter === chapterNum)

export const getRequestsByCategory = (categoryId) => {
  const category = requestCategories.find(cat => cat.id === categoryId)
  return category ? requests.filter(req => category.requestIds.includes(req.id)) : []
}

export const getTotalSpinels = () => {
  return requests.reduce((total, req) => {
    const match = req.reward.match(/(\d+)/)
    return total + (match ? parseInt(match[1]) : 0)
  }, 0)
}

export const getRequestCount = () => requests.length

export default {
  requests,
  requestCategories,
  getRequestById,
  getRequestsByChapter,
  getRequestsByCategory,
  getTotalSpinels,
  getRequestCount
}
