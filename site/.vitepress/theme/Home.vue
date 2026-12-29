<script setup>
import { ref } from "vue";
import { withBase } from "vitepress";

const examples = [
    ["Default", "sh listen", "8080"],
    ["Environment", "PORT=9000 sh listen", "9000"],
    ["Flag", "PORT=9000 sh listen -p 3000", "3000"],
];
const active = ref(2);
</script>

<template>
    <div class="front">
        <section class="intro">
            <div>
                <div class="eyebrow">
                    <i></i> POSIX SH &nbsp; / &nbsp; BASH &nbsp; / &nbsp; ZSH
                </div>
                <h1>One file.<br /><span>Consistent CLIs.</span></h1>
                <p>
                    Give your shell scripts familiar flags, validated inputs and
                    clear error messages. Use the same interface in a terminal
                    or a container.
                </p>
                <div class="links">
                    <a :href="withBase('/guide.html')"
                        >Get started <span>→</span></a
                    >
                    <a :href="withBase('/reference.html')"
                        >Function reference</a
                    >
                </div>
            </div>
            <div class="console">
                <div class="bar"><b></b><b></b><b></b><span>listen</span></div>
                <pre><code><em>#!/bin/sh</em>
<mark>.</mark> "$(dirname "$0")/sh-helpers"

port=''
<mark>arg_int</mark> -v port -f --port -f -p \
    -e PORT -d 8080 -g 1 -l 65535
<mark>parse_args</mark> "$@"
<mark>printf</mark> 'Listening on port %s\n' "$port"</code></pre>
                <div
                    class="options"
                    role="group"
                    aria-label="Choose a source for the port"
                >
                    <button
                        v-for="([label], i) in examples"
                        :key="label"
                        :aria-pressed="active === i"
                        @click="active = i"
                    >
                        {{ label }}
                    </button>
                </div>
                <div class="output" aria-live="polite">
                    <mark>$</mark> {{ examples[active][1] }}<br />Listening on
                    port {{ examples[active][2] }}
                </div>
            </div>
        </section>
        <h2>Explore the library</h2>
        <div class="topics">
            <a
                v-for="[glyph, title, page, detail] in [
                    [
                        '--',
                        'Argument parsing',
                        'arguments',
                        'Combine flags, environment variables and defaults. Forward arguments after --.',
                    ],
                    [
                        '{ }',
                        'Worked examples',
                        'examples',
                        'Build a greeting command, validate a port or wrap another program.',
                    ],
                    [
                        '>_',
                        'Shell compatibility',
                        'compatibility',
                        'Keep caller state intact across ash, dash, Bash and native zsh.',
                    ],
                ]"
                :key="page"
                :href="withBase('/' + page + '.html')"
            >
                <strong>{{ glyph }}</strong
                ><span>→</span>
                <h3>{{ title }}</h3>
                <p>{{ detail }}</p>
            </a>
        </div>
    </div>
</template>
