/*let myLeads = []
const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    console.log(myLeads)
})*/

let myLeads = []
const inputBtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")

const leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads")) //check if any 'leads' in localStorage

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    renderLeads()
}

inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    
    // Clear the value of the input element first so we don't get duplicates including the previous values every time we press
    inputEl.value = ""

    

    localStorage.setItem("myLeads", JSON.stringify(myLeads))
    //turn array into string and save to LocalStorage (the browser's 'hard drive')

    renderLeads()
})

function renderLeads() {
    let listItems = ""

    // Loop through the array and add each item
    for (let i = 0; i < myLeads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${myLeads[i]}'>
                    ${myLeads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems

}

deleteBtn.addEventListener('dblclick', function() {
    console.log("double clicked!") //verified it works
    localStorage.clear() // 1. clear the browser storage
    myLeads = [] // 2. clear the code's ram
    renderLeads() // 3.clear the visual unit

})

tabBtn.addEventListener("click", function() {
    //ask chrome for the current tab
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {

        //chrome gives us an array of tabs. we want the first one (index 0)
        myLeads.push(tabs[0].url)

        //save to local storage just like before
        localStorage.setItem("myLeads", JSON.stringify(myLeads))

        //update the screen
        renderLeads()
    })
})