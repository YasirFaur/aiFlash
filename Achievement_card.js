// create an array of distractor sentences from ai term explanations
const globalSentencesPool = [
    // add a sentence explaining model quantization in edge ai
    "Quantization reduces model size by converting weights into smaller integers.",
    // add a sentence explaining convolutional layers in computer vision
    "Convolutional layers detect edges and visual patterns inside input images.",
    // add a sentence explaining overfitting during neural network training
    "Overfitting happens when a model memorizes training data instead of learning.",
    // add a sentence explaining reinforcement learning agents and rewards
    "An agent learns optimal actions by receiving rewards inside an environment.",
    // add a sentence explaining tokenization in natural language processing
    "Tokenization splits raw text into smaller units like words or subwords."
];

// create an array of intro lines for ai flashcards
const post_header = [
    // first intro line about core ai concepts
    "Strong AI skills start with clear core concepts. Here is a key AI term to build your knowledge:",
    // second intro line about practical models and systems
    "Practical AI begins with understanding how models work. Here is a clear breakdown of an important term:",
    // third intro line about edge ai and smart devices
    "Smart edge systems rely on core AI ideas. Here is a quick look at a key concept to boost your skills:",
    // fourth intro line about technical foundations
    "Solid technical growth comes from mastering AI basics. Here is a clear explanation of an important term:",
    // fifth intro line about everyday engineering use
    "Understanding AI terms helps you build better systems. Here is a short breakdown of a key concept:"
];

// create an array of footer lines for ai and edge ai posts
const post_footer = [
    // explain why clear ai terms help in real projects
    "A clear grasp of core AI terms is what separates strong builders from guesswork.",
    // connect term meaning to debugging models and systems
    "Knowing the exact meaning of AI terms makes model debugging much easier.",
    // highlight deep understanding of basic concepts
    "Strong technical clarity comes from knowing your AI fundamentals inside out.",
    // link term mastery to long-term engineering growth
    "Understanding each concept well builds a solid base for your engineering path.",
    // connect basics to better design choices
    "Clear AI basics lead to faster and smarter system design choices.",
    // start learner-focused closing lines
    // remind learners that everyone starts with basics
    "Every AI developer started with the basics. Keep building your skills every day.",
    // show how clear concepts build confidence
    "Clear concepts turn beginners into confident builders on real projects.",
    // emphasize steady daily learning
    "Small ideas add up to strong skills. Steady practice matters most in AI.",
    // encourage understanding over rote memorization
    "Do not just memorize terms; focus on how each idea works in practice.",
    // link strong basics to easier future problem solving
    "Solid basics today make complex AI and edge systems easier to solve tomorrow."
];

// define hashtag groups for ai and edge ai flashcards
const post_hashtags = [
    "#aiFlash #EdgeAI #TinyML #MachineLearning #DeepLearning #NeuralNetworks #Inference #Latency",
    "#aiFlash #Quantization #Pruning #Distillation #ONNX #TensorFlowLite #CMSIS_NN #NPU",
    "#aiFlash #CNN #RNN #LSTM #Transformer #Attention #ObjectDetection #ComputerVision",
    "#aiFlash #MCU #ESP32 #STM32 #RaspberryPi #CortexM #SRAM #FlashMemory",
    "#aiFlash #SupervisedLearning #UnsupervisedLearning #ReinforcementLearning #TransferLearning #FineTuning",
    "#aiFlash #Dataset #Preprocessing #FeatureExtraction #Normalization #DataAugmentation #Labels",
    "#aiFlash #Accuracy #Precision #Recall #F1Score #ConfusionMatrix #LossFunction #Overfitting",
    "#aiFlash #GradientDescent #Backpropagation #ActivationFunction #ReLU #Softmax #BatchSize #Epoch",
    "#aiFlash #SensorFusion #IMU #Accelerometer #AudioClassification #KeywordSpotting #TimeSeries",
    "#aiFlash #MQTT #HTTP #REST #API #Telemetry #OTA #IoT",
    "#aiFlash #EmbeddedSystems #Microcontrollers #EdgeComputing #HardwareAcceleration #LowPower",
    "#aiFlash #ModelCompression #INT8 #FP16 #Benchmarking #Throughput #MemoryFootprint",
    "#aiFlash #AITraining #EdgeInference #SmartSensors #IndustrialAI #PredictiveMaintenance",
    "#aiFlash #LearnAI #TechFlashcards #AIConcepts #DeveloperNotes #EdgeML",
    "#aiFlash #ArtificialIntelligence #MLOps #ModelDeployment #EmbeddedAI #AITerms"
];

// create an array of interactive call-to-action lines for ai flashcards
const post_call_to_action = [
    // invite users to search the hashtag to test their ai knowledge
    "👉 Search #aiFlash to test your AI and Edge ML skills!",
    // encourage following the tag for daily artificial intelligence concepts
    "🔍 Follow #aiFlash to master core AI concepts every day!",
    // prompt readers to explore more machine learning engineering terms
    "💡 Explore #aiFlash to challenge your machine learning knowledge!",
    // suggest tapping the tag for quick terms and interactive quizzes
    "🚀 Tap #aiFlash to discover more daily AI terms and quizzes!",
    // remind learners to save the hashtag to build strong fundamentals
    "📌 Bookmark #aiFlash to build a strong foundation in AI!",
    // invite developers to sharpen their neural network and edge ai basics
    "🧠 Search #aiFlash to sharpen your AI & Edge ML fundamentals!"
];

//Global variables to store term description and sentences
let globalTermDesc = "";
let globalTermSentences = [];

// Stage 2 Focus Test Logic (Line by line longest word validation)
let currentLineIndex = 0;
let stage2Sentences = [];
let targetLongestWord = "";

// Stage 3 Variables
let stage3RemainingSentences = [];
let stage3TargetWord = "";

// Stage 4 Variables
let stage4CurrentIndex = 0; // Track added line index
let stage4VisibleSentences = []; // Cumulative array of sentences

// Global variables to store user details
let userName = "";
let userEmail = "";

// Track total attempts and correct answers across all stages
let totalAttempts = 0;
let correctAnswers = 0;
let finalScorePercentage = 0;

let card_id;
let score = 0;
let term_name = "term name";
let notes = "none";
//Global variables to track stage choices and correct index
let currentStage5Choices = [];
let correctStage5Index = -1;

let timerInterval = null;

//statistics
let word_count = 0;
let letters_count = 0;
let sentence_count = 0;
let read_time = 0;
let complexity_score = 0;
let complexity_level = "level";
let complexity_tip = "tip";
let test_duration = 0;
let plain_text_length = 0;
let final_result;
let result;

//Personal baseline speed derived from 3 test runs
const baseSecondsPerChar = 1020 / 544; // 1.875 sec/char
let you_are_late = 0;

// Speak a specific text using SpeechSynthesis
function speakText(text, onEndCallback) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 0.7;

        if (onEndCallback) {
            utterance.onend = onEndCallback;
        }

        window.speechSynthesis.speak(utterance);
    }
}

