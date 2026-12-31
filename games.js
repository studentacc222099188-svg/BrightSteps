import { supabase } from './supabase.js';

const activeChildId =
  sessionStorage.getItem('brightsteps_active_child');

const activeChildName =
  sessionStorage.getItem('brightsteps_active_child_name');

const activeChildAge =
  sessionStorage.getItem('brightsteps_active_child_age');

if (!activeChildId) {
  window.location.replace('children.html');
}
const bank={
 
maths: {
  young: [
    {
      e: '🍎',
      q: 'You have 1 apple. You get 1 more. How many apples now?',
      h: 'Count them: 🍎 + 🍎',
      o: ['1', '2', '3'],
      a: 1,
      x: 'One apple plus one apple makes two apples. Great counting!',

      de: {
        q: 'Du hast 1 Apfel und bekommst 1 dazu. Wie viele Äpfel hast du jetzt?',
        h: 'Zähle sie: 🍎 + 🍎',
        o: ['1', '2', '3'],
        x: 'Ein Apfel plus ein Apfel ergibt zwei Äpfel. Toll gezählt!'
      },
      fr: {
        q: 'Tu as 1 pomme et tu en reçois 1 autre. Combien de pommes as-tu maintenant ?',
        h: 'Compte-les : 🍎 + 🍎',
        o: ['1', '2', '3'],
        x: 'Une pomme plus une pomme font deux pommes. Bravo !'
      },
      es: {
        q: 'Tienes 1 manzana y recibes 1 más. ¿Cuántas manzanas tienes ahora?',
        h: 'Cuéntalas: 🍎 + 🍎',
        o: ['1', '2', '3'],
        x: 'Una manzana más otra manzana son dos manzanas. ¡Muy bien!'
      }
    },
    {
      e: '⭐',
      q: 'Which group has 3 stars?',
      h: 'Look carefully at each group.',
      o: ['⭐ ⭐', '⭐ ⭐ ⭐', '⭐ ⭐ ⭐ ⭐'],
      a: 1,
      x: 'The middle group has exactly three stars.',

      de: {
        q: 'Welche Gruppe hat 3 Sterne?',
        h: 'Schau dir jede Gruppe genau an.',
        o: ['⭐ ⭐', '⭐ ⭐ ⭐', '⭐ ⭐ ⭐ ⭐'],
        x: 'Die mittlere Gruppe hat genau drei Sterne.'
      },
      fr: {
        q: 'Quel groupe contient 3 étoiles ?',
        h: 'Observe attentivement chaque groupe.',
        o: ['⭐ ⭐', '⭐ ⭐ ⭐', '⭐ ⭐ ⭐ ⭐'],
        x: 'Le groupe du milieu contient exactement trois étoiles.'
      },
      es: {
        q: '¿Qué grupo tiene 3 estrellas?',
        h: 'Observa cada grupo con atención.',
        o: ['⭐ ⭐', '⭐ ⭐ ⭐', '⭐ ⭐ ⭐ ⭐'],
        x: 'El grupo del medio tiene exactamente tres estrellas.'
      }
    },
    {
      e: '🔺',
      q: 'Which shape has 3 sides?',
      h: 'Count the straight sides.',
      o: ['Circle', 'Triangle', 'Square'],
      a: 1,
      x: 'A triangle has three sides and three corners.',

      de: {
        q: 'Welche Form hat 3 Seiten?',
        h: 'Zähle die geraden Seiten.',
        o: ['Kreis', 'Dreieck', 'Quadrat'],
        x: 'Ein Dreieck hat drei Seiten und drei Ecken.'
      },
      fr: {
        q: 'Quelle forme a 3 côtés ?',
        h: 'Compte les côtés droits.',
        o: ['Cercle', 'Triangle', 'Carré'],
        x: 'Un triangle a trois côtés et trois sommets.'
      },
      es: {
        q: '¿Qué figura tiene 3 lados?',
        h: 'Cuenta los lados rectos.',
        o: ['Círculo', 'Triángulo', 'Cuadrado'],
        x: 'Un triángulo tiene tres lados y tres esquinas.'
      }
    },
    {
      e: '🐸',
      q: 'What number comes after 4?',
      h: 'Count: 1, 2, 3, 4…',
      o: ['3', '5', '6'],
      a: 1,
      x: 'Five comes right after four.',

      de: {
        q: 'Welche Zahl kommt nach 4?',
        h: 'Zähle: 1, 2, 3, 4 …',
        o: ['3', '5', '6'],
        x: 'Fünf kommt direkt nach vier.'
      },
      fr: {
        q: 'Quel nombre vient après 4 ?',
        h: 'Compte : 1, 2, 3, 4…',
        o: ['3', '5', '6'],
        x: 'Cinq vient juste après quatre.'
      },
      es: {
        q: '¿Qué número viene después del 4?',
        h: 'Cuenta: 1, 2, 3, 4…',
        o: ['3', '5', '6'],
        x: 'El cinco viene justo después del cuatro.'
      }
    },
    {
      e: '🍪',
      q: 'There are 2 cookies. You eat 1. How many are left?',
      h: 'Take one away.',
      o: ['1', '2', '3'],
      a: 0,
      x: 'Two take away one leaves one cookie.',

      de: {
        q: 'Es gibt 2 Kekse. Du isst 1. Wie viele bleiben übrig?',
        h: 'Nimm einen weg.',
        o: ['1', '2', '3'],
        x: 'Zwei minus eins ergibt einen Keks.'
      },
      fr: {
        q: 'Il y a 2 biscuits. Tu en manges 1. Combien en reste-t-il ?',
        h: 'Enlève-en un.',
        o: ['1', '2', '3'],
        x: 'Deux moins un, il reste un biscuit.'
      },
      es: {
        q: 'Hay 2 galletas. Te comes 1. ¿Cuántas quedan?',
        h: 'Quita una.',
        o: ['1', '2', '3'],
        x: 'Dos menos una es igual a una galleta.'
      }
    },
  {
  e: '🐻',
  q: 'You have 3 bears. You get 1 more. How many bears?',
  h: 'Count three bears and add one.',
  o: ['3', '4', '5'],
  a: 1,
  x: 'Three plus one equals four.',
  de: {
    q: 'Du hast 3 Bären und bekommst 1 dazu. Wie viele Bären hast du?',
    h: 'Zähle drei Bären und füge einen hinzu.',
    o: ['3', '4', '5'],
    x: 'Drei plus eins ergibt vier.'
  },
  fr: {
    q: 'Tu as 3 ours et tu en reçois 1 autre. Combien en as-tu ?',
    h: 'Compte trois ours et ajoute-en un.',
    o: ['3', '4', '5'],
    x: 'Trois plus un égale quatre.'
  },
  es: {
    q: 'Tienes 3 osos y recibes 1 más. ¿Cuántos tienes?',
    h: 'Cuenta tres osos y añade uno.',
    o: ['3', '4', '5'],
    x: 'Tres más uno son cuatro.'
  }
},
{
  e: '🌈',
  q: 'How many colours are in a rainbow?',
  h: 'Think of the colours you see in the sky.',
  o: ['5', '7', '9'],
  a: 1,
  x: 'A rainbow has seven main colours.',
  de: {
    q: 'Wie viele Farben hat ein Regenbogen?',
    h: 'Denke an die Farben am Himmel.',
    o: ['5', '7', '9'],
    x: 'Ein Regenbogen hat sieben Hauptfarben.'
  },
  fr: {
    q: 'Combien de couleurs y a-t-il dans un arc-en-ciel ?',
    h: 'Pense aux couleurs que tu vois dans le ciel.',
    o: ['5', '7', '9'],
    x: 'Un arc-en-ciel a sept couleurs principales.'
  },
  es: {
    q: '¿Cuántos colores tiene un arcoíris?',
    h: 'Piensa en los colores que ves en el cielo.',
    o: ['5', '7', '9'],
    x: 'Un arcoíris tiene siete colores principales.'
  }
},
{
  e: '🐞',
  q: 'How many legs does a ladybird have?',
  h: 'Count the legs of an insect.',
  o: ['4', '6', '8'],
  a: 1,
  x: 'A ladybird has six legs.',
  de: {
    q: 'Wie viele Beine hat ein Marienkäfer?',
    h: 'Zähle die Beine eines Insekts.',
    o: ['4', '6', '8'],
    x: 'Ein Marienkäfer hat sechs Beine.'
  },
  fr: {
    q: 'Combien de pattes a une coccinelle ?',
    h: 'Compte les pattes d’un insecte.',
    o: ['4', '6', '8'],
    x: 'Une coccinelle a six pattes.'
  },
  es: {
    q: '¿Cuántas patas tiene una mariquita?',
    h: 'Cuenta las patas de un insecto.',
    o: ['4', '6', '8'],
    x: 'Una mariquita tiene seis patas.'
  }
},
{
  e: '🚗',
  q: 'There are 5 cars. 2 drive away. How many remain?',
  h: 'Take two away from five.',
  o: ['2', '3', '4'],
  a: 1,
  x: 'Five minus two equals three.',
  de: {
    q: 'Es gibt 5 Autos. 2 fahren weg. Wie viele bleiben?',
    h: 'Ziehe zwei von fünf ab.',
    o: ['2', '3', '4'],
    x: 'Fünf minus zwei ergibt drei.'
  },
  fr: {
    q: 'Il y a 5 voitures. 2 partent. Combien en reste-t-il ?',
    h: 'Enlève deux de cinq.',
    o: ['2', '3', '4'],
    x: 'Cinq moins deux égale trois.'
  },
  es: {
    q: 'Hay 5 coches. 2 se van. ¿Cuántos quedan?',
    h: 'Resta dos a cinco.',
    o: ['2', '3', '4'],
    x: 'Cinco menos dos son tres.'
  }
},
{
  e: '🌙',
  q: 'How many days are in one week?',
  h: 'Think about Monday to Sunday.',
  o: ['5', '6', '7'],
  a: 2,
  x: 'There are seven days in a week.',
  de: {
    q: 'Wie viele Tage hat eine Woche?',
    h: 'Denke an Montag bis Sonntag.',
    o: ['5', '6', '7'],
    x: 'Eine Woche hat sieben Tage.'
  },
  fr: {
    q: 'Combien de jours y a-t-il dans une semaine ?',
    h: 'Pense à lundi jusqu’à dimanche.',
    o: ['5', '6', '7'],
    x: 'Une semaine compte sept jours.'
  },
  es: {
    q: '¿Cuántos días tiene una semana?',
    h: 'Piensa de lunes a domingo.',
    o: ['5', '6', '7'],
    x: 'Una semana tiene siete días.'
  }
}
,
{
  e: '🐠',
  q: 'You see 2 fish. Then 2 more swim over. How many fish?',
  h: 'Add the two groups together.',
  o: ['3', '4', '5'],
  a: 1,
  x: 'Two plus two equals four.',
  de: {
    q: 'Du siehst 2 Fische. Dann kommen 2 weitere dazu. Wie viele sind es?',
    h: 'Addiere beide Gruppen.',
    o: ['3', '4', '5'],
    x: 'Zwei plus zwei ergibt vier.'
  },
  fr: {
    q: 'Tu vois 2 poissons. Puis 2 autres arrivent. Combien y en a-t-il ?',
    h: 'Additionne les deux groupes.',
    o: ['3', '4', '5'],
    x: 'Deux plus deux égale quatre.'
  },
  es: {
    q: 'Ves 2 peces. Después llegan 2 más. ¿Cuántos hay?',
    h: 'Suma los dos grupos.',
    o: ['3', '4', '5'],
    x: 'Dos más dos son cuatro.'
  }
},
{
  e: '🎈',
  q: 'You have 5 balloons. One pops. How many are left?',
  h: 'Take one away from five.',
  o: ['3', '4', '5'],
  a: 1,
  x: 'Five minus one equals four.',
  de: {
    q: 'Du hast 5 Luftballons. Einer platzt. Wie viele bleiben?',
    h: 'Ziehe eins von fünf ab.',
    o: ['3', '4', '5'],
    x: 'Fünf minus eins ergibt vier.'
  },
  fr: {
    q: 'Tu as 5 ballons. Un éclate. Combien en reste-t-il ?',
    h: 'Enlève un à cinq.',
    o: ['3', '4', '5'],
    x: 'Cinq moins un égale quatre.'
  },
  es: {
    q: 'Tienes 5 globos. Uno explota. ¿Cuántos quedan?',
    h: 'Resta uno a cinco.',
    o: ['3', '4', '5'],
    x: 'Cinco menos uno son cuatro.'
  }
},
{
  e: '🐰',
  q: 'How many ears do 2 rabbits have altogether?',
  h: 'Each rabbit has 2 ears.',
  o: ['2', '4', '6'],
  a: 1,
  x: 'Two rabbits have four ears altogether.',
  de: {
    q: 'Wie viele Ohren haben 2 Kaninchen zusammen?',
    h: 'Jedes Kaninchen hat 2 Ohren.',
    o: ['2', '4', '6'],
    x: 'Zwei Kaninchen haben zusammen vier Ohren.'
  },
  fr: {
    q: 'Combien d’oreilles ont 2 lapins en tout ?',
    h: 'Chaque lapin a 2 oreilles.',
    o: ['2', '4', '6'],
    x: 'Deux lapins ont quatre oreilles en tout.'
  },
  es: {
    q: '¿Cuántas orejas tienen 2 conejos en total?',
    h: 'Cada conejo tiene 2 orejas.',
    o: ['2', '4', '6'],
    x: 'Dos conejos tienen cuatro orejas en total.'
  }
},
{
  e: '🍓',
  q: 'There are 6 strawberries. You eat 2. How many remain?',
  h: 'Subtract two from six.',
  o: ['3', '4', '5'],
  a: 1,
  x: 'Six minus two equals four.',
  de: {
    q: 'Es gibt 6 Erdbeeren. Du isst 2. Wie viele bleiben?',
    h: 'Ziehe zwei von sechs ab.',
    o: ['3', '4', '5'],
    x: 'Sechs minus zwei ergibt vier.'
  },
  fr: {
    q: 'Il y a 6 fraises. Tu en manges 2. Combien en reste-t-il ?',
    h: 'Soustrais deux de six.',
    o: ['3', '4', '5'],
    x: 'Six moins deux égale quatre.'
  },
  es: {
    q: 'Hay 6 fresas. Te comes 2. ¿Cuántas quedan?',
    h: 'Resta dos a seis.',
    o: ['3', '4', '5'],
    x: 'Seis menos dos son cuatro.'
  }
},
{
  e: '🚂',
  q: 'Which number is the biggest?',
  h: 'Compare all three numbers.',
  o: ['4', '7', '2'],
  a: 1,
  x: 'Seven is bigger than four and two.',
  de: {
    q: 'Welche Zahl ist am größten?',
    h: 'Vergleiche alle drei Zahlen.',
    o: ['4', '7', '2'],
    x: 'Sieben ist größer als vier und zwei.'
  },
  fr: {
    q: 'Quel nombre est le plus grand ?',
    h: 'Compare les trois nombres.',
    o: ['4', '7', '2'],
    x: 'Sept est plus grand que quatre et deux.'
  },
  es: {
    q: '¿Qué número es el más grande?',
    h: 'Compara los tres números.',
    o: ['4', '7', '2'],
    x: 'Siete es mayor que cuatro y dos.'
  }
} 
],


middle: [
  {
    e: '🧩',
    q: 'What is 7 + 5?',
    h: 'You can make 10 first: 7 + 3 + 2.',
    o: ['10', '12', '13', '14'],
    a: 1,
    x: '7 + 5 = 12. Make ten, then add the two left over.',
    de: {
      q: 'Was ist 7 + 5?',
      h: 'Bilde zuerst 10: 7 + 3 + 2.',
      o: ['10', '12', '13', '14'],
      x: '7 + 5 = 12. Bilde zuerst 10 und addiere dann die übrigen 2.'
    },
    fr: {
      q: 'Combien font 7 + 5 ?',
      h: 'Fais d’abord 10 : 7 + 3 + 2.',
      o: ['10', '12', '13', '14'],
      x: '7 + 5 = 12. Fais 10, puis ajoute les 2 restants.'
    },
    es: {
      q: '¿Cuánto es 7 + 5?',
      h: 'Primero llega a 10: 7 + 3 + 2.',
      o: ['10', '12', '13', '14'],
      x: '7 + 5 = 12. Primero forma 10 y después suma los 2 restantes.'
    }
  },
  {
    e: '🚀',
    q: 'What is 15 − 6?',
    h: 'Count backwards six steps from 15.',
    o: ['8', '9', '10', '11'],
    a: 1,
    x: '15 − 6 = 9.',
    de: {
      q: 'Was ist 15 − 6?',
      h: 'Zähle von 15 sechs Schritte rückwärts.',
      o: ['8', '9', '10', '11'],
      x: '15 − 6 = 9.'
    },
    fr: {
      q: 'Combien font 15 − 6 ?',
      h: 'Compte six pas en arrière à partir de 15.',
      o: ['8', '9', '10', '11'],
      x: '15 − 6 = 9.'
    },
    es: {
      q: '¿Cuánto es 15 − 6?',
      h: 'Cuenta seis pasos hacia atrás desde el 15.',
      o: ['8', '9', '10', '11'],
      x: '15 − 6 = 9.'
    }
  },
  {
    e: '🍬',
    q: 'There are 3 bags with 4 sweets in each. How many sweets?',
    h: 'Add 4 + 4 + 4.',
    o: ['7', '10', '12', '14'],
    a: 2,
    x: '3 groups of 4 make 12. That is 3 × 4 = 12.',
    de: {
      q: 'Es gibt 3 Tüten mit je 4 Süßigkeiten. Wie viele sind es insgesamt?',
      h: 'Rechne 4 + 4 + 4.',
      o: ['7', '10', '12', '14'],
      x: '3 Gruppen mit je 4 ergeben 12. Das ist 3 × 4 = 12.'
    },
    fr: {
      q: 'Il y a 3 sachets contenant chacun 4 bonbons. Combien y a-t-il de bonbons ?',
      h: 'Additionne 4 + 4 + 4.',
      o: ['7', '10', '12', '14'],
      x: '3 groupes de 4 font 12. C’est 3 × 4 = 12.'
    },
    es: {
      q: 'Hay 3 bolsas con 4 caramelos en cada una. ¿Cuántos caramelos hay?',
      h: 'Suma 4 + 4 + 4.',
      o: ['7', '10', '12', '14'],
      x: '3 grupos de 4 son 12. Eso es 3 × 4 = 12.'
    }
  },
  {
    e: '📏',
    q: 'Which number is even?',
    h: 'Even numbers can be split into pairs.',
    o: ['7', '9', '12', '15'],
    a: 2,
    x: '12 is even because it can be divided into two equal groups.',
    de: {
      q: 'Welche Zahl ist gerade?',
      h: 'Gerade Zahlen lassen sich in Paare aufteilen.',
      o: ['7', '9', '12', '15'],
      x: '12 ist gerade, weil man es in zwei gleich große Gruppen teilen kann.'
    },
    fr: {
      q: 'Quel nombre est pair ?',
      h: 'Les nombres pairs peuvent être répartis en paires.',
      o: ['7', '9', '12', '15'],
      x: '12 est pair car il peut être divisé en deux groupes égaux.'
    },
    es: {
      q: '¿Qué número es par?',
      h: 'Los números pares se pueden dividir en parejas.',
      o: ['7', '9', '12', '15'],
      x: '12 es par porque se puede dividir en dos grupos iguales.'
    }
  },
  {
    e: '🕒',
    q: 'How many minutes are in one hour?',
    h: 'Think about the big hand on a clock.',
    o: ['30', '60', '90'],
    a: 1,
    x: 'One hour has 60 minutes.',
    de: {
      q: 'Wie viele Minuten hat eine Stunde?',
      h: 'Denk an den großen Zeiger einer Uhr.',
      o: ['30', '60', '90'],
      x: 'Eine Stunde hat 60 Minuten.'
    },
    fr: {
      q: 'Combien de minutes y a-t-il dans une heure ?',
      h: 'Pense à la grande aiguille d’une horloge.',
      o: ['30', '60', '90'],
      x: 'Une heure contient 60 minutes.'
    },
    es: {
      q: '¿Cuántos minutos tiene una hora?',
      h: 'Piensa en la aguja grande del reloj.',
      o: ['30', '60', '90'],
      x: 'Una hora tiene 60 minutos.'
    }
  }
  ,
{
  e: '🍕',
  q: 'A pizza has 8 slices. You eat 3. How many are left?',
  h: 'Subtract 3 from 8.',
  o: ['4', '5', '6', '7'],
  a: 1,
  x: '8 − 3 = 5 slices remain.',
  de: {
    q: 'Eine Pizza hat 8 Stücke. Du isst 3. Wie viele bleiben übrig?',
    h: 'Ziehe 3 von 8 ab.',
    o: ['4', '5', '6', '7'],
    x: '8 − 3 = 5 Stücke bleiben übrig.'
  },
  fr: {
    q: 'Une pizza a 8 parts. Tu en manges 3. Combien en reste-t-il ?',
    h: 'Soustrais 3 de 8.',
    o: ['4', '5', '6', '7'],
    x: '8 − 3 = 5 parts restantes.'
  },
  es: {
    q: 'Una pizza tiene 8 porciones. Comes 3. ¿Cuántas quedan?',
    h: 'Resta 3 a 8.',
    o: ['4', '5', '6', '7'],
    x: '8 − 3 = quedan 5 porciones.'
  }
},
{
  e: '🐝',
  q: 'What is 5 × 3?',
  h: 'Add 5 three times.',
  o: ['10', '15', '20', '25'],
  a: 1,
  x: '5 × 3 = 15.',
  de: {
    q: 'Was ist 5 × 3?',
    h: 'Addiere die 5 dreimal.',
    o: ['10', '15', '20', '25'],
    x: '5 × 3 = 15.'
  },
  fr: {
    q: 'Combien font 5 × 3 ?',
    h: 'Additionne 5 trois fois.',
    o: ['10', '15', '20', '25'],
    x: '5 × 3 = 15.'
  },
  es: {
    q: '¿Cuánto es 5 × 3?',
    h: 'Suma 5 tres veces.',
    o: ['10', '15', '20', '25'],
    x: '5 × 3 = 15.'
  }
},
{
  e: '📐',
  q: 'How many sides does a hexagon have?',
  h: 'A hexagon is a six-sided shape.',
  o: ['5', '6', '7', '8'],
  a: 1,
  x: 'A hexagon has six sides.',
  de: {
    q: 'Wie viele Seiten hat ein Sechseck?',
    h: 'Ein Sechseck ist eine Form mit sechs Seiten.',
    o: ['5', '6', '7', '8'],
    x: 'Ein Sechseck hat sechs Seiten.'
  },
  fr: {
    q: 'Combien de côtés a un hexagone ?',
    h: 'Un hexagone est une forme à six côtés.',
    o: ['5', '6', '7', '8'],
    x: 'Un hexagone a six côtés.'
  },
  es: {
    q: '¿Cuántos lados tiene un hexágono?',
    h: 'Un hexágono es una figura de seis lados.',
    o: ['5', '6', '7', '8'],
    x: 'Un hexágono tiene seis lados.'
  }
},
{
  e: '🧁',
  q: 'You have 20 cupcakes. You share them equally among 4 friends. How many does each get?',
  h: 'Divide 20 into 4 equal groups.',
  o: ['4', '5', '6', '8'],
  a: 1,
  x: '20 ÷ 4 = 5 cupcakes each.',
  de: {
    q: 'Du hast 20 Muffins und teilst sie gleichmäßig unter 4 Freunden auf. Wie viele bekommt jeder?',
    h: 'Teile 20 in 4 gleich große Gruppen.',
    o: ['4', '5', '6', '8'],
    x: '20 ÷ 4 = 5 Muffins für jeden.'
  },
  fr: {
    q: 'Tu as 20 petits gâteaux à partager équitablement entre 4 amis. Combien chacun en reçoit-il ?',
    h: 'Divise 20 en 4 groupes égaux.',
    o: ['4', '5', '6', '8'],
    x: '20 ÷ 4 = 5 petits gâteaux chacun.'
  },
  es: {
    q: 'Tienes 20 magdalenas para repartir entre 4 amigos por igual. ¿Cuántas recibe cada uno?',
    h: 'Divide 20 en 4 grupos iguales.',
    o: ['4', '5', '6', '8'],
    x: '20 ÷ 4 = 5 magdalenas para cada uno.'
  }
},
{
  e: '🌻',
  q: 'What is half of 18?',
  h: 'Split 18 into two equal groups.',
  o: ['8', '9', '10', '12'],
  a: 1,
  x: 'Half of 18 is 9.',
  de: {
    q: 'Was ist die Hälfte von 18?',
    h: 'Teile 18 in zwei gleich große Gruppen.',
    o: ['8', '9', '10', '12'],
    x: 'Die Hälfte von 18 ist 9.'
  },
  fr: {
    q: 'Quelle est la moitié de 18 ?',
    h: 'Divise 18 en deux groupes égaux.',
    o: ['8', '9', '10', '12'],
    x: 'La moitié de 18 est 9.'
  },
  es: {
    q: '¿Cuál es la mitad de 18?',
    h: 'Divide 18 en dos grupos iguales.',
    o: ['8', '9', '10', '12'],
    x: 'La mitad de 18 es 9.'
  }
}
,
{
  e: '🚌',
  q: 'A bus has 12 passengers. 5 get off. How many remain?',
  h: 'Subtract 5 from 12.',
  o: ['6', '7', '8', '9'],
  a: 1,
  x: '12 − 5 = 7 passengers remain.',
  de: {
    q: 'Ein Bus hat 12 Fahrgäste. 5 steigen aus. Wie viele bleiben?',
    h: 'Ziehe 5 von 12 ab.',
    o: ['6', '7', '8', '9'],
    x: '12 − 5 = 7 Fahrgäste bleiben.'
  },
  fr: {
    q: 'Un bus a 12 passagers. 5 descendent. Combien en reste-t-il ?',
    h: 'Soustrais 5 de 12.',
    o: ['6', '7', '8', '9'],
    x: '12 − 5 = 7 passagers restent.'
  },
  es: {
    q: 'Un autobús tiene 12 pasajeros. 5 bajan. ¿Cuántos quedan?',
    h: 'Resta 5 a 12.',
    o: ['6', '7', '8', '9'],
    x: '12 − 5 = quedan 7 pasajeros.'
  }
},
{
  e: '🍉',
  q: 'What is 9 + 8?',
  h: 'Make 10 first.',
  o: ['15', '16', '17', '18'],
  a: 2,
  x: '9 + 8 = 17.',
  de: {
    q: 'Was ist 9 + 8?',
    h: 'Bilde zuerst 10.',
    o: ['15', '16', '17', '18'],
    x: '9 + 8 = 17.'
  },
  fr: {
    q: 'Combien font 9 + 8 ?',
    h: 'Fais d’abord 10.',
    o: ['15', '16', '17', '18'],
    x: '9 + 8 = 17.'
  },
  es: {
    q: '¿Cuánto es 9 + 8?',
    h: 'Primero llega a 10.',
    o: ['15', '16', '17', '18'],
    x: '9 + 8 = 17.'
  }
},
{
  e: '⏰',
  q: 'How many hours are in two days?',
  h: 'One day has 24 hours.',
  o: ['24', '36', '48', '60'],
  a: 2,
  x: '24 + 24 = 48 hours.',
  de: {
    q: 'Wie viele Stunden haben zwei Tage?',
    h: 'Ein Tag hat 24 Stunden.',
    o: ['24', '36', '48', '60'],
    x: '24 + 24 = 48 Stunden.'
  },
  fr: {
    q: 'Combien d’heures y a-t-il dans deux jours ?',
    h: 'Une journée compte 24 heures.',
    o: ['24', '36', '48', '60'],
    x: '24 + 24 = 48 heures.'
  },
  es: {
    q: '¿Cuántas horas hay en dos días?',
    h: 'Un día tiene 24 horas.',
    o: ['24', '36', '48', '60'],
    x: '24 + 24 = 48 horas.'
  }
},
{
  e: '🎯',
  q: 'Which fraction is equal to one half?',
  h: 'Think of two equal parts.',
  o: ['1/3', '2/4', '3/4', '1/4'],
  a: 1,
  x: '2/4 is equal to 1/2.',
  de: {
    q: 'Welcher Bruch entspricht einer Hälfte?',
    h: 'Denke an zwei gleich große Teile.',
    o: ['1/3', '2/4', '3/4', '1/4'],
    x: '2/4 entspricht 1/2.'
  },
  fr: {
    q: 'Quelle fraction est égale à un demi ?',
    h: 'Pense à deux parts égales.',
    o: ['1/3', '2/4', '3/4', '1/4'],
    x: '2/4 est égal à 1/2.'
  },
  es: {
    q: '¿Qué fracción equivale a un medio?',
    h: 'Piensa en dos partes iguales.',
    o: ['1/3', '2/4', '3/4', '1/4'],
    x: '2/4 equivale a 1/2.'
  }
},
{
  e: '🦋',
  q: 'What is 100 − 25?',
  h: 'Take away 20, then take away 5.',
  o: ['65', '70', '75', '80'],
  a: 2,
  x: '100 − 25 = 75.',
  de: {
    q: 'Was ist 100 − 25?',
    h: 'Ziehe zuerst 20 und dann 5 ab.',
    o: ['65', '70', '75', '80'],
    x: '100 − 25 = 75.'
  },
  fr: {
    q: 'Combien font 100 − 25 ?',
    h: 'Soustrais d’abord 20, puis 5.',
    o: ['65', '70', '75', '80'],
    x: '100 − 25 = 75.'
  },
  es: {
    q: '¿Cuánto es 100 − 25?',
    h: 'Resta primero 20 y después 5.',
    o: ['65', '70', '75', '80'],
    x: '100 − 25 = 75.'
  }
}
],

 
older: [
  {
    e: '🧠',
    q: 'What is 3/4 of 28?',
    h: 'Divide 28 by 4, then multiply by 3.',
    o: ['7', '14', '21', '24'],
    a: 2,
    x: '28 ÷ 4 = 7, and 7 × 3 = 21.',
    de: {
      q: 'Wie viel sind 3/4 von 28?',
      h: 'Teile 28 durch 4 und multipliziere das Ergebnis mit 3.',
      o: ['7', '14', '21', '24'],
      x: '28 ÷ 4 = 7 und 7 × 3 = 21.'
    },
    fr: {
      q: 'Combien font les 3/4 de 28 ?',
      h: 'Divise 28 par 4, puis multiplie par 3.',
      o: ['7', '14', '21', '24'],
      x: '28 ÷ 4 = 7, puis 7 × 3 = 21.'
    },
    es: {
      q: '¿Cuánto es 3/4 de 28?',
      h: 'Divide 28 entre 4 y después multiplica por 3.',
      o: ['7', '14', '21', '24'],
      x: '28 ÷ 4 = 7 y 7 × 3 = 21.'
    }
  },
  {
    e: '📐',
    q: 'A rectangle is 8 cm long and 5 cm wide. What is its area?',
    h: 'Area = length × width.',
    o: ['13 cm²', '26 cm²', '40 cm²', '80 cm²'],
    a: 2,
    x: '8 × 5 = 40 square centimetres.',
    de: {
      q: 'Ein Rechteck ist 8 cm lang und 5 cm breit. Wie groß ist seine Fläche?',
      h: 'Fläche = Länge × Breite.',
      o: ['13 cm²', '26 cm²', '40 cm²', '80 cm²'],
      x: '8 × 5 = 40 Quadratzentimeter.'
    },
    fr: {
      q: 'Un rectangle mesure 8 cm de long et 5 cm de large. Quelle est son aire ?',
      h: 'Aire = longueur × largeur.',
      o: ['13 cm²', '26 cm²', '40 cm²', '80 cm²'],
      x: '8 × 5 = 40 centimètres carrés.'
    },
    es: {
      q: 'Un rectángulo mide 8 cm de largo y 5 cm de ancho. ¿Cuál es su área?',
      h: 'Área = largo × ancho.',
      o: ['13 cm²', '26 cm²', '40 cm²', '80 cm²'],
      x: '8 × 5 = 40 centímetros cuadrados.'
    }
  },
  {
    e: '➗',
    q: 'What is 144 ÷ 12?',
    h: 'What number multiplied by 12 makes 144?',
    o: ['10', '11', '12', '14'],
    a: 2,
    x: '12 × 12 = 144, so 144 ÷ 12 = 12.',
    de: {
      q: 'Wie viel ist 144 ÷ 12?',
      h: 'Welche Zahl mal 12 ergibt 144?',
      o: ['10', '11', '12', '14'],
      x: '12 × 12 = 144, also ist 144 ÷ 12 = 12.'
    },
    fr: {
      q: 'Combien font 144 ÷ 12 ?',
      h: 'Quel nombre multiplié par 12 donne 144 ?',
      o: ['10', '11', '12', '14'],
      x: '12 × 12 = 144, donc 144 ÷ 12 = 12.'
    },
    es: {
      q: '¿Cuánto es 144 ÷ 12?',
      h: '¿Qué número multiplicado por 12 da 144?',
      o: ['10', '11', '12', '14'],
      x: '12 × 12 = 144, por lo tanto 144 ÷ 12 = 12.'
    }
  },
  {
    e: '💯',
    q: 'What is 25% of 80?',
    h: '25% means one quarter.',
    o: ['10', '15', '20', '25'],
    a: 2,
    x: 'One quarter of 80 is 20.',
    de: {
      q: 'Wie viel sind 25 % von 80?',
      h: '25 % bedeutet ein Viertel.',
      o: ['10', '15', '20', '25'],
      x: 'Ein Viertel von 80 ist 20.'
    },
    fr: {
      q: 'Combien font 25 % de 80 ?',
      h: '25 % signifie un quart.',
      o: ['10', '15', '20', '25'],
      x: 'Un quart de 80 est égal à 20.'
    },
    es: {
      q: '¿Cuánto es el 25 % de 80?',
      h: 'El 25 % significa una cuarta parte.',
      o: ['10', '15', '20', '25'],
      a: 2,
      x: 'Una cuarta parte de 80 es 20.'
    }
  },
  {
    e: '🔢',
    q: 'What is the next number: 3, 6, 12, 24, …?',
    h: 'Look at how each number changes.',
    o: ['30', '36', '42', '48'],
    a: 3,
    x: 'Each number doubles. 24 × 2 = 48.',
    de: {
      q: 'Welche Zahl kommt als Nächstes: 3, 6, 12, 24, …?',
      h: 'Achte darauf, wie sich jede Zahl verändert.',
      o: ['30', '36', '42', '48'],
      x: 'Jede Zahl wird verdoppelt. 24 × 2 = 48.'
    },
    fr: {
      q: 'Quel est le nombre suivant : 3, 6, 12, 24, … ?',
      h: 'Observe comment chaque nombre change.',
      o: ['30', '36', '42', '48'],
      x: 'Chaque nombre est doublé. 24 × 2 = 48.'
    },
    es: {
      q: '¿Cuál es el siguiente número: 3, 6, 12, 24, …?',
      h: 'Observa cómo cambia cada número.',
      o: ['30', '36', '42', '48'],
      x: 'Cada número se duplica. 24 × 2 = 48.'
    }
  }
  ,
{
  e: '💰',
  q: 'A jacket costs €60. It has a 20% discount. What is the new price?',
  h: 'Find 20% of 60, then subtract it.',
  o: ['€40', '€42', '€48', '€50'],
  a: 2,
  x: '20% of 60 is 12. €60 − €12 = €48.',
  de: {
    q: 'Eine Jacke kostet 60 €. Sie ist um 20 % reduziert. Wie viel kostet sie jetzt?',
    h: 'Berechne 20 % von 60 und ziehe das Ergebnis ab.',
    o: ['40 €', '42 €', '48 €', '50 €'],
    x: '20 % von 60 sind 12. 60 € − 12 € = 48 €.'
  },
  fr: {
    q: 'Une veste coûte 60 €. Elle bénéficie d’une réduction de 20 %. Quel est son nouveau prix ?',
    h: 'Calcule 20 % de 60, puis soustrais ce montant.',
    o: ['40 €', '42 €', '48 €', '50 €'],
    x: '20 % de 60 font 12. 60 € − 12 € = 48 €.'
  },
  es: {
    q: 'Una chaqueta cuesta 60 €. Tiene un descuento del 20 %. ¿Cuál es el nuevo precio?',
    h: 'Calcula el 20 % de 60 y réstalo.',
    o: ['40 €', '42 €', '48 €', '50 €'],
    x: 'El 20 % de 60 es 12. 60 € − 12 € = 48 €.'
  }
},
{
  e: '🔤',
  q: 'If x + 9 = 17, what is x?',
  h: 'Subtract 9 from both sides.',
  o: ['6', '7', '8', '9'],
  a: 2,
  x: '17 − 9 = 8, so x = 8.',
  de: {
    q: 'Wenn x + 9 = 17 ist, wie groß ist x?',
    h: 'Ziehe auf beiden Seiten 9 ab.',
    o: ['6', '7', '8', '9'],
    x: '17 − 9 = 8, also ist x = 8.'
  },
  fr: {
    q: 'Si x + 9 = 17, combien vaut x ?',
    h: 'Soustrais 9 des deux côtés.',
    o: ['6', '7', '8', '9'],
    x: '17 − 9 = 8, donc x = 8.'
  },
  es: {
    q: 'Si x + 9 = 17, ¿cuánto vale x?',
    h: 'Resta 9 a ambos lados.',
    o: ['6', '7', '8', '9'],
    x: '17 − 9 = 8, así que x = 8.'
  }
},
{
  e: '📏',
  q: 'What is the perimeter of a square with sides of 9 cm?',
  h: 'A square has four equal sides.',
  o: ['18 cm', '27 cm', '36 cm', '81 cm'],
  a: 2,
  x: '9 × 4 = 36 cm.',
  de: {
    q: 'Wie groß ist der Umfang eines Quadrats mit 9 cm Seitenlänge?',
    h: 'Ein Quadrat hat vier gleich lange Seiten.',
    o: ['18 cm', '27 cm', '36 cm', '81 cm'],
    x: '9 × 4 = 36 cm.'
  },
  fr: {
    q: 'Quel est le périmètre d’un carré dont chaque côté mesure 9 cm ?',
    h: 'Un carré possède quatre côtés égaux.',
    o: ['18 cm', '27 cm', '36 cm', '81 cm'],
    x: '9 × 4 = 36 cm.'
  },
  es: {
    q: '¿Cuál es el perímetro de un cuadrado cuyos lados miden 9 cm?',
    h: 'Un cuadrado tiene cuatro lados iguales.',
    o: ['18 cm', '27 cm', '36 cm', '81 cm'],
    x: '9 × 4 = 36 cm.'
  }
},
{
  e: '🍕',
  q: 'What is 2.5 × 4?',
  h: 'Think of 25 × 4, then divide by 10.',
  o: ['8', '9', '10', '12'],
  a: 2,
  x: '2.5 × 4 = 10.',
  de: {
    q: 'Wie viel ist 2,5 × 4?',
    h: 'Denke an 25 × 4 und teile das Ergebnis durch 10.',
    o: ['8', '9', '10', '12'],
    x: '2,5 × 4 = 10.'
  },
  fr: {
    q: 'Combien font 2,5 × 4 ?',
    h: 'Pense à 25 × 4, puis divise le résultat par 10.',
    o: ['8', '9', '10', '12'],
    x: '2,5 × 4 = 10.'
  },
  es: {
    q: '¿Cuánto es 2,5 × 4?',
    h: 'Piensa en 25 × 4 y después divide el resultado entre 10.',
    o: ['8', '9', '10', '12'],
    x: '2,5 × 4 = 10.'
  }
},
{
  e: '🌍',
  q: 'A journey is 150 km. A car has travelled 60% of it. How many kilometres remain?',
  h: 'First find 60% of 150.',
  o: ['50 km', '60 km', '75 km', '90 km'],
  a: 1,
  x: '60% of 150 is 90. 150 − 90 = 60 km remain.',
  de: {
    q: 'Eine Reise ist 150 km lang. Ein Auto hat 60 % der Strecke zurückgelegt. Wie viele Kilometer bleiben?',
    h: 'Berechne zuerst 60 % von 150.',
    o: ['50 km', '60 km', '75 km', '90 km'],
    x: '60 % von 150 sind 90. 150 − 90 = 60 km bleiben.'
  },
  fr: {
    q: 'Un trajet mesure 150 km. Une voiture en a parcouru 60 %. Combien de kilomètres reste-t-il ?',
    h: 'Calcule d’abord 60 % de 150.',
    o: ['50 km', '60 km', '75 km', '90 km'],
    x: '60 % de 150 font 90. 150 − 90 = 60 km restent.'
  },
  es: {
    q: 'Un viaje tiene 150 km. Un coche ha recorrido el 60 %. ¿Cuántos kilómetros quedan?',
    h: 'Calcula primero el 60 % de 150.',
    o: ['50 km', '60 km', '75 km', '90 km'],
    x: 'El 60 % de 150 es 90. 150 − 90 = quedan 60 km.'
  }
}
,
{
  e: '🧮',
  q: 'What is 15% of 200?',
  h: '10% of 200 is 20, and 5% is 10.',
  o: ['20', '25', '30', '35'],
  a: 2,
  x: '20 + 10 = 30.',
  de: {
    q: 'Wie viel sind 15 % von 200?',
    h: '10 % von 200 sind 20 und 5 % sind 10.',
    o: ['20', '25', '30', '35'],
    x: '20 + 10 = 30.'
  },
  fr: {
    q: 'Combien font 15 % de 200 ?',
    h: '10 % de 200 font 20 et 5 % font 10.',
    o: ['20', '25', '30', '35'],
    x: '20 + 10 = 30.'
  },
  es: {
    q: '¿Cuánto es el 15 % de 200?',
    h: 'El 10 % de 200 es 20 y el 5 % es 10.',
    o: ['20', '25', '30', '35'],
    x: '20 + 10 = 30.'
  }
},
{
  e: '🔺',
  q: 'A triangle has angles of 50° and 60°. What is the third angle?',
  h: 'All angles in a triangle add up to 180°.',
  o: ['60°', '70°', '80°', '90°'],
  a: 1,
  x: '180° − 50° − 60° = 70°.',
  de: {
    q: 'Ein Dreieck hat Winkel von 50° und 60°. Wie groß ist der dritte Winkel?',
    h: 'Alle Winkel eines Dreiecks ergeben zusammen 180°.',
    o: ['60°', '70°', '80°', '90°'],
    x: '180° − 50° − 60° = 70°.'
  },
  fr: {
    q: 'Un triangle a des angles de 50° et 60°. Combien mesure le troisième angle ?',
    h: 'La somme des angles d’un triangle est de 180°.',
    o: ['60°', '70°', '80°', '90°'],
    x: '180° − 50° − 60° = 70°.'
  },
  es: {
    q: 'Un triángulo tiene ángulos de 50° y 60°. ¿Cuánto mide el tercer ángulo?',
    h: 'Los ángulos de un triángulo suman 180°.',
    o: ['60°', '70°', '80°', '90°'],
    x: '180° − 50° − 60° = 70°.'
  }
},
{
  e: '📊',
  q: 'What is the average of 6, 8, 10 and 12?',
  h: 'Add the numbers and divide by 4.',
  o: ['8', '9', '10', '11'],
  a: 1,
  x: '(6 + 8 + 10 + 12) ÷ 4 = 9.',
  de: {
    q: 'Wie hoch ist der Durchschnitt von 6, 8, 10 und 12?',
    h: 'Addiere die Zahlen und teile durch 4.',
    o: ['8', '9', '10', '11'],
    x: '(6 + 8 + 10 + 12) ÷ 4 = 9.'
  },
  fr: {
    q: 'Quelle est la moyenne de 6, 8, 10 et 12 ?',
    h: 'Additionne les nombres et divise par 4.',
    o: ['8', '9', '10', '11'],
    x: '(6 + 8 + 10 + 12) ÷ 4 = 9.'
  },
  es: {
    q: '¿Cuál es la media de 6, 8, 10 y 12?',
    h: 'Suma los números y divide entre 4.',
    o: ['8', '9', '10', '11'],
    x: '(6 + 8 + 10 + 12) ÷ 4 = 9.'
  }
},
{
  e: '🚀',
  q: 'Solve: 3 × (8 + 4) − 6.',
  h: 'Calculate inside the brackets first.',
  o: ['24', '30', '36', '42'],
  a: 1,
  x: '3 × 12 − 6 = 36 − 6 = 30.',
  de: {
    q: 'Berechne: 3 × (8 + 4) − 6.',
    h: 'Berechne zuerst die Klammer.',
    o: ['24', '30', '36', '42'],
    x: '3 × 12 − 6 = 36 − 6 = 30.'
  },
  fr: {
    q: 'Calcule : 3 × (8 + 4) − 6.',
    h: 'Calcule d’abord ce qui est entre parenthèses.',
    o: ['24', '30', '36', '42'],
    x: '3 × 12 − 6 = 36 − 6 = 30.'
  },
  es: {
    q: 'Resuelve: 3 × (8 + 4) − 6.',
    h: 'Primero calcula lo que está entre paréntesis.',
    o: ['24', '30', '36', '42'],
    x: '3 × 12 − 6 = 36 − 6 = 30.'
  }
},
{
  e: '🧩',
  q: 'If 5x = 45, what is x?',
  h: 'Divide both sides by 5.',
  o: ['7', '8', '9', '10'],
  a: 2,
  x: '45 ÷ 5 = 9, so x = 9.',
  de: {
    q: 'Wenn 5x = 45 ist, wie groß ist x?',
    h: 'Teile beide Seiten durch 5.',
    o: ['7', '8', '9', '10'],
    x: '45 ÷ 5 = 9, also ist x = 9.'
  },
  fr: {
    q: 'Si 5x = 45, combien vaut x ?',
    h: 'Divise les deux côtés par 5.',
    o: ['7', '8', '9', '10'],
    x: '45 ÷ 5 = 9, donc x = 9.'
  },
  es: {
    q: 'Si 5x = 45, ¿cuánto vale x?',
    h: 'Divide ambos lados entre 5.',
    o: ['7', '8', '9', '10'],
    x: '45 ÷ 5 = 9, así que x = 9.'
  }
}
],
},

 english:{
young: [
  {
    e: '🐱',
    q: 'Which word begins with the sound B?',
    h: 'Say each word aloud.',
    o: ['Sun', 'Ball', 'Moon'],
    a: 1,
    x: 'Ball begins with the /b/ sound.',
    de: {
      q: 'Welches Wort beginnt mit dem Laut B?',
      h: 'Sprich jedes Wort laut aus.',
      o: ['Sonne', 'Ball', 'Mond'],
      a: 1,
      x: 'Ball beginnt mit dem Laut B.'
    },
    fr: {
      q: 'Quel mot commence par le son B ?',
      h: 'Prononce chaque mot à voix haute.',
      o: ['Soleil', 'Ballon', 'Lune'],
      a: 1,
      x: 'Ballon commence par le son B.'
    },
    es: {
      q: '¿Qué palabra empieza con el sonido B?',
      h: 'Di cada palabra en voz alta.',
      o: ['Sol', 'Balón', 'Luna'],
      a: 1,
      x: 'Balón empieza con el sonido B.'
    }
  },
  {
    e: '🍎',
    q: 'Which word names this fruit?',
    h: 'Look at the picture clue.',
    o: ['Apple', 'Table', 'Pencil'],
    a: 0,
    x: 'Apple is the name of this fruit.',
    de: {
      q: 'Welches Wort bezeichnet diese Frucht?',
      h: 'Schau dir den Bildhinweis an.',
      o: ['Apfel', 'Tisch', 'Bleistift'],
      a: 0,
      x: 'Apfel ist der Name dieser Frucht.'
    },
    fr: {
      q: 'Quel mot désigne ce fruit ?',
      h: 'Regarde l’image pour trouver un indice.',
      o: ['Pomme', 'Table', 'Crayon'],
      a: 0,
      x: 'Pomme est le nom de ce fruit.'
    },
    es: {
      q: '¿Qué palabra nombra esta fruta?',
      h: 'Mira la pista de la imagen.',
      o: ['Manzana', 'Mesa', 'Lápiz'],
      a: 0,
      x: 'Manzana es el nombre de esta fruta.'
    }
  },
  {
    e: '🐶',
    q: 'Which word rhymes with “cat”?',
    h: 'Listen to the ending sound.',
    o: ['Sun', 'Hat', 'Dog'],
    a: 1,
    x: 'Cat and hat rhyme because they end with the same sound.',
    de: {
      q: 'Welches Wort reimt sich auf „Haus“?',
      h: 'Höre auf den letzten Laut.',
      o: ['Maus', 'Hund', 'Ball'],
      a: 0,
      x: 'Haus und Maus reimen sich.'
    },
    fr: {
      q: 'Quel mot rime avec « chat » ?',
      h: 'Écoute le son à la fin du mot.',
      o: ['Chapeau', 'Chien', 'Soleil'],
      a: 0,
      x: 'Chat et chapeau commencent pareil, mais ne riment pas. Pour cette question, le bon choix est à revoir.'
    },
    es: {
      q: '¿Qué palabra rima con «gato»?',
      h: 'Escucha el sonido al final de la palabra.',
      o: ['Pato', 'Perro', 'Sol'],
      a: 0,
      x: 'Gato y pato riman porque terminan con el mismo sonido.'
    }
  },
  {
    e: '🔤',
    q: 'Which letter comes after D?',
    h: 'Say the alphabet: A, B, C, D…',
    o: ['C', 'E', 'F'],
    a: 1,
    x: 'E comes after D in the alphabet.',
    de: {
      q: 'Welcher Buchstabe kommt nach D?',
      h: 'Sag das Alphabet: A, B, C, D …',
      o: ['C', 'E', 'F'],
      a: 1,
      x: 'E kommt im Alphabet nach D.'
    },
    fr: {
      q: 'Quelle lettre vient après D ?',
      h: 'Récite l’alphabet : A, B, C, D…',
      o: ['C', 'E', 'F'],
      a: 1,
      x: 'E vient après D dans l’alphabet.'
    },
    es: {
      q: '¿Qué letra viene después de la D?',
      h: 'Di el alfabeto: A, B, C, D…',
      o: ['C', 'E', 'F'],
      a: 1,
      x: 'La E viene después de la D en el alfabeto.'
    }
  },
  {
    e: '📖',
    q: 'Choose the correct sentence.',
    h: 'A sentence starts with a capital letter.',
    o: ['the dog runs.', 'The dog runs.', 'The dog runs'],
    a: 1,
    x: '“The dog runs.” starts with a capital and ends with a full stop.',
    de: {
      q: 'Wähle den richtigen Satz.',
      h: 'Ein Satz beginnt mit einem Großbuchstaben.',
      o: ['der Hund läuft.', 'Der Hund läuft.', 'Der Hund läuft'],
      a: 1,
      x: '„Der Hund läuft.“ beginnt mit einem Großbuchstaben und endet mit einem Punkt.'
    },
    fr: {
      q: 'Choisis la phrase correcte.',
      h: 'Une phrase commence par une majuscule.',
      o: ['Rat', 'Chien', 'Soleil'],
      a: 0,
      x: 'Chat et rat riment parce qu’ils ont le même son final.'
    },
    es: {
      q: 'Elige la oración correcta.',
      h: 'Una oración comienza con una letra mayúscula.',
      o: ['el perro corre.', 'El perro corre.', 'El perro corre'],
      a: 1,
      x: '«El perro corre.» comienza con mayúscula y termina con un punto.'
    }
  }
  ,
{
  e: '🐻',
  q: 'Which word means a baby dog?',
  h: 'Think about a young animal.',
  o: ['Kitten', 'Puppy', 'Calf'],
  a: 1,
  x: 'A baby dog is called a puppy.',
  de: {
    q: 'Welches Wort bedeutet ein Hundebaby?',
    h: 'Denke an ein junges Tier.',
    o: ['Kitten', 'Puppy', 'Calf'],
    x: 'Ein Hundebaby heißt Puppy.'
  },
  fr: {
    q: 'Quel mot désigne un bébé chien ?',
    h: 'Pense à un jeune animal.',
    o: ['Kitten', 'Puppy', 'Calf'],
    x: 'Un bébé chien s’appelle Puppy.'
  },
  es: {
    q: '¿Qué palabra significa un perro bebé?',
    h: 'Piensa en un animal joven.',
    o: ['Kitten', 'Puppy', 'Calf'],
    x: 'Un perro bebé se llama Puppy.'
  }
},
{
  e: '🌈',
  q: 'Which word is an opposite of “hot”?',
  h: 'Think about the temperature.',
  o: ['Warm', 'Cold', 'Sunny'],
  a: 1,
  x: 'Cold is the opposite of hot.',
  de: {
    q: 'Welches Wort ist das Gegenteil von „hot“?',
    h: 'Denke an die Temperatur.',
    o: ['Warm', 'Cold', 'Sunny'],
    x: 'Cold ist das Gegenteil von hot.'
  },
  fr: {
    q: 'Quel mot est le contraire de « hot » ?',
    h: 'Pense à la température.',
    o: ['Warm', 'Cold', 'Sunny'],
    x: 'Cold est le contraire de hot.'
  },
  es: {
    q: '¿Qué palabra es lo contrario de «hot»?',
    h: 'Piensa en la temperatura.',
    o: ['Warm', 'Cold', 'Sunny'],
    x: 'Cold es lo contrario de hot.'
  }
},
{
  e: '🐸',
  q: 'Choose the correct plural of “box”.',
  h: 'One box, two…?',
  o: ['Boxs', 'Boxes', 'Boxies'],
  a: 1,
  x: 'The plural of box is boxes.',
  de: {
    q: 'Wähle die richtige Mehrzahl von „box“.',
    h: 'Eine Box, zwei …?',
    o: ['Boxs', 'Boxes', 'Boxies'],
    x: 'Die Mehrzahl von box ist boxes.'
  },
  fr: {
    q: 'Choisis le pluriel correct de « box ».',
    h: 'Une boîte, deux … ?',
    o: ['Boxs', 'Boxes', 'Boxies'],
    x: 'Le pluriel de box est boxes.'
  },
  es: {
    q: 'Elige el plural correcto de «box».',
    h: 'Una caja, dos… ¿?',
    o: ['Boxs', 'Boxes', 'Boxies'],
    x: 'El plural de box es boxes.'
  }
},
{
  e: '⭐',
  q: 'Which word is an adjective?',
  h: 'An adjective describes something.',
  o: ['Run', 'Beautiful', 'Quickly'],
  a: 1,
  x: 'Beautiful is an adjective because it describes something.',
  de: {
    q: 'Welches Wort ist ein Adjektiv?',
    h: 'Ein Adjektiv beschreibt etwas.',
    o: ['Run', 'Beautiful', 'Quickly'],
    x: 'Beautiful ist ein Adjektiv, weil es etwas beschreibt.'
  },
  fr: {
    q: 'Quel mot est un adjectif ?',
    h: 'Un adjectif décrit quelque chose.',
    o: ['Run', 'Beautiful', 'Quickly'],
    x: 'Beautiful est un adjectif parce qu’il décrit quelque chose.'
  },
  es: {
    q: '¿Qué palabra es un adjetivo?',
    h: 'Un adjetivo describe algo.',
    o: ['Run', 'Beautiful', 'Quickly'],
    x: 'Beautiful es un adjetivo porque describe algo.'
  }
},
{
  e: '📚',
  q: 'Complete the sentence: “She ___ to school every day.”',
  h: 'Choose the correct verb.',
  o: ['go', 'goes', 'going'],
  a: 1,
  x: 'She goes to school every day.',
  de: {
    q: 'Vervollständige den Satz: „She ___ to school every day.“',
    h: 'Wähle das richtige Verb.',
    o: ['go', 'goes', 'going'],
    x: 'She goes to school every day.'
  },
  fr: {
    q: 'Complète la phrase : « She ___ to school every day. »',
    h: 'Choisis le bon verbe.',
    o: ['go', 'goes', 'going'],
    x: 'She goes to school every day.'
  },
  es: {
    q: 'Completa la oración: «She ___ to school every day».',
    h: 'Elige el verbo correcto.',
    o: ['go', 'goes', 'going'],
    x: 'She goes to school every day.'
  }
}
,
{
  e: '🐝',
  q: 'Which word begins with the letter S?',
  h: 'Look carefully at the first letter.',
  o: ['Moon', 'Sun', 'Cat'],
  a: 1,
  x: 'Sun begins with the letter S.',
  de: {
    q: 'Welches Wort beginnt mit dem Buchstaben S?',
    h: 'Achte auf den ersten Buchstaben.',
    o: ['Moon', 'Sun', 'Cat'],
    x: 'Sun beginnt mit dem Buchstaben S.'
  },
  fr: {
    q: 'Quel mot commence par la lettre S ?',
    h: 'Regarde bien la première lettre.',
    o: ['Moon', 'Sun', 'Cat'],
    x: 'Sun commence par la lettre S.'
  },
  es: {
    q: '¿Qué palabra empieza con la letra S?',
    h: 'Mira atentamente la primera letra.',
    o: ['Moon', 'Sun', 'Cat'],
    x: 'Sun empieza con la letra S.'
  }
},
{
  e: '🐰',
  q: 'Choose the correct word: “I ___ happy.”',
  h: 'Choose the word that completes the sentence.',
  o: ['am', 'is', 'are'],
  a: 0,
  x: '“I am happy” is correct.',
  de: {
    q: 'Wähle das richtige Wort: „I ___ happy.“',
    h: 'Wähle das Wort, das den Satz vervollständigt.',
    o: ['am', 'is', 'are'],
    x: '„I am happy“ ist richtig.'
  },
  fr: {
    q: 'Choisis le bon mot : « I ___ happy. »',
    h: 'Choisis le mot qui complète la phrase.',
    o: ['am', 'is', 'are'],
    x: '« I am happy » est correct.'
  },
  es: {
    q: 'Elige la palabra correcta: «I ___ happy».',
    h: 'Elige la palabra que completa la oración.',
    o: ['am', 'is', 'are'],
    x: '«I am happy» es correcto.'
  }
},
{
  e: '🍌',
  q: 'Which word rhymes with “sun”?',
  h: 'Listen to the ending sound.',
  o: ['Run', 'Book', 'Tree'],
  a: 0,
  x: 'Sun and run rhyme.',
  de: {
    q: 'Welches englische Wort reimt sich auf „sun“?',
    h: 'Höre auf den letzten Laut.',
    o: ['Run', 'Book', 'Tree'],
    x: 'Sun und run reimen sich.'
  },
  fr: {
    q: 'Quel mot anglais rime avec « sun » ?',
    h: 'Écoute le son final.',
    o: ['Run', 'Book', 'Tree'],
    x: 'Sun et run riment.'
  },
  es: {
    q: '¿Qué palabra en inglés rima con «sun»?',
    h: 'Escucha el sonido final.',
    o: ['Run', 'Book', 'Tree'],
    x: 'Sun y run riman.'
  }
},
{
  e: '🦁',
  q: 'Which word is a naming word (noun)?',
  h: 'A noun names a person, place or thing.',
  o: ['Jump', 'Teacher', 'Quickly'],
  a: 1,
  x: 'Teacher is a noun because it names a person.',
  de: {
    q: 'Welches Wort ist ein Nomen?',
    h: 'Ein Nomen bezeichnet eine Person, einen Ort oder eine Sache.',
    o: ['Jump', 'Teacher', 'Quickly'],
    x: 'Teacher ist ein Nomen, weil es eine Person bezeichnet.'
  },
  fr: {
    q: 'Quel mot est un nom ?',
    h: 'Un nom désigne une personne, un lieu ou une chose.',
    o: ['Jump', 'Teacher', 'Quickly'],
    x: 'Teacher est un nom parce qu’il désigne une personne.'
  },
  es: {
    q: '¿Qué palabra es un sustantivo?',
    h: 'Un sustantivo nombra a una persona, un lugar o una cosa.',
    o: ['Jump', 'Teacher', 'Quickly'],
    x: 'Teacher es un sustantivo porque nombra a una persona.'
  }
},
{
  e: '🌟',
  q: 'Choose the correctly spelled word.',
  h: 'Look carefully at every letter.',
  o: ['Frend', 'Friend', 'Freind'],
  a: 1,
  x: 'Friend is the correct spelling.',
  de: {
    q: 'Wähle das richtig geschriebene Wort.',
    h: 'Achte genau auf jeden Buchstaben.',
    o: ['Frend', 'Friend', 'Freind'],
    x: 'Friend ist die richtige Schreibweise.'
  },
  fr: {
    q: 'Choisis le mot correctement orthographié.',
    h: 'Observe attentivement chaque lettre.',
    o: ['Frend', 'Friend', 'Freind'],
    x: 'Friend est la bonne orthographe.'
  },
  es: {
    q: 'Elige la palabra escrita correctamente.',
    h: 'Observa cada letra con atención.',
    o: ['Frend', 'Friend', 'Freind'],
    x: 'Friend es la escritura correcta.'
  }
}
],

 
middle: [
  {
    e: '✏️',
    q: 'Choose the correct spelling.',
    h: 'Read each option carefully.',
    o: ['becaus', 'because', 'becose', 'beacause'],
    a: 1,
    x: 'Because is spelled B-E-C-A-U-S-E.',
    de: {
      q: 'Wähle die richtige Schreibweise.',
      h: 'Lies jede Antwort sorgfältig.',
      o: ['becaus', 'because', 'becose', 'beacause'],
      a: 1,
      x: 'Because wird B-E-C-A-U-S-E geschrieben.'
    },
    fr: {
      q: 'Choisis la bonne orthographe.',
      h: 'Lis attentivement chaque réponse.',
      o: ['becaus', 'because', 'becose', 'beacause'],
      a: 1,
      x: 'Because s’écrit B-E-C-A-U-S-E.'
    },
    es: {
      q: 'Elige la ortografía correcta.',
      h: 'Lee cada opción con atención.',
      o: ['becaus', 'because', 'becose', 'beacause'],
      a: 1,
      x: 'Because se escribe B-E-C-A-U-S-E.'
    }
  },
  {
    e: '🐦',
    q: 'Choose the plural of “bird”.',
    h: 'There is more than one bird.',
    o: ['birdes', 'birds', 'bird’s', 'bird'],
    a: 1,
    x: 'We usually add -s to make bird plural: birds.',
    de: {
      q: 'Wähle die Mehrzahl von „bird“.',
      h: 'Es gibt mehr als einen Vogel.',
      o: ['birdes', 'birds', 'bird’s', 'bird'],
      a: 1,
      x: 'Normalerweise hängen wir -s an, um die Mehrzahl zu bilden: birds.'
    },
    fr: {
      q: 'Choisis le pluriel de « bird ».',
      h: 'Il y a plus d’un oiseau.',
      o: ['birdes', 'birds', 'bird’s', 'bird'],
      a: 1,
      x: 'On ajoute généralement -s pour former le pluriel : birds.'
    },
    es: {
      q: 'Elige el plural de «bird».',
      h: 'Hay más de un pájaro.',
      o: ['birdes', 'birds', 'bird’s', 'bird'],
      a: 1,
      x: 'Normalmente añadimos -s para formar el plural: birds.'
    }
  },
  {
    e: '📚',
    q: 'Which word is an adjective in “The fluffy cat slept”?',
    h: 'An adjective describes a noun.',
    o: ['cat', 'slept', 'fluffy', 'the'],
    a: 2,
    x: 'Fluffy describes what the cat is like, so it is an adjective.',
    de: {
      q: 'Welches Wort ist ein Adjektiv in „The fluffy cat slept“?',
      h: 'Ein Adjektiv beschreibt ein Nomen.',
      o: ['cat', 'slept', 'fluffy', 'the'],
      a: 2,
      x: 'Fluffy beschreibt, wie die Katze ist. Deshalb ist es ein Adjektiv.'
    },
    fr: {
      q: 'Quel mot est un adjectif dans « The fluffy cat slept » ?',
      h: 'Un adjectif décrit un nom.',
      o: ['cat', 'slept', 'fluffy', 'the'],
      a: 2,
      x: 'Fluffy décrit le chat. C’est donc un adjectif.'
    },
    es: {
      q: '¿Qué palabra es un adjetivo en «The fluffy cat slept»?',
      h: 'Un adjetivo describe a un sustantivo.',
      o: ['cat', 'slept', 'fluffy', 'the'],
      a: 2,
      x: 'Fluffy describe cómo es el gato, por eso es un adjetivo.'
    }
  },
  {
    e: '📝',
    q: 'Choose the correct past-tense sentence.',
    h: 'It happened yesterday.',
    o: ['I walk to school.', 'I walked to school.', 'I walking to school.', 'I walks to school.'],
    a: 1,
    x: 'Walked is the past tense of walk.',
    de: {
      q: 'Wähle den richtigen Satz in der Vergangenheit.',
      h: 'Es ist gestern passiert.',
      o: ['I walk to school.', 'I walked to school.', 'I walking to school.', 'I walks to school.'],
      a: 1,
      x: 'Walked ist die Vergangenheitsform von walk.'
    },
    fr: {
      q: 'Choisis la phrase correcte au passé.',
      h: 'Cela s’est passé hier.',
      o: ['I walk to school.', 'I walked to school.', 'I walking to school.', 'I walks to school.'],
      a: 1,
      x: 'Walked est le passé du verbe walk.'
    },
    es: {
      q: 'Elige la oración correcta en pasado.',
      h: 'Ocurrió ayer.',
      o: ['I walk to school.', 'I walked to school.', 'I walking to school.', 'I walks to school.'],
      a: 1,
      x: 'Walked es el pasado del verbo walk.'
    }
  },
  {
    e: '🌈',
    q: 'Which word is closest in meaning to “joyful”?',
    h: 'Think of a feeling.',
    o: ['Happy', 'Angry', 'Sleepy', 'Worried'],
    a: 0,
    x: 'Joyful means very happy.',
    de: {
      q: 'Welches Wort bedeutet ungefähr dasselbe wie „joyful“?',
      h: 'Denk an ein Gefühl.',
      o: ['Happy', 'Angry', 'Sleepy', 'Worried'],
      a: 0,
      x: 'Joyful bedeutet sehr glücklich.'
    },
    fr: {
      q: 'Quel mot a un sens proche de « joyful » ?',
      h: 'Pense à une émotion.',
      o: ['Happy', 'Angry', 'Sleepy', 'Worried'],
      a: 0,
      x: 'Joyful signifie très heureux.'
    },
    es: {
      q: '¿Qué palabra tiene un significado parecido a «joyful»?',
      h: 'Piensa en un sentimiento.',
      o: ['Happy', 'Angry', 'Sleepy', 'Worried'],
      a: 0,
      x: 'Joyful significa muy feliz.'
    }
  }
  ,
{
  e: '🐘',
  q: 'What is the opposite of “heavy”?',
  h: 'Think of something that does not weigh much.',
  o: ['Strong', 'Light', 'Big', 'Tall'],
  a: 1,
  x: 'Light is the opposite of heavy.',
  de: {
    q: 'Was ist das Gegenteil von „heavy“?',
    h: 'Denk an etwas, das nicht viel wiegt.',
    x: 'Light ist das Gegenteil von heavy.'
  },
  fr: {
    q: 'Quel est le contraire de « heavy » ?',
    h: 'Pense à quelque chose qui ne pèse pas beaucoup.',
    x: 'Light est le contraire de heavy.'
  },
  es: {
    q: '¿Cuál es lo contrario de «heavy»?',
    h: 'Piensa en algo que no pesa mucho.',
    x: 'Light es lo contrario de heavy.'
  }
},
{
  e: '📖',
  q: 'Choose the correct word: “They ___ playing football.”',
  h: 'Look at the word “They”.',
  o: ['is', 'am', 'are', 'was'],
  a: 2,
  x: 'We use “are” with “They”.',
  de: {
    q: 'Wähle das richtige Wort: „They ___ playing football.“',
    h: 'Achte auf das Wort „They“.',
    x: 'Wir verwenden „are“ mit „They“.'
  },
  fr: {
    q: 'Choisis le bon mot : « They ___ playing football. »',
    h: 'Regarde le mot « They ».',
    x: 'On utilise « are » avec « They ».'
  },
  es: {
    q: 'Elige la palabra correcta: «They ___ playing football».',
    h: 'Fíjate en la palabra «They».',
    x: 'Usamos «are» con «They».'
  }
},
{
  e: '🦋',
  q: 'Which word is a verb?',
  h: 'A verb describes an action or a state.',
  o: ['Beautiful', 'Happiness', 'Dance', 'Blue'],
  a: 2,
  x: 'Dance is a verb because it describes an action.',
  de: {
    q: 'Welches Wort ist ein Verb?',
    h: 'Ein Verb beschreibt eine Handlung oder einen Zustand.',
    x: 'Dance ist ein Verb, weil es eine Handlung beschreibt.'
  },
  fr: {
    q: 'Quel mot est un verbe ?',
    h: 'Un verbe décrit une action ou un état.',
    x: 'Dance est un verbe parce qu’il décrit une action.'
  },
  es: {
    q: '¿Qué palabra es un verbo?',
    h: 'Un verbo describe una acción o un estado.',
    x: 'Dance es un verbo porque describe una acción.'
  }
},
{
  e: '⏰',
  q: 'Choose the correct punctuation: “Where are you going___”',
  h: 'This sentence asks a question.',
  o: ['.', ',', '?', '!'],
  a: 2,
  x: 'A question ends with a question mark.',
  de: {
    q: 'Wähle das richtige Satzzeichen: „Where are you going___“',
    h: 'Dieser Satz stellt eine Frage.',
    x: 'Eine Frage endet mit einem Fragezeichen.'
  },
  fr: {
    q: 'Choisis le bon signe de ponctuation : « Where are you going___ »',
    h: 'Cette phrase pose une question.',
    x: 'Une question se termine par un point d’interrogation.'
  },
  es: {
    q: 'Elige el signo de puntuación correcto: «Where are you going___»',
    h: 'Esta oración hace una pregunta.',
    x: 'Una pregunta termina con un signo de interrogación.'
  }
},
{
  e: '🌻',
  q: 'Which sentence is written correctly?',
  h: 'Check the capital letter and the full stop.',
  o: [
    'my sister likes music.',
    'My sister likes music.',
    'My sister likes music',
    'my sister likes music'
  ],
  a: 1,
  x: 'A sentence begins with a capital letter and ends with a full stop.',
  de: {
    q: 'Welcher Satz ist richtig geschrieben?',
    h: 'Achte auf den Großbuchstaben und den Punkt.',
    x: 'Ein Satz beginnt mit einem Großbuchstaben und endet mit einem Punkt.'
  },
  fr: {
    q: 'Quelle phrase est correctement écrite ?',
    h: 'Vérifie la majuscule et le point final.',
    x: 'Une phrase commence par une majuscule et se termine par un point.'
  },
  es: {
    q: '¿Qué oración está escrita correctamente?',
    h: 'Comprueba la mayúscula y el punto final.',
    x: 'Una oración comienza con mayúscula y termina con un punto.'
  }
}
,
{
  e: '🦊',
  q: 'What is the plural of “child”?',
  h: 'Think about how we talk about more than one child.',
  o: ['Childs', 'Children', 'Childes', 'Child'],
  a: 1,
  x: 'Children is the correct plural of child.',
  de: {
    q: 'Was ist die Mehrzahl von „child“?',
    h: 'Denk daran, wie wir über mehrere Kinder sprechen.',
    x: 'Children ist die richtige Mehrzahl von child.'
  },
  fr: {
    q: 'Quel est le pluriel de « child » ?',
    h: 'Pense à la façon de parler de plusieurs enfants.',
    x: 'Children est le pluriel correct de child.'
  },
  es: {
    q: '¿Cuál es el plural de «child»?',
    h: 'Piensa en cómo hablamos de más de un niño.',
    x: 'Children es el plural correcto de child.'
  }
},
{
  e: '🚲',
  q: 'Choose the correct word: “She ___ a bicycle.”',
  h: 'The sentence describes something she owns.',
  o: ['have', 'having', 'has', 'had'],
  a: 2,
  x: 'We use “has” with “she”.',
  de: {
    q: 'Wähle das richtige Wort: „She ___ a bicycle.“',
    h: 'Der Satz beschreibt etwas, das ihr gehört.',
    x: 'Wir verwenden „has“ mit „she“.'
  },
  fr: {
    q: 'Choisis le bon mot : « She ___ a bicycle. »',
    h: 'La phrase décrit quelque chose qu’elle possède.',
    x: 'On utilise « has » avec « she ».'
  },
  es: {
    q: 'Elige la palabra correcta: «She ___ a bicycle».',
    h: 'La oración describe algo que ella tiene.',
    x: 'Usamos «has» con «she».'
  }
},
{
  e: '🌳',
  q: 'Which word is a synonym for “begin”?',
  h: 'A synonym has a similar meaning.',
  o: ['Finish', 'Start', 'Stop', 'Close'],
  a: 1,
  x: 'Start and begin have similar meanings.',
  de: {
    q: 'Welches Wort ist ein Synonym für „begin“?',
    h: 'Ein Synonym hat eine ähnliche Bedeutung.',
    x: 'Start und begin haben eine ähnliche Bedeutung.'
  },
  fr: {
    q: 'Quel mot est un synonyme de « begin » ?',
    h: 'Un synonyme a un sens similaire.',
    x: 'Start et begin ont un sens similaire.'
  },
  es: {
    q: '¿Qué palabra es sinónimo de «begin»?',
    h: 'Un sinónimo tiene un significado parecido.',
    x: 'Start y begin tienen significados parecidos.'
  }
},
{
  e: '🐬',
  q: 'Which word is an adverb in “The dolphin swims quickly”?',
  h: 'An adverb can describe how an action happens.',
  o: ['Dolphin', 'Swims', 'The', 'Quickly'],
  a: 3,
  x: 'Quickly describes how the dolphin swims.',
  de: {
    q: 'Welches Wort ist ein Adverb in „The dolphin swims quickly“?',
    h: 'Ein Adverb kann beschreiben, wie eine Handlung passiert.',
    x: 'Quickly beschreibt, wie der Delfin schwimmt.'
  },
  fr: {
    q: 'Quel mot est un adverbe dans « The dolphin swims quickly » ?',
    h: 'Un adverbe peut décrire comment une action se déroule.',
    x: 'Quickly décrit comment le dauphin nage.'
  },
  es: {
    q: '¿Qué palabra es un adverbio en «The dolphin swims quickly»?',
    h: 'Un adverbio puede describir cómo ocurre una acción.',
    x: 'Quickly describe cómo nada el delfín.'
  }
},
{
  e: '🏰',
  q: 'Choose the correctly spelled word.',
  h: 'Look carefully at the middle letters.',
  o: ['Beautiful', 'Beautifull', 'Beutiful', 'Beauteful'],
  a: 0,
  x: 'Beautiful is the correct spelling.',
  de: {
    q: 'Wähle das richtig geschriebene Wort.',
    h: 'Achte genau auf die mittleren Buchstaben.',
    x: 'Beautiful ist die richtige Schreibweise.'
  },
  fr: {
    q: 'Choisis le mot correctement orthographié.',
    h: 'Observe attentivement les lettres du milieu.',
    x: 'Beautiful est la bonne orthographe.'
  },
  es: {
    q: 'Elige la palabra escrita correctamente.',
    h: 'Observa con atención las letras del medio.',
    x: 'Beautiful es la escritura correcta.'
  }
}
],

 older: [
  {
    e: '📘',
    q: 'Which sentence uses “their” correctly?',
    h: 'Their shows that something belongs to them.',
    o: ['Their going home.', 'The children packed their bags.', 'Put it over their.', 'Their is a surprise.'],
    a: 1,
    x: 'Their is possessive: the bags belong to the children.',
    de: {
      q: 'Welcher Satz verwendet „their“ richtig?',
      h: '„Their“ zeigt, dass etwas ihnen gehört.',
      x: '„Their“ zeigt Besitz an: Die Taschen gehören den Kindern.'
    },
    fr: {
      q: 'Quelle phrase utilise correctement « their » ?',
      h: '« Their » indique que quelque chose leur appartient.',
      x: '« Their » indique la possession : les sacs appartiennent aux enfants.'
    },
    es: {
      q: '¿Qué frase utiliza correctamente «their»?',
      h: '«Their» indica que algo les pertenece.',
      x: '«Their» indica posesión: las mochilas pertenecen a los niños.'
    }
  },
  {
    e: '🖊️',
    q: 'Which word is a synonym for “reluctant”?',
    h: 'Reluctant means not willing or eager.',
    o: ['Keen', 'Unwilling', 'Delighted', 'Certain'],
    a: 1,
    x: 'Unwilling is closest in meaning to reluctant.',
    de: {
      q: 'Welches Wort ist ein Synonym für „reluctant“?',
      h: 'Reluctant bedeutet, etwas nicht tun zu wollen.',
      x: 'Unwilling hat eine ähnliche Bedeutung wie reluctant.'
    },
    fr: {
      q: 'Quel mot est un synonyme de « reluctant » ?',
      h: 'Reluctant signifie ne pas être disposé ou enthousiaste.',
      x: 'Unwilling est le mot qui se rapproche le plus de reluctant.'
    },
    es: {
      q: '¿Qué palabra es sinónimo de «reluctant»?',
      h: 'Reluctant significa no tener ganas o no estar dispuesto.',
      x: 'Unwilling tiene un significado parecido a reluctant.'
    }
  },
  {
    e: '📖',
    q: 'Identify the adverb: “Maya carefully opened the box.”',
    h: 'An adverb can tell us how an action happens.',
    o: ['Maya', 'carefully', 'opened', 'box'],
    a: 1,
    x: 'Carefully tells us how Maya opened the box.',
    de: {
      q: 'Finde das Adverb: „Maya carefully opened the box.“',
      h: 'Ein Adverb kann beschreiben, wie eine Handlung ausgeführt wird.',
      x: 'Carefully beschreibt, wie Maya die Schachtel geöffnet hat.'
    },
    fr: {
      q: 'Identifie l’adverbe : « Maya carefully opened the box. »',
      h: 'Un adverbe peut expliquer comment une action se déroule.',
      x: 'Carefully explique comment Maya a ouvert la boîte.'
    },
    es: {
      q: 'Identifica el adverbio: «Maya carefully opened the box.»',
      h: 'Un adverbio puede indicar cómo ocurre una acción.',
      x: 'Carefully explica cómo abrió Maya la caja.'
    }
  },
  {
    e: '💬',
    q: 'Which is an example of a metaphor?',
    h: 'A metaphor describes one thing as another.',
    o: ['As quiet as a mouse', 'The classroom was a zoo', 'The bell rang loudly', 'She ran like the wind'],
    a: 1,
    x: '“The classroom was a zoo” compares directly without using like or as.',
    de: {
      q: 'Welches Beispiel ist eine Metapher?',
      h: 'Eine Metapher beschreibt etwas als etwas anderes.',
      x: '„The classroom was a zoo“ ist ein direkter Vergleich ohne „like“ oder „as“.'
    },
    fr: {
      q: 'Quel exemple est une métaphore ?',
      h: 'Une métaphore décrit une chose comme étant une autre.',
      x: '« The classroom was a zoo » fait une comparaison directe sans utiliser « like » ou « as ».'
    },
    es: {
      q: '¿Cuál es un ejemplo de metáfora?',
      h: 'Una metáfora describe una cosa como si fuera otra.',
      x: '«The classroom was a zoo» hace una comparación directa sin utilizar «like» o «as».'
    }
  },
  {
    e: '🧭',
    q: 'Which word means the same as “enormous”?',
    h: 'Think of something very, very big.',
    o: ['Tiny', 'Huge', 'Narrow', 'Quiet'],
    a: 1,
    x: 'Enormous means extremely large. Huge is a synonym.',
    de: {
      q: 'Welches Wort bedeutet dasselbe wie „enormous“?',
      h: 'Denke an etwas besonders Großes.',
      x: 'Enormous bedeutet riesig. Huge ist ein Synonym dafür.'
    },
    fr: {
      q: 'Quel mot signifie la même chose que « enormous » ?',
      h: 'Pense à quelque chose de très, très grand.',
      x: 'Enormous signifie extrêmement grand. Huge est un synonyme.'
    },
    es: {
      q: '¿Qué palabra significa lo mismo que «enormous»?',
      h: 'Piensa en algo muy, muy grande.',
      x: 'Enormous significa extremadamente grande. Huge es un sinónimo.'
    }
  }
  ,
{
  e: '🔬',
  q: 'Which sentence is in the passive voice?',
  h: 'In passive voice, the subject receives the action.',
  o: [
    'The scientist discovered a new planet.',
    'A new planet was discovered by the scientist.',
    'The scientist is discovering a planet.',
    'The scientist will discover a planet.'
  ],
  a: 1,
  x: '“A new planet was discovered” is passive because the subject receives the action.',
  de: {
    q: 'Welcher Satz steht im Passiv?',
    h: 'Im Passiv empfängt das Subjekt die Handlung.',
    x: '„A new planet was discovered“ steht im Passiv, weil das Subjekt die Handlung empfängt.'
  },
  fr: {
    q: 'Quelle phrase est à la voix passive ?',
    h: 'À la voix passive, le sujet subit l’action.',
    x: '« A new planet was discovered » est au passif, car le sujet subit l’action.'
  },
  es: {
    q: '¿Qué oración está en voz pasiva?',
    h: 'En voz pasiva, el sujeto recibe la acción.',
    x: '«A new planet was discovered» está en voz pasiva porque el sujeto recibe la acción.'
  }
},
{
  e: '🧠',
  q: 'Which word is closest in meaning to “meticulous”?',
  h: 'Think of someone who pays attention to every small detail.',
  o: ['Careless', 'Careful', 'Impatient', 'Confused'],
  a: 1,
  x: 'Meticulous means very careful and attentive to detail.',
  de: {
    q: 'Welches Wort bedeutet ungefähr dasselbe wie „meticulous“?',
    h: 'Denk an jemanden, der auf jedes kleine Detail achtet.',
    x: 'Meticulous bedeutet sehr sorgfältig und aufmerksam.'
  },
  fr: {
    q: 'Quel mot se rapproche le plus du sens de « meticulous » ?',
    h: 'Pense à quelqu’un qui fait attention à chaque petit détail.',
    x: 'Meticulous signifie très soigneux et attentif aux détails.'
  },
  es: {
    q: '¿Qué palabra tiene un significado parecido a «meticulous»?',
    h: 'Piensa en alguien que presta atención a cada pequeño detalle.',
    x: 'Meticulous significa muy cuidadoso y atento a los detalles.'
  }
},
{
  e: '📚',
  q: 'Identify the subordinate clause: “Although it was raining, we played outside.”',
  h: 'A subordinate clause cannot stand alone as a complete sentence.',
  o: [
    'We played outside.',
    'Although it was raining',
    'It was raining.',
    'Played outside'
  ],
  a: 1,
  x: '“Although it was raining” depends on the main clause to complete its meaning.',
  de: {
    q: 'Finde den Nebensatz: „Although it was raining, we played outside.“',
    h: 'Ein Nebensatz kann nicht allein als vollständiger Satz stehen.',
    x: '„Although it was raining“ benötigt den Hauptsatz, um seine Bedeutung zu vervollständigen.'
  },
  fr: {
    q: 'Identifie la proposition subordonnée : « Although it was raining, we played outside. »',
    h: 'Une proposition subordonnée ne peut pas toujours former une phrase complète seule.',
    x: '« Although it was raining » dépend de la proposition principale pour compléter son sens.'
  },
  es: {
    q: 'Identifica la oración subordinada: «Although it was raining, we played outside».',
    h: 'Una oración subordinada no puede funcionar sola como una oración completa.',
    x: '«Although it was raining» depende de la oración principal para completar su significado.'
  }
},
{
  e: '💬',
  q: 'Which sentence uses a semicolon correctly?',
  h: 'A semicolon can connect two closely related independent clauses.',
  o: [
    'I was tired; because I worked late.',
    'The sun was setting; the sky turned orange.',
    'She; went to the shop.',
    'We bought; apples and pears.'
  ],
  a: 1,
  x: 'Both parts are complete sentences that are closely related.',
  de: {
    q: 'Welcher Satz verwendet das Semikolon richtig?',
    h: 'Ein Semikolon kann zwei zusammenhängende Hauptsätze verbinden.',
    x: 'Beide Teile sind vollständige und inhaltlich zusammenhängende Sätze.'
  },
  fr: {
    q: 'Quelle phrase utilise correctement le point-virgule ?',
    h: 'Un point-virgule peut relier deux propositions indépendantes liées.',
    x: 'Les deux parties sont des phrases complètes et étroitement liées.'
  },
  es: {
    q: '¿Qué oración utiliza correctamente el punto y coma?',
    h: 'El punto y coma puede unir dos oraciones independientes relacionadas.',
    x: 'Ambas partes son oraciones completas y están relacionadas.'
  }
},
{
  e: '🌍',
  q: 'Which literary technique gives human qualities to non-human things?',
  h: 'Imagine a sentence such as “The wind whispered.”',
  o: [
    'Alliteration',
    'Personification',
    'Simile',
    'Onomatopoeia'
  ],
  a: 1,
  x: 'Personification gives human characteristics to animals, objects or ideas.',
  de: {
    q: 'Welches Stilmittel gibt Dingen menschliche Eigenschaften?',
    h: 'Denk an einen Satz wie „The wind whispered“.',
    x: 'Personification verleiht Tieren, Gegenständen oder Ideen menschliche Eigenschaften.'
  },
  fr: {
    q: 'Quelle figure de style attribue des qualités humaines aux choses non humaines ?',
    h: 'Imagine une phrase comme « The wind whispered ».',
    x: 'La personnification donne des caractéristiques humaines aux animaux, aux objets ou aux idées.'
  },
  es: {
    q: '¿Qué recurso literario atribuye cualidades humanas a cosas no humanas?',
    h: 'Imagina una frase como «The wind whispered».',
    x: 'La personificación da características humanas a animales, objetos o ideas.'
  }
}
,
{
  e: '📝',
  q: 'Which sentence uses “affect” correctly?',
  h: 'Affect is usually a verb meaning to influence something.',
  o: [
    'The weather can affect my mood.',
    'The affect was very strong.',
    'I felt a strange affect.',
    'She bought an affect.'
  ],
  a: 0,
  x: 'Affect is used as a verb meaning to influence.',
  de: {
    q: 'Welcher Satz verwendet „affect“ richtig?',
    h: 'Affect ist normalerweise ein Verb und bedeutet beeinflussen.',
    x: 'Affect wird hier als Verb im Sinne von beeinflussen verwendet.'
  },
  fr: {
    q: 'Quelle phrase utilise correctement « affect » ?',
    h: 'Affect est généralement un verbe qui signifie influencer.',
    x: 'Affect est utilisé comme un verbe qui signifie influencer.'
  },
  es: {
    q: '¿Qué oración utiliza correctamente «affect»?',
    h: 'Affect suele ser un verbo que significa influir.',
    x: 'Affect se utiliza como verbo y significa influir.'
  }
},
{
  e: '🔎',
  q: 'What is the main purpose of a persuasive text?',
  h: 'Think about what the writer wants the reader to do or believe.',
  o: [
    'To tell a fictional story',
    'To describe a place',
    'To convince the reader',
    'To list random facts'
  ],
  a: 2,
  x: 'A persuasive text aims to convince the reader to agree with an idea or take action.',
  de: {
    q: 'Was ist das Hauptziel eines überzeugenden Textes?',
    h: 'Überlege, was der Autor den Leser tun oder glauben lassen möchte.',
    x: 'Ein überzeugender Text soll den Leser von einer Idee überzeugen oder zum Handeln bewegen.'
  },
  fr: {
    q: 'Quel est le but principal d’un texte persuasif ?',
    h: 'Pense à ce que l’auteur veut que le lecteur fasse ou croie.',
    x: 'Un texte persuasif cherche à convaincre le lecteur d’accepter une idée ou d’agir.'
  },
  es: {
    q: '¿Cuál es el objetivo principal de un texto persuasivo?',
    h: 'Piensa en lo que el escritor quiere que el lector haga o crea.',
    x: 'Un texto persuasivo intenta convencer al lector de aceptar una idea o actuar.'
  }
},
{
  e: '📖',
  q: 'Which sentence contains a relative clause?',
  h: 'A relative clause often begins with who, which or that.',
  o: [
    'The dog barked loudly.',
    'The girl who won the race is my friend.',
    'We went home early.',
    'The sun is shining.'
  ],
  a: 1,
  x: '“Who won the race” gives extra information about the girl.',
  de: {
    q: 'Welcher Satz enthält einen Relativsatz?',
    h: 'Ein Relativsatz beginnt oft mit who, which oder that.',
    x: '„Who won the race“ gibt zusätzliche Informationen über das Mädchen.'
  },
  fr: {
    q: 'Quelle phrase contient une proposition relative ?',
    h: 'Une proposition relative commence souvent par who, which ou that.',
    x: '« Who won the race » donne des informations supplémentaires sur la fille.'
  },
  es: {
    q: '¿Qué oración contiene una cláusula relativa?',
    h: 'Una cláusula relativa suele comenzar con who, which o that.',
    x: '«Who won the race» aporta información adicional sobre la niña.'
  }
},
{
  e: '🧩',
  q: 'What does the idiom “break the ice” mean?',
  h: 'Think about what someone might do at the beginning of a conversation.',
  o: [
    'To damage something frozen',
    'To make people feel more comfortable',
    'To start an argument',
    'To leave a cold place'
  ],
  a: 1,
  x: '“Break the ice” means to make people feel relaxed and comfortable when meeting.',
  de: {
    q: 'Was bedeutet die Redewendung „break the ice“?',
    h: 'Denk daran, was jemand am Anfang eines Gesprächs tun könnte.',
    x: '„Break the ice“ bedeutet, Menschen bei einer Begegnung die Nervosität zu nehmen.'
  },
  fr: {
    q: 'Que signifie l’expression « break the ice » ?',
    h: 'Pense à ce que quelqu’un pourrait faire au début d’une conversation.',
    x: '« Break the ice » signifie mettre les gens à l’aise lors d’une rencontre.'
  },
  es: {
    q: '¿Qué significa la expresión «break the ice»?',
    h: 'Piensa en lo que alguien podría hacer al comenzar una conversación.',
    x: '«Break the ice» significa hacer que las personas se sientan cómodas al conocerse.'
  }
},
{
  e: '🏆',
  q: 'Which sentence uses the correct conditional form?',
  h: 'Think about an imaginary situation and its possible result.',
  o: [
    'If I was a bird, I will fly.',
    'If I were a bird, I would fly.',
    'If I am a bird, I would flew.',
    'If I be a bird, I fly.'
  ],
  a: 1,
  x: '“If I were a bird, I would fly” correctly describes an imaginary situation.',
  de: {
    q: 'Welcher Satz verwendet die richtige Bedingungsform?',
    h: 'Denk an eine vorgestellte Situation und ihr mögliches Ergebnis.',
    x: '„If I were a bird, I would fly“ beschreibt richtig eine vorgestellte Situation.'
  },
  fr: {
    q: 'Quelle phrase utilise correctement la forme conditionnelle ?',
    h: 'Pense à une situation imaginaire et à son résultat possible.',
    x: '« If I were a bird, I would fly » décrit correctement une situation imaginaire.'
  },
  es: {
    q: '¿Qué oración utiliza correctamente la forma condicional?',
    h: 'Piensa en una situación imaginaria y su posible resultado.',
    x: '«If I were a bird, I would fly» describe correctamente una situación imaginaria.'
  }
}   
 ]
  
  }
};

