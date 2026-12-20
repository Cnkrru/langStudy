import fs from "node:fs"
import path from 'node:path'
import { indexTem, codeListItemTem, taskListItemTem } from './template/index.js'
import { codeTem } from './template/code.js'
import { taskTem } from './template/task.js'
import { codeHTMLDir, codeLogDir, cssOutDir, cssSrcDir, indexHTML, jsOutDir, jsSrcDir, outDir, taskHTMLDir, taskLogDir } from "./config/path.js"
import { highlighter } from "./config/highlight.js"
import { mdToHtml } from "./config/md.js"

// 代码文件清单，codeHTMLCreate 回填，indexHTMLCreate 复用
let codeLogList = []

// 任务文件清单，taskHTMLCreate 回填，indexHTMLCreate 复用
let taskLogList = []

/*
 * fn:拷贝样式
 * des:逐一读取 assets/css 下的文件，原样写入 dist/css
 * type:private
 * return：无
 */
function cssCopy() {
    fs.mkdirSync(cssOutDir, { recursive: true })
    fs.cpSync(cssSrcDir, cssOutDir, { recursive: true })
}

/*
 * fn:拷贝脚本
 * des:把 assets/js 下的脚本原样写入 dist/js，供页面亮暗切换使用
 * type:private
 * return：无
 */
function jsCopy() {
    fs.mkdirSync(jsOutDir, { recursive: true })
    fs.cpSync(jsSrcDir, jsOutDir, { recursive: true })
}


/*
 * fn:生成代码页
 * des:遍历 codeLog 目录，用 shiki 把源码转成高亮 HTML 后写入 dist/codeHTML，同时回填文件清单
 * type:private
 * return：无
 */
function codeHTMLCreate() {
    fs.mkdirSync(codeHTMLDir, { recursive: true })
    codeLogList = fs.readdirSync(codeLogDir)
    for(let i = 0;i<codeLogList.length;i++) {
        let codeFilePath = path.join(codeLogDir,codeLogList[i])
        let code = fs.readFileSync(codeFilePath,'utf8')
        let codeHighlight = highlighter.codeToHtml(code, { lang: "javascript", themes: { light: "light-plus", dark: "dark-plus" } })
        let codeHTML = codeTem(codeHighlight)
        let codeOutPath = path.join(codeHTMLDir,`${codeLogList[i]}.html`)
        fs.writeFileSync(codeOutPath,codeHTML) 
    }
}

/*
 * fn:生成任务页
 * des:遍历 tasks 目录，用 markdown-it 把任务表格转成 HTML 后写入 dist/taskHTML，同时回填文件清单
 * type:private
 * return：无
 */
function taskHTMLCreate() {
    fs.mkdirSync(taskHTMLDir, { recursive: true })
    taskLogList = fs.readdirSync(taskLogDir)
    for(let i = 0;i<taskLogList.length;i++) {
        let fileName = taskLogList[i]
        let date = path.parse(fileName).name
        let taskMD = fs.readFileSync(path.join(taskLogDir,fileName),'utf8')
        let taskHTML = taskTem(date,mdToHtml(taskMD))
        let taskOutPath = path.join(taskHTMLDir,`${date}.html`)
        fs.writeFileSync(taskOutPath,taskHTML)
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
    let codeList = ''
    for(let i = 0 ; i < codeLogList.length ; i++) {
        let listItem = codeListItemTem(codeLogList[i])
        codeList = codeList.concat(listItem)
    }
    let taskList = ''
    for(let i = 0 ; i < taskLogList.length ; i++) {
        let listItem = taskListItemTem(taskLogList[i])
        taskList = taskList.concat(listItem)
    }
    fs.writeFileSync(indexHTML,indexTem(codeList,taskList))
}

/*
 * fn:入口
 * des:先出代码页再出首页，最后拷样式
 * type:private
 * return：无
 */
function main() {
    codeHTMLCreate()
    taskHTMLCreate()
    indexHTMLCreate()
    cssCopy()
    jsCopy()
}

main()



/*
 * fn:生成代码页1.0(无shiki)
 * des:遍历 codeLog 目录，把每个文件包进代码页模板后写入 dist/codeHTML，同时回填文件清单
 * type:private
 * return：无
 */
// function codeHTMLCreate() {
//     fs.mkdirSync(codeHTMLDir, { recursive: true })
//     codeLogList = fs.readdirSync(codeLogDir)
//     for(let i = 0;i<codeLogList.length;i++) {
//         let codeFilePath = path.join(codeLogDir,codeLogList[i])
//         let code = fs.readFileSync(codeFilePath,'utf8')
//         let codeHTML = codeTem(code)
//         let codeOutPath = path.join(codeHTMLDir,`${codeLogList[i]}.html`)
//         fs.writeFileSync(codeOutPath,codeHTML) 
//     }
// }
