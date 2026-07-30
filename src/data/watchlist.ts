export interface WatchlistItem {
	title: string;
	category: "剧集" | "小说";
	status: "已看" | "在读";
	cover: string;
	description: string;
	note: string;
	sourceUrl: string;
}

export const watchlist: WatchlistItem[] = [
	{
		title: "鬼灭之刃",
		category: "剧集",
		status: "已看",
		cover: "/images/watchlist/demon-slayer.jpg",
		description:
			"以炭治郎寻找让妹妹祢豆子恢复成人的方法为主线，在热血战斗之外，也写人与鬼各自的执念、亲情与选择。",
		note: "已经追过。喜欢它清晰的成长线、情绪张力和极具辨识度的战斗画面。",
		sourceUrl: "https://kimetsu.com/anime/",
	},
	{
		title: "名侦探柯南",
		category: "剧集",
		status: "已看",
		cover: "/images/watchlist/detective-conan.png",
		description:
			"高中生侦探工藤新一身体缩小后化名江户川柯南，在破解案件的同时持续追查黑衣组织。",
		note: "已经追过。推理案件、长期主线和熟悉的人物关系，共同构成了很有陪伴感的观看体验。",
		sourceUrl: "https://www.conan-portal.com/index.html",
	},
	{
		title: "十日终焉",
		category: "小说",
		status: "在读",
		cover: "/images/watchlist/ten-day-finale.jpg",
		description:
			"杀虫队队员创作的悬疑脑洞小说，以终焉之地的生存游戏为舞台，展开智力、心理与人性的多重博弈。",
		note: "目前在读。吸引我的是层层推进的谜题、不断反转的叙事，以及人物在极端环境中的选择。",
		sourceUrl:
			"https://www.chinawriter.com.cn/n1/2024/0103/c404023-40152104.html",
	},
];
