document.addEventListener('DOMContentLoaded', () => {
    const answers = document.querySelectorAll('.answer');
    const resultButton = document.getElementById('show-result');
    const resultDiv = document.getElementById('result');
    const cerealResult = document.getElementById('cereal-result');
    let scores = [];

    answers.forEach(answer => {
        answer.addEventListener('click', () => {
            scores.push(parseInt(answer.getAttribute('data-score')));
            answer.parentElement.style.display = 'none'; // Oculta la pregunta después de responder
        });
    });

    resultButton.addEventListener('click', () => {
        // VALIDACIÓN DE PREGUNTAS AÑADIDA
        if (scores.length < 3) {
            alert("¡Por favor responde todas las preguntas primero!");
            return;
        }

        const totalScore = scores.reduce((a, b) => a + b, 0);
        let cereal;

        if (totalScore <= 3) {
            cereal = "Zucaritas, ¡lleno de energía y dulzura!";
        } else if (totalScore <= 5) {
            cereal = "Choco Krispis, ¡porque eres divertido y te encanta el chocolate!";
        } else if (totalScore <= 7) {
            cereal = "Froot Loops, ¡colorido y siempre feliz!";
        } else {
            cereal = "Corn Flakes, clásico y sencillo.";
        }

        cerealResult.textContent = cereal;
        resultDiv.style.display = 'block';
    });
});