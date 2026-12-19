// ============================== //
// writeTime: 2026-12-19
// type: javascript
// des: 给 codeLog 写的静态页面生成器，把每日代码包成代码页，再生成按日期列表的首页
// ============================== //

/* ====================《web/src/config.js》==================== */
/*
 * fn:目录常量
 * des:srcDir 取当前文件所在目录，其余路径全部由它推导，换机器不用改绝对路径
 * type:public
 */
import path from 'node:path'

// 源码目录，其余路径都由它推导
export const srcDir = import.meta.dirname

// 产物根目录，所有生成结果都放这里
export const outDir = path.join(srcDir,'..','dist')

// 输入目录，指向仓库根目录下的 codeLog
export const codeLogDir = path.join(srcDir,'..','..','codeLog')

// 代码页产物目录
export const codeHTMLDir = path.join(outDir,'codeHTML')

// 首页文件路径
export const indexHTML = path.join(outDir,'index.html')

// 手写样式目录
export const assetsSrcDir = path.join(srcDir,'assets')

// 样式源文件目录
export const cssSrcDir = path.join(assetsSrcDir,'css')

// 样式产物目录
export const cssOutDir = path.join(outDir,'css')

/* ====================《web/src/template.js》==================== */
/*
 * fn:模板函数
 * des:三个函数分别产出首页、首页表格行、代码页，只做字符串拼接，不碰文件
 * type:public
 */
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
 * des:按文件名拆出日期部分，拼成一行三列，第三列为指向对应代码页的链接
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

/* ====================《web/src/index.js》==================== */
/*
 * fn:生成器入口
 * des:先出代码页，再出首页，最后拷样式
 * type:private
 */
import fs from "node:fs"
import path from 'node:path'
import { codeTem, indexTem, listItemTem } from './template.js'
import { codeHTMLDir, codeLogDir, cssOutDir, cssSrcDir, indexHTML, outDir } from "./config.js"

// 代码文件清单，codeHTMLCreate 回填，indexHTMLCreate 复用
let codeLogList = []

/*
 * fn:拷贝样式
 * des:逐一读取 assets/css 下的文件，原样写入 dist/css
 * type:private
 * return：无
 */
function cssCopy() {
    fs.mkdirSync(cssOutDir, { recursive: true })
    let cssList = fs.readdirSync(cssSrcDir)
    for(let i = 0;i<cssList.length;i++) {
        let cssSrcPath = path.join(cssSrcDir,cssList[i])
        let css = fs.readFileSync(cssSrcPath,'utf8')
        let cssOutPath = path.join(cssOutDir,cssList[i])
        fs.writeFileSync(cssOutPath,css)
    }
}

/*
 * fn:生成代码页
 * des:遍历 codeLog 目录，把每个文件包进代码页模板后写入 dist/codeHTML，同时回填文件清单
 * type:private
 * return：无
 */
function codeHTMLCreate() {
    fs.mkdirSync(codeHTMLDir, { recursive: true })
    codeLogList = fs.readdirSync(codeLogDir)
    for(let i = 0;i<codeLogList.length;i++) {
        let codeFilePath = path.join(codeLogDir,codeLogList[i])
        let code = fs.readFileSync(codeFilePath,'utf8')
        let codeHTML = codeTem(code)
        let codeOutPath = path.join(codeHTMLDir,`${codeLogList[i]}.html`)
        fs.writeFileSync(codeOutPath,codeHTML) 
    }
}

/*
 * fn:生成首页
 * des:把代码文件清单逐条转成表格行，拼进首页模板后写入 dist/index.html
 * type:private
 * param:无（读取模块内 codeLogList，需在 codeHTMLCreate 之后调用）
 * return：无
 */
function indexHTMLCreate() {
    fs.mkdirSync(outDir, { recursive: true })
    let list = ''
    for(let i = 0 ; i < codeLogList.length ; i++) {
        let listItem = listItemTem(codeLogList[i])
        list = list.concat(listItem)
    }
    fs.writeFileSync(indexHTML,indexTem(list))
}

/*
 * fn:入口
 * des:先出代码页再出首页，最后拷样式
 * type:private
 * return：无
 */
codeHTMLCreate()
indexHTMLCreate()
cssCopy()
