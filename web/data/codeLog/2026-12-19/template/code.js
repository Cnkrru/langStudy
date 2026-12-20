import { lightIcon } from "./icon/light.js"
import { darkIcon } from "./icon/dark.js"

/*
 * fn:代码页模板
 * des:把 shiki 生成的高亮 HTML 塞进页面骨架，并引入代码页样式
 * type:public
 * param:code 已高亮的 HTML 片段
 * return：完整代码页 HTML 文本
 */
export function codeTem(code) {
return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="../css/code.css">   
    <link rel="stylesheet" href="../css/common.css"> 
    <link rel="stylesheet" href="../css/theme/color.css"> 
</head>
<body>
    <header class="header">
        代码页
    </header>
    <a href="../index.html" class="back-index">
        首页
    </a>
    <div class="code">
    ${code}
    </div>
    <footer class="footer">
        &copy Cnkrru,power by javascript
    </footer>
    <button class="ld" type="button" aria-label="切换亮暗">${lightIcon}${darkIcon}</button>    
    <script type="module" src="../js/theme.js"></script>           
</body>
</html>
`
}
