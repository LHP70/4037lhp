const WRONG_KEY = "petWrongQuestions";

function getWrongQuestions() {
    try {
        return JSON.parse(localStorage.getItem(WRONG_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveWrongQuestion(question) {
    const list = getWrongQuestions();

    const exists = list.some(item => item.title === question.title);
    if (exists) return;

    list.push({
        title: question.title,
        userAnswer: question.userAnswer,
        correctAnswer: question.correctAnswer,
        time: new Date().toLocaleString("zh-CN")
    });

    localStorage.setItem(WRONG_KEY, JSON.stringify(list));
}

function clearWrongQuestions() {
    localStorage.removeItem(WRONG_KEY);
}

function checkChoiceQuiz() {
    const questions = document.querySelectorAll(".question");
    let score = 0;
    let answered = 0;

    questions.forEach(function (question) {
        const correctAnswer = question.dataset.answer;
        const selected = question.querySelector("input:checked");
        const options = question.querySelectorAll(".option");

        options.forEach(function (option) {
            option.classList.remove("correct", "wrong");
        });

        if (!selected) return;

        answered++;

        if (selected.value === correctAnswer) {
            score++;
            selected.closest(".option").classList.add("correct");
        } else {
            selected.closest(".option").classList.add("wrong");

            options.forEach(function (option) {
                if (option.querySelector("input").value === correctAnswer) {
                    option.classList.add("correct");
                }
            });

            saveWrongQuestion({
                title: question.querySelector("h2").textContent,
                userAnswer: selected.value,
                correctAnswer: correctAnswer
            });
        }
    });

    const result = document.getElementById("result");
    const scoreText = document.getElementById("scoreText");
    const commentText = document.getElementById("commentText");

    if (!result) return;

    result.style.display = "block";

    if (answered < questions.length) {
        scoreText.textContent = "还有题目没有完成";
        commentText.textContent = "请把所有题目都选择后再提交。";
        return;
    }

    scoreText.textContent = score + " / " + questions.length;

    if (score === questions.length) {
        commentText.textContent = "太棒了！你是动物小专家！";
    } else if (score >= 3) {
        commentText.textContent = "不错哦，再看看错题就更厉害了！";
    } else {
        commentText.textContent = "继续学习，相信你下次会更好！";
    }

    result.scrollIntoView({ behavior: "smooth" });
}

function resetQuiz() {
    const form = document.getElementById("quizForm");
    if (form) form.reset();

    document.querySelectorAll(".option").forEach(function (option) {
        option.classList.remove("correct", "wrong");
    });

    const result = document.getElementById("result");
    if (result) result.style.display = "none";
}

function checkGuess() {
    const input = document.getElementById("guessInput");
    const feedback = document.getElementById("guessFeedback");
    const answer = input.dataset.answer;
    const userAnswer = input.value.trim();

    if (!userAnswer) {
        feedback.className = "answer-feedback no";
        feedback.textContent = "请先输入答案！";
        return;
    }

    if (userAnswer === answer) {
        feedback.className = "answer-feedback ok";
        feedback.textContent = "回答正确！🎉";
    } else {
        feedback.className = "answer-feedback no";
        feedback.textContent = "回答错误，正确答案是：" + answer;

        saveWrongQuestion({
            title: document.getElementById("guessQuestion").textContent,
            userAnswer: userAnswer,
            correctAnswer: answer
        });
    }
}

function nextGuess() {
    const questions = [
        {
            text: "它有长长的耳朵，喜欢吃干草，胆子比较小。它是什么动物？",
            answer: "兔子"
        },
        {
            text: "它会摇尾巴，喜欢和主人一起散步。它是什么动物？",
            answer: "小狗"
        },
        {
            text: "它喜欢晒太阳，会用猫抓板磨爪子。它是什么动物？",
            answer: "小猫"
        },
        {
            text: "它体型很小，喜欢把食物藏在脸颊里，通常在晚上活动。它是什么动物？",
            answer: "仓鼠"
        }
    ];

    const random = questions[Math.floor(Math.random() * questions.length)];
    const questionText = document.getElementById("guessQuestion");
    const input = document.getElementById("guessInput");
    const feedback = document.getElementById("guessFeedback");

    questionText.textContent = random.text;
    input.dataset.answer = random.answer;
    input.value = "";
    feedback.textContent = "";
    feedback.className = "answer-feedback";
    input.focus();
}

function initClassify() {
    const animals = [
        { name: "小狗", category: "哺乳动物" },
        { name: "小猫", category: "哺乳动物" },
        { name: "兔子", category: "哺乳动物" },
        { name: "仓鼠", category: "哺乳动物" },
        { name: "小鸟", category: "鸟类" },
        { name: "乌龟", category: "爬行动物" },
        { name: "
