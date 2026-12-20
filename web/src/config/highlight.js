import { createHighlighter } from "shiki"

export const highlighter = await createHighlighter({
    themes: ['light-plus','dark-plus'],
    langs: ["javascript"],
})