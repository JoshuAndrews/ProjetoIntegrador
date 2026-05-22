export const PHASES = [
  {
    id: 1,
    title: 'Variáveis',
    desc: 'Armazenar valores',
    color: '#7fff7f',
    explanation: {
      title: 'O que é uma variável?',
      items: [
        {
          type: 'p',
          text: 'Uma variável é como uma caixinha que guarda um valor na memória do computador.',
        },
        { type: 'p', text: 'Em Python, você cria assim:' },
        { type: 'pre', text: 'nome = "João"\nidade = 25' },
        {
          type: 'p',
          text: 'O nome à esquerda é o nome da variável, o valor à direita é o que ela guarda.',
        },
      ],
    },
    exercises: [
      {
        question: "Defina uma variável chamada 'mensagem' com o valor 'Olá'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
            ],
          },
        ],
        correct: { s0: 'mensagem', s1: '=', s2: "'Olá'" },
        tokens: [
          { text: 'mensagem', type: 'var' },
          { text: '=', type: 'op' },
          { text: "'Olá'", type: 'str' },
          { text: '67', type: 'num' },
          { text: 'preço', type: 'var' },
          { text: 'idade', type: 'var' },
        ],
      },
      {
        question: "Defina uma variável 'idade' com o valor 25",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
            ],
          },
        ],
        correct: { s0: 'idade', s1: '=', s2: '25' },
        tokens: [
          { text: 'idade', type: 'var' },
          { text: '=', type: 'op' },
          { text: '25', type: 'num' },
          { text: 'nome', type: 'var' },
          { text: 'True', type: 'kw' },
          { text: 'altura', type: 'var' },
        ],
      },
      {
        question: "Crie uma variável 'nome' com o valor 'João'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
            ],
          },
        ],
        correct: { s0: 'nome', s1: '=', s2: "'João'" },
        tokens: [
          { text: 'nome', type: 'var' },
          { text: '=', type: 'op' },
          { text: "'João'", type: 'str' },
          { text: 'idade', type: 'var' },
          { text: '25', type: 'num' },
          { text: 'mensagem', type: 'var' },
        ],
      },
      {
        question: "Defina 'altura' como 1.75",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
            ],
          },
        ],
        correct: { s0: 'altura', s1: '=', s2: '1.75' },
        tokens: [
          { text: 'altura', type: 'var' },
          { text: '=', type: 'op' },
          { text: '1.75', type: 'num' },
          { text: 'peso', type: 'var' },
          { text: '60', type: 'num' },
          { text: 'imc', type: 'var' },
        ],
      },
      {
        question: "Crie 'ativo' com valor booleano True",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
            ],
          },
        ],
        correct: { s0: 'ativo', s1: '=', s2: 'True' },
        tokens: [
          { text: 'ativo', type: 'var' },
          { text: '=', type: 'op' },
          { text: 'True', type: 'kw' },
          { text: '1', type: 'num' },
          { text: 'False', type: 'kw' },
          { text: '0', type: 'num' },
        ],
      },
    ],
  },
  {
    id: 2,
    title: 'Print',
    desc: 'Exibir na tela',
    color: '#ffaa44',
    explanation: {
      title: 'O que é o print?',
      items: [
        {
          type: 'p',
          text: "O print exibe informações na tela — como mandar o computador 'falar' algo.",
        },
        { type: 'pre', text: 'print("Olá, mundo!")' },
        { type: 'p', text: 'Ou o valor de uma variável:' },
        { type: 'pre', text: 'mensagem = "Olá"\nprint(mensagem)' },
        { type: 'p', text: 'Ou combine com f-string:' },
        { type: 'pre', text: 'nome = "João"\nprint(f"Olá, {nome}")' },
      ],
    },
    exercises: [
      {
        question: "Imprima a palavra 'Olá' diretamente na tela",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'static', text: '(' },
              { kind: 'slot', key: 's1' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: { s0: 'print', s1: "'Olá'" },
        tokens: [
          { text: 'print', type: 'fn' },
          { text: "'Olá'", type: 'str' },
          { text: 'input', type: 'fn' },
          { text: "'Tchau'", type: 'str' },
        ],
      },
      {
        question: "Imprima a string 'Hello World'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'static', text: '(' },
              { kind: 'slot', key: 's1' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: { s0: 'print', s1: "'Hello World'" },
        tokens: [
          { text: 'print', type: 'fn' },
          { text: "'Hello World'", type: 'str' },
          { text: 'input', type: 'fn' },
          { text: "'Hello'", type: 'str' },
        ],
      },
      {
        question: "Imprima o valor da variável 'mensagem'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'static', text: '(' },
              { kind: 'slot', key: 's1' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: { s0: 'print', s1: 'mensagem' },
        tokens: [
          { text: 'print', type: 'fn' },
          { text: 'mensagem', type: 'var' },
          { text: 'input', type: 'fn' },
          { text: "'mensagem'", type: 'str' },
        ],
      },
      {
        question: "Use f-string para imprimir 'Olá, {nome}'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'static', text: '(' },
              { kind: 'slot', key: 's1' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: { s0: 'print', s1: "f'Olá, {nome}'" },
        tokens: [
          { text: 'print', type: 'fn' },
          { text: "f'Olá, {nome}'", type: 'fstr' },
          { text: 'input', type: 'fn' },
          { text: "'Olá, nome'", type: 'str' },
        ],
      },
    ],
  },
  {
    id: 3,
    title: 'Condições',
    desc: 'Decisões com if/else',
    color: '#ff6688',
    explanation: {
      title: 'O que são condições?',
      items: [
        { type: 'p', text: 'Condições permitem que o programa tome decisões.' },
        { type: 'pre', text: 'if idade > 18:\n    print("Maior de idade")' },
        { type: 'p', text: 'Com else:' },
        {
          type: 'pre',
          text: 'if idade > 18:\n    print("Maior")\nelse:\n    print("Menor")',
        },
        { type: 'p', text: 'Lembre do : no final e da indentação!' },
      ],
    },
    exercises: [
      {
        question: "Se 'idade' for maior que 18, imprima 'Maior'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
              { kind: 'slot', key: 's3' },
              { kind: 'static', text: ':' },
            ],
          },
          {
            indent: true,
            parts: [
              { kind: 'static', text: 'print(' },
              { kind: 'slot', key: 's4' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: { s0: 'if', s1: 'idade', s2: '>', s3: '18', s4: "'Maior'" },
        tokens: [
          { text: 'if', type: 'kw' },
          { text: 'idade', type: 'var' },
          { text: '>', type: 'op' },
          { text: '18', type: 'num' },
          { text: "'Maior'", type: 'str' },
          { text: 'else', type: 'kw' },
          { text: '<', type: 'op' },
          { text: "'Menor'", type: 'str' },
        ],
      },
      {
        question: "Se 'nota' for menor que 5, imprima 'Reprovado'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
              { kind: 'slot', key: 's3' },
              { kind: 'static', text: ':' },
            ],
          },
          {
            indent: true,
            parts: [
              { kind: 'static', text: 'print(' },
              { kind: 'slot', key: 's4' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: { s0: 'if', s1: 'nota', s2: '<', s3: '5', s4: "'Reprovado'" },
        tokens: [
          { text: 'if', type: 'kw' },
          { text: 'nota', type: 'var' },
          { text: '<', type: 'op' },
          { text: '5', type: 'num' },
          { text: "'Reprovado'", type: 'str' },
          { text: '>', type: 'op' },
          { text: '10', type: 'num' },
          { text: "'Aprovado'", type: 'str' },
        ],
      },
      {
        question: "Se 'nome' for igual a 'João', imprima 'Olá João'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
              { kind: 'slot', key: 's3' },
              { kind: 'static', text: ':' },
            ],
          },
          {
            indent: true,
            parts: [
              { kind: 'static', text: 'print(' },
              { kind: 'slot', key: 's4' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: { s0: 'if', s1: 'nome', s2: '==', s3: "'João'", s4: "'Olá João'" },
        tokens: [
          { text: 'if', type: 'kw' },
          { text: 'nome', type: 'var' },
          { text: '==', type: 'op' },
          { text: "'João'", type: 'str' },
          { text: "'Olá João'", type: 'str' },
          { text: '!=', type: 'op' },
          { text: "'Maria'", type: 'str' },
          { text: "'Olá Maria'", type: 'str' },
        ],
      },
      {
        question: "Se 'saldo' for maior que 0: imprima 'Positivo', senão imprima 'Negativo'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
              { kind: 'slot', key: 's3' },
              { kind: 'static', text: ':' },
            ],
          },
          {
            indent: true,
            parts: [
              { kind: 'static', text: 'print(' },
              { kind: 'slot', key: 's4' },
              { kind: 'static', text: ')' },
            ],
          },
          {
            indent: false,
            parts: [{ kind: 'slot', key: 's5' }, { kind: 'static', text: ':' }],
          },
          {
            indent: true,
            parts: [
              { kind: 'static', text: 'print(' },
              { kind: 'slot', key: 's6' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: {
          s0: 'if',
          s1: 'saldo',
          s2: '>',
          s3: '0',
          s4: "'Positivo'",
          s5: 'else',
          s6: "'Negativo'",
        },
        tokens: [
          { text: 'if', type: 'kw' },
          { text: 'saldo', type: 'var' },
          { text: '>', type: 'op' },
          { text: '0', type: 'num' },
          { text: "'Positivo'", type: 'str' },
          { text: 'else', type: 'kw' },
          { text: "'Negativo'", type: 'str' },
          { text: '==', type: 'op' },
          { text: '<', type: 'op' },
          { text: "'Neutro'", type: 'str' },
        ],
      },
      {
        question: "Se 'ativo' for igual a True: imprima 'Ligado', senão imprima 'Desligado'",
        lines: [
          {
            indent: false,
            parts: [
              { kind: 'slot', key: 's0' },
              { kind: 'slot', key: 's1' },
              { kind: 'slot', key: 's2' },
              { kind: 'slot', key: 's3' },
              { kind: 'static', text: ':' },
            ],
          },
          {
            indent: true,
            parts: [
              { kind: 'static', text: 'print(' },
              { kind: 'slot', key: 's4' },
              { kind: 'static', text: ')' },
            ],
          },
          {
            indent: false,
            parts: [{ kind: 'slot', key: 's5' }, { kind: 'static', text: ':' }],
          },
          {
            indent: true,
            parts: [
              { kind: 'static', text: 'print(' },
              { kind: 'slot', key: 's6' },
              { kind: 'static', text: ')' },
            ],
          },
        ],
        correct: {
          s0: 'if',
          s1: 'ativo',
          s2: '==',
          s3: 'True',
          s4: "'Ligado'",
          s5: 'else',
          s6: "'Desligado'",
        },
        tokens: [
          { text: 'if', type: 'kw' },
          { text: 'ativo', type: 'var' },
          { text: '==', type: 'op' },
          { text: 'True', type: 'kw' },
          { text: "'Ligado'", type: 'str' },
          { text: 'else', type: 'kw' },
          { text: "'Desligado'", type: 'str' },
          { text: '!=', type: 'op' },
          { text: 'False', type: 'kw' },
          { text: "'Neutro'", type: 'str' },
        ],
      },
    ],
  },
];

export function getPhase(id) {
  return PHASES.find((p) => p.id === id);
}
