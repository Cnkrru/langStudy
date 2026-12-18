import path from 'node:path'

export const srcDir = import.meta.dirname
export const outDir = path.join(srcDir,'..','dist')

export const codeLogDir = path.join(srcDir,'..','..','codeLog')
export const codeHTMLDir = path.join(outDir,'codeHTML')

export const indexHTML = path.join(outDir,'index.html')

export const assetsSrcDir = path.join(srcDir,'assets')
export const cssSrcDir = path.join(assetsSrcDir,'css')
export const cssOutDir = path.join(outDir,'css')