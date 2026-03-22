const inputBill = document.querySelector(".bill")
const inputPeople = document.querySelector(".people")

const card = document.querySelector(".input-block")

const buttons = document.querySelectorAll(".element")
const customInput = document.querySelector(".element-custom-input")
const error = document.querySelector(".error-text")


const tipAmount = document.querySelector(".result-amount")
const totalAmount = document.querySelector(".result-total")

const resetButton = document.querySelector(".reset")

let bill = 0
let people = 0
let tipPercent = 0




inputBill.addEventListener('input', () => {
    bill = Number(inputBill.value)
    calculate()
})

inputPeople.addEventListener('input', () => {
    people = Number(inputPeople.value)
    calculate()
})

buttons.forEach(button => {
    button.addEventListener('click', () => {
        // 1. убрать active у ВСЕХ
        buttons.forEach(btn => btn.classList.remove("active"))
        // 2. добавить active ТЕКУЩЕЙ
        button.classList.add("active")
        tipPercent = Number(button.textContent.replace("%", ""))
        calculate()

    })
})

customInput.addEventListener('input', () => {
    buttons.forEach(btn => btn.classList.remove("active"))
    tipPercent = Number(customInput.value)
    calculate()

})

resetButton.addEventListener('click', () => {
    reset()
})

function calculate() {
    if (people === 0) {
        error.classList.add("active")
        inputPeople.classList.add("active")
        return
    }
    error.classList.remove("active")
    inputPeople.classList.remove("active")
    if (bill===0) return
    if (tipPercent === 0) return


    let tip = bill * (0.01 * tipPercent)
    let tipPerPerson = tip/people
    let totalPerPerson = (bill + tip) / people

    resetButton.classList.add("active")

    updateUI(tipPerPerson, totalPerPerson)
}

function updateUI(tip, total) {
    tipAmount.textContent = "$" + tip.toFixed(2)
    totalAmount.textContent = "$" + total.toFixed(2)
}

function reset () {
    bill = 0
    people = 0
    tipPercent = 0

    inputBill.value = ""
    inputPeople.value = ""

    buttons.forEach(btn => btn.classList.remove("active"))

    resetButton.classList.remove("active")

    updateUI(0, 0)
}

