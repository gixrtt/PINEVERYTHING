# PINEVERTHING

Jogo de geografia, história mundial e coleção de lugares no mapa — bilíngue (**PT / EN**), com modo escuro nativo, **OpenMaps (OpenStreetMap)** + mapas HD sem rótulos (Relevo, Satélite e Clean) e **86 destinos verificados**.

World geography, history, and map-pinning game — bilingual (**PT / EN**), native dark mode, **OpenMaps (OpenStreetMap)** + label-free HD basemaps (Terrain, Satellite, Clean), and **86 verified destinations**.

## Recursos / Features

- **5 Modos de Jogo / 5 Game Modes:**
  - **Desafio Diário / Daily Challenge:** 5 rodadas diárias determinísticas com placar compartilhável.
  - **Sobrevivência / Survival:** 1.000 HP, 50 segundos por rodada, dano proporcional à distância e cura (+75 HP) em acertos precisos (≤ 50 km).
  - **Blitz 90s:** Corrida contra o relógio com bônus de tempo (+5s) e combo.
  - **Duelo 2P / 2P Duel:** Passa-o-dispositivo local para 2 jogadores.
  - **Jogo Livre / Free Play:** Escolha qualquer pacote da coleção.
- **Camadas de Mapa / Map Layers:** Relevo (ArcGIS Terrain), Satélite (ArcGIS Imagery), Clean (Light/Dark Gray) e **OpenMaps (OpenStreetMap)** com filtro escuro automático.
- **Passaporte PINEVERTHING (86 destinos):** Cidades, Monumentos & Prédios, Museus, Parques e Eventos Históricos, com busca, filtros por região/status/ordenação e medalhas de domínio.

## Estrutura da Pasta / Folder Structure

```text
pineverthing/
├── index.html       # Página principal / Main page
├── styles.css       # Estilos e temas Claro/Escuro / Styles & Light/Dark themes
├── app.js           # Lógica do jogo, 86 locais e camadas de mapa / Game logic & data
├── assets/
│   └── logo.jpg     # Logo exclusivo PINEVERTHING / Exclusive logo
├── .nojekyll        # Desativa Jekyll no GitHub Pages / Disables Jekyll on GitHub Pages
├── .gitignore
└── README.md
```

## Como publicar no GitHub Pages / How to Deploy on GitHub Pages

1. Crie um repositório novo no GitHub (ex.: `pineverthing`).
2. Extraia esta pasta e envie os arquivos para a branch `main`:
   ```bash
   cd pineverthing
   git init
   git add .
   git commit -m "Initial commit: PINEVERTHING"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/pineverthing.git
   git push -u origin main
   ```
3. No repositório no GitHub, vá em **Settings → Pages → Build and deployment → Deploy from a branch**, selecione `main` e `/ (root)` e clique em **Save**.
4. Em poucos instantes o jogo estará no ar em `https://SEU_USUARIO.github.io/pineverthing/`.
