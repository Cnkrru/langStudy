import { createHighlighter } from "shiki"

export const highlighter = await createHighlighter({
    themes: ["dark-plus"],
    langs: ["javascript"],
})
