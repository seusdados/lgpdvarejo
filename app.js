// Application data - Complete and corrected dataset
const appData = {
  "introducao_lgpd": {
    "definicao": "A Lei Geral de Proteção de Dados Pessoais (LGPD) é a legislação brasileira que regula o tratamento de dados pessoais por pessoas físicas e jurídicas, públicas e privadas.",
    "objetivos": [
      "Proteger direitos fundamentais de liberdade e privacidade",
      "Formar regime de proteção para dados pessoais",
      "Regulamentar tratamento de dados pessoais",
      "Estabelecer parâmetros para desenvolvimento econômico"
    ],
    "historico": {
      "2010": "Início das discussões sobre marco civil da internet no Brasil",
      "2014": "Aprovação do Marco Civil da Internet (Lei 12.965/14)",
      "2016": "Entrada em vigor do Regulamento Geral de Proteção de Dados na Europa",
      "2018": "Sanção da Lei Geral de Proteção de Dados Pessoais (Lei 13.709/18)",
      "2020": "Início da vigência da LGPD em setembro",
      "2021": "Início da aplicação de sanções pela Autoridade Nacional"
    },
    "beneficios": [
      "Maior controle dos cidadãos sobre seus dados",
      "Redução de riscos de vazamentos",
      "Aumento da confiança dos consumidores",
      "Padronização de práticas de segurança",
      "Vantagem competitiva para empresas conformes"
    ]
  },
  "conceitos_fundamentais": {
    "dados_pessoais": {
      "definicao": "Informação relacionada a pessoa natural identificada ou identificável",
      "exemplos_varejo": ["Nome", "CPF", "E-mail", "Telefone", "Endereço", "Histórico de compras"],
      "identificadores": ["Diretos (nome, CPF)", "Indiretos (IP, cookies, ID do cliente)"]
    },
    "dados_sensiveis": {
      "definicao": "Dado pessoal sobre origem racial, convicção religiosa, opinião política, saúde, vida sexual, biometria, genética",
      "exemplos_varejo": ["Compra de medicamentos", "Produtos dietéticos", "Literatura religiosa", "Biometria para acesso"],
      "protecao_especial": "Requer bases legais específicas e cuidados extras"
    },
    "agentes_tratamento": {
      "titular": {
        "definicao": "Pessoa natural a quem se referem os dados pessoais",
        "exemplo": "Cliente que faz compras na loja",
        "direitos": 8
      },
      "controlador": {
        "definicao": "Pessoa que toma decisões sobre tratamento de dados",
        "exemplo": "Supermercado, loja online",
        "responsabilidades": ["Definir finalidades", "Garantir conformidade", "Atender direitos"]
      },
      "operador": {
        "definicao": "Pessoa que realiza tratamento em nome do controlador",
        "exemplo": "Empresa de entrega, operadora de cartão",
        "obrigacoes": ["Seguir instruções", "Garantir segurança", "Comunicar incidentes"]
      }
    },
    "principios": [
      {"nome": "Finalidade", "descricao": "Propósitos legítimos, específicos e informados"},
      {"nome": "Adequação", "descricao": "Compatibilidade com finalidades informadas"},
      {"nome": "Necessidade", "descricao": "Limitação ao mínimo necessário"},
      {"nome": "Livre acesso", "descricao": "Consulta facilitada sobre forma e duração"},
      {"nome": "Qualidade dos dados", "descricao": "Exatidão, clareza e atualização"},
      {"nome": "Transparência", "descricao": "Informações claras e acessíveis"},
      {"nome": "Segurança", "descricao": "Medidas técnicas e administrativas"},
      {"nome": "Prevenção", "descricao": "Adoção de medidas preventivas"},
      {"nome": "Não discriminação", "descricao": "Impossibilidade de realização para fins discriminatórios"},
      {"nome": "Responsabilização", "descricao": "Demonstração de adoção de medidas eficazes"}
    ]
  },
  // CORREÇÃO 1: Bases legais completas - TODAS as 10+8 bases
  "bases_legais_completas": {
    "dados_comuns_art7": [
      {
        "numero": "I",
        "base": "Consentimento",
        "descricao": "Mediante fornecimento de consentimento pelo titular",
        "exemplo_varejo": "Cliente autoriza recebimento de ofertas por e-mail",
        "cor": "#3B82F6"
      },
      {
        "numero": "II", 
        "base": "Obrigação Legal",
        "descricao": "Para cumprimento de obrigação legal ou regulatória pelo controlador",
        "exemplo_varejo": "CPF na nota fiscal conforme legislação tributária",
        "cor": "#10B981"
      },
      {
        "numero": "III",
        "base": "Políticas Públicas", 
        "descricao": "Pela administração pública para execução de políticas públicas",
        "exemplo_varejo": "Dados para programas governamentais de auxílio",
        "cor": "#F59E0B"
      },
      {
        "numero": "IV",
        "base": "Estudos e Pesquisas",
        "descricao": "Para realização de estudos por órgão de pesquisa",
        "exemplo_varejo": "Pesquisa de mercado com dados anonimizados",
        "cor": "#8B5CF6"
      },
      {
        "numero": "V",
        "base": "Execução de Contrato",
        "descricao": "Para execução de contrato ou procedimentos preliminares",
        "exemplo_varejo": "Dados para entrega de produto comprado",
        "cor": "#EC4899"
      },
      {
        "numero": "VI",
        "base": "Exercício de Direitos",
        "descricao": "Para exercício regular de direitos em processo judicial, administrativo ou arbitral",
        "exemplo_varejo": "Dados para defesa em ação judicial",
        "cor": "#06B6D4"
      },
      {
        "numero": "VII",
        "base": "Proteção da Vida",
        "descricao": "Para proteção da vida ou da incolumidade física do titular ou de terceiro",
        "exemplo_varejo": "Emergência médica nas dependências da loja",
        "cor": "#EF4444"
      },
      {
        "numero": "VIII",
        "base": "Tutela da Saúde",
        "descricao": "Para tutela da saúde por profissionais de saúde ou por entidades sanitárias",
        "exemplo_varejo": "Controle sanitário de alimentos em farmácias/mercados",
        "cor": "#84CC16"
      },
      {
        "numero": "IX",
        "base": "Legítimo Interesse",
        "descricao": "Quando necessário para atender aos interesses legítimos do controlador ou de terceiro",
        "exemplo_varejo": "Prevenção a fraudes e segurança da loja",
        "cor": "#F97316"
      },
      {
        "numero": "X",
        "base": "Proteção do Crédito",
        "descricao": "Para proteção do crédito conforme disposto na legislação pertinente",
        "exemplo_varejo": "Análise de crédito para parcelamento ou crediário",
        "cor": "#6366F1"
      }
    ],
    "dados_sensiveis_art11": [
      {
        "numero": "I",
        "base": "Consentimento Específico",
        "descricao": "Consentimento específico e destacado para finalidades específicas",
        "exemplo_varejo": "Autorização para coleta de biometria para acesso",
        "cor": "#DC2626"
      },
      {
        "numero": "II",
        "base": "Obrigação Legal",
        "descricao": "Cumprimento de obrigação legal ou regulatória pelo controlador",
        "exemplo_varejo": "Controle de medicamentos controlados",
        "cor": "#059669"
      },
      {
        "numero": "III",
        "base": "Políticas Públicas",
        "descricao": "Compartilhamento para execução de políticas públicas",
        "exemplo_varejo": "Dados de saúde para vigilância sanitária",
        "cor": "#D97706"
      },
      {
        "numero": "IV",
        "base": "Estudos e Pesquisas",
        "descricao": "Realização de estudos por órgão de pesquisa com anonimização",
        "exemplo_varejo": "Pesquisa epidemiológica com dados anonimizados",
        "cor": "#7C3AED"
      },
      {
        "numero": "V",
        "base": "Exercício de Direitos",
        "descricao": "Exercício regular de direitos em processo judicial, administrativo ou arbitral",
        "exemplo_varejo": "Dados de saúde em processo trabalhista",
        "cor": "#BE185D"
      },
      {
        "numero": "VI",
        "base": "Proteção da Vida",
        "descricao": "Proteção da vida ou da incolumidade física do titular ou terceiro",
        "exemplo_varejo": "Dados médicos em emergência na loja",
        "cor": "#DC2626"
      },
      {
        "numero": "VII",
        "base": "Tutela da Saúde",
        "descricao": "Tutela da saúde por profissionais de saúde ou entidades sanitárias",
        "exemplo_varejo": "Histórico médico para dispensação de medicamentos",
        "cor": "#16A34A"
      },
      {
        "numero": "VIII",
        "base": "Prevenção à Fraude",
        "descricao": "Garantia da prevenção à fraude e à segurança do titular",
        "exemplo_varejo": "Biometria para prevenir fraudes em pagamentos",
        "cor": "#EA580C"
      }
    ]
  },
  "alta_gestao": {
    "responsabilidades_board": [
      "Definir política corporativa de proteção de dados",
      "Aprovar orçamento para adequação à LGPD",
      "Nomear DPO e definir estrutura de governança",
      "Supervisionar gestão de riscos relacionados a dados",
      "Aprovar contratos estratégicos com cláusulas de proteção",
      "Definir apetite a risco para tratamento de dados",
      "Comunicar-se com stakeholders sobre conformidade"
    ],
    "impactos_continuidade": {
      "financeiros": [
        {"impacto": "Multas", "descricao": "Até 2% do faturamento anual, limitado a R$ 50 milhões"},
        {"impacto": "Perda de receita", "descricao": "Suspensão de atividades que envolvam dados"},
        {"impacto": "Custos de adequação", "descricao": "Investimento em tecnologia, consultoria, treinamento"},
        {"impacto": "Indenizações", "descricao": "Danos morais coletivos e individuais"}
      ],
      "operacionais": [
        {"impacto": "Interrupção de vendas", "descricao": "Proibição de coletar dados essenciais ao negócio"},
        {"impacto": "Perda de eficiência", "descricao": "Limitações no uso de dados para otimização"},
        {"impacto": "Retrabalho", "descricao": "Adequação de processos e sistemas"},
        {"impacto": "Compliance", "descricao": "Recursos dedicados permanentemente à conformidade"}
      ],
      "reputacionais": [
        {"impacto": "Confiança do cliente", "descricao": "Perda de credibilidade no tratamento de dados"},
        {"impacto": "Imagem corporativa", "descricao": "Associação com vazamentos e falhas de segurança"},
        {"impacto": "Relacionamento stakeholders", "descricao": "Impacto em investidores, parceiros, fornecedores"},
        {"impacto": "Competitividade", "descricao": "Desvantagem frente a concorrentes conformes"}
      ]
    },
    "perda_contratos": [
      {"setor": "Setor público", "motivo": "Exigência de conformidade em licitações"},
      {"setor": "Grandes corporações", "motivo": "Due diligence de proteção de dados"},
      {"setor": "Parceiros internacionais", "motivo": "Adequação a padrões globais"},
      {"setor": "Fornecedores exigentes", "motivo": "Cláusulas contratuais rígidas"}
    ],
    "vantagens_competitivas": [
      {"vantagem": "Diferenciação", "descricao": "Transparência como valor de marca"},
      {"vantagem": "Confiança", "descricao": "Relacionamento mais sólido com clientes"},
      {"vantagem": "Eficiência", "descricao": "Processos otimizados e seguros"},
      {"vantagem": "Inovação", "descricao": "Produtos e serviços orientados à privacidade"}
    ],
    "kpis_conformidade": [
      {"indicador": "Tempo médio de resposta a solicitações", "meta": "≤ 15 dias"},
      {"indicador": "Percentual de funcionários treinados", "meta": "100%"},
      {"indicador": "Número de incidentes reportados", "meta": "< 5 por ano"},
      {"indicador": "Tempo de detecção de incidentes", "meta": "≤ 24 horas"},
      {"indicador": "Contratos adequados à LGPD", "meta": "100%"},
      {"indicador": "Políticas atualizadas", "meta": "Revisão anual"}
    ]
  },
  // CORREÇÃO 2: Direitos dos titulares completos - TODOS os 8 direitos
  "direitos_titulares_completos": [
    {
      "numero": "I",
      "direito": "Confirmação da Existência de Tratamento",
      "descricao": "Confirmação da existência de tratamento de dados pessoais",
      "exemplo_varejo": "Cliente pergunta se supermercado possui seus dados",
      "como_atender": "Verificar sistemas e confirmar se há dados do titular",
      "prazo": "15 dias",
      "icone": "search",
      "cor": "#3B82F6"
    },
    {
      "numero": "II",
      "direito": "Acesso aos Dados",
      "descricao": "Acesso aos dados pessoais tratados",
      "exemplo_varejo": "Cliente quer ver seu histórico completo de compras",
      "como_atender": "Gerar relatório com todos os dados do titular",
      "prazo": "15 dias",
      "icone": "download",
      "cor": "#10B981"
    },
    {
      "numero": "III",
      "direito": "Correção de Dados",
      "descricao": "Correção de dados incompletos, inexatos ou desatualizados",
      "exemplo_varejo": "Atualizar telefone e endereço no cadastro",
      "como_atender": "Alterar dados nos sistemas e confirmar alteração",
      "prazo": "15 dias",
      "icone": "edit",
      "cor": "#F59E0B"
    },
    {
      "numero": "IV",
      "direito": "Anonimização, Bloqueio ou Eliminação",
      "descricao": "Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos",
      "exemplo_varejo": "Excluir dados após cancelamento do programa de fidelidade",
      "como_atender": "Avaliar necessidade e proceder conforme solicitação",
      "prazo": "15 dias",
      "icone": "trash",
      "cor": "#EF4444"
    },
    {
      "numero": "V",
      "direito": "Portabilidade",
      "descricao": "Portabilidade dos dados a outro fornecedor de serviço ou produto",
      "exemplo_varejo": "Transferir histórico de compras para novo supermercado",
      "como_atender": "Fornecer dados em formato estruturado",
      "prazo": "15 dias",
      "icone": "share",
      "cor": "#8B5CF6"
    },
    {
      "numero": "VI",
      "direito": "Eliminação de Dados com Consentimento",
      "descricao": "Eliminação dos dados tratados com consentimento (salvo exceções legais)",
      "exemplo_varejo": "Excluir dados de marketing após revogação",
      "como_atender": "Eliminar dados baseados em consentimento",
      "prazo": "15 dias",
      "icone": "x-circle",
      "cor": "#EC4899"
    },
    {
      "numero": "VII",
      "direito": "Informação sobre Compartilhamento",
      "descricao": "Informação sobre entidades com as quais os dados foram compartilhados",
      "exemplo_varejo": "Saber quais parceiros receberam dados do programa fidelidade",
      "como_atender": "Listar todas as entidades que receberam dados",
      "prazo": "15 dias",
      "icone": "users",
      "cor": "#06B6D4"
    },
    {
      "numero": "VIII",
      "direito": "Informação sobre Não Consentimento",
      "descricao": "Informação sobre possibilidade de não consentir e consequências da negativa",
      "exemplo_varejo": "Explicar o que acontece se não autorizar marketing",
      "como_atender": "Informar consequências de forma clara e transparente",
      "prazo": "Imediato",
      "icone": "info",
      "cor": "#84CC16"
    }
  ],
  "programas_fidelidade": {
    "dados_tipicos": ["CPF", "Nome completo", "Data de nascimento", "E-mail", "Telefone", "Endereço", "Histórico de compras", "Preferências", "Pontos acumulados"],
    "finalidades": ["Acúmulo e resgate de pontos", "Personalização de ofertas", "Análise comportamental", "Marketing direcionado", "Prevenção a fraudes"],
    "bases_legais_aplicaveis": [
      {"finalidade": "Controle de pontos", "base": "Execução de contrato"},
      {"finalidade": "Marketing por e-mail", "base": "Consentimento"},
      {"finalidade": "Análise comportamental", "base": "Legítimo interesse"},
      {"finalidade": "Prevenção fraudes", "base": "Legítimo interesse"},
      {"finalidade": "Personalização de ofertas", "base": "Legítimo interesse"}
    ],
    "cuidados_especiais": [
      "Explicar claramente regras do programa",
      "Permitir cancelamento fácil",
      "Proteger dados compartilhados com parceiros",
      "Não usar dados sensíveis para discriminação",
      "Manter histórico apenas pelo tempo necessário",
      "Obter consentimento específico para marketing",
      "Permitir opt-out de comunicações"
    ]
  },
  "fornecedores_operadores": [
    {"tipo": "Operadoras de Pagamento", "dados_acessados": ["Dados do cartão", "Valor da transação", "Data e hora"], "cuidados": ["Certificação PCI-DSS", "Contratos específicos", "Auditoria regular"], "clausulas_contratuais": ["Limitação de uso", "Medidas de segurança", "Comunicação de incidentes"]},
    {"tipo": "Empresas de Entrega", "dados_acessados": ["Nome", "Endereço", "Telefone", "Detalhes do produto"], "cuidados": ["Acesso limitado ao necessário", "Exclusão após entrega", "Proibição de marketing"], "clausulas_contratuais": ["Finalidade específica", "Prazo de retenção", "Vedação de uso próprio"]},
    {"tipo": "Plataformas de E-commerce", "dados_acessados": ["Todos os dados do cliente", "Dados de navegação", "Histórico"], "cuidados": ["Localização dos servidores", "Backups seguros", "Direitos de auditoria"], "clausulas_contratuais": ["Subcontratação", "Transferência internacional", "Término do contrato"]},
    {"tipo": "Empresas de Marketing", "dados_acessados": ["E-mail", "Preferências", "Histórico de compras"], "cuidados": ["Consentimento específico", "Segmentação adequada", "Controle de campanhas"], "clausulas_contratuais": ["Uso limitado", "Proibição de revenda", "Exclusão após campanha"]}
  ],
  "incidentes_seguranca": {
    "tipos_comuns": [
      {"tipo": "Vazamento de base de clientes", "gravidade": "Alta", "exemplo": "Lista de e-mails enviada por engano"},
      {"tipo": "Acesso não autorizado", "gravidade": "Média", "exemplo": "Funcionário acessou dados sem permissão"},
      {"tipo": "Perda de dispositivo", "gravidade": "Alta", "exemplo": "Notebook com dados foi roubado"},
      {"tipo": "Falha de sistema", "gravidade": "Baixa", "exemplo": "Sistema fora do ar impedindo acesso aos dados"},
      {"tipo": "Ataque cibernético", "gravidade": "Alta", "exemplo": "Ransomware criptografou base de dados"}
    ]
  },
  "dpo_cppd": {
    "dpo_funcoes": [
      "Receber reclamações dos clientes sobre dados",
      "Comunicar-se com a ANPD quando necessário",
      "Treinar funcionários sobre proteção de dados",
      "Monitorar conformidade com LGPD",
      "Orientar sobre melhores práticas",
      "Realizar avaliações de impacto à proteção de dados",
      "Atuar como ponto focal para questões de proteção de dados"
    ],
    "cppd_estrutura": [
      {"cargo": "Presidente do Comitê", "responsabilidade": "Coordenar ações e reportar à alta direção"},
      {"cargo": "Representante Jurídico", "responsabilidade": "Fornecer orientações legais e regulamentares"},
      {"cargo": "Representante de TI", "responsabilidade": "Implementar medidas técnicas de segurança"},
      {"cargo": "Representante Comercial", "responsabilidade": "Adequar processos de venda e marketing"},
      {"cargo": "Representante de RH", "responsabilidade": "Gerenciar dados de funcionários e treinamentos"}
    ]
  },
  "conformidade": {
    "documentos_obrigatorios": [
      "Política de Privacidade atualizada",
      "Termos de Uso para e-commerce",
      "Registros das atividades de tratamento",
      "Contratos com fornecedores adequados à LGPD",
      "Plano de resposta a incidentes",
      "Procedimentos para atendimento de direitos dos titulares",
      "Política de segurança da informação"
    ],
    "checklist_implementacao": [
      {"item": "Mapear todos os dados coletados e tratados", "concluido": false},
      {"item": "Definir bases legais para cada uso de dados", "concluido": false},
      {"item": "Criar processo para atendimento de direitos dos titulares", "concluido": false},
      {"item": "Nomear DPO ou responsável pela proteção de dados", "concluido": false},
      {"item": "Treinar funcionários sobre LGPD", "concluido": false},
      {"item": "Revisar e adequar contratos com fornecedores", "concluido": false},
      {"item": "Implementar medidas técnicas de segurança", "concluido": false},
      {"item": "Criar plano de resposta a incidentes", "concluido": false},
      {"item": "Atualizar políticas de privacidade e termos de uso", "concluido": false},
      {"item": "Estabelecer governança de dados", "concluido": false}
    ]
  },
  "casos_praticos": [
    {"cenario": "Cliente quer cancelar programa de fidelidade", "acao": "1. Cancelar imediatamente; 2. Verificar se pode manter dados para outras finalidades; 3. Excluir dados desnecessários; 4. Confirmar cancelamento ao cliente", "prazo": "Imediato para cancelamento, 15 dias para exclusão"},
    {"cenario": "Vazamento de dados de clientes por e-mail", "acao": "1. Conter o incidente (recall do e-mail se possível); 2. Avaliar dados expostos e titulares afetados; 3. Documentar o incidente; 4. Comunicar ANPD em 3 dias úteis; 5. Comunicar clientes afetados; 6. Implementar medidas preventivas", "prazo": "3 dias úteis para comunicação"},
    {"cenario": "Cliente solicita acesso ao seu histórico de compras", "acao": "1. Verificar identidade do solicitante; 2. Localizar todos os dados do titular; 3. Preparar relatório completo; 4. Entregar informações de forma segura", "prazo": "15 dias corridos"},
    {"cenario": "Funcionário acessou dados sem autorização", "acao": "1. Investigar o escopo do acesso indevido; 2. Documentar o incidente; 3. Aplicar medidas disciplinares; 4. Avaliar necessidade de comunicação à ANPD; 5. Reforçar controles de acesso", "prazo": "3 dias úteis se houver risco aos titulares"},
    {"cenario": "Fornecedor solicita dados de clientes", "acao": "1. Verificar se há base legal válida; 2. Avaliar necessidade e proporcionalidade; 3. Verificar contrato de processamento; 4. Documentar o compartilhamento; 5. Informar titulares se necessário", "prazo": "Antes do compartilhamento"}
  ]
};

