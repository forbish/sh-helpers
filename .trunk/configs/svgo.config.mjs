export default {
    js2svg: { pretty: true, indent: 2, eol: "lf", finalNewline: true },
    plugins: [
        {
            name: "preset-default",
            params: {
                overrides: {
                    removeViewBox: false, // https://github.com/svg/svgo/issues/1128
                    sortAttrs: true,
                    removeOffCanvasPaths: true,
                },
            },
        },
    ],
};
