# Design: Root Workshop Assets no Root Companion

## Intenção e Porquê
Substituir elementos genéricos de texto/CSS do **Root Companion** (`root-factions-sorter`) por assets oficiais e comunitários de Root baixados de `https://www.therootdatabase.com/workshop/`, dando identidade visual autêntica do jogo em toda a interface sem perder legibilidade nem leveza.

## Objetivos, Não-Objetivos e Anti-Objetivos
- **Objetivos:**
  - Baixar os pacotes selecionados do Workshop para `public/assets/` (organizados e otimizados para web, preferencialmente `.webp`/`.png`/`.svg`).
  - Atualizar `Header` com o **Root Logo** oficial, mantendo o título acessível (`sr-only` ou complemento).
  - Atualizar/avaliar ícones de facção (`Faction Head Icons`) em `public/factions/` e `FACTIONS` (`FactionSelector`, `Results`, `FactionReference`).
  - Adicionar **VP Laurels** no selo de Reach (tanto na lista de facções quanto no selo de resultado válido/inválido e tabela de referência).
  - Adicionar **Generic Meeples** no cabeçalho de jogadores (`PlayerInput`) e contagem.
  - Adicionar **Draw Icon** no botão de sortear (`ShuffleButton`) e **Card Backs** / **Naipes** (*Fox, Bird, Rabbit, Mouse*) nos badges de Mapa/Baralho (`Results`, `DrawOptions`) e decorações leves de seção (`History`, `FactionReference`, `Countdown`).
  - Atualizar `public/sw.js` (bump de cache e pré-cache dos novos assets principais) para manter o PWA offline-first funcionando.
- **Não-Objetivos:**
  - Não alterar a lógica de sorteio, cálculo de Reach, presets de expansão ou traduções existentes (exceto ajustes mínimos se algum `alt` precisar).
  - Não aplicar texturas pesadas de *Faction Backgrounds* atrás de blocos inteiros de texto onde prejudiquem contraste.
- **Anti-Objetivos:**
  - Não deixar o bundle pesado no mobile nem quebrar contraste/acessibilidade (`aria-label`, `alt`, foco visível).

## Restrições
- Manter o stack atual (Next.js App Router, Tailwind CSS, `<img>` padrão compatível com export/PWA).
- Todo asset usado deve estar salvo localmente em `public/` (zero dependência de URLs externas em runtime).
- Preservar todos os testes existentes (`app/models/factions.test.ts` e build/lint).

## Abordagens Consideradas
1. **Curadoria focada no app inteiro (Escolhida):** Baixar os packs essenciais (*Root Logo*, *Faction Head Icons*, *VP Laurels*, *Generic Meeples*, naipes *Fox/Bird/Rabbit/Mouse*, *Draw Icon*, *Card Backs*, *Paper Boxes* / *Arrows*) e integrá-los em todos os componentes mantendo o fundo de pergaminho e alto contraste.
2. **Tabuleiro completo (maximalista):** Usar *Faction Backgrounds* e barras de turno como moldura pesada em todos os cards — descartada por risco de poluição visual, perda de contraste no mobile e cache pesado.
3. **Download completo + aplicação mínima:** Baixar tudo sem usar a maioria na UI — descartada por acumular arquivos mortos.

## O Que Fica para Implementação
- Baixar e inspecionar os arquivos reais das pastas do Google Drive linkadas em `/workshop/`.
- Escolher os melhores ícones de cada pack (ex.: qual cor de meeple/laurel/naipe combina melhor com cada parte da UI) e otimizar tamanho/formato se necessário.
- Atualizar os componentes em `app/components/` e `public/sw.js`, e validar com testes, lint e build.
