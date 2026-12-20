// ============================== //
// writeTime: 2026-12-20
// type: javascript
// des: 终端日志通用函数，按级别给前缀上色后输出
// ============================== //

import { styleText } from "node:util"

// 级别前缀，连同方括号一起上色，三级别等宽便于对齐
const INFO = styleText('blue','[INFO]')
const ERROR = styleText('red','[ERROR]')
const WARN = styleText('yellow','[WARN]')

/*
 * fn:输出日志
 * des:按 level 给前缀上色，调用对应的 console 方法输出，级别与内容用空格分隔
 * type:public
 * param:level 日志级别，info / error / warn
 * param:mes 日志内容
 * return：无
 */
export function log(level,mes) {
    if(level === 'info') {
        console.info(`${INFO} ${mes}`)
    }
    else if(level === 'error') {
        console.error(`${ERROR} ${mes}`)
    }
    else if(level === 'warn') {
        console.warn(`${WARN} ${mes}`)
    }           
}
