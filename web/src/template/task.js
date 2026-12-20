import { lightIcon } from "./icon/light.js"
import { darkIcon } from "./icon/dark.js"

/*
 * fn:任务页模板
 * des:把 Markdown 渲染后的任务表格塞进页面骨架，并引入任务页样式
 * type:public
 * param:date 任务日期
 * param:taskHTML 已渲染的任务表格 HTML
 * return：完整任务页 HTML 文本
 */
export function taskTem(date, taskHTML) {
return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${date} 任务</title>
    <link rel="stylesheet" href="../css/task.css">
    <link rel="stylesheet" href="../css/common.css">
    <link rel="stylesheet" href="../css/theme/color.css">
</head>
<body class="dark">
    <header class="header">
        任务页
    </header>
    <a href="../index.html" class="back-index">
        首页
    </a>
    <main class="task">
        <p class="task-date">${date}</p>
        ${taskHTML}
    </main>
    <footer class="footer">
        &copy Cnkrru,power by javascript
    </footer>
    <button class="ld" type="button" aria-label="切换亮暗">${lightIcon}${darkIcon}</button>
    <script type="module" src="../js/theme.js"></script>
</body>
</html>
`
}
