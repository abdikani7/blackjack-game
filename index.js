let cards = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]

let playerCards = []
let dealerCards = []
let playerScore = 0
let dealerScore = 0
let isGameOver = false

let dealerCardsEl = document.getElementById("dealer-cards")
let dealerScoreEl = document.getElementById("dealer-score")
let playerCardsEl = document.getElementById("player-cards")
let playerScoreEl = document.getElementById("player-score")
let messageEl = document.getElementById("message-el")

function getRandomCard() {
    let randomIndex = Math.floor(Math.random() * cards.length)
    return cards[randomIndex]
}

function getCardValue(card) {
    if (card === "A") {
        return 11
    } else if (card === "J" || card === "Q" || card === "K") {
        return 10
    } else {
        return Number(card)
    }
}

function calculateScore(hand) {
    let score = 0
    let aceCount = 0

    for (let i = 0; i < hand.length; i++) {
        let value = getCardValue(hand[i])
        score = score + value

        if (hand[i] === "A") {
            aceCount = aceCount + 1
        }
    }

    for (let i = 0; i < aceCount; i++) {
        if (score > 21) {
            score = score - 10
        }
    }

    return score
}

function renderCards(hand) {
    let text = ""

    for (let i = 0; i < hand.length; i++) {
        text = text + hand[i] + "  "
    }

    return text
}

function updateUI() {
    playerCardsEl.innerText = renderCards(playerCards)
    dealerCardsEl.innerText = renderCards(dealerCards)

    playerScore = calculateScore(playerCards)
    playerScoreEl.innerText = playerScore

    if (isGameOver) {
        dealerScore = calculateScore(dealerCards)
        dealerScoreEl.innerText = dealerScore
    } else {
        dealerScoreEl.innerText = "?"
    }
}

function startGame() {
    isGameOver = false
    playerCards = []
    dealerCards = []
    messageEl.innerText = ""

    for (let i = 0; i < 2; i++) {
        playerCards.push(getRandomCard())
        dealerCards.push(getRandomCard())
    }

    updateUI()
}

function newCard() {
    if (isGameOver) {
        return
    }

    playerCards.push(getRandomCard())
    playerScore = calculateScore(playerCards)

    if (playerScore > 21) {
        isGameOver = true
        messageEl.innerText = "Waad jabtay (Bust)! Dealer-ku wuu guulaystay."
    }

    updateUI()
}

function dealerPlay() {
    dealerScore = calculateScore(dealerCards)

    for (let i = dealerScore; i < 17; i = calculateScore(dealerCards)) {
        dealerCards.push(getRandomCard())
        dealerScore = calculateScore(dealerCards)
    }
}

function stand() {
    if (isGameOver) {
        return
    }

    isGameOver = true
    dealerPlay()

    playerScore = calculateScore(playerCards)
    dealerScore = calculateScore(dealerCards)

    if (dealerScore > 21) {
        messageEl.innerText = "Dealer-ku wuu jabay! Adiga ayaad guulaysatay!"
    } else if (dealerScore > playerScore) {
        messageEl.innerText = "Dealer-ku wuu guulaystay."
    } else if (dealerScore < playerScore) {
        messageEl.innerText = "Adiga ayaad guulaysatay!"
    } else {
        messageEl.innerText = "Waa isku ekaansho (Tie)."
    }

    updateUI()
}

startGame()