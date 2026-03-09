import { City, TaskTemplate } from '@/src/types/driftlog';

const buildCommonTemplates = (cityName: string): TaskTemplate[] => [
  {
    id: 'common-no-sign-food',
    category: 'food',
    comfortTitle: '去一家没有中文招牌的小店，点一份你不认识的食物',
    adventureTitle: '闭眼走进一家你本来不会进的店，把今天的第一口交给随机性',
    description: `在 ${cityName} 暂时放弃评分和榜单，让味觉决定你今天的开场。`,
    clue: '不要看平台评分，跟着香味、排队长度或门口的生活感走。',
    journalPrompt: '你点了什么？第一口的情绪是什么？这家店像这个城市的哪一面？',
    estimatedMinutes: 45,
    rewardBadgeId: 'taste_hunter'
  },
  {
    id: 'common-ask-local',
    category: 'people',
    comfortTitle: '向一位本地人问路，但不是问景点，而是问“你会带朋友去哪里”',
    adventureTitle: '跟一个本地人的一句推荐走一段路，不提前查资料',
    description: `城市真正的入口，往往不在攻略里，而在一句随口说出的“你可以去那边看看”。`,
    clue: '首选店员、门卫、摊主、出租车司机或晨练的大爷大妈。',
    journalPrompt: '对方推荐了哪里？你为什么愿意相信这个建议？一路上你注意到了什么？',
    estimatedMinutes: 35,
    rewardBadgeId: 'people_watcher'
  },
  {
    id: 'common-detour-smell',
    category: 'detour',
    comfortTitle: '今天在路上只凭一种气味或声音，临时改变一次路线',
    adventureTitle: '关掉导航 20 分钟，跟着气味、乐声或人群拐进一条支路',
    description: `让 ${cityName} 带你走，而不是你带着地图走。`,
    clue: '面包香、炒菜声、琴声、摊贩吆喝，都是城市给你的暗号。',
    journalPrompt: '是什么把你引去了那条路？那里本来不在你的计划里，但它留下了什么？',
    estimatedMinutes: 30,
    rewardBadgeId: 'local_listener'
  },
  {
    id: 'common-public-life',
    category: 'observe',
    comfortTitle: '找一个公共空间坐 15 分钟，只观察，不拍照，记住三件小事',
    adventureTitle: '在一个最“普通”的公共空间停下 20 分钟，记录它最动人的细节',
    description: `地铁口、桥边、广场、旧巷口，都是读懂 ${cityName} 日常的入口。`,
    clue: '越普通越好，尽量不要是景点。',
    journalPrompt: '你记住了哪三件小事？这些细节拼出了怎样的城市气质？',
    estimatedMinutes: 25,
    rewardBadgeId: 'people_watcher'
  },
  {
    id: 'common-night',
    category: 'night',
    comfortTitle: '天黑之后去看一段白天不会专门看的街景',
    adventureTitle: '去看这座城市夜里最像电影的一处角落，并停留到你不想走',
    description: `${cityName} 的夜晚会重新安排光线、声音与距离感。`,
    clue: '优先选择桥边、骑楼、河边、巷口、路灯下的摊位或夜班交通站点。',
    journalPrompt: '夜晚让这座城市变得更柔软、更危险还是更亲密？你为什么这么觉得？',
    estimatedMinutes: 40,
    rewardBadgeId: 'night_bloom'
  },
  {
    id: 'common-random-stop',
    category: 'culture',
    comfortTitle: '搭一段公共交通，在你觉得“这里好像有故事”的地方下车',
    adventureTitle: '随机坐过三站，在一个陌生站点下车并徒步 15 分钟',
    description: `把“目的地思维”换成“线索思维”，你会看见另一个 ${cityName}。`,
    clue: '别提前查，看到特别的招牌、老楼、坡道或人群就下车。',
    journalPrompt: '你为什么在那一站下车？那里和你想象中的城市气质一样吗？',
    estimatedMinutes: 50,
    rewardBadgeId: 'local_listener'
  }
];

