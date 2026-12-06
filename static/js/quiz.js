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
    // {
    //     difficulty: "easy",
    //     question: "In a multi-stage ripple counter, how does the output transition of an earlier flip-flop affect the next flip-flop in the chain?",
    //     options: [
    //         "A. It bypasses propagation delay across intermediate stages.",
    //         "B. It locks the previous flip-flop until a reset pulse arrives.",
    //         "C. It serves as the clock trigger for the next stage.",
    //         "D. It resets all subsequent flip-flops to zero."
    //     ],
    //     answer: 2,
    //     explanation: "In an asynchronous ripple counter, each later flip-flop is clocked by the output of the preceding flip-flop rather than a shared clock."
    // },
    // {
    //     difficulty: "easy",
    //     question: "What happens to the total settling time of an asynchronous counter when additional flip-flops are cascaded into the circuit?",
    //     options: [
    //         "A. It stays constant because only one flip-flop changes per pulse.",
    //         "B. It becomes zero once the counter reaches its maximum count.",
    //         "C. It accumulates across stages as signals ripple forward.",
    //         "D. It decreases as more states share the clock load."
    //     ],
    //     answer: 2,
    //     explanation: "Because each stage waits for the prior stage to trigger, individual flip-flop propagation delays add up along the chain."
    // },
    // {
    //     difficulty: "easy",
    //     question: "Which statement accurately describes a count-sequence capability difference between asynchronous and synchronous counters?",
    //     options: [
    //         "A. Asynchronous counters typically follow fixed UP or DOWN sequence.",
    //         "B. Neither counter type can count in descending order.",
    //         "C. Asynchronous counters support arbitrary custom sequences while synchronous counters are fixed.",
    //         "D. Synchronous counters cannot change their count direction."
    //     ],
    //     answer: 0,
    //     explanation: "The comparison table notes that asynchronous counters operate in a fixed count sequence such as UP or DOWN, whereas synchronous counters can follow any desired sequence."
    // },
    // {
    //     difficulty: "easy",
    //     question: "Why are decoding errors more likely in an asynchronous counter than in a synchronous counter?",
    //     options: [
    //         "A. Asynchronous counters cannot output binary values.",
    //         "B. Synchronous counters use slower logic gates than ripple counters.",
    //         "C. Outputs do not all transition at the exact same instant.",
    //         "D. Asynchronous counters lack flip-flops to hold binary states."
    //     ],
    //     answer: 2,
    //     explanation: "Because flip-flops switch sequentially as the ripple propagates, temporary intermediate states can appear before outputs settle, causing decoding errors."
    // },
    // {
    //     difficulty: "easy",
    //     question: "Which pair of counter types represents examples of synchronous counters rather than ripple counters?",
    //     options: [
    //         "A. Ripple UP counter and ripple DOWN counter.",
    //         "B. Multiplexer and demultiplexer.",
    //         "C. SR latch and D latch.",
    //         "D. Ring counter and Johnson counter."
    //     ]
    // },
    {
        difficulty: "medium",
        question: "A 4-stage asynchronous ripple counter receives a clock pulse at t = 0 where each flip-flop has a propagation delay of t_pd. Assuming all flip-flops toggle in cascade, at which point does the final stage's ripple transition settle?",
        options: [
            "A. After 1tpd total delay.",
            "B. After 8tpd total delay.",
            "C. After 4tpd total delay.",
            "D. After 2tpd total delay."
        ],
        answer: 2,
        explanation: "Each successive stage is clocked by the previous stage's transition, so the fourth stage settles after 4tpd."
    },
    {
        difficulty: "medium",
        question: "Why can a synchronous counter support higher clock frequencies than an asynchronous ripple counter built with the same flip-flop family?",
        options: [
            "A. It uses only one flip-flop regardless of bit width.",
            "B. It eliminates serial clock-to-Q delay accumulation across stages.",
            "C. It removes the need for flip-flops during state transitions.",
            "D. It resets every flip-flop back to zero after each clock pulse."
        ],
        answer: 1,
        explanation: "Because all flip-flops share a common clock, outputs do not wait for a chain of earlier flip-flops to trigger sequentially."
    },
    {
        difficulty: "medium",
        question: "In a 4-bit ripple counter with outputs Q0 through Q3 where each stage clocks the next on a rising edge, what happens immediately after Q0 has a rising edge?",
        options: [
            "A. Q1 is triggered to change state.",
            "B. Q0 immediately locks and stops toggling on future pulses.",
            "C. All outputs freeze until a reset pulse arrives.",
            "D. Q3 changes before Q1 and Q2 evaluate."
        ],
        answer: 0,
        explanation: "In this ripple arrangement, Q0's rising edge acts as the clock trigger that causes Q1 to transition."
    },
    {
        difficulty: "medium",
        question: "Why are transient decoding errors more likely to appear in an asynchronous counter than in a synchronous counter during a count change?",
        options: [
            "A. Synchronous counters skip intermediate binary states on purpose.",
            "B. The global clock signal is inverted at every odd flip-flop.",
            "C. Asynchronous counters cannot represent binary values above decimal 7.",
            "D. Different bit outputs change at staggered times as the ripple propagates."
        ],
        answer: 3,
        explanation: "Staggered transitions create brief intermediate bit combinations that external decoding logic can misread."
    },
    {
        difficulty: "medium",
        question: "A designer needs a counter that follows a non-standard sequence such as 0,1,3,2 rather than a straight binary UP or DOWN sequence. Which counter architecture is best suited for this requirement?",
        options: [
            "A. Synchronous counter.",
            "B. Asynchronous ripple DOWN counter.",
            "C. Asynchronous ripple UP counter.",
            "D. Purely combinational decoder without flip-flops."
        ],
        answer: 0,
        explanation: "Synchronous counters can be designed with control logic to step through arbitrary or custom count sequences."
    },
    {
        difficulty: "medium",
        question: "In the decade counter circuit described in the notes, a NAND gate monitors Q3 and Q1 and drives the clear input. Which binary state triggers this clear mechanism?",
        options: [
            "A. Binary 1111 (decimal 15).",
            "B. Binary 0000 (decimal 0).",
            "C. Binary 1010 (decimal 10).",
            "D. Binary 0101 (decimal 5)."
        ],
        answer: 2,
        explanation: "In binary 1010, both Q3 and Q1 are 1, causing the NAND gate output to go low and clear the counter."
    },
    {
        difficulty: "medium",
        question: "A project requires low power consumption and minimal hardware complexity for a slow event-counting circuit where slight propagation delay is acceptable. Which design choice aligns best with these constraints?",
        options: [
            "A. High-speed synchronous processor counter.",
            "B. Asynchronous counter.",
            "C. Johnson counter with full decoding logic.",
            "D. Synchronous counter with extra clock buffers"
        ],
        answer: 1,
        explanation: "Asynchronous counters have simpler hardware and lower power consumption than synchronous counters, trading off speed and delay."
    },
    {
        difficulty: "medium",
        question: "Which pair of counter types is listed in the notes as examples of synchronous counters rather than asynchronous ripple counters?",
        options: [
            "A. NAND gate and clear line.",
            "B. Ripple UP counter and Ripple DOWN counter.",
            "C. Frequency divider and clock buffer.",
            "D. Ring counter and Johnson counter."
        ],
        answer: 3,
        explanation: "The comparison table lists ring counters and Johnson counters as examples of synchronous counters."
    },
    {
        difficulty: "medium",
        question: "Why does a synchronous counter typically require more hardware and design effort than an asynchronous counter as the number of states grows?",
        options: [
            "A. It uses a separate external clock source for every single flip-flop.",
            "B. It requires additional control and synchronization logic as state count rises.",
            "C. It cannot use flip-flops and must store every state in a lookup table.",
            "D. It eliminates all propagation delay regardless of gate count."
        ],
        answer: 1,
        explanation: "Synchronous counters need extra gating/control logic to coordinate state transitions, increasing complexity with more states."
    },
    {
        difficulty: "medium",
        question: "In the decade counter described in the notes, once Q3 and Q1 both reach 1 and the NAND gate drives the clear input low, what is the immediate effect on the counter?",
        options: [
            "A. The counter switches from counting UP to counting DOWN.",
            "B. The NAND gate blocks the external clock from ever reaching the first flip-flop.",
            "C. The counter halts permanently until power is cycled.",
            "D. The counter clears and starts counting again from the beginning."
        ],
        answer: 3,
        explanation: "Activating the clear input resets the counter so it cycles back to its initial state and resumes counting."
    },
    {
        difficulty: "hard",
        question: "In a 4-stage ripple counter where each flip-flop has a propagation delay of 12 ns, assume Q0 toggles at t=12ns after a clock edge and each subsequent bit Qk toggles 12ns after Qk-1 transitions. At what time after the initial clock edge does Q2 complete its transition?",
        options: [
            "A. 24ns.",
            "B. 12ns.",
            "C. 36ns.",
            "D. 48ns."
        ],
        answer: 2,
        explanation: "Q0 settles at 12ns, Q1 at 24ns, and Q2 at 36ns as the ripple cascades through three stages."
    },
    {
        difficulty: "hard",
        question: "Why does a synchronous counter avoid the cascading stage-to-stage timing lag seen in a ripple counter even when both use flip-flops with identical internal delays?",
        options: [
            "A. Flip-flop outputs feed directly into adjacent clock pins.",
            "B. All flip-flops share a common clock source simultaneously.",
            "C. Each flip-flop clears asynchronously after every pulse.",
            "D. Control logic removes flip-flop switching latency."
        ],
        answer: 1,
        explanation: "A single universal clock drives every flip-flop at once so outputs change in parallel without waiting for prior flip-flop outputs to clock the next stage."
    },
    {
        difficulty: "hard",
        question: "A decade counter uses a NAND gate fed by Q3 and Q1 to assert an active-low clear signal. Under the binary convention Q3 Q2 Q1 Q0, what happens to the clear line when the counter reaches binary 1000?",
        options: [
            "A. It toggles high to prevent Q0 from advancing.",
            "B. It remains inactive because Q1 is still 0.",
            "C. It asserts low immediately to hold the count at 0000.",
            "D. It forces the counter to jump directly to 1010."
        ],
        answer: 1,
        explanation: "The NAND gate only drives the clear low when both Q3 and Q1 equal 1 (at binary 1010, decimal 10), so 1000 does not trigger reset."
    },
    {
        difficulty: "hard",
        question: "Which scenario best illustrates why a synchronous counter is preferred over an asynchronous ripple counter in a high-speed digital system?",
        options: [
            "A. Fast processor timing where cumulative ripple delay limits clock rate.",
            "B. Designs aiming to eliminate clock buffers and synchronization circuits.",
            "C. Battery-powered devices where minimizing extra logic gates is top priority.",
            "D. Simple fixed UP/DOWN counting with relaxed speed constraints."
        ],
        answer: 0,
        explanation: "Synchronous counters avoid cumulative delay across stages, allowing higher operating frequencies and more reliable timing in fast processors and timers."
    },
    {
        difficulty: "hard",
        question: "In an asynchronous counter, why can brief false intermediate states (decoding errors) appear during a transition?",
        options: [
            "A. Bits update sequentially rather than all at the same instant.",
            "B. Frequency division skips every second input pulse.",
            "C. All flip-flops share a single high-current clock bus.",
            "D. The NAND clear gate fires on every odd clock pulse."
        ],
        answer: 0,
        explanation: "Because each flip-flop triggers after the previous stage changes, intermediate bit combinations appear briefly before settling."
    },
    {
        difficulty: "hard",
        question: "Which design trade-off is a disadvantage of a synchronous counter compared to an asynchronous counter?",
        options: [
            "A. Inability to generate custom or arbitrary counting sequences.",
            "B. Mandatory reset back to zero after every two clock pulses.",
            "C. Cascading ripple delay across every flip-flop stage.",
            "D. Greater design complexity as the number of states increases."
        ],
        answer: 3,
        explanation: "Synchronous counters require extra control and synchronization logic as state count grows, making design and implementation more complex."
    },
    {
        difficulty: "hard",
        question: "If a counter is configured to produce an arbitrary sequence such as 0, 1, 3, 2 rather than a standard UP or DOWN sequence, which architecture is the more appropriate choice?",
        options: [
            "A. Synchronous counter with dedicated state control logic.",
            "B. Asynchronous ripple counter with unclocked JK stages.",
            "C. Any counter without clock pulses or flip-flops.",
            "D. A two-state toggle circuit with no gating"
        ],
        answer: 0,
        explanation: "Synchronous counters can be designed to follow arbitrary sequences, whereas asynchronous ripple counters are suited to fixed sequences like UP or DOWN."
    },
    {
        difficulty: "hard",
        question: "Why does a synchronous counter generally draw more power than an asynchronous counter running at the same clock rate?",
        options: [
            "A. Outputs bypass flip-flops through passive resistors.",
            "B. All flip-flops switch together on each clock edge.",
            "C. Flip-flops remain permanently reset between clock cycles.",
            "D. Clock pulses are removed from the first flip-flop."
        ],
        answer: 1,
        explanation: "Simultaneous switching of all flip-flops and extra control logic increases power consumption compared to asynchronous counters."
    },
    {
        difficulty: "hard",
        question: "In a decade counter that counts ten states from 0 to 9 before resetting, what is the binary representation of the state that triggers the reset mechanism shown in the notes?",
        options: [
            "A. 1111.",
            "B. 1001.",
            "C. 0110.",
            "D. 1010."
        ],
        answer: 3,
        explanation: "Decimal 10 corresponds to binary 1010, where both Q3 and Q1 are 1, causing the NAND gate output to go low and clear the counter."
    },
    {
        difficulty: "hard",
        question: "Beyond counting event occurrences from clock pulses, which general capability of counters is highlighted in sequential digital circuits?",
        options: [
            "A. Storing permanent firmware without power.",
            "B. Dividing the input clock frequency.",
            "C. Eliminating the need for sequential memory elements.",
            "D. Converting analog voltages into continuous sine waves."
        ],
        answer: 1,
        explanation: "Counters also serve as frequency dividers by producing lower-frequency output waveforms from a higher-frequency input clock."
    },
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
            const userAnswer = userAnswers[item.originalIndex];
            const isCorrect = 
                userAnswer !== undefined &&
                item.answer !== undefined &&
                userAnswer === item.answer;
            return acc + (isCorrect ? 1 : 0);
        }, 0);
        scoreEl.textContent = correctCount;
        totalEl.textContent = filteredQuestions.length;
        return correctCount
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

        const correctCount = updateScore(filteredQuestions);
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
        