// DOM elements and state
let currentSection = 'home';
let currentProfile = 'operacional';

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    initializeNavigation();
    initializeProfileSelector();
    loadAllContent();
    setupInteractiveElements();
});

// Profile selector functionality
function initializeProfileSelector() {
    const profileSelect = document.getElementById('user-profile');
    if (profileSelect) {
        profileSelect.addEventListener('change', function() {
            currentProfile = this.value;
            updateContentForProfile();
        });
    }
}

function updateContentForProfile() {
    console.log(`Profile changed to: ${currentProfile}`);
}

// FIXED Navigation functionality
function initializeNavigation() {
    console.log('Initializing navigation...');
    
    const navLinks = document.querySelectorAll('.nav-link');
    const dashboardCards = document.querySelectorAll('.dashboard-card');
    
    console.log(`Found ${navLinks.length} nav links and ${dashboardCards.length} dashboard cards`);
    
    navLinks.forEach((link, index) => {
        const section = link.getAttribute('data-section');
        console.log(`Setting up nav link ${index}: ${section}`);
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`Nav link clicked: ${section}`);
            navigateToSection(section);
        });
    });

    dashboardCards.forEach((card, index) => {
        const section = card.getAttribute('data-section');
        console.log(`Setting up dashboard card ${index}: ${section}`);
        
        card.addEventListener('click', function(e) {
            console.log(`Dashboard card clicked: ${section}`);
            navigateToSection(section);
        });
    });
    
    console.log('Navigation initialization complete');
}

