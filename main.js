function verificar() {

    let idade = Number(document.getElementById("idade").value);
    let animal = document.getElementById("animal").value;

    animal = animal.toLowerCase();

    if (idade >= 14) {
        alert("Você está liberado para adotar um cachorrinho 🐶");
    } else {
        alert("Você não pode adotar um cachorro no momento");
    }

    if (animal == "cachorrinho") {
        alert("Você quer adotar um cachorro 🐶");
    }

    if (animal == "cachorrinho" || animal == "filhote") {
        alert("Você escolheu Cachorrinho OU Filhote 🐕");
    }

    if (idade >= 18 && animal == "cachorrinho") {
        alert("Você é maior de idade E pode adotar um cachorro 🐶");
    }
}