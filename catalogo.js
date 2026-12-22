// Estrutura editável: anos e séries > áreas > conteúdos. IDs correspondem às pastas.
// Distribuição inicial sugerida; não constitui grade curricular oficial.
const CATALOGO = [
  {
    "id": "6-ano",
    "titulo": "6º Ano",
    "numero": "6º",
    "etapa": "Ensino Fundamental",
    "descricao": "Números naturais, frações, medidas e formas geométricas.",
    "materias": [
      {
        "id": "numeros",
        "titulo": "Números",
        "descricao": "Operações e representação dos números.",
        "conteudos": [
          [
            "sistema-de-numeracao-decimal",
            "Sistema de numeração decimal"
          ],
          [
            "operacoes-com-numeros-naturais",
            "Operações com números naturais"
          ],
          [
            "multiplos-e-divisores",
            "Múltiplos e divisores"
          ],
          [
            "mmc-e-mdc",
            "MMC e MDC"
          ],
          [
            "fracoes",
            "Frações"
          ],
          [
            "numeros-decimais",
            "Números decimais"
          ],
          [
            "porcentagem",
            "Porcentagem"
          ]
        ]
      },
      {
        "id": "algebra",
        "titulo": "Álgebra",
        "descricao": "Regularidades e relações de igualdade.",
        "conteudos": [
          [
            "sequencias-numericas",
            "Sequências numéricas"
          ],
          [
            "propriedades-da-igualdade",
            "Propriedades da igualdade"
          ],
          [
            "partilha-em-partes-proporcionais",
            "Partilha em partes proporcionais"
          ]
        ]
      },
      {
        "id": "geometria",
        "titulo": "Geometria",
        "descricao": "Figuras planas e espaciais.",
        "conteudos": [
          [
            "plano-cartesiano",
            "Plano cartesiano"
          ],
          [
            "retas-e-angulos",
            "Retas e ângulos"
          ],
          [
            "poligonos",
            "Polígonos"
          ],
          [
            "prismas-e-piramides",
            "Prismas e pirâmides"
          ],
          [
            "simetria-e-ampliacao-de-figuras",
            "Simetria e ampliação de figuras"
          ]
        ]
      },
      {
        "id": "grandezas-e-medidas",
        "titulo": "Grandezas e medidas",
        "descricao": "Medidas e problemas do cotidiano.",
        "conteudos": [
          [
            "comprimento-massa-e-tempo",
            "Comprimento, massa e tempo"
          ],
          [
            "perimetro-e-area",
            "Perímetro e área"
          ],
          [
            "volume-e-capacidade",
            "Volume e capacidade"
          ]
        ]
      },
      {
        "id": "probabilidade-e-estatistica",
        "titulo": "Probabilidade e estatística",
        "descricao": "Leitura de dados e chances.",
        "conteudos": [
          [
            "tabelas-e-graficos",
            "Tabelas e gráficos"
          ],
          [
            "pesquisa-estatistica",
            "Pesquisa estatística"
          ],
          [
            "probabilidade-basica",
            "Probabilidade básica"
          ]
        ]
      }
    ]
  },
  {
    "id": "7-ano",
    "titulo": "7º Ano",
    "numero": "7º",
    "etapa": "Ensino Fundamental",
    "descricao": "Números inteiros, equações, proporcionalidade e geometria.",
    "materias": [
      {
        "id": "numeros",
        "titulo": "Números",
        "descricao": "Operações com inteiros e racionais.",
        "conteudos": [
          [
            "numeros-inteiros",
            "Números inteiros"
          ],
          [
            "operacoes-com-inteiros",
            "Operações com inteiros"
          ],
          [
            "numeros-racionais",
            "Números racionais"
          ],
          [
            "porcentagem-e-acrescimos",
            "Porcentagem e acréscimos"
          ]
        ]
      },
      {
        "id": "algebra",
        "titulo": "Álgebra",
        "descricao": "Expressões, equações e proporções.",
        "conteudos": [
          [
            "linguagem-algebrica",
            "Linguagem algébrica"
          ],
          [
            "equacoes-do-1-grau",
            "Equações do 1º grau"
          ],
          [
            "razao-e-proporcao",
            "Razão e proporção"
          ],
          [
            "grandezas-diretamente-e-inversamente-proporcionais",
            "Grandezas diretamente e inversamente proporcionais"
          ]
        ]
      },
      {
        "id": "geometria",
        "titulo": "Geometria",
        "descricao": "Ângulos, triângulos e transformações.",
        "conteudos": [
          [
            "angulos-e-retas-paralelas",
            "Ângulos e retas paralelas"
          ],
          [
            "triangulos",
            "Triângulos"
          ],
          [
            "poligonos-regulares",
            "Polígonos regulares"
          ],
          [
            "transformacoes-geometricas",
            "Transformações geométricas"
          ],
          [
            "circunferencia",
            "Circunferência"
          ]
        ]
      },
      {
        "id": "grandezas-e-medidas",
        "titulo": "Grandezas e medidas",
        "descricao": "Áreas, volumes e medidas.",
        "conteudos": [
          [
            "areas-de-figuras-planas",
            "Áreas de figuras planas"
          ],
          [
            "volume-de-blocos-retangulares",
            "Volume de blocos retangulares"
          ],
          [
            "comprimento-da-circunferencia",
            "Comprimento da circunferência"
          ]
        ]
      },
      {
        "id": "probabilidade-e-estatistica",
        "titulo": "Probabilidade e estatística",
        "descricao": "Dados e experimentos.",
        "conteudos": [
          [
            "media-e-amplitude",
            "Média e amplitude"
          ],
          [
            "graficos-e-pesquisas",
            "Gráficos e pesquisas"
          ],
          [
            "probabilidade-experimental",
            "Probabilidade experimental"
          ]
        ]
      }
    ]
  },
  {
    "id": "8-ano",
    "titulo": "8º Ano",
    "numero": "8º",
    "etapa": "Ensino Fundamental",
    "descricao": "Potências, expressões algébricas, sistemas e análise de dados.",
    "materias": [
      {
        "id": "numeros",
        "titulo": "Números",
        "descricao": "Representações e cálculos com números racionais.",
        "conteudos": [
          [
            "potenciacao-e-radiciacao",
            "Potenciação e radiciação"
          ],
          [
            "notacao-cientifica",
            "Notação científica"
          ],
          [
            "dizimas-periodicas",
            "Dízimas periódicas"
          ],
          [
            "porcentagem",
            "Porcentagem"
          ],
          [
            "principio-multiplicativo",
            "Princípio multiplicativo"
          ]
        ]
      },
      {
        "id": "algebra",
        "titulo": "Álgebra",
        "descricao": "Equações, sistemas e relações entre grandezas.",
        "conteudos": [
          [
            "expressoes-algebricas",
            "Expressões algébricas"
          ],
          [
            "equacoes-do-1-grau",
            "Equações do 1º grau"
          ],
          [
            "sistemas-de-equacoes-do-1-grau",
            "Sistemas de equações do 1º grau"
          ],
          [
            "equacoes-do-tipo-ax-b",
            "Equações do tipo ax² = b"
          ],
          [
            "sequencias-e-proporcionalidade",
            "Sequências e proporcionalidade"
          ]
        ]
      },
      {
        "id": "geometria",
        "titulo": "Geometria",
        "descricao": "Congruência e construções geométricas.",
        "conteudos": [
          [
            "congruencia-de-triangulos",
            "Congruência de triângulos"
          ],
          [
            "quadrilateros",
            "Quadriláteros"
          ],
          [
            "mediatriz-e-bissetriz",
            "Mediatriz e bissetriz"
          ],
          [
            "transformacoes-geometricas",
            "Transformações geométricas"
          ]
        ]
      },
      {
        "id": "grandezas-e-medidas",
        "titulo": "Grandezas e medidas",
        "descricao": "Áreas e capacidade.",
        "conteudos": [
          [
            "area-de-poligonos",
            "Área de polígonos"
          ],
          [
            "area-do-circulo",
            "Área do círculo"
          ],
          [
            "volume-e-capacidade",
            "Volume e capacidade"
          ]
        ]
      },
      {
        "id": "probabilidade-e-estatistica",
        "titulo": "Probabilidade e estatística",
        "descricao": "Organização e análise de dados.",
        "conteudos": [
          [
            "espaco-amostral-e-probabilidade",
            "Espaço amostral e probabilidade"
          ],
          [
            "graficos-estatisticos",
            "Gráficos estatísticos"
          ],
          [
            "media-moda-e-mediana",
            "Média, moda e mediana"
          ],
          [
            "pesquisa-amostral",
            "Pesquisa amostral"
          ]
        ]
      }
    ]
  },
  {
    "id": "9-ano",
    "titulo": "9º Ano",
    "numero": "9º",
    "etapa": "Ensino Fundamental",
    "descricao": "Números reais, funções, equações e relações métricas.",
    "materias": [
      {
        "id": "numeros",
        "titulo": "Números",
        "descricao": "Números reais e cálculos.",
        "conteudos": [
          [
            "numeros-irracionais-e-reais",
            "Números irracionais e reais"
          ],
          [
            "potencias-e-radicais",
            "Potências e radicais"
          ],
          [
            "notacao-cientifica",
            "Notação científica"
          ],
          [
            "porcentagens-sucessivas",
            "Porcentagens sucessivas"
          ]
        ]
      },
      {
        "id": "algebra",
        "titulo": "Álgebra",
        "descricao": "Funções e equações.",
        "conteudos": [
          [
            "produtos-notaveis",
            "Produtos notáveis"
          ],
          [
            "fatoracao",
            "Fatoração"
          ],
          [
            "equacoes-do-2-grau",
            "Equações do 2º grau"
          ],
          [
            "funcoes-e-graficos",
            "Funções e gráficos"
          ],
          [
            "proporcionalidade",
            "Proporcionalidade"
          ]
        ]
      },
      {
        "id": "geometria",
        "titulo": "Geometria",
        "descricao": "Semelhança e relações métricas.",
        "conteudos": [
          [
            "semelhanca-de-triangulos",
            "Semelhança de triângulos"
          ],
          [
            "teorema-de-tales",
            "Teorema de Tales"
          ],
          [
            "teorema-de-pitagoras",
            "Teorema de Pitágoras"
          ],
          [
            "relacoes-metricas-no-triangulo-retangulo",
            "Relações métricas no triângulo retângulo"
          ],
          [
            "arcos-e-angulos-na-circunferencia",
            "Arcos e ângulos na circunferência"
          ],
          [
            "plano-cartesiano",
            "Plano cartesiano"
          ]
        ]
      },
      {
        "id": "grandezas-e-medidas",
        "titulo": "Grandezas e medidas",
        "descricao": "Medidas e sólidos.",
        "conteudos": [
          [
            "unidades-de-medida",
            "Unidades de medida"
          ],
          [
            "volume-de-prismas-e-cilindros",
            "Volume de prismas e cilindros"
          ]
        ]
      },
      {
        "id": "probabilidade-e-estatistica",
        "titulo": "Probabilidade e estatística",
        "descricao": "Interpretação crítica de dados.",
        "conteudos": [
          [
            "eventos-dependentes-e-independentes",
            "Eventos dependentes e independentes"
          ],
          [
            "probabilidade",
            "Probabilidade"
          ],
          [
            "graficos-e-analise-de-dados",
            "Gráficos e análise de dados"
          ],
          [
            "pesquisa-estatistica",
            "Pesquisa estatística"
          ]
        ]
      }
    ]
  },
  {
    "id": "1-serie",
    "titulo": "1ª Série",
    "numero": "1ª",
    "etapa": "Ensino Médio",
    "descricao": "Conjuntos, funções, sequências e geometria plana.",
    "materias": [
      {
        "id": "conjuntos-e-numeros",
        "titulo": "Conjuntos e números",
        "descricao": "Fundamentos dos conjuntos e dos números reais.",
        "conteudos": [
          [
            "teoria-dos-conjuntos",
            "Teoria dos conjuntos"
          ],
          [
            "conjuntos-numericos",
            "Conjuntos numéricos"
          ],
          [
            "intervalos-reais",
            "Intervalos reais"
          ],
          [
            "razoes-e-proporcoes",
            "Razões e proporções"
          ]
        ]
      },
      {
        "id": "funcoes",
        "titulo": "Funções",
        "descricao": "Modelagem de relações entre grandezas.",
        "conteudos": [
          [
            "conceito-de-funcao",
            "Conceito de função"
          ],
          [
            "funcao-afim",
            "Função afim"
          ],
          [
            "funcao-quadratica",
            "Função quadrática"
          ],
          [
            "funcao-exponencial",
            "Função exponencial"
          ],
          [
            "funcao-logaritmica",
            "Função logarítmica"
          ]
        ]
      },
      {
        "id": "sequencias-e-matematica-financeira",
        "titulo": "Sequências e matemática financeira",
        "descricao": "Padrões e aplicações financeiras.",
        "conteudos": [
          [
            "sequencias-numericas",
            "Sequências numéricas"
          ],
          [
            "progressao-aritmetica",
            "Progressão aritmética"
          ],
          [
            "progressao-geometrica",
            "Progressão geométrica"
          ],
          [
            "juros-simples-e-compostos",
            "Juros simples e compostos"
          ]
        ]
      },
      {
        "id": "geometria-plana",
        "titulo": "Geometria plana",
        "descricao": "Formas, medidas e relações métricas.",
        "conteudos": [
          [
            "angulos-e-poligonos",
            "Ângulos e polígonos"
          ],
          [
            "semelhanca-e-congruencia",
            "Semelhança e congruência"
          ],
          [
            "relacoes-metricas",
            "Relações métricas"
          ],
          [
            "perimetros-e-areas",
            "Perímetros e áreas"
          ]
        ]
      },
      {
        "id": "estatistica",
        "titulo": "Estatística",
        "descricao": "Leitura e interpretação de informações.",
        "conteudos": [
          [
            "tabelas-e-graficos",
            "Tabelas e gráficos"
          ],
          [
            "medidas-de-tendencia-central",
            "Medidas de tendência central"
          ],
          [
            "medidas-de-dispersao",
            "Medidas de dispersão"
          ]
        ]
      }
    ]
  },
  {
    "id": "2-serie",
    "titulo": "2ª Série",
    "numero": "2ª",
    "etapa": "Ensino Médio",
    "descricao": "Trigonometria, geometria espacial, combinatória e matrizes.",
    "materias": [
      {
        "id": "trigonometria",
        "titulo": "Trigonometria",
        "descricao": "Relações trigonométricas e funções periódicas.",
        "conteudos": [
          [
            "razoes-trigonometricas",
            "Razões trigonométricas"
          ],
          [
            "ciclo-trigonometrico",
            "Ciclo trigonométrico"
          ],
          [
            "funcoes-trigonometricas",
            "Funções trigonométricas"
          ],
          [
            "lei-dos-senos-e-lei-dos-cossenos",
            "Lei dos senos e lei dos cossenos"
          ]
        ]
      },
      {
        "id": "geometria-espacial",
        "titulo": "Geometria espacial",
        "descricao": "Áreas e volumes dos sólidos.",
        "conteudos": [
          [
            "poliedros",
            "Poliedros"
          ],
          [
            "prismas-e-piramides",
            "Prismas e pirâmides"
          ],
          [
            "cilindros-e-cones",
            "Cilindros e cones"
          ],
          [
            "esferas",
            "Esferas"
          ]
        ]
      },
      {
        "id": "algebra",
        "titulo": "Álgebra",
        "descricao": "Representações matriciais e sistemas.",
        "conteudos": [
          [
            "matrizes",
            "Matrizes"
          ],
          [
            "determinantes",
            "Determinantes"
          ],
          [
            "sistemas-lineares",
            "Sistemas lineares"
          ]
        ]
      },
      {
        "id": "analise-combinatoria-e-probabilidade",
        "titulo": "Análise combinatória e probabilidade",
        "descricao": "Contagem e cálculo de chances.",
        "conteudos": [
          [
            "principio-fundamental-da-contagem",
            "Princípio fundamental da contagem"
          ],
          [
            "permutacoes",
            "Permutações"
          ],
          [
            "arranjos-e-combinacoes",
            "Arranjos e combinações"
          ],
          [
            "probabilidade",
            "Probabilidade"
          ],
          [
            "probabilidade-condicional",
            "Probabilidade condicional"
          ]
        ]
      }
    ]
  },
  {
    "id": "3-serie",
    "titulo": "3ª Série",
    "numero": "3ª",
    "etapa": "Ensino Médio",
    "descricao": "Geometria analítica, estatística e revisão de Matemática.",
    "materias": [
      {
        "id": "geometria-analitica",
        "titulo": "Geometria analítica",
        "descricao": "Representação algébrica de figuras geométricas.",
        "conteudos": [
          [
            "distancia-entre-pontos-e-ponto-medio",
            "Distância entre pontos e ponto médio"
          ],
          [
            "equacoes-da-reta",
            "Equações da reta"
          ],
          [
            "posicoes-relativas-de-retas",
            "Posições relativas de retas"
          ],
          [
            "equacao-da-circunferencia",
            "Equação da circunferência"
          ]
        ]
      },
      {
        "id": "algebra",
        "titulo": "Álgebra",
        "descricao": "Polinômios e outros conjuntos numéricos.",
        "conteudos": [
          [
            "numeros-complexos",
            "Números complexos"
          ],
          [
            "polinomios",
            "Polinômios"
          ],
          [
            "equacoes-polinomiais",
            "Equações polinomiais"
          ]
        ]
      },
      {
        "id": "estatistica-e-probabilidade",
        "titulo": "Estatística e probabilidade",
        "descricao": "Análise e interpretação de dados.",
        "conteudos": [
          [
            "medidas-de-tendencia-central",
            "Medidas de tendência central"
          ],
          [
            "variancia-e-desvio-padrao",
            "Variância e desvio padrão"
          ],
          [
            "probabilidade-e-estatistica",
            "Probabilidade e estatística"
          ],
          [
            "interpretacao-de-graficos",
            "Interpretação de gráficos"
          ]
        ]
      },
      {
        "id": "matematica-financeira-e-revisao",
        "titulo": "Matemática financeira e revisão",
        "descricao": "Aplicações e retomada dos conteúdos.",
        "conteudos": [
          [
            "porcentagem-e-juros",
            "Porcentagem e juros"
          ],
          [
            "funcoes-e-graficos",
            "Funções e gráficos"
          ],
          [
            "geometria-e-medidas",
            "Geometria e medidas"
          ],
          [
            "resolucao-de-problemas",
            "Resolução de problemas"
          ]
        ]
      }
    ]
  }
];
