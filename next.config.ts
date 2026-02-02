import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["page.tsx", "page.ts", "page.jsx", "page.js"],
  output: "standalone",
  turbopack: {
    rules: {
      "*.{js,jsx,ts,tsx}": {
        condition: { not: "foreign" },
        // Use the packaged auto-import loader (ESM build) and enable ToolTitle auto-import
        loaders: [
          {
            loader: "auto-import-x-loader",
            options: {
              imports: [
                {
                  react: [
                    "useState",
                    "useCallback",
                    "useMemo",
                    "useEffect",
                    "useRef",
                    "useContext",
                    "useReducer",
                    "useImperativeHandle",
                    "useDebugValue",
                    "useDeferredValue",
                    "useLayoutEffect",
                    "useTransition",
                    "startTransition",
                    "useSyncExternalStore",
                    "useInsertionEffect",
                    "useId",
                    "lazy",
                    "memo",
                    "createRef",
                    "forwardRef",
                  ],
                },
              ],
              dts: true,
              logLevel: 1,
            },
          },
        ],
      },
    },
  },
  experimental: {
    swcPlugins: [
      [
        "lingui-swc-plugin-patch",
        {
          // the same options as in .swcrc
        },
      ],
    ],
  },
};

export default nextConfig;