function navigateToSection(section) {
    console.log(`Navigating to section: ${section}`);
    
    // Update active navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === section) {
            link.classList.add('active');
            console.log(`Set active nav: ${section}`);
        }
    });

    // Show/hide sections - CORRECTED
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    
    // Map sections to their IDs - CORRECTED
    const sectionMappings = {
        'home': 'home-section',
        'o-que-e-lgpd': 'o-que-e-lgpd-section',
        'conceitos-fundamentais': 'conceitos-fundamentais-section',
        'lgpd-varejo': 'lgpd-varejo-section',
        'alta-gestao': 'alta-gestao-section',
        'bases-legais': 'bases-legais-section',
        'direitos': 'direitos-section',
        'dpo-governanca': 'dpo-governanca-section',
        'fidelidade': 'fidelidade-section',
        'fornecedores': 'fornecedores-section',
        'seguranca': 'seguranca-section',
        'conformidade': 'conformidade-section',
        'casos': 'casos-section'
    };
    
    const targetSectionId = sectionMappings[section];
    console.log(`Looking for section ID: ${targetSectionId}`);
    
    const targetSection = document.getElementById(targetSectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        console.log(`Successfully activated section: ${targetSectionId}`);
        
        // Scroll to top of main content
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.scrollTop = 0;
        }
    } else {
        console.error(`Section not found: ${targetSectionId}`);
        // List all available sections for debugging
        const allSections = document.querySelectorAll('.content-section');
        console.log('Available sections:', Array.from(allSections).map(s => s.id));
    }

    currentSection = section;
}

