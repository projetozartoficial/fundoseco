# Fundo Seco, da Zart Jogos

Idle RPG gratuito em pixel art, para navegador. O mar foi embora numa terça de madrugada, e uma equipe amarrada na mesma corda desce o fundo seco para descobrir para onde ele foi.

Um projeto do Grupo Zart. Não usa bibliotecas, servidor nem etapa de build: é só abrir o `index.html` num servidor estático, como o GitHub Pages.

## Estrutura

```
index.html        página do jogo
legal.html        privacidade, termos, reembolso e cookies
css/estilo.css    aparência
js/motor.js       regras: personagens, itens, chances, preços, luta
js/desenho.js     arte em código, convertida em pixel art
js/som.js         efeitos sonoros gerados na hora
js/tela.js        interface, cena da luta e salvamento
img/sprites/      sprites em PNG (opcional)
fonts/            Jersey 15 e Nunito Sans, com as licenças
```

## Trocar um personagem por sprite em PNG

1. Desenhe virado para a **direita**, com fundo transparente e quadros de 48 px de altura lado a lado.
2. Salve em `img/sprites/` como `dita-parado.png`, `dita-andar.png` e `dita-ataque.png`.
3. Em `js/desenho.js`, preencha `SPRITES` com [quadros, largura do quadro]:

```js
const SPRITES={dita:{parado:[2,32],andar:[3,32],ataque:[4,64]}};
```

Quem não estiver na lista continua com o desenho feito em código.

Códigos dos personagens: `dita`, `caco`, `nono`, `bento`, `irma`, `zuza`, `vaz`, `quit`, `olavo`, `miuda`, `tome`, `onda`.

## Ajustar o ritmo

Em `js/motor.js`: `vidaB` (vida das criaturas), `atkB` (dano delas), `premio` (conchas) e `custoN` (preço dos reforços).
