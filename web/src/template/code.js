import { lightIcon } from "./icon/light.js"
import { darkIcon } from "./icon/dark.js"

/*
 * fn:代码页模板
 * des:把 shiki 生成的高亮 HTML 塞进页面骨架，并引入代码页样式
 * type:public
 * param:code 已高亮的 HTML 片段
 * param:depth 页面所在目录到站点根目录的层级数
 * return：完整代码页 HTML 文本
 */
export function codeTem(code, depth) {
// 资源与回链的相对前缀，按页面层级生成
let up = '../'.repeat(depth)

return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="${up}css/code.css">   
    <link rel="stylesheet" href="${up}css/common.css"> 
    <link rel="stylesheet" href="${up}css/theme/color.css"> 
</head>
<body class="dark">
    <header class="header">
        代码页
    </header>
    <a href="${up}index.html" class="back-index">
        首页
    </a>
    <div class="code">
    ${code}
    </div>
    <footer class="footer">
        &copy Cnkrru,power by javascript
    </footer>
    <button class="ld" type="button" aria-label="切换亮暗">${lightIcon}${darkIcon}</button>    
    <script type="module" src="${up}js/theme.js"></script>           
</body>
</html>
`
}   


/*
 * fn:代码页模板1.0(无shiki高亮)
 * des:把源码原文塞进 pre>code，并引入代码页样式
 * type:public
 * param:code 源码原文
 * return：完整代码页 HTML 文本
 */
// export function codeTem(code) {
// return `
// <!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Document</title>
//     <link rel="stylesheet" href="../../css/code.css">    
// </head>
// <body>
//     <a href="../../index.html">
//         首页
//     </a>
//     <pre><code>
//         ${code}
//     </code></pre>
    
// </body>
// </html>
// `    
// }
