const readline = require('readline')

const secretnumber = Math.floor(Math.random() *100) +1;
var trys = 0;

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

function quests() {
    rl.question("Adivinhe o numero entre 1 a 100:", (input)=> {
        const number = parseInt(input)
        trys++;

        if(number === secretnumber) {
            console.log(`Meus parabéns, você acertou o numero secreto ${secretnumber} em ${trys} tentativas!`)
        }
        else if (number < secretnumber) {
            console.log('O numero tentado é menor do que o numero secreto! Tente um maior!')
            quests()
        } else if (number > secretnumber) {
            console.log('O numero tentado é maior do que o numero secreto! Tente um menor!')
            quests()
        }
    })
}
quests()
