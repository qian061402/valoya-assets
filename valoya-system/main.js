// 瓦洛亚编年史 · 地图模块。由角色卡的酒馆助手入口加载。
export const version='5.0.0';
export function mount({base,revision='main',check,preview=false}){
const laws="<details name=\"valoya-chapter\"><summary>Ⅰ　关于大陆</summary><article><p>如今是第三纪元，帝国历842年。圣莱茵家族统一了大陆中部的诸国，建立了瓦洛亚疆域最辽阔的帝国。</p><p>各国的语言与货币并不通用。在圣莱茵帝国，一金币兑二十银币，一银币兑十铜币。</p><details><summary>三纪元与第一次圣战</summary><p>第一纪元，神话时代。万物初生，祂闭上双眼沉眠，世界在祂盲目痴愚的梦境中生长。</p><p>第二纪元，征战时代。精灵受到祝福，占据了大陆中心的沃土，建立了属于自己的乌托邦。人类被逼至永夜林海附近，周遭各族虎视眈眈，征战连年。</p><p>人类生来就能使用魔法，但元素会在体内肆意流窜，导致魔力失控、内脏破裂。许多学者开始研究如何减轻施法的代价。</p><p>有一年，一名战士误入精灵的领地。他从没见过那样的地方，回去后说给族人听，却被当成了疯子。</p><p>他以为那是一场梦。直到晚年，他看见自己的小孙子带回来一枚果实。</p><p>那是他在梦里见过的果实。</p><p>他咬了一口。老人没有驾驭魔力的天赋，体内也没有回路，那一口果实引发的魔力乱流绞死了他。</p><p>他的孙子正是日后第一个被种入魔力回路的人类，奥索尔。</p><p>成年后的奥索尔在清剿外敌时也误入了精灵的领地。他比祖父看到了更多。回到故乡后，他将精灵族的事告诉了族人。</p><p>人类经过多年的研究，暗中向精灵发起了战争。第一次圣战就此开始。人类用了一些卑劣的手段，最终将精灵逼至永夜林海。</p><p>第三纪元，人类分封领地，即使坐拥沃土，也依旧各怀心思。</p></details></article></details><details name=\"valoya-chapter\"><summary>Ⅱ　回路和魔法</summary><article><p>人类借助魔力回路，将狂乱的元素转化为身体能够承受的力量。回路通常在七至九岁时种入体内。理论上五岁就可以开辟，但过早开辟可能对身体造成不可逆的损伤。</p><p>成年人也可以为自己激活纹路。只是年纪越大，开辟回路后的潜力越小。开辟回路本身就有生命危险，仍有一些执着的平民会在成年后尝试。</p><details><summary>回路的侵蚀与眼部定点开辟</summary><p>常规回路会随机出现在体表，形似纹身，施法时随魔力流动而发光。随着魔力一次又一次地流经回路，纹路逐渐向内侵蚀，累及邻近的组织与脏器。譬如女性下腹的回路一旦侵蚀子宫，便可能使她失去生育能力。也有极少数人的回路向外侵蚀。</p><p>奥古斯都家族近年开始推广眼部定点开辟技术。手术成功后，施法者能直接看见元素的流动。手术失败则可能损伤大脑，造成情感缺失与认知异常。</p></details><details><summary>四大魔法领域</summary><p>元素魔法以火、水、风、地为基础，施展起来相对简单。绝大多数魔法师都从元素魔法学起。</p><p>复合魔法是元素魔法的变种。如果说元素魔法是1+1，那么复合魔法就是方程式。幻术、空间魔法、契约魔法都属于复合魔法。死灵魔法也属其中一支，但圣莱茵帝国明令禁止使用。</p><p>光明魔法用于治愈和净化，没有攻击力。光明神与生命神的信徒无需开辟回路，凭虔诚的祷告便可借取神力。由于需要吟诵大量祷词，施法过程较为缓慢。</p><p>暗魔法由生灵的负面情绪催生。普通人无法感知，也无法使用。尽管光明教廷与帝国一直在打压暗魔法，仍有不少人对它感兴趣。</p></details></article></details><details name=\"valoya-chapter\"><summary>Ⅲ　皇冠与七席</summary><article><p>圣莱茵家族执掌皇位已有八百余年。如今老皇帝久不露面，皇太子路德维希代父理政。</p><p>民间对路德维希的继位颇有议论，但大多数人希望他是下一任皇帝，因为皇权更替可能影响民生。</p><p>贵族之间多推崇奥古斯都家族，但也不敢太过明显，只是大部分隐隐站队了奥古斯都。这是一个谈论起来会很尴尬的话题，大部分人不会想要聊起这件事。</p><details><summary>皇位选举</summary><p>帝位出缺时，由光明教廷大主教召集七位选帝侯。五位在位公爵、光明教廷大主教与生命神殿大祭司各执一票。皇太子是皇室首推的候选人，其他皇室成员与五位公爵也有资格参选。选帝侯可以把票投给自己。候选人获得四票即可当选，由光明教廷主持加冕。</p><p>倘若一位公爵当选，他依旧保有原先的爵位和封地。日后他的继承人承袭公爵之位，便也一并继承了那张选票。</p></details><details><summary>五大公爵与封地</summary><p>奥古斯都家掌管中部腹地的粮仓、牧场与军粮调度。如今帝国最受追捧的眼部回路开辟技术，也掌握在他们手里。</p><p>北境的温特沃斯家世代统领守军，镇守黑石防线。雪原盛产毛皮与魔兽素材，前线将士的口粮却要从中部运来。</p><p>卡斯特罗家坐拥西陲矿谷，掌握着帝国境内六成的星髓银与魔石矿脉，常年与矮人部族往来。</p><p>南港的法尔科内家统领附魔舰队。海外商船驶入帝国港口，沿途的护航与靠岸后的关税都归他们管。</p><p>卢瑟福家维护东谷与林海交界处的结界，主持古籍保管、教材编纂与学术资格评定。</p></details><details><summary>元老院与皇室</summary><p>元老院审议重大法案、赋税、军费与战争动员。皇帝无法理政时，元老院可以推举摄政。普通议席不附带选帝权。</p><p>各级领主在自己的封地内征税、审案、征召军队。唯独开辟人工魔力回路的批文，无论申请人来自哪一处封地，最终都得盖上皇室的印章。</p></details></article></details><details name=\"valoya-chapter\"><summary>Ⅳ　神殿与禁忌</summary><article><p>光明神信仰是帝国的国教。洗礼、婚礼与葬礼多由光明神官主持。教廷的救济派开设修道院与孤儿院，审判派负责追查异端。</p><p>生命神殿的祭司常年在外行医。农夫、医者与产婆多信奉生命神维塔莉亚。</p><p>民间常把黑发黑眼同时出现视作受污染的征兆。即使只是途经当地，也可能因旁人举报而遭到审判派的拘捕与审讯。</p><details><summary>十二柱正神与各地习俗</summary><p>光明神 · 索拉里斯（两大主神之一 · 秩序、白昼、净化）</p><p>生命神 · 维塔莉亚（两大主神之一 · 治愈、农耕、丰收、生育）</p><p>星辉与智慧之神 · 阿斯特拉（魔法理论、星象、典籍、真理）　白塔皇家学院与东谷学者最常敬奉，信徒在开卷、观星或推演复合法阵前会轻触星纹饰物，祈求头脑清明、免受魔力反噬。</p><p>战争与荣耀之神 · 蒂尔斯（武德、剑锋、胜负、沙场）　北境军民、铁狮军校与骑士阶层推崇，出征前以烈酒擦拭兵刃、战前高呼神名，敬重正面厮杀，鄙视畏战与暗箭伤人。</p><p>沧海与航路之神 · 塔拉萨（深海、航运、渔获、风暴）　南港水手、渔民与海商的头号信仰，新船下水以红酒浇灌船首，出海前向海面抛洒银币祈求平安，严禁在甲板上直呼海难与沉船。</p><p>风神 · 泽菲罗斯（季风、天空、迁徙、自由）　商队、旅人与翼人族的庇佑神，远行前向风中撒盐与酒水祈求顺风。翼人不建神殿，只在云端迎风吟唱。</p><p>誓言与天平之神 · 尤斯提亚（契约、律法、公正、信义）　法官、司法官吏与大商行缔结盟约时常以神名起誓并滴蜡封契，信徒视背信弃义为终生污点。</p><p>锻炉与群山之神 · 沃尔坎（炉火、矿脉、锻造、工艺）　矮人、西陲矿工与铁匠敬奉，开炉淬火或下矿前在铁砧与矿口倾倒烈酒，认为打磨出精良的器物就是最好的祈祷。</p><p>财富与商路之神 · 奥瑞斯（贸易、金币、机运、算计）　帝都商贾、行会与南港富商供奉，开市前习惯擦拭一枚镀金神徽币，讲究等价交换，常靠捐修商道驿站换取福报。</p><p>夜幕与寂静之神 · 诺克提亚（黑夜、安眠、守密、亡者安息）　守墓人、夜巡卫、情报贩子与隐士信奉，葬礼时在逝者眼睑放一枚铜币祈求安眠，进出静默神龛讲究噤声不语。</p><p>欢愉与美酒之神 · 埃洛拉（宴乐、美酒、艺术、情欲）　酒馆老板、吟游诗人、舞女与放浪贵族推崇，聚饮前先将第一口酒泼地敬神，崇尚及时行乐，最反感光明教廷的禁欲清规。</p><p>森林与狩猎之神 · 维尔丹（山林、野兽、弓箭、自然平衡）　边陲猎户、驯兽师与游侠敬奉，进山前在树干系麻绳，猎获后留一块肉归还山林，忌讳滥杀幼兽与纵火焚林。</p></details><details><summary>教廷禁令</summary><p>审判派追查异端、暗系邪术师、死灵法师、血族与蚀血种。生命神殿同样反对死灵术，也坚决反对人体改造。按照教廷的说法，第一纪元失去尘世躯壳的古神是灭世邪神，十二柱正神之中并无祂的席位。</p></details></article></details><details name=\"valoya-chapter\"><summary>Ⅴ　白塔入学须知</summary><article><p>白塔皇家学院每年春末受理入学申请，夏季举行考核，秋初正式入学。新生大多在十四岁左右。</p><p>白塔通常修业十二年。前三年以通识课和基础训练为主，第四年起选定主修，第八年起可参与外勤和遗迹考察。学分未修满的学生可以延毕。</p><details><summary>入学与转学</summary><p>贵族子弟通常由家族递交荐书。平民出身的学生也可以凭地方学堂或导师的推荐参加考试。即使从未受过正规的教育，只要通过学院举办的公开初试，便能取得应考资格。</p><p>入学考先考读写、算学与基础常识，再依个人所长选考术式、剑术、药材辨识或古文释读。报考施法方向的学生还要接受回路与魔力控制力的检查。家境困难的学生可以凭考绩申请奖学金，也可以另寻资助。</p><p>转学生入学时须提交原校的修业记录或军中履历。学院会安排分科考核，已经掌握的课程可以抵扣学分，缺修的基础课仍要补齐。</p></details><details><summary>学院日常</summary><p>星象大礼堂免费供应麦粥、炖菜与黑麦面包。学生也可以在白天无课时凭校徽出入中环商街与大教堂广场。</p><p>学生会在大礼堂外张贴社团招募告示。课余常有学生帮忙抄录法阵笔记、处理药材，或去琉璃温室做杂活，挣些零花钱。</p><p>白塔每晚十点宵禁。钟声响起后，宿舍塔楼会升起感应结界，回廊里的魔导画像也会向值夜宿管告状。</p></details><details><summary>学年节庆</summary><p>丰收节（初秋）　庆贺秋收与新酒开桶，商贸广场连开三天大集市，银铃大道摆满烤肉、热酒与蜜苹果摊。白塔同步办迎新晚宴，也是各派贵族拉拢新生的第一场社交战。</p><p>守夜节（晚秋）　敬奉夜幕与寂静之神诺克提亚。家家窗台点白蜡烛祭奠逝者，市井小孩戴面具讨糖果。市中心的假面舞会上，宾客凭黑色信封入场，披黑斗篷，戴银色假面。白塔当晚放宽宵禁两小时，学生流行提灯去旧钟塔和画像回廊讲鬼故事。</p><p>星灯节（冬末）　敬奉光明神与星辉神阿斯特拉。全城悬满浮空星灯，教堂敲响跨年钟声，亲友互赠暖石或围巾。白塔办年度最高规格的星灯夜宴，皇室与各大公爵齐聚大礼堂。</p><p>花冠节（初春）　敬奉生命神维塔莉亚。民间挂绿枝、互赠鲜花与彩绘魔鸟蛋，年轻人流行交换花束传情。白塔琉璃温室限时开放夜游，春季三院对抗赛也常借机开幕。</p><p>假面节（仲夏）　敬奉光明神索拉里斯与欢愉神埃洛拉。帝都昼夜燃起魔石火盆，街头有花车巡游与露天酒桶，平民贵族戴面具同游。白塔在礼堂办仲夏假面舞会，允许跨年级匿名邀舞。</p></details><details><summary>夏季外勤</summary><p>高年级外勤由带队教师张榜，列明去向、所需专长与风险。学生可自行结队报名，缺员时由教师调配。出发前留存名册与预计归期，逾期失联由学院联络当地守军。返校后各自提交见闻，若队员记述相悖，教师会分开问询。历届外勤手记存入图书馆，涉及伤亡或未解除的诅咒须经带队教师许可方可借阅。</p></details></article></details><details name=\"valoya-chapter\"><summary>Ⅵ　旅人须知</summary><article><p><strong>想体验日常恋爱</strong><br/>→ 雷因、阿尔维德、希尔</p><p><strong>想体验神经病的恋爱</strong><br/>→ 瓦伦丁、卡米尔、奥菲莉亚、罗兰、西尔维安</p><p><strong>想体验帝国政治</strong><br/>→ 罗兰、阿尔维德、学院篇</p><p><strong>想走调查员线</strong><br/>→ 路德维希、芬恩、季怀瑾、酒馆篇</p><p><strong>想走虐恋和真相线</strong><br/>→ 季怀瑾</p><p>世界线和个人路线随开场自动加载，可在首条消息下方调整。世界书中的补充和路线剧情条目请保持关闭。</p><p>调查员线默认开启疯狂值正则，剧情与疯狂值密切相关，请勿关闭。</p></article></details>";

let W,D;
try{W=window.parent;D=W.document;if(!D.body)return}catch{return}
const key='__valoyaFog01';const previousMap=W[key];
const chart=base+'assets/map.webp';const places=[
['圣莱茵帝国 · 帝都','莱茵堡','城墙把莱茵堡围成了好几重。若沿河走，钟楼才敲过一遍，便已从外城穿到了白塔脚下。'],
['莱茵堡 · 白塔南门','银铃大道','安娜太太把奶油塔摆进了橱窗。对面书摊上摊着几本旧法阵笔记，时兴的言情小说得往里找。'],
['白塔皇家学院 · 移动石梯','画像回廊','宵禁后想从这里溜出去，得先摸清石梯的死角。墙上的画像会向值夜宿管告状。'],
['白塔皇家学院 · 魔植培育','琉璃温室','课间常有人来长廊里交换消息。在温室帮忙打理魔植，还能挣几枚零花银币。'],
['白塔皇家学院 · 十二月','图书馆','他把那枚被撞歪了的铃铛拨回原位，突然想起似乎是快要到每年一度的星灯节了。',2],
['莱茵堡 · 商贸广场附近','红松鼠酒馆','麦酒、烤香肠和炖牛肉。商旅、退伍佣兵和偷偷溜出校门的学生挤在一处，聊着北境与南港的消息。'],
['帝都近郊 · 雾崖','暮星法师塔','门前挂着两块牌子，一块写着“皇家天文台”，另一块写着“皇家慈幼院”。打鱼的船远远绕开了崖下的礁滩。'],
['东谷 · 卢瑟福领','圣卢瑟福学院','悬空木廊连着溪谷两岸的青石尖塔。雾里飘来草药和旧羊皮纸的气味，阶梯药圃一直铺到溪边。'],
['东境 · 精灵领地','永夜林海','东部的孩子从小就听过那个故事，若在林中遇见尖耳朵的美丽生灵，千万别接它递来的果实。'],
['永夜林海 · 林缘','静默回廊','脚下的枯枝断了，听不见响。东谷的学生进林前会用绳子把彼此系在一起，出来时再数一遍绳结。'],
['北境 · 霜牙苔原南缘','黑石防线','成群的魔兽正往南迁。山隘背后就是牧场，守军得赶在兽群之前封住隘口。'],
['北境 · 黑石防线','铁狮军校','天还没亮，演武场上就响起了操练的号声。沿山壁上的石阶一路往上，便是前线的烽火台。'],
['西部山脊东侧 · 血族领地','血雾山谷','北境与西陲矿省交界的支脉深处，山谷两侧的灯火隔着红雾亮了起来。',9],
['圣莱茵帝国 · 南部','南港','大雨刚停，香料商掀开了防雨布。法尔科内家的港口终年不冻。',6],
['旧航志 · 大退潮','沉没赤港','大退潮时，水面偶尔会露出一排系船桩。旧航图上，这里还在闹市里，离码头足有三里。'],
['东南礁群 · 水下城镇','鲛人海域','幽灵水母亮起来的时候，织机旁的丝线也映出微光。头顶游过的深渊鲸年年走同一条海路。'],
["莱茵堡 · 外城墙外", "贫民窟", "无灯巷深处烧起了大火，风卷着纸灰越过矮屋。城外林边，一道细细的红痕散进了月光里。", 8],
["莱茵堡 · 二环内城", "皇家剧院", "红丝绒帷幕缓缓升起，台下还有几排空座。灯光熄灭，两尊天使眉心的红宝石却亮了。", 12]
], keys='rheinburg silverbell portrait_gallery glasshouse library red_squirrel evenstar rutherford evernight_forest silent_corridor black_pass iron_lion blood_valley south_harbor drowned_harbor reef_city slums royal_theatre'.split(' '), groups=[
 ['莱茵堡',51,43,[0,1,5,16,17]],['白塔',36,46,[2,3,4]],['暮星法师塔',71,62,[6]],['东谷',79,36,[7]],['永夜林海',89,53,[8,9]],['黑石防线',33,21,[10]],['铁狮军校',50,20,[11]],['血雾山谷',16,30,[12]],['南港',27,71,[13]],['沉没赤港',15,78,[14]],['鲛人海域',83,90,[15]],['南境之海',56,74,[]],
 ['西陲矿省',10,52,[]],['翼人云境',84,7,[]],['矮人王国',83,21,[]],['霜牙苔原',31,13,[]]
];
const landmarks=[
 [6,/铁狮(?:军校|军事学院)/],[9,/沉没赤港/],[10,/鲛人海域|东南礁群/],[2,/暮星(?:法师)?塔|雾崖|皇家天文台|皇家慈幼院/],
 [7,/血雾山谷/],[4,/静默回廊/],[3,/圣卢瑟福学院|卢瑟福学院/],
 [0,/银铃大道|红松鼠酒馆|商贸广场|无灯巷|皇家剧院|(?:皇都|帝都)第一剧院|皇宫|安娜太太的(?:茶点|甜品)铺/],
 [1,/白塔皇家学院|画像回廊|琉璃温室|星象大礼堂|皇家驯兽塔|移动石梯/],
 [13,/翼人云境/],[14,/矮人王国/],[12,/西陲矿省|银髓深渊/],
 [11,/法尔科内群岛|南部群岛|南港外海/],
 [5,/黑石防线/],[15,/霜牙苔原/],[3,/东谷/],[4,/永夜林海/],[8,/南港/],[11,/南境之海/],
 [1,/白塔|^(?:(?:莱茵堡|帝都|皇都)(?:中环)?[\s·，,：:／/\-]*)?图书馆/],
 [0,/莱茵堡|帝都|皇都|贫民窟|学院区/]
];
function region(loc){
 const match=landmarks.find(([,pattern])=>pattern.test(loc.trim()));
 return match?match[0]:-1
}
function ctx(){
 let fallback;
 for(const get of [()=>window.parent.SillyTavern,()=>window.SillyTavern,()=>SillyTavern]){
  try{
   const st=get();if(!st)continue;
   let c;try{c=st.getContext?.()}catch{}
   for(const it of [c,st]){
    if(!Array.isArray(it?.chat))continue;
    if(it.chat.length)return it;
    fallback??=it;
   }
  }catch{}
 }
 return fallback||{};
}
function read(chat,user){
 const history=new Map(),people=new Map(),seen=new Set(),heard=[];let now=null,tick=0;
 for(const m of chat){const floor=m.floor;
  if(m.is_user||m.is_system)continue;
  const text=String(m.mes||'').replace(/<!--[\s\S]*?-->|<(think|thinking|details)\b[^>]*>[\s\S]*?<\/\1>|\x60\x60\x60[\s\S]*?\x60\x60\x60/gi,'');
  for(const a of text.matchAll(/<vscene>\s*([^|｜<>\n]+)[|｜]([^|｜<>\n]+)[|｜]([^|｜<>\n]+)<\/vscene>|<gazette>([\s\S]*?)<\/gazette>/gi)){
   if(a[1]){
    const loc=a[3].trim(),zone=region(loc);if(!loc||loc==='地点')continue;
    now={floor,archived:m.archived,loc,zone,time:a[1].trim(),tick:++tick};if(zone>=0)seen.add(zone);
    for(let name of a[2].split(/[、,，;；]/)){
     name=name.trim().replace(/[（(【\[].*$/,'').trim();
     if(!name||name===user||/^(?:无|你|我|玩家|自己|独自|暂无|无人|user|\{\{user\}\}|在场人物)$/i.test(name))continue;
     if(!history.has(name))history.set(name,[]);
     const log=history.get(name);if(log.at(-1)?.loc===loc)log.pop();log.push({...now,name});
     people.set(name,{...now,name})
    }
   }else{
    const grab=k=>a[4].match(new RegExp('<'+k+'>([^<>]*)</'+k+'>','i'))?.[1].trim();
    const title=grab('headline'),article=grab('article');if(!title||!article)continue;
    const names=[...people.keys()].filter(n=>n.length>1&&(title+' '+article).includes(n));
    if(names.length)heard.unshift({title,article,names,source:grab('source')||'帝国逸闻'})
   }
  }
 }
 return {now,seen,history,people:[...people.values()].sort((a,b)=>b.tick-a.tick),heard,tick}
}
const host=D.createElement('div');host.id='valoya-fog';D.body.append(host);
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
:host{all:initial;--gold:#e5c78e;--edge:#b99c644d;font:15px/1.6 "Songti SC","Noto Serif CJK SC",serif;color:#eee5d6}
*{box-sizing:border-box} [hidden]{display:none!important}
button{background:none;border:0;color:inherit;cursor:pointer;font:inherit;padding:7px 9px}button:focus-visible{outline:1px solid var(--gold)}
#coin{position:fixed;right:9px;top:38%;z-index:3000;touch-action:none;user-select:none;cursor:grab;width:45px;height:45px;border-radius:50%;border:1px solid #dbbc83;background:radial-gradient(#35414a,#11151b);color:var(--gold);padding:3px;box-shadow:0 3px 14px #0006,inset 0 0 0 2px #251c17;opacity:.9}
svg{display:block;width:100%;height:100%}
#veil{position:fixed;inset:0;z-index:3001;background:#080a10ae;display:grid;place-items:center;padding: max(9px,env(safe-area-inset-top)) 9px max(9px,env(safe-area-inset-bottom))}
section{width:min(100%,560px);max-height:min(92dvh,920px);min-width:0;max-width:calc(100vw - 18px);display:flex;flex-direction:column;background:#12161c;border:1px solid #8b7656;box-shadow:0 18px 70px #0009;border-radius:12px;overflow:hidden}
header,nav,.flex{display:flex;align-items:center;justify-content:space-between;gap:5px}
header{padding:8px 12px 6px 16px;color:var(--gold);letter-spacing:.13em}header button{font-size:23px;line-height:1}
nav{border-block:1px solid var(--edge);padding:0 8px}
nav button{flex:1;font-size:14px;padding:9px 1px;color:#b8b2a8;border-bottom:2px solid transparent}
nav .on{color:var(--gold);border-color:var(--gold)}
main{overflow:auto;overscroll-behavior:contain;padding:12px;overflow-wrap:anywhere;min-height:0}
small{display:block;color:#bcb4a7;font-size:12px}b{font-weight:normal;color:var(--gold)}
.map{position:relative;background:#202831;overflow:hidden;border-radius:5px;margin:10px 0}
img{display:block;width:100%;height:auto}.map img{aspect-ratio:2/3;object-fit:contain}
.fog{position:absolute;inset:0;background:radial-gradient(ellipse at 30% 24%,#bbc6c8a8,#273442ae 50%,#9da6a885);backdrop-filter:blur(3px);pointer-events:none}
.pin{position:absolute;transform:translate(-50%,-50%);background:#151b23ed;border:1px solid #caad77;color:#ffe5ac;font-size:12px;border-radius:20px;white-space:nowrap;padding:3px 7px}
.here{background:#f3d9a3;color:#201a14;box-shadow:0 0 14px #ffe19d80}
.row{width:100%;text-align:left;display:block;border-bottom:1px solid var(--edge);padding:10px 3px}
.row span{font-size:14px}.mark{color:var(--gold);font-size:12px;display:block;margin-left:auto}.sel{background:#b5975c20}
p{font-size:14px;line-height:1.85;margin:8px 0}.grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}.grid button{border:1px solid var(--edge);border-radius:5px;font-size:14px}
details{padding:10px 0;border-bottom:1px solid var(--edge)}summary{cursor:pointer}
section{width:min(94vw,890px);max-height:93dvh;border:4px double #815733;color:#3d2919;background:radial-gradient(ellipse,#fff0cb99,transparent 70%),linear-gradient(110deg,#dec08e,#f9e6bc 30%,#efdbb0 82%,#d4b784);border-radius:3px;box-shadow:inset 0 0 32px #77441444,0 16px 80px #000a;position:relative}
section:before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.19;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='t'%3E%3CfeTurbulence baseFrequency='.51' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23t)'/%3E%3C/svg%3E")}
#veil{background:#100c0ad6}header{color:#523118;font-weight:bold;font-size:19px;justify-content:center;position:relative;padding:13px}
header:before,header:after{content:'✧';color:#945c2d;font-size:16px;margin:0 4px}header button{position:absolute;right:6px;top:6px}
nav{border-color:#8a592c73;justify-content:center}nav button{flex:1;max-width:146px;color:#705235;letter-spacing:.12em}nav .on{color:#872d20;border-color:#872d20;font-weight:bold}
main{padding:14px;scrollbar-color:#95673f66 transparent}
b,small{color:#634427}b{font-weight:600}small{font-size:13px}
.map{background:#e3c790;border-radius:0;margin:0;position:relative}
.map img{aspect-ratio:3/2}
.fog{inset:0;background:radial-gradient(ellipse at top,#faebcbac,#f8e6beb0 60%,#f6dfb976);backdrop-filter:sepia(.75) saturate(.52);-webkit-backdrop-filter:sepia(.75) saturate(.52);border-radius:3%}
.pin{font-size:clamp(12px,1.8vw,16px);padding:1px 4px;color:#392211;background:#fae7bc;border:1px solid #79522e;border-radius:1px;box-shadow:0 1px 4px #32170780;line-height:1.45;transform:translate(-50%,3px)}
.pin:before{content:'';position:absolute;top:-8px;left:50%;width:8px;height:8px;border:1px solid #ffe8b1;transform:translateX(-50%) rotate(45deg);background:#51341a;box-shadow:0 0 0 1px #623517}
.pin.here,.pin.here:before{color:#ffebbc;background:#8e2821}
.row,details,.grid button{border-color:#87552555}
.grid button{border-radius:0}.grid button:hover,.row:hover{background:#8e5d2920}
.row{padding:9px 4px}.row summary{list-style:none;cursor:pointer}.row summary b:after{content:' ＋';font-size:12px;color:#8a5a35}.row[open] summary b:after{content:' －'}
.trail{border-left:1px solid #996535;margin:9px 0 2px 6px;padding-left:12px}
.trail button{padding:3px 0;text-align:left;font-size:14px}
.trail button:before{content:'◇';margin-left:-20px;background:#f2dcae;margin-right:8px}
.pane{overflow:auto;max-height:62dvh;overscroll-behavior:contain}
.zoom .map{width:max(170%,710px)}.meta{margin:10px 0;display:flex;align-items:center;justify-content:space-between;gap:6px}
.meta button{white-space:nowrap;border:1px solid #98683d80;padding:4px 8px;font-size:13px}
#saved{float:none!important;text-align:center;color:#785b39!important;letter-spacing:.1em;font-size:11px;padding:5px}
@media(max-width:520px){main{padding:8px}header{font-size:16px;padding:10px}header button{top:1px}nav button{padding:7px 0}.pin{padding:1px 2px;font-size:11px}.row small{font-size:12px}.meta{font-size:14px}section{width:96vw}#veil{padding-inline:2vw}}
@media(max-height:500px){header{display:none}nav{padding-right:45px}#landclose{display:block!important;position:absolute;right:4px;top:0;font-size:18px;padding:3px 12px}main{padding:5px}.pane{max-height:72dvh}}
.pane .map{width:100%;max-width:none!important}.pane.zoom .map{width:max(170%,710px)}
@media(max-height:500px){.pane:not(.zoom) .map{width:min(100%,106dvh);margin:auto}}
.map .pin:before{display:none}.map .pin{overflow:visible;line-height:1.4}.point{position:absolute;top:var(--ay);left:var(--ax);width:8px;height:8px;background:#674322;box-shadow:0 0 0 1px #462907;border:1px solid #fff1d5;transform:translate(-50%,-50%) rotate(45deg)}.here .point{background:#a01f11}.pin.here{z-index:2}.map{margin-inline:auto}
@media(min-height:501px){.pane:not(.zoom) .map{width:min(100%,91dvh)}}
.map>img{filter:saturate(.56) sepia(.09) contrast(.96)}
.tools,.lampPanel,.batch{display:flex;align-items:center;gap:6px}
.tools{margin:0 0 9px;flex-wrap:wrap}
.tools button,.batch button{border:1px solid #98683d88;color:#5d381b;padding:5px 10px;line-height:1.5;font-size:14px;background:#fff4da55;white-space:nowrap}
.tools button:last-child{margin-left:auto}
.tools .light{background:#6b3823;color:#fff2d7;border-color:#5c321d}
.lampPanel{flex-wrap:wrap;margin:0 0 9px;justify-content:space-between}
.batch button{font-size:13px;padding:3px 8px}.batch button:disabled{opacity:.45;cursor:default}
.map .manual{color:#fffbdf;background:#365651;border-color:#223e3b}.manual .point{background:#365651}
.map .waiting{background:#f2e1c6d9;color:#655038;border:1px dashed #846342;box-shadow:none}.waiting .point{background:#ffefd2;border-color:#f8eecd}
.map .chosen{outline:2px solid #fff4cd}.notice{padding-top:6px}.map .pin{touch-action:manipulation}
.tools button:focus-visible,.pin:focus-visible,.batch button:focus-visible{outline:2px solid #683820;outline-offset:1px}
@media(max-width:520px){.tools{gap:4px;justify-content:space-between}.tools button{padding:6px 5px;font-size:13px}.lampPanel small{font-size:12px}.lampPanel{gap:4px}.batch{gap:4px}}
@media(max-width:360px){.tools button{font-size:12px;padding:6px 3px}}
.pin .who{display:block;max-width:8.5em;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;font-size:.89em;color:inherit;letter-spacing:0;font-weight:bold}
.pin.draft{border:1px dashed #18433c;background:#e7e8c3;color:#173f39}
.pin .who:empty{display:none}
.pin[data-zone].chosen{outline:2px solid #9e3d23}
.tools button{margin:0}
.shade{position:fixed;inset:0;z-index:4;display:grid;place-items:center;background:#180f0acf;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom));overscroll-behavior:contain}
.sheet{width:min(510px,calc(100vw - 22px));max-height:min(89dvh,780px);display:flex;flex-direction:column;overflow:hidden;color:#432e1b;border:4px double #85582e;border-radius:4px;background:radial-gradient(ellipse at 45% 20%,#fff1ce,#f1deb5 76%,#dec08e);box-shadow:inset 0 0 23px #77441424,0 20px 90px #130a04b0}
.sheetbar,.lochead,.witness,.drow,.quick,.sendbar{display:flex;align-items:center;gap:7px}
.sheetbar,.lochead,.witness{justify-content:space-between}
.sheetbar{flex-shrink:0;border-bottom:1px solid #88532f66;padding:7px 13px;background:#8b4c2010}
.sheetbar strong{color:#532817;font-size:17px;letter-spacing:.03em}
.sheetbar button{padding:6px 3px 6px 8px;font-size:14px;color:#773920}
.sheetbody{padding:12px 14px;overflow:auto;min-height:0;overscroll-behavior:contain;scrollbar-color:#95673f66 transparent;overflow-wrap:anywhere}
.witness,.drow{min-height:48px;border-bottom:1px solid #87552544;padding:5px 0;font-size:14px}
.witness>small{max-width:45%;text-align:right}
.quick{flex-wrap:wrap}.quick b{margin-right:auto}
.drow label{flex:1;display:flex;gap:7px;align-items:center;min-width:0;min-height:38px;cursor:pointer}
.drow label span{min-width:0;white-space:normal;overflow-wrap:anywhere}
.drow button,.quick button,.subtle{font-size:13px;line-height:1.4;padding:6px 7px;cursor:pointer;border:1px solid #93633770;color:#653518;border-radius:3px}
.drow .minus{min-width:35px;font:21px/1 system-ui;color:#892e1d;border-color:#963e224d}
.composer{padding:9px 0 2px;overflow-wrap:anywhere}
.solid{color:#fff1d6;background:#6d3421;border:1px solid #562714;border-radius:3px;padding:8px 12px;font-size:14px}
.solid:disabled{opacity:.5;cursor:default}.preview,.savedmark{margin-block:6px}.savedmark{text-align:center;color:#32534b}.empty{padding:17px 4px;text-align:center}
.sendbar{flex-wrap:wrap}.send{flex:auto}
.roster{padding-top:0;padding-bottom:6px}
.roster details{padding:0;border-bottom:1px solid #96603650}
.roster summary{padding:10px 0;line-height:1.55;font-size:14px;font-weight:600;color:#643a21;min-height:43px}
.roster summary small{float:right;color:#805b36;font-weight:normal;letter-spacing:.04em}
.names{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:12px}
.person{border:1px solid #91623275;border-radius:3px;display:flex;align-items:center;justify-content:flex-start;gap:5px;background:#fff7dc60;min-height:43px;cursor:pointer;padding:5px;color:#533119;font-size:14px}
.person:has(:checked){background:#733520;color:#ffefd0;border-color:#542618}
.drow input,.person input{flex:none;appearance:auto;width:16px;height:16px;margin:0;accent-color:#77391e;cursor:pointer}
.person input{accent-color:#edce91}
.person span{min-width:0;line-height:1.3;overflow-wrap:anywhere}
.regionedit{display:flex;align-items:center;gap:10px;padding:12px 0 4px}
.sheet input:not([type=checkbox]),.sheet select{width:100%;min-width:0;line-height:1.5;font-family:inherit;font-size:16px;color:#412512;background:#fff1ce;border:1px solid #91613288;border-radius:3px;padding:7px;margin-bottom:9px}
.sheet select{flex:1;margin:0}
.specific .quick{margin-bottom:8px}.pickfoot{flex-shrink:0;padding:9px 13px;border-top:1px solid #87552566;background:#f0dbb3}
.pickfoot small:not(:empty){padding-bottom:5px;color:#86391c;overflow-wrap:anywhere;max-height:13dvh;overflow:auto}
.confirm{width:100%;min-height:42px;font-size:15px;letter-spacing:.08em}
.sheet button:focus-visible,.composer button:focus-visible{outline:2px solid #905227;outline-offset:1px}
.shade button,.shade label,.shade summary,.composer label{touch-action:manipulation}
@media(max-width:780px){.map .pin .who{font-size:10px;max-width:6em}.drow button{padding:6px 5px}.drow{gap:4px}}
@media(max-width:450px){.sheetbody{padding-inline:10px}.names{grid-template-columns:repeat(2,minmax(0,1fr))}.person{padding-inline:10px;gap:9px}.sheetbar strong{font-size:16px}.sheetbar{padding:6px 10px}}
@media(max-height:500px){.sheet{max-height:93dvh}.sheetbar{padding-block:2px}.pickfoot{padding-block:4px}.person{min-height:37px}}
footer{display:flex;justify-content:center;align-items:center;gap:10px;font-size:12px;color:#674527;border-top:1px solid #8a592c55;letter-spacing:.05em}
footer button{padding:6px 10px;color:#742919;text-decoration:underline;text-underline-offset:3px}
.laws{padding:0 8px 12px;max-width:660px;margin:auto}
.laws summary{padding:5px 0;line-height:1.8;color:#6f301b}
.laws>details>summary{font-size:16px;letter-spacing:.1em;font-weight:600}
.laws article>details{padding:5px 10px;background:#fff6de49}
.laws p{line-height:1.9;font-size:15px}
@media(max-width:520px){nav{gap:0;padding:0 4px}nav button{letter-spacing:.03em;min-height:42px}header{padding-block:11px}#close{padding:9px 12px}footer button{min-height:36px}}
@media(max-height:500px){footer{line-height:1}footer button{padding-block:4px}}
</style>
<button id="coin" aria-label="打开瓦洛亚编年史" title="瓦洛亚编年史"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-dasharray="1 2"/><path d="M20 1L24 16 38 20 24 24 20 39 16 24 2 20 16 16Z" fill="currentColor"/><path d="M20 20V2L24 16 38 20ZM20 20V38L16 24 2 20Z" fill="#92754a"/><circle cx="20" cy="20" r="3" fill="#792c27" stroke="#fff0cb"/></svg></button>
<div id="veil" hidden><section role="dialog" aria-label="瓦洛亚编年史"><header>瓦洛亚编年史<button id="close" aria-label="收起地图">×</button></header><nav></nav><button id="landclose" style="display:none" aria-label="关闭地图">×</button><main></main><footer><span id="ver"></span><button id="upgrade" type="button">检查更新</button></footer></section></div>`;
const $=q=>root.querySelector(q),coin=$('#coin'),veil=$('#veil'),main=$('main');
function add(p,tag,text,cls,fn){const n=D.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;if(fn)n.onclick=fn;p.append(n);return n}
let state,tab=0,zone=-1,site=-1,asset={},full=false;
function picture(p,k){
 const img=add(p,'img');img.alt=k==='world'?'瓦洛亚大陆':k==='tower'?'白塔皇家学院':places[keys.indexOf(k)]?.[1]||'';
 if(asset[k])img.src=asset[k];if(preview)return;
 const path=(full?'atlas-v3-hd/':'atlas-v3/')+k+'.webp';
 const probe=new W.Image();let attempt=0;
 probe.referrerPolicy='no-referrer';probe.onload=()=>{if(img.isConnected)img.src=probe.src};
 probe.onerror=()=>{if(!attempt++&&img.isConnected)probe.src='https://cdn.jsdelivr.net/gh/qian061402/valoya-assets@main/'+path};
 probe.src='https://raw.githubusercontent.com/qian061402/valoya-assets/main/'+path;
}
function go(t,z=-1,i=-1){if(t!==0)resetInputs();tab=t;zone=z;site=i;full=false;render();main.scrollTop=0}
const ver=$('#ver'),upgrade=$('#upgrade');
const label='V'+version+(revision==='main'?'':' · '+revision.slice(0,7));
ver.textContent=label;
upgrade.onclick=async()=>{
 upgrade.disabled=true;ver.textContent='正在检查…';
 try{ver.textContent=await check()||label}finally{upgrade.disabled=false}
};
const tabs=['行迹图','目击','传闻','风物志','法则'].map((v,i)=>add($('nav'),'button',v,'',()=>go(i)));
function list(p,arr){
 for(const a of arr){
 const row=add(p,'details','','row'),summary=add(row,'summary');
 const line=add(summary,'div','','flex');add(line,'b',a.name);add(line,'small',a.time);
 add(summary,'span',a.loc);
 const trail=add(row,'div','','trail');
 for(const item of [...state.history.get(a.name)].reverse()){
  const btn=add(trail,'button',item.loc,'',()=>go(0,item.zone));btn.disabled=item.zone<0;
  add(trail,'small',item.time+(item.archived?' · 原第 ':' · 第 ')+item.floor+' 楼')
 }
 }
}
function manual(b){
 const names=new Set(Array.isArray(b?.lit)?b.lit:[]);
 return new Set(groups.flatMap(([n],i)=>names.has(n)?[i]:[]))
}
const starts={"3":"水流溢出。从他修长的双手中溢出","7":"“诶，你们听说了吗？最近都在传","8":"掠过的风声、喘息声","12":"奇装异服的歌舞者在后台人头攒动","2":"十二月份，恰入隆冬，天气愈发","4":"……一开始只是，这位随心所欲","6":"“……我是真的觉得，他脑子有","10":"日轮沉沉落下，天空浸染墨色，"};
const openings={
 3:['罗兰','白塔皇家学院 · 下午茶庭院'],
 2:['雷因','白塔皇家学院 · 星灯节礼堂'],
 4:['西尔维安','白塔皇家学院 · 幻术课教室'],
 6:['瓦伦丁、卢卡斯','南境之海 · 船上'],
 7:['希尔','莱茵堡 · 学院区 · 第三条河道旁的树上'],
 8:['芬恩','莱茵堡 · 城外林边溪畔'],
 10:['金发小姐','莱茵堡 · 守夜节假面舞会'],
 12:['银面具青年','莱茵堡 · 皇家剧院']
};
function startOf(c){
 const m=c.chat?.[0];if(!m||m.is_user||m.is_system)return '';
 const first=String(m.mes||m.swipes?.[m.swipe_id||0]||'').trim();
 if(/^【(?:瓦洛亚地图|待填\d+)】$/.test(first))return 'home';
 return Object.keys(starts).find(i=>first.startsWith(starts[i]))||''
}
function viewRows(c){
 const start=startOf(c),entry=openings[start];
 if(!entry||/<vscene>/i.test(String(c.chat?.[0]?.mes||'')))return book.rows;
 const [names,where]=entry;
 return [{floor:0,mes:'<vscene>开场|'+names+'|'+where+'</vscene>'},...book.rows]
}
let draftKey='',drafts=[],editing=false;
let chosen=new Set(),inserted=null;
const sessions=new Map();
function draftId(c){
 return 'valoya.marks.v1.'+JSON.stringify([identity(c),startOf(c)])
}
function resetInputs(){resetMarksView()}
function loadDrafts(c){
 const token=draftId(c);if(token===draftKey)return;
 draftKey=token;resetInputs();inserted=null;
 const saved=sessions.get(token)||(id&&get(token));
 drafts=Array.isArray(saved)?uniqueByName(saved.filter(d=>typeof d?.name==='string'&&typeof d.loc==='string'&&Number.isInteger(d.zone)&&groups[d.zone])):[];
}
function saveMarks(){
 sessions.set(draftKey,drafts);
 const ok=id&&save(draftKey,drafts);
 return ok?'草稿已存本机':'草稿保留至本次会话结束'
}
function currentDraft(){
 if(draftId(ctx())===draftKey)return true;
 refresh(true);return false
}
 const areas=['皇城与内城','中环 · 星穹顶','帝都近郊 · 雾崖','圣卢瑟福学院','精灵领地','北境山隘','防线山壁 · 演武场','西部山脊东侧','造船厂与码头','退潮后露出的系船桩','东南礁群水下城镇','近海航路','矿轨与冶炼场','云冠山脉上空','云冠山脉深处','黑石防线以北'];
const catalog=[["主要人物", ["雷因", "罗兰", "西尔维安", "阿尔维德", "瓦伦丁", "希尔", "芬恩", "卡米尔", "奥菲莉亚", "路德维希", "塞伦"]], ["白塔与暮星法师塔", ["康拉德", "伊莎贝拉", "加雷斯", "老伯纳德", "克拉拉", "罗恩", "克莱尔", "特米莉亚", "巴特", "托比"]], ["帝国权势", ["海因里希", "阿尔弗雷德", "奥斯温", "埃里克", "罗德里戈", "弗雷娅", "克劳迪奥", "杰拉德", "赫尔曼", "吕西安", "塞西莉亚", "玛蒂尔达", "奥托"]], ["北境与阿什菲尔家", ["伊莱娅", "老鲁克", "文森特", "维奥莱特", "诺亚"]], ["教廷与神殿", ["克莱门特", "哈利恩", "玛莎修女", "伊芙琳"]], ["南港舰队", ["卢卡斯", "卡特丽", "马泰奥"]], ["市井与地下势力", ["格雷格", "薇薇安", "安娜太太"]], ["其他", ["多米", "巨人族首领", "克拉肯"]]];
const aliases=new Map(Object.entries({"克拉拉·法尔科内":"克拉拉","罗恩·诺克":"罗恩","克莱尔·霍克":"克莱尔","特米莉亚·卡斯特罗":"特米莉亚","雷茵": "雷因", "瓦伦廷": "瓦伦丁", "阿尔维特": "阿尔维德", "路德维西": "路德维希", "奥菲利亚": "奥菲莉亚", "奥菲利亚·德·索维尔": "奥菲莉亚", "梅尔教授": "西尔维安", "西尔教授": "西尔维安", "季怀瑾": "塞伦", "季懷瑾": "塞伦", "赛伦": "塞伦", "瑟伦": "塞伦", "玛莎": "玛莎修女", "伯纳德": "老伯纳德", "黑玫瑰": "薇薇安", "火鼠": "格雷格", "七号": "巴特", "雷因·阿什菲尔": "雷因", "罗兰·奥古斯都": "罗兰", "西尔维安·梅尔": "西尔维安", "阿尔维德·温特沃斯": "阿尔维德", "瓦伦丁·法尔科内": "瓦伦丁", "卡米尔·德·索维尔": "卡米尔", "奥菲莉亚·德·索维尔": "奥菲莉亚", "路德维希·圣莱茵": "路德维希", "康拉德·冯·莱因哈特": "康拉德", "伊莎贝拉·莫里斯": "伊莎贝拉", "加雷斯·霍克": "加雷斯", "海因里希·圣莱茵": "海因里希", "阿尔弗雷德·奥古斯都": "阿尔弗雷德", "奥斯温·卢瑟福": "奥斯温", "埃里克·卢瑟福": "埃里克", "罗德里戈·卡斯特罗": "罗德里戈", "弗雷娅·温特沃斯": "弗雷娅", "克劳迪奥·阿什菲尔": "克劳迪奥", "杰拉德·圣克莱尔": "杰拉德", "赫尔曼·维兰德": "赫尔曼", "吕西安·瓦莱丽": "吕西安", "塞西莉亚·瓦莱丽": "塞西莉亚", "玛蒂尔达·蒙哥马利": "玛蒂尔达", "奥托·莫里斯": "奥托", "伊莱娅·温特沃斯": "伊莱娅", "文森特·阿什菲尔": "文森特", "维奥莱特·阿什菲尔": "维奥莱特", "诺亚·阿什菲尔": "诺亚", "克莱门特·范斯": "克莱门特", "哈利恩·梅林": "哈利恩", "伊芙琳·罗森塔尔": "伊芙琳", "卢卡斯·科尔": "卢卡斯", "卡特丽·法尔科内": "卡特丽", "马泰奥·贝尔蒂": "马泰奥"}));
function canonicalName(name){
 const key=name.trim().replace(/\s*([·•・])\s*/g,'·');
 return aliases.get(key)||key
}
function uniqueByName(rows){
 const names=new Set();
 return rows.filter(a=>{
  const n=canonicalName(a.name);
  if(!n||names.has(n))return false;
  names.add(n);return true
 })
}
function pinView(){
 return uniqueByName([...drafts.map(d=>({...d,manual:true,time:'草稿'})),...state.people])
}
let sheet=null,showAll=false;
function dismissSheet(){
 sheet?.remove();sheet=null;editing=false;
 $('section').inert=false;
}
function backToMap(i){
 dismissSheet();
 if(!state||veil.hidden)return;
 const pane=main.querySelector('.pane');
 const prev=[main.scrollTop,pane?.scrollTop||0,pane?.scrollLeft||0,pane?.classList.contains('zoom')];
 render();
 const newPane=main.querySelector('.pane');
 if(newPane&&prev[3])main.querySelector('.zoomBtn')?.click();
 main.scrollTop=prev[0];
 if(newPane){newPane.scrollTop=prev[1];newPane.scrollLeft=prev[2]}
 const btn=main.querySelector('.pin[data-zone="'+i+'"]');
 if(btn&&!btn.hidden)btn.focus({preventScroll:true});
 else main.querySelector('.placesBtn')?.focus({preventScroll:true});
}
function openSheet(i,caption,back,selecting){
 editing=true;
 if(!sheet)sheet=add(veil,'div','','shade');
 sheet.replaceChildren();sheet.onclick=e=>{if(e.target===sheet)back()};
 const panel=add(sheet,'div','','sheet'+(selecting?' selecting':''));
 panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label',caption);
 const head=add(panel,'div','','sheetbar');
 add(head,'strong',caption);
 const end=add(head,'button',selecting?'‹ 返回':'返回地图',selecting?'back':'done',back);
 const content=add(panel,'div','','sheetbody');
 $('section').inert=true;
 end.focus({preventScroll:true});
 return {panel,content}
}
function resetMarksView(){dismissSheet();showAll=false;chosen.clear()}
function promptText(items){return '【提示：'+items.map(d=>d.name+'在'+d.loc).join('；')+'】'}
function draftControls(p,zoneId=-1){
 const local=zoneId<0?drafts:drafts.filter(d=>d.zone===zoneId);
 const undoReady=inserted&&inserted.key===draftKey&&D.querySelector('#send_textarea')?.value?.endsWith(inserted.suffix);
 if(!local.length&&!undoReady&&!chosen.size)return;
 const box=add(p,'div','','composer');
 const lines=[];
 if(local.length){
  const head=add(box,'div','','quick');
  add(head,'b','我的标记');
  if(local.length>1){
   add(head,'button','全选','subtle',()=>{local.forEach(d=>chosen.add(d.name));sync()});
   add(head,'button','全不选','subtle',()=>{chosen.clear();sync()});
  }
  for(const d of local){
   const row=add(box,'div','','drow'),label=add(row,'label'),tick=add(label,'input');
   tick.type='checkbox';tick.value=d.name;
   tick.setAttribute('aria-label','选择'+d.name);
   tick.onchange=()=>{if(tick.checked)chosen.add(d.name);else chosen.delete(d.name);sync()};
   const t=add(label,'span');add(t,'b',d.name);
   if(zoneId<0||d.loc!==groups[d.zone][0])add(t,'small',d.loc);
   lines.push([tick,d.name]);
   if(drafts.length>1)add(row,'button','仅此人','only subtle',()=>{chosen.clear();chosen.add(d.name);sync()});
   add(row,'button','编辑','subtle',()=>picker(d.zone,d,zoneId<0));
   const del=add(row,'button','−','minus',()=>{
    if(!currentDraft())return;
    drafts=drafts.filter(a=>a!==d);chosen.delete(d.name);
    const msg=saveMarks();if(zoneId<0)render();else locationSheet(zoneId,msg)
   });
   del.setAttribute('aria-label','移除'+d.name)
  }
 }
 const preview=add(box,'small','','preview');preview.setAttribute('role','status');
 const bar=add(box,'div','','sendbar');
 const send=add(bar,'button','','solid send',()=>insertIntoMessage(box,preview));
 if(undoReady)add(bar,'button','撤回输入框中的提示','subtle undo',()=>insertIntoMessage(box,preview,true));
 function sync(){
  for(const [tick,n] of lines)tick.checked=chosen.has(n);
  const items=drafts.filter(d=>chosen.has(d.name));
  preview.textContent=items.length?promptText(items):local.length?'只勾选要随回复发送的人。':'';
  send.textContent='加入回复（'+items.length+'）';send.disabled=!items.length;
  send.hidden=!items.length&&!local.length;
 }
 sync()
}
function locationSheet(i,msg=''){
 if(!currentDraft())return;
 const {content}=openSheet(i,groups[i][0],()=>backToMap(i),false);
 if(areas[i])add(content,'small',areas[i]);
 const bar=add(content,'div','','lochead');
 add(bar,'b','当地人物');
 add(bar,'button','＋ 添加人物','solid addPerson',()=>picker(i));
 const here=pinView().filter(a=>a.zone===i);
 if(!here.length)add(content,'small','这里还没有人物标记。','empty');
 for(const a of here.filter(a=>!a.manual)){
  const row=add(content,'div','','witness');
  const label=add(row,'div');add(label,'b',a.name);add(label,'small',a.loc);
  add(row,'small','目击 · '+a.time)
 }
 draftControls(content,i);
 if(msg){const notice=add(content,'small',msg,'savedmark');notice.setAttribute('role','status')}
}
function picker(i,editingRow=null,fromMap=false){
 if(!currentDraft())return;
 const back=()=>fromMap?backToMap(i):locationSheet(i);
 const {panel,content}=openSheet(i,(editingRow?'编辑标记':'添加人物')+' · '+groups[i][0],back,true);
 content.classList.add('roster');
 let place=i;
 const picked=new Set(),inputs=new Map(),used=new Set();
 const extras=uniqueByName([...state.people,...drafts]).filter(a=>!catalog.some(([,names])=>names.includes(canonicalName(a.name)))).map(a=>a.name);
 let choice,where,details,custom;
 function selected(){
  const names=new Map([...picked].map(n=>[canonicalName(n),n]));
  const val=custom.value.trim();
  if(val){const k=canonicalName(val);names.set(k,inputs.get(k)?.value||k)}
  return [...names.values()]
 }
 function sync(){
  const names=selected(),n=names.length;
  confirm.textContent=editingRow?'保存修改':n?'确定添加（'+n+'）':'确定添加';
  confirm.disabled=!n||editingRow&&n!==1;
  const move=drafts.filter(d=>d.zone!==place&&names.some(n=>canonicalName(d.name)===canonicalName(n)));
  status.textContent=move.length?'将移至'+groups[place][0]+'　'+move.map(a=>a.name).join('、'):'';
 }
 function group(title,names,open){
  if(!names.length)return;
  const block=add(content,'details','','category');block.open=open;
  const summary=add(block,'summary',title);add(summary,'small',String(names.length));
  const grid=add(block,'div','','names');
  for(const name of names){
   const id=canonicalName(name);if(used.has(id))continue;used.add(id);
   const label=add(grid,'label','','person');
   const tick=add(label,'input');tick.type='checkbox';tick.value=name;
   inputs.set(id,tick);
   add(label,'span',name);
   if(editingRow&&id===canonicalName(editingRow.name)){tick.checked=true;picked.add(name);block.open=true}
   tick.onchange=()=>{
    if(editingRow&&tick.checked){for(const other of inputs.values())if(other!==tick)other.checked=false;picked.clear();custom.value=''}
    if(tick.checked)picked.add(name);else picked.delete(name);sync()
   }
  }
 }
 if(editingRow){
  const wrap=add(content,'label','所在地区','regionedit');
  choice=add(wrap,'select');groups.forEach(([name],idx)=>add(choice,'option',name).value=String(idx));
  choice.value=String(i);choice.onchange=()=>{place=Number(choice.value);where.value='';setSites();sync()}
 }
 group(...catalog[0],true);
 group('已遇见与自定义',extras,true);
 for(const [title,names] of catalog.slice(1))group(title,names,false);
 const own=add(content,'details','','custom');add(own,'summary','自定义人物');
 custom=add(own,'input');custom.type='text';custom.maxLength=32;custom.placeholder='输入新人物的名字';custom.setAttribute('aria-label','自定义姓名');
 custom.oninput=()=>{if(editingRow&&custom.value.trim()){picked.clear();for(const tick of inputs.values())tick.checked=false}sync()};
 details=add(content,'details','','specific');add(details,'summary','具体地点（可选）');
 const sites=add(details,'div','','quick');
 where=add(details,'input');where.maxLength=60;where.placeholder='也可以填写更具体的位置';where.setAttribute('aria-label','具体地点');
 function setSites(){
  sites.replaceChildren();
  for(const j of groups[place][3]){
   const name=places[j][1];if(name===groups[place][0])continue;
   add(sites,'button',name,'subtle',()=>{where.value=name})
  }
 }
 setSites();
 if(editingRow&&editingRow.loc!==groups[i][0]){where.value=editingRow.loc;details.open=true}
 const foot=add(panel,'div','','pickfoot');
 const status=add(foot,'small','','status');status.setAttribute('role','status');
 const confirm=add(foot,'button','','solid confirm',()=>{
  if(!currentDraft())return;
  const names=selected();if(!names.length||editingRow&&names.length!==1)return;
  const sub=where.value.trim(),label=groups[place][0];
  if(names.some(n=>!n||/[\r\n【】<>；;]/.test(n))||/[\r\n【】<>；;]/.test(sub)){status.textContent='请检查自定义姓名或地点里的特殊符号。';return}
  if(editingRow&&drafts.some(d=>d!==editingRow&&canonicalName(d.name)===canonicalName(names[0]))){status.textContent='已有该人物的标记，直接编辑原标记即可。';return}
  const loc=sub?(region(sub)===place||sub.startsWith(label+' · ')?sub:label+' · '+sub):label;
  for(const name of names){
   const old=editingRow||drafts.find(d=>canonicalName(d.name)===canonicalName(name));
   if(old){
    if(chosen.delete(old.name))chosen.add(name);
    Object.assign(old,{name,loc:!sub&&!editingRow&&old.zone===place?old.loc:loc,zone:place})
   }else drafts.push({name,loc,zone:place})
  }
  locationSheet(place,saveMarks())
 });
 sync()
}

function insertIntoMessage(box,status,remove=false){
 if(!currentDraft())return;
 const target=D.querySelector('#send_textarea');
 if(!target||target.disabled||target.readOnly||typeof target.value!=='string'){
  status.textContent='当前无法写入输入框，草稿已保留。';return
 }
 const lines=drafts.filter(d=>chosen.has(d.name));
 if(!lines.length&&!remove)return;
 let body=target.value;
 if(inserted&&inserted.key===draftKey&&body.endsWith(inserted.suffix)){
  body=body.slice(0,-inserted.suffix.length)
 }else if(remove){status.textContent='输入框中的提示已更改。';return}
 const prompt=remove?'':promptText(lines);
 const suffix=prompt?(!body||body.endsWith('\n')?'':'\n')+prompt:'';
 if(prompt&&body.endsWith(prompt)){status.textContent='输入框里已有这条提示。';return}
 const set=Object.getOwnPropertyDescriptor(W.HTMLTextAreaElement.prototype,'value')?.set;
 if(set&&target instanceof W.HTMLTextAreaElement)set.call(target,body+suffix);
 else target.value=body+suffix;
 target.dispatchEvent(new W.Event('input',{bubbles:true}));
 inserted=suffix?{key:draftKey,suffix}:null;
 close();target.focus()
}
let observer;
function render(){
 observer?.disconnect();
 main.replaceChildren();
 const tip=add(main,'small',mode);tip.id='saved';tip.hidden=tab>=3;main.after(tip);for(const t of root.querySelectorAll('#saved'))if(t!==tip)t.remove();
 tabs.forEach((t,i)=>t.classList.toggle('on',i===tab));
 const {now,people,seen,heard}=state;
 if(tab===0){
 const lamps=manual(book),pins=pinView();
 const markZones=new Set(drafts.map(a=>a.zone));
 const controls=add(main,'div','','tools');
 const edit=add(controls,'button','点亮地图','light',()=>changeView(current==='edit'?'normal':'edit'));

 const mark=add(controls,'button','全部地点','placesBtn',()=>changeView(current==='all'?'normal':'all'));
 const panel=add(main,'div','','lampPanel');
 const msg=add(panel,'small','');msg.setAttribute('role','status');
 const batch=add(panel,'div','','batch');
 const every=add(batch,'button','全部点亮','',()=>changeLights('every'));
 const clear=add(batch,'button','仅保留剧情','',()=>changeLights('clear'));
 let current='normal';
 const area=main;
 const pane=add(area,'div','','pane'),map=add(pane,'div','','map');

 const img=add(map,'img');img.alt='瓦洛亚大陆羊皮纸地图';img.referrerPolicy='no-referrer';
 img.onerror=()=>{img.onerror=null;if(asset.world)img.src=asset.world;img.alt='地图底图暂时无法载入'};
 img.src=asset.valoyaChart||chart;
 const fog=add(map,'div','','fog');
 const zoom=add(controls,'button','放大地图','zoomBtn',()=>{
 const big=pane.classList.toggle('zoom');zoom.textContent=big?'适应屏幕':'放大地图';
 const focus=groups[zone]||groups[now?.zone]||['',50,50];
 pane.scrollLeft=big?pane.scrollWidth*focus[1]/100-pane.clientWidth/2:0;
 pane.scrollTop=big?pane.scrollHeight*focus[2]/100-pane.clientHeight/2:0;layout()});
 const spots=groups.map((_,i)=>i).sort((a,b)=>Number(b===now?.zone)-Number(a===now?.zone));
 const markers=spots.map(i=>{
 const [name,x,y]=groups[i],at=pins.filter(a=>a.zone===i),count=at.length;
 const names=at.map(a=>a.name);
 const who=names.length>1?names[0]+' 等'+count+'人':names[0]||'';
 const pin=add(map,'button',name,'pin',()=>{
 if(current==='edit'){changeLights(i);return}
 locationSheet(i)
 });
 pin.style.left=x+'%';pin.style.top=y+'%';
 pin.dataset.zone=String(i);
 const whoEl=add(pin,'span',who,'who');
 add(pin,'i','','point');return {pin,x,y,i,name,count,names,whoEl}
 });
 const notice=add(main,'small','','notice');notice.hidden=true;
 function changeLights(action){
 const c=ctx();if(identity(c)!==id||!book){refresh(true);return}
 if(action==='clear')lamps.clear();
 else if(action==='every')groups.forEach((_,i)=>{if(!seen.has(i))lamps.add(i)});
 else if(seen.has(action)){msg.textContent=groups[action][0]+'已在剧情中出现，自动点亮。';return}
 else if(lamps.has(action))lamps.delete(action);else lamps.add(action);
 book.lit=[...lamps].map(i=>groups[i][0]);book.when=Math.max(Date.now(),book.when+1);persist(c);
 if(zone>=0&&!seen.has(zone)&&!lamps.has(zone)&&!markZones.has(zone))zone=-1;
 changeView('edit')
 }
 function changeView(next){
 current=next;
 const editing=next==='edit',all=next==='all',clean=next==='clean';
 const visible=new Set([...seen,...lamps,...markZones]);
 const mask=[...visible].map(i=>'radial-gradient(ellipse 17% 21% at '+groups[i][1]+'% '+groups[i][2]+'%,transparent 35%,black 99%)').join(',');
 fog.style.webkitMaskImage=mask;fog.style.maskImage=mask;fog.style.webkitMaskComposite='source-in';fog.style.maskComposite='intersect';
 fog.hidden=all||clean||visible.size===groups.length;
 edit.textContent=editing?'完成':'点亮地图';edit.setAttribute('aria-pressed',String(editing));

 panel.hidden=!editing;notice.hidden=editing;
 showAll=all;
 mark.hidden=editing;mark.textContent=all?'返回迷雾':'全部地点';mark.setAttribute('aria-pressed',String(all));
 notice.textContent='点地名查看或添加人物。'+(!all?'未点亮的地点可从「全部地点」选择。':'');
 every.disabled=visible.size===groups.length;clear.disabled=!lamps.size;
 msg.textContent='已亮 '+visible.size+' / '+groups.length+'　点地名驱雾，再点撤销。';
 map.classList.toggle('editing',editing);
 for(const {pin,i,name,count,names,whoEl} of markers){
 const auto=seen.has(i),manualOnly=!auto&&lamps.has(i);
 pin.hidden=clean||(!all&&!editing&&!visible.has(i));
 whoEl.hidden=editing;
 pin.classList.toggle('draft',markZones.has(i)&&!editing);
 pin.classList.toggle('here',!all&&i===now?.zone);
 pin.classList.toggle('manual',!all&&manualOnly);
 pin.classList.toggle('waiting',editing&&!visible.has(i));
 pin.classList.toggle('chosen',!editing&&!all&&i===zone);
 pin.title=all?name:editing?(auto?'剧情已点亮 · ':manualOnly?'撤销点亮 · ':'点亮 · ')+name:manualOnly?name+' · 手动点亮':name+' · '+count+'人';
 if(!editing&&names.length)pin.title=name+' · '+names.join('、');
 pin.setAttribute('aria-label',pin.title);
 if(editing)pin.setAttribute('aria-pressed',String(visible.has(i)));else pin.removeAttribute('aria-pressed')
 }
 layout()
 }
 function layout(){
 const w=map.clientWidth,h=map.clientHeight;if(!w||!h)return;
 const placed=[];const visible=markers.filter(m=>!m.pin.hidden);
 for(const {pin,x,y,i} of visible){
 const cx=x*w/100,cy=y*h/100,pw=pin.offsetWidth,ph=pin.offsetHeight;
 let best=null,score=Infinity;
 for(const dy of [5,-ph-5,ph+9,-2*ph-9])for(const dx of [0,-pw*.35,pw*.35,-pw*.64,pw*.64]){
 const top=cy+dy,left=Math.min(w-pw-3,Math.max(3,cx-pw/2+dx));
 if(top<2||top+ph>h-2)continue;
 const right=left+pw,bottom=top+ph;
 const clashes=placed.filter(a=>a.left<right+2&&a.right>left-2&&a.top<bottom+2&&a.bottom>top-2).length;
 const hidden=visible.filter(a=>a.i!==i&&a.x*w/100>left-5&&a.x*w/100<right+5&&a.y*h/100>top-5&&a.y*h/100<bottom+5).length;
 const cost=1000*clashes+200*hidden+Math.abs(dx)+Math.abs(dy+ph/2)+(dy<0?2:0);
 if(cost<score){best={left,top,right,bottom};score=cost}
 }
 if(best){placed.push(best);const a=best.left-cx,b=best.top-cy;
 pin.style.transform='translate('+a+'px,'+b+'px)';
 pin.style.setProperty('--ax',(-a-1)+'px');pin.style.setProperty('--ay',(-b-1)+'px')}
 }
 }
 if(W.ResizeObserver){observer=new W.ResizeObserver(layout);observer.observe(map)}
 const info=add(main,'div','','meta'),caption=add(info,'div');
 add(caption,'b',now?'◆ '+now.loc:'尚未留下足迹');add(caption,'small',now?now.time:'随剧情中的场景栏更新');
 if(zone>=0)add(info,'button',groups[zone][0]+' · 人物', '',()=>locationSheet(zone));
 draftControls(main);
 const recent=pins.filter(a=>!a.manual&&(zone<0||a.zone===zone));
 if(recent.length){add(main,'b','最近目击');list(main,recent)}
 if(zone>=0)add(main,'button','全部行迹 ›','subtle',()=>go(0));
 changeView(showAll?'all':'normal')
 }else if(tab===1){
 const tools=add(main,'div','','tools');
 add(tools,'button','去地图标记','light',()=>{showAll=true;go(0)});
 add(tools,'small','点开姓名查看历次目击。');
 list(main,people);
 if(!people.length)add(main,'p','开场和后续场景栏中的人物会记在这里。');

 }else if(tab===2){
 add(main,'small','帝国逸闻中提及的相识之人 · 传闻不改变目击位置');
 for(const a of heard){const el=add(main,'details');add(el,'summary',a.title);add(el,'small',a.source+' · '+a.names.join('、'));add(el,'p',a.article)}
 if(!heard.length)add(main,'p','还没听到熟人的消息。')
 }else if(tab===4){
 const text=add(main,'div','','laws'); text.innerHTML=laws;
 }else{
 if(site<0){
 const grid=add(main,'div','','grid');
 for(const [i,title] of [[18,'大陆全图'],[19,'白塔皇家学院'],...places.map((p,i)=>[i,p[1]])])add(grid,'button',title,'',()=>go(3,-1,i))
 }else{
 const row=add(main,'div','','flex');add(row,'button','‹ 目录','',()=>go(3));add(row,'b',places[site]?.[1]||['大陆全图','白塔皇家学院'][site-18]);add(row,'button',full?'展示图':'高清','',()=>{full=!full;render()});
 picture(main,keys[site]||['world','tower'][site-18]);
 if(places[site]){add(main,'small',places[site][0]);add(main,'p',places[site][2])}
 const bar=add(main,'div','','flex');add(bar,'button','‹ 上一处','',()=>go(3,-1,(site+19)%20));add(bar,'button','下一处 ›','',()=>go(3,-1,(site+1)%20))
 }}
}
let id='',drag=null,skip=false,timer,stopped=false;
const posKey='valoya.fog.pos';
function get(k){try{return JSON.parse(W.localStorage.getItem(k))}catch{return null}}
function save(k,v){try{W.localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
function put(x,y){coin.style.left=Math.max(3,Math.min(W.innerWidth-48,x))+'px';coin.style.top=Math.max(4,Math.min(W.innerHeight-55,y))+'px';coin.style.right='auto'}
function resize(){const p=get(posKey);if(p)put(...p)}
resize();W.addEventListener('resize',resize);
coin.onpointerdown=e=>{skip=false;const b=coin.getBoundingClientRect();drag=[e.clientX,e.clientY,b.left,b.top];coin.setPointerCapture(e.pointerId)};
coin.onpointermove=e=>{if(!drag)return;let [x,y,l,t]=drag;if(Math.hypot(x-e.clientX,y-e.clientY)>5)skip=true;if(skip)put(l+e.clientX-x,t+e.clientY-y)};
coin.onpointerup=coin.onpointercancel=()=>{if(drag&&skip)save(posKey,[coin.offsetLeft,coin.offsetTop]);drag=null};
function close(){resetInputs();observer?.disconnect();veil.hidden=true;main.replaceChildren();asset={};state=null}
const slot='valoya_fog_v1';
let book=null,mode='',lastStamp='',rev=0,block=false;
function identity(c){
 const ch=c.characters?.[c.characterId],name=c.chatId||c.getCurrentChatId?.()||ch?.chat;
 return name?JSON.stringify([ch?.avatar||c.characterId,name]):''
}
function updateStatus(s){mode=s;const label=$('#saved');if(label&&!editing)label.textContent=s}
function persist(c){
 const n=++rev,who=id,snap=JSON.parse(JSON.stringify(book));
 const local=who&&save('valoya.journal.'+who,snap);
 const fallback=local?'保存在本机':'仅本次会话';
 if(!who||!c.chatMetadata||typeof c.saveMetadata!=='function'){updateStatus(fallback);return}
 updateStatus('保存中');
 const finish=s=>{if(n===rev&&!stopped&&who===id)updateStatus(s)};
 try{
  c.chatMetadata[slot]=snap;
  Promise.resolve(c.saveMetadata()).then(v=>finish(v===false?fallback:'随聊天保存'),()=>finish(fallback))
 }catch{finish(fallback)}
}
function collect(c,event='',floorHint){
 const chat=c.chat||[];
 if(!book){
  const a=c.chatMetadata?.[slot],b=id&&get('valoya.journal.'+id);
  const valid=x=>x&&x.v===1&&x.id===id&&Array.isArray(x.rows);
  const saved=valid(a)&&(!valid(b)||a.when>=b.when)?a:valid(b)?b:null;
  book=saved?JSON.parse(JSON.stringify(saved)):{v:1,id,rows:[],when:0};
  delete book.pins;updateStatus(saved?(saved===a?'随聊天保存':'保存在本机'):'随场景栏更新');
 }
 const prev=new Map(book.rows.map(x=>[x.k,x])),live=new Set(),dups=new Map();
 const stamp=startOf(c)+'|'+chat.length+'|'+String(chat.at(-1)?.send_date)+'|'+String(chat.at(-1)?.mes||'').length+'|'+chat.at(-1)?.swipe_id;
 if(event==='poll'&&stamp===lastStamp)return;
 lastStamp=stamp;
 const rows=[];
 for(const [floor,m] of chat.entries()){
  if(!m||m.is_user||m.is_system)continue;
  const tag=m.send_date?'t'+String(m.send_date):'f'+floor;
  const count=dups.get(tag)||0;dups.set(tag,count+1);
  const k=tag+'#'+count;
  live.add(k);
  const text=String(m.mes||'').replace(/<!--[\s\S]*?-->|<(think|thinking|details)\b[^>]*>[\s\S]*?<\/\1>|\x60\x60\x60[\s\S]*?\x60\x60\x60/gi,'');
  const mes=(text.match(/<vscene>[^<>]+<\/vscene>|<gazette>[\s\S]*?<\/gazette>/gi)||[]).join('\n');
  const old=prev.get(k);
  if(mes)rows.push({floor,k,mes});
  else if(old&&!((event==='MESSAGE_EDITED'||event==='MESSAGE_SWIPED'||event==='MESSAGE_UPDATED')&&floor===(Number.isInteger(floorHint)?floorHint:chat.length-1)))rows.push(old);
 }
 const deletion=['MESSAGE_DELETED','MESSAGE_SWIPED','MESSAGE_EDITED','MESSAGE_UPDATED'].includes(event);
 const changed=Number.isInteger(floorHint)?floorHint:(event==='MESSAGE_DELETED'?chat.length:chat.length-1);

 const archived=book.rows.filter(x=>!live.has(x.k)&&!(deletion&&!x.archived&&(x.floor===changed||(!Number.isInteger(floorHint)&&x.floor>=chat.length))));
 const merged=rows.slice();
 const byKey=new Map(rows.map(r=>[r.k,r]));
 let anchor=rows.find(r=>!prev.has(r.k))||null;
 const keep=new Set(archived.map(r=>r.k));
 for(let i=book.rows.length-1;i>=0;i--){
  const prevRow=book.rows[i];
  if(byKey.has(prevRow.k))anchor=byKey.get(prevRow.k);
  else if(keep.has(prevRow.k)){
   const item={...prevRow,archived:true};
   let at=anchor?merged.indexOf(anchor):merged.length;
   merged.splice(at<0?merged.length:at,0,item);anchor=item
  }
 }
 if(JSON.stringify(merged)!==JSON.stringify(book.rows)){
  book.rows=merged;book.when=Date.now();persist(c)
 }
}
function refresh(reset=false,event='',floorHint){
 const c=ctx(),chat=c.chat||[],ch=c.characters?.[c.characterId],next=identity(c);
 if(reset||id!==next){close();id=next;book=null;rev++;lastStamp='';tab=0;zone=site=-1;full=false}
 coin.hidden=!chat.length;
 if(coin.hidden){close();return}
 const oldStamp=lastStamp;
 if(!block||!book||event==='MESSAGE_DELETED')collect(c,event,floorHint);
 if(veil.hidden||!book||(event==='poll'&&oldStamp===lastStamp))return;
 const holdEditor=editing&&draftId(c)===draftKey;
 asset=ch?.data?.extensions?.valoya_art||{};
 loadDrafts(c);
 state=read(viewRows(c),c.name1);state.key=id;
 if(!state.seen.has(zone)&&!manual(book).has(zone)&&!drafts.some(d=>d.zone===zone))zone=-1;
 if(tab<3&&!holdEditor)render()
}
coin.onclick=()=>{if(skip){skip=false;return}refresh();if(coin.hidden)return;veil.hidden=false;refresh();if(tab>=3&&state)render()};
$('#landclose').onclick=$('#close').onclick=close;veil.onclick=e=>{if(e.target===veil)close()};
function esc(e){
 if(veil.hidden)return;
 if(e.key==='Escape'){if(sheet)sheet.querySelector('.back,.done')?.click();else close();return}
 if(sheet&&e.key==='Tab'){
  const nodes=[...sheet.querySelectorAll('button:enabled,input,select,summary')].filter(n=>n.getClientRects().length);
  const first=nodes[0],last=nodes.at(-1);
  if(e.shiftKey&&root.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&root.activeElement===last){e.preventDefault();first.focus()}
 }
}
D.addEventListener('keydown',esc);
function later(){if(stopped)return;clearTimeout(timer);timer=setTimeout(()=>refresh(),160)}
const offs=[];const poll=window.setInterval(()=>{if(!stopped)refresh(false,'poll')},1800);
if(typeof eventOn==='function'&&typeof tavern_events!=='undefined'){
 for(const k of ['CHAT_CHANGED','MESSAGE_EDITED','MESSAGE_UPDATED','MESSAGE_DELETED','MESSAGE_SWIPED','CHARACTER_MESSAGE_RENDERED','GENERATION_STARTED','GENERATION_STOPPED','GENERATION_ENDED','MESSAGE_SENT','MESSAGE_RECEIVED']){
 const ev=tavern_events[k];if(!ev)continue;
 const cb=(i)=>{
 if(stopped)return;
 if(k==='CHAT_CHANGED'){block=false;refresh(true);return}
 if(k==='GENERATION_STARTED'){block=true;return}
 if(k==='GENERATION_STOPPED'||k==='GENERATION_ENDED'||k==='MESSAGE_RECEIVED')block=false;
 if(k==='MESSAGE_DELETED'||k==='MESSAGE_SWIPED'||k==='MESSAGE_EDITED'||k==='MESSAGE_UPDATED')refresh(false,k,i);
 else later()
};
 try{const off=eventOn(ev,cb);if(typeof off==='function')offs.push(off)}catch{}
 }}
function stop(){if(stopped)return;stopped=true;observer?.disconnect();clearInterval(poll);clearTimeout(timer);for(const off of offs)try{off()}catch{}W.removeEventListener('resize',resize);D.removeEventListener('keydown',esc);host.remove();if(W[key]===stop)delete W[key]}
try{refresh()}catch(e){stop();throw e}
previousMap?.();W[key]=stop;
return {stop,open(msg){if(!stopped){skip=false;coin.click();if(msg)ver.textContent=msg+' · '+label}}};
}
