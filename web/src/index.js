import fs from "node:fs"
import path from 'node:path'
import { codeTem } from './template.js'
import { codeHTMLDir, codeLogDir, cssOutDir, cssSrcDir } from "./config.js"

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

function codeHTMLCreate() {
    fs.mkdirSync(codeHTMLDir, { recursive: true })
    let codeList = fs.readdirSync(codeLogDir)
    for(let i = 0;i<codeList.length;i++) {
        let codeFilePath = path.join(codeLogDir,codeList[i])
        let code = fs.readFileSync(codeFilePath,'utf8')
        let codeHTML = codeTem(code)
        let codeOutPath = path.join(codeHTMLDir,`${codeList[i]}.html`)
        fs.writeFileSync(codeOutPath,codeHTML) 
    }
}

codeHTMLCreate()
cssCopy()