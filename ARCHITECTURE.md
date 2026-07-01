# Network Playground - Architecture

## Visão Geral

O Network Playground será uma aplicação web SPA, construída com React, TypeScript e Vite. A arquitetura será modular, separando domínio, interface, componentes compartilhados e ferramentas educacionais.

Na primeira versão, a aplicação terá uma ferramenta principal: o simulador visual de IPv4 e Subnetting. Mesmo assim, a estrutura será preparada desde o início para adicionar novas ferramentas sem acoplamento excessivo.

## Tecnologias

- **React:** construção da interface por componentes.
- **TypeScript:** tipagem estática, segurança em funções de domínio e contratos entre componentes.
- **Vite:** ambiente de desenvolvimento rápido e build otimizado.
- **TailwindCSS:** sistema utilitário de estilos e responsividade.
- **Framer Motion:** transições, microinterações e animações de mudança de estado.
- **Lucide React:** ícones consistentes para navegação, ações e estados de interface.

## Princípios Arquiteturais

- Separar lógica de domínio da interface.
- Manter componentes pequenos e reutilizáveis.
- Projetar a plataforma como um conjunto de ferramentas educacionais.
- Evitar dependência de backend na versão inicial.
- Priorizar cálculo local, resposta imediata e previsibilidade.
- Manter acessibilidade e responsividade como requisitos de base.
- Criar estrutura compatível com testes unitários da lógica de redes.

## Arquitetura Completa

```text
User Interface
  |
  v
React Pages / Tool Screens
  |
  v
Feature Components
  |
  v
Domain Services / Pure Functions
  |
  v
Typed Results
```

### Camada de interface

Responsável por renderizar páginas, layout, navegação, formulários, painéis de resultado e estados visuais.

### Camada de ferramentas

Cada ferramenta educacional deve ter seu próprio módulo. A primeira ferramenta será `ipv4-subnetting`, contendo componentes específicos, tipos e integração com a lógica de domínio.

### Camada de domínio

Responsável por cálculos e validações. Deve ser independente de React para permitir testes e reutilização.

### Camada compartilhada

Contém componentes, constantes, helpers, hooks e estilos reutilizáveis.

## Estrutura de Pastas

Estrutura proposta para a futura implementação:

```text
network-playground/
  public/
    favicon.svg
    metadata/

  src/
    app/
      App.tsx
      routes.tsx
      providers.tsx

    assets/
      images/
      icons/

    components/
      ui/
        Button.tsx
        Card.tsx
        Input.tsx
        Label.tsx
        Tooltip.tsx
      layout/
        AppShell.tsx
        Header.tsx
        Sidebar.tsx
        ToolContainer.tsx
      feedback/
        EmptyState.tsx
        ErrorMessage.tsx
        StatusBadge.tsx

    features/
      ipv4-subnetting/
        components/
          Ipv4SubnettingTool.tsx
          Ipv4InputPanel.tsx
          CidrSelector.tsx
          BinaryOctetView.tsx
          NetworkSummary.tsx
          SubnetExplanation.tsx
          ResultGrid.tsx
        domain/
          ipv4-calculator.ts
          ipv4-parser.ts
          subnetting.ts
          validators.ts
        types/
          ipv4.types.ts
        tests/
          ipv4-calculator.test.ts
          validators.test.ts
        index.ts

    hooks/
      useBreakpoint.ts
      useDebouncedValue.ts

    lib/
      cn.ts
      formatters.ts

    pages/
      HomePage.tsx
      ToolPage.tsx
      NotFoundPage.tsx

    styles/
      globals.css

    data/
      tools.ts

    main.tsx

  tests/
    setup.ts

  index.html
  package.json
  tsconfig.json
  vite.config.ts
  tailwind.config.ts
  postcss.config.js
  README.md
  REQUIREMENTS.md
  ARCHITECTURE.md
  ROADMAP.md
```

## Componentes Principais

### AppShell

Estrutura visual principal da aplicação. Deve conter navegação, cabeçalho e área de conteúdo.

### Header

Exibe identidade do produto, ações principais e possíveis controles globais futuros.

### Sidebar

Lista ferramentas disponíveis e categorias de estudo. Na versão inicial, terá apenas IPv4/Subnetting como ferramenta ativa.

### ToolContainer

Componente de composição para manter consistência entre ferramentas: título, descrição curta, ações e área de trabalho.

