// ============================== //
// writeTime: 2026-12-20
// type: javascript
// des: 任务记录脚本，交互输入日期与任务，生成 Markdown 任务表
// ============================== //

/* ====================《web/scripts/newTask.js》==================== */
import path from "node:path";
import fs from 'node:fs'
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises"

// 脚本自身路径，任务目录由它推导
const fileUrl = import.meta.url
const filePath = fileURLToPath(fileUrl)

// 任务 Markdown 的输出目录
const outDir = path.join(path.dirname(filePath),'..','data','tasks')

/*
 * fn:任务表格模板
 * des:把任务行塞进固定表头，拼出完整 Markdown 表格
 * type:private
 * param:tasks 任务行文本
 * return：完整任务表 Markdown 文本
 */
function taskTem(tasks){
    return `
|任务|完成情况|
|---|---|
${tasks}
`
}

/*
 * fn:任务行拼接
 * des:逐条把任务转成表格行，完成情况列留空
 * type:private
 * param:taskList 任务内容数组
 * return：多行任务表格文本
 */
function taskListTem(taskList){
    let tasks = ''
    for(let i = 0 ; i<taskList.length ; i++) {
        tasks += `|${taskList[i]}||\n`
    }
    return tasks
}

/*
 * fn:交互收集任务
 * des:先读日期，再循环读任务，输入 0 结束并返回结果
 * type:private
 * return：日期与任务数组组成的对象
 */
async function askTasks() {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    let taskList = []
    let i = 1
    let date = (await rl.question('date: ')).trim()
    while(1) {
        let task = (await rl.question(`task${i}: `)).trim()
        if(task === '0') {
            rl.close()
            return { date, taskList }
        }
        taskList.push(task)
        i++
    }
}

/*
 * fn:写入任务文件
 * des:确保输出目录存在，把任务表写入 data/tasks/日期.md
 * type:private
 * param:date 任务日期
 * param:taskList 任务内容数组
 * return：无
 */
function writeTask(date,taskList) {
    fs.mkdirSync(outDir,{recursive:true})
    let outFilePath = path.join(outDir,`${date}.md`)
    fs.writeFileSync(outFilePath,taskTem(taskListTem(taskList)))
}

/*
 * fn:入口
 * des:收集任务后写入对应日期的任务文件
 * type:private
 * return：无
 */
async function main() {
    let { date, taskList } = await askTasks()
    writeTask(date,taskList)
}

main()
