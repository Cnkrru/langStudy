import MarkdownIt from 'markdown-it'

// 全局唯一的 Markdown 渲染实例
const md = new MarkdownIt()

/*
 * fn:Markdown 转 HTML
 * des:把任务文件里的 Markdown 原文渲染成 HTML 片段
 * type:public
 * param:text 待渲染的 Markdown 文本
 * return：渲染后的 HTML 文本
 */
export function mdToHtml(text) {
    return md.render(text)
}
