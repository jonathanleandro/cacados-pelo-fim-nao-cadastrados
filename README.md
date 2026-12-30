# Caçados Pelo Fim – Não Cadastrados

História interativa em imagens: um dia em Neo-América pelos olhos de Lina, que mora fora da muralha.
Extensão do Capítulo 1 de **Caçados Pelo Fim** (veja também
[Ponto Cego](https://jonathanleandro.github.io/cacados-pelo-fim-ponto-cego/)).

Jogue em: **https://jonathanleandro.github.io/cacados-pelo-fim-nao-cadastrados/**

## Editor

Abra **https://jonathanleandro.github.io/cacados-pelo-fim-nao-cadastrados/?editar** para editar falas,
personagens, cenas, imagens, escolhas, pistas, marcas, música, ambiente, efeitos sonoros e
efeitos visuais, com o jogo mostrando as mudanças na hora. A aba **Publicar** grava no GitHub.

## Arquivos

- **Roteiro:** `story.js`
- **Sons (lista dos arquivos de áudio):** `sons.js` · arquivos em `audio/` · créditos em `CREDITOS.md`
- **Imagens:** `img/` (`preto.webp` é a tela toda escura)
- **Página:** `index.html` · **Visual:** `style.css` · **Motor:** `engine.js` · **Som:** `audio.js`
- **Editor (só com `?editar`):** `editor.js` e `editor.css`

## Formato do roteiro (`story.js`)

```js
cena_x: {
  img: "cena_x",
  music: "fuga",            // música a partir desta cena
  ambient: "chuva",         // som de fundo e chuva na tela a partir desta cena
  lines: [
    { speaker: "alexia", text: "Fala", sfx: "alarme", fx: "alarme,tremor" },
    { speaker: "", clue: "padroes", text: "Narração que revela uma pista" },
    { speaker: "", if: "rendeu", text: "Só aparece com a marca 'rendeu'" },
  ],
  next: "cena_y",                                            // OU desvios:
  next: [{ if: "plataforma_direita", to: "cena_z" }, { to: "cena_y" }],
  choices: [{ label: "Opção", to: "cena_z", set: ["marca"] }],
  end: true, endStyle: "gameover",                           // ou "continua"
}
```

- **`ambient`:** `chuva` (forte, com chuva na tela), `chuva_fina`, `abafada` (chuva lá fora, sem
  chuva na tela), `goteiras` ou `none`.
- **`fx`:** `tremor`, `clarao`, `azul` (clarão elétrico), `glitch`, `piscar`, `zoom`, `alarme`
  (vermelho enquanto a fala durar), `escurecer`. Vários separados por vírgula.
- **`next` com desvios:** vale o primeiro desvio cuja condição for verdadeira. É assim que a
  escolha da plataforma no metrô pesa mais adiante.

## Controles

Clique, roda do mouse ou qualquer tecla avançam; `←`, `Backspace` ou rolar para cima voltam;
`1`–`9` escolhem; `P` abre o caderno de pistas; `M` liga/desliga o som; `Esc` abre o menu.
No celular: toque para avançar, deslize para a direita para voltar.
