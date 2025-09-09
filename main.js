// Quiz questions data
const quizQuestions = [
	{
		question: "Qual é a principal função de um Sistema Operacional?",
		options: [
			"Criar documentos de texto",
			"Gerenciar recursos do computador",
			"Navegar na internet",
			"Editar imagens",
		],
		correct: 1,
	},
	{
		question: "O Linux foi criado por:",
		options: ["Bill Gates", "Steve Jobs", "Linus Torvalds", "Mark Zuckerberg"],
		correct: 2,
	},
	{
		question: "Qual sistema de arquivos é padrão no Windows?",
		options: ["FAT32", "NTFS", "ext4", "HFS+"],
		correct: 1,
	},
	{
		question: "O comando 'ls' no Linux serve para:",
		options: [
			"Criar arquivos",
			"Listar arquivos e pastas",
			"Remover arquivos",
			"Editar arquivos",
		],
		correct: 1,
	},
	{
		question: "Software livre significa:",
		options: [
			"Software gratuito apenas",
			"Software com código aberto e liberdades de uso",
			"Software pirata",
			"Software sem licença",
		],
		correct: 1,
	},
	{
		question: "Qual atalho abre o Explorador de Arquivos no Windows?",
		options: ["Win + R", "Win + E", "Ctrl + E", "Alt + E"],
		correct: 1,
	},
	{
		question: "Um sistema multitarefa permite:",
		options: [
			"Apenas um programa rodando",
			"Vários programas rodando simultaneamente",
			"Apenas jogos",
			"Apenas navegação web",
		],
		correct: 1,
	},
	{
		question: "O que são drivers?",
		options: [
			"Programas de jogos",
			"Software que permite comunicação entre SO e hardware",
			"Arquivos de música",
			"Documentos de texto",
		],
		correct: 1,
	},
];

let currentQuiz = [];
let userAnswers = [];
let quizCompleted = false;

// Tab switching functionality
function _showSection(sectionName) {
	// Hide all sections
	const sections = document.querySelectorAll(".section");
	sections.forEach((section) => section.classList.add("hidden"));

	// Show selected section
	document.getElementById(sectionName).classList.remove("hidden");

	// Update tab buttons
	const tabButtons = document.querySelectorAll(".tab-btn");
	tabButtons.forEach((btn) => {
		btn.classList.remove(
			"bg-gradient-to-r",
			"from-indigo-400",
			"to-purple-400",
			"from-emerald-400",
			"to-teal-400",
			"text-white",
			"shadow-md",
		);
		btn.classList.add("bg-white/50", "text-slate-600", "hover:bg-white/80");
	});

	// Highlight active tab
	const activeBtn = event.target;
	activeBtn.classList.remove(
		"bg-white/50",
		"text-slate-600",
		"hover:bg-white/80",
	);
	activeBtn.classList.add("text-white", "shadow-md");

	if (sectionName === "quiz") {
		activeBtn.classList.add(
			"bg-gradient-to-r",
			"from-emerald-400",
			"to-teal-400",
		);
	} else {
		activeBtn.classList.add(
			"bg-gradient-to-r",
			"from-indigo-400",
			"to-purple-400",
		);
	}

	// Load quiz if quiz section is selected
	if (sectionName === "quiz" && !quizCompleted) {
		loadQuiz();
	}
}

// Quiz functionality
function loadQuiz() {
	currentQuiz = [...quizQuestions];
	userAnswers = new Array(currentQuiz.length).fill(-1);

	const questionsContainer = document.getElementById("quiz-questions");
	questionsContainer.innerHTML = "";

	currentQuiz.forEach((q, index) => {
		const questionDiv = document.createElement("div");
		questionDiv.className =
			"bg-pastel-gray rounded-2xl p-6 border border-gray-200/50";
		questionDiv.innerHTML = `
            <h5 class="font-medium text-slate-800 mb-4 text-lg">${index + 1}. ${q.question}</h5>
            <div class="space-y-3">
                ${q.options
									.map(
										(option, optIndex) => `
                    <div class="quiz-option cursor-pointer p-4 border-2 border-gray-200 rounded-xl transition-all duration-200 hover:border-indigo-300" 
                         onclick="_selectAnswer(${index}, ${optIndex})">
                        <span class="text-slate-700">${option}</span>
                    </div>
                `,
									)
									.join("")}
            </div>
        `;
		questionsContainer.appendChild(questionDiv);
	});

	// Add submit button
	const submitDiv = document.createElement("div");
	submitDiv.className = "text-center mt-8";
	submitDiv.innerHTML = `
        <button onclick="_submitQuiz()" class="bg-gradient-to-r from-emerald-400 to-teal-400 text-white px-8 py-4 rounded-xl hover:from-emerald-500 hover:to-teal-500 transition-all duration-200 font-medium shadow-lg text-lg">
            ✅ Finalizar Quiz
        </button>
    `;
	questionsContainer.appendChild(submitDiv);
}

function _selectAnswer(questionIndex, optionIndex) {
	userAnswers[questionIndex] = optionIndex;

	// Update visual feedback
	const questionDiv =
		document.getElementById("quiz-questions").children[questionIndex];
	const options = questionDiv.querySelectorAll(".quiz-option");

	options.forEach((option, index) => {
		option.classList.remove("selected", "border-indigo-400");
		if (index === optionIndex) {
			option.classList.add("selected", "border-indigo-400");
		}
	});
}

function _submitQuiz() {
	if (userAnswers.includes(-1)) {
		alert("Por favor, responda todas as questões antes de finalizar!");
		return;
	}

	let correctAnswers = 0;

	// Show correct/incorrect answers
	currentQuiz.forEach((q, qIndex) => {
		const questionDiv =
			document.getElementById("quiz-questions").children[qIndex];
		const options = questionDiv.querySelectorAll(".quiz-option");

		options.forEach((option, optIndex) => {
			if (optIndex === q.correct) {
				option.classList.add("correct", "border-green-400");
			} else if (optIndex === userAnswers[qIndex] && optIndex !== q.correct) {
				option.classList.add("incorrect", "border-red-400");
			}
			option.style.pointerEvents = "none";
		});

		if (userAnswers[qIndex] === q.correct) {
			correctAnswers++;
		}
	});

	// Show results
	const percentage = Math.round((correctAnswers / currentQuiz.length) * 100);
	let resultClass = "bg-gradient-to-r from-red-50 to-pink-50 border-red-200/50";
	let resultEmoji = "😞";

	if (percentage >= 80) {
		resultClass =
			"bg-gradient-to-r from-green-50 to-emerald-50 border-green-200/50";
		resultEmoji = "🎉";
	} else if (percentage >= 60) {
		resultClass =
			"bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200/50";
		resultEmoji = "😊";
	}

	const resultsDiv = document.getElementById("quiz-results");
	resultsDiv.className = `mt-8 p-6 rounded-2xl border ${resultClass}`;
	resultsDiv.classList.remove("hidden");

	document.getElementById("score-text").innerHTML = `
        <span class="text-2xl">${resultEmoji}</span> Você acertou <strong>${correctAnswers}</strong> de <strong>${currentQuiz.length}</strong> questões (<strong>${percentage}%</strong>)
    `;

	// Hide submit button
	document.getElementById("quiz-questions").lastElementChild.style.display =
		"none";

	quizCompleted = true;
}

function _restartQuiz() {
	quizCompleted = false;
	document.getElementById("quiz-results").classList.add("hidden");
	loadQuiz();
}

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
	// Show fundamentos section by default
	const firstTab = document.querySelector(".tab-btn");
	if (firstTab) {
		firstTab.click();
	}
});