// Render line, speak text, and show longest word as placeholder for quick warm-up response
function processCurrentLine() {
    const feedbackEl = document.getElementById("stage2-feedback");
    const inputEl = document.getElementById("longest-word-input");
    const lineDisplay = document.getElementById("stage2-line-text");

    if (currentLineIndex < stage2Sentences.length) {
        const currentSentence = stage2Sentences[currentLineIndex];
        
        targetLongestWord = getLongestWord(currentSentence);        
        if (lineDisplay) lineDisplay.innerText = currentSentence;
        if (inputEl) {
            inputEl.value = "";        
            inputEl.placeholder = "";
            inputEl.disabled = true;
        }
        if (feedbackEl) feedbackEl.innerText = "";

        // Speak sentence first, then speak prompt and enable input
        speakText(currentSentence, () => {
            speakText(`Type: ${targetLongestWord}`, () => {
                if (inputEl) {
                    inputEl.disabled = false;
                    inputEl.focus();
                    inputEl.placeholder = `Type: ${targetLongestWord}`;
                }
            });
        });
    } else {
        //   Calculate and display formatted grade
        let current_grade = Math.round((correctAnswers / totalAttempts) * 100);
        if (lineDisplay) lineDisplay.innerText = `Grade: ${current_grade}%`;

        //   Hide stage 2 input area
        const inputArea = document.getElementById("stage2-input-area");
        if (inputArea) inputArea.style.display = "none";

        // Select appropriate feedback message depending on score brackets
        let performanceMessage = "Keep practicing!";

        if (current_grade === 100) {
            performanceMessage = "Perfect score! Outstanding work!";
        } else if (current_grade >= 90) {
            performanceMessage = "Excellent performance!";
        } else if (current_grade >= 80) {
            performanceMessage = "Great job!";
        } else if (current_grade >= 70) {
            performanceMessage = "Good job!";
        } else if (current_grade >= 60) {
            performanceMessage = "Nice try!";
        } else if (current_grade >= 50) {
            performanceMessage = "Fair effort!";
        } else {
            performanceMessage = "Keep practicing!";
        }

        //   Speak advisory tip then transition to stage 3
        const tipToSpeak = typeof complexity_tip !== "undefined" && complexity_tip ? complexity_tip : performanceMessage;
        if (feedbackEl) feedbackEl.innerText = `it was ${tipToSpeak}`;
        speakText(`it was ${tipToSpeak}`, () => {
            setTimeout(() => {
                switchToStage3();
            }, 1000);
        });
    }
}

// Validate Stage 2 answer and handle attempt counters
function validateLongestWord() {
    totalAttempts++;

    const inputEl = document.getElementById("longest-word-input");
    const feedbackEl = document.getElementById("stage2-feedback");
    const userAnswer = inputEl ? inputEl.value.trim().toLowerCase() : "";

    if (userAnswer === targetLongestWord.toLowerCase()) {
        correctAnswers++;
        if (feedbackEl) feedbackEl.innerText = "Correct!";
        currentLineIndex++;
        processCurrentLine();
    } else {
        if (feedbackEl) feedbackEl.innerText = "Incorrect, try again.";
    }
}

// Add next line, update container, and speak full visible text
function addNewLineAndProcess() {
    // Get DOM elements
    const linesContainer = document.getElementById("stage4-lines-container");
    const inputEl = document.getElementById("stage4-sentence-input");
    const feedbackEl = document.getElementById("stage4-feedback");

    // Check if index is within sentence array bounds
    if (stage4CurrentIndex < stage2Sentences.length) {
        stage4VisibleSentences.push(stage2Sentences[stage4CurrentIndex]);

        // Render sentences list
        if (linesContainer) {
            linesContainer.innerHTML = "";
            stage4VisibleSentences.forEach(sentence => {
                const span = document.createElement("span");
                span.innerText = sentence;
                span.style.display = "block";
                span.style.marginBottom = "6px";
                linesContainer.appendChild(span);
            });
        }

        //Reset input element state
        if (inputEl) {
            inputEl.value = "";
            inputEl.placeholder = "";
            inputEl.disabled = true;
        }

        // Clear feedback text
        if (feedbackEl) {
            feedbackEl.innerText = "";
        }

        //Get last added sentence safely
        const lastSentence = stage4VisibleSentences[stage4VisibleSentences.length - 1] || "";

        // Read visible text aloud
        const textToRead = stage4VisibleSentences.join(". ");
        speakText(textToRead, () => {
            speakText(lastSentence, () => {
                if (inputEl) {
                    inputEl.disabled = false;
                    inputEl.focus();
                    inputEl.placeholder = "Type the last sentence...";
                }
            });
        });

    } else {
            switchToStage5();
    }
}

// Final completion function to stop test and show Achievement Card
function completeFinalAssessment() {
    //   Get DOM elements for test UI and card
    const stage4Box = document.getElementById("term-display-box-stage4");
    const stage5Box = document.getElementById("term-display-box-stage5");
    const stage6Box = document.getElementById("term-display-box-stage6");
    
    const finalBox = document.getElementById("stage-final-container");        
    const card_title = document.getElementById("card-title");
    const timer_div = document.getElementById("test-timer");
    const tests_area = document.getElementById("main-test-area");

    //   Hide any active stage box safely
    if (stage4Box) stage4Box.style.display = "none";
    if (stage5Box) stage5Box.style.display = "none";
    if (stage6Box) stage6Box.style.display = "none";
    
    //   Calculate final score across all stages
    calculateFinalScore();

    //   Display Achievement Card container and Facebook post block
    if (finalBox) {
        //   Show main container first
        finalBox.style.display = "block";

        if (card_title) {
            //   Update card title text
            card_title.innerText = term_name;
        }

        if (timer_div) {
            //   Hide timer container
            timer_div.style.display = "none";
        }

        if (tests_area) {
            //   Hide tests area
            tests_area.style.display = "none";
        }
    }


    //   Stop timer and set card total time
    const certTimeElement = document.getElementById("card-total-time");
    if (certTimeElement) {
        certTimeElement.innerText = stopTimerAndGetTime();
    }

    

    //   Read congratulations message
    speakText("Congratulations! You have successfully mastered all stages.");
}



//Synchronous function to pick 3 random distractors
function getRandomDistractors(correctSentence) {
    // Filter out correct sentence to prevent duplicates
    const pool = globalSentencesPool.filter(sentence => sentence !== correctSentence);

    //Shuffle array and return 3 items
    const shuffled = pool.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
}

//   Get a random sentence from term description excluding the first sentence if multiple exist
function getRandomSentenceFromDesc() {
    //   Check if sentences array exists and is not empty
    if (globalTermSentences && globalTermSentences.length > 0) {
        
        //   If there is only one sentence, return it directly
        if (globalTermSentences.length === 1) {
            return globalTermSentences[0];
        }

        //   If there are multiple sentences, pick randomly from index 1 to the end
        const minIndex = 1;
        const maxIndex = globalTermSentences.length - 1;
        const randomIndex = Math.floor(Math.random() * (maxIndex - minIndex + 1)) + minIndex;

        return globalTermSentences[randomIndex];
    }

    //   Fallback string if array is empty or missing
    return "Default target sentence.";
}

