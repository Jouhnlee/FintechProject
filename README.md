# Página Fintech (HTML, CSS, JavaScript e Tailwind)
 
Projeto simples de página em HTML, com CSS próprio, Tailwind CSS pela CDN e um comportamento simples em JavaScript, pensado para servir como base de uma página de fintech.
 
## Estrutura
 
```
pagina/
├── .github/workflows/ci.yml   # GitHub Actions: validação automática do projeto
├── index.html                 # Estrutura e conteúdo da página (com classes Tailwind)
├── style.css                  # Reset e estilos próprios
├── script.js                  # Comportamento simples (mostrar/ocultar saldo)
└── README.md                  # Este arquivo
```
 
## O que é necessário para rodar
 
- Um navegador moderno (Chrome, Edge, Firefox ou Safari).
- Conexão com a internet, porque o Tailwind é carregado pela CDN (`https://cdn.tailwindcss.com`).
- Não é preciso instalar Node.js, servidor, dependências ou banco de dados.
 
## Como rodar
 
1. Mantenha `index.html`, `style.css` e `script.js` na mesma pasta.
2. Dê dois cliques em `index.html`, ou arraste o arquivo para a janela do navegador.
3. A página abre com o estilo aplicado. Clique em **Mostrar saldo** para ver o saldo de exemplo.
 
Se algo não aparecer, confira:
- se os três arquivos estão na mesma pasta;
- se o computador está conectado à internet, porque sem ela o Tailwind não carrega.
 
## Comportamento em JavaScript
 
O `script.js` faz uma única coisa: o botão **Mostrar saldo** alterna entre o valor de exemplo e a versão oculta (`••••••`), e atualiza o texto do botão e o atributo `aria-pressed` para leitores de tela.
 
## Layout mobile-first
 
O layout foi feito primeiro para celular. As classes sem prefixo (como `grid-cols-1` ou `text-2xl`) valem para telas pequenas, e os prefixos `sm:` (640px ou mais), `md:` (768px ou mais) e `lg:` (1024px ou mais) ajustam o layout para telas maiores. Para testar, abra a página no navegador e reduza a largura da janela, ou use o modo de celular das ferramentas de desenvolvedor.
 
## Integração contínua (GitHub Actions)
 
O arquivo `.github/workflows/ci.yml` roda automaticamente a cada `push` ou `pull request` na branch `main`. Ele verifica se:
- os arquivos obrigatórios (`index.html`, `style.css`, `script.js` e `README.md`) existem;
- o `index.html` está ligado ao CSS, ao JavaScript e ao Tailwind;
- a meta tag de viewport (necessária para a responsividade) está presente.
 
O resultado aparece na aba **Actions** do repositório no GitHub. A pasta `.github` precisa estar na raiz do repositório.
 
## Sobre o projeto
 
Este projeto é simples de propósito. Ele serve como ponto de partida para montar uma página de fintech: troque os textos do `index.html`, ajuste as cores das classes Tailwind (por exemplo, `emerald` para outra cor) e escreva regras próprias no `style.css` quando precisar.
 
A CDN do Tailwind serve para protótipos e testes. Para publicar o site, o ideal é usar o Tailwind CLI, que gera só o CSS necessário.
 
O saldo mostrado é apenas um valor de exemplo. O projeto não processa dados reais nem guarda informações. Para funcionalidades como login, saldo real ou transações, será preciso adicionar uma camada de back-end depois.
 