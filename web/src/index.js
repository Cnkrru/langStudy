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
