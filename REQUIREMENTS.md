# Network Playground - Requirements

## Objetivos

O Network Playground é uma plataforma educacional para ensino de Redes de Computadores, com foco em aprendizagem visual, prática guiada e experimentação segura. A proposta é transformar conceitos abstratos de redes em ferramentas interativas que ajudem estudantes, professores e profissionais iniciantes a compreender, praticar e validar raciocínios técnicos.

A primeira ferramenta da plataforma será um simulador visual de IPv4 e Subnetting.

## Escopo

### Dentro do escopo inicial

- Aplicação web client-side construída com React, TypeScript, Vite, TailwindCSS, Framer Motion e Lucide React.
- Interface educacional para estudo de IPv4 e Subnetting.
- Entrada de endereço IPv4 e prefixo CIDR.
- Validação de endereços IPv4.
- Cálculo visual de dados de rede.
- Representação binária dos octetos.
- Exibição de máscara de sub-rede.
- Exibição de endereço de rede.
- Exibição de broadcast.
- Exibição de primeiro e último host utilizável.
- Exibição da quantidade de hosts disponíveis.
- Destaque visual entre bits de rede e bits de host.
- Explicações didáticas para cada resultado.
- Layout responsivo para desktop, tablet e mobile.
- Base arquitetural preparada para novas ferramentas educacionais.

### Fora do escopo inicial

- Backend próprio.
- Autenticação de usuários.
- Persistência em banco de dados.
- Multiplayer ou colaboração em tempo real.
- Simulação completa de roteadores, switches e protocolos dinâmicos.
- Laboratórios avaliativos com correção automática.
- Integração com LMS ou plataformas externas.
- Exportação de relatórios.
- Suporte offline completo.

## Requisitos Funcionais

### RF01 - Página inicial da plataforma

A aplicação deve apresentar uma área principal com acesso às ferramentas disponíveis. Na versão inicial, a ferramenta ativa será o simulador de IPv4 e Subnetting.

### RF02 - Simulador IPv4/Subnetting

O usuário deve conseguir informar um endereço IPv4 e um prefixo CIDR para gerar os cálculos de subnetting.

### RF03 - Validação de entrada

A aplicação deve validar:

- Se o IPv4 possui quatro octetos.
- Se cada octeto está entre 0 e 255.
- Se o prefixo CIDR está entre 0 e 32.
- Se os campos obrigatórios foram preenchidos.

Quando houver erro, a interface deve informar o problema de forma clara e contextual.

### RF04 - Cálculo de subnetting

A aplicação deve calcular e exibir:

- Endereço IP informado.
- Máscara decimal.
- Máscara binária.
- Prefixo CIDR.
- Endereço de rede.
- Endereço de broadcast.
- Primeiro host utilizável.
- Último host utilizável.
- Quantidade total de endereços.
- Quantidade de hosts utilizáveis.

### RF05 - Visualização binária

A aplicação deve representar os quatro octetos em binário, separando visualmente bits de rede e bits de host.

### RF06 - Explicação didática

A aplicação deve apresentar explicações curtas sobre como cada resultado foi calculado, com linguagem adequada para estudantes de redes.

### RF07 - Estados interativos

A interface deve possuir estados claros para:

- Entrada vazia.
- Entrada válida.
- Entrada inválida.
- Resultado calculado.
- Casos especiais, como `/31` e `/32`.

### RF08 - Navegação preparada para expansão

A aplicação deve ter uma estrutura de navegação que permita adicionar novas ferramentas no futuro sem reestruturar a base do projeto.

### RF09 - Responsividade

A aplicação deve funcionar bem em telas pequenas, médias e grandes, mantendo leitura clara dos dados binários e tabelas de resultado.

### RF10 - Acessibilidade básica

A aplicação deve usar labels, contraste adequado, navegação por teclado e mensagens de erro associadas aos campos relevantes.

## Requisitos Não Funcionais

### RNF01 - Performance

A aplicação deve responder imediatamente aos cálculos de IPv4/Subnetting, sem chamadas de rede para a funcionalidade principal.

