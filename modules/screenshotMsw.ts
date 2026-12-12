import type { ElementHandle } from "puppeteer";
import sharp from "sharp";
import type { BrowserHandle, Echo, LineMessage, PostgresClient } from "./types.js";
/*
heroku buildpacks:add heroku/nodejs
heroku buildpacks:set https://github.com/CoffeeAndCode/puppeteer-heroku-buildpack.git
應該是用上面的add cmd，add下面三個，再git push heroku master就可，
如果coffee不行add，就用set，set完還要再add heroku/nodejs一次（不知為啥會替換掉）
//指令沒有list，只有add或set完後才會list裝了什麼buildpacks
heroku/nodejs
jontewks/puppeteer
https://github.com/CoffeeAndCode/puppeteer-heroku-buildpack.git
*/

import stitchImages from "./stitchImages.js";

export default async (url: string, days: number, browser: BrowserHandle, location: string): Promise<Buffer[] | undefined> =>{
	let page: Awaited<ReturnType<NonNullable<BrowserHandle>["newPage"]>> | undefined;
	try{
		page=await browser!.newPage();
		let pages=await browser!.pages();
		//console.log(pages);
		console.log("browser開啟的page數量(msw)："+pages.length);

		//Set the language forcefully on javascript
		await page.evaluateOnNewDocument(() => {
			Object.defineProperty(navigator, "language", {
				get: function() {
					return "zh-TW";
				}
			});
			Object.defineProperty(navigator, "languages", {
				get: function() {
					return ["zh-TW"];
				}
			});
		});

		/*
			先goto到網頁，
			找到<thead>，找出他的位置，截圖，
			再看天數，將截圖放進i				每個next()，找出他的位置，扣掉最後一個不要截的child，截圖
			創個imageAll，寬度=thead寬度，高度的thead+i部截圖高度，
			按順序draw進去，
			encode成png，return
		*/

		await page.goto(url+"?units=eu", {"waitUntil": "networkidle0"});

		const pageTitle=await page.$('[class="nomargin page-title"]');
		const rectPageTitle=await page.evaluate(el=>{
			const {top, left, width, height}=el.getBoundingClientRect();
			return {top, left, width, height};
		}, pageTitle!);
		//console.log(rectPageTitle);
		const imageBufferPageTitle=await page.screenshot({
			clip: {
				x: rectPageTitle.left,
				y: rectPageTitle.top,
				width: rectPageTitle.width,
				height: rectPageTitle.height
			},
			type: "png"
		});

		const thead=await page.$('thead');
		const rectHead=await page.evaluate(el=>{
			const {top, left, width, height}=el.getBoundingClientRect();
			return {top, left, width, height};
		}, thead!);
		//console.log(rectHead);
		const imageBufferHead=await page.screenshot({
			clip: {
				x: rectHead.left,
				y: rectHead.top,
				width: rectHead.width,
				height: rectHead.height
			},
			type: "png"
		});

		let nowElement: ElementHandle<Element> | null = thead;
		let imageBufferBodys: Uint8Array[]=[];
		for(let i=0;i<days;i++){
			const tbody=await page.evaluateHandle(el=>el.nextElementSibling, nowElement!) as ElementHandle<Element>;
			nowElement=tbody;
			const rectBody=await page.evaluate(el=>{
				const {top, left, width, height}=el.getBoundingClientRect();
				return {top, left, width, height};
			}, tbody!);
			//console.log(rectBody);

			const lastTr=(await tbody.$$(':scope > tr:last-child'))[0];
			const rectBodyLastTr=await page.evaluate(el=>{
				const {top, left, width, height}=el.getBoundingClientRect();
				return {top, left, width, height};
			}, lastTr!);
			//console.log(rectBodyLastTr);
			const imageBufferBody=await page.screenshot({
				clip: {
					x: rectBody.left,
					y: rectBody.top,
					width: rectBody.width,
					height: rectBody.height-rectBodyLastTr.height
				},
				type: "png"
			});
			imageBufferBodys.push(imageBufferBody);
		}

		let imageAllBuffer=await stitchImages(
			[imageBufferPageTitle, imageBufferHead, ...imageBufferBodys.slice(0, days)],
			(await sharp(imageBufferHead).metadata()).width
		);

		await page.close();
		return [imageAllBuffer];
	}
	catch(error){
		//可能執行超時30秒會跑來這
		if(typeof page!=="undefined"&&page.isClosed()===false){
			//剛開伺服器就跑指令，browser還沒開好page就會是undefined
			//要先檢查page還沒被關掉，再去關他才不會錯誤
			console.log("截圖失敗："+location+days);
			console.log("error await page.close();");
			console.log("===========================");
			await page.close();
		}
		console.log(error);
		console.log("===========================");
	}
	finally {
		console.log("finally");
		console.log("===========================");
		//await page.close();//總是在try結束後關閉browser
	}
};
