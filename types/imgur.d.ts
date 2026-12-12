// imgur@2.5.0 ships types that its package.json "exports" map does not expose,
// so declare the small surface this codebase uses.
declare module "imgur" {
  export interface ImgurUploadResponse {
    data: { link: string };
  }
  export class ImgurClient {
    constructor(options: { clientId: string });
    upload(options: { image: Buffer; type: "stream" }): Promise<ImgurUploadResponse>;
  }
}
