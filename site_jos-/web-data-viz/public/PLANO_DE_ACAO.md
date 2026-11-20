# Plano de Ação — Identidade Visual "Meu Mundo NBA"

> **Status: concluído.**
> Projeto: `web-data-viz/public`
> Perfil: aluno do 1º semestre de ADS — solução simples, didática e fácil de manter.

---

## 1. Objetivo

Aplicar uma identidade visual clara, esportiva e vibrante em todo o site, mantendo exatamente o que já funciona.

A ideia **não foi refazer o layout**. Aproveitamos a estrutura existente e mudamos apenas:

- cores;
- fontes;
- espaçamentos;
- bordas arredondadas;
- sombras;
- botões;
- detalhes de destaque.

---

## 2. Regras que não foram quebradas

- ✅ Nenhum arquivo `.js` foi alterado.
- ✅ Nenhum `<script>` dentro do HTML foi alterado.
- ✅ Nenhum ID foi alterado.
- ✅ Nenhum `onclick`, `onchange`, `onload` ou `onsubmit` foi alterado.
- ✅ Nenhum texto existente foi alterado.
- ✅ Nenhum caminho de imagem foi alterado.
- ✅ Nenhum framework (Bootstrap, Tailwind etc.) foi usado.
- ✅ Nenhuma página nova foi criada.
- ✅ Sem neon, vidro/glassmorphism, gradientes roxos ou animações exageradas.
- ✅ CSS simples, organizado e com comentários em português.

### IDs importantes preservados

- Login/Cadastro: `cardErro`, `mensagem_erro`, `nome_input`, `email_input`, `senha_input`, `confirmacao_senha_input`, `div_aguardar`, `loading-gif`, `div_erros_login`.
- Votação: `votacaoForm`, `resultadoMensagem`.
- Simulador: `simGame`, `simScore`, `simShots`, `simBest`, `simCourt`, `simMessage`, `simMarker`, `simStart`, `simShoot`, `simReset`.
- Dashboard: `b_usuario`, `titulo-ranking`, `rankingTimes`, `titulo-grafico`, `graficos`, `graficoVotacao`, `myChartCanvas`.
- Páginas legadas do painel: `alerta`, `cardAquarios`, `form_postagem`, `titulo`, `textarea_descricao`, `feed_container`, `input_id`, `input_nome`, `input_titulo`.
- Navegação: `siteNav`.
- IDs criados pelo JavaScript: `temp_aquario_${id}`, `card_${id}`, `btnEditar${id}`, `btnDeletar${id}`.

---

## 3. Cores e fontes

### Paleta (variáveis CSS no `:root`)

```css
:root {
    --cor-fundo: #F8F9FA;
    --cor-card: #FFFFFF;
    --cor-texto: #1E242B;
    --cor-laranja: #FF6B00;
    --cor-azul: #1D428A;
    --cor-vermelho: #C8102E;
}
```

### Fontes

- Títulos: **Montserrat** (700/800).
- Textos: **Inter** (400/500/600).
- Importadas do Google Fonts pelo próprio CSS, sem mexer no `<head>` de cada página.

### Estilo geral

- Bordas arredondadas: 8px a 12px.
- Sombra leve: `0 4px 12px rgba(0, 0, 0, 0.08)`.
- Botões com transição suave no hover (apenas cor e sombra).
- Fundo geral claro; faixas de destaque em azul profundo para dar contraste.
- Títulos em azul, destaques em laranja e detalhes em vermelho.

---

## 4. O que foi feito em cada parte

### 4.1 Cabeçalho / Navbar

- Fundo azul `#1D428A`.
- Texto branco.
- Link ativo e hover em laranja.
- Botão "Votar" laranja.
- Menu mobile com o mesmo azul e links brancos.
- Nenhum link novo foi criado.

### 4.2 Home

- Hero mantém a imagem atual, com uma camada azul para o texto ficar legível.
- Título branco com destaque laranja.
- Faixa de times em fundo branco, texto azul e bolinhas laranja.
- Cards de "Explore" com bordas arredondadas, sombra leve e hover discreto.
- Cards das Lendas com as fotos atuais, borda colorida (laranja, azul e vermelho) e número da camisa em destaque.
- Textos de apoio dos cards (meta e estatísticas) legíveis dentro do fundo azul da seção.
- Faixa de citação com imagem atual e camada azul.
- Bloco de números em cards brancos.
- Chamada para votação com botão laranja.
- Rodapé azul com links brancos e hover laranja.

