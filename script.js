// Game questions data
const questions = [
    {
      question: "What is the prime location for 12th birthday parties?",
      options: ["ambedkar museum", "zoo", "gtb nagar", "vishwavidyalya"],
      correct: 2, // Change this to the correct answer index (0-3)
    },
    {
      question: "What's suravi's prime lunch (lol)?",
      options: ["option c", "aloo paranthe with achar", "option d", "option b"],
      correct: 1, // Change this to the correct answer index (0-3)
    },
    {
      question: "What did we play during cuet mock?",
      options: ["chess", "krunker.io", "uno", "cards"],
      correct: 1, // Change this to the correct answer index (0-3)
    },
    {
      question: "Who is our fav gay person?",
      options: ["kshitij", "manish", "sariya", "shreyansh"],
      correct: 2, // Change this to the correct answer index (0-3)
    },
    {
      question: "What makes all of us happiest?",
      options: ["ofc diya option b", "DIYA GAUTAM", "dont click here", "what r u seeing here"],
      correct: 1, // Change this to the correct answer index (0-3)
    },
  ]
  
  const currentSection = 0
  let keysCollected = 0
  let currentQuestion = 0
  
  // Initialize the website
  document.addEventListener("DOMContentLoaded", () => {
    createStars()
    setupEventListeners()
    setupPolaroidCards()
    setupGame()
  })
  
  // Create animated stars
  function createStars() {
    const starsContainer = document.querySelector(".stars-container")
    const numStars = 100
  
    for (let i = 0; i < numStars; i++) {
      const star = document.createElement("div")
      star.className = "star"
      star.style.left = Math.random() * 100 + "%"
      star.style.top = Math.random() * 100 + "%"
      star.style.width = Math.random() * 3 + 1 + "px"
      star.style.height = star.style.width
      star.style.animationDelay = Math.random() * 2 + "s"
      starsContainer.appendChild(star)
    }
  }
  
  // Setup event listeners
  function setupEventListeners() {
    // Yes button click
    document.getElementById("yes-btn").addEventListener("click", () => {
      transitionToGallery()
    })
  
    // Gallery next button
    document.getElementById("gallery-next-btn").addEventListener("click", () => {
      transitionToGame()
    })
  
    // Candle interaction
    const candle = document.getElementById("candle")
    candle.addEventListener("click", blowCandle)
    candle.addEventListener("mouseenter", blowCandle)
  }
  
  // Transition from intro to gallery
  function transitionToGallery() {
    // Make stars shooting
    const stars = document.querySelectorAll(".star")
    stars.forEach((star) => {
      star.classList.add("shooting")
    })
  
    // Create clouds
    setTimeout(() => {
      createClouds()
    }, 500)
  
    // Transition to gallery
    setTimeout(() => {
      document.getElementById("intro-section").classList.remove("active")
      document.getElementById("gallery-section").classList.add("active")
    }, 2000)
  }
  
  // Create clouds for transition
  function createClouds() {
    const cloudsContainer = document.querySelector(".clouds-container")
    const numClouds = 8
  
    for (let i = 0; i < numClouds; i++) {
      const cloud = document.createElement("div")
      cloud.className = "cloud"
      cloud.style.left = Math.random() * 100 + "%"
      cloud.style.top = Math.random() * 100 + "%"
      cloud.style.width = Math.random() * 100 + 50 + "px"
      cloud.style.height = Math.random() * 50 + 30 + "px"
      cloud.style.animationDelay = Math.random() * 0.5 + "s"
      cloudsContainer.appendChild(cloud)
    }
  }
  
  // Setup polaroid cards
  function setupPolaroidCards() {
    const polaroidCards = document.querySelectorAll(".polaroid-card")
  
    polaroidCards.forEach((card) => {
      card.addEventListener("click", function () {
        this.classList.toggle("flipped")
      })
    })
  }
  
  // Transition to game section
  function transitionToGame() {
    document.getElementById("gallery-section").classList.remove("active")
    document.getElementById("game-section").classList.add("active")
  }
  
  // Setup game
  function setupGame() {
    displayQuestion()
  }
  
  // Display current question
  function displayQuestion() {
    if (currentQuestion >= questions.length) {
      showTreasureBox()
      return
    }
  
    const questionContainer = document.getElementById("question-container")
    const question = questions[currentQuestion]
  
    questionContainer.innerHTML = `
          <div class="question">
              <h3>Question ${currentQuestion + 1}: ${question.question}</h3>
              <div class="options">
                  ${question.options
                    .map((option, index) => `<div class="option" data-index="${index}">${option}</div>`)
                    .join("")}
              </div>
          </div>
      `
  
    // Add click listeners to options
    const options = questionContainer.querySelectorAll(".option")
    options.forEach((option) => {
      option.addEventListener("click", function () {
        const selectedIndex = Number.parseInt(this.dataset.index)
        checkAnswer(selectedIndex, this)
      })
    })
  }
  
  // Check answer
  function checkAnswer(selectedIndex, optionElement) {
    const question = questions[currentQuestion]
    const options = document.querySelectorAll(".option")
  
    // Disable all options
    options.forEach((opt) => (opt.style.pointerEvents = "none"))
  
    if (selectedIndex === question.correct) {
      optionElement.classList.add("correct")
      collectKey()
      setTimeout(() => {
        currentQuestion++
        displayQuestion()
      }, 1500)
    } else {
      optionElement.classList.add("wrong")
      // Don't proceed to next question on wrong answer
      setTimeout(() => {
        options.forEach((opt) => {
          opt.style.pointerEvents = "auto"
          opt.classList.remove("wrong")
        })
      }, 1000)
    }
  }
  
  // Collect a key
  function collectKey() {
    keysCollected++
    document.getElementById("key-count").textContent = keysCollected
    document.getElementById(`key${keysCollected}`).classList.add("collected")
  }
  
  // Show treasure box
  function showTreasureBox() {
    document.getElementById("question-container").style.display = "none"
    const treasureBox = document.getElementById("treasure-box")
    treasureBox.classList.remove("hidden")
  
    // Setup treasure box interaction
    document.getElementById("open-treasure-btn").addEventListener("click", openTreasure)
  }
  
  // Open treasure
  function openTreasure() {
    // Play party sound
    const partySound = document.getElementById("party-sound")
    partySound.play().catch((e) => console.log("Audio play failed:", e))
  
    // Create confetti
    createConfetti()
  
    // Transition to cake section
    setTimeout(() => {
      document.getElementById("game-section").classList.remove("active")
      document.getElementById("cake-section").classList.add("active")
    }, 2000)
  }
  
  // Create confetti effect
  function createConfetti() {
    const colors = ["#ffd700", "#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#feca57"]
    const confettiContainer = document.getElementById("confetti-container")
  
    for (let i = 0; i < 100; i++) {
      const confetti = document.createElement("div")
      confetti.className = "confetti"
      confetti.style.left = Math.random() * 100 + "%"
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
      confetti.style.animationDelay = Math.random() * 3 + "s"
      confetti.style.animationDuration = Math.random() * 3 + 2 + "s"
      confettiContainer.appendChild(confetti)
  
      // Remove confetti after animation
      setTimeout(() => {
        confetti.remove()
      }, 5000)
    }
  }
  
  // Blow candle
  function blowCandle() {
    const candle = document.getElementById("candle")
    const messageContainer = document.getElementById("heartfelt-message")
  
    if (!candle.classList.contains("blown")) {
      candle.classList.add("blown")
  
      // Show heartfelt message
      setTimeout(() => {
        messageContainer.classList.remove("hidden")
        createConfetti() // More confetti!
      }, 500)
    }
  }
  
  // Add some extra interactive effects
  document.addEventListener("mousemove", (e) => {
    // Add subtle parallax effect to stars
    const stars = document.querySelectorAll(".star")
    const mouseX = e.clientX / window.innerWidth
    const mouseY = e.clientY / window.innerHeight
  
    stars.forEach((star, index) => {
      const speed = ((index % 3) + 1) * 0.5
      const x = (mouseX - 0.5) * speed
      const y = (mouseY - 0.5) * speed
      star.style.transform = `translate(${x}px, ${y}px)`
    })
  })
  