const words = {
  en: {
    lesson: { maths: 'Number explorers', english: 'Word wizards' },
    mission: { maths: 'MATHS MISSION', english: 'ENGLISH MISSION' },
    hint: 'Choose the best answer.',
    correct: 'Brilliant! That is correct. ⭐',
    wrong: 'Not quite — try another answer. You can do it!',
    next: 'Next question →',
    finish: 'See my results',
    complete: 'Adventure complete!',
    try: 'Play again ↻',
    correctCount: 'correct answers',
    streak: 'in a row',
    coach: 'You’ve got this!',
    coachText: 'Take your time. Learning is an adventure, and every try helps your brain grow.',
    earned: 'stars',
    great: 'Fantastic effort! Keep exploring and growing.'
  },

  de: {
    lesson: { maths: 'Zahlen-Entdecker', english: 'Wort-Zauberer' },
    mission: { maths: 'MATHE-MISSION', english: 'ENGLISCH-MISSION' },
    hint: 'Wähle die beste Antwort.',
    correct: 'Super! Das ist richtig. ⭐',
    wrong: 'Noch nicht ganz – versuche es noch einmal!',
    next: 'Nächste Frage →',
    finish: 'Ergebnis ansehen',
    complete: 'Abenteuer geschafft!',
    try: 'Noch einmal spielen ↻',
    correctCount: 'richtige Antworten',
    streak: 'hintereinander',
    coach: 'Du schaffst das!',
    coachText: 'Lass dir Zeit. Lernen ist ein Abenteuer und jeder Versuch macht dich stärker.',
    earned: 'Sterne',
    great: 'Toll gemacht! Entdecke weiter und wachse.'
  },

  fr: {
    lesson: { maths: 'Explorateurs des nombres', english: 'Magiciens des mots' },
    mission: { maths: 'MISSION MATHS', english: 'MISSION FRANÇAIS' },
    hint: 'Choisis la meilleure réponse.',
    correct: 'Bravo ! C’est correct. ⭐',
    wrong: 'Pas tout à fait – essaie encore !',
    next: 'Question suivante →',
    finish: 'Voir mes résultats',
    complete: 'Aventure terminée !',
    try: 'Rejouer ↻',
    correctCount: 'bonnes réponses',
    streak: 'de suite',
    coach: 'Tu peux le faire !',
    coachText: 'Prends ton temps. Apprendre est une aventure !',
    earned: 'étoiles',
    great: 'Excellent travail ! Continue à explorer.'
  },

  es: {
    lesson: { maths: 'Exploradores de números', english: 'Magos de palabras' },
    mission: { maths: 'MISIÓN MATEMÁTICAS', english: 'MISIÓN ESPAÑOL' },
    hint: 'Elige la mejor respuesta.',
    correct: '¡Genial! Es correcto. ⭐',
    wrong: 'No del todo. ¡Inténtalo otra vez!',
    next: 'Siguiente pregunta →',
    finish: 'Ver mis resultados',
    complete: '¡Aventura completada!',
    try: 'Jugar otra vez ↻',
    correctCount: 'respuestas correctas',
    streak: 'seguidas',
    coach: '¡Tú puedes!',
    coachText: 'Tómate tu tiempo. ¡Aprender es una aventura!',
    earned: 'estrellas',
    great: '¡Excelente trabajo! Sigue explorando.'
  }
};
let lang='en',level='middle',subject='maths',questions=[],index=0,score=0,correct=0,streak=0,answered=false;
const ageLevels = {
  '3-5': 'young',
  '6-8': 'middle',
  '9-12': 'older'
};

