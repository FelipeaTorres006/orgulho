# Orgulho ou Humildade? — Quiz de Autoconhecimento

Quiz interativo de autoconhecimento espiritual desenvolvido para uso em Escola Bíblica Dominical (EBD) e outros contextos de reflexão cristã. O usuário responde 10 perguntas e recebe um resultado classificado em 4 categorias com descrição construtiva e frase reflexiva bíblica.

100% client-side: HTML + CSS + JS vanilla, zero dependências, funciona offline após o primeiro carregamento.

---

## Como rodar localmente

Basta abrir o arquivo `index.html` no navegador (arrastar o arquivo para a aba ou duplo-clique). Não é necessário servidor local.

---

## Deploy no GitHub Pages

1. **Crie um repositório** no GitHub (pode ser público ou privado com Pages habilitado).

2. **Inicialize e suba os arquivos:**
   ```bash
   git init
   git add .
   git commit -m "feat: quiz orgulho vs humildade"
   git remote add origin https://github.com/<seu-usuario>/<nome-do-repositorio>.git
   git push -u origin main
   ```

3. **Habilite o GitHub Pages:**
   - Acesse o repositório → **Settings** → **Pages**
   - Em *Source*, selecione: branch **main**, pasta **/ (root)**
   - Clique em **Save**

4. **Acesse o quiz:**
   O link ficará disponível em:
   ```
   https://<seu-usuario>.github.io/<nome-do-repositorio>/
   ```
   Aguarde ~1 minuto para o deploy completar.

---

## Como personalizar as perguntas

Edite o arquivo `questions.js`. Cada pergunta segue este formato:

```js
{
  text: "Texto da pergunta aqui?",
  direction: "sim_humildade", // ou "sim_orgulho"
  weight: 2                   // 1 (leve), 2 (médio), 3 (forte)
}
```

**Regra importante de balanceamento:** mantenha aproximadamente metade das perguntas com `direction: "sim_orgulho"` e metade com `direction: "sim_humildade"`. Isso evita que pessoas que sempre respondem "sim" ou sempre "não" enviésem o resultado para um extremo.

---

## Licença

MIT — sinta-se livre para usar, adaptar e distribuir.
