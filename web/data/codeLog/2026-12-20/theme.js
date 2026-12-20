// ============================== //
// writeTime: 2026-12-20
// type: javascript
// des: 页面亮暗切换脚本，用 localStorage 记住主题，默认暗色
// ============================== //

// 主题状态，优先读本地存储，没有记录时默认暗色
let themeStore = localStorage.getItem('theme') ?? 'dark'
// 亮暗切换按钮
const BtnLd = document.querySelector('.ld')

/*
 * fn:应用主题
 * des:按主题名切换 body 上的 dark / light 类
 * type:private
 * param:theme主题名，dark 或 light
 * return：无
 */
function themeEvent(theme) {
    if(theme === 'light') {
        document.body.classList.remove('dark')
        document.body.classList.add('light')
    }
    else {
        document.body.classList.remove('light')
        document.body.classList.add('dark')
    }
}

/*
 * fn:绑定切换事件
 * des:点击按钮时取反当前主题，应用后写回本地存储，刷新后仍保持上次选择
 * type:private
 * return：无
 */
function setTheme() {
    BtnLd.addEventListener('click',() => {
        if(themeStore === 'dark') {
            themeStore = 'light'
        }
        else {
            themeStore = 'dark'
        }
        themeEvent(themeStore)
        localStorage.setItem('theme',themeStore)
    })
}

/*
 * fn:初始化主题
 * des:按本地存储或默认值给 body 补上主题类，避免首屏主题错乱
 * type:private
 * return：无
 */
function initTheme() {
    themeEvent(themeStore)
}

initTheme()
setTheme()
