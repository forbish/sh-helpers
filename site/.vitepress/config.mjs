import { defineConfig } from "vitepress";

const repo = "https://github.com/forbish/sh-helpers";
const base = "/sh-helpers/";

export default defineConfig({
    title: "sh-helpers",
    description:
        "Command-line arguments, validation and logging for portable shell scripts.",
    base,
    appearance: "dark",
    vite: { publicDir: "../assets" },
    head: [
        ["link", { rel: "icon", href: base + "favicon.ico" }],
        [
            "meta",
            {
                property: "og:image",
                content:
                    "https://forbish.github.io" + base + "social-preview.png",
            },
        ],
    ],
    themeConfig: {
        logo: "/icon.svg",
        search: { provider: "local" },
        nav: [
            { text: "Guide", link: "/guide" },
            { text: "Reference", link: "/reference" },
            { text: "Releases", link: repo + "/releases" },
        ],
        socialLinks: [{ icon: "github", link: repo }],
        sidebar: [
            {
                text: "Get started",
                items: [
                    { text: "Your first script", link: "/guide" },
                    { text: "Shell compatibility", link: "/compatibility" },
                    { text: "Worked examples", link: "/examples" },
                ],
            },
            {
                text: "Library",
                items: [
                    { text: "Argument parsing", link: "/arguments" },
                    { text: "Function reference", link: "/reference" },
                ],
            },
        ],
        outline: { level: [2, 3] },
        footer: {
            message: "Released under the MIT licence · forbish/sh-helpers",
        },
    },
});
