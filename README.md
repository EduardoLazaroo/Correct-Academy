# Correct Academy

Aplicativo mobile de treinos de academia: catálogo de exercícios com GIFs demonstrativos e explicações, cadastro de usuário e um questionário de nível de treino (Boost!).

![Ionic](https://img.shields.io/badge/Ionic-5-3880FF?logo=ionic&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-12-DD0031?logo=angular&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-FFCA28?logo=firebase&logoColor=black)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green)

> Contexto: projeto acadêmico desenvolvido entre novembro e dezembro de 2021 como avaliação do 4º termo da faculdade, com a proposta de um app gratuito e didático de treinos. Mantido como registro de aprendizado; as dependências estão nas versões da época.

## Sobre

A ideia do Correct Academy é dar acesso rápido e gratuito a conteúdos de treino para quem frequenta academia. Cada grupo muscular tem uma página com os exercícios, um GIF mostrando a execução e um texto curto explicando a técnica e os músculos trabalhados.

O app foi construído com **Ionic 5 + Angular 12** (módulos com *lazy loading* por página) e usa o **Firebase** como backend: o *Firebase Authentication* faz login e cadastro por e-mail e senha, e o *Cloud Firestore* guarda os dados de perfil (nome, altura, peso) e as respostas do questionário Boost!. As rotas internas são protegidas por um `AuthGuard` que redireciona para o login quando não há usuário autenticado.

O questionário Boost! registra o nível desejado (iniciante, moderado, avançado ou nenhum) para perna, costas, peito e aeróbico. Na versão atual do código as respostas são apenas salvas no Firestore; a lista de "Treinos Sugestivos" da tela inicial é fixa.

## Funcionalidades

- Login e cadastro com e-mail e senha (Firebase Authentication)
- Cadastro de dados do usuário (nome, altura e peso) e tela de perfil que lê esses dados do Firestore
- Catálogo com 37 exercícios em 4 grupos: perna (10), costas (9), peito (11) e aeróbico (7), cada um com GIF e explicação
- Questionário Boost! de nível de treino, salvo no Firestore
- Tela inicial com carrossel de imagens e sugestões de treino
- Página de informações sobre o app e os desenvolvedores
- Menu lateral (vira painel fixo em telas largas) e logout

## Demonstração

| Login | Cadastro | Início |
|---|---|---|
| ![Tela de login](docs/screenshots/01-login.png) | ![Tela de cadastro](docs/screenshots/02-cadastro.png) | ![Tela inicial](docs/screenshots/03-home.png) |

| Treinos | Treino de perna | Questionário Boost! |
|---|---|---|
| ![Lista de treinos](docs/screenshots/04-treinos.png) | ![Exercícios de perna com GIFs](docs/screenshots/05-treino-perna.png) | ![Questionário Boost!](docs/screenshots/06-boost-questionario.png) |

Em telas largas o menu fica fixo ao lado do conteúdo:

![Tela inicial no desktop](docs/screenshots/08-desktop-home.png)

## Tecnologias

| Camada | Tecnologia |
|---|---|
| Interface | Ionic 5, Angular 12, SCSS |
| Linguagem | TypeScript 4.2 |
| Autenticação | Firebase Authentication (via `@angular/fire` compat) |
| Banco de dados | Cloud Firestore |
| Armazenamento local | Ionic Storage (e-mail do usuário logado) |
| Mobile | Capacitor 3 |

## Estrutura do projeto

```
src/
├── app/
│   ├── pages/            # uma pasta por tela (login, cadastro, home, perfil, midia,
│   │                     #   perna, costas, peito, aerobico, prgprog = Boost!, comment)
│   ├── services/         # AuthService e serviços de acesso ao Firestore
│   ├── guard/            # AuthGuard das rotas autenticadas
│   ├── interfaces/       # tipos User e Info
│   └── app-routing.module.ts
├── assets/
│   ├── Treino/           # GIFs dos exercícios por grupo muscular
│   └── img/, avatar/     # imagens do carrossel e avatares
└── environments/
    ├── environment.ts
    └── firebase.config.example.ts   # modelo da configuração do Firebase
```

## Como executar

### Pré-requisitos

- Node.js 16 (o projeto usa Angular 12; em versões mais novas do Node é preciso `NODE_OPTIONS=--openssl-legacy-provider`)
- Um projeto no [Firebase](https://console.firebase.google.com/) com **Authentication (e-mail/senha)** e **Cloud Firestore** ativados

### Instalação

```bash
git clone https://github.com/EduardoLazaroo/Correct-Academy.git
cd Correct-Academy
npm ci
```

### Configuração do Firebase

As credenciais não ficam no repositório. Copie o modelo e preencha com os dados do seu app web no Firebase (Configurações do projeto > Seus apps):

```bash
cp src/environments/firebase.config.example.ts src/environments/firebase.config.ts
```

O arquivo `firebase.config.ts` está no `.gitignore`. O app usa as coleções `usuarioDetail` (perfil) e `tasks` (respostas do Boost!).

### Rodando

```bash
npm start          # ng serve em http://localhost:4200
npm run build      # build de produção em www/
```

Com Node 17 ou superior:

```bash
NODE_OPTIONS=--openssl-legacy-provider npm start
```

Para gerar o app Android/iOS, use o Capacitor (`npx cap add android`, `npx cap sync`) depois do build.

## Autor

**Eduardo Lázaro** — [GitHub](https://github.com/EduardoLazaroo) · [LinkedIn](https://www.linkedin.com/in/eduardo-lazaro666/)

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE).
