import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.browser },
  },
  pluginReact.configs.flat.recommended,
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    settings: {
      react: {
        version: "detect",
        runtime: "automatic",
      },
    },
    rules: {
      // disable rule: https://coreui.io/blog/how-to-fix-react-must-be-in-scope-when-using-jsx/
      // -> using react version > 17
      "react/react-in-jsx-scope": "off",
      // disable rule: https://stackoverflow.com/questions/70513488/react-eslint-error-missing-in-props-validation-on-for-the-word-props
      // -> not using prop types
      "react/prop-types": "off",
    },
  },
]);
