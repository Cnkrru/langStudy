import path from "node:path"
import { lightIcon } from "./icon/light.js"
import { darkIcon } from "./icon/dark.js"

/*
 * fn:首页模板
 * des:拼出带表格的首页骨架，代码与任务各一张表，数据行由外部传入
 * type:public
 * param:codeList 已拼接好的代码表格行 HTML
 * param:taskList 已拼接好的任务表格行 HTML
 * return：完整首页 HTML 文本
 */
export function indexTem(codeList,taskList) {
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
<body class="dark">
    <header class="header">
        首页
    </header>
    <main class="code-list">
        <div class="view-tabs" role="tablist" aria-label="表格视图">
            <button class="view-tab is-active" type="button" role="tab" aria-selected="true" data-view="code">代码</button>
            <button class="view-tab" type="button" role="tab" aria-selected="false" data-view="task">任务</button>
        </div>
        <div class="view-panel" data-panel="code">
            <table>
                <tr>
                    <td>日期</td>
                    <td>code</td>
                </tr>
                ${codeList}
            </table>
        </div>
        <div class="view-panel" data-panel="task" hidden>
            <table>
                <tr>
                    <td>日期</td>
                    <td>task</td>
                </tr>
                ${taskList}
            </table>
        </div>
    </main>
    <footer class="footer">
        &copy Cnkrru,power by javascript
    </footer>
    <button class="ld" type="button" aria-label="切换亮暗">${lightIcon}${darkIcon}</button>    
    <script type="module" src="./js/theme.js"></script>
    <script type="module" src="./js/tab.js"></script>
</body>
</html>
`
}

/*
 * fn:代码表格行
 * des:一行对应一个日期，code 列列出当天所有代码页链接
 * type:public
 * param:day 日期目录名
 * param:files 当天的源码文件名数组
 * return：一行 tr 的 HTML 文本
 */
export function codeListItemTem(day, files) {
    let links = []
    for(let i = 0 ; i < files.length ; i++) {
        links.push(`<a href="./codeHTML/${day}/${files[i]}.html">${files[i]}</a>`)
    }

    return `<tr>
    <td>${day}</td>
    <td>${links.join('<br>')}</td>
</tr>
`
}

/*
 * fn:任务表格行
 * des:按文件名拆出日期部分，拼成一行两列，第二列为对应的任务页链接
 * type:public
 * param:fileName 任务文件名（含扩展名）
 * return：一行 tr 的 HTML 文本
 */
export function taskListItemTem(fileName) {
    let date = path.parse(fileName).name

    return `<tr>
    <td>${date}</td>
    <td><a href="./taskHTML/${date}.html">${date}.html</a></td>
</tr>
`
}