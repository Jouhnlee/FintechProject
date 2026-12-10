# Página Fintech (HTML, CSS, JavaScript e Tailwind)
 
Projeto simples de página em HTML, com CSS próprio, Tailwind CSS pela CDN e comportamentos simples em JavaScript, pensado para servir como base de uma página de fintech.
 
## Estrutura
 
```
FintechProject/
├── .github/workflows/ci.yml   # GitHub Actions: validação automática do projeto
├── src/                       # O site fica todo aqui
│   ├── index.html             # Estrutura e conteúdo da página (com classes Tailwind)
│   ├── style.css              # Reset, estilos próprios e animação do menu
│   ├── script.js              # Menu do celular e mostrar/ocultar saldo
│   └── favicon.svg            # Ícone da aba do navegador
└── README.md                  # Este arquivo
```

Os quatro arquivos de `src/` precisam ficar juntos na mesma pasta: o `index.html` procura o `style.css`, o `script.js` e o `favicon.svg` ao lado dele.
 
## O que é necessário para rodar
 
- Um navegador moderno (Chrome, Edge, Firefox ou Safari).
- Conexão com a internet, porque o Tailwind é carregado pela CDN (`https://cdn.tailwindcss.com`). Sem internet, a página abre sem cores nem layout.
- Python 3, só se for usar o servidor local (opção 2 abaixo). No macOS, se o `python3` ainda não estiver instalado, o próprio terminal oferece a instalação na primeira vez que você rodar o comando. No Windows, instale pelo [python.org](https://www.python.org/downloads/).
- Não é preciso instalar Node.js, dependências ou banco de dados.

## Como rodar

### Opção 1: abrir o arquivo direto

1. Dê dois cliques em `src/index.html`, ou arraste o arquivo para a janela do navegador.
2. Pronto: a página abre com estilo, menu e botão de saldo funcionando.

### Opção 2: servidor local (recomendado enquanto você edita o site)

Assim a página é servida por `http://`, do mesmo jeito que vai ser quando o site for publicado.

1. Abra o terminal na pasta raiz do projeto (`FintechProject/`).
2. Rode:

   ```bash
   python3 -m http.server 8000 --directory src
   ```

3. Abra **http://localhost:8000** no navegador.
4. Para desligar o servidor, volte ao terminal e aperte `Ctrl+C`.

O `--directory src` é importante: ele diz ao servidor que o site está na pasta `src/`. Sem ele, o navegador mostra uma lista de arquivos ("Directory listing") em vez do site.

### Depois de editar um arquivo

Com o servidor local, o navegador pode continuar mostrando a versão antiga do CSS ou do JavaScript, porque guarda uma cópia dos arquivos (cache). Para ver a mudança, recarregue sem cache:

- macOS: `Cmd+Shift+R`
- Windows e Linux: `Ctrl+Shift+R`

### Como conferir se tudo está funcionando

- A aba do navegador mostra **Fintech** com o ícone de um "F" verde.
- A página aparece com cores, cartões e espaçamentos (sinal de que o Tailwind e o `style.css` carregaram).
- Clicar em **FinTech**, no topo, volta para o início da página.
- O botão **Mostrar saldo** mostra o valor de exemplo; clicando de novo, ele volta a ficar oculto.
- Com o mouse em cima, os botões (**Começar agora**, **Mostrar saldo** e o ☰ do menu) crescem devagar até 1.05x (5% maiores). Em celulares e telas de toque esse efeito fica desligado.
- O rodapé fica no fim da tela, mesmo quando o conteúdo é curto.
- Em telas com menos de 640px de largura, os links do topo dão lugar a um botão de menu (☰). Ele abre um painel com **Saldo**, **Serviços** e **Contato** e fecha ao clicar de novo, ao escolher um link, ao tocar fora do menu ou ao apertar `Esc`.

### Testar o layout de celular

Use o modo de celular das ferramentas de desenvolvedor do Chrome:

1. Abra as ferramentas: `Cmd+Option+I` no macOS, `F12` no Windows e Linux.
2. Ligue o modo de celular: `Cmd+Shift+M` no macOS, `Ctrl+Shift+M` no Windows e Linux.
3. Escolha um aparelho na barra do topo (por exemplo, iPhone 12 Pro).

Reduzir a largura da janela também funciona, mas, quando a janela fica muito estreita, o Chrome esconde as abas e o título da página some do topo. Isso é do navegador, não do site.

### Se algo não funcionar

| O que acontece | Causa provável | Como resolver |
|---|---|---|
| A página aparece sem cores, só texto | Sem internet (o Tailwind vem da CDN) ou `style.css` fora da pasta `src/` | Confira a conexão e se os arquivos estão juntos em `src/` |
| Aparece uma lista de arquivos em vez do site | O servidor foi iniciado sem `--directory src` | Desligue com `Ctrl+C` e rode o comando da opção 2 de novo |
| As mudanças não aparecem | O navegador está usando a cópia antiga (cache) | Recarregue com `Cmd+Shift+R` (macOS) ou `Ctrl+Shift+R` (Windows e Linux) |
| O menu ou o botão de saldo não respondem | O `script.js` não carregou ou tem um erro | Abra o console (`Cmd+Option+J` no macOS, `Ctrl+Shift+J` no Windows e Linux), veja a mensagem em vermelho e confira se o `script.js` está em `src/` |
| O terminal mostra `Address already in use` | A porta 8000 já está sendo usada por outro programa | Use outra porta: `python3 -m http.server 8080 --directory src` e abra http://localhost:8080 |

## Comportamento em JavaScript

O `script.js` faz duas coisas:

- **Menu do celular:** o botão ☰ abre e fecha o painel com os links e troca o ícone para ✕. O painel também fecha ao escolher um link, ao tocar fora dele ou ao apertar `Esc`. A animação de abrir e fechar fica no `style.css`, na classe `.mobile-menu`.
- **Saldo:** o botão **Mostrar saldo** alterna entre o valor de exemplo e a versão oculta (`••••••`), e atualiza o texto do botão e o atributo `aria-pressed` para leitores de tela.
 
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
 