import js from "@eslint/js";
import globals from "globals";

export default [
  // 1. ESLintの推奨ルールを適用
  js.configs.recommended,

  // 2. あなたのコンポーネント開発用の設定
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",      // 最新のJS構文を許可
      sourceType: "module",       // import/export を許可
      globals: {
        ...globals.browser,       // window や document を許可
        AFRAME: "readonly",       // A-Frameのグローバル変数を許可
      },
    },
    rules: {
      // 必要に応じてカスタムルールをここに記述
      "no-unused-vars": "warn",   // 使っていない変数は警告にする
      "no-console": "off",        // console.log を許可
    },
  },
];