// Function to handle switching elements between Stage 1 and Stage 2
function switchToStage2() {
    const stage1Box = document.querySelector('.stage1');
    const stage2Box = document.querySelector('.stage2');

    if (stage1Box && stage2Box) {
        stage1Box.style.display = 'none';
        stage2Box.style.display = 'block';
        startStage2();
    }
}

// Extract lines and prepare Stage 2
function startStage2() {
    // Hide warning banner
    const warningBanner = document.getElementById("Warning-banner");
    if (warningBanner) {
        warningBanner.style.display = "none";
    }

    const descContainer = document.getElementById("card-term-desc");
    const spans = descContainer ? descContainer.querySelectorAll("span") : [];

    // Extract clean sentences from rendered HTML spans
    stage2Sentences = [];
    spans.forEach(span => {
        if (span.innerText.trim() !== "") {
            stage2Sentences.push(span.innerText.trim());
        }
    });

    currentLineIndex = 0;

    if (stage2Sentences.length > 0) {
        processCurrentLine();
    } else {
        console.error("No spans found for Stage 2 processing.");
    }
}

// Stage 2 initialization function
function stage2() {
    const checkBtn = document.getElementById("check-word-btn");
    const inputEl = document.getElementById("longest-word-input");

    if (checkBtn) {
        checkBtn.addEventListener("click", validateLongestWord);
    }

    if (inputEl) {
        inputEl.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                validateLongestWord();
            }
        });
    }
}

// Stage 3 initialization function
function stage3(){
    const checkBtnStage3 = document.getElementById("stage3-check-btn");
    const inputElStage3 = document.getElementById("stage3-word-input");

    if (checkBtnStage3) {
        checkBtnStage3.addEventListener("click", validateStage3);
    }

    if (inputElStage3) {
        inputElStage3.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                validateStage3();
            }
        });
    }
}

// Function to switch interface from Stage 2 to Stage 3
function switchToStage3() {
    const stage2Box = document.getElementById("term-display-box-stage2");
    const stage3Box = document.getElementById("term-display-box-stage3");

    if (stage2Box && stage3Box) {
        stage2Box.style.display = "none";
        stage3Box.style.display = "block";
        startStage3();
    }
}

// Stage 3 initial function
function startStage3() {
    stage3RemainingSentences = [...stage2Sentences];

    speakText("Welcome to Stage 3", () => {
        processStage3Round();
    });
}

// Render remaining lines, find target word from line 1, and speak full text
function processStage3Round() {
    const linesContainer = document.getElementById("stage3-lines-container");
    const inputEl = document.getElementById("stage3-word-input");
    const feedbackEl = document.getElementById("stage3-feedback");

    if (stage3RemainingSentences.length > 0) {
        if (linesContainer) {
            linesContainer.innerHTML = "";
            stage3RemainingSentences.forEach(sentence => {
                const span = document.createElement("span");
                span.innerText = sentence;
                span.style.display = "block";
                span.style.marginBottom = "6px";
                linesContainer.appendChild(span);
            });
        }

        const firstLine = stage3RemainingSentences[0];
        stage3TargetWord = getLongestWord(firstLine);

        if (inputEl) {
            inputEl.value = "";
            inputEl.placeholder = "";
            inputEl.disabled = true;
        }
        if (feedbackEl) feedbackEl.innerText = "";

        const fullTextToRead = stage3RemainingSentences.join(". ");
        speakText(fullTextToRead, () => {
            speakText(stage3TargetWord, () => {
                if (inputEl) {
                    inputEl.disabled = false;
                    inputEl.focus();
                    inputEl.placeholder = `Type: ${stage3TargetWord}`;
                }
            });
        });
    } else {
        //Calculate and display formatted grade
        let current_grade = Math.round((correctAnswers / totalAttempts) * 100);
        // Stage 3 Complete -> Switch to Stage 4
        if (linesContainer) linesContainer.innerText = `Grade: ${current_grade}%`;

        // Select appropriate feedback message depending on score brackets
        let performanceMessage = "Keep practicing!";

        if (current_grade === 100) {
            performanceMessage = "Perfect score! Outstanding work!";
        } else if (current_grade >= 90) {
            performanceMessage = "Excellent performance!";
        } else if (current_grade >= 80) {
            performanceMessage = "Great job!";
        } else if (current_grade >= 70) {
            performanceMessage = "Good job!";
        } else if (current_grade >= 60) {
            performanceMessage = "Nice try!";
        } else if (current_grade >= 50) {
            performanceMessage = "Fair effort!";
        } else {
            performanceMessage = "Keep practicing!";
        }

        const inputArea = document.getElementById("stage3-input-area");
        if (inputArea) inputArea.style.display = "none";
        if (feedbackEl) feedbackEl.innerText = `${performanceMessage}! Stage 3 completed.`;
        speakText(`${performanceMessage}! Stage 3 completed.`, () => {
            setTimeout(() => {
                switchToStage4();
            }, 1000);
        });
    }
}

//   Validate Stage 3 answer and handle attempt counters
function validateStage3() {
    totalAttempts++;

    const stage3Input = document.getElementById("stage3-word-input");
    const feedbackEl = document.getElementById("stage3-feedback");
    const userAnswer = stage3Input ? stage3Input.value.trim().toLowerCase() : "";

    if (userAnswer === stage3TargetWord.toLowerCase()) {
        correctAnswers++;
        if (feedbackEl) feedbackEl.innerText = "Correct!";
        stage3RemainingSentences.shift(); // Remove completed sentence
        processStage3Round();
    } else {
        if (feedbackEl) feedbackEl.innerText = "Incorrect, try again.";
    }
}

// Function to switch interface from Stage 3 to Stage 4
function switchToStage4() {
    const stage3Box = document.getElementById("term-display-box-stage3");
    const stage4Box = document.getElementById("term-display-box-stage4");

    if (stage3Box && stage4Box) {
        stage3Box.style.display = "none";
        stage4Box.style.display = "block";
        startStage4();
    }
}

// Stage 4 initial function
function startStage4() {
    stage4CurrentIndex = 0;
    stage4VisibleSentences = [];
    
    speakText("Welcome to Stage 4, Cumulative Building", () => {
        addNewLineAndProcess();
    });
}

//Validate Stage 4 answer and handle attempt counters
function validateStage4() {
    totalAttempts++;

    const stage4Input = document.getElementById("stage4-sentence-input");
    const feedbackEl = document.getElementById("stage4-feedback");
    const userAnswer = stage4Input ? stage4Input.value.trim().toLowerCase() : "";
    const targetSentence = stage2Sentences[stage4CurrentIndex] ? stage2Sentences[stage4CurrentIndex].trim().toLowerCase() : "";

    if (userAnswer === targetSentence) {
        correctAnswers++;
        if (feedbackEl) feedbackEl.innerText = "Correct!";
        stage4CurrentIndex++;
        addNewLineAndProcess();
    } else {
        if (feedbackEl) feedbackEl.innerText = "Incorrect, try again.";
    }
}

