// Dados das classes – Avaliação de Transição MSC 2026 (extraídos dos manuais)
const CLASSES = [
 {
  "nome": "Amigo",
  "idade": "10 anos · 5.ª classe",
  "cor": "#0A4185",
  "g1": [
   {
    "ref": "Geral 3",
    "item": "Voto e Lei",
    "pede": "Recitar os dois e explicar um ponto da Lei."
   },
   {
    "ref": "D. Esp. 1",
    "item": "Livros do AT",
    "pede": "Dizer as 5 divisões e encontrar na Bíblia um livro indicado."
   },
   {
    "ref": "D. Esp. 3",
    "item": "Salmo 23 ou 46",
    "pede": "Recitar o salmo escolhido e explicar o que significa."
   },
   {
    "ref": "Servir 2",
    "item": "Bom cidadão",
    "pede": "Dar 2 exemplos de bom cidadão em casa e 2 na escola."
   },
   {
    "ref": "Amizade 1",
    "item": "Um bom amigo",
    "pede": "Dizer 5 qualidades de um bom amigo e um caso de «regra de ouro»."
   },
   {
    "ref": "Amizade 2",
    "item": "Boas maneiras à mesa",
    "pede": "Demonstrar ou explicar 4 regras de boas maneiras."
   },
   {
    "ref": "Amizade 3",
    "item": "Hino nacional",
    "pede": "Cantar ou recitar e explicar o significado."
   },
   {
    "ref": "Saúde 1",
    "item": "Daniel 1:8",
    "pede": "Recitar e explicar a temperança na vida de Daniel."
   },
   {
    "ref": "Saúde 2",
    "item": "Alimentação saudável",
    "pede": "Nomear os grupos alimentares, com um exemplo de cada."
   },
   {
    "ref": "Natureza 2",
    "item": "Água e abrigo",
    "pede": "2 formas de purificar a água; como montar um abrigo."
   },
   {
    "ref": "Ar livre 1",
    "item": "Nós",
    "pede": "Atar 4 dos 8 nós e dizer para que serve cada um."
   },
   {
    "ref": "Ar livre 4",
    "item": "Tenda",
    "pede": "Montar (ou explicar) a tenda e preparar a cama."
   },
   {
    "ref": "Ar livre 5",
    "item": "Caminhada",
    "pede": "5 regras de caminhada e o que fazer quando perdido."
   }
  ],
  "g2": [
   "2 horas de amizade a alguém necessitado (Servir 1)",
   "Caminhada de 3 horas ou 8 km (Liderança 1)",
   "Acampamento de pernoita (Ar livre 2)",
   "Trilho de 2 km com sinais de pista (Ar livre 6)",
   "Natação Principiante I (Saúde 3)"
  ],
  "mistos": [
   "Membro ativo: quota e 75 % de presenças",
   "Gemas Bíblicas 2026",
   "Leitura de O Caminho Feliz",
   "Primeiros Escritos com os pais",
   "Especialidade de Natureza",
   "Especialidade de Artes e Hab. Manuais",
   "Teste de Segurança Geral (≥ 75 %)"
  ]
 },
 {
  "nome": "Companheiro",
  "idade": "11 anos · 6.ª classe",
  "cor": "#C42B22",
  "g1": [
   {
    "ref": "Geral 3",
    "item": "Voto dos Desbravadores",
    "pede": "Explicar o significado de cada parte do Voto."
   },
   {
    "ref": "D. Esp. 1",
    "item": "Livros do NT",
    "pede": "Dizer as 4 divisões e encontrar na Bíblia um livro indicado."
   },
   {
    "ref": "D. Esp. 3",
    "item": "Ensinos de Cristo",
    "pede": "Contar e explicar a parábola, milagre ou sermão que estudou."
   },
   {
    "ref": "D. Esp. 4",
    "item": "Texto memorizado",
    "pede": "Recitar um dos 2 textos memorizados (Bem-aventuranças, Pai-Nosso, Mt 24 ou Mt 28)."
   },
   {
    "ref": "Amizade 1",
    "item": "Respeito",
    "pede": "Como mostrar respeito por pessoas de outras culturas e do outro género."
   },
   {
    "ref": "Saúde 1",
    "item": "1 Coríntios 9:24-27",
    "pede": "Recitar e dar uma razão bíblica para a temperança."
   },
   {
    "ref": "Saúde 2",
    "item": "Exercício físico",
    "pede": "Porque é importante e que exercício pratica."
   },
   {
    "ref": "Saúde 3",
    "item": "Tabaco",
    "pede": "Dizer 3 efeitos nocivos do tabaco na saúde."
   },
   {
    "ref": "Ar livre 1",
    "item": "Direcções",
    "pede": "Mostrar como se encontram as 8 direcções sem bússola."
   },
   {
    "ref": "Ar livre 2",
    "item": "Local de acampamento",
    "pede": "Dizer 6 pontos para escolher um bom local."
   },
   {
    "ref": "Ar livre 3",
    "item": "Nós e amarras",
    "pede": "Atar 4 nós do requisito e uma amarra básica."
   }
  ],
  "g2": [
   "2 horas de companheirismo na comunidade (Servir 1)",
   "Meio dia num projeto da comunidade ou igreja (Servir 2)",
   "Dirigir um serviço devocional do grupo (Liderança 1)",
   "Ajudar a planear uma atividade especial (Liderança 2)",
   "Jogos ou passeio de 1 hora na natureza (Natureza 1)",
   "Acampamento de duas noites (Ar livre 2)",
   "Natação Principiante II (Saúde 4)"
  ],
  "mistos": [
   "Membro ativo: quota e 75 % de presenças",
   "Gemas Bíblicas 2026",
   "Leitura de O Caminho Feliz",
   "Leitura de Mateus e Marcos",
   "Registo de 7 dias da natureza",
   "Especialidade de Natureza",
   "Especialidade de Artes e Hab. Manuais",
   "Teste de Primeiros Socorros (≥ 75 %)"
  ]
 },
 {
  "nome": "Pesquisador",
  "idade": "12 anos · 7.ª classe",
  "cor": "#236845",
  "g1": [
   {
    "ref": "Geral 3",
    "item": "Lei dos Desbravadores",
    "pede": "Explicar o significado de 2 pontos da Lei."
   },
   {
    "ref": "D. Esp. 1",
    "item": "Concordância",
    "pede": "Encontrar um texto a partir de uma palavra dada."
   },
   {
    "ref": "D. Esp. 3",
    "item": "Lucas e João",
    "pede": "Explicar uma das passagens estudadas."
   },
   {
    "ref": "D. Esp. 4",
    "item": "Encontro com Jesus",
    "pede": "Contar a história escolhida (ex.: Zaqueu) e a lição."
   },
   {
    "ref": "D. Esp. 5",
    "item": "Como Jesus salva",
    "pede": "Explicar por palavras suas."
   },
   {
    "ref": "D. Esp. 6",
    "item": "Provérbios",
    "pede": "Recitar e explicar Pv 20:1 e 23:29-32."
   },
   {
    "ref": "Amizade 1",
    "item": "Pressão de grupo",
    "pede": "Como influencia as decisões; dar um exemplo."
   },
   {
    "ref": "Saúde 1",
    "item": "Drogas e álcool",
    "pede": "Dizer 3 efeitos no corpo humano."
   },
   {
    "ref": "Saúde 2",
    "item": "Autorrespeito",
    "pede": "Como resistir à pressão negativa dos colegas."
   },
   {
    "ref": "Natureza 1",
    "item": "Constelações",
    "pede": "Identificar Achernar, Cruzeiro do Sul, Centauro e Órion; significado de Órion."
   },
   {
    "ref": "Ar livre 1",
    "item": "Local de acampamento",
    "pede": "Dizer 6 características de um bom local."
   },
   {
    "ref": "Ar livre 3",
    "item": "Mapa topográfico",
    "pede": "O que é, para que serve e identificar sinais num mapa."
   }
  ],
  "g2": [
   "Apoiar um serviço comunitário da zona (Servir 1)",
   "Participar em 3 programas da igreja (Servir 2)",
   "Visitar a administração municipal ou receber um funcionário (Amizade 2)",
   "Dirigir a abertura do clube ou da Escola Sabatina (Liderança 1)",
   "Atividade de impacto comunitário (Liderança 2)",
   "Acampamento de duas noites e cozinhar 2 refeições (Ar livre 1)"
  ],
  "mistos": [
   "Membro ativo: quota e 75 % de presenças",
   "Gemas Bíblicas 2026",
   "Leitura de O Caminho Feliz",
   "Especialidade de Natureza",
   "Especialidade de Hab. Domésticas ou Artes",
   "Teste de Primeiros Socorros (≥ 75 %)"
  ]
 },
 {
  "nome": "Pioneiro",
  "idade": "13 anos · 8.ª classe",
  "cor": "#6E5B4C",
  "g1": [
   {
    "ref": "Geral 2",
    "item": "Alvo e Lema JA",
    "pede": "Recitar os dois e explicar o significado."
   },
   {
    "ref": "D. Esp. 1",
    "item": "Ser cristão",
    "pede": "O que é o cristianismo e as marcas de um discípulo."
   },
   {
    "ref": "D. Esp. 2",
    "item": "Inspiração da Bíblia",
    "pede": "Explicar com os textos que marcou na Bíblia."
   },
   {
    "ref": "Amizade 1",
    "item": "Atitudes",
    "pede": "Falar sobre um dos temas estudados (ex.: autoconfiança)."
   },
   {
    "ref": "Saúde 1",
    "item": "Aptidão física",
    "pede": "Princípios da aptidão física e o seu programa de exercício."
   },
   {
    "ref": "Natureza 1",
    "item": "Dilúvio e fósseis",
    "pede": "Explicar a origem dos fósseis e a relação com o dilúvio."
   },
   {
    "ref": "Ar livre 1",
    "item": "Forno refletor",
    "pede": "Explicar como se constrói e como se usa."
   },
   {
    "ref": "Ar livre 2",
    "item": "Mochila",
    "pede": "Arrumar (ou explicar) uma mochila para 2 noites."
   }
  ],
  "g2": [
   "Inscrever 3 pessoas num curso bíblico (D. Esp. 3)",
   "Participar em 2 programas de evangelização (Servir 1)",
   "Um dia inteiro num projeto de serviço (Servir 2)",
   "Assistir a uma reunião administrativa da igreja (Liderança 1)",
   "Planear uma atividade social por trimestre (Liderança 2)",
   "Acampamento de duas noites (Ar livre 2)"
  ],
  "mistos": [
   "Membro ativo: quota e 75 % de presenças",
   "Gemas Bíblicas 2026",
   "Especialidade de Natureza",
   "Especialidade Missionária, Profissional ou Agrícola",
   "Teste de Primeiros Socorros (≥ 75 %)"
  ]
 },
 {
  "nome": "Excursionista",
  "idade": "14 anos · 9.º ano",
  "cor": "#871B2D",
  "g1": [
   {
    "ref": "Geral 2",
    "item": "Voto JA",
    "pede": "Recitar e explicar o Voto da Juventude Adventista."
   },
   {
    "ref": "D. Esp. 1",
    "item": "Espírito Santo",
    "pede": "A Sua obra no crescimento espiritual."
   },
   {
    "ref": "D. Esp. 2",
    "item": "Últimos dias",
    "pede": "Principais acontecimentos antes do Segundo Advento."
   },
   {
    "ref": "D. Esp. 3",
    "item": "Sábado",
    "pede": "O verdadeiro significado da guarda do Sábado, com textos."
   },
   {
    "ref": "Servir 3",
    "item": "Relações do dia a dia",
    "pede": "Como um jovem adventista se relaciona com os outros."
   },
   {
    "ref": "Amizade 1",
    "item": "Atitudes",
    "pede": "Falar sobre um dos temas estudados (ex.: dinheiro)."
   },
   {
    "ref": "Liderança 1",
    "item": "Igreja local",
    "pede": "Explicar o organograma e as funções de 2 departamentos."
   },
   {
    "ref": "Natureza 1",
    "item": "Nicodemos",
    "pede": "A lição espiritual do ciclo de vida da borboleta."
   }
  ],
  "g2": [
   "Convidar um amigo para uma atividade de jovens (Servir 1)",
   "Organizar e participar num projeto de serviço (Servir 2)",
   "Organizar uma festa da saúde (Saúde 2)",
   "Participar em programas de 2 departamentos (Liderança 2)",
   "Caminhada de 25 km com uma noite fora (Ar livre 1)"
  ],
  "mistos": [
   "Membro ativo: quota e 75 % de presenças",
   "Gemas Bíblicas 2026",
   "2 requisitos da Especialidade de Temperança",
   "Requisitos 3, 5 e 6 de Mordomia",
   "Especialidade de Ordem Unida",
   "Especialidade de Natureza",
   "Especialidade Recreativa",
   "Especialidade de Enriquecimento",
   "Teste de Primeiros Socorros (≥ 75 %)"
  ]
 },
 {
  "nome": "Guia",
  "idade": "15 anos · 10.ª classe",
  "cor": "#A87B12",
  "g1": [
   {
    "ref": "Geral 2",
    "item": "Legião de Honra",
    "pede": "Recitar e explicar a Legião de Honra dos JA."
   },
   {
    "ref": "D. Esp. 1",
    "item": "Dons e fruto",
    "pede": "Os dons e o fruto do Espírito, segundo Gálatas."
   },
   {
    "ref": "D. Esp. 2",
    "item": "Santuário",
    "pede": "Como o santuário aponta para a cruz e para Jesus."
   },
   {
    "ref": "D. Esp. 3",
    "item": "Pioneiros adventistas",
    "pede": "Contar uma das 3 histórias que estudou."
   },
   {
    "ref": "Amizade 1",
    "item": "Atitudes",
    "pede": "Falar sobre um tema estudado (ex.: escolha da carreira)."
   },
   {
    "ref": "Liderança 1",
    "item": "Organização da igreja",
    "pede": "Explicar o fluxograma, da igreja local à Conferência Geral."
   },
   {
    "ref": "Natureza 1",
    "item": "Infância de Jesus",
    "pede": "Apresentar a lição de natureza que preparou."
   }
  ],
  "g2": [
   "Organizar uma atividade de serviço (Servir 1)",
   "Testemunhar numa situação real (Servir 2)",
   "Apresentação de saúde a alunos do ensino básico (Saúde 1)",
   "Curso Básico de Diretoria da missão (Liderança 2)",
   "Ensinar 2 requisitos de especialidade a juniores (Liderança 3)",
   "Acampamento com mochila de duas noites (Ar livre 1)",
   "Refeição de três pratos na fogueira (Ar livre 2)"
  ],
  "mistos": [
   "Membro ativo: quota e 75 % de presenças",
   "Gemas Bíblicas 2026",
   "Poema, artigo ou corrida recreativa (Saúde 2)",
   "Especialidade de Nutrição ou Aptidão Física",
   "Especialidade de Ecologia ou Conservação",
   "Objeto com amarras",
   "Especialidade para Mestrado",
   "Especialidade de Enriquecimento"
  ]
 }
];
