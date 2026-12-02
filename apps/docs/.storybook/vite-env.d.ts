interface ImportMetaEnv {
  readonly VITE_TEST_THEME?: 'light' | 'dark';
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
