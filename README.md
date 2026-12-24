# Fundo Seco, da Zart Jogos

Idle RPG gratuito em pixel art, para navegador. O mar foi embora numa terça de madrugada, e uma equipe amarrada na mesma corda desce o fundo seco para descobrir para onde ele foi.

Um projeto do Grupo Zart. Não usa bibliotecas, servidor nem etapa de build: é só abrir o `index.html` num servidor estático, como o GitHub Pages.

## Estrutura

```
index.html        página do jogo
legal.html        privacidade, termos, reembolso e cookies
css/estilo.css    aparência
js/motor.js       regras: personagens, itens, chances, preços, luta
js/desenho.js     carrega a arte e desenha o que ainda não tem arte
js/som.js         efeitos sonoros gerados na hora
js/tela.js        interface, cena da luta e salvamento
img/              cenários, figuras, retratos e ícones
fonts/            Source Sans 3 e Zilla Slab, com as licenças
```

## Incluir ou trocar um personagem

1. Corpo inteiro virado para a **direita**, fundo transparente, cerca de 180 px de altura: `img/figuras/ID.webp`.
2. Rosto: `img/arte/ID-rosto.webp`. Arte grande, se houver: `img/arte/ID.webp`, listada em `CORPO`.
3. Inclua o ID em `FIGURAS`, em `js/desenho.js`, e marque `arte:1` no personagem, em `js/motor.js`.

Quem não tem `arte:1` usa o desenho feito em código.

## Ajustar o ritmo

Em `js/motor.js`: `vidaB` (vida das criaturas), `atkB` (dano delas), `premio` (conchas) e `custoN` (preço dos reforços).

## Segurança e privacidade

- O jogo não tem servidor, login, pagamento nem banco de dados. Todo o progresso fica no navegador de quem joga.
- Por isso o progresso pode ser alterado por quem joga, e **nada nele pode valer dinheiro ou contar para ranking** enquanto não houver servidor.
- A CSP do `index.html` só deixa rodar os arquivos do próprio site e bloqueia qualquer envio de dados.
- Save colado passa por `conserta()`, em `js/motor.js`, que refaz o save campo por campo.
- O progresso só é guardado depois do aceite no aviso de cookies.
- Nunca coloque chaves, senhas ou documentos pessoais neste repositório: ele é público.
