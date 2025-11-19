$( () => {
    const questions = [
        { texte: "Je dis souvent oui, alors que je voudrais dire non", type: "fuite" },
        { texte: "Je défends mes droits, sans empiéter sur ceux des autres", type: "assertive" },
        { texte: "Je préfère dissimuler ce que je pense ou ressens, si je ne connais pas bien la personne", type: "manipulation" },
        { texte: "Je suis plutôt autoritaire et décidé", type: "attaque" },
        { texte: "Il est en général plus facile et habile d’agir par personne interposée que directement", type: "manipulation" },
        { texte: "Je ne crains pas de critiquer et de dire aux gens ce que je pense", type: "attaque" },
        { texte: "Je n’ose pas refuser certaines tâches qui manifestement ne relèvent pas de mes attributions", type: "fuite" },
        { texte: "Je ne crains pas de donner mon opinion, même en face d’interlocuteurs hostiles", type: "assertive" },
        { texte: "Quand il y a un débat, je préfère me tenir en retrait pour voir comment cela va tourner", type: "manipulation" },
        { texte: "On me reproche parfois d’avoir l’esprit de contradiction", type: "attaque" },
        { texte: "J’ai du mal à écouter les autres", type: "attaque" },
        { texte: "Je m’arrange pour être dans les secrets des dieux ; cela m’a bien rendu service", type: "manipulation" },
        { texte: "On me considère en général comme assez malin et habile dans les relations", type: "manipulation" },
        { texte: "J’entretiens avec les autres des rapports fondés sur la confiance plutôt que sur la domination ou le calcul", type: "assertive" },
        { texte: "Je préfère ne pas demander de l’aide à un collègue ; il risquerait de penser que je ne suis pas compétent", type: "fuite" },
        { texte: "Je suis timide et je me sens bloqué dès que je dois réaliser une action inhabituelle", type: "fuite" },
        { texte: "On me dit « soupe au lait » ; je m’énerve et cela fait rire les autres", type: "fuite" },
        { texte: "Je suis à l’aise dans les contacts de face à face", type: "assertive" },
        { texte: "Je joue assez souvent la comédie : comment faire autrement pour arriver à ses fins ?", type: "manipulation" },
        { texte: "Je suis bavard et je coupe la parole aux autres sans m’en rendre compte à temps", type: "attaque" },
        { texte: "J’ai de l’ambition et je suis prêt à faire ce qu’il faut pour arriver", type: "attaque" },
        { texte: "Je sais en général qui il faut voir et quand il faut le voir : c’est important pour réussir", type: "manipulation" },
        { texte: "En cas de désaccord, je recherche les compromis réalistes sur la base des intérêts mutuels", type: "assertive" },
        { texte: "Je préfère « jouer cartes sur table »", type: "assertive" },
        { texte: "J’ai tendance à remettre à plus tard ce que je dois faire", type: "fuite" },
        { texte: "Je laisse souvent un travail en train sans le terminer", type: "fuite" },
        { texte: "En général, je me présente tel que je suis, sans dissimuler mes sentiments", type: "assertive" },
        { texte: "Il en faut beaucoup pour m’intimider", type: "attaque" },
        { texte: "Faire peur aux autres est souvent un bon moyen de prendre du pouvoir", type: "attaque" },
        { texte: "Quand je me suis fait avoir une fois, je sais prendre ma revanche à l’occasion", type: "attaque" },
        { texte: "Pour critiquer quelqu’un, il est efficace de lui reprocher de ne pas suivre ses propres principes. Il est forcément d’accord.", type: "manipulation" },
        { texte: "Je sais tirer parti du système : je suis débrouillard", type: "manipulation" },
        { texte: "Je suis capable d’être moi-même, tout en continuant d’être accepté socialement", type: "assertive" },
        { texte: "Quand je ne suis pas d’accord, j’ose le dire sans passion et je me fais entendre", type: "assertive" },
        { texte: "J’ai le souci de ne pas importuner les autres", type: "fuite" },
        { texte: "J’ai du mal à prendre parti et à choisir", type: "fuite" },
        { texte: "Je n’aime pas être la seule personne de mon avis dans un groupe : dans ce cas, je préfère me taire", type: "fuite" },
        { texte: "Je n’ai pas peur de parler en public", type: "assertive" },
        { texte: "La vie n’est que rapports de forces et lutte", type: "attaque" },
        { texte: "Je n’ai pas peur de relever des défis dangereux et risqués", type: "attaque" },
        { texte: "Créer des conflits peut être plus efficace que réduire les tensions", type: "manipulation" },
        { texte: "Jouer la franchise est un bon moyen pour mettre en confiance", type: "manipulation" },
        { texte: "Je sais écouter et je ne coupe pas la parole", type: "assertive" },
        { texte: "Je mène jusqu’au bout ce que j’ai décidé de faire", type: "assertive" },
        { texte: "Je n’ai pas peur d’exprimer mes sentiments tels que je les ressens", type: "assertive" },
        { texte: "Je sais bien faire adhérer les gens et les amener à mes idées", type: "manipulation" },
        { texte: "Flatter tout un chacun reste encore un bon moyen d’obtenir ce que l’on veut", type: "manipulation" },
        { texte: "J’ai du mal à maîtriser mon temps de parole", type: "attaque" },
        { texte: "Je sais manier l’ironie mordante", type: "attaque" },
        { texte: "Je suis serviable et facile à vivre ; parfois même je me fais un peu exploiter", type: "fuite" },
        { texte: "J’aime mieux observer que participer", type: "fuite" },
        { texte: "Je préfère être dans les coulisses qu’au premier rang", type: "fuite" },
        { texte: "Je ne pense pas que la manipulation soit une solution efficace", type: "assertive" },
        { texte: "Il ne faut pas annoncer trop vite ses intentions, c’est maladroit", type: "manipulation" },
        { texte: "Je choque souvent les gens par mes propos", type: "attaque" },
        { texte: "Je préfère être loup qu’agneau", type: "attaque" },
        { texte: "Manipuler les autres est souvent le seul moyen pratique pour obtenir ce que l’on veut", type: "manipulation" },
        { texte: "Je sais en général protester avec efficacité, sans agressivité excessive", type: "assertive" },
        { texte: "Je trouve que les problèmes ne peuvent être vraiment résolus sans en chercher les causes profondes", type: "fuite" },
        { texte: "Je n’aime pas me faire mal voir", type: "fuite" }
    ];

    // Mélanger le tableau
    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    const shuffledQuestions = shuffle([...questions]);
    let compteur = 0;
    let fuite = 0;
    let attaque = 0;
    let manipulation = 0;
    let assertive = 0;

    function showNextQuestion() {
        if (compteur < shuffledQuestions.length) {
            $("#question").text(shuffledQuestions[compteur].texte);
            $("#compteur").text((compteur+1) + "/" + shuffledQuestions.length);
        } else {
            $("#question").text("Fin du questionnaire");
            $(".compteur").text("60/60");
            console.log("Résultats finaux :", {fuite, attaque, manipulation, assertive});
            
            // Cacher les boutons
            $("#v, #f").css("display","none");
            $("#question").css("display","none");

            $("#reponse").css("display","flex");

            displayChart();
        }
        
    }

    function displayChart() {
        const ctx = document.getElementById("myChart").getContext("2d");

        const myChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Fuite', 'Attaque', 'Manipulation', 'Assertive'],
                datasets: [{
                    label: 'Score',
                    data: [fuite, attaque, manipulation, assertive],
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.6)',
                        'rgba(54, 162, 235, 0.6)',
                        'rgba(255, 206, 86, 0.6)',
                        'rgba(75, 192, 192, 0.6)'
                    ],
                    borderColor: [
                        'rgba(255, 99, 132, 1)',
                        'rgba(54, 162, 235, 1)',
                        'rgba(255, 206, 86, 1)',
                        'rgba(75, 192, 192, 1)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                indexAxis: 'y',
                scales: {
                    x: { beginAtZero: true, max: 15 },
                    y: { ticks: { font: { size: 16 } } }
                },
                plugins: {
                    legend: { display: false },
                    datalabels: {
                        color: 'black',          // texte en noir
                        anchor: 'center',        // centre sur la barre
                        align: 'center',         // centré
                        font: { size: 40 },      // taille du texte
                        formatter: (value) => value // afficher la valeur
                    }
                }
            },
            plugins: [ChartDataLabels]
        });
    }




    // Affiche la première question
    showNextQuestion();

    // Affiche la question suivante
    $("#bv").on("click", function () {
        if (compteur < shuffledQuestions.length) {
            const type = shuffledQuestions[compteur].type;
            if (type === "fuite") fuite++;
            else if (type === "attaque") attaque++;
            else if (type === "manipulation") manipulation++;
            else if (type === "assertive") assertive++;
        }
        compteur++;
        showNextQuestion();
        console.log(fuite, attaque, manipulation, assertive);
    });

    $("#bf").on("click", function () {
        compteur++;
        showNextQuestion();
    });
});



