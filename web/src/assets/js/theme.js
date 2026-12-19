let mode = 'dark'

const BtnLd = document.querySelector('.ld')

function Ld() {
    if(mode === 'dark') {
        document.body.classList.remove('dark')
        document.body.classList.add('light')
        mode = 'light'
    }
    else if(mode === 'light') {
        document.body.classList.remove('light')
        document.body.classList.add('dark')
        mode = 'dark'    
    }
}

// 初始化
Ld()

// 按钮切换
BtnLd.addEventListener('click',() => {
    Ld()
})
