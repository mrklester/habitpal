import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const fontFamily = "'Nunito Variable', system-ui, sans-serif";

const config = defineConfig({
      theme: {
            tokens: {
                  fonts: {
                        heading: { value: fontFamily },
                        body: { value: fontFamily },
                  },
            },
      },
});

export const system = createSystem(defaultConfig, config);
