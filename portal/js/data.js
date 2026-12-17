/* Registos da Central. Os NIF desta base são números de trabalho, não números da AGT. */
const ENTIDADES = [
  {
    id: "baia-clara",
    firma: "Baía Clara Logística, Lda.",
    nif: "0000000001",
    matricula: "LDA-2021-14482",
    natureza: "Sociedade por quotas",
    canal: "Registo comercial",
    cae: "52291 — Organização do transporte de carga",
    objecto: "Transporte rodoviário de mercadorias e logística de apoio portuário.",
    sede: "Rua do Kwanza, n.º 120, Ingombota, Luanda",
    provincia: "Luanda",
    constituicao: "14 de Abril de 2021",
    capital: "5.000.000,00 Kz",
    email: "geral@baiaclara.ao",
    telefone: "+244 923 000 101",
    estadoEntidade: "Activa",
    estadoRegisto: "Validado",
    tom: "ok",
    sinais: ["validado"],
    resumo: "Helena dos Santos Muondo, 70% directo. Paulo Jorge Kaputo, 30% através da Mulemba.",
    gueSabe: "Dois sócios na certidão: uma pessoa singular com 70% e a Mulemba Participações, Lda. com 30%.",
    crbeAcrescenta: "A pessoa por detrás da Mulemba. O registo comercial pára na sociedade intermédia; a Central chega ao Paulo Jorge Kaputo.",
    confirmacaoTexto: "Declaração inicial em Março de 2026. Próxima confirmação anual: 31 de Março de 2027.",
    palavras: ["baia", "clara", "mulemba", "helena", "paulo", "kaputo", "completa"],
    socios: [
      { nome: "Helena dos Santos Muondo", detalhe: "Pessoa singular · 70% do capital e dos votos · directa" },
      { nome: "Mulemba Participações, Lda.", detalhe: "Pessoa colectiva · 30% · NIF 0000000201" }
    ],
    espelhoNota: "O espelho do registo comercial confere com os sócios. Não traz o Paulo Kaputo, que está atrás da Mulemba.",
    administracao: [{ nome: "Helena dos Santos Muondo", cargo: "Gerente" }],
    beneficiarios: [
      {
        nome: "Helena dos Santos Muondo",
        nascimento: "3 de Junho de 1984",
        naturalidade: "Luanda",
        nacionalidade: "Angolana",
        estadoCivil: "Casada",
        conjuge: "Miguel Muondo — comunhão de adquiridos",
        residencia: "Angola",
        morada: "Rua do Cacau, n.º 18, Maianga, Luanda",
        documento: "Bilhete de identidade 0000000101LA044",
        emissao: "Emitido em 2 de Fevereiro de 2019, válido até 2 de Fevereiro de 2029",
        nif: "0000000101",
        telefone: "+244 923 000 201",
        email: "helena.muondo@mail.ao",
        desde: "14 de Abril de 2021",
        ppe: "Não",
        criterio: "Participação directa de 70% do capital e dos direitos de voto.",
        fundamento: "Artigo 8.º, n.º 1, alínea a)"
      },
      {
        nome: "Paulo Jorge Kaputo",
        nascimento: "19 de Novembro de 1979",
        naturalidade: "Malanje",
        nacionalidade: "Angolana",
        estadoCivil: "Solteiro",
        conjuge: "—",
        residencia: "Angola",
        morada: "Rua das Acácias, n.º 7, Kilamba Kiaxi, Luanda",
        documento: "Bilhete de identidade 0000000102LA019",
        emissao: "Emitido em 11 de Maio de 2021, válido até 11 de Maio de 2031",
        nif: "0000000102",
        telefone: "+244 923 000 202",
        email: "paulo.kaputo@mail.ao",
        desde: "14 de Abril de 2021",
        ppe: "Não",
        criterio: "Detém 100% da Mulemba Participações, Lda., que detém 30% da Baía Clara. Participação económica: 30%.",
        fundamento: "Artigo 8.º, n.º 1, alínea b)"
      }
    ],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Entidade objecto",
        nome: "Baía Clara Logística, Lda.",
        detalhe: "NIF 0000000001",
        filhos: [
          {
            tipo: "pessoa",
            papel: "Beneficiária efectiva",
            nome: "Helena dos Santos Muondo",
            detalhe: "70% directo · art. 8.º, al. a)",
            filhos: []
          },
          {
            tipo: "intermedia",
            papel: "Sociedade intermédia",
            nome: "Mulemba Participações, Lda.",
            detalhe: "30% do capital da Baía Clara",
            filhos: [
              {
                tipo: "pessoa",
                papel: "Beneficiário efectivo",
                nome: "Paulo Jorge Kaputo",
                detalhe: "100% da Mulemba · 30% económico",
                filhos: []
              }
            ]
          }
        ]
      }
    ],
    documentos: [
      { nome: "Certidão do registo comercial", alvo: "Empresa", estado: "Junta" },
      { nome: "Estatutos", alvo: "Empresa", estado: "Juntos" },
      { nome: "Bilhetes de identidade", alvo: "Beneficiários", estado: "Juntos" }
    ],
    declarante: {
      nome: "Helena dos Santos Muondo",
      qualidade: "Gerente",
      nif: "0000000101",
      domicilio: "Rua do Kwanza, n.º 120, Ingombota",
      cedula: "—",
      poderes: "Gerência, nos termos dos estatutos"
    },
    historico: [
      { data: "14 de Abril de 2021", facto: "Constituição da sociedade. O beneficiário efectivo ainda não era um registo." },
      { data: "2 de Março de 2026", facto: "Declaração inicial recebida. A cadeia fecha em duas pessoas singulares." },
      { data: "12 de Março de 2026", facto: "Confirmação dos dados. Sem discrepância." }
    ]
  },
  {
    id: "oficina-cunene",
    firma: "Oficina do Cunene, Lda.",
    nif: "0000000002",
    matricula: "LDA-2018-00917",
    natureza: "Sociedade por quotas",
    canal: "Registo comercial",
    cae: "45200 — Manutenção e reparação de veículos automóveis",
    objecto: "Oficina de manutenção de veículos ligeiros e pesados.",
    sede: "Rua da Estação, n.º 14, Ondjiva, Cunene",
    provincia: "Cunene",
    constituicao: "8 de Janeiro de 2018",
    capital: "1.000.000,00 Kz",
    email: "oficina@cunene.ao",
    telefone: "+244 923 000 102",
    estadoEntidade: "Activa",
    estadoRegisto: "Por completar",
    tom: "atencao",
    sinais: ["sem-pessoa"],
    resumo: "O sócio único é a North Shelf Holdings Ltd. Nenhuma pessoa singular foi declarada.",
    gueSabe: "Sócio único: North Shelf Holdings Ltd, sociedade registada nas Seychelles, com 100% das quotas.",
    crbeAcrescenta: "Falta indicar a pessoa singular. A declaração fica por completar.",
    confirmacaoTexto: "Declaração de Dezembro de 2026 por completar: a cadeia ainda não chega a uma pessoa singular.",
    palavras: ["oficina", "cunene", "north", "shelf", "seychelles", "holdings", "interrompida"],
    socios: [
      { nome: "North Shelf Holdings Ltd", detalhe: "Pessoa colectiva estrangeira · 100% · Seychelles" }
    ],
    espelhoNota: "No registo comercial, o sócio único é uma sociedade. Na Central falta a pessoa singular.",
    administracao: [{ nome: "Gerência indicada na certidão", cargo: "Gerente" }],
    beneficiarios: [],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Entidade objecto",
        nome: "Oficina do Cunene, Lda.",
        detalhe: "NIF 0000000002",
        filhos: [
          {
            tipo: "intermedia",
            papel: "Sócio único",
            nome: "North Shelf Holdings Ltd",
            detalhe: "100% · sociedade registada nas Seychelles",
            filhos: [
              {
                tipo: "intermedia",
                papel: "Por indicar",
                nome: "Pessoa singular",
                detalhe: "Ainda por indicar na cadeia.",
                filhos: []
              }
            ]
          }
        ]
      }
    ],
    documentos: [
      { nome: "Certidão do registo comercial", alvo: "Empresa", estado: "Junta" },
      { nome: "Documento da pessoa singular", alvo: "Beneficiário", estado: "Em falta" }
    ],
    declarante: {
      nome: "Carlos Nunes",
      qualidade: "Advogado com procuração",
      nif: "0000000199",
      domicilio: "Luanda",
      cedula: "Cédula profissional 4412",
      poderes: "Procuração para a declaração inicial"
    },
    historico: [
      { data: "8 de Janeiro de 2018", facto: "Constituída com sócio único estrangeiro, pessoa colectiva." },
      { data: "11 de Dezembro de 2026", facto: "Declaração por completar: o beneficiário indicado é uma sociedade." }
    ]
  },
  {
    id: "mukua",
    firma: "Cooperativa Mukua do Huambo",
    nif: "0000000003",
    matricula: "COOP-2014-00044",
    natureza: "Cooperativa",
    canal: "Registo comercial",
    cae: "01111 — Cerealicultura",
    objecto: "Produção e comercialização de cereais pelos cooperantes.",
    sede: "Bairro de São João, Huambo",
    provincia: "Huambo",
    constituicao: "2 de Maio de 2014",
    capital: "Variável, quotas dos cooperantes",
    email: "mukua@huambo.ao",
    telefone: "+244 923 000 103",
    estadoEntidade: "Activa",
    estadoRegisto: "Por declarar",
    tom: "atencao",
    sinais: ["por-declarar"],
    resumo: "Doze cooperantes, nenhum com 25% ou mais. A declaração inicial ainda não foi apresentada.",
    gueSabe: "O registo lista doze cooperantes, todos abaixo de 8%.",
    crbeAcrescenta: "Enquanto a declaração não chegar, a Central não tem a direcção identificada como beneficiária efectiva. O prazo transitório corre até 15 de Fevereiro de 2027.",
    confirmacaoTexto: "Sem declaração inicial. Dentro do prazo transitório de 180 dias.",
    palavras: ["mukua", "huambo", "cooperativa", "prazo", "por declarar"],
    socios: [
      { nome: "Doze cooperantes", detalhe: "Nenhum atinge 8% do capital, logo nenhum atinge o limiar de 25%" }
    ],
    espelhoNota: "O artigo 8.º regula sociedades comerciais. Na cooperativa, o limiar de 25% não chega: a direcção tem de ser declarada.",
    administracao: [
      { nome: "Teresa Caley", cargo: "Presidente da direcção" },
      { nome: "Enoque Sapalo", cargo: "Tesoureiro" }
    ],
    beneficiarios: [],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Entidade objecto",
        nome: "Cooperativa Mukua do Huambo",
        detalhe: "NIF 0000000003",
        filhos: [
          {
            tipo: "intermedia",
            papel: "Declaração em falta",
            nome: "Ainda sem beneficiário efectivo na Central",
            detalhe: "Prazo de declaração inicial até 15 de Fevereiro de 2027",
            filhos: []
          }
        ]
      }
    ],
    documentos: [],
    declarante: null,
    historico: [
      { data: "2 de Maio de 2014", facto: "Constituída antes de existir regime de beneficiário efectivo." },
      { data: "17 de Dezembro de 2026", facto: "Ainda no prazo. Depois de 15 de Fevereiro de 2027, a falta passa a incumprimento." }
    ]
  },
  {
    id: "kixiquila",
    firma: "Kixiquila Imobiliária, S.A.",
    nif: "0000000004",
    matricula: "SA-2019-03310",
    natureza: "Sociedade anónima",
    canal: "Registo comercial",
    cae: "68100 — Compra e venda de bens imobiliários",
    objecto: "Compra, venda e administração de imóveis.",
    sede: "Rua do Kwanza, n.º 48, sala 12, Ingombota, Luanda",
    provincia: "Luanda",
    constituicao: "20 de Setembro de 2019",
    capital: "20.000.000,00 Kz",
    email: "kixiquila@mail.ao",
    telefone: "+244 923 440 012",
    estadoEntidade: "Activa",
    estadoRegisto: "Em rectificação",
    tom: "atencao",
    sinais: ["sem-pessoa", "discrepancia", "mesma-sede"],
    resumo: "80% na Praia Norte Investments Ltd, sem pessoa singular. Dinis Faria Lemos declarado com 20% por outros meios.",
    gueSabe: "Accionistas: Praia Norte Investments Ltd, 80%, e Dinis Faria Lemos, 20%. Gerente: Dinis. Sede: sala 12.",
    crbeAcrescenta: "Dinis está declarado por acordo de votos, com 20%. A participação de 80% ainda não tem pessoa singular. O registo está em rectificação.",
    confirmacaoTexto: "Declaração recebida e suspensa em rectificação, artigo 26.º. Prazo de oposição: 5 dias.",
    palavras: ["kixiquila", "imobiliaria", "dinis", "praia", "norte", "sala 12", "discrepancia", "ppe"],
    socios: [
      { nome: "Praia Norte Investments Ltd", detalhe: "80% · Maurícia" },
      { nome: "Dinis Faria Lemos", detalhe: "20% · pessoa singular · gerente" }
    ],
    espelhoNota: "O registo comercial lista os accionistas. Na Central, a participação de 80% ainda não tem pessoa singular.",
    administracao: [{ nome: "Dinis Faria Lemos", cargo: "Administrador único e gerente" }],
    beneficiarios: [
      {
        nome: "Dinis Faria Lemos",
        nascimento: "27 de Agosto de 1976",
        naturalidade: "Benguela",
        nacionalidade: "Angolana",
        estadoCivil: "Divorciado",
        conjuge: "—",
        residencia: "Angola",
        morada: "Rua do Kwanza, n.º 48, sala 12, Ingombota",
        documento: "Bilhete de identidade 0000000103LA076",
        emissao: "Emitido em 9 de Setembro de 2020, válido até 9 de Setembro de 2030",
        nif: "0000000103",
        telefone: "+244 923 440 012",
        email: "dinis.lemos@mail.ao",
        desde: "20 de Setembro de 2019",
        ppe: "Sim. Declarado pelo próprio.",
        criterio: "20% do capital, mais acordo de votos e gerência. O limiar presuntivo de 25% não se verifica.",
        fundamento: "Artigo 8.º, n.º 1, alínea f), e n.º 3, alínea h). A participação de 80% continua por identificar."
      }
    ],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Entidade objecto",
        nome: "Kixiquila Imobiliária, S.A.",
        detalhe: "NIF 0000000004",
        filhos: [
          {
            tipo: "pessoa",
            papel: "Declarado, participação minoritária",
            nome: "Dinis Faria Lemos",
            detalhe: "20% e gerência · abaixo de 25%",
            filhos: []
          },
          {
            tipo: "intermedia",
            papel: "Participação de controlo",
            nome: "Praia Norte Investments Ltd",
            detalhe: "80% · Maurícia",
            filhos: [
              {
                tipo: "intermedia",
                papel: "Por indicar",
                nome: "Pessoa singular",
                detalhe: "Participação de 80% ainda sem pessoa indicada",
                filhos: []
              }
            ]
          }
        ]
      }
    ],
    documentos: [
      { nome: "Certidão comercial", alvo: "Empresa", estado: "Junta" },
      { nome: "Acordo de votos", alvo: "Dinis Faria Lemos", estado: "Junto" },
      { nome: "Cadeia da Praia Norte", alvo: "Participação de 80%", estado: "Em falta" }
    ],
    declarante: {
      nome: "Dinis Faria Lemos",
      qualidade: "Administrador",
      nif: "0000000103",
      domicilio: "Sala 12, Rua do Kwanza",
      cedula: "—",
      poderes: "Administração"
    },
    historico: [
      { data: "4 de Dezembro de 2026", facto: "Declaração recebida com Dinis como beneficiário efectivo." },
      { data: "9 de Dezembro de 2026", facto: "Registo em rectificação: a participação de 80% ainda não tem pessoa singular. Artigo 26.º." }
    ]
  },
  {
    id: "servicos-marginal",
    firma: "Serviços da Marginal, Lda.",
    nif: "0000000005",
    matricula: "LDA-2018-02100",
    natureza: "Sociedade por quotas",
    canal: "Registo comercial",
    cae: "82110 — Serviços administrativos combinados",
    objecto: "Apoio administrativo e domiciliação de sociedades.",
    sede: "Rua do Kwanza, n.º 48, sala 12, Ingombota, Luanda",
    provincia: "Luanda",
    constituicao: "3 de Março de 2018",
    capital: "500.000,00 Kz",
    email: "marginal@mail.ao",
    telefone: "+244 923 440 012",
    estadoEntidade: "Activa",
    estadoRegisto: "Por declarar",
    tom: "atencao",
    sinais: ["por-declarar", "mesma-sede"],
    resumo: "O sócio único já é uma pessoa singular. Falta a declaração, não falta o nome no registo comercial.",
    gueSabe: "Dinis Faria Lemos é sócio único e gerente. A mesma sala 12 e o mesmo telefone de outras duas entidades.",
    crbeAcrescenta: "A declaração inicial ainda não foi apresentada. O prazo corre até 15 de Fevereiro de 2027. A sede coincide com a de outras duas entidades.",
    confirmacaoTexto: "Sem declaração inicial. Prazo até 15 de Fevereiro de 2027.",
    palavras: ["marginal", "servicos", "dinis", "sala 12", "domicilio"],
    socios: [
      { nome: "Dinis Faria Lemos", detalhe: "Pessoa singular · 100% · gerente" }
    ],
    espelhoNota: "O sócio já consta da certidão. Falta a declaração inicial, ainda dentro do prazo.",
    administracao: [{ nome: "Dinis Faria Lemos", cargo: "Gerente" }],
    beneficiarios: [],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Entidade objecto",
        nome: "Serviços da Marginal, Lda.",
        detalhe: "NIF 0000000005",
        filhos: [
          {
            tipo: "intermedia",
            papel: "Declaração em falta",
            nome: "Ainda sem registo na Central",
            detalhe: "O sócio da certidão já é pessoa singular",
            filhos: []
          }
        ]
      }
    ],
    documentos: [],
    declarante: null,
    historico: [
      { data: "3 de Março de 2018", facto: "Constituída com sócio único pessoa singular." }
    ]
  },
  {
    id: "armazens-kinaxixi",
    firma: "Armazéns do Kinaxixi, Lda.",
    nif: "0000000006",
    matricula: "LDA-2019-01877",
    natureza: "Sociedade por quotas",
    canal: "Registo comercial",
    cae: "52101 — Armazenagem",
    objecto: "Armazenagem de mercadorias gerais.",
    sede: "Rua do Kwanza, n.º 48, sala 12, Ingombota, Luanda",
    provincia: "Luanda",
    constituicao: "16 de Julho de 2019",
    capital: "2.000.000,00 Kz",
    email: "kinaxixi@mail.ao",
    telefone: "+244 923 440 012",
    estadoEntidade: "Activa",
    estadoRegisto: "Por declarar",
    tom: "atencao",
    sinais: ["por-declarar", "mesma-sede"],
    resumo: "A sócia da certidão é Luzia Manuel Teca. O gerente é Dinis, na mesma sala 12.",
    gueSabe: "Luzia Manuel Teca, 100% das quotas. Gerência entregue a Dinis Faria Lemos por procuração.",
    crbeAcrescenta: "Luzia Manuel Teca já consta da certidão. A declaração inicial ainda não foi apresentada. A sede coincide com a de outras duas entidades.",
    confirmacaoTexto: "Sem declaração inicial. Prazo até 15 de Fevereiro de 2027.",
    palavras: ["kinaxixi", "armazens", "luzia", "teca", "dinis", "sala 12", "procuracao"],
    socios: [
      { nome: "Luzia Manuel Teca", detalhe: "Pessoa singular · 100%" }
    ],
    espelhoNota: "A procuração explica a gerência de Dinis. Não substitui a declaração de Luzia como beneficiária efectiva.",
    administracao: [{ nome: "Dinis Faria Lemos", cargo: "Gerente por procuração" }],
    beneficiarios: [],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Entidade objecto",
        nome: "Armazéns do Kinaxixi, Lda.",
        detalhe: "NIF 0000000006",
        filhos: [
          {
            tipo: "intermedia",
            papel: "Declaração em falta",
            nome: "Ainda sem registo na Central",
            detalhe: "Certidão: Luzia Manuel Teca, 100%",
            filhos: []
          }
        ]
      }
    ],
    documentos: [],
    declarante: null,
    historico: [
      { data: "16 de Julho de 2019", facto: "Constituída com sócia única pessoa singular." }
    ]
  },
  {
    id: "amilcar",
    firma: "Amílcar Pinto",
    nif: "0000000105",
    matricula: "ENI-2022-00412",
    natureza: "Comerciante em nome individual",
    canal: "Registo comercial",
    cae: "47112 — Comércio a retalho em estabelecimentos não especializados",
    objecto: "Comércio a retalho de produtos alimentares.",
    sede: "Rua do Mercado, Benguela",
    provincia: "Benguela",
    constituicao: "1 de Fevereiro de 2022",
    capital: "Não aplicável",
    email: "amilcar.pinto@mail.ao",
    telefone: "+244 923 000 105",
    estadoEntidade: "Activa",
    estadoRegisto: "Validado",
    tom: "ok",
    sinais: ["validado"],
    resumo: "O próprio comerciante é o beneficiário efectivo.",
    gueSabe: "O registo do comerciante em nome individual já identifica Amílcar Pinto.",
    crbeAcrescenta: "Confirma que não há mandato comercial, comissário ou gerente por detrás do nome. Artigo 9.º.",
    confirmacaoTexto: "Declaração feita na constituição. Próxima confirmação: 31 de Março de 2027.",
    palavras: ["amilcar", "pinto", "comerciante", "eni", "benguela"],
    socios: [
      { nome: "Amílcar Pinto", detalhe: "O próprio comerciante" }
    ],
    espelhoNota: "Caso simples. Serve para a Central não tratar toda a empresa como suspeita.",
    administracao: [{ nome: "Amílcar Pinto", cargo: "Comerciante" }],
    beneficiarios: [
      {
        nome: "Amílcar Pinto",
        nascimento: "5 de Maio de 1990",
        naturalidade: "Benguela",
        nacionalidade: "Angolana",
        estadoCivil: "Solteiro",
        conjuge: "—",
        residencia: "Angola",
        morada: "Bairro da Luz, Benguela",
        documento: "Bilhete de identidade 0000000105BA090",
        emissao: "Emitido em 5 de Maio de 2022, válido até 5 de Maio de 2032",
        nif: "0000000105",
        telefone: "+244 923 000 105",
        email: "amilcar.pinto@mail.ao",
        desde: "1 de Fevereiro de 2022",
        ppe: "Não",
        criterio: "É o próprio comerciante em nome individual. Não há mandato, comissário nem gerente.",
        fundamento: "Artigo 9.º, alínea a)"
      }
    ],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Comerciante",
        nome: "Amílcar Pinto",
        detalhe: "NIF 0000000105",
        filhos: [
          {
            tipo: "pessoa",
            papel: "Beneficiário efectivo",
            nome: "Amílcar Pinto",
            detalhe: "Artigo 9.º, alínea a)",
            filhos: []
          }
        ]
      }
    ],
    documentos: [
      { nome: "Bilhete de identidade", alvo: "Comerciante", estado: "Junto" }
    ],
    declarante: {
      nome: "Amílcar Pinto",
      qualidade: "O próprio",
      nif: "0000000105",
      domicilio: "Benguela",
      cedula: "—",
      poderes: "Não aplicável"
    },
    historico: [
      { data: "1 de Fevereiro de 2022", facto: "Registo como comerciante em nome individual." }
    ]
  },
  {
    id: "mussulo",
    firma: "Associação Cultural do Mussulo",
    nif: "0000000007",
    matricula: "ASS-2016-00021",
    natureza: "Associação privada",
    canal: "Registo de associação",
    cae: "94991 — Actividades de organizações associativas culturais",
    objecto: "Promoção de actividades culturais dos residentes do Mussulo.",
    sede: "Ilha do Mussulo, Luanda",
    provincia: "Luanda",
    constituicao: "12 de Junho de 2016",
    capital: "Sem capital social",
    email: "mussulo@mail.ao",
    telefone: "+244 923 000 107",
    estadoEntidade: "Activa",
    estadoRegisto: "Validado",
    tom: "ok",
    sinais: ["validado", "fora-gue"],
    resumo: "Beneficiários efectivos: a presidente e o tesoureiro do órgão executivo.",
    gueSabe: "Associação. A fonte é a escritura de constituição, sem certidão de sócios.",
    crbeAcrescenta: "A Central cobre o artigo 2.º para lá das sociedades. Aqui o critério é o órgão executivo, artigo 11.º, n.º 1, alínea b), e não uma percentagem.",
    confirmacaoTexto: "Declaração feita directamente na Central. Próxima confirmação: 31 de Março de 2027.",
    palavras: ["mussulo", "associacao", "cultural", "soraia", "ong", "fora"],
    socios: [
      { nome: "Associados fundadores", detalhe: "Sem quotas. O controlo relevante está no órgão executivo." }
    ],
    espelhoNota: "Não há certidão de sócios. A fonte é a escritura de constituição da associação.",
    administracao: [
      { nome: "Soraia Pacheco Neto", cargo: "Presidente da direcção" },
      { nome: "Hélder Brás", cargo: "Tesoureiro" }
    ],
    beneficiarios: [
      {
        nome: "Soraia Pacheco Neto",
        nascimento: "14 de Janeiro de 1988",
        naturalidade: "Luanda",
        nacionalidade: "Angolana",
        estadoCivil: "Solteira",
        conjuge: "—",
        residencia: "Angola",
        morada: "Mussulo, Luanda",
        documento: "Bilhete de identidade 0000000106LA088",
        emissao: "Emitido em 14 de Janeiro de 2023, válido até 14 de Janeiro de 2033",
        nif: "0000000106",
        telefone: "+244 923 000 207",
        email: "soraia.pacheco@mail.ao",
        desde: "12 de Junho de 2016",
        ppe: "Não",
        criterio: "Presidente do órgão executivo da associação.",
        fundamento: "Artigo 11.º, n.º 1, alínea b)"
      },
      {
        nome: "Hélder Brás",
        nascimento: "2 de Outubro de 1982",
        naturalidade: "Luanda",
        nacionalidade: "Angolana",
        estadoCivil: "Casado",
        conjuge: "Nádia Brás — comunhão de adquiridos",
        residencia: "Angola",
        morada: "Mussulo, Luanda",
        documento: "Bilhete de identidade 0000000112LA082",
        emissao: "Emitido em 2 de Outubro de 2020, válido até 2 de Outubro de 2030",
        nif: "0000000112",
        telefone: "+244 923 000 208",
        email: "helder.bras@mail.ao",
        desde: "12 de Junho de 2016",
        ppe: "Não",
        criterio: "Tesoureiro do órgão executivo.",
        fundamento: "Artigo 11.º, n.º 1, alínea b)"
      }
    ],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Associação",
        nome: "Associação Cultural do Mussulo",
        detalhe: "Associação",
        filhos: [
          {
            tipo: "pessoa",
            papel: "Beneficiária efectiva",
            nome: "Soraia Pacheco Neto",
            detalhe: "Presidente · art. 11.º, al. b)",
            filhos: []
          },
          {
            tipo: "pessoa",
            papel: "Beneficiário efectivo",
            nome: "Hélder Brás",
            detalhe: "Tesoureiro · art. 11.º, al. b)",
            filhos: []
          }
        ]
      }
    ],
    documentos: [
      { nome: "Escritura e estatutos", alvo: "Associação", estado: "Juntos" },
      { nome: "Acta de eleição dos órgãos", alvo: "Direcção", estado: "Junta" }
    ],
    declarante: {
      nome: "Soraia Pacheco Neto",
      qualidade: "Presidente",
      nif: "0000000106",
      domicilio: "Mussulo",
      cedula: "—",
      poderes: "Representação estatutária"
    },
    historico: [
      { data: "2 de Novembro de 2026", facto: "Declaração inicial apresentada directo na Central." }
    ]
  },
  {
    id: "delta-reef",
    firma: "Delta Reef — Sucursal de Luanda",
    nif: "0000000008",
    matricula: "SUC-2024-00009",
    natureza: "Sucursal de sociedade estrangeira",
    canal: "Registo comercial",
    cae: "70200 — Consultoria para os negócios",
    objecto: "Escritório de representação para serviços de consultoria.",
    sede: "Avenida Talatona, n.º 90, Luanda",
    provincia: "Luanda",
    constituicao: "18 de Novembro de 2024",
    capital: "Dependente da sociedade-mãe",
    email: "luanda@deltareef.ao",
    telefone: "+244 923 000 108",
    estadoEntidade: "Activa",
    estadoRegisto: "Validado com ressalva",
    tom: "atencao",
    sinais: ["validado", "ressalva", "fora-gue"],
    resumo: "Claire Fonteneau detém 100% da sociedade-mãe. Não foi indicado representante fiscal.",
    gueSabe: "Sucursal inscrita no registo comercial. A sociedade-mãe está no Dubai.",
    crbeAcrescenta: "Identifica a pessoa singular da sociedade-mãe, não residente. O artigo 20.º, n.º 5, pede o representante fiscal caso exista. Não foi indicado: a declaração entra, com ressalva.",
    confirmacaoTexto: "Declaração inicial recebida. Próxima confirmação: 31 de Março de 2027.",
    palavras: ["delta", "reef", "sucursal", "claire", "fonteneau", "dubai", "fiscal"],
    socios: [
      { nome: "Claire Fonteneau", detalhe: "100% da Delta Reef DMCC, sociedade-mãe, Dubai" }
    ],
    espelhoNota: "O representante fiscal indica-se quando existe. A declaração está validada, com essa ressalva.",
    administracao: [{ nome: "Nuno Caley", cargo: "Responsável pela sucursal" }],
    beneficiarios: [
      {
        nome: "Claire Fonteneau",
        nascimento: "30 de Abril de 1981",
        naturalidade: "Lyon",
        nacionalidade: "Francesa",
        estadoCivil: "Solteira",
        conjuge: "—",
        residencia: "Emirados Árabes Unidos",
        morada: "Marina, Dubai",
        documento: "Passaporte FR-884120",
        emissao: "Emitido em 1 de Junho de 2022, válido até 1 de Junho de 2032",
        nif: "Sem NIF angolano · identificador AE-8841",
        telefone: "+971 50 000 0109",
        email: "claire.fonteneau@deltareef.ae",
        desde: "18 de Novembro de 2024",
        ppe: "Não",
        criterio: "Detém 100% da sociedade-mãe cujo estabelecimento em Angola é a sucursal.",
        fundamento: "Artigo 8.º, n.º 1, alínea a), na sociedade-mãe. Artigo 20.º, n.º 5, quanto ao representante fiscal."
      }
    ],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Sucursal",
        nome: "Delta Reef — Sucursal de Luanda",
        detalhe: "NIF 0000000008",
        filhos: [
          {
            tipo: "intermedia",
            papel: "Sociedade-mãe",
            nome: "Delta Reef DMCC",
            detalhe: "Dubai",
            filhos: [
              {
                tipo: "pessoa",
                papel: "Beneficiária efectiva",
                nome: "Claire Fonteneau",
                detalhe: "100% · não residente · sem representante fiscal",
                filhos: []
              }
            ]
          }
        ]
      }
    ],
    documentos: [
      { nome: "Certidão da sociedade-mãe", alvo: "Delta Reef DMCC", estado: "Junta" },
      { nome: "Passaporte", alvo: "Claire Fonteneau", estado: "Junto" },
      { nome: "Representante fiscal", alvo: "Não residente", estado: "Não indicado" }
    ],
    declarante: {
      nome: "Nuno Caley",
      qualidade: "Responsável pela sucursal",
      nif: "0000000113",
      domicilio: "Talatona, Luanda",
      cedula: "—",
      poderes: "Procuração da sociedade-mãe"
    },
    historico: [
      { data: "18 de Novembro de 2024", facto: "Inscrição da sucursal no registo comercial." },
      { data: "1 de Dezembro de 2026", facto: "Declaração recebida com ressalva de representante fiscal." }
    ]
  },
  {
    id: "estaleiro",
    firma: "Estaleiro da Corimba, Lda.",
    nif: "0000000009",
    matricula: "LDA-2026-00003",
    natureza: "Sociedade por quotas",
    canal: "Registo comercial",
    cae: "30110 — Construção de embarcações",
    objecto: "Construção e reparação de embarcações de recreio.",
    sede: "Corimba, Samba, Luanda",
    provincia: "Luanda",
    constituicao: "Em constituição",
    capital: "8.000.000,00 Kz",
    email: "corimba@mail.ao",
    telefone: "+244 923 000 109",
    estadoEntidade: "Em constituição",
    estadoRegisto: "Em preenchimento",
    tom: "atencao",
    sinais: ["preenchimento"],
    resumo: "Rosa Cambuta com 40% directos. Mateus Silva com 42% económicos, via Corimba Participações.",
    gueSabe: "Declaração inicial ainda não submetida. A constituição está em curso.",
    crbeAcrescenta: "Mostra a cadeia: Rosa Cambuta com 40% directos e Mateus Silva com 42% indirectos, via Corimba Participações.",
    confirmacaoTexto: "Ainda em preenchimento. Não há comprovativo.",
    palavras: ["estaleiro", "corimba", "mateus", "rosa", "42", "silva", "cambuta"],
    socios: [
      { nome: "Corimba Participações, Lda.", detalhe: "60% · sociedade intermédia" },
      { nome: "Rosa Cambuta", detalhe: "40% · pessoa singular · directa" }
    ],
    espelhoNota: "Mateus Silva não aparece na certidão do Estaleiro. Aparece porque detém 70% da Corimba Participações.",
    administracao: [{ nome: "Rosa Cambuta", cargo: "Gerente" }],
    beneficiarios: [
      {
        nome: "Rosa Cambuta",
        nascimento: "9 de Setembro de 1986",
        naturalidade: "Luanda",
        nacionalidade: "Angolana",
        estadoCivil: "Solteira",
        conjuge: "—",
        residencia: "Angola",
        morada: "Samba, Luanda",
        documento: "Bilhete de identidade 0000000108LA086",
        emissao: "Emitido em 9 de Setembro de 2021, válido até 9 de Setembro de 2031",
        nif: "0000000108",
        telefone: "+244 923 000 308",
        email: "rosa.cambuta@mail.ao",
        desde: "Data da constituição",
        ppe: "Não",
        criterio: "40% directos do capital e dos votos.",
        fundamento: "Artigo 8.º, n.º 1, alínea a)"
      },
      {
        nome: "Mateus Silva",
        nascimento: "21 de Janeiro de 1975",
        naturalidade: "Sumbe",
        nacionalidade: "Angolana",
        estadoCivil: "Casado",
        conjuge: "Lina Silva — comunhão de adquiridos",
        residencia: "Angola",
        morada: "Talatona, Luanda",
        documento: "Bilhete de identidade 0000000107LA075",
        emissao: "Emitido em 21 de Janeiro de 2020, válido até 21 de Janeiro de 2030",
        nif: "0000000107",
        telefone: "+244 923 000 307",
        email: "mateus.silva@mail.ao",
        desde: "Data da constituição",
        ppe: "Não",
        criterio: "70% da Corimba Participações, que detém 60% do Estaleiro. Participação económica: 42%.",
        fundamento: "Artigo 8.º, n.º 1, alínea b). O limiar de 25% é presuntivo e está ultrapassado."
      }
    ],
    cadeia: [
      {
        tipo: "entidade",
        papel: "Entidade em constituição",
        nome: "Estaleiro da Corimba, Lda.",
        detalhe: "Ainda em preenchimento",
        filhos: [
          {
            tipo: "pessoa",
            papel: "Beneficiária efectiva",
            nome: "Rosa Cambuta",
            detalhe: "40% directo",
            filhos: []
          },
          {
            tipo: "intermedia",
            papel: "Sociedade intermédia",
            nome: "Corimba Participações, Lda.",
            detalhe: "60% do Estaleiro",
            filhos: [
              {
                tipo: "pessoa",
                papel: "Beneficiário efectivo",
                nome: "Mateus Silva",
                detalhe: "70% da intermédia · 42% económico",
                filhos: []
              }
            ]
          }
        ]
      }
    ],
    documentos: [
      { nome: "Projecto de estatutos", alvo: "Empresa", estado: "Em minuta" },
      { nome: "Organograma", alvo: "Cadeia", estado: "Por associar" }
    ],
    declarante: {
      nome: "Rosa Cambuta",
      qualidade: "Gerente designada",
      nif: "0000000108",
      domicilio: "Corimba, Samba",
      cedula: "—",
      poderes: "Gerência proposta nos estatutos"
    },
    historico: [
      { data: "17 de Dezembro de 2026", facto: "Minuta de declaração. Ainda não submetida." }
    ]
  }
];

function entidadePorId(id) {
  return ENTIDADES.find(function (entidade) {
    return entidade.id === id;
  });
}