### 4.3 História do Basquete

- Hero interno com a imagem atual e camada azul.
- Blocos de texto e imagem com cartões brancos, imagens arredondadas e sombra leve.
- Linha do tempo com linha laranja, anos em azul e cartões claros.
- Faixa de destaque em azul profundo com número em laranja.
- Seções alternando fundo claro e branco.

### 4.4 Minha História

- Mesmo padrão da página de História.
- Capítulos em blocos claros com imagens arredondadas.
- Cards dos clubes em branco, com logo em destaque.
- Lições em cards com números laranja.
- Citação em faixa azul.

### 4.5 Páginas das Lendas (Jordan, Kobe e LeBron)

- Hero com a foto atual e camada azul.
- Nome grande em branco, apelido em laranja e número da camisa em destaque.
- Ficha rápida em cards brancos.
- História em bloco branco + card lateral com foto e citação.
- Estatísticas em faixa azul com números laranja.
- Títulos e recordes em dois cards brancos com marcadores coloridos.
- Linha do tempo no mesmo padrão.
- Citação final em faixa azul.
- Link "Próxima lenda" em faixa clara com destaque laranja.

### 4.6 Login e Cadastro

- Mantém as duas colunas atuais (imagem + formulário).
- Lado do formulário em fundo claro.
- Card do formulário branco, centralizado, com sombra leve.
- Labels em azul.
- Inputs brancos com borda cinza-clara.
- Foco do input em laranja.
- Botão principal laranja.
- Mensagem de erro em vermelho suave.
- Mensagem de sucesso em verde suave (a classe `sucesso` já existe no JavaScript).
- Loading com a bolinha girando em laranja.

### 4.7 Votação

- Fundo claro.
- Cards dos times brancos, com escudo em destaque, nome em azul e cidade em cinza.
- Card selecionado com borda laranja, fundo levemente laranja e check.
- Botão "Confirmar voto" laranja.
- Link de resultados em azul.
- Mensagens de sucesso/erro usando a paleta.
- A página só pode ser acessada por usuários logados: sem sessão, redireciona para `login.html`. A lógica de voto não foi alterada.

### 4.8 Dashboard principal

- Barra lateral azul.
- Item ativo em laranja.
- Área principal em fundo claro.
- Cards do ranking brancos, com posição em azul e primeiro lugar em destaque.
- Card do gráfico branco, com sombra leve e detalhe colorido no topo.
- O canvas e o JavaScript do gráfico não foram alterados.

### 4.9 Mural, Tempo Real e Editar Aviso

- Mesma barra lateral azul da Dashboard.
- Formulários em cards brancos.
- Inputs claros com foco laranja.
- Publicações em cards claros com detalhes em laranja/vermelho.
- Botões de editar/deletar com a paleta.
- Cards gerados pelo `alerta.js` estilizados (`.mensagem-alarme`, `.informacao`, `.alarme-sino`).
- Bolinhas de temperatura (`.cor-alerta`) mantêm as cores de perigo/alerta/ideal.

### 4.10 Simulador

- Página clara.
- Cards de regras brancos.
- Placar em cards brancos com números laranja.
- Área do jogo com foto de quadra e camada azul (para manter o contraste).
- Aro laranja, tabela branca e régua com zonas laranja/azul.
- Classes `is-made`, `is-missed` e `sim-message--*` preservadas.

### 4.11 Rodapé

- Fundo azul profundo.
- Textos brancos.
- Títulos e links em laranja no hover.
- Detalhe tricolor (laranja, azul e vermelho) no topo.

---

## 5. Arquivos alterados

### CSS