// Load all dynamic content
function loadAllContent() {
    console.log('Loading all content...');
    loadIntroducaoLGPD();
    loadConceitosFundamentais();
    loadBasesLegaisCompletas();
    loadAltaGestao();
    loadDireitosCompletos();
    loadDpoCppdData();
    loadFidelidadeData();
    loadFornecedoresData();
    loadIncidentesData();
    loadConformidadeData();
    loadCasosPraticosData();
    console.log('All content loaded');
}

// Load Introdução LGPD
function loadIntroducaoLGPD() {
    // Load objetivos
    const objetivosContainer = document.getElementById('objetivos-lgpd');
    if (objetivosContainer) {
        objetivosContainer.innerHTML = '';
        appData.introducao_lgpd.objetivos.forEach(objetivo => {
            const objetivoElement = document.createElement('div');
            objetivoElement.className = 'objetivo-item';
            objetivoElement.textContent = objetivo;
            objetivosContainer.appendChild(objetivoElement);
        });
    }

    // Load timeline corrigida
    const timelineContainer = document.getElementById('timeline-lgpd');
    if (timelineContainer) {
        timelineContainer.innerHTML = '';
        Object.entries(appData.introducao_lgpd.historico).forEach(([ano, evento]) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-year">${ano}</div>
                <div class="timeline-event">${evento}</div>
            `;
            timelineContainer.appendChild(timelineItem);
        });
    }

    // Load benefícios
    const beneficiosContainer = document.getElementById('beneficios-lgpd');
    if (beneficiosContainer) {
        beneficiosContainer.innerHTML = '';
        appData.introducao_lgpd.beneficios.forEach(beneficio => {
            const beneficioElement = document.createElement('div');
            beneficioElement.className = 'beneficio-item';
            beneficioElement.textContent = beneficio;
            beneficiosContainer.appendChild(beneficioElement);
        });
    }
}

// Load Conceitos Fundamentais
function loadConceitosFundamentais() {
    // Load tipos de dados
    const tiposDadosContainer = document.getElementById('tipos-dados');
    if (tiposDadosContainer) {
        tiposDadosContainer.innerHTML = '';
        tiposDadosContainer.className = 'tipos-dados';
        
        // Dados Pessoais
        const dadosPessoaisElement = document.createElement('div');
        dadosPessoaisElement.className = 'dado-tipo';
        dadosPessoaisElement.innerHTML = `
            <h4>Dados Pessoais</h4>
            <p>${appData.conceitos_fundamentais.dados_pessoais.definicao}</p>
            <div class="exemplos-dados">
                ${appData.conceitos_fundamentais.dados_pessoais.exemplos_varejo.map(ex => 
                    `<span class="exemplo-tag">${ex}</span>`
                ).join('')}
            </div>
        `;
        tiposDadosContainer.appendChild(dadosPessoaisElement);

        // Dados Sensíveis
        const dadosSensiveisElement = document.createElement('div');
        dadosSensiveisElement.className = 'dado-tipo';
        dadosSensiveisElement.innerHTML = `
            <h4>Dados Sensíveis</h4>
            <p>${appData.conceitos_fundamentais.dados_sensiveis.definicao}</p>
            <div class="exemplos-dados">
                ${appData.conceitos_fundamentais.dados_sensiveis.exemplos_varejo.map(ex => 
                    `<span class="exemplo-tag">${ex}</span>`
                ).join('')}
            </div>
            <p><strong>Atenção:</strong> ${appData.conceitos_fundamentais.dados_sensiveis.protecao_especial}</p>
        `;
        tiposDadosContainer.appendChild(dadosSensiveisElement);
    }

    // Load agentes de tratamento
    const agentesContainer = document.getElementById('agentes-tratamento');
    if (agentesContainer) {
        agentesContainer.innerHTML = '';
        agentesContainer.className = 'agentes-grid';
        
        Object.entries(appData.conceitos_fundamentais.agentes_tratamento).forEach(([key, agente]) => {
            const agenteElement = document.createElement('div');
            agenteElement.className = 'agente-item';
            const items = agente.responsabilidades || agente.obrigacoes || [`${agente.direitos} direitos garantidos`];
            agenteElement.innerHTML = `
                <h4>${agente.definicao.split(' ')[0]} (${key.charAt(0).toUpperCase() + key.slice(1)})</h4>
                <div class="agente-papel">${agente.definicao}</div>
                <p><strong>Exemplo:</strong> ${agente.exemplo}</p>
                <ul>
                    ${items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            `;
            agentesContainer.appendChild(agenteElement);
        });
    }

    // Load princípios
    const principiosContainer = document.getElementById('principios-lgpd');
    if (principiosContainer) {
        principiosContainer.innerHTML = '';
        appData.conceitos_fundamentais.principios.forEach(principio => {
            const principioElement = document.createElement('div');
            principioElement.className = 'principio-item';
            principioElement.innerHTML = `
                <div class="principio-nome">${principio.nome}</div>
                <p>${principio.descricao}</p>
            `;
            principiosContainer.appendChild(principioElement);
        });
    }
}

// CORREÇÃO 1: Load Bases Legais COMPLETAS - TODAS as 10+8 bases
function loadBasesLegaisCompletas() {
    // Load dados comuns (Art. 7º) - 10 bases
    const basesComuns = document.getElementById('bases-legais-comuns-grid');
    if (basesComuns) {
        basesComuns.innerHTML = '';
        appData.bases_legais_completas.dados_comuns_art7.forEach(base => {
            const baseElement = document.createElement('div');
            baseElement.className = 'base-legal-item';
            baseElement.style.borderLeftColor = base.cor;
            baseElement.innerHTML = `
                <h4>${base.numero} - ${base.base}</h4>
                <div class="quando-usar">
                    <strong>Base Legal:</strong> ${base.descricao}
                </div>
                <div class="exemplo-varejo">
                    <strong>Exemplo no Varejo:</strong> ${base.exemplo_varejo}
                </div>
            `;
            basesComuns.appendChild(baseElement);
        });
    }

    // Load dados sensíveis (Art. 11º) - 8 bases  
    const basesSensiveis = document.getElementById('bases-legais-sensiveis-grid');
    if (basesSensiveis) {
        basesSensiveis.innerHTML = '';
        appData.bases_legais_completas.dados_sensiveis_art11.forEach(base => {
            const baseElement = document.createElement('div');
            baseElement.className = 'base-legal-item';
            baseElement.style.borderLeftColor = base.cor;
            baseElement.innerHTML = `
                <h4>${base.numero} - ${base.base}</h4>
                <div class="quando-usar">
                    <strong>Base Legal:</strong> ${base.descricao}
                </div>
                <div class="exemplo-varejo">
                    <strong>Exemplo no Varejo:</strong> ${base.exemplo_varejo}
                </div>
            `;
            basesSensiveis.appendChild(baseElement);
        });
    }
}

// Load Alta Gestão
function loadAltaGestao() {
    // Load responsabilidades do board
    const responsabilidadesContainer = document.getElementById('responsabilidades-board');
    if (responsabilidadesContainer) {
        responsabilidadesContainer.innerHTML = '';
        appData.alta_gestao.responsabilidades_board.forEach(resp => {
            const respElement = document.createElement('div');
            respElement.className = 'responsabilidade-item';
            respElement.textContent = resp;
            responsabilidadesContainer.appendChild(respElement);
        });
    }

    // Setup tabs for impactos
    setTimeout(() => {
        setupImpactosTabs();
    }, 100);

    // Load perda de contratos
    const perdaContratosContainer = document.getElementById('perda-contratos');
    if (perdaContratosContainer) {
        perdaContratosContainer.innerHTML = '';
        appData.alta_gestao.perda_contratos.forEach(item => {
            const contratoElement = document.createElement('div');
            contratoElement.className = 'contrato-item';
            contratoElement.innerHTML = `
                <strong>${item.setor}:</strong> ${item.motivo}
            `;
            perdaContratosContainer.appendChild(contratoElement);
        });
    }

    // Load vantagem competitiva
    const vantagemContainer = document.getElementById('vantagem-competitiva');
    if (vantagemContainer) {
        vantagemContainer.innerHTML = '';
        appData.alta_gestao.vantagens_competitivas.forEach(item => {
            const vantagemElement = document.createElement('div');
            vantagemElement.className = 'vantagem-item';
            vantagemElement.innerHTML = `
                <strong>${item.vantagem}:</strong> ${item.descricao}
            `;
            vantagemContainer.appendChild(vantagemElement);
        });
    }

    // Load KPIs
    const kpisContainer = document.getElementById('kpis-conformidade');
    if (kpisContainer) {
        kpisContainer.innerHTML = '';
        appData.alta_gestao.kpis_conformidade.forEach(kpi => {
            const kpiElement = document.createElement('div');
            kpiElement.className = 'kpi-item';
            kpiElement.innerHTML = `
                <div class="kpi-indicator">${kpi.indicador}</div>
                <div class="kpi-meta">${kpi.meta}</div>
            `;
            kpisContainer.appendChild(kpiElement);
        });
    }
}

function setupImpactosTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const impactosContent = document.getElementById('impactos-content');
    
    if (!impactosContent || tabButtons.length === 0) {
        console.warn('Tabs elements not found');
        return;
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active tab
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Load content for selected tab
            const tabType = this.getAttribute('data-tab');
            loadImpactosContent(tabType, impactosContent);
        });
    });

    // Load initial content
    loadImpactosContent('financeiros', impactosContent);
}

function loadImpactosContent(type, container) {
    const impactos = appData.alta_gestao.impactos_continuidade[type];
    if (!impactos) return;

    container.innerHTML = '';
    impactos.forEach(impacto => {
        const impactoElement = document.createElement('div');
        impactoElement.className = 'impacto-item';
        impactoElement.innerHTML = `
            <strong>${impacto.impacto}:</strong> ${impacto.descricao}
        `;
        container.appendChild(impactoElement);
    });
}

// CORREÇÃO 2: Load Direitos dos Titulares COMPLETOS - TODOS os 8 direitos
function loadDireitosCompletos() {
    const direitosGrid = document.getElementById('direitos-completos-grid');
    if (direitosGrid) {
        direitosGrid.innerHTML = '';
        appData.direitos_titulares_completos.forEach(direito => {
            const direitoElement = document.createElement('div');
            direitoElement.className = 'direito-item';
            direitoElement.innerHTML = `
                <div class="direito-header">
                    <h4>${direito.numero} - ${direito.direito}</h4>
                    <span class="prazo-badge">${direito.prazo === 'Imediato' ? 'Imediato' : direito.prazo}</span>
                </div>
                <p>${direito.descricao}</p>
                <div class="direito-exemplo">
                    <strong>Exemplo no Varejo:</strong> ${direito.exemplo_varejo}
                </div>
                <div class="direito-como-atender">
                    <strong>Como Atender:</strong> ${direito.como_atender}
                </div>
            `;
            direitosGrid.appendChild(direitoElement);
        });
        console.log('Loaded all 8 rights of data subjects');
    }
}

// Load DPO e CPPD
function loadDpoCppdData() {
    // Load DPO functions
    const dpoFuncoes = document.getElementById('dpo-funcoes');
    if (dpoFuncoes) {
        dpoFuncoes.innerHTML = '';
        dpoFuncoes.className = 'dpo-funcoes';
        appData.dpo_cppd.dpo_funcoes.forEach(funcao => {
            const li = document.createElement('li');
            li.textContent = funcao;
            dpoFuncoes.appendChild(li);
        });
    }

    // Load CPPD structure
    const cppdEstrutura = document.getElementById('cppd-estrutura');
    if (cppdEstrutura) {
        cppdEstrutura.innerHTML = '';
        appData.dpo_cppd.cppd_estrutura.forEach(membro => {
            const membroElement = document.createElement('div');
            membroElement.className = 'cppd-item';
            membroElement.innerHTML = `
                <div class="cppd-cargo">${membro.cargo}</div>
                <p>${membro.responsabilidade}</p>
            `;
            cppdEstrutura.appendChild(membroElement);
        });
    }
}

// Load Fidelidade
function loadFidelidadeData() {
    // Load dados coletados
    const fidelidadeDados = document.getElementById('fidelidade-dados');
    if (fidelidadeDados) {
        fidelidadeDados.innerHTML = '';
        fidelidadeDados.className = 'fidelidade-dados';
        appData.programas_fidelidade.dados_tipicos.forEach(dado => {
            const dadoTag = document.createElement('span');
            dadoTag.className = 'dado-tag';
            dadoTag.textContent = dado;
            fidelidadeDados.appendChild(dadoTag);
        });
    }

    // Load bases legais aplicáveis
    const fidelidadeBases = document.getElementById('fidelidade-bases');
    if (fidelidadeBases) {
        fidelidadeBases.innerHTML = '';
        fidelidadeBases.className = 'fidelidade-bases';
        appData.programas_fidelidade.bases_legais_aplicaveis.forEach(item => {
            const baseElement = document.createElement('div');
            baseElement.className = 'base-fidelidade';
            baseElement.innerHTML = `
                <strong>${item.finalidade}:</strong> ${item.base}
            `;
            fidelidadeBases.appendChild(baseElement);
        });
    }

    // Load cuidados
    const fidelidadeCuidados = document.getElementById('fidelidade-cuidados');
    if (fidelidadeCuidados) {
        fidelidadeCuidados.innerHTML = '';
        fidelidadeCuidados.className = 'fidelidade-cuidados';
        appData.programas_fidelidade.cuidados_especiais.forEach(cuidado => {
            const cuidadoElement = document.createElement('div');
            cuidadoElement.className = 'cuidado-item';
            cuidadoElement.textContent = cuidado;
            fidelidadeCuidados.appendChild(cuidadoElement);
        });
    }
}

// Load Fornecedores
function loadFornecedoresData() {
    const fornecedoresGrid = document.getElementById('fornecedores-grid');
    if (fornecedoresGrid) {
        fornecedoresGrid.innerHTML = '';
        appData.fornecedores_operadores.forEach(fornecedor => {
            const fornecedorElement = document.createElement('div');
            fornecedorElement.className = 'fornecedor-item';
            fornecedorElement.innerHTML = `
                <div class="fornecedor-header">
                    <h4>${fornecedor.tipo}</h4>
                </div>
                <div class="fornecedor-dados">
                    <strong>Dados tratados:</strong> ${fornecedor.dados_acessados.join(', ')}
                </div>
                <div class="fornecedor-cuidados">
                    <strong>Cuidados importantes:</strong>
                    <ul>
                        ${fornecedor.cuidados.map(cuidado => `<li>${cuidado}</li>`).join('')}
                    </ul>
                    <strong>Cláusulas contratuais:</strong>
                    <ul>
                        ${fornecedor.clausulas_contratuais.map(clausula => `<li>${clausula}</li>`).join('')}
                    </ul>
                </div>
            `;
            fornecedoresGrid.appendChild(fornecedorElement);
        });
    }
}

// Load Incidentes
function loadIncidentesData() {
    const incidentesTipos = document.getElementById('incidentes-tipos');
    if (incidentesTipos) {
        incidentesTipos.innerHTML = '';
        appData.incidentes_seguranca.tipos_comuns.forEach(incidente => {
            const incidenteElement = document.createElement('div');
            incidenteElement.className = `incidente-item ${incidente.gravidade.toLowerCase()}`;
            incidenteElement.innerHTML = `
                <h4>${incidente.tipo}</h4>
                <p>${incidente.exemplo}</p>
                <span class="gravidade-badge ${incidente.gravidade.toLowerCase()}">
                    Gravidade ${incidente.gravidade}
                </span>
            `;
            incidentesTipos.appendChild(incidenteElement);
        });
    }
}

// Load Conformidade
function loadConformidadeData() {
    // Load checklist
    const checklistConformidade = document.getElementById('checklist-conformidade');
    if (checklistConformidade) {
        checklistConformidade.innerHTML = '';
        checklistConformidade.className = 'checklist-conformidade';
        appData.conformidade.checklist_implementacao.forEach((item, index) => {
            const checklistItem = document.createElement('div');
            checklistItem.className = 'checklist-item';
            checklistItem.innerHTML = `
                <input type="checkbox" id="checklist-${index}" ${item.concluido ? 'checked' : ''}>
                <label for="checklist-${index}">${item.item}</label>
            `;
            checklistConformidade.appendChild(checklistItem);

            // Add event listener to checkbox
            const checkbox = checklistItem.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', function() {
                appData.conformidade.checklist_implementacao[index].concluido = this.checked;
                updateChecklistProgress();
                if (this.checked) {
                    checklistItem.classList.add('completed');
                } else {
                    checklistItem.classList.remove('completed');
                }
            });
        });
    }

    // Load documentos obrigatórios
    const documentosObrigatorios = document.getElementById('documentos-obrigatorios');
    if (documentosObrigatorios) {
        documentosObrigatorios.innerHTML = '';
        appData.conformidade.documentos_obrigatorios.forEach(documento => {
            const li = document.createElement('li');
            li.textContent = documento;
            documentosObrigatorios.appendChild(li);
        });
    }

    updateChecklistProgress();
}

// Load Casos Práticos
function loadCasosPraticosData() {
    const casosGrid = document.getElementById('casos-grid');
    if (casosGrid) {
        casosGrid.innerHTML = '';
        appData.casos_praticos.forEach(caso => {
            const casoElement = document.createElement('div');
            casoElement.className = 'caso-item';
            casoElement.innerHTML = `
                <div class="caso-cenario">
                    <strong>Cenário:</strong> ${caso.cenario}
                </div>
                <div class="caso-acao">
                    <strong>Como proceder:</strong><br>
                    ${caso.acao}
                </div>
                <span class="caso-prazo">
                    Prazo: ${caso.prazo}
                </span>
            `;
            casosGrid.appendChild(casoElement);
        });
    }
}

// Interactive elements
function setupInteractiveElements() {
    // Set today's date as default for calculator
    const dataInput = document.getElementById('data-solicitacao');
    if (dataInput) {
        const today = new Date().toISOString().split('T')[0];
        dataInput.value = today;
    }
}

// Quiz functionality
function checkQuizAnswer() {
    const selectedAnswer = document.querySelector('input[name="q1"]:checked');
    const resultDiv = document.getElementById('quiz-result');
    
    if (!selectedAnswer) {
        alert('Por favor, selecione uma resposta.');
        return;
    }

    resultDiv.style.display = 'block';
    
    if (selectedAnswer.value === 'contrato') {
        resultDiv.className = 'quiz-result correct';
        resultDiv.innerHTML = `
            <strong>Correto!</strong> Para coletar endereço para entrega de produto comprado, 
            a base legal adequada é a <strong>execução de contrato</strong>, pois o endereço é 
            necessário para cumprir a obrigação assumida na venda (entregar o produto).
        `;
    } else {
        resultDiv.className = 'quiz-result incorrect';
        if (selectedAnswer.value === 'consentimento') {
            resultDiv.innerHTML = `
                <strong>Incorreto.</strong> O consentimento não seria apropriado aqui, pois o endereço 
                é <strong>necessário</strong> para a entrega. A base correta é execução de contrato.
            `;
        } else {
            resultDiv.innerHTML = `
                <strong>Incorreto.</strong> Legítimo interesse não se aplica aqui, pois existe uma base 
                mais específica: execução de contrato, já que o endereço é necessário para cumprir a venda.
            `;
        }
    }
}

// Calculator functionality
function calcularPrazo() {
    const direitoSelect = document.getElementById('direito-select');
    const dataSolicitacao = document.getElementById('data-solicitacao');
    const resultDiv = document.getElementById('prazo-result');
    
    if (!direitoSelect.value || !dataSolicitacao.value) {
        alert('Por favor, selecione o direito e a data da solicitação.');
        return;
    }

    const dias = parseInt(direitoSelect.value);
    const dataInicial = new Date(dataSolicitacao.value);
    
    if (dias === 0) {
        resultDiv.innerHTML = 'Deve ser atendido <strong>imediatamente</strong>';
        resultDiv.className = 'status status--warning';
    } else {
        const dataFinal = new Date(dataInicial);
        dataFinal.setDate(dataFinal.getDate() + dias);
        
        const dataFormatada = dataFinal.toLocaleDateString('pt-BR');
        resultDiv.innerHTML = `Prazo para atendimento: <strong>${dataFormatada}</strong>`;
        resultDiv.className = 'status status--info';
    }
    
    resultDiv.style.display = 'block';
}

// Progress tracking
function updateChecklistProgress() {
    const totalItems = appData.conformidade.checklist_implementacao.length;
    const completedItems = appData.conformidade.checklist_implementacao.filter(item => item.concluido).length;
    const percentage = Math.round((completedItems / totalItems) * 100);
    
    const progressBar = document.getElementById('checklist-progress-bar');
    const percentageSpan = document.getElementById('checklist-percentage');
    
    if (progressBar) {
        progressBar.style.width = percentage + '%';
    }
    
    if (percentageSpan) {
        percentageSpan.textContent = percentage + '% concluído';
    }
}

// Utility functions
function formatDate(date) {
    return new Date(date).toLocaleDateString('pt-BR');
}

function addDays(date, days) {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
}

// Export functions for global access
window.navigateToSection = navigateToSection;
window.checkQuizAnswer = checkQuizAnswer;
window.calcularPrazo = calcularPrazo;