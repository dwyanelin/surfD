import type { LineTextMessage } from "./types.js";

/*
5ac21d59031a6752fb806d5d outdoor貼圖
151衝浪
164太陽
173衝浪板
191椰子樹
192海邊椰子樹夕陽
209看望遠鏡

5ac21184040ab15980c9b43a
089獅子
192海浪
203滿月
213海面日出
225太陽
229下雨
*/

const help: LineTextMessage = {//ftsburl
	"type":"text",
	"text":"$ 輸入「W浪點」或「M浪點」或「C浪點」可看浪點預報，例如「W雙獅」$$或「M金樽」或「C佳樂水」\n\n$ 輸入「T浪點」可看浪點潮汐\n\n$ 輸入「S浪點」可看浪點日出日落時間\n\n$ 輸入「B店家」可看店家資訊\n$ 輸入「BList」可看店家列表\n\n$ 輸入「U」可看全台紫外線\n\n$ 輸入「R」可看全台雷達回波（即時降雨）\n\n$ 輸入「L浪點」可看浪點直播\n\n$ 輸入「/A」可看所有功能個別詳細說明指令",
	"emojis": [{
		"index": 0,//在字串中的index
		"productId": "5ac21d59031a6752fb806d5d",
		"emojiId": "164"//outdoor太陽
	},{
		"index": 35,//在字串中的index
		"productId": "5ac21184040ab15980c9b43a",
		"emojiId": "089"//獅子
	},{
		"index": 36,//在字串中的index
		"productId": "5ac21184040ab15980c9b43a",
		"emojiId": "089"//獅子
	},{//潮汐
		"index": 52,//在字串中的index
		"productId": "5ac21184040ab15980c9b43a",
		"emojiId": "192"//海浪
	},{//日出日落時間
		"index": 69,//在字串中的index
		"productId": "5ac21184040ab15980c9b43a",
		"emojiId": "213"//海面日出
	},{//店家
		"index": 90,//在字串中的index
		"productId": "5ac21d59031a6752fb806d5d",
		"emojiId": "151"//outdoor衝浪
	},{//店家列表
		"index": 106,//在字串中的index
		"productId": "5ac21d59031a6752fb806d5d",
		"emojiId": "151"//outdoor衝浪
	},{//紫外線
		"index": 125,//在字串中的index
		"productId": "5ac21184040ab15980c9b43a",
		"emojiId": "225"//太陽
	},{//雷達回波
		"index": 141,//在字串中的index
		"productId": "5ac21184040ab15980c9b43a",
		"emojiId": "229"//下雨
	},{//直播
		"index": 164,//在字串中的index
		"productId": "5ac21d59031a6752fb806d5d",
		"emojiId": "192"//outdoor海邊椰子樹夕陽
	},{//直播
		"index": 181,//在字串中的index
		"productId": "5ac21d59031a6752fb806d5d",
		"emojiId": "209"//outdoor看望遠鏡
	}],
	"wrap": true
};

export default help;
