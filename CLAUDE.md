# CLAUDE.md — Contexto do projeto para sessões Claude Code

## Visão geral

Quiz interativo de autoconhecimento espiritual sobre **orgulho vs humildade**. Criado para uso em Escola Bíblica Dominical (EBD) — público leigo, idades variadas, maioria no celular. O propósito é reflexão e crescimento espiritual, não julgamento.

## Contexto de uso (crítico)

- Contexto cristão, tom **sempre respeitoso, edificante, nunca condenatório ou irônico**.
- Deve ser compartilhável por link e funcionar offline após o primeiro carregamento.
- Público com pouca familiaridade técnica — UX precisa ser óbvia e sem fricção.

## Decisões de arquitetura

| Decisão | Motivo |
|---|---|
| Vanilla JS, sem frameworks | Zero dependências = zero pontos de falha, funciona em file://, sem build |
| Client-side puro | Não há dados para persistir no servidor; simplicidade de deploy |
| Sem build step | Qualquer leigo pode abrir e editar; deploy direto no GitHub Pages |
| sessionStorage para estado | Preserva progresso em recarga acidental sem complicar com localStorage |
| Web Share API + fallback | Cobertura ampla de browsers com degradação graciosa |

## Estrutura de arquivos

```
index.html      — estrutura semântica, 3 seções (intro / pergunta / resultado)
styles.css      — mobile-first, sistema de design com variáveis CSS
script.js       — lógica de navegação, pontuação e estado
questions.js    — banco de perguntas separado para fácil edição sem tocar em JS
README.md       — documentação para usuários finais
CLAUDE.md       — este arquivo, contexto para Claude Code
```

## Como rodar localmente

Abrir `index.html` direto no navegador. Nenhum servidor necessário.

## Sistema de pontuação

- Cada pergunta tem `direction` ("sim_orgulho" ou "sim_humildade") e `weight` (1–3).
- SIM para "sim_orgulho" → soma weight ao prideScore; caso contrário soma ao humilityScore.
- `pride% = prideScore / (prideScore + humilityScore) * 100`
- Faixas: 0–24 humilde, 25–49 equilibrado, 50–74 tendências orgulhosas, 75–100 muito orgulhoso.

## Como adicionar/editar perguntas (mantendo anti-viés)

1. Abrir `questions.js`.
2. Adicionar ao array `QUESTIONS` seguindo o formato `{ text, direction, weight }`.
3. **Manter balanceamento**: aproximadamente 5 perguntas `sim_orgulho` e 5 `sim_humildade`. Se desbalancear, quem responde tudo "sim" ou tudo "não" distorce o resultado.
4. Pesos sugeridos: 1 para comportamentos cotidianos e menos reveladores, 3 para atitudes que expõem o padrão com mais clareza.
5. O total de perguntas pode ser alterado (não é hardcoded), mas 10 é o ideal para a experiência mobile.

## Padrões de código

- **CSS**: mobile-first, variáveis em `:root`, sem valores mágicos soltos.
- **JS**: estado centralizado em um único objeto `state`; funções pequenas e com nome descritivo; sem classes desnecessárias.
- **HTML**: elementos semânticos (`<main>`, `<section>`, `<button>`, `<blockquote>`); `aria-label` nos botões que precisam de contexto extra; `aria-live` na área de pergunta.
- **Comentários**: apenas onde a lógica não é óbvia (ex: por que validar o estado salvo antes de restaurar).

## O que NÃO fazer

- Não adicionar dependências (npm, CDN, Google Fonts, frameworks).
- Não usar emojis no conteúdo do quiz (perguntas, resultados, descrições).
- Não tornar o tom jocoso, irônico, condescendente ou condenatório.
- Não criar backend, autenticação, banco de dados ou qualquer infra servidor.
- Não adicionar build step (webpack, vite, etc) — o projeto deve continuar abrindo direto no browser.
- Não adicionar funcionalidades não solicitadas (login, ranking, histórico).