// Stage 4 initialization function
function stage4(){
    const checkBtnStage4 = document.getElementById("stage4-check-btn");
    const inputElStage4 = document.getElementById("stage4-sentence-input");

    if (checkBtnStage4) {
        checkBtnStage4.addEventListener("click", validateStage4);
    }

    if (inputElStage4) {
        inputElStage4.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                validateStage4();
            }
        });
    }
}

// Function to switch interface from Stage 4 to Stage 5
function switchToStage5() {
    //   Get containers for Stage 4 and Stage 5
    const stage4Box = document.getElementById("term-display-box-stage4");
    const stage5Box = document.getElementById("term-display-box-stage5");

    //   Hide Stage 4 and display Stage 5
    if (stage4Box) {
        stage4Box.style.display = "none";
    }

    if (stage5Box) {
        stage5Box.style.display = "block";
        //   Start Stage 5 logic
        startStage5();
    }
}

//   Main function to start Stage 5 and fill choice buttons
function startStage5() {
    //   Get target term name and update title element
    const termTitleElem = document.getElementById("stage5-term-title");
    if (termTitleElem) {
        termTitleElem.innerText = (typeof term_name !== "undefined") ? term_name : "Term Name";
    }

    //   Get correct sentence dynamically using description function
    const correctSentence = getRandomSentenceFromDesc();

    //   Get 3 random distractor sentences from global pool
    const distractors = getRandomDistractors(correctSentence);

    //   Combine correct sentence with 3 distractors
    const allChoices = [correctSentence, ...distractors];

    //   Shuffle choices array randomly
    currentStage5Choices = allChoices.sort(() => 0.5 - Math.random());

    //   Store index of correct answer after shuffle
    correctStage5Index = currentStage5Choices.indexOf(correctSentence);

    //   Populate choices into HTML elements (stage5-choice-0 to 3)
    currentStage5Choices.forEach((choiceText, index) => {
        const choiceElem = document.getElementById(`stage5-choice-${index}`);
        if (choiceElem) {
            choiceElem.innerText = choiceText;
        }
    });

    //   Clear feedback message area
    const feedbackElem = document.getElementById("stage5-feedback");
    if (feedbackElem) {
        feedbackElem.innerText = "";
    }
}

//   Check selected answer in Stage 5, update metrics, and handle transition
function checkStage5Answer(selectedIndex) {
    //   Always increment total attempts count
    totalAttempts++;

    const feedbackElem = document.getElementById("stage5-feedback");

    //   Validate selected index against global correctStage5Index
    if (selectedIndex === correctStage5Index) {
        //   Increment correct answers count for right choice
        correctAnswers++;

        if (feedbackElem) {
            feedbackElem.style.color = "#00ff37ab";
            feedbackElem.innerText = "correct answer";
        }

        //Short delay before moving to Stage 6
        setTimeout(() => {
            switchToStage6();
        }, 1200);

    } else {
        // Show feedback for wrong choice
        if (feedbackElem) {
            feedbackElem.style.color = "#00F0FF";
            feedbackElem.innerText = "try again";
        }
    }
}

// Function to switch interface from Stage 5 to Stage 6
function switchToStage6() {
    //   Get containers for Stage 5 and Stage 6
    const stage5Box = document.getElementById("term-display-box-stage5");
    const stage6Box = document.getElementById("term-display-box-stage6");

    //   Hide Stage 5 container
    if (stage5Box) {
        stage5Box.style.display = "none";
    }

    //   Show Stage 6 container and reset sentence index
    if (stage6Box) {
        stage6Box.style.display = "block";
        currentStage6SentenceIndex = 0;
        
        //   Start Stage 6 logic
        startStage6();
    }
}

// Load and display current sentence for Stage 6
function startStage6() {
    // Update term title in Stage 6 header
    const termTitleElem = document.getElementById("stage6-term-title");
    if (termTitleElem) {
        termTitleElem.innerText = (typeof term_name !== "undefined") ? term_name : "Term Title";
    }

    //  Check if sentences array exists and has valid items
    if (globalTermSentences && globalTermSentences.length > 0) {
        // Get original raw sentence by index
        const currentSentence = globalTermSentences[currentStage6SentenceIndex];

        // Speak full sentence using SpeechSynthesis
        speakText(currentSentence);

        // Find longest word and replace with blank line
        currentMissingWord = getLongestWord(currentSentence);
        const sentenceWithBlank = currentSentence.replace(currentMissingWord, "________");

        // Render formatted sentence in DOM
        const sentenceElem = document.getElementById("stage6-sentence-text");
        if (sentenceElem) {
            sentenceElem.innerText = sentenceWithBlank;
        }

        // Update progress indicator
        const progressElem = document.getElementById("stage6-progress-text");
        if (progressElem) {
            progressElem.innerText = `Sentence ${currentStage6SentenceIndex + 1} of ${globalTermSentences.length}`;
        }
    }

    // Reset input field and focus on it
    const inputElem = document.getElementById("stage6-user-input");
    if (inputElem) {
        inputElem.value = "";
        inputElem.focus();

        // Allow user to press Enter key to submit answer
        inputElem.onkeyup = function(event) {
            if (event.key === "Enter") {
                checkStage6Answer();
            }
        };
    }

    // Clear feedback message
    const feedbackElem = document.getElementById("stage6-feedback");
    if (feedbackElem) {
        feedbackElem.innerText = "";
    }
}

// Validate typed input, update metrics, and advance to next sentence or end test
function checkStage6Answer() {
    const inputElem = document.getElementById("stage6-user-input");
    const feedbackElem = document.getElementById("stage6-feedback");

    if (!inputElem) return;

    //   Clean user input and target word for comparison
    const userWord = inputElem.value.trim().toLowerCase();
    const targetWord = currentMissingWord.toLowerCase();

    // Increment total attempts metric
    totalAttempts++;

    //Check if typed word matches missing word
    if (userWord === targetWord) {
        //   Increment correct answers count
        correctAnswers++;

        if (feedbackElem) {
            feedbackElem.style.color = "#00ff37ab";
            feedbackElem.innerText = "Correct answer!";
        }

        //   Move to next sentence or complete assessment
        currentStage6SentenceIndex++;

        setTimeout(() => {
            if (currentStage6SentenceIndex < globalTermSentences.length) {
                startStage6();
            } else {
                //   Execute final score calculation and display performance card
                completeFinalAssessment();
            }
        }, 1200);

    } else {
        //   Show feedback for wrong input
        if (feedbackElem) {
            feedbackElem.style.color = "#dc3545";
            feedbackElem.innerText = `Incorrect! Try again. (Hint: Starts with '${currentMissingWord.charAt(0)}')`;
        }
    }
}

