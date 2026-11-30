import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      complexity: ["error", 10],
      "max-lines-per-function": ["warn", 30],
      "max-depth": ["error", 3],
      "no-magic-numbers": ["warn", { ignore: [-1, 0, 1] }],
      "prefer-const": "error",
      "no-var": "error",
      eqeqeq: "error",
      "no-console": "warn",
    },
  },
  {
    files: ["*.config.js", "src/core/constantes.js"],
    rules: { "no-magic-numbers": "off" },
  },
  {
    files: ["tests/**/*.js"],
    rules: {
      "max-lines-per-function": "off",
      "no-magic-numbers": "off",
    },
  },
  { ignores: ["dist/", "coverage/"] },
];
