import path from "node:path"
import { lightIcon } from "./icon/light.js"
import { darkIcon } from "./icon/dark.js"

/*
 * fn:首页模板
 * des:拼出带表格的首页骨架，表头三列固定，数据行由外部传入
 * type:public
 * param:list 已拼接好的表格行 HTML
 * return：完整首页 HTML 文本
 */
export function indexTem(list) {
return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="./css/index.css">
    <link rel="stylesheet" href="./css/common.css"> 
    <link rel="stylesheet" href="./css/theme/color.css"> 
</head>
<body>
    <header class="header">
        首页
    </header>
    <main class="code-list">
        <table>
            <tr>
                <td>日期</td>
                <td>文件</td>
                <td>HTML</td>
            </tr>
            ${list}
        </table>
    </main>
    <footer class="footer">
        &copy Cnkrru,power by javascript
    </footer>
    <button class="ld" type="button" aria-label="切换亮暗">${lightIcon}${darkIcon}</button>    
    <script type="module" src="./js/theme.js"></script>
</body>
</html>
`
}

/*
 * fn:首页表格行
 * des:按文件名拆出日期部分，拼成一行三列，第三列为对应的代码页文件名
 * type:public
 * param:fileName 代码文件名（含扩展名）
 * return：一行 tr 的 HTML 文本
 */
export function listItemTem(fileName) {
    let date = path.parse(fileName).name

    return `<tr>
    <td>${date}</td>
    <td>${fileName}</td>
    <td><a href="./codeHTML/${fileName}.html">${fileName}.html</a></td>
</tr>
`
}