level = ageLevels[activeChildAge] || 'middle';
const $=id=>document.getElementById(id);const params=new URLSearchParams(location.search);if(['maths','english'].includes(params.get('subject')))subject=params.get('subject');$('subjectSelect').value=subject;
function t(k){return words[lang][k]}
function start() {
  const questionBank = bank?.[subject]?.[level] || [];

  // Make a shuffled copy of the question bank
  const shuffledQuestions = [...questionBank];

  // Randomise the order (Fisher-Yates shuffle)
  for (let i = shuffledQuestions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffledQuestions[i], shuffledQuestions[j]] =
      [shuffledQuestions[j], shuffledQuestions[i]];
  }

  // Select five different questions
  questions = shuffledQuestions.slice(0, 5);

  index = 0;
  score = 0;
  correct = 0;
  streak = 0;
  answered = false;

  $('score').textContent = 0;
  $('correctCount').textContent = 0;
  $('streakCount').textContent = 0;

  $('resultPanel').hidden = true;
  $('playLayout')?.removeAttribute('hidden');

  $('lessonLabel').textContent = t('mission')[subject];
  $('lessonTitle').textContent = t('lesson')[subject];

  if (!questions.length) {
    $('questionText').textContent =
      'No questions found. Please check the selected subject and age group.';

    $('questionHint').textContent = '';
    $('options').innerHTML = '';
    $('questionEmoji').textContent = '🔧';

    console.error('BrightSteps question bank error:', {
      subject,
      level,
      availableSubjects: Object.keys(bank),
      availableLevels: bank[subject]
        ? Object.keys(bank[subject])
        : []
    });

    return;
  }

  render();
}