//   Start timer and change color if time exceeds target
function startTimer() {
    let totalSeconds = 0; 
    const timerDisplay = document.getElementById("test-timer");

    if (!timerDisplay) return;

    timerInterval = setInterval(() => {
        totalSeconds++;
        test_duration = totalSeconds;

        //   Change timer color to red when late
        if (totalSeconds > you_are_late) {
            timerDisplay.style.color = "#4a5568"; 
            timerDisplay.style.fontWeight = "bold"; 
        } else {
            //   Keep normal text color before limit
            timerDisplay.style.color = ""; 
        }

        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        const formattedHours = String(hours).padStart(2, '0');
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');

        timerDisplay.innerText = `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
    }, 1000);
}

//Stop timer and set final values on card export
function stopTimerAndGetTime() {
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    const currentTimerDisplay = document.getElementById("test-timer");
    return currentTimerDisplay ? currentTimerDisplay.innerText : "00:00:00";
}

// Function to handle global text-to-speech button for Stage 1
function initSpeechSynthesis07() {
    const speakBtn = document.getElementById('speak-btn-07');
    const overviewText = document.getElementById('card-term-desc');

    if (speakBtn && overviewText && 'speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance();
        utterance.lang = 'en-US';

        speakBtn.addEventListener('click', (e) => {
            e.preventDefault();

            if (window.speechSynthesis.speaking) {
                window.speechSynthesis.cancel();
                speakBtn.innerText = ' Stage 1: 🔊 Listen ';
            } else {
                utterance.text = overviewText.innerText;
                utterance.rate = 0.7;

                utterance.onend = () => { 
                    speakBtn.innerText = ' Stage 1: 🔊 Listen '; 
                    switchToStage2();
                };

                utterance.onerror = () => { 
                    speakBtn.innerText = ' Stage 1: 🔊 Listen '; 
                };

                window.speechSynthesis.speak(utterance);
                speakBtn.innerText = ' Stage 1: ⏹️ Stop ';
            }
        });
    }
}

//Load active term data and populate UI elements
function load_data() {
    const currentDesc = sessionStorage.getItem("activeTermDesc");

    // Handle description text if available
    if (currentDesc) {
        //   Save raw description globally
        globalTermDesc = currentDesc;

        const descContainer = document.getElementById("card-term-desc");
        if (descContainer) {
            descContainer.innerHTML = currentDesc;

            get_statistics(currentDesc);

            const spans = descContainer.querySelectorAll("span");
            
            //   Extract text from each span into global sentences array
            globalTermSentences = Array.from(spans).map(span => span.innerText.trim());

            spans.forEach(span => {
                span.style.display = "block";
                span.style.marginBottom = "6px";
            });
        }
    }

    // Execute cleaning logic and populate card title
    get_term();
}

//   Function to analyze text complexity using ARI
function analyzeTextComplexity(plainText, wordCount, letterCount, sentenceCount) {
    //   Handle empty input
    if (!plainText || wordCount === 0) {
        return {
            score: 0,
            level: "General",
            tip: "Easy to read, great for a quick review."
        };
    }

    //   Calculate ARI (Automated Readability Index) score
    const safeSentences = sentenceCount || 1;
    const ariScore = (4.71 * (letterCount / wordCount)) + (0.5 * (wordCount / safeSentences)) - 21.43;
    const roundedScore = Math.max(0, parseFloat(ariScore.toFixed(2)));

    //   Map score to 4-level classification and study tip
    let level = "General";
    let tip = "Easy to read, great for a quick review.";

    if (roundedScore > 14.0) {
        level = "Very Advanced";
        tip = "Complex academic text, read it slowly and carefully.";
    } else if (roundedScore >= 10.0) {
        level = "Advanced";
        tip = "Advanced technical content, focus on the key terms.";
    } else if (roundedScore >= 6.0) {
        level = "Intermediate";
        tip = "Clear explanation, take your time to understand the details.";
    }

    //   Return analysis result object
    return {
        score: roundedScore,
        level: level,
        tip: tip
    };
}

//Main statistics calculation and display function
function get_statistics(text) {
    const statistics = document.getElementById("statistics");
    const advisoryNote = document.getElementById("advisory-note"); //   Optional element for tip display

    //   Extract pure text from HTML content
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = text || "";
    const plainText = (tempDiv.textContent || tempDiv.innerText || "").trim();

    //get length of text, letters and special charaters
    plain_text_length = plainText.length;
    you_are_late = plain_text_length * baseSecondsPerChar;

    //   Calculate basic metrics
    const wordCount = plainText ? plainText.split(/\s+/).length : 0;
    const letterCount = plainText.replace(/\s+/g, "").length;
    const readTime = (wordCount / 150).toFixed(2);

    //   Calculate sentences count using punctuation split
    const sentenceCount = plainText ? plainText.split(/[.!?\u061F\u06D4]+/).filter(Boolean).length : 0;

    //   Call complexity analysis function
    const complexity = analyzeTextComplexity(plainText, wordCount, letterCount, sentenceCount);

    //   Assign global variables if needed
    word_count = wordCount;
    letters_count = letterCount;
    sentence_count = sentenceCount;
    read_time = readTime;
    complexity_score = complexity.score;
    complexity_level = complexity.level;
    complexity_tip = complexity.tip;
    // Render statistics as individual span elements for flexible layout
    if (statistics) {
        statistics.innerHTML = `
            <span class="stat-item">Complexity: <strong>${complexity.level}</strong></span>
            <span class="stat-item">Words: <strong>${wordCount}</strong></span>
            <span class="stat-item">Letters: <strong>${letterCount}</strong></span>
            <span class="stat-item">Sentences: <strong>${sentenceCount}</strong></span>
            <span class="stat-item">Read Time: <strong>${readTime} min</strong></span>
        `;
    }

    //   Display English study advisory tip if container exists
    if (advisoryNote) {
        advisoryNote.textContent = complexity.tip;
    }
}

function analyzeTextComplexity(htmlContent) {
    //   Extract pure text from HTML string
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = htmlContent || "";
    const plainText = (tempDiv.textContent || tempDiv.innerText || "").trim();

    //   Handle empty input edge case
    if (!plainText) {
        return {
            score: 0,
            level: "General",
            tip: "Easy to read, great for a quick review."
        };
    }

    //   Calculate words, letters, and sentences count
    const wordCount = plainText.split(/\s+/).length;
    const letterCount = plainText.replace(/\s+/g, "").length;
    const sentenceCount = plainText.split(/[.!?\u061F\u06D4]+/).filter(Boolean).length || 1;

    //   Calculate ARI (Automated Readability Index) score
    const ariScore = (4.71 * (letterCount / wordCount)) + (0.5 * (wordCount / sentenceCount)) - 21.43;
    const roundedScore = Math.max(0, parseFloat(ariScore.toFixed(2)));

    //   Map score to 4-level classification and study tip
    let level = "General";
    let tip = "Easy to read, great for a quick review.";

    if (roundedScore > 14.0) {
        level = "Very Advanced";
        tip = "Complex academic text, read it slowly and carefully.";
    } else if (roundedScore >= 10.0) {
        level = "Advanced";
        tip = "Advanced technical content, focus on the key terms.";
    } else if (roundedScore >= 6.0) {
        level = "Intermediate";
        tip = "Clear explanation, take your time to understand the details.";
    }

    //   Return analysis result object
    return {
        score: roundedScore,
        level: level,
        tip: tip
    };
}

// Get and clean term title from HTML tags and parentheses
function get_term() {
    // Get raw term title from session storage
    const rawTerm = sessionStorage.getItem("activeTermTitle") || "";
    const term_title = document.getElementById("card-term-title");
    term_title.innerHTML = rawTerm;
    
    // Parse HTML structure first
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = rawTerm;
    
    // Remove all child nodes like span or small
    const elementsToRemove = tempDiv.querySelectorAll("span, small, em");
    elementsToRemove.forEach(el => el.remove());
    
    // Get text content and clean parentheses content using Regex
    let cleanText = tempDiv.textContent || tempDiv.innerText || "";
    
    // Remove everything inside brackets () and clean spaces
    term_name = cleanText.replace(/\([^)]*\)/g, "").trim() || "++";
}

//Draw card on canvas matching HTML structure exactly
function downloadAchievementCard() {
    console.log("DOWNLOAD BUTTON CLICKED");

    // Get dynamic data from HTML elements
    const nameElem = document.getElementById("card-user-name");
    const scoreElem = document.getElementById("card-total-score");
    const timeElem = document.getElementById("card-total-time");
    const termElem = document.querySelector("#stage-final-container span:nth-of-type(2)") || { innerText: "2G" };

    const userName = nameElem ? nameElem.innerText : "User Name";
    //const userScore = scoreElem ? scoreElem.innerText : "0%";
    const userTime = timeElem ? timeElem.innerText : "00:00:00";
    const termName = termElem.innerText || "2G";

    // Scale factor for high resolution canvas (360px -> 720px)
    const scale = 2;
    const width = 360 * scale;
    const height = 360 * scale;

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    //   Clip base circle
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, (width / 2) - 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    //   Load Base64 background image
    const bgImg = new Image();
    bgImg.src = window.CARD_BACKGROUND_BASE64 || CARD_BACKGROUND_BASE64;

    bgImg.onload = () => {
        // 1. Draw background image
        ctx.drawImage(bgImg, 0, 0, width, height);

        // 2. Outer dashed border (border: 1px dashed #ffd700)
        ctx.strokeStyle = "#ffd700";
        ctx.lineWidth = 1 * scale;
        ctx.setLineDash([4 * scale, 4 * scale]);
        ctx.beginPath();
        ctx.arc(180 * scale, 180 * scale, 179 * scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 3. Inner SVG Rings
        ctx.strokeStyle = "rgba(255, 215, 0, 0.4)";
        ctx.lineWidth = 0.8 * scale;
        ctx.beginPath();
        ctx.arc(180 * scale, 180 * scale, 161 * scale, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 215, 0, 0.6)";
        ctx.setLineDash([3 * scale, 3 * scale]);
        ctx.beginPath();
        ctx.arc(180 * scale, 180 * scale, 155 * scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // 4. SVG Ring Text
        const ringText = "¥ aiFlash CREATED BY YASIR FAUR 2026 € INVEST TIME. BUILD SKILLS. CREATE VALUE ¥ VALUE ≈ ( TIME ) × ( LEARNING^2) × ( PRACTICE^3 )";
        drawSvgStyleCurvedText(ctx, ringText, 180 * scale, 180 * scale, 168 * scale);

        // Get current date and time dynamically
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const currentDateTime = `${dateStr} | ${hours}:${minutes}`;

        // 5. Subtitle Badge: aiFlash
        ctx.save();
        ctx.font = `bold ${24 * scale}px sans-serif`;
        ctx.letterSpacing = `${4 * scale}px`;
        ctx.textAlign = "center";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2 * scale;
        ctx.lineJoin = "round";
        ctx.strokeText("aiFlash", 180 * scale, 82 * scale);
        ctx.fillStyle = "#ffe600";
        ctx.fillText("aiFlash", 180 * scale, 82 * scale);

        // 6. Date & Time
        ctx.font = `${16 * scale}px sans-serif`;
        ctx.letterSpacing = `${1.5 * scale}px`;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2 * scale;
        ctx.strokeText(currentDateTime, 180 * scale, 108 * scale);
        ctx.fillStyle = "rgba(255, 215, 0, 0.85)";
        ctx.fillText(currentDateTime, 180 * scale, 108 * scale);

        // 7. User Name
        ctx.font = `bold ${24 * scale}px sans-serif`;
        ctx.letterSpacing = `${3 * scale}px`;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2 * scale;
        ctx.strokeText(userName, 180 * scale, 142 * scale);
        ctx.fillStyle = "#fff4b8";
        ctx.fillText(userName, 180 * scale, 142 * scale);

        // 8. Card Title: has successfully completed
        ctx.font = `800 ${16 * scale}px sans-serif`;
        ctx.letterSpacing = `${2 * scale}px`;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2 * scale;
        ctx.strokeText("has successfully completed", 180 * scale, 172 * scale);
        ctx.fillStyle = "#ffd700";
        ctx.fillText("has successfully completed", 180 * scale, 172 * scale);

        // 9. Term Name
        ctx.font = `bold ${24 * scale}px sans-serif`;
        ctx.letterSpacing = `${4 * scale}px`;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2 * scale;
        //Draw stroke and fill using clean term_name variable
        ctx.strokeText(term_name, 180 * scale, 204 * scale);
        ctx.fillStyle = "#ffe600";
        ctx.fillText(term_name, 180 * scale, 204 * scale);

        // 10. Label: Achievement Card
        ctx.font = `800 ${16 * scale}px sans-serif`;
        ctx.letterSpacing = `${2 * scale}px`;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2 * scale;
        ctx.strokeText("Achievement Card", 180 * scale, 230 * scale);
        ctx.fillStyle = "#ffd700";
        ctx.fillText("Achievement Card", 180 * scale, 230 * scale);
        ctx.restore();

        // 11. Metrics Box
        const boxW = 200 * scale;
        const boxH = 46 * scale;
        const boxX = (width - boxW) / 2;
        const boxY = 246 * scale;
        const radius = 10 * scale;

        ctx.fillStyle = "rgba(20, 37, 76, 0.8)";
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, radius);
        ctx.fill();

        // Dashed border for box
        ctx.strokeStyle = "#ffd700";
        ctx.lineWidth = 1 * scale;
        ctx.setLineDash([3 * scale, 3 * scale]);

        ctx.beginPath();
        ctx.moveTo(boxX, boxY + radius);
        ctx.arcTo(boxX, boxY, boxX + radius, boxY, radius);
        ctx.lineTo(boxX + boxW - radius, boxY);
        ctx.arcTo(boxX + boxW, boxY, boxX + boxW, boxY + radius, radius);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(boxX, boxY + boxH - radius);
        ctx.arcTo(boxX, boxY + boxH, boxX + radius, boxY + boxH, radius);
        ctx.lineTo(boxX + boxW - radius, boxY + boxH);
        ctx.arcTo(boxX + boxW, boxY + boxH, boxX + boxW, boxY + boxH - radius, radius);
        ctx.stroke();

        ctx.setLineDash([]);

        // Divider
        ctx.strokeStyle = "rgba(255, 215, 0, 0.4)";
        ctx.beginPath();
        ctx.moveTo(180 * scale, boxY + (6 * scale));
        ctx.lineTo(180 * scale, boxY + boxH - (6 * scale));
        ctx.stroke();

        // Accuracy Data
        ctx.save();
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(255, 215, 0, 0.85)";
        ctx.font = `${9 * scale}px sans-serif`;
        ctx.fillText("GRADE", 135 * scale, boxY + (16 * scale));
        ctx.fillStyle = "#ffd700";
        ctx.font = `bold ${17 * scale}px sans-serif`;

        
        final_result = result.finalGrade;
        ctx.fillText(`${final_result}%`, 135 * scale, boxY + (36 * scale));

        // Invested Time Data
        ctx.fillStyle = "rgba(255, 215, 0, 0.85)";
        ctx.font = `${9 * scale}px sans-serif`;
        ctx.fillText("INVESTED TIME", 225 * scale, boxY + (16 * scale));
        ctx.fillStyle = "#ffd700";
        ctx.font = `bold ${17 * scale}px sans-serif`;
        ctx.fillText(userTime, 225 * scale, boxY + (36 * scale));

        // 12. Get ID element directly using getElementById
        const idText = card_id;

        ctx.font = `${12 * scale}px sans-serif`;
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2 * scale;
        ctx.strokeText(idText, 180 * scale, 314 * scale);
        ctx.fillStyle = "rgba(255, 215, 0, 0.8)";
        ctx.fillText(idText, 180 * scale, 314 * scale);
        ctx.restore(); 

        //Save final image
        const link = document.createElement("a");
        link.download = term_name + " " + userName + " " + idText + ".png";
        link.href = canvas.toDataURL("image/png");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        sendCardToEmail(
            currentDateTime,
            userName,
            userEmail,
            term_name,
            score,
            userTime,
            idText, 
            word_count,
            letters_count,
            sentence_count,
            read_time,
            complexity_score,
            complexity_level,
            complexity_tip, 
            result.timeScore, 
            result.finalGrade, 
            result.expectedTimeSeconds,
            notes);


                  
    };

    bgImg.onerror = () => {
        alert("Base64 string inside CARD_BACKGROUND_BASE64 is missing or invalid!");
    };
}



// Helper to render SVG ring text accurately on canvas with black shadow
function drawSvgStyleCurvedText(ctx, text, centerX, centerY, radius) {
    ctx.save();
    
    //   Set font and alignment
    ctx.font = "bold 16.4px sans-serif";
    ctx.fillStyle = "rgba(255, 215, 0, 0.95)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    //   Add black shadow for text depth
    ctx.shadowColor = "#000000";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    //   Add black outline for crisp readability
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 1.2;

    const totalAngle = Math.PI * 2;
    const step = totalAngle / text.length;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const angle = (i * step) - (Math.PI / 2);

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle);
        ctx.translate(0, -radius);

        //   Draw outline first then fill golden char
        ctx.strokeText(char, 0, 0);
        ctx.fillText(char, 0, 0);

        ctx.restore();
    }
    ctx.restore();
}


// Calculate final score percentage and update performance card
function calculateFinalScore() {
    if (totalAttempts > 0) {
        finalScorePercentage = Math.round((correctAnswers / totalAttempts) * 100);
        score = finalScorePercentage;
    } else {
        finalScorePercentage = 0;
    }

    result = calculateFinalGrade(finalScorePercentage,test_duration, plain_text_length, complexity_level);

    //   Get score safely and convert to integer
    //let rawScore = (typeof score !== "undefined" && score !== null) ? parseInt(score, 10) : 0;
    
    //   Format score to always have 3 digits (e.g. 99 -> 099, 100 -> 100)
    let formattedScore = result.finalGrade.toString().padStart(3, '0');
    let date_time = new Date();
    
    // Get Year, Month, and Day (YYYYMMDD)
    let dateStr = date_time.getFullYear().toString() + 
                (date_time.getMonth() + 1).toString().padStart(2, '0') + 
                date_time.getDate().toString().padStart(2, '0');

    //   Get Time with Milliseconds (HHMMSSmmm)
    let timeStr = date_time.toTimeString().substring(0, 8).replace(/:/g, '') + 
                date_time.getMilliseconds().toString().padStart(3, '0');

    //   Generate unique ID string with 3-digit score
    let generatedId = `ID:${dateStr}${timeStr}${formattedScore}`;

    //   Set ID text directly to DOM element
    const idElem = document.getElementById("card-id-text");
    if (idElem) {
        idElem.innerText = generatedId;
        card_id = generatedId;
    }

    const scoreElement = document.getElementById("card-total-score");
    if (scoreElement) {
        scoreElement.innerText = `${result.finalGrade}%`;
    }
}

//   Send complete achievement card details to admin email using EmailJS
async function sendCardToEmail(
    currentDateTime, 
    userName, 
    userEmail, 
    term_name, 
    userScore, 
    userTime, 
    idText,  
    word_count,
    letters_count, 
    sentence_count, 
    read_time,
    complexity_score,
    complexity_level, 
    complexity_tip, 
    time_score, 
    final_grade,
    expected_time_seconds,
    notes) {

    //   Map all parameters to EmailJS template keys
    const templateParams = {
        id_text: idText,
        user_name: userName,
        user_email: userEmail,
        term_name: term_name,
        user_score: userScore,
        user_time: userTime,
        current_date_time: currentDateTime,
        word_count: word_count,
        letters_count: letters_count,
        sentence_count: sentence_count,
        read_time: read_time,
        complexity_score: complexity_score,
        complexity_level: complexity_level,
        complexity_tip: complexity_tip,
        time_score: time_score,
        final_grade: final_grade,
        expected_time_seconds: expected_time_seconds,
        notes: notes || 'None'
    };

    try {
        //   Send email via EmailJS (Replace SERVICE_ID and TEMPLATE_ID with your own)
        const response = await emailjs.send('service_54og1jv', 'template_d8g6s6r', templateParams);
        
        //   Check response status
        if (response.status === 200) {
            console.log("Card data email sent successfully!");
        } else {
            console.error("Failed to send email, status:", response.status);
        }
    } catch (error) {
        console.error("Network error sending email:", error);
    }
}

//   Calculate final grade based on personal baseline (1.875 sec/char)
function calculateFinalGrade(grade, actualTimeSeconds, plainTextLength, complexityLevel) {
    
  

    //   Adjust allowed time based on complexity ARI level
    let complexityFactor = 1.0;
    if (complexityLevel === "Very Advanced") {
        complexityFactor = 1.25; //   Add 25% time for complex texts
    } else if (complexityLevel === "Advanced") {
        complexityFactor = 1.15; //   Add 15% time for advanced texts
    } else if (complexityLevel === "Intermediate") {
        complexityFactor = 1.05; //   Add 5% time for intermediate texts
    }

    //   Calculate expected time in seconds for current text
    const expectedTimeSeconds = plainTextLength * baseSecondsPerChar * complexityFactor;

    //   Calculate time score and cap strictly at 100%
    const rawTimeScore = (expectedTimeSeconds / actualTimeSeconds) * 100;
    const timeScore = Math.min(100, Math.round(rawTimeScore));    

    // calculate dual-metric final grade average with two decimal places
    const finalGrade = Math.min(100, Math.round(((grade + timeScore) / 2) * 100) / 100);

    return {
        timeScore: timeScore,
        finalGrade: finalGrade, // test score WTHE time score
        expectedTimeSeconds: Math.round(expectedTimeSeconds)
    };
}

//   Function to render Facebook post with full description
function face_post() {
    //   Get raw data from session storage
    const rawDescription = sessionStorage.getItem("activeTermDesc");
    const rawTitle = sessionStorage.getItem("activeTermTitle");

    //   Process text using comment-aware cleaner
    const cleanDescription = cleanHtmlTags(rawDescription);
    const cleanTitle = cleanHtmlTags(rawTitle);

    //   Get DOM elements
    const fbPostBox = document.getElementById("fb_post");
    const fbPostText = document.getElementById("fb_post_text");

    if (fbPostText) {
        //   Select a random header from the array
        const randomHeader = post_header[Math.floor(Math.random() * post_header.length)];
        const reandom_footer = post_footer[Math.floor(Math.random() * post_footer.length)];
        const reandom_hashtags = post_hashtags[Math.floor(Math.random() * post_hashtags.length)];
        const reandom_call_to_action = post_call_to_action[Math.floor(Math.random() * post_call_to_action.length)];

        let name = getUserHashtag(userName);
        //   Build cohesive post content (Title -> Intro -> Description -> Hashtags)
        const postContent = `🌐 ${cleanTitle || 'Networking Term'}\n\n` +
                            `${randomHeader}\n\n` +
                            `${cleanDescription || ''}\n\n` +
                            `${reandom_footer}\n\n` +
                            `${reandom_call_to_action}\n\n` +
                            `${name} ${reandom_hashtags}`.trim();

        //   Inject formatted text into DOM
        fbPostText.innerText = postContent;
    }

    if (fbPostBox) {
        //   Show Facebook post box
        fbPostBox.style.display = "block";
    }
}

//   Convert English user name into a valid clean hashtag
function getUserHashtag(userName) {
    if (!userName) return "";
    
    //   Keep only alphanumeric characters and remove spaces
    const cleanName = userName.replace(/[^a-zA-Z0-9]/g, "");
    
    return cleanName ? `#${cleanName}` : "";
}

//   Function to regenerate post text with new random headers and footers
function regenerate_post() {
    //   Re-run post text builder
    face_post();

    //   Add quick button rotation feedback
    const btn = document.getElementById("re-generate-post");
    if (btn) {
        btn.style.transform = "rotate(180deg)";
        btn.style.transition = "transform 0.3s ease";
        
        setTimeout(() => {
            btn.style.transform = "rotate(0deg)";
        }, 300);
    }
}

//   Function to copy Facebook post text to clipboard
function copyFbPostText() {
    //   Get post text container and copy button elements
    const postTextElement = document.getElementById("fb_post_text");
    const copyBtn = document.getElementById("copy-fb-btn");

    if (!postTextElement) return;

    //   Get text content from element
    const textToCopy = postTextElement.innerText;

    //   Use modern Clipboard API if supported
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy)
            .then(() => showCopyFeedback(copyBtn))
            .catch(() => fallbackCopyText(textToCopy, copyBtn));
    } else {
        //   Use fallback for older browsers or non-HTTPS
        fallbackCopyText(textToCopy, copyBtn);
    }
}

