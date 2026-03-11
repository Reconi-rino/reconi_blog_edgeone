// 日记数据配置
// 用于管理日记页面的数据

export interface DiaryItem {
	id: number;
	content: string;
	date: string;
	images?: string[];
	location?: string;
	mood?: string;
	tags?: string[];
}

// 示例日记数据
const diaryData: DiaryItem[] = [
	{
		id: 1,
		content:"测试日记。真就一句话一段话日记啊",
		date: "2025-10-26T18:23:00+08:00",
		images: ["/images/diary/sakura.jpg", "/images/diary/1.jpg"],
	},
	{
		id: 2,
		content:"最近也太忙了，超级难过。去了东湖，层林尽染，拍了一些照片。但还是没有好过很多，不知道是物哀还是什么呢。麻木繁忙不是我想要的平静的话，那为什么还要空空燃烧着自己的血肉，熔毁在不合时宜的焦躁不安中呢。",
		date: "2025-12-01T01:16:00+08:00",
	},
	{
		id:3,
		content:"还是很多事，已经到了一种几乎破防的程度了。我也不知道我是躁期还是郁期我只知道我再不追ddl我的死期就要到了。我真的不想做ppt也不想找人做ppt。考试还和比赛撞了。算了只要能赶完ddl就行，实在不行去医院躺两天就当休息了吧。",
		date:"2025-12-02T00:51:00+08:00",
	},
	{
		id:4,
		content:"今天看了小鬼当家，经典喜剧与简单的快乐。一不注意12月了，好多书要到期了但一点都没看。今天看概统也看力竭了。索尼发布了A7M5但似乎和我没什么关系，但确实很强。突然有点想换z30，小小的最可爱了，dkdm老师画的拟人印象很深刻。勤工助学的工资也发了，意料之中的封顶了...时薪还在降，但总体还挺开心的。说起来前段时间也看了一些书和电影，看了华氏451，村上春树的小说集，eva终也看了。感觉我不适合写什么文学评论，我能把自己的感受写出来就不错了。闲了写一些吧，不要淡忘了。说起来博客模板大更新了，git fetch和merge真的不太用的来...等有时间了做一下迁移吧，而且最近发现博客的时间显示也有问题，难受呀难受。先睡觉吧，晚安；",
		date:"2025-12-03T01:03:12+08:00",
	},
	{
		id:5,
		content:"今天到了好多快递，前两天是不是躁期来了才疯狂网购的呢，但反过来一想大部分都是必要买的东西，笔尖、键盘轴、红苹果、洞洞板，基本是本身要买的但是月末没钱没买的，到手疑似也没什么兴奋感。去咸鱼找人做ppt了，好贵好贵，25一页，希望对得起效果而且大家愿意出钱吧，三四百够我元旦出cos了。想出vflower，咸鱼淘衣服ing...虽然打算外包了但我还是自己在改。下午上班摸着鱼看了一会儿概统，明天起来看看框框吧。六点喝的咖啡现在还不是很困，好吧扣字的时候就有点困困的了。ppt还是改一下吧，后边再出一版文档。周末考试怎么办呢......中午听了幻想系恋人，'サイケな恋人 また会いましょう さようなら'，听了好几遍甚至要哭出来。（虽然男主唱一直在pantypanty地叫）今晚洗澡猛搓了一波，用掉了四块八的水费，想泡澡搓澡的心情++。线代没复习...概统没学完...现在就听着这首歌写这段文字。开个单曲循环却被网易云切了，难受。看着刷刷题吧。今天宣讲了分流，在想分计科还是软工呢。发现学校里有多多买菜的取货点，可以买点水果了。就这样吧，祝你晚安，虽然我也不知道有没有人看这里。悲しくないけど また会いましょう さようなら。但好歹是在培养写日记的习惯了。",
		date:"2025-12-04T01:02:03+08:00",

	},
	{
		id:6,
		content:"感觉没有太多好写的，看了小鬼当家2，然后摸了大半天的鱼。框框补习效果确实好，明天看完了刷刷题。逃避组会逃避做ppt逃避花钱做ppt。还是在纠结元旦要不要出cos，想出vflower但是两百块档的衣服烂的离谱。。。sour式好冷。。。线代和概统都没什么底气...难过。最近也没什么心思玩游戏。感觉今年好多人选软工。",
		date:"2025-12-05T01:30:01+08:00",

	},	
	{
		id:7,
		content:"有一种比较矛盾的心理，大概是想要得到别人认同又害怕去表现自己。在这里写日记似乎也是差不多的想法，抱着石沉大海的决心希望别人看到但又不希望别人看到。吃了烤肉，喝了酒，买了点小饮料，明天好好复习",
		date:"2025-12-06T01:58:03+08:00",

	},
	{
		id:8,
		content:"今天大部分时间都在复习。图书馆很暖和以至于睡着了。为了保证精神喝了三杯的咖啡，但到晚上真的很难受。。。以后不这么干了。明天就考试了祝我好运。最近事真的超级多，崩溃边缘反复横跳ing",
		date:"2025-12-07T02:24:10+08:00",
	},	
	{
		id:9,
		content:"昨天忘记写了。考完试感觉人都活过来一些了，至少有点活力了。但今天还是沾点离谱的。不知道为什么就out of patience了，虽然尽可能地压制情绪了但还是超级对不起同学。对着自己咬了一口下去（感觉再想会勾起不太好的回忆）想看书但还是在浪费时间，很困惑很难过很抱歉很无奈。hope someone can help me",
		date:"2025-12-09T00:51:53+08:00",

	},
	{
		id:10,
		content:"考完试复活了但咯噔一下又似了，一周六个ddl。仍然是激情ppt环节。下午晚上狂暴摸鱼，2048又是打麻将。就这么忙里偷闲疯狂拖延。希望明天可以有动力一点。",
		date:"2025-12-10T01:30:00+08:00"

	},
	{
		id:11,
		content:"焦虑地扣了一天手机，明天开始六级和写论文，一定要给自己硬性要求了，不能再摸鱼了。以后一天不能喝两杯及以上的咖啡了，极容易触发焦虑。",
		date:"2025-12-11T00:58:00+08:00",

	},
	{
		id:12,
		content:"日记也是越写越短了，甚至摸鱼都变得千篇一律了。今天水了形策的论文，刷了半套四级的题目。疑似心理进入了一种completely exhausted的感觉，想做的事一件都没有。给他买的生日礼物到了，但不确定他是不是喜欢，大概会的吧。应该还算meaningful吧。certain kind of emotion慢慢燃起来了不是很压得住。wishing for company",
		date:"2025-12-12T00:21:00+08:00",
	},
	{
		id:13,
		content:"咕咕了两天。今天拖延着把英语诗歌的论文写完了。写一首诗......很想写但此刻又写不出来，最后还是把大头交给ai了。虽然说本身就是ai协作的作业，但还是想倾注一些个人想法，但拖延实在是太严重了......今天把昨日青春看完了，跟情节揪心过、快乐过，仿佛共感一般。剧名为happyend，开头却是bitterend。青春已成昨日，所以bitter，或许未来希望无限，又有可以回忆的事物所以happy吧，但说到这里又觉得空虚，不免又悲观起来，既然是昨日青春，今天的我们对昨天的感受到底是怎样的呢。电影里是糟透了的时代（影射如今日），那是怀念还是慨叹，抑或是希冀呢。回去和他们一起再看一遍吧，内容平淡但又很好地表达出了青春的那种鲜活的气息。或许此刻我觉得我是活着的，我会跟着电影的人物一起感受，一起笑，一起高呼，一起挥手向过去的云彩。",
		date:"2025-12-15T00:51:21+08:00",

	},	
	{
		id:14,
		content:"卧槽了怎么直接咕咕了一个多月。这一个多月也太魔幻了。我先翻翻我的手机笔记...省流大概就是那段时间总还是有点堵，无敌拧巴+内耗。约ta看电影但是碰壁了，很不能理解但又可以理解。中间躁期发力。暴走四公里走不动了坐地铁到江边唱歌。不重要了，总之是人与人的那些小不同罢了，没必要影响感情。在他拒绝的那天我自己把机器人之梦看了，可以被人辜负但不能辜负电影。电影超级感人，即使哭也挪不开眼睛。原来令人流泪的从来不是失去，而是得到后再失去，不断幻想却又难以实现的落差与折磨。元旦玩的比较放纵，各种层面。期末周也是圆满结束了，但不圆满的是我线代又挂了。在武汉大雪纷飞的那天我踏雪归乡，还记得那天地上的雪嘎吱嘎吱的，不少不报看雪希望的南方孩子们也在武汉看到了雪，也挺好的不是吗。万幸是虽然晚点但还是正常回家了。回来之后把暗杀教室看完了。总有人说初高中看的时候感觉会更丰富，现在到大学之后没有办法共情角色和当时的自己。但就我看来的话，我依然是非常感动的，尤其是回忆过往，有不少像杀老师的老师，也有不少相悖的老师。最终告诉我们的道理似乎我们早已明白，但再受一次教导并不感到厌烦。这也是剧的核心点，不是一味的机械降神，而是凭借他们自己的力量改变自己所能改变的，“既然自己沉浮于社会的激流之中，何不想办法顺势而游。”也可能是我不够成熟吧，所以共情的感想很多。终于结束了这个学期，依旧一事无成。寒假要开始干活了，练车培训被培训家教全部提上日程。这也该睡觉了，晚安大家，祝大家明天更美好。",
		date:"2026-01-27T00:13:13+08:00",

	},

];