### RNF02 - Manutenibilidade

A lógica de cálculo de rede deve ficar separada dos componentes visuais, permitindo testes unitários e reutilização por futuras ferramentas.

### RNF03 - Escalabilidade arquitetural

A estrutura do projeto deve suportar novas ferramentas educacionais, como calculadora de VLSM, simulador OSI/TCP-IP, roteamento estático e visualização de pacotes.

### RNF04 - Tipagem forte

O código futuro deve usar TypeScript de forma consistente, com tipos explícitos para entidades de domínio, entradas e resultados de cálculo.

### RNF05 - Experiência do usuário

A interface deve priorizar clareza, leitura rápida e feedback visual. Animações devem reforçar mudanças de estado, sem prejudicar desempenho ou acessibilidade.

### RNF06 - Testabilidade

A lógica de domínio deve ser testável sem depender de navegador, DOM ou componentes React.

### RNF07 - Compatibilidade

A aplicação deve funcionar nos navegadores modernos mais usados, incluindo Chrome, Edge, Firefox e Safari.

### RNF08 - Organização visual

A interface deve seguir uma linguagem visual consistente, com componentes reutilizáveis e padrões claros de espaçamento, tipografia, cor e estados.

### RNF09 - Segurança

Como a versão inicial não terá backend, autenticação ou dados sensíveis, o principal cuidado será evitar dependências desnecessárias, manter validação de entrada e preservar uma superfície simples de execução client-side.

### RNF10 - Qualidade de build

O projeto deve possuir comandos claros para desenvolvimento, build, lint e testes quando a implementação começar.

## Casos de Uso

### UC01 - Calcular uma rede IPv4

**Ator:** Estudante  
**Pré-condição:** O usuário acessou a ferramenta IPv4/Subnetting.  
**Fluxo principal:**

1. O usuário informa um endereço IPv4.
2. O usuário informa um prefixo CIDR.
3. A aplicação valida os dados.
4. A aplicação calcula os dados da rede.
5. A aplicação exibe os resultados em decimal e binário.
6. O usuário visualiza quais bits pertencem à rede e quais pertencem aos hosts.

**Resultado esperado:** O usuário entende os principais dados da sub-rede calculada.

### UC02 - Corrigir uma entrada inválida

**Ator:** Estudante  
**Pré-condição:** O usuário informou um IPv4 ou prefixo inválido.  
**Fluxo principal:**

1. A aplicação detecta o erro.
2. A aplicação exibe uma mensagem contextual.
3. O usuário corrige a entrada.
4. A aplicação recalcula os resultados.

**Resultado esperado:** O usuário recebe feedback claro e consegue continuar sem perder contexto.

### UC03 - Comparar bits de rede e host

**Ator:** Estudante  
**Pré-condição:** Existe um cálculo válido na tela.  
**Fluxo principal:**

1. O usuário observa a representação binária do IP e da máscara.
2. A interface destaca os bits de rede.
3. A interface destaca os bits de host.
4. O usuário relaciona o prefixo CIDR ao limite entre rede e host.

**Resultado esperado:** O usuário compreende visualmente o efeito do prefixo CIDR.

### UC04 - Professor demonstra subnetting em sala

**Ator:** Professor  
**Pré-condição:** A aplicação está aberta em uma tela compartilhada ou projetor.  
**Fluxo principal:**

1. O professor informa diferentes combinações de IPv4 e prefixo.
2. A aplicação atualiza os resultados.
3. O professor usa a visualização binária para explicar os cálculos.

**Resultado esperado:** A ferramenta serve como apoio visual para aula.

### UC05 - Usuário acessa pelo celular

**Ator:** Estudante  
**Pré-condição:** O usuário acessa a aplicação por dispositivo móvel.  
**Fluxo principal:**

1. A interface se adapta ao tamanho da tela.
2. O usuário informa IP e prefixo.
3. A aplicação exibe resultados em layout legível.

**Resultado esperado:** A experiência permanece utilizável em telas pequenas.
