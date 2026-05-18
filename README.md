# 🏎️ Ferrari App — Cards de Marca

Aplicativo mobile informativo sobre a Ferrari, desenvolvido com **React Native + Expo**. Apresenta a história, modelos, lançamentos e lojas icônicas da marca por meio de cards visuais interativos com navegação em stack.

---

## 📱 Telas

### 🏠 Home Screen
Tela inicial do aplicativo. Exibe um **vídeo da Ferrari tocando em loop** (sem som) ocupando toda a largura da tela, criando uma entrada imersiva. Logo abaixo, quatro **cards clicáveis** com imagem de fundo e título em destaque servem como menu de navegação principal:

| Card | Destino |
|------|---------|
| História | Linha do tempo da marca |
| Modelos | Catálogo completo de modelos |
| Loja | Lojas icônicas ao redor do mundo |
| Lançamentos | Carros mais recentes da Ferrari |

Ao tocar em qualquer card, o usuário é levado para a tela correspondente via **React Navigation Stack**.

---

### 📖 História (`HistoriaPage`)
Página de leitura com scroll vertical e botão de voltar no topo. Apresenta a história completa da Ferrari em texto corrido e imagens, organizada nas seguintes seções:

- **Fundação (1929)** — origem da Scuderia Ferrari e o primeiro carro próprio (Ferrari 125 S, 1946)
- **Fórmula 1** — primeira vitória em 1951 e o título de Juan Manuel Fangio em 1956
- **O Cavalo Rampante 🐎** — origem do emblema a partir do piloto Francesco Baracca
- **A Cor Vermelha 🔴** — história do Rosso Corsa e a imposição da FIA
- **Modelos Icônicos** — cards individuais para 6 modelos históricos:

| Modelo | Ano | Destaques |
|--------|-----|-----------|
| Ferrari 250 GTO | 1963 | Motor V12 3.0L, 300 cv — um dos carros mais valiosos do mundo |
| Ferrari Testarossa | 1984 | V12 4.9L, 390 cv — símbolo dos anos 80 |
| Ferrari F40 | 1987 | V8 biturbo 478 cv — último supervisionado por Enzo Ferrari |
| Ferrari Enzo | 2002 | V12 660 cv — tecnologia de F1 em carro de rua |
| LaFerrari | 2013 | V12 + elétrico = 963 cv — primeiro híbrido da marca |
| Ferrari Sergio | 2013 | V8 605 cv — edição limitada a 6 unidades |

---

### 🚗 Modelos (`ModelosPage`)
Lista vertical com **15 modelos Ferrari** em cards individuais. Cada card exibe:
- Foto do modelo
- Nome completo
- Potência (cv)
- Categoria (ex: Superesportivo, Clássico, Gran Turismo, Híbrido)
- Público-alvo (ex: Colecionadores, Entusiastas de alta performance)

Modelos listados: 488 GTB, LaFerrari, F40, F50, Enzo, Testarossa, 812 Superfast, SF90 Stradale, Portofino, Roma, 250 GTO, Dino 246 GT, California T, Monza SP1 e 599 GTO.

---

### 🆕 Lançamentos (`LancamentoPage`)
Carrossel horizontal com **efeito de escala animada** (o card central fica maior que os laterais) usando `Animated.ScrollView`. Cada card exibe:
- Foto do carro
- Nome e ano de lançamento
- Potência e velocidade máxima
- Botão **"Saiba Mais"**

Fundo escuro (`#0d0d0d`) com sombra vermelha nos cards, reforçando a identidade visual da Ferrari.

| Modelo | Ano | Potência | Vel. Máx. |
|--------|-----|----------|-----------|
| SF90 Stradale | 2023 | 1000 HP | 340 km/h |
| Ferrari Roma | 2024 | 620 HP | 320 km/h |
| Daytona SP3 | 2025 | 840 HP | 340 km/h |
| Purosangue | 2024 | 715 HP | 310 km/h |
| 296 GTB | 2023 | 830 HP | 330 km/h |

---

