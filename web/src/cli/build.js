import { codeHTMLCreate, indexHTMLCreate, taskHTMLCreate } from "../core/create.js"
import { copy } from "../core/copy.js"
import { log } from "../core/log.js"

/*
 * fn:入口
 * des:先出代码页、任务页与首页，最后拷样式脚本
 * type:private
 * return：无
 */
function main() {
    let startTime = new Date().getTime()
    codeHTMLCreate()
    taskHTMLCreate()
    indexHTMLCreate()
    copy()
    let endTime = new Date().getTime()
    let time = endTime - startTime
    log('info',`此次构建耗时${time}ms`)
}

main()
