import path from "node:path"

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
</head>
<body>
    <table>
        <tr>
            <td>日期</td>
            <td>文件</td>
            <td>HTML</td>
        </tr>
        ${list}
    </table>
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

/*
 * fn:代码页模板
 * des:把源码原文塞进 pre>code，并引入代码页样式
 * type:public
 * param:code 源码原文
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
</head>
<body>
<pre><code>${code}</code></pre>
</body>
</html>
`    
}