### Ipv4SubnettingTool

Componente orquestrador da primeira ferramenta. Controla estado de entrada, validação, cálculo e apresentação dos resultados.

### Ipv4InputPanel

Formulário para endereço IPv4 e prefixo CIDR.

### BinaryOctetView

Renderiza os octetos em binário e destaca visualmente bits de rede e bits de host.

### NetworkSummary

Mostra os principais resultados em formato escaneável.

### ResultGrid

Lista resultados técnicos: máscara, rede, broadcast, hosts e quantidade de endereços.

### SubnetExplanation

Apresenta explicações didáticas para o cálculo atual.

## Domínio IPv4/Subnetting

A lógica principal deve ser implementada como funções puras:

- `parseIpv4(input)`
- `validateIpv4(input)`
- `validateCidr(prefix)`
- `ipv4ToBinary(ip)`
- `binaryToIpv4(binary)`
- `cidrToMask(prefix)`
- `calculateNetworkAddress(ip, prefix)`
- `calculateBroadcastAddress(ip, prefix)`
- `calculateHostRange(ip, prefix)`
- `calculateSubnet(ip, prefix)`

### Resultado esperado do cálculo

O domínio deve retornar um objeto tipado com:

- IP original.
- Prefixo CIDR.
- Máscara decimal.
- Máscara binária.
- Endereço de rede.
- Endereço de broadcast.
- Primeiro host.
- Último host.
- Total de endereços.
- Hosts utilizáveis.
- Octetos binários.
- Bits de rede.
- Bits de host.
- Avisos para casos especiais.

## Fluxo da Aplicação

```text
Usuário abre a aplicação
  |
  v
HomePage lista ferramentas disponíveis
  |
  v
Usuário acessa IPv4/Subnetting
  |
  v
Ipv4SubnettingTool renderiza estado inicial
  |
  v
Usuário informa IPv4 e CIDR
  |
  v
Validação client-side
  |
  +--> Entrada inválida: exibir erro contextual
  |
  +--> Entrada válida: executar cálculo de domínio
             |
             v
        Gerar resultado tipado
             |
             v
        Renderizar resumo, grade técnica e visualização binária
             |
             v
        Animar transições e destacar bits relevantes
```

## Estratégia de Estado

Na versão inicial, o estado pode ser local ao componente da ferramenta, usando hooks do React. Como a aplicação não terá backend nem estado global complexo, não há necessidade inicial de Redux, Zustand ou outro gerenciador global.

Estado previsto:

- Valor do IPv4 digitado.
- Prefixo CIDR selecionado.
- Resultado calculado.
- Lista de erros de validação.
- Estado de foco ou destaque visual.

## Estratégia de Estilo

TailwindCSS será usado para:

- Layout responsivo.
- Sistema de espaçamento.
- Tipografia.
- Estados visuais.
- Temas claros ou futuros temas escuros.

Componentes de UI devem encapsular padrões recorrentes para evitar classes duplicadas excessivamente em telas complexas.

## Estratégia de Animação

Framer Motion será usado com moderação para:

- Transições entre estados vazio, erro e resultado.
- Destaques de bits de rede e host.
- Entrada suave de painéis de resultado.
- Feedback visual em mudanças de prefixo CIDR.

Animações não devem bloquear interação nem ser necessárias para compreender o conteúdo.

## Estratégia de Testes

Quando a implementação começar, a prioridade de testes deve ser:

- Testes unitários da lógica IPv4/Subnetting.
- Testes de validação de entrada.
- Testes de casos especiais `/0`, `/31` e `/32`.
- Testes de componentes críticos da ferramenta.

## Casos Especiais de Subnetting

A ferramenta deve tratar explicitamente:

- `/0`: rede padrão com todos os endereços IPv4.
- `/31`: uso especial em enlaces ponto a ponto, sem conceito tradicional de host utilizável.
- `/32`: endereço único, frequentemente usado como rota de host.

Esses casos devem aparecer como avisos educacionais, não apenas como números.

## Expansão Futura

A estrutura deve permitir adicionar ferramentas como:

- Calculadora VLSM.
- Visualizador de camadas OSI e TCP/IP.
- Simulador de roteamento estático.
- Simulador ARP.
- Visualizador de pacotes.
- Exercícios guiados.
- Modo professor.
- Trilhas de aprendizagem.
