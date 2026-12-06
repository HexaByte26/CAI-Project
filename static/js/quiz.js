const quizData = [
    // ==================== EASY DIFFICULTY (1 - 20) ====================
    {
        difficulty: "easy",
        question: "What is a primary function of a digital counter in addition to counting event occurrences via clock pulses?",
        options: [
            "A. Storing permanent non-volatile code.",
            "B. Acting as a frequency divider.",
            "C. Converting analog signals to digital.",
            "D. Amplifying weak sensor voltages."
        ],
        answer: 1,
        explanation: "Counters reduce an input clock frequency by dividing transitions across sequential states."
    },
    {
        difficulty: "easy",
        question: "How are flip-flops clocked in a synchronous counter compared to an asynchronous counter?",
        options: [
            "A. Triggered only when an external reset goes low.",
            "B. Driven by the previous flip-flop's output.",
            "C. Driven by a common clock simultaneously.",
            "D. Clocked by alternating opposite clock edges."
        ],
        answer: 2,
        explanation: "A universal clock drives all flip-flops together so state transitions occur in parallel."
    },
    {
        difficulty: "easy",
        question: "Why does an asynchronous counter suffer from cumulative propagation delay as more flip-flops are added?",
        options: [
            "A. All flip-flops share a heavy resistive load.",
            "B. Logic gates invert the clock twice per cycle.",
            "C. Each state clocks the next in series.",
            "D. Clock pulses skip every second rising edge."
        ],
        answer: 2,
        explanation: "Delays accumulate down the chain because late flip-flops wait for earlier outputs to change and clock them."
    },
    {
        difficulty: "easy",
        question: "Which characteristic applies to an asynchronous counter rather than a synchronous counter?",
        options: [
            "A. Higher maximum operating frequency.",
            "B. Absence of decoding errors.",
            "C. Simpler design and implementation.",
            "D. Arbitrary custom count sequences."
        ],
        answer: 2,
        explanation: "Asynchronous counters require fewer control logic connections and are simpler to design than synchronous counters."
    },
    {
        difficulty: "easy",
        question: "In the ripple counter timing behavior described in the notes, when does output Q1 change relative to Q0?",
        options: [
            "A. Only after Q3 resets.",
            "B. Before the initial clock pulse arrives.",
            "C. Simultaneously with every master reset pulse.",
            "D. At the rising edge of Q0."
        ],
        answer: 3,
        explanation: "Each subsequent stage responds to the prior stage's transition, creating the ripple effect through Q0, Q1, Q2, and Q3."
    },
    {
        difficulty: "easy",
        question: "Why does a synchronous counter typically consume more power than an asynchronous counter?",
        options: [
            "A. It uses a higher supply voltage by default.",
            "B. It continuously clears memory every cycle.",
            "C. All flip-flops switch together on each clock.",
            "D. Its flip-flops stay in linear active mode."
        ],
        answer: 2,
        explanation: "Simultaneous switching across flip-flops and extra control logic increase power draw compared to ripple switching."
    },
    {
        difficulty: "easy",
        question: "In the decade counter circuit described in the notes, why is a NAND gate connected to Q3 and Q1?",
        options: [
            "A. To detect binary 1010 and clear the counter.",
            "B. To convert BCD outputs into seven-segment drive.",
            "C. To double the clock frequency for Q0.",
            "D. To hold the counter at state 15."
        ],
        answer: 0,
        explanation: "The binary representation of 10 is 1010 (Q3 = 1, Q1 = 1), driving the NAND output low to reset the counter back to 0."
    },
    {
        difficulty: "easy",
        question: "Which set of examples is associated with synchronous counters in the comparison table?",
        options: [
            "A. Comparator and half-adder.",
            "B. Ring counter and Johnson counter.",
            "C. Shift register and multiplexer.",
            "D. Ripple UP and ripple DOWN counters."
        ],
        answer: 1,
        explanation: "The comparison table lists ring counters and Johnson counters as synchronous counter examples."
    },
    {
        difficulty: "easy",
        question: "How many distinct states does a standard decade counter cycle through before returning to its initial state?",
        options: [
            "A. 8 states.",
            "B. 10 states.",
            "C. 2 states.",
            "D. 16 states."
        ],
        answer: 1,
        explanation: "A decade counter counts ten states, most commonly from 0 to 9, before resetting to its initial state."
    },
    {
        difficulty: "easy",
        question: "Which trade-off makes an asynchronous counter less suitable than a synchronous counter for high-speed processors or fast timers?",
        options: [
            "A. Excessive use of clock buffer ICs.",
            "B. Inability to count in a fixed sequence.",
            "C. Cumulative delay and lower speed.",
            "D. Mandatory use of parallel load buses."
        ],
        answer: 2,
        explanation: "Ripple propagation delay limits maximum clock speed and timing precision compared to synchronous designs."
    },
    {
        difficulty: "easy",
        question: "In a multi-stage ripple counter, how does the output transition of an earlier flip-flop affect the next flip-flop in the chain?",
        options: [
            "A. It bypasses propagation delay across intermediate stages.",
            "B. It locks the previous flip-flop until a reset pulse arrives.",
            "C. It serves as the clock trigger for the next stage.",
            "D. It resets all subsequent flip-flops to zero."
        ],
        answer: 2,
        explanation: "In an asynchronous ripple counter, each later flip-flop is clocked by the output of the preceding flip-flop rather than a shared clock."
    },
    {
        difficulty: "easy",
        question: "What happens to the total settling time of an asynchronous counter when additional flip-flops are cascaded into the circuit?",
        options: [
            "A. It stays constant because only one flip-flop changes per pulse.",
            "B. It becomes zero once the counter reaches its maximum count.",
            "C. It accumulates across stages as signals ripple forward.",
            "D. It decreases as more states share the clock load."
        ],
        answer: 2,
        explanation: "Because each stage waits for the prior stage to trigger, individual flip-flop propagation delays add up along the chain."
    },
    {
        difficulty: "easy",
        question: "Which statement accurately describes a count-sequence capability difference between asynchronous and synchronous counters?",
        options: [
            "A. Asynchronous counters typically follow fixed UP or DOWN sequence.",
            "B. Neither counter type can count in descending order.",
            "C. Asynchronous counters support arbitrary custom sequences while synchronous counters are fixed.",
            "D. Synchronous counters cannot change their count direction."
        ],
        answer: 0,
        explanation: "The comparison table notes that asynchronous counters operate in a fixed count sequence such as UP or DOWN, whereas synchronous counters can follow any desired sequence."
    },
    {
        difficulty: "easy",
        question: "Why are decoding errors more likely in an asynchronous counter than in a synchronous counter?",
        options: [
            "A. Asynchronous counters cannot output binary values.",
            "B. Synchronous counters use slower logic gates than ripple counters.",
            "C. Outputs do not all transition at the exact same instant.",
            "D. Asynchronous counters lack flip-flops to hold binary states."
        ],
        answer: 2,
        explanation: "Because flip-flops switch sequentially as the ripple propagates, temporary intermediate states can appear before outputs settle, causing decoding errors."
    },
    {
        difficulty: "easy",
        question: "Which pair of counter types represents examples of synchronous counters rather than ripple counters?",
        options: [
            "A. Ripple UP counter and ripple DOWN counter.",
            "B. Multiplexer and demultiplexer.",
            "C. SR latch and D latch.",
            "D. Ring counter and Johnson counter."
        ]
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const questionsContainer = document.getElementById("quiz-questions");
    const scoreEl = document.getElementById("score-value");
    const totalEl = document.getElementById("total-value");
    const tabBtns = document.querySelectorAll(".tab-btn");
    const resetBtn = document.getElementById("reset-quiz-btn");

    let currentFilter = "all";
    const userAnswers = {};

    function getFilteredQuestions() {
        return quizData
            .map((item, index) => ({ ...item, originalIndex: index }))
            .filter((item) => currentFilter === "all" || item.difficulty === currentFilter);
    }

    function updateScore(filteredQuestions) {
        const correctCount = filteredQuestions.reduce((acc, item) => {
            return acc + (userAnswers[item.originalIndex] === item.answer ? 1 : 0);
        }, 0);

        scoreEl.textContent = correctCount;
        totalEl.textContent = filteredQuestions.length;
    }

    function renderQuiz() {
        const filteredQuestions = getFilteredQuestions();
        questionsContainer.innerHTML = "";

        filteredQuestions.forEach((item, displayIndex) => {
            const card = document.createElement("div");
            card.className = `question-card ${item.difficulty}`;

            const selectedOption = userAnswers[item.originalIndex];
            const isAnswered = selectedOption !== undefined;

            const optionsHtml = item.options
                .map((optHtml, optIndex) => {
                    let btnClass = "option-btn";
                    if (isAnswered) {
                        if (optIndex === item.answer) {
                            btnClass += " correct";
                        } else if (optIndex === selectedOption) {
                            btnClass += " incorrect";
                        }
                    }

                    return `
                        <button
                            type="button"
                            class="${btnClass}"
                            data-question-index="${item.originalIndex}"
                            data-option-index="${optIndex}"
                            ${isAnswered ? "disabled" : ""}
                        >${optHtml}</button>
                    `;
                })
                .join("");

            card.innerHTML = `
                <div class="question-meta">
                    <span>Question ${displayIndex + 1}</span>
                    <span class="badge ${item.difficulty}">${item.difficulty}</span>
                </div>
                <div class="question-text">${item.question}</div>
                <div class="options-grid">${optionsHtml}</div>
                <div class="explanation-box ${isAnswered ? "visible" : ""}">
                    <strong>Explanation:</strong> ${item.explanation}
                </div>
            `;

            questionsContainer.appendChild(card);
        });

        updateScore(filteredQuestions);
        localStorage.setItem("cai_latest_quiz_score", correctCount);
        localStorage.setItem("cai_latest_quiz_total", filteredQuestions.length);
    }

    // Event delegation for answer selection
    questionsContainer.addEventListener("click", (event) => {
        const button = event.target.closest(".option-btn");
        if (!button || button.disabled) return;

        const qIndex = Number(button.dataset.questionIndex);
        const optIndex = Number(button.dataset.optionIndex);

        if (userAnswers[qIndex] === undefined) {
            userAnswers[qIndex] = optIndex;
            renderQuiz();
        }
    });

    // Difficulty filter tabs
    tabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabBtns.forEach((tab) => tab.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.difficulty;
            renderQuiz();
        });
    });

    // Reset button
    resetBtn.addEventListener("click", () => {
        Object.keys(userAnswers).forEach((key) => delete userAnswers[key]);
        renderQuiz();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    renderQuiz();
});
        