| Arquivo | Onde é usado |
|---|---|
| `web-data-viz/public/css/site.css` | Home, História, Minha História, Lendas, Créditos, base da Votação e do Simulador, cabeçalho e rodapé |
| `web-data-viz/public/css/conta.css` | Login e Cadastro |
| `web-data-viz/public/css/votacao.css` | Página de Votação |
| `web-data-viz/public/css/simulador.css` | Página do Simulador |
| `web-data-viz/public/css/dashboards.css` | Mural, Tempo Real, Editar Aviso |
| `web-data-viz/public/css/dashboard.css` | Dashboard principal (gráfico) |
| `web-data-viz/public/css/estilo.css` | Base das páginas antigas do painel |

### HTML

Nenhum arquivo HTML foi alterado. Todo o visual foi aplicado via CSS.

### Imagens

As pastas `public/assets/imgs` e `public/assets/times` estavam faltando na cópia `web-data-viz`. As mesmas imagens já existiam em `a/imgs` e `a/times` e foram copiadas para `web-data-viz/public/assets/`.

Nenhuma imagem nova foi criada e nenhum caminho foi alterado.

---

## 6. Passo a passo executado

1. Copiar as imagens de `a/imgs` e `a/times` para `web-data-viz/public/assets/`.
2. Atualizar o `site.css`:
   - paleta e fontes;
   - cabeçalho;
   - botões;
   - hero;
   - cards;
   - seções;
   - rodapé;
   - responsivo.
3. Atualizar o `conta.css` (Login e Cadastro).
4. Atualizar o `votacao.css`.
5. Atualizar o `simulador.css`.
6. Atualizar `dashboards.css`, `dashboard.css` e `estilo.css`.
7. Conferir todas as páginas no navegador (desktop e mobile).
8. Corrigir detalhes encontrados na conferência.

---

## 7. O que NÃO foi feito

- Não mexi em nenhum JavaScript.
- Não mudei os IDs.
- Não mudei os textos.
- Não troquei as imagens.
- Não criei uma página nova de Lendas.
- Não adicionei bibliotecas ou frameworks.
- Não fiz animações complexas.
- Não mudei a lógica de login, cadastro, votação ou dashboard.

---

## 8. Como testar

1. Abrir a Home e conferir:
   - navbar azul;
   - botões laranja;
   - cards brancos;
   - imagens aparecendo.
2. Abrir História e Minha História.
3. Abrir as três páginas de Lendas.
4. Abrir Login e Cadastro:
   - testar os campos;
   - confirmar que as mensagens de erro continuam aparecendo.
5. Fazer login e abrir a Dashboard:
   - conferir o gráfico e o ranking;
   - abrir o Mural e o Tempo Real.
6. Abrir a Votação:
   - selecionar um time;
   - confirmar que o card fica destacado;
   - testar o voto.
7. Abrir o Simulador:
   - começar o desafio;
   - arremessar;
   - conferir o placar.
8. Testar no celular (ou reduzindo a janela).

---

## 9. Checklist final

- [x] Nenhum arquivo `.js` foi alterado.
- [x] Nenhum ID foi alterado.
- [x] Nenhum texto foi alterado.
- [x] Nenhum caminho de imagem foi alterado.
- [x] Todas as imagens estão aparecendo.
- [x] Login e cadastro continuam funcionando.
- [x] Dashboard continua validando a sessão.
- [x] Gráfico continua atualizando.
- [x] Votação continua registrando o voto.
- [x] Simulador continua funcionando.
- [x] Site funciona no celular.
- [x] Código CSS está comentado e fácil de entender.

### Verificações técnicas realizadas

- Sintaxe dos 9 arquivos CSS conferida (chaves e parênteses balanceados).
- Referências locais de imagens em HTML e CSS conferidas.
- Páginas testadas em navegador headless no desktop e no mobile.
- Classes e IDs usados pelo JavaScript preservados.

---

## 10. Observações

- O efeito de entrada ao rolar a página foi removido: o conteúdo aparece imediatamente.
- A cópia `site_jos-/web-data-viz/public` é a versão mais antiga que está no Git. Este trabalho foi feito na cópia mais nova, em `web-data-viz/public`.
- Não existe uma página única "Lendas". O menu atual aponta para Michael Jordan e a Home mostra os três cards. Esse funcionamento foi mantido para não criar conteúdo novo.
- Os arquivos CSS originais foram salvos em `C:\Users\Sa261\AppData\Local\Temp\opencode\css-backup` antes das alterações.
