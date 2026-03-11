// 设备数据配置文件

export interface Device {
	name: string;
	image: string;
	specs: string;
	description: string;
	link: string;
}

// 设备类别类型，支持品牌和自定义类别
export type DeviceCategory = {
	[categoryName: string]: Device[];
} & {
	自定义?: Device[];
};

export const devicesData: DeviceCategory = {
	移动设备: [
		{
			name: "REDMI K70 Ultra",
			image: "/images/device/redmik70u.png",
			specs: "White / 12G + 256GB",
			description:
				"依旧性价比机型",
			link: "https://www.mi.com/prod/redmi-k70-ultra",
		},
		{
			name: "HP Elite X2 G4",
			image: "/images/device/samsungtabs9.png",
			specs: "i5-8365U / 16G + 256G",
			description: "Awesome display and speaker,smooth pen experience",
			link: "https://www.samsung.com.cn/tablets/galaxy-tab-s/galaxy-tab-s9-wi-fi-beige-128gb-sm-x710nzeachn/"
		
		},
		{
			name: "Nintendo Switch OLED",
			image: "/images/device/nsoled.png",
			specs: "Neon Red & Neon Blue / 128G MicroSD with atmosphere",
			description: "Great handhold game device.",
			link: "https://www.nintendo.com/us/gaming-systems/switch/oled-model/",

		},
	],
	PC相关: [
		{
			name: "Lenovo Legion R7000P 2021H",
			image: "/images/device/lenovolegionr7000p2021.png",
			specs: "Ryzen7 5800H / NVIDIA Geforce RTX 3060 Laptop / 16G RAM + 1.5T SSD",
			description:
				"Windows 10 & Arch Linux dual system.",
			link: "https://item.lenovo.com.cn/product/1013207.html",
		},
		{
			name: "Dell P2421DC Monitor",
			image: "/images/device/P2421DC.png",
			specs: "2560X1440 60hz / 23.8inch IPS / 99% sRGB / Type - C",
			description:
				"Cheap great monitor",
			link: "https://www.dell.com/support/product-details/zh-cn/product/dell-p2421dc-monitor",
		},
	],
	爱好相关: [
		{
			name: "Panasonic LUMIX DC-G100",
			image: "/images/device/LUMIXG100.png",
			specs: "20.3MP M43 sensor / 4K30p 100Mbps / VLog-L ",
			description:
				"究极轻量化的小相机",
			link: "https://consumer.panasonic.cn/product/cameras-camcorders/lumix-series/lumix-g-series/DC-G100K-C.html",
		},
		{
			name: "Canon A35 Datelux",
			image: "/images/device/CanonA35Datelux.png",
			specs: "40mm f2.8 / can print date / flashlight / 35mm film / AE",
			description:
				"beautiful and useful camera",
			link: "https://www.dell.com/support/product-details/zh-cn/product/dell-p2421dc-monitor",
		},
	],
};