//   Helper function to show UI feedback after copy
function showCopyFeedback(button) {
    if (!button) return;
    
    //   Change button text temporarily
    const originalText = button.innerHTML;
    button.innerHTML = "Copied! ✅";
    button.disabled = true;

    //   Restore button text after 2 seconds
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 2000);
}


//   Global navigation flag
window.isInternalNav = false;

//   Safely navigate home without triggering focus reload
function navigateHome(event) {
    if (event) event.preventDefault();
    
    //   Disable reload trigger
    window.isInternalNav = true;
    
    //   Determine correct home path
    const targetPath = window.location.pathname.includes('/terms/') ? '../index.html' : 'index.html';
    
    //   Redirect immediately
    window.location.href = targetPath;
}

//   Updated focus enforcement function
function enforcePageFocus() {
    window.addEventListener("blur", () => {
        if (!window.isInternalNav) {
            window.location.reload();
        }
    });

    document.addEventListener("visibilitychange", () => {
        if (document.hidden && !window.isInternalNav) {
            window.location.reload();
        }
    });
}

//   Helper function to extract text including HTML comments content
function cleanHtmlTags(htmlString) {
    if (!htmlString) return "";
    
    //   Remove comment markers to keep inner text
    let uncommented = htmlString.replace(/<!--/g, "").replace(/-->/g, "");

    //   Create temporary element to extract text
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = uncommented;
    
    //   Return cleaned text content
    return tempDiv.textContent || tempDiv.innerText || "";
}

