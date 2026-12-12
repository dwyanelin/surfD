import sharp from "sharp";

// Vertically stitch PNG buffers on a white canvas (replaces the unmaintained
// `images` package). Width defaults to the widest input image.
export default async (buffers: Uint8Array[], width?: number): Promise<Buffer> =>{
	const metas=await Promise.all(buffers.map(buffer=>sharp(buffer).metadata()));
	const canvasWidth=width||Math.max(...metas.map(meta=>meta.width ?? 0));
	const canvasHeight=metas.reduce((sum, meta)=>sum+(meta.height ?? 0), 0);
	let top=0;
	const composite=buffers.map((input, i)=>{
		const item={input: Buffer.from(input), left:0, top};
		top+=metas[i].height;
		return item;
	});
	return sharp({
		create:{
			width:canvasWidth,
			height:canvasHeight,
			channels:4,
			background:{r:255, g:255, b:255, alpha:1}
		}
	}).composite(composite).png().toBuffer();
};
