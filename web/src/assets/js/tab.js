const tabs = document.querySelectorAll('.view-tab')
const panels = document.querySelectorAll('.view-panel')

function switchView(view) {
    for(let i = 0 ; i < tabs.length ; i++) {
        let active = tabs[i].dataset.view === view
        tabs[i].classList.toggle('is-active',active)
        tabs[i].setAttribute('aria-selected',active)
    }
    for(let i = 0 ; i < panels.length ; i++) {
        panels[i].hidden = panels[i].dataset.panel !== view
    }
}

for(let i = 0 ; i < tabs.length ; i++) {
    tabs[i].addEventListener('click',() => {
        switchView(tabs[i].dataset.view)
    })
}

// 初始化
switchView('code')
