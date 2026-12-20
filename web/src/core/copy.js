import fs from 'node:fs'
import { cssOutDir, cssSrcDir, jsOutDir, jsSrcDir } from '../config/path.js'

/*
 * fn:拷贝静态资源
 * des:把 assets 下的 css 与 js 原样复制到 dist，产物里才能引用到样式与脚本
 * type:public
 * return：无
 */
export function copy() {
    fs.cpSync(cssSrcDir, cssOutDir, { recursive: true })
    fs.cpSync(jsSrcDir, jsOutDir, { recursive: true })    
}