function render() {
  answered = false;

  const q = questions[index];

  if (!q) {
    console.error('BrightSteps: Question not found', {
      subject, level, index, questions
    });
    return;
  }

  $('questionCount').textContent =
    `${index + 1} / ${questions.length}`;

  $('progressFill').style.width =
    `${(index + 1) / questions.length * 100}%`;

  $('questionEmoji').textContent = q.e;

  // Get translated question content
  const translated = q[lang] || q;

  // Use translated options if available,
  // otherwise use the original English options
  const options = Array.isArray(translated.o)
    ? translated.o
    : q.o;

  $('questionText').textContent = translated.q;
  $('questionHint').textContent = translated.h;

  $('feedback').textContent = '';
  $('feedback').className = 'game-feedback';

  $('nextButton').disabled = true;
  $('nextButton').textContent =
    index === questions.length - 1 ? t('finish') : t('next');

  $('options').innerHTML = '';

  if (!Array.isArray(options)) {
    console.error('BrightSteps: Answer options are missing', q);
    return;
  }

  options.forEach((v, i) => {
    const b = document.createElement('button');

    b.className = 'answer-option';
    b.textContent = v;

    b.addEventListener('click', () => choose(i, b));

    $('options').appendChild(b);
  });
}

// BRIGHTSTEPS SOUND EFFECTS
let audioContext;

