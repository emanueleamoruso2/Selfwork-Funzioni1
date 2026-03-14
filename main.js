let n = prompt('Quanti tiri saranno eseguiti per ogni giocatore?')

let punteggio_giocatore1=0 // accumulatore
let punteggio_giocatore2=0 //accumulatore
let esito=null // sostituire l'esito dal risultato della function

function calcolo_punteggio(n){
for(let i=1; i<=n; i++){
let tiro_giocatore1= Math.floor(Math.random() * (6 - 1) + 1);
let tiro_giocatore2= Math.floor(Math.random() * (6 - 1) + 1);
punteggio_giocatore1+=tiro_giocatore1;
punteggio_giocatore2+=tiro_giocatore2;
}
if(punteggio_giocatore1>punteggio_giocatore2){
esito=console.log(`Ha vinto il giocatore 1 con un punteggio totale di ${punteggio_giocatore1} contro i ${punteggio_giocatore2} punti del giocatore 2 `);
}
else if (punteggio_giocatore1<punteggio_giocatore2){
esito=console.log(`Ha vinto il giocatore 2 con un punteggio totale di ${punteggio_giocatore2} contro i ${punteggio_giocatore1} punti del giocatore 1 `);
}
else{
esito=console.log(`incredibilmente il punteggio è uguale dei due giocatori: ${punteggio_giocatore1} punti per il giocatore1 e ${punteggio_giocatore2} punti per il giocatore2`)
}
return(esito);
}


calcolo_punteggio(n);