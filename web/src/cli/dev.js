import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { outDir } from '../config/path.js'
import { log } from '../core/log.js'
// 引入构建入口，import 时会先完成一次构建，dist 就绪后才继续往下执行
import './build.js'

// 本地预览端口
const PORT = 3000

// 扩展名到 Content-Type 的映射
const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.ico': 'image/x-icon',
}

/*
 * fn:静态服务器
 * des:按请求路径在 dist 下找文件，目录请求补 index.html，找不到文件返回 404
 * type:private
 * return：http.Server 实例
 */
function createServer() {
    return http.createServer((req, res) => {
        let urlPath = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '')
        if (urlPath === '' || urlPath.endsWith('/')) urlPath += 'index.html'
        let filePath = path.join(outDir, urlPath)
        if (!filePath.startsWith(outDir) || !fs.existsSync(filePath)) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404')
            return
        }
        res.writeHead(200, {
            'Content-Type': mime[path.extname(filePath)] ?? 'application/octet-stream',
            'Cache-Control': 'no-store',
        })
        fs.createReadStream(filePath).pipe(res)
    })
}

createServer().listen(PORT, () => log('info',`本地预览 http://localhost:${PORT}`))