function playSound(type) {
  try {
    audioContext = audioContext ||
      new (window.AudioContext || window.webkitAudioContext)();

    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    const sounds = {
      correct: [523.25, 659.25, 783.99],
      wrong: [220, 180],
      victory: [523.25, 659.25, 783.99, 1046.5]
    };

    const notes = sounds[type];
    if (!notes) return;

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;

      gain.gain.setValueAtTime(
        0.0001,
        audioContext.currentTime + index * 0.13
      );

      gain.gain.exponentialRampToValueAtTime(
        0.12,
        audioContext.currentTime + index * 0.13 + 0.02
      );

      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + index * 0.13 + 0.18
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start(audioContext.currentTime + index * 0.13);
      oscillator.stop(audioContext.currentTime + index * 0.13 + 0.2);
    });
  } catch (error) {
    console.warn('Sound effects unavailable:', error);
  }
}

function choose(i, button) {
  if (answered) return;

  const q = questions[index];

  if (i === q.a) {
    answered = true;
    playSound('correct');
    score += 10;
    correct++;
    streak++;

    $('score').textContent = score;
    $('correctCount').textContent = correct;
    $('streakCount').textContent = streak;

    button.classList.add('correct');
const translated = q[lang] || q;
const options = translated.o || q.o;

$('feedback').textContent =
  `🎉 ${t('correct')} ${translated.x}`;
    $('feedback').className = 'game-feedback';

    // Celebrate the correct answer
    button.animate([
      { transform: 'scale(1)' },
      { transform: 'scale(1.12) rotate(-3deg)' },
      { transform: 'scale(1) rotate(0deg)' }
    ], {
      duration: 450,
      easing: 'ease-out'
    });

    // Create a floating star
    if (getComputedStyle(button).position === 'static') {
      button.style.position = 'relative';
    }

    const star = document.createElement('span');
    star.textContent = '⭐';
    star.style.position = 'absolute';
    star.style.left = '50%';
    star.style.top = '0';
    star.style.fontSize = '28px';
    star.style.pointerEvents = 'none';
    star.style.zIndex = '10';

    button.appendChild(star);

    const starAnimation = star.animate([
      {
        transform: 'translate(-50%, 0) scale(.5)',
        opacity: 1
      },
      {
        transform: 'translate(-50%, -65px) scale(1.5)',
        opacity: 0
      }
    ], {
      duration: 900,
      easing: 'ease-out'
    });

    starAnimation.onfinish = () => star.remove();

    // Disable other answers
    $('options').querySelectorAll('button').forEach(b => {
      b.disabled = true;
    });

    $('nextButton').disabled = false;

    // Celebrate the feedback message
    $('feedback').animate([
      { transform: 'scale(.9)', opacity: .5 },
      { transform: 'scale(1.08)', opacity: 1 },
      { transform: 'scale(1)', opacity: 1 }
    ], {
      duration: 450
    });

  } else {
    playSound('wrong');
    streak = 0;
    $('streakCount').textContent = 0;

    button.classList.add('incorrect');
    button.disabled = true;

    $('feedback').textContent = `💜 ${t('wrong')}`;
    $('feedback').className = 'game-feedback try-again';

    // Gentle shake for an incorrect answer
    button.animate([
      { transform: 'translateX(0)' },
      { transform: 'translateX(-7px)' },
      { transform: 'translateX(7px)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(0)' }
    ], {
      duration: 350
    });
  }
}

