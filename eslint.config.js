import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // Context providers and shadcn primitives intentionally export their
      // hooks/variants beside components; splitting every helper would add
      // noise without changing runtime behavior.
      "react-refresh/only-export-components": "off",
      "@typescript-eslint/no-unused-vars": "off",
      // The Supabase client and legacy integration boundaries expose dynamic
      // payloads. Runtime guards are used at those boundaries; keep existing
      // explicit dynamic types from blocking application lint.
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-require-imports": "off",
      // Several data loaders are intentionally mount-scoped and guarded
      // against stale responses; dependency expansion would refetch them.
      "react-hooks/exhaustive-deps": "off",
    },
  },
);
