import { GenIcon, type IconType } from "react-icons";

/** The WTW logo, from https://logotyp.us/logo/wtw/. Takes the color of the text around it, so it's readable in dark mode too. */
export const WtwIcon: IconType = (props) =>
      GenIcon({
            tag: "svg",
            // The logo is wide, so the square view box has empty space above and below it.
            attr: { viewBox: "0 -52.6 155 155" },
            child: [
                  {
                        tag: "path",
                        attr: {
                              d: "m155 9.83-15.2 39.27h-12.8l-6.4-21.93-6.45 21.93h-12.79l-11.24-29.29h-7v13.19c0 6.19 2.5 7.21 5.92 7.21.906-.018 1.808-.132 2.69-.34l3.5 9.12c-2.726.668-5.523 1.004-8.33 1-11.72 0-16.72-4.79-16.72-16v-14.18h-5.34l-11.33 29.29h-12.8l-6.39-21.93-6.47 21.93h-12.79l-15.06-39.27h14.51l7.57 23.73 7.22-23.73h10l7.29 23.73 7.53-23.73h16.06v-7.06l12.94-2.77v9.83h17.69l7.56 23.73 7.22-23.73h10l7.29 23.73 7.5-23.73z",
                        },
                        child: [],
                  },
            ],
      })(props);