export const CITY_CATALOG: City[] = [
  {
    id: 'chengdu',
    name: '成都',
    region: '四川',
    hero: '慢和辣并存，巷子与茶馆里总会藏着第二种时间。',
    accent: '#F97316',
    center: { latitude: 30.5728, longitude: 104.0668 },
    hiddenSpots: [
      {
        id: 'chengdu-tea-lane',
        name: '巷口老茶铺',
        vibe: '慢生活',
        description: '一间桌椅旧旧的茶铺，适合看人、听方言、发呆。',
        coordinate: { latitude: 30.5739, longitude: 104.0596 },
        unlockRule: '完成任意相关任务后解锁。'
      },
      {
        id: 'chengdu-river-night',
        name: '河边夜风位',
        vibe: '夜色',
        description: '不是热门拍照点，但很适合夜里停下来吹风。',
        coordinate: { latitude: 30.5646, longitude: 104.0752 },
        unlockRule: '完成夜间或绕路任务后更易触发。'
      },
      {
        id: 'chengdu-majiang-corner',
        name: '麻将角落',
        vibe: '人间烟火',
        description: '一处能看见街坊围坐打牌的生活缝隙。',
        coordinate: { latitude: 30.5794, longitude: 104.0713 },
        unlockRule: '完成观察类任务后解锁。'
      },
      {
        id: 'chengdu-old-market',
        name: '旧市场入口',
        vibe: '在地味道',
        description: '市场外沿的小吃、调料和吆喝，把成都的节奏讲得很直白。',
        coordinate: { latitude: 30.5688, longitude: 104.0634 },
        unlockRule: '完成食物类任务后解锁。'
      }
    ],
    specialTemplates: [
      {
        id: 'chengdu-special-teahouse',
        category: 'special',
        comfortTitle: '找一家你愿意坐满 20 分钟的茶馆，不拍照，只看人',
        adventureTitle: '在一家不那么游客化的茶馆坐下，听完一整壶茶的时间',
        description: '成都的慢，不是停下，而是把注意力放进日常里。',
        clue: '优先选塑料凳、竹椅和纸杯都真实存在的地方。',
        journalPrompt: '这 20 分钟里，最先安静下来的是身体、眼睛还是心？',
        estimatedMinutes: 35,
        rewardBadgeId: 'slow_life'
      },
      {
        id: 'chengdu-special-spice',
        category: 'food',
        comfortTitle: '点一份你平常不会点的“辣度”，认真记录身体反应',
        adventureTitle: '接受一次超出你舒适区的味型挑战，直到分辨出第三层味道',
        description: '成都的味觉不是只有辣，它的层次常常藏在第二口之后。',
        clue: '问店员“你们自己平时会怎么吃”。',
        journalPrompt: '你原以为会是什么味道？真正入口后最意外的是什么？',
        estimatedMinutes: 40,
        rewardBadgeId: 'taste_hunter'
      },
      {
        id: 'chengdu-special-riverside',
        category: 'night',
        comfortTitle: '在有水的地方停一会，听这座城市晚上是怎么呼吸的',
        adventureTitle: '晚上去找一段不热闹的河边，把今天的漂流在风里收尾',
        description: '成都夜里的松弛感，往往藏在热闹之外的水边。',
        clue: '看桥下、河边长椅或树影下的空位。',
        journalPrompt: '如果把今天的成都比作一种夜色，它像什么？',
        estimatedMinutes: 35,
        rewardBadgeId: 'night_bloom'
      }
    ]
  },
  {
    id: 'shanghai',
    name: '上海',
    region: '上海',
    hero: '高楼和弄堂并排出现，城市的锋利感常常藏着柔软的缝。',
    accent: '#6366F1',
    center: { latitude: 31.2304, longitude: 121.4737 },
    hiddenSpots: [
      {
        id: 'shanghai-lane-window',
        name: '弄堂窗台角',
        vibe: '老上海的缝隙',
        description: '晾衣杆、花盆和铁门的组合，比任何复古店都真实。',
        coordinate: { latitude: 31.2221, longitude: 121.4634 },
        unlockRule: '完成观察类任务后解锁。'
      },
      {
        id: 'shanghai-ferry-view',
        name: '轮渡视角位',
        vibe: '水岸',
        description: '短暂停靠时，城市会从高楼景观切换成人的尺度。',
        coordinate: { latitude: 31.2393, longitude: 121.4991 },
        unlockRule: '完成夜间或交通任务后解锁。'
      },
      {
        id: 'shanghai-backstreet-coffee',
        name: '背街小咖位',
        vibe: '都市呼吸点',
        description: '不是排队店，但气味、光线和座位刚刚好。',
        coordinate: { latitude: 31.2147, longitude: 121.4559 },
        unlockRule: '完成绕路任务后解锁。'
      },
      {
        id: 'shanghai-park-dance',
        name: '公园边缘舞步点',
        vibe: '日常戏剧性',
        description: '阿姨叔叔们跳舞、聊天、遛弯，是城市最稳的背景音。',
        coordinate: { latitude: 31.2335, longitude: 121.4621 },
        unlockRule: '完成公共空间任务后解锁。'
      }
    ],
    specialTemplates: [
      {
        id: 'shanghai-special-ferry',
        category: 'special',
        comfortTitle: '坐一次轮渡或跨河交通，不拍地标，只记录风和人',
        adventureTitle: '用最朴素的方式跨过一条河，看看城市气质有没有变',
        description: '上海的“移动感”不只在地铁里，水面也会重新组织距离。',
        clue: '把重点放在人、风和等待，而不是打卡。',
        journalPrompt: '跨河前后，你对这座城市的感受发生了什么变化？',
        estimatedMinutes: 50,
        rewardBadgeId: 'local_listener'
      },
      {
        id: 'shanghai-special-lane',
        category: 'observe',
        comfortTitle: '在一条老弄堂里找到一个“仍在生活”的瞬间',
        adventureTitle: '离开主路，进一条看上去平平无奇的里弄，直到你觉得自己被这座城接纳了',
        description: '上海的精致背后，仍然保留着大量日常生活的纹理。',
        clue: '关注窗台、晾衣绳、门口椅子和便利店门外。',
        journalPrompt: '你看到的“仍在生活”的证据是什么？',
        estimatedMinutes: 30,
        rewardBadgeId: 'people_watcher'
      },
      {
        id: 'shanghai-special-night-light',
        category: 'night',
        comfortTitle: '去看一条晚上比白天更温柔的路',
        adventureTitle: '寻找一段“灯亮了以后反而更像旧时光”的街景',
        description: '上海的夜不是只有璀璨，还有一些被光线修饰过的旧感。',
        clue: '试试骑楼、窄街、法桐边或有旧招牌的街段。',
        journalPrompt: '是哪一种光线让你忽然停了下来？',
        estimatedMinutes: 35,
        rewardBadgeId: 'night_bloom'
      }
    ]
  },
  {
    id: 'beijing',
    name: '北京',
    region: '北京',
    hero: '大开大合之外，胡同和市场里藏着更私人的北京。',
    accent: '#DC2626',
    center: { latitude: 39.9042, longitude: 116.4074 },
    hiddenSpots: [
      {
        id: 'beijing-hutong-bench',
        name: '胡同长椅',
        vibe: '街坊气',
        description: '适合坐下来听一会儿四周讲话速度的地方。',
        coordinate: { latitude: 39.9289, longitude: 116.4067 },
        unlockRule: '完成胡同相关任务后解锁。'
      },
      {
        id: 'beijing-breakfast-corner',
        name: '早点窗口',
        vibe: '晨间北京',
        description: '不是网红店，但最像真正醒来的城市。',
        coordinate: { latitude: 39.9133, longitude: 116.3991 },
        unlockRule: '完成食物任务后解锁。'
      },
      {
        id: 'beijing-wall-shadow',
        name: '城墙影子位',
        vibe: '历史肌理',
        description: '不是必须进景区，也能感到时间压过来的地方。',
        coordinate: { latitude: 39.9056, longitude: 116.4248 },
        unlockRule: '完成文化或夜间任务后解锁。'
      },
      {
        id: 'beijing-park-chorus',
        name: '公园合唱角',
        vibe: '公共生活',
        description: '大爷大妈的合唱、练字、下棋，是北京温柔的一面。',
        coordinate: { latitude: 39.9388, longitude: 116.3887 },
        unlockRule: '完成公共空间任务后解锁。'
      }
    ],
    specialTemplates: [
      {
        id: 'beijing-special-hutong',
        category: 'special',
        comfortTitle: '走进一条胡同，找到一个让你想坐下来的门口',
        adventureTitle: '连续拐三次弯，不查地图，在胡同里找到今天最喜欢的一扇门',
        description: '北京的尺度很大，但真正的温度常在胡同的门口。',
        clue: '留意门口小板凳、自行车、花盆和贴着胶带的窗户。',
        journalPrompt: '是哪一个门口让你停下？为什么它有一种“有人在这里好好生活”的感觉？',
        estimatedMinutes: 40,
        rewardBadgeId: 'slow_life'
      },
      {
        id: 'beijing-special-breakfast',
        category: 'food',
        comfortTitle: '在北京尝一个你平常早餐不会选的东西',
        adventureTitle: '跟着本地人的节奏吃一顿快速早餐，认真感受它的城市感',
        description: '北京早餐的直接、热气和碳水密度，常常很能说明这座城。',
        clue: '先看排队的速度，再看桌边有没有熟客。',
        journalPrompt: '这份早餐是“治愈”还是“提神”？为什么？',
        estimatedMinutes: 30,
        rewardBadgeId: 'taste_hunter'
      },
      {
        id: 'beijing-special-park',
        category: 'observe',
        comfortTitle: '去一个公园边角，看一段属于北京的集体日常',
        adventureTitle: '在公园边缘站 20 分钟，把你看到的节奏写成三句短句',
        description: '公共空间里的秩序感和松弛感，是理解北京的重要线索。',
        clue: '找唱歌、打球、抖空竹、写地书的地方。',
        journalPrompt: '这些人的动作，让你联想到怎样的北京？',
        estimatedMinutes: 25,
        rewardBadgeId: 'people_watcher'
      }
    ]
  },
  {
    id: 'guangzhou',
    name: '广州',
    region: '广东',
    hero: '热气、糖水、骑楼和雨后的街面，会把这座城的亲切感慢慢推出来。',
    accent: '#059669',
    center: { latitude: 23.1291, longitude: 113.2644 },
    hiddenSpots: [
      {
        id: 'guangzhou-arcade',
        name: '骑楼阴影位',
        vibe: '街面层次',
        description: '楼上楼下、店里店外都在同一个镜头里发生。',
        coordinate: { latitude: 23.1188, longitude: 113.2487 },
        unlockRule: '完成绕路任务后解锁。'
      },
      {
        id: 'guangzhou-dessert-night',
        name: '深夜糖水铺',
        vibe: '温柔收尾',
        description: '晚上最适合坐下来，给这座城市一个甜味结尾。',
        coordinate: { latitude: 23.1321, longitude: 113.2729 },
        unlockRule: '完成夜间或食物任务后解锁。'
      },
      {
        id: 'guangzhou-market',
        name: '街市拐角',
        vibe: '岭南日常',
        description: '蔬菜、水产、汤料和阿姨的议价声，一起构成广州。',
        coordinate: { latitude: 23.1248, longitude: 113.2572 },
        unlockRule: '完成观察类任务后解锁。'
      },
      {
        id: 'guangzhou-riverside',
        name: '珠江边座位',
        vibe: '夜风',
        description: '不一定是最热闹的一段，但很适合给一天留白。',
        coordinate: { latitude: 23.1083, longitude: 113.2688 },
        unlockRule: '完成夜色任务后解锁。'
      }
    ],
    specialTemplates: [
      {
        id: 'guangzhou-special-yumcha',
        category: 'food',
        comfortTitle: '找一家不那么“打卡”的茶楼，点一个你没点过的点心',
        adventureTitle: '跟着周围桌子点一轮，把选择权交给广州人的早餐智慧',
        description: '广州的细腻，很多时候在蒸汽和点心份量里。',
        clue: '先看推车、茶壶和上了年纪的熟客。',
        journalPrompt: '哪一道点心最能代表你今天遇到的广州？',
        estimatedMinutes: 55,
        rewardBadgeId: 'taste_hunter'
      },
      {
        id: 'guangzhou-special-arcade',
        category: 'special',
        comfortTitle: '沿一段骑楼走路，找到一家你愿意进去躲雨或乘凉的小店',
        adventureTitle: '只沿着有骑楼的路走，直到你遇见一家最像“广州”的店',
        description: '骑楼把商业、天气与生活压缩在一条街上。',
        clue: '别急着找老字号，先找门口最有生活感的地方。',
        journalPrompt: '骑楼让这条街和其他城市的街有什么不同？',
        estimatedMinutes: 35,
        rewardBadgeId: 'local_listener'
      },
      {
        id: 'guangzhou-special-dessert',
        category: 'night',
        comfortTitle: '晚上用一碗糖水给今天收尾',
        adventureTitle: '深夜去找一间还亮着灯的糖水铺，写下你离开时的体感',
        description: '广州的夜不是炸裂的，而是带着潮湿和甜味的。',
        clue: '优先选有人默默吃完就走的店。',
        journalPrompt: '这一碗甜味，像是奖励、安慰，还是城市在对你点头？',
        estimatedMinutes: 30,
        rewardBadgeId: 'night_bloom'
      }
    ]
  },
  {
    id: 'hangzhou',
    name: '杭州',
    region: '浙江',
    hero: '湖边之外，运河、茶气和背街水汽把这座城写得更立体。',
    accent: '#0EA5E9',
    center: { latitude: 30.2741, longitude: 120.1551 },
    hiddenSpots: [
      {
        id: 'hangzhou-tea-bench',
        name: '茶气坐标',
        vibe: '静气',
        description: '闻得到茶香、坐得住的地方，比“拍得好看”更重要。',
        coordinate: { latitude: 30.2472, longitude: 120.1179 },
        unlockRule: '完成慢生活或食物任务后解锁。'
      },
      {
        id: 'hangzhou-canal-turn',
        name: '运河转弯位',
        vibe: '流动感',
        description: '杭州不只有西湖，运河边也有一种很温柔的旧感。',
        coordinate: { latitude: 30.3019, longitude: 120.1572 },
        unlockRule: '完成交通或绕路任务后解锁。'
      },
      {
        id: 'hangzhou-night-bridge',
        name: '桥上夜风位',
        vibe: '夜色',
        description: '适合看水、灯和经过的人，把一天安静地收起来。',
        coordinate: { latitude: 30.2708, longitude: 120.1659 },
        unlockRule: '完成夜间任务后解锁。'
      },
      {
        id: 'hangzhou-market-entrance',
        name: '背街市场口',
        vibe: '真实城市',
        description: '杭州的生活感，不全在风景里，也在菜场和早点摊边。',
        coordinate: { latitude: 30.2812, longitude: 120.1486 },
        unlockRule: '完成观察任务后解锁。'
      }
    ],
    specialTemplates: [
      {
        id: 'hangzhou-special-tea',
        category: 'special',
        comfortTitle: '找一个闻得到茶气的地方坐下来，哪怕只待 15 分钟',
        adventureTitle: '去一个不为拍照存在的茶空间，把节奏慢到能听见自己呼吸',
        description: '杭州适合被慢一点地感受，它的美常常不是冲击型的。',
        clue: '茶香、小桌、木头和安静的人群，是不错的信号。',
        journalPrompt: '这 15 分钟里，哪一刻让你觉得这座城开始“安顿”你了？',
        estimatedMinutes: 25,
        rewardBadgeId: 'slow_life'
      },
      {
        id: 'hangzhou-special-canal',
        category: 'detour',
        comfortTitle: '去运河边走一小段，看看杭州的水是不是有第二种表情',
        adventureTitle: '今天不去湖边，改去运河边寻找一段你愿意重复经过的路',
        description: '杭州的水路会把“古典”和“日常”混在一起。',
        clue: '选一段能看到桥、树影和路人的位置。',
        journalPrompt: '这段水边和你想象中的杭州有什么偏差？',
        estimatedMinutes: 35,
        rewardBadgeId: 'local_listener'
      },
      {
        id: 'hangzhou-special-evening',
        category: 'night',
        comfortTitle: '晚上找到一处让人愿意低声说话的地方',
        adventureTitle: '去找一段“像被轻轻调低音量”的夜色街景',
        description: '杭州夜里最迷人的并不一定是亮，而是安静。',
        clue: '桥、岸边、背街咖啡馆门口，都是候选。',
        journalPrompt: '这座城夜里的“音量”是多少？为什么？',
        estimatedMinutes: 30,
        rewardBadgeId: 'night_bloom'
      }
    ]
  },
  {
    id: 'xian',
    name: '西安',
    region: '陕西',
    hero: '城门、面香、夜市与旧街之间，这座城总带着一种厚重的热闹。',
    accent: '#A16207',
    center: { latitude: 34.3416, longitude: 108.9398 },
    hiddenSpots: [
      {
        id: 'xian-city-wall-corner',
        name: '城墙边缘位',
        vibe: '历史压感',
        description: '不一定最壮观，但能让你真正感觉到“城”的存在。',
        coordinate: { latitude: 34.3384, longitude: 108.9522 },
        unlockRule: '完成文化或夜间任务后解锁。'
      },
      {
        id: 'xian-noodle-shop',
        name: '面馆热气点',
        vibe: '碳水能量',
        description: '看着人们埋头吃面，城市会一下子变得具体。',
        coordinate: { latitude: 34.3444, longitude: 108.9303 },
        unlockRule: '完成食物任务后解锁。'
      },
      {
        id: 'xian-market-lane',
        name: '老街支路',
        vibe: '旧城纹理',
        description: '支路上的店铺、居民和墙面，会让景区感变弱很多。',
        coordinate: { latitude: 34.3491, longitude: 108.9445 },
        unlockRule: '完成绕路任务后解锁。'
      },
      {
        id: 'xian-night-smoke',
        name: '夜里烟火点',
        vibe: '夜食',
        description: '不是最网红的位置，但烟火气足够浓。',
        coordinate: { latitude: 34.3369, longitude: 108.9478 },
        unlockRule: '完成夜色任务后解锁。'
      }
    ],
    specialTemplates: [
      {
        id: 'xian-special-wall',
        category: 'special',
        comfortTitle: '找一处能看见城门或城墙的地方，停下来感受“历史尺度”',
        adventureTitle: '离开最热闹的入口，去找一段更安静的城墙边缘',
        description: '西安的厚重感，往往不在讲解里，而在你抬头时的那一秒。',
        clue: '看人少一些、风更明显、可以站着发呆的位置。',
        journalPrompt: '你为什么会在那一刻意识到“这是西安”？',
        estimatedMinutes: 35,
        rewardBadgeId: 'slow_life'
      },
      {
        id: 'xian-special-noodle',
        category: 'food',
        comfortTitle: '去一家看起来“像熟客会来”的面馆，点最基本的一碗',
        adventureTitle: '不做攻略，随机挑一家面馆，把选择交给门口最真实的热气',
        description: '西安的主食感很强，但真正打动人的，是热气里的人情。',
        clue: '优先选进门就能闻到汤、油泼和蒜香的地方。',
        journalPrompt: '这一碗面更像安慰、力量，还是习惯？',
        estimatedMinutes: 40,
        rewardBadgeId: 'taste_hunter'
      },
      {
        id: 'xian-special-night',
        category: 'night',
        comfortTitle: '晚上去一条不那么著名的街，看它怎样自己热闹起来',
        adventureTitle: '跟着夜里的烟火气进入一条支路，直到你找到今晚最喜欢的亮灯点',
        description: '西安夜里不是只剩景观，它会变得更接地气。',
        clue: '看烤炉、排队、塑料凳和慢慢聚起来的人。',
        journalPrompt: '这条街的热闹，是表演性的，还是生活性的？',
        estimatedMinutes: 45,
        rewardBadgeId: 'night_bloom'
      }
    ]
  }
];

export const getCityById = (cityId?: string) => CITY_CATALOG.find((city) => city.id === cityId);

export const getHiddenSpotById = (cityId: string, hiddenSpotId: string) =>
  CITY_CATALOG.find((city) => city.id === cityId)?.hiddenSpots.find((spot) => spot.id === hiddenSpotId);

export const getCityTemplates = (city: City) => [...buildCommonTemplates(city.name), ...city.specialTemplates];
