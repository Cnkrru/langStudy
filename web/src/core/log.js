import { styleText } from "node:util"

// 级别前缀，连同方括号一起上色，三级别等宽便于对齐
const INFO = styleText('blue','[INFO]')
const ERROR = styleText('red','[ERROR]')
const WARN = styleText('yellow','[WARN]')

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