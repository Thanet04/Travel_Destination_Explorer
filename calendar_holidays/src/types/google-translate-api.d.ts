declare module "google-translate-api" {
  type TranslateOptions = {
    to?: string;
    from?: string;
  };
  type TranslateResult = {
    text: string;
    from: { language: { iso: string } };
    raw?: unknown;
  };
  const translate: (input: string, options?: TranslateOptions) => Promise<TranslateResult>;
  export default translate;
}


