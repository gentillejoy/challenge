
// Challenge 1: Bus Fare Eligibility

console.log("Challenge 1: Bus Fare Eligibility")

let ticketPrice = 500
let userBalance = 1400
let userAge = 17

let canPay = userBalance >= ticketPrice
let oldEnough = userAge > 12

if (canPay && oldEnough) {
    console.log("User can board the bus")
} else {
    console.log("User cannot board the bus")
}


// Challenge 2: Online Store Discount

console.log("\nChallenge 2: Online Store Discount")

let itemPrice = 25
let quantity = 6
let isMember = true

let totalPrice = itemPrice * quantity

if (totalPrice > 100 && isMember) {
    totalPrice = totalPrice * 0.9
}

console.log("Final price:", totalPrice)


// Challenge 3: Student Pass/Fail System

console.log("\nChallenge 3: Student Pass/Fail")

let score = 90
let attendance = 79

if (score >= 50 && attendance >= 75) {
    console.log("Student passed")
} else {
    console.log("Student failed")
}

if (score >= 85) {
    console.log("Student achieved distinction")
}


// Challenge 4: Phone Battery Warning

console.log("\nChallenge 4: Battery Warning")

let battery = 31
let usage = 16
let chargerConnected = false

let newBattery = battery - usage
console.log("Battery remaining:", newBattery)

if (newBattery < 20 || !chargerConnected) {
    console.log("Warning: Low battery or charger not connected")
}



// Challenge 5: Cinema Ticket Pricing

console.log("\nChallenge 5: Cinema Tickets")

let adultTicket = 10
let childTicket = 5
let adultQty = 3
let childQty = 4
let weekend = true

let totalTickets = adultQty + childQty
let totalCost = (adultQty * adultTicket) + (childQty * childTicket)

if (totalTickets > 5 && weekend) {
    totalCost = totalCost * 0.85
}

console.log("Total ticket cost:", totalCost)



// Challenge 6: Gym Access System

console.log("\nChallenge 6: Gym Access")

let membershipActive = true
let gymAge = 25
let gymCapacity = 35
let maxCapacity = 40

if (membershipActive && gymAge >= 16 && gymCapacity < maxCapacity) {
    console.log("Access granted")
} else {
    console.log("Access denied")
}


// Challenge 7: Internet Data Usage

console.log("\nChallenge 7: Data Usage")

let monthlyLimit = 50
let usageData = 60
let premiumUser = false

let remainingData = monthlyLimit - usageData
console.log("Remaining data:", remainingData)

if (usageData > monthlyLimit && !premiumUser) {
    console.log("Speed reduced")
}



// Challenge 8: Game Level Unlock
// ===============================
console.log("\nChallenge 8: Game Level Unlock")

let scoreGame = 1200
let lives = 2
let coins = 60

if (scoreGame >= 1000 && lives > 0 && coins >= 50) {
    console.log("Next level unlocked")
} else {
    console.log("Level locked")
}



// Challenge 9: Food Delivery Fee
// ===============================
console.log("\nChallenge 9: Food Delivery")

let baseDeliveryFee = 2000
let orderAmount = 16000
let premium = false

let finalDeliveryFee = baseDeliveryFee

if (orderAmount > 15000 || premium) {
    finalDeliveryFee = 0
}

console.log("Delivery fee:", finalDeliveryFee)


// Challenge 10: Event Entry System
// ===============================
console.log("\nChallenge 10: Event Entry")

let ticket = true
let idVerified = true
let eventAge = 20

if (ticket && idVerified && eventAge >= 18) {
    console.log("User can enter the event")
} else {
    console.log("Entry denied")
}