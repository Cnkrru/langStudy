import fs from 'node:fs'
import path from 'node:path'
import { indexTem, codeListItemTem, taskListItemTem } from '../template/index.js'
import { codeTem } from '../template/code.js'
import { taskTem } from '../template/task.js'
import { codeHTMLDir, codeLogDir, indexHTML, outDir, taskHTMLDir, taskLogDir } from '../config/path.js'
import { highlighter } from './highlight.js'
import { mdToHtml } from './md.js'

// 代码目录清单，每项包含日期与该日期下的文件列表
let codeLogList = []

// 任务文件清单，taskHTMLCreate 回填，indexHTMLCreate 复用
let taskLogList = []

/*
 * fn:生成代码页
 * des:按日期遍历 codeLog 下的子目录，把每个源码文件高亮后写入 dist/codeHTML/日期，同时回填目录清单
 * type:private
 * return：无
 */
export function codeHTMLCreate() {
    fs.rmSync(codeHTMLDir, { recursive: true, force: true })
    fs.mkdirSync(codeHTMLDir, { recursive: true })
    let days = fs.readdirSync(codeLogDir)
    codeLogList = []
    for(let i = 0;i<days.length;i++) {
        let day = days[i]
        let dayDir = path.join(codeLogDir,day)
        let dayOutDir = path.join(codeHTMLDir,day)
        fs.mkdirSync(dayOutDir, { recursive: true })
        let files = fs.readdirSync(dayDir, { recursive: true })
            .filter(name => fs.statSync(path.join(dayDir,name)).isFile())
            .map(name => name.split(path.sep).join('/'))
        for(let j = 0;j<files.length;j++) {
            let rel = files[j]
            let code = fs.readFileSync(path.join(dayDir,rel),'utf8')
            let depth = rel.split('/').length + 1
            let codeHighlight = highlighter.codeToHtml(code, { lang: "javascript", themes: { light: "light-plus", dark: "dark-plus" } })
            let codeHTML = codeTem(codeHighlight,depth)
            let codeOutPath = path.join(dayOutDir,`${rel}.html`)
            fs.mkdirSync(path.dirname(codeOutPath), { recursive: true })
            fs.writeFileSync(codeOutPath,codeHTML)
        }
        codeLogList.push({ day, files })
    }
}

/*
 * fn:生成任务页
 * des:遍历 tasks 目录，用 markdown-it 把任务表格转成 HTML 后写入 dist/taskHTML，同时回填文件清单
 * type:private
 * return：无
 */
export function taskHTMLCreate() {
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
export function indexHTMLCreate() {
    fs.mkdirSync(outDir, { recursive: true })
    let codeList = ''
    for(let i = 0 ; i < codeLogList.length ; i++) {
        let listItem = codeListItemTem(codeLogList[i].day,codeLogList[i].files)
        codeList = codeList.concat(listItem)
    }
    let taskList = ''
    for(let i = 0 ; i < taskLogList.length ; i++) {
        let listItem = taskListItemTem(taskLogList[i])
        taskList = taskList.concat(listItem)
    }
    fs.writeFileSync(indexHTML,indexTem(codeList,taskList))
}