//Main DOM event setup for test start and user setup
document.addEventListener("DOMContentLoaded", () => {

    //Set current date and time in HTML preview on load
    const timeElem = document.getElementById("card-date-time");
    if (timeElem) {
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const timeStr = now.toTimeString().substring(0, 5);
        timeElem.innerText = `${dateStr} | ${timeStr}`;
    }

    const startBtn = document.getElementById("start-test-btn");
    const nameInput = document.getElementById("user-fullname");
    const emailInput = document.getElementById("user-email");
    const setupCard = document.getElementById("user-setup-card");
    const mainArea = document.getElementById("main-test-area");

    if (startBtn) {
        startBtn.addEventListener("click", () => {
            //Format name to Title Case (e.g. "Yasir Faur")
            const rawName = nameInput ? nameInput.value.trim() : "";
            //Keep only Latin letters and spaces (removes numbers, Arabic, and special characters)
            const cleanName = rawName.replace(/[^a-zA-Z\s]/g, "");
            //Format clean name to official Title Case
            const nameVal = cleanName
                .toLowerCase()
                .split(/\s+/)
                .filter(word => word.length > 0)
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

            const emailVal = emailInput ? emailInput.value.trim() : "";

            if (!nameVal || !emailVal) {
                alert("Please fill in both your name and email address.");
                return;
            }

            //   Validate email pattern format
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailVal)) {
                alert("Please enter a valid email address.");
                if (emailInput) {
                    emailInput.focus();
                }
                return;
            }

            userName = nameVal;
            userEmail = emailVal;

            const certNameElement = document.getElementById("card-user-name");
            if (certNameElement) {
                certNameElement.innerText = userName;
            }

            if (setupCard) {
                setupCard.style.display = "none";
            }

            if (mainArea) {
                mainArea.style.display = "block";
            }

            load_data();
            face_post();
            initSpeechSynthesis07();
            startTimer();
            stage2();
            stage3();
            stage4();
        });
    }

    //enforcePageFocus();
});