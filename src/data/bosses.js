export const bosses = [
  {
    id: 'del-lago',
    name: 'Del Lago',
    nameCn: '德拉戈',
    locations: ['Chapter 3 - The Lake'],
    type: 'Main Boss',
    description: 'A massive mutant salamander created by Los Iluminados using Las Plagas. This colossal lake monster dwells in the waters near the village and is encountered when Leon attempts to cross the lake to reach the church.',
    descriptionCn: '由光明教使用普拉卡寄生虫创造的巨型突变蝾螈。这只巨大的湖怪栖息在村庄附近的水域，当里昂试图穿越湖泊前往教堂时会遭遇它。',
    phases: [
      {
        name: 'Harpoon Battle',
        description: 'Leon must use harpoons from the boat to damage Del Lago while avoiding obstacles in the water.',
        tips: 'Aim ahead of Del Lago\'s movement. Keep the boat moving sideways to dodge surprise attacks.'
      }
    ],
    strategy: 'Use harpoons to attack Del Lago when it surfaces. Aim slightly ahead of its movement direction. Avoid floating debris and obstacles to prevent boat damage. Keep the boat moving laterally to dodge lunge attacks. Listen for audio cues indicating Del Lago\'s position when submerged.',
    weakness: 'Body (when surfaced), Mouth',
    tips: [
      'Always keep the boat moving sideways to avoid QTE grab attacks',
      'Aim harpoons ahead of Del Lago\'s path',
      'Avoid floating debris that damages the boat',
      'Listen carefully to locate Del Lago when submerged',
      'Use unlimited harpoons efficiently - don\'t waste shots when it\'s underwater'
    ],
    rewards: ['Progress to Chapter 4', 'Access to the Church area']
  },
  {
    id: 'el-gigante',
    name: 'El Gigante',
    nameCn: '巨人',
    locations: ['Chapter 4 - Quarry', 'Chapter 11 - Cliffside (Optional)'],
    type: 'Main Boss',
    description: 'A massive, troll-like creature created through Las Plagas experimentation. These towering behemoths possess immense strength and durability, making them one of the most physically imposing enemies in the game.',
    descriptionCn: '通过普拉卡寄生虫实验创造的巨型类巨魔生物。这些 towering 巨兽拥有巨大的力量和耐久性，是游戏中最具威慑力的敌人之一。',
    phases: [
      {
        name: 'Combat Phase',
        description: 'Deal damage to El Gigante until the parasite on its back emerges.',
        tips: 'Focus on headshots to draw out the parasite faster. Use the environment for cover.'
      },
      {
        name: 'Parasite Exposure',
        description: 'When the Plaga emerges from its back, focus all fire on the exposed parasite.',
        tips: 'The parasite is the weak point. Unload your most powerful weapons here.'
      },
      {
        name: 'Climbing Phase',
        description: 'When El Gigante kneels, climb onto its back and attack the parasite with your knife.',
        tips: 'Mash the attack button to deal massive damage. Watch for the shake-off animation.'
      }
    ],
    strategy: 'Focus fire on El Gigante\'s head to force the parasite to emerge from its back. Once exposed, target the parasite with everything you have. When it kneels, climb up and knife the parasite for massive damage. Repeat this cycle. Stay mobile to avoid grab attacks and ground pounds.',
    weakness: 'Head (to draw out parasite), Exposed Plaga on back',
    tips: [
      'Bring the dog companion from Chapter 3 for assistance in the first fight',
      'Headshots cause more stagger and draw out the parasite faster',
      'Keep distance to avoid grab attacks - parry if grabbed',
      'Use magnum or shotgun on the exposed parasite',
      'During the climbing phase, mash the attack button rapidly',
      'Collect items from shacks in the quarry during the fight',
      'In Chapter 11, you can potentially skip the second El Gigante fight'
    ],
    rewards: ['Progress through Quarry', 'Items from crates in the arena']
  },
  {
    id: 'bitores-mendez',
    name: 'Bitores Méndez',
    nameCn: '比托雷斯·门德斯',
    locations: ['Chapter 6 - Village Chief\'s Manor'],
    type: 'Main Boss',
    description: 'The Village Chief and one of the highest-ranking members of Los Iluminados. Infected with a dominant strain Plaga, Méndez mutates into a terrifying centipede-like creature with immense speed and deadly attack patterns.',
    descriptionCn: '村长，光明教最高级别成员之一。感染了主导型普拉卡寄生虫后，门德斯变异成一种可怕的蜈蚣状生物，拥有惊人的速度和致命的攻击模式。',
    phases: [
      {
        name: 'Human Form',
        description: 'Méndez fights in his mutated but humanoid form, using speed and grab attacks.',
        tips: 'Use the second floor to create distance. Parry his attacks with your knife.'
      },
      {
        name: 'Centipede Mutation',
        description: 'Méndez fully transforms, detaching his upper body and gaining extended reach.',
        tips: 'His weak point is the eye on his back. Use the barn\'s structure for cover.'
      }
    ],
    strategy: 'Phase 1: Use the two-story barn to your advantage. Keep distance and use TMP or shotgun. Parry his attacks. Phase 2: Target the eye on his back. Use the environment to avoid his extended reach. Flash grenades can stun him. Keep moving and use cover effectively.',
    weakness: 'Eye on back (Phase 2), General body damage',
    tips: [
      'Bring TMP for sustained damage - available from Merchant for 10,000 ptas',
      'Have spare knives for parrying - your main knife might break',
      'Use the second floor to create distance and shooting angles',
      'In Phase 2, target the glowing eye on his back for critical damage',
      'Flash grenades provide excellent stun opportunities',
      'Use Red9 or other high-damage handgun for precision shots',
      'Don\'t forget to collect items from crates in the arena'
    ],
    rewards: ['False Eye Key Item', 'Access to Castle area']
  },
  {
    id: 'verdugo',
    name: 'Verdugo',
    nameCn: '右护法',
    locations: ['Chapter 10 - Depths (Underground Laboratory)'],
    type: 'Main Boss',
    description: 'One of Salazar\'s two personal bodyguards, the Verdugo is a highly evolved Plaga host with near-impenetrable armor and incredible speed. This insectoid assassin serves as the right hand of Ramon Salazar.',
    descriptionCn: '萨拉查的两个私人保镖之一，右护法是一个高度进化的普拉卡宿主，拥有几乎无法穿透的装甲和惊人的速度。这个昆虫状刺客是拉蒙·萨拉查的右手。',
    phases: [
      {
        name: 'Pursuit Phase',
        description: 'Verdugo chases Leon through the sewer tunnels. Use liquid nitrogen tanks to freeze it.',
        tips: 'Activate yellow-taped switches to release liquid nitrogen and freeze Verdugo.'
      },
      {
        name: 'Combat Phase',
        description: 'After freezing, Verdugo becomes vulnerable. Unload your most powerful weapons.',
        tips: 'Frozen Verdugo takes massive damage. Use magnum or rocket launcher if available.'
      }
    ],
    strategy: 'The key to defeating Verdugo is the liquid nitrogen tanks. Activate the yellow-taped switches when Verdugo is nearby to freeze it. While frozen, its armor becomes penetrable and it takes massive damage. Use your strongest weapons (magnum, rocket launcher) during freeze windows. Keep moving and use the elevator to create distance.',
    weakness: 'Vulnerable when frozen by liquid nitrogen',
    tips: [
      'Locate all liquid nitrogen switches in the area before engaging',
      'Time the nitrogen release when Verdugo is directly under the tanks',
      'Save magnum ammo specifically for when Verdugo is frozen',
      'Rocket launcher (available for purchase) can one-shot frozen Verdugo',
      'Use flash grenades for emergency crowd control',
      'Keep the elevator moving to create distance and time',
      'Don\'t waste ammo shooting at it when not frozen - armor is nearly impenetrable'
    ],
    rewards: ['Access to Underground Laboratory', 'Verdugo\'s corpse can be looted for treasures']
  },
  {
    id: 'ramon-salazar',
    name: 'Ramón Salazar',
    nameCn: '拉蒙·萨拉查',
    locations: ['Chapter 12 - Throne Room'],
    type: 'Main Boss',
    description: 'The young castellan of the castle and devoted follower of Los Iluminados. After being shot by Leon, Salazar merges with a massive Plaga creature, becoming a grotesque, fast-moving monstrosity.',
    descriptionCn: '城堡年轻的城主，光明教的忠实追随者。被里昂射中后，萨拉查与一个巨大的普拉卡生物融合，成为一个怪诞且移动迅速的怪物。',
    phases: [
      {
        name: 'Mobile Combat',
        description: 'Salazar moves rapidly around the arena, protected by an outer shell.',
        tips: 'Keep maximum distance. His grab attack is an instant kill.'
      },
      {
        name: 'Mouth Exposure',
        description: 'When Salazar\'s mouth opens, his human form is exposed inside.',
        tips: 'This is the critical weak point. Unload all firepower on the exposed form.'
      }
    ],
    strategy: 'Salazar is incredibly fast and deadly at close range - his grab is an instant kill. Keep maximum distance at all times. He spits black goo that explodes - shoot these from range or avoid them. When his mouth opens, shoot the human Salazar inside for massive damage. When he\'s stunned, you can approach for a knife attack. Use flash grenades to create openings.',
    weakness: 'Human form inside the mouth when exposed',
    tips: [
      'Use fast-firing weapons like SMG or Matilda - slow weapons won\'t track him',
      'Never get close - his grab attack is an instant kill',
      'Shoot or avoid the black goo blobs he spits',
      'When mouth opens, focus all fire on the human Salazar inside',
      'Flash grenades can stun him and create shooting opportunities',
      'When stunned, approach for a devastating knife attack',
      'Save magnum ammo for when his weak point is exposed'
    ],
    rewards: ['Access to the Island', 'Story progression']
  },
  {
    id: 'jack-krauser',
    name: 'Jack Krauser',
    nameCn: '杰克·克劳撒',
    locations: ['Chapter 14 - Ruins'],
    type: 'Main Boss',
    description: 'Former US special forces operative turned traitor, Krauser is a highly skilled combatant enhanced with a dominant strain Plaga. He serves as one of the final obstacles before reaching Ashley.',
    descriptionCn: '前美国特种部队特工，后成为叛徒。克劳撒是一个被主导型普拉卡寄生虫强化过的高技能战斗人员。他是在抵达阿什莉之前最后的障碍之一。',
    phases: [
      {
        name: 'Human Combat',
        description: 'Krauser fights with a knife and combat skills. Parry his attacks and counter.',
        tips: 'Use your knife to parry. Look for attack patterns and counter-attack.'
      },
      {
        name: 'Mutated Form',
        description: 'Krauser\'s left arm mutates into a massive blade-shield. He becomes more aggressive.',
        tips: 'His mutated arm blocks attacks. Wait for openings when he attacks or reloads.'
      }
    ],
    strategy: 'Phase 1: This is primarily a knife fight. Learn to parry Krauser\'s attacks and counter during his recovery frames. You can also shoot him but knife parries are most effective. Phase 2: His mutated arm acts as a shield. Wait for him to attack, dodge, then shoot during his recovery. Flash grenades work well. The fight alternates between combat and exploring the ruins.',
    weakness: 'Head, Body during attack recovery',
    tips: [
      'Master knife parrying - it\'s the most effective strategy for Phase 1',
      'Learn his attack patterns for perfect parry timing',
      'In Phase 2, wait for him to attack before shooting',
      'Flash grenades can create instant openings',
      'Use TMP or other fast-firing weapons during his recovery',
      'Don\'t waste ammo shooting his shield arm - wait for openings',
      'Explore between fight segments for items and treasures'
    ],
    rewards: ['Story progression', 'Access to final area']
  },
  {
    id: 'u3',
    name: 'U-3',
    nameCn: 'U-3',
    locations: ['Separate Ways DLC - Chapter 5'],
    type: 'DLC Boss',
    description: 'A terrifying hybrid creature also known as "It" or Pesanta. This multi-limbed monstrosity was originally cut from the main game but appears in the Separate Ways DLC, relentlessly pursuing Ada Wong throughout her campaign.',
    descriptionCn: '一种可怕的混合生物，也被称为"它"或佩桑塔。这个多肢怪物原本从主线游戏中被删减，但在逆命殊途DLC中出现，在整个艾达战役中无情地追逐她。',
    phases: [
      {
        name: 'Pesanta Form',
        description: 'U-3\'s primary combat form with massive claws and projectile attacks.',
        tips: 'Circle the arena while targeting the head. Dodge lunges with B/Circle button.'
      },
      {
        name: 'Platform Phase',
        description: 'Fight moves to elevators and container platforms with time pressure.',
        tips: 'Activate control panels quickly. Avoid dead ends. Watch for green switches to open gates.'
      }
    ],
    strategy: 'Keep circling the arena and target U-3\'s head with TMP or shotgun. Dodge its tail lunge and arm strikes using the dodge button. Avoid its projectile attacks by moving away from the larva. In platform phases, prioritize reaching control panels and don\'t get caught in dead ends. Shoot green switches to open blocked gates. Save magnum for finishing blows.',
    weakness: 'Head',
    tips: [
      'Use Blast Crossbow or sniper rifle for heavy damage at range',
      'Circle constantly to avoid its tracking attacks',
      'Press B/Circle to dodge lunges and strikes',
      'During projectile attacks, avoid the falling larva',
      'In platform sections, locate both control panels quickly',
      'Shoot green switches to open blocked gates',
      'Don\'t waste magnum ammo - save it for the final phase'
    ],
    rewards: ['Progress through Separate Ways', 'Story revelation about Ada\'s mission']
  },
  {
    id: 'osmund-saddler',
    name: 'Osmund Saddler',
    nameCn: '奥斯蒙德·萨德勒',
    locations: ['Chapter 16 - Excavation Site'],
    type: 'Final Boss',
    description: 'The leader of Los Iluminados and the mastermind behind the entire conspiracy. Saddler wields the most powerful dominant strain Plaga, transforming into a massive arachnid-like creature for the final confrontation.',
    descriptionCn: '光明教的领袖，整个阴谋的幕后主使。萨德勒拥有最强大的主导型普拉卡寄生虫，在最终决战中变成一个巨大的类似蜘蛛的生物。',
    phases: [
      {
        name: 'Humanoid Mutation',
        description: 'Saddler\'s initial form with multiple eyes across his body.',
        tips: 'Shoot the yellow-red eyes for heavy damage. When stunned, stab the main eye.'
      },
      {
        name: 'Spider Form',
        description: 'Saddler fully transforms into a giant spider-like creature.',
        tips: 'Target all visible eyes. Use the environment and specialized weapons.'
      }
    ],
    strategy: 'Saddler has multiple glowing eyes that serve as weak points. Shoot these for massive damage. When he\'s stunned, approach and stab the main eye for critical damage. Keep distance and circle strafe. In the final phase, use the rocket launcher Ada provides, or shoot all eyes and use the special weapon. Flash grenades create excellent openings.',
    weakness: 'Multiple eyes across body, Main eye when stunned',
    tips: [
      'Target all glowing yellow-red eyes for maximum damage',
      'When Saddler is stunned, approach for a knife attack on the main eye',
      'Keep moving and use circle strafing to avoid attacks',
      'Flash grenades stun him and create shooting opportunities',
      'Save the rocket launcher Ada provides for a finishing blow',
      'You can use the environmental mechanisms for heavy damage',
      'Bring plenty of healing items - this is a long fight',
      'High-damage weapons like magnum are extremely effective'
    ],
    rewards: ['Game completion', 'Rescue of Ashley Graham', 'Story conclusion']
  },
  {
    id: 'armadura',
    name: 'Armadura',
    nameCn: '铠甲',
    locations: [
      'Chapter 9 - Armory (Grand Hall)',
      'Chapter 10 - Mausoleum, Library',
      'Multiple Castle locations'
    ],
    type: 'Elite Enemy',
    description: 'Animated suits of armor possessed by large Plaga parasites. These heavily armored enemies are nearly impervious to conventional attacks and can only be damaged by targeting their exposed weak points.',
    descriptionCn: '被大型普拉卡寄生虫附身的活化盔甲。这些重甲敌人几乎对常规攻击免疫，只能通过瞄准它们暴露的弱点来造成伤害。',
    phases: [
      {
        name: 'Armored Phase',
        description: 'The armor blocks most attacks. Target the Plaga visible at the neck.',
        tips: 'Use accurate weapons to hit the exposed Plaga. Shotgun spread is effective.'
      },
      {
        name: 'Exposed Phase',
        description: 'After sufficient damage, the helmet falls off, fully exposing the Plaga.',
        tips: 'The Plaga will emerge - unload on it or kick the kneeling Armadura.'
      }
    ],
    strategy: 'The key is targeting the exposed Plaga visible at the neck area. Shotguns are highly effective due to their spread. Once the Armadura kneels, rush in for a kick to finish it. When playing as Ashley, you must avoid them entirely - use stealth and timing. For the Merciless Knight variant, use the same strategy but be prepared for more health and damage.',
    weakness: 'Plaga at neck, Exposed Plaga after helmet removal',
    tips: [
      'Stay at distance - their sword attacks are devastating',
      'Use shotgun for reliable Plaga hits due to spread',
      'When they kneel, immediately kick for massive damage',
      'Explosives can remove helmets quickly',
      'As Ashley, avoid combat - use stealth and timing',
      'For Merciless Knight, defeat normal Armaduras first',
      'Flash grenades work well against groups',
      'Their attacks can be parried but it\'s risky'
    ],
    rewards: ['Lion Head (Chapter 9)', 'Various treasures and items']
  },
  {
    id: 'chainsaw-sisters',
    name: 'Chainsaw Sisters',
    nameCn: '电锯姐妹',
    locations: ['Chapter 10 - Barracks'],
    type: 'Elite Enemy',
    description: 'Two chainsaw-wielding sisters encountered in the Barracks. While not technically a boss, this encounter is one of the most challenging in the game, featuring two chainsaw enemies alongside waves of Ganados.',
    descriptionCn: '在兵营遇到的两个持电锯的姐妹。虽然严格来说不是Boss，但这个遭遇战是游戏中最具挑战性的之一，同时面对两个电锯敌人和一波波 Ganados。',
    phases: [
      {
        name: 'Multi-Wave Assault',
        description: 'Fight two Chainsaw Sisters and waves of Ganados simultaneously.',
        tips: 'Command Ashley to hide first. Use grenades immediately at the start.'
      },
      {
        name: 'Final Push',
        description: 'Continue fighting until all enemies are defeated or the door opens.',
        tips: 'You can skip this fight by not pulling the lever in the room.'
      }
    ],
    strategy: 'Before starting, command Ashley to hide in a locker. Immediately throw grenades at the start to damage the Sisters. Use the Sisters\' chainsaw attacks to kill nearby Ganados by positioning yourself strategically. Shotgun and TMP are most effective. Keep distance and never try to parry chainsaw attacks - it won\'t work well. This fight can be skipped entirely.',
    weakness: 'Head, Legs (for staggering)',
    tips: [
      'ALWAYS hide Ashley first - she cannot survive this fight',
      'Open with grenades for immediate damage on both Sisters',
      'Use Sisters\' attacks to kill Ganados - position carefully',
      'Shotgun and TMP are the best weapons here',
      'Never parry chainsaw attacks - you\'ll take damage',
      'Keep maximum distance and circle the arena',
      'You can skip this entire fight by not pulling the lever',
      'Flash grenades provide brief moments to reload or heal'
    ],
    rewards: ['Access to lever-locked area', 'Items and ammunition']
  }
];