### 🏪 Loja (`LojaPage`)
Carrossel horizontal paginado com as **7 lojas icônicas da Ferrari** no mundo. Cada card exibe foto, nome da loja e país. Abaixo do carrossel há uma seção de destaques em texto.

| Loja | País |
|------|------|
| Maranello | Itália |
| Beverly Hills | EUA |
| Dubai | Emirados Árabes |
| Londres | Reino Unido |
| Tóquio | Japão |
| Paris | França |
| Xangai | China |

---

### ⚙️ Configurações (`SettingsScreen`)
Tela de configurações do aplicativo com as seguintes opções via toggles:

- **Modo escuro** — ativado por padrão
- **Notificações** — push notifications do app
- **Som do aplicativo**
- **Vibração**
- **Acesso à localização**
- **Atualizações automáticas**
- **Usar biometria** — login por digital/face
- **Idioma** — seleção entre Português, Inglês e Espanhol
- **Criar conta** — botão de acesso ao cadastro

---

## 🗺️ Navegação

O app usa **React Navigation com Stack Navigator** sem header visível (cada tela gerencia seu próprio botão de voltar). As rotas são:

```
Home
├── Historia
├── Modelos
├── Loja
└── Lancamentos
```

---

## 🛠️ Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| [React Native](https://reactnative.dev/) | 0.79.6 | Framework principal |
| [Expo](https://expo.dev/) | ~54 | Toolchain e build |
| [TypeScript](https://www.typescriptlang.org/) | ~5.8 | Tipagem estática |
| [React Navigation](https://reactnavigation.org/) | 7.x | Navegação entre telas |
| [expo-av](https://docs.expo.dev/versions/latest/sdk/av/) | 15.x | Reprodução do vídeo na Home |
| [react-native-paper](https://callstack.github.io/react-native-paper/) | 5.x | Componentes de UI (Settings) |
| [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/) | 4.x | Animações |
| [@expo/vector-icons](https://docs.expo.dev/guides/icons/) | — | Ícones (seta de voltar) |

---

## 📁 Estrutura de Pastas

```
ferrari/
├── assets/
│   ├── categories/        # Imagens dos cards da Home
│   ├── historiaimagens/   # Fotos para a tela de História
│   ├── lancamentos/       # Fotos dos lançamentos
│   ├── lojas/             # Fotos das lojas
│   ├── modelos/           # Fotos dos modelos
│   └── video/             # Vídeo da tela inicial
├── src/
│   └── app/
│       ├── navigation/
│       │   └── MainNavigator.tsx   # Configuração do Stack Navigator
│       ├── screens/
│       │   ├── HomeScreen.tsx
│       │   ├── HistoriaPage.tsx
│       │   ├── LancamentoPage.tsx
│       │   ├── LojaPage.tsx
│       │   ├── ModelosPage.tsx
│       │   └── SettingsScreen.tsx
│       ├── styles.tsx              # Estilos globais compartilhados
│       └── App.tsx
├── app.json
├── package.json
└── tsconfig.json
```

---

## 🚀 Como Instalar e Rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- [Expo CLI](https://docs.expo.dev/get-started/installation/) instalado globalmente
- App **Expo Go** instalado no celular (Android ou iOS) — opcional para testar no dispositivo

### Passo a passo

```bash
# 1. Clone ou extraia o projeto e acesse a pasta
cd ferrari

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npx expo start
```

### Executando o app

| Opção | Comando / Ação |
|-------|----------------|
| 📱 Celular (Android/iOS) | Escaneie o QR Code com o **Expo Go** |
| 🤖 Emulador Android | Pressione `a` no terminal |
| 🍎 Simulador iOS | Pressione `i` no terminal |
| 🌐 Navegador Web | Pressione `w` no terminal |

### Possíveis erros comuns

**Erro de dependências nativas:** Caso alguma dependência nativa falhe, tente:
```bash
npx expo install --fix
```

**Metro bundler travado:** Reinicie limpando o cache:
```bash
npx expo start --clear
```

---

## 👤 Autores

Desenvolvido por **Weendro**