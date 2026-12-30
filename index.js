let myLeads = []
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const leadsFromLocalStorage = JSON.parse( localStorage.getItem("myLeads") )
const tabBtn = document.getElementById("tab-btn")

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

// chrome.tabs only exists when this runs as a browser extension
if (typeof chrome !== "undefined" && chrome.tabs) {
    tabBtn.addEventListener("click", function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            saveLead(tabs[0].url)
        })
    })
} else {
    tabBtn.style.display = "none"
}

function saveLead(lead) {
    myLeads.push(lead)
    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    render(myLeads)
}

function render(leads) {
    ulEl.textContent = ""
    for (let i = 0; i < leads.length; i++) {
        const li = document.createElement("li")
        const link = document.createElement("a")
        // links without http(s) would open as a broken relative path
        link.href = /^https?:\/\//i.test(leads[i]) ? leads[i] : "https://" + leads[i]
        link.target = "_blank"
        link.rel = "noopener"
        link.textContent = leads[i]
        li.appendChild(link)
        ulEl.appendChild(li)
    }
}

deleteBtn.addEventListener("dblclick", function() {
    localStorage.removeItem("myLeads")
    myLeads = []
    render(myLeads)
})

inputBtn.addEventListener("click", function() {
    const value = inputEl.value.trim()
    if (!value) return
    inputEl.value = ""
    saveLead(value)
})
