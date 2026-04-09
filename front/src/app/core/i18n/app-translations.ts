export const APP_TRANSLATIONS = {
  en: {
    app: {
      name: 'Social Dota',
      header: {
        title: 'API Status',
        description:
          'Community launchpad to track whether the platform is ready for matches, news, and discussions.',
        currentLanguage: 'Current language: {{language}}',
        changeLanguage: 'Change language',
        switchLanguage: 'Switch to {{language}}',
        toggleDarkMode: 'Dark mode',
        toggleLightMode: 'Light mode'
      },
      menu: {
        ariaLabel: 'Primary',
        status: 'Status',
        posts: 'Posts',
        discussions: 'Discussions',
        news: 'News',
        liveMatches: 'Live Matches',
        heroes: 'Heroes',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        comingSoon: 'Soon'
      }
    },
    home: {
      monitoredEndpoint: 'Monitored endpoint',
      loading: {
        title: 'Checking the API',
        description:
          'Refreshing community telemetry and checking the response from /actuator/health.'
      },
      error: {
        statusLoadFailed: 'Unable to load the status',
        retryLater: 'Try again in a moment to verify whether the backend is responding again.'
      },
      success: {
        title: 'API online',
        description:
          'The application reached the backend with the expected version and received a valid health response.'
      },
      apiStatus: 'API status',
      database: {
        title: 'Database',
        unknown: 'Unknown database',
        unavailable: 'Database information is unavailable',
        status: 'Status',
        query: 'Query',
        result: 'Result',
        queryUnavailable: 'Unavailable',
        resultUnavailable: 'Unavailable'
      },
      technicalSummary: 'Technical summary',
      dataSource: 'Data source',
      theme: 'Theme'
    },
    theme: {
      light: 'Light',
      dark: 'Dark'
    }
  },
  'pt-BR': {
    app: {
      name: 'Social Dota',
      header: {
        title: 'Status da API',
        description:
          'Painel inicial da comunidade para acompanhar se a plataforma esta pronta para partidas, noticias e discussoes.',
        currentLanguage: 'Idioma atual: {{language}}',
        changeLanguage: 'Mudar idioma',
        switchLanguage: 'Mudar para {{language}}',
        toggleDarkMode: 'Modo escuro',
        toggleLightMode: 'Modo claro'
      },
      menu: {
        ariaLabel: 'Principal',
        status: 'Status',
        posts: 'Publicacoes',
        discussions: 'Discussoes',
        news: 'Noticias',
        liveMatches: 'Partidas ao vivo',
        heroes: 'Herois',
        openMenu: 'Abrir menu',
        closeMenu: 'Fechar menu',
        comingSoon: 'Em breve'
      }
    },
    home: {
      monitoredEndpoint: 'Endpoint monitorado',
      loading: {
        title: 'Consultando a API',
        description:
          'Atualizando a telemetria da comunidade e conferindo a resposta de /actuator/health.'
      },
      error: {
        statusLoadFailed: 'Nao foi possivel carregar o status',
        retryLater:
          'Tente novamente em instantes para verificar se o backend voltou a responder corretamente.'
      },
      success: {
        title: 'API operacional',
        description:
          'A aplicacao conseguiu consultar o backend com a versao esperada e recebeu uma resposta valida de saude.'
      },
      apiStatus: 'Status da API',
      database: {
        title: 'Banco de dados',
        unknown: 'Banco nao identificado',
        unavailable: 'Informacoes do banco indisponiveis',
        status: 'Status',
        query: 'Query',
        result: 'Resultado',
        queryUnavailable: 'Nao informada',
        resultUnavailable: 'Nao informado'
      },
      technicalSummary: 'Resumo tecnico',
      dataSource: 'Origem dos dados',
      theme: 'Tema'
    },
    theme: {
      light: 'Claro',
      dark: 'Escuro'
    }
  }
} as const;
