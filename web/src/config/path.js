import path from 'node:path'

// 当前文件所在目录（src/config）
const configDir = import.meta.dirname

// 源码目录，其余路径都由它推导
export const srcDir = path.join(configDir,'..')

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

// 脚本源文件目录
export const jsSrcDir = path.join(assetsSrcDir,'js')

// 脚本产物目录
export const jsOutDir = path.join(outDir,'js')
