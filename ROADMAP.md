# Network Playground - Roadmap

## Versão 1.0

Foco: entregar a base da plataforma e a primeira ferramenta educacional, o simulador visual de IPv4 e Subnetting.

### Plataforma

- Estrutura inicial com React, TypeScript, Vite, TailwindCSS, Framer Motion e Lucide React.
- Layout responsivo com navegação básica.
- Página inicial com lista de ferramentas.
- Área dedicada para ferramentas educacionais.
- Sistema visual consistente para botões, inputs, painéis, alertas e estados.

### Simulador IPv4/Subnetting

- Entrada de endereço IPv4.
- Entrada ou seletor de prefixo CIDR.
- Validação de IPv4 e CIDR.
- Cálculo de máscara decimal.
- Cálculo de máscara binária.
- Cálculo de endereço de rede.
- Cálculo de broadcast.
- Cálculo de primeiro e último host.
- Cálculo de total de endereços e hosts utilizáveis.
- Visualização binária dos octetos.
- Destaque de bits de rede e bits de host.
- Explicações didáticas dos resultados.
- Tratamento visual de erros.
- Tratamento educacional dos casos `/0`, `/31` e `/32`.

### Qualidade

- Separação entre lógica de domínio e componentes React.
- Tipos TypeScript para entradas e resultados.
- Testes unitários para os cálculos principais.
- Build de produção validado.

## Versão 1.1

Foco: melhorar a experiência de aprendizagem e tornar a ferramenta mais prática para estudo.

### Melhorias no simulador

- Presets de exemplos comuns, como `/24`, `/25`, `/26` e `/30`.
- Modo passo a passo para explicar o cálculo.
- Comparação entre dois prefixos CIDR.
- Destaque interativo ao passar o mouse ou tocar nos bits.
- Conversão decimal/binário mais detalhada por octeto.
- Copiar resultados para a área de transferência.

### Experiência educacional

- Pequenos desafios práticos dentro da ferramenta.
- Feedback imediato para respostas do usuário.
- Glossário básico de termos: IP, máscara, rede, broadcast, host, CIDR.
- Melhorias de acessibilidade e navegação por teclado.

### Interface

- Modo claro e escuro.
- Preferências visuais salvas localmente.
- Melhor experiência mobile para visualização binária.

## Versão 2.0

Foco: transformar o Network Playground em uma plataforma com múltiplas ferramentas de redes.

### Novas ferramentas

- Calculadora VLSM.
- Visualizador de camadas OSI.
- Visualizador de modelo TCP/IP.
- Simulador básico de roteamento estático.
- Simulador de tabela ARP.
- Visualizador de encapsulamento de pacotes.

### Plataforma

- Catálogo de ferramentas por categoria.
- Trilhas de aprendizagem.
- Sistema de progresso local.
- Exercícios guiados por tópico.
- Modo professor para demonstrações em aula.

### Arquitetura

- Registro central de ferramentas.
- Metadados para cada ferramenta: nome, descrição, categoria, nível e status.
- Componentes compartilhados mais maduros.
- Testes mais amplos de interface e domínio.

## Futuras Funcionalidades

### Ensino e prática

- Laboratórios interativos.
- Quizzes com correção automática.
- Geração de exercícios de subnetting.
- Histórico local de tentativas.
- Explicações adaptativas conforme erro do usuário.

### Simulação de redes

- Editor visual com dispositivos de rede.
- Hosts, switches e roteadores em canvas.
- Conexões entre dispositivos.
- Configuração de interfaces.
- Simulação de ping.
- Rotas estáticas.
- Visualização de caminho de pacotes.

### Colaboração e sala de aula

- Modo apresentação.
- Compartilhamento de cenários.
- Atividades para turma.
- Exportação de exercícios.
- Painel para professores.

### Backend futuro

- Contas de usuário.
- Progresso sincronizado.
- Salvamento de laboratórios.
- Biblioteca de cenários.
- Integração com plataformas educacionais.

### Qualidade e distribuição

- PWA.
- Suporte offline parcial.
- Internacionalização.
- Documentação de uso.
- Documentação técnica.
- Pipeline de CI.
- Deploy automatizado.
