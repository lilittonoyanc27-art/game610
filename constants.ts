import { Level } from './types';

export const LEVELS: Level[] = [
  {
    id: 1,
    title: 'Գույներ և Նախադասություններ',
    description: 'Ինչպես օգտագործել գույները նախադասությունների մեջ',
    exercises: [
      { 
        id: '1-1', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'El cielo es ___ (կապույտ):', 
        target: 'azul', 
        choices: ['azul', 'azula', 'azules'], 
        audioText: 'El cielo es azul', 
        translation: 'Երկինքը կապույտ է:',
        explanation: 'Azul-ը նշանակում է կապույտ: Այն բաղաձայնով վերջացող ածական է, ուստի նույնն է երկու սեռերի համար:'
      },
      { 
        id: '1-2', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'La manzana es ___ (կարմիր):', 
        target: 'roja', 
        choices: ['roja', 'rojo', 'rojas'], 
        audioText: 'La manzana es roja', 
        translation: 'Խնձորը կարմիր է:',
        explanation: 'Քանի որ La manzana-ն իգական սեռի է, Rojo-ն դառնում է Roja:'
      },
      { 
        id: '1-3', 
        type: 'SCRAMBLE', 
        instruction: 'Կազմեք նախադասությունը', 
        prompt: 'Հացը սպիտակ է', 
        target: 'El pan es blanco', 
        scrambledWords: ['pan', 'es', 'El', 'blanco'], 
        audioText: 'El pan es blanco', 
        translation: 'Հացը սպիտակ է:',
        explanation: 'El pan-ը արական սեռի է, ուստի Blanco-ն պահպանում է իր -o վերջավորությունը:'
      },
      { 
        id: '1-4', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'El sol es ___ (դեղին):', 
        target: 'amarillo', 
        choices: ['amarillo', 'amarilla', 'amarillos'], 
        audioText: 'El sol es amarillo', 
        translation: 'Արևը դեղին է:',
        explanation: 'Amarillo նշանակում է դեղին: Այն համապատասխանում է արական սեռի El sol-ին:'
      },
      { 
        id: '1-5', 
        type: 'SCRAMBLE', 
        instruction: 'Կազմեք նախադասությունը', 
        prompt: 'Խոտը կանաչ է', 
        target: 'La hierba es verde', 
        scrambledWords: ['hierba', 'es', 'La', 'verde'], 
        audioText: 'La hierba es verde', 
        translation: 'Խոտը կանաչ է:',
        explanation: 'Verde-ն վերջանում է -e-ով, ուստի այն չի փոխվում ըստ սեռի:'
      }
    ]
  },
  {
    id: 2,
    title: 'Ածականներ և Նկարագրություններ',
    description: 'Առարկաների և մարդկանց նկարագրություն նախադասություններով',
    exercises: [
      { 
        id: '2-1', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'La casa es ___ (մեծ):', 
        target: 'grande', 
        choices: ['grande', 'grando', 'granda'], 
        audioText: 'La casa es grande', 
        translation: 'Տունը մեծ է:',
        explanation: 'Grande-ն նշանակում է մեծ: Այն նույնն է թե՛ արական, թե՛ իգական սեռի համար:'
      },
      { 
        id: '2-2', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'El niño es ___ (խելացի):', 
        target: 'inteligente', 
        choices: ['inteligente', 'inteligenta', 'inteligentos'], 
        audioText: 'El niño es inteligente', 
        translation: 'Տղան խելացի է:',
        explanation: 'Inteligente ածականը նույնպես չի փոխվում ըստ սեռի:'
      },
      { 
        id: '2-3', 
        type: 'SCRAMBLE', 
        instruction: 'Կազմեք նախադասությունը', 
        prompt: 'Աղջիկը գեղեցիկ է', 
        target: 'La niña es bonita', 
        scrambledWords: ['niña', 'es', 'La', 'bonita'], 
        audioText: 'La niña es bonita', 
        translation: 'Աղջիկը գեղեցիկ է:',
        explanation: 'Bonita-ն Bonito ածականի իգական ձևն է:'
      },
      { 
        id: '2-4', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'El libro es ___ (նոր):', 
        target: 'nuevo', 
        choices: ['nuevo', 'nueva', 'nuevos'], 
        audioText: 'El libro es nuevo', 
        translation: 'Գիրքը նոր է:',
        explanation: 'Nuevo-ն համապատասխանում է արական սեռի El libro-ին:'
      },
      { 
        id: '2-5', 
        type: 'SCRAMBLE', 
        instruction: 'Կազմեք նախադասությունը', 
        prompt: 'Մեքենան արագ է', 
        target: 'El coche es rápido', 
        scrambledWords: ['coche', 'es', 'El', 'rápido'], 
        audioText: 'El coche es rápido', 
        translation: 'Մեքենան արագ է:',
        explanation: 'Rápido նշանակում է արագ:'
      }
    ]
  },
  {
    id: 3,
    title: 'Հակառակ իմաստներ',
    description: 'Նկարագրեք հակադիր հատկանիշները',
    exercises: [
      { 
        id: '3-1', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'El elefante es grande, el ratón es ___ (փոքր):', 
        target: 'pequeño', 
        choices: ['pequeño', 'pequeña', 'grande'], 
        audioText: 'El elefante es grande, el ratón es pequeño', 
        translation: 'Փղը մեծ է, մուկը փոքր է:',
        explanation: 'Pequeño-ն Grande-ի հակառակն է արական սեռի համար:'
      },
      { 
        id: '3-2', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'La sopa está caliente, el helado está ___ (սառը):', 
        target: 'frío', 
        choices: ['frío', 'fría', 'caliente'], 
        audioText: 'La sopa está caliente, el helado está frío', 
        translation: 'Ապուրը տաք է, պաղպաղակը սառը է:',
        explanation: 'Frío նշանակում է սառը կամ սառն:'
      },
      { 
        id: '3-3', 
        type: 'SCRAMBLE', 
        instruction: 'Կազմեք նախադասությունը', 
        prompt: 'Այսօր ես երջանիկ եմ', 
        target: 'Hoy estoy feliz', 
        scrambledWords: ['Hoy', 'estoy', 'feliz'], 
        audioText: 'Hoy estoy feliz', 
        translation: 'Այսօր ես երջանիկ եմ:',
        explanation: 'Feliz նշանակում է երջանիկ: Այն նույնն է երկու սեռերի համար:'
      },
      { 
        id: '3-4', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'El examen es ___ (դժվար):', 
        target: 'difícil', 
        choices: ['difícil', 'fácil', 'bueno'], 
        audioText: 'El examen es difícil', 
        translation: 'Քննությունը դժվար է:',
        explanation: 'Difícil նշանակում է դժվար: Այն բաղաձայնով վերջացող ածական է:'
      },
      { 
        id: '3-5', 
        type: 'SCRAMBLE', 
        instruction: 'Կազմեք նախադասությունը', 
        prompt: 'Իմ շունը բարի է', 
        target: 'Mi perro es bueno', 
        scrambledWords: ['perro', 'es', 'Mi', 'bueno'], 
        audioText: 'Mi perro es bueno', 
        translation: 'Իմ շունը բարի է:',
        explanation: 'Bueno նշանակում է բարի կամ լավ:'
      }
    ]
  },
  {
    id: 4,
    title: 'Համապատասխանեցում և Գույներ',
    description: 'Ավելի բարդ նախադասություններ գույների հետ',
    exercises: [
      { 
        id: '4-1', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'La noche es ___ (սև):', 
        target: 'negra', 
        choices: ['negra', 'negro', 'oscura'], 
        audioText: 'La noche es negra', 
        translation: 'Գիշերը սև է:',
        explanation: 'La noche-ն իգական է, ուստի Negro-ն դառնում է Negra:'
      },
      { 
        id: '4-2', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'El gato es ___ (գորշ/մոխրագույն):', 
        target: 'gris', 
        choices: ['gris', 'grises', 'negro'], 
        audioText: 'El gato es gris', 
        translation: 'Կատուն մոխրագույն է:',
        explanation: 'Gris նշանակում է մոխրագույն: Այն նույնն է երկու սեռերի համար:'
      },
      { 
        id: '4-3', 
        type: 'SCRAMBLE', 
        instruction: 'Կազմեք նախադասությունը', 
        prompt: 'Ծաղիկը վարդագույն է', 
        target: 'La flor es rosa', 
        scrambledWords: ['flor', 'es', 'La', 'rosa'], 
        audioText: 'La flor es rosa', 
        translation: 'Ծաղիկը վարդագույն է:',
        explanation: 'Rosa նշանակում է վարդագույն:'
      },
      { 
        id: '4-4', 
        type: 'FILL', 
        instruction: 'Լրացրեք բաց թողնված տեղը', 
        prompt: 'La naranja es ___ (նարնջագույն):', 
        target: 'naranja', 
        choices: ['naranja', 'naranjo', 'amarilla'], 
        audioText: 'La naranja es naranja', 
        translation: 'Նարինջը նարնջագույն է:',
        explanation: 'Naranja-ն նշանակում է և՛ նարինջ (միրգ), և՛ նարնջագույն:'
      },
      { 
        id: '4-5', 
        type: 'MATCH', 
        instruction: 'Հիշեք գույները', 
        prompt: 'Marrón', 
        target: '', 
        translation: 'Շագանակագույն', 
        explanation: 'Marrón նշանակում է շագանակագույն:' 
      }
    ]
  }
];

export const VOCABULARY = [
  { id: 'v1', es: 'Rojo', hy: 'Կարմիր' },
  { id: 'v2', es: 'Azul', hy: 'Կապույտ' },
  { id: 'v3', es: 'Verde', hy: 'Կանաչ' },
  { id: 'v4', es: 'Grande', hy: 'Մեծ' },
  { id: 'v5', es: 'Pequeño', hy: 'Փոքր' },
];
