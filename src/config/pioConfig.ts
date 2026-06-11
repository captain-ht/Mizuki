import type { PioConfig } from "../types/config";

// Pio 看板娘配置
export const pioConfig: PioConfig = {
	enable: true, // 启用看板娘
	models: [
		"/pio/models/pio-default/model.json", // 默认服装
		"/pio/models/pio-pajamas/model.json", // 睡衣
		"/pio/models/pio-school/model.json", // 校服
	], // 模型路径数组，支持换装功能
	position: "left", // 模型位置
	width: 200, // 默认宽度
	height: 180, // 默认高度
	mode: "draggable", // 默认为可拖拽模式
	hiddenOnMobile: true, // 默认在移动设备上隐藏
	hideAboutMenu: false, // 隐藏内置 About 菜单按钮
	dialog: {
		welcome: "欢迎来到 Mizuki 网站！", // 欢迎词
		touch: [
			"你在做什么？",
			"别碰我！",
			"变态！",
			"不要这样欺负我！",
		], // 触摸提示
		home: "点击这里返回首页！", // 首页提示
		skin: ["想看看我的新衣服吗？", "新衣服很好看~"], // 换装提示
		close: "QWQ 下次再见~", // 关闭提示
		link: "https://github.com/captain-ht/Mizuki", // 关于链接
	},
};
