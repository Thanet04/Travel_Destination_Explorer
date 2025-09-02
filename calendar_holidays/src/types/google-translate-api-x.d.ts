declare module "google-translate-api-x" {
  export type TranslateOptions = {
    to?: string;
    from?: string;
  };
  export type TranslateResult = {
    text: string;
    from: { language: { iso: string } };
    raw?: any;
  };
  const translate: (input: string, options?: TranslateOptions) => Promise<TranslateResult>;
  export default translate;
}