// 获取日记统计数据
export const getDiaryStats = () => {
	const total = diaryData.length;
	const hasImages = diaryData.filter(
		(item) => item.images && item.images.length > 0,
	).length;
	const hasLocation = diaryData.filter((item) => item.location).length;
	const hasMood = diaryData.filter((item) => item.mood).length;

	return {
		total,
		hasImages,
		hasLocation,
		hasMood,
		imagePercentage: Math.round((hasImages / total) * 100),
		locationPercentage: Math.round((hasLocation / total) * 100),
		moodPercentage: Math.round((hasMood / total) * 100),
	};
};

// 获取日记列表（按时间倒序）
export const getDiaryList = (limit?: number) => {
	const sortedData = diaryData.sort(
		(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
	);

	if (limit && limit > 0) {
		return sortedData.slice(0, limit);
	}

	return sortedData;
};

// 获取最新的日记
export const getLatestDiary = () => {
	return getDiaryList(1)[0];
};

// 根据ID获取日记
export const getDiaryById = (id: number) => {
	return diaryData.find((item) => item.id === id);
};

// 获取包含图片的日记
export const getDiaryWithImages = () => {
	return diaryData.filter((item) => item.images && item.images.length > 0);
};

// 根据标签筛选日记
export const getDiaryByTag = (tag: string) => {
	return diaryData
		.filter((item) => item.tags?.includes(tag))
		.sort(
			(a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
		);
};

// 获取所有标签
export const getAllTags = () => {
	const tags = new Set<string>();
	diaryData.forEach((item) => {
		if (item.tags) {
			item.tags.forEach((tag) => tags.add(tag));
		}
	});
	return Array.from(tags).sort();
};

export default diaryData;
