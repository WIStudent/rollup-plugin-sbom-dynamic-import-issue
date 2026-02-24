import sbom from 'rollup-plugin-sbom';
import nodeResolve from "@rollup/plugin-node-resolve";
import json from '@rollup/plugin-json';

export default {
    logLevel: "debug",
    input: ['index.js'],
    output: {
        dir: './dist',
        format: 'esm',
        preserveModules: true
    },
    plugins: [
        nodeResolve({
            browser: true
        }),
        json(),
        sbom({
            includeWellKnown: false,
            rootComponentType: 'library',
            outFormats: ['json'],
        })
    ]
}