let resultSaved = false;
let savingResult = false;


async function finish() {
  $('playLayout').hidden = true;
  $('resultPanel').hidden = false;

  // Play victory music
  playSound('victory');

  // Display final result
  $('resultTitle').textContent = '🏆 ' + t('complete');

  $('resultText').textContent =
    `🎉 ${correct} / ${questions.length} ${t('correctCount')}. ` +
    `${t('great')} You earned ${score} ${t('earned')}.`;

  $('resultStars').textContent =
    '⭐ '.repeat(Math.max(1, Math.ceil(correct / 2)));

  // Animate the victory stars
  $('resultStars').animate([
    { transform: 'scale(.5)', opacity: .3 },
    { transform: 'scale(1.3)', opacity: 1 },
    { transform: 'scale(1)', opacity: 1 }
  ], {
    duration: 900,
    easing: 'ease-out'
  });

  // Scroll to celebration
  $('resultPanel').scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });

  // Prevent duplicate saves
  if (resultSaved || savingResult) return;

  savingResult = true;

  try {
    const { data: { user }, error: authError } =
      await supabase.auth.getUser();

    if (authError || !user) {
      throw new Error(
        'Your parent session has expired. Please log in again.'
      );
    }

    const { error } = await supabase
      .from('learning_progress')
      .insert({
        child_id: activeChildId,
        subject: subject === 'maths' ? 'Maths' : 'English',
        activity_key: `${subject}-${level}`,
        score: correct,
        total_questions: questions.length
      });

    if (error) throw error;

    resultSaved = true;

    $('resultText').textContent +=
      ` 🌟 Result saved for ${activeChildName}!`;

    // Extra celebration for a perfect score
    if (correct === questions.length) {
      $('resultTitle').textContent = '🌟 PERFECT SCORE! 🌟';
      $('resultText').textContent +=
        ' 🥇 Amazing work! You answered every question correctly!';
    }

  } catch (error) {
    $('resultText').textContent +=
      ` ⚠️ Result could not be saved: ${error.message}`;

  } finally {
    savingResult = false;
  }
}


$('gameLanguage').addEventListener('change', e => {
  lang = e.target.value;

  // Update game headings
  $('coachTitle').textContent = t('coach');
  $('coachText').textContent = t('coachText');
  $('lessonLabel').textContent = t('mission')[subject];
  $('lessonTitle').textContent = t('lesson')[subject];

  // Refresh translated question, hint and answers
  render();
});

$('nextButton').addEventListener('click', () => {
  if (index < questions.length - 1) {
    index++;
    render();
  } else {
    finish();
  }
});

$('restartButton').addEventListener('click', () => {
  $('playLayout').hidden = false;
  start();
});

$('ageSelect').addEventListener('change', e => {
  level = e.target.value;
  start();
});

$('subjectSelect').addEventListener('change', e => {
  subject = e.target.value;
  history.replaceState(
    null,
    '',
    `games.html?subject=${subject}`
  );
  start();
});

// Load the first game when the page opens
$('coachTitle').textContent = t('coach');
$('coachText').textContent = t('coachText');
start();
