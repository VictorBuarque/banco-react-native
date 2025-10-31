# Banco React Native

Uma aplicação bancária desenvolvida com React Native e Expo, que permite aos usuários abrir contas bancárias através de um formulário intuitivo.

## 📱 Sobre o Projeto

O Banco React Native é um aplicativo móvel que simula um sistema de abertura de contas bancárias. Os usuários podem preencher um formulário completo com informações pessoais e preferências para criar uma conta.

## ✨ Funcionalidades

- **Formulário de Abertura de Conta** com os seguintes campos:
  - Nome do titular (TextInput)
  - Idade (TextInput numérico)
  - Sexo (Picker com opções: Masculino, Feminino, Outro)
  - Limite (Slider de R$ 0 a R$ 10.000)
  - Estudante (Switch toggle)
  
- **Validação de Campos**: Verifica se todos os campos obrigatórios estão preenchidos antes de processar
- **Exibição de Dados**: Mostra os dados cadastrados tanto em um Alert quanto na própria tela
- **Interface Moderna**: Design com campos arredondados, cores personalizadas e layout responsivo

## 🚀 Tecnologias Utilizadas

- [React Native](https://reactnative.dev/) - Framework para desenvolvimento mobile
- [Expo](https://expo.dev/) - Plataforma e ferramentas para React Native
- [Expo Router](https://docs.expo.dev/router/introduction/) - Roteamento baseado em arquivos
- [TypeScript](https://www.typescriptlang.org/) - Tipagem estática para JavaScript
- [@react-native-community/slider](https://github.com/callstack/react-native-slider) - Componente Slider
- [@react-native-picker/picker](https://github.com/react-native-picker/picker) - Componente Picker

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (opcional, mas recomendado)
- Um dispositivo físico ou emulador (iOS/Android) ou o [Expo Go](https://expo.dev/client) app

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositório>
cd banco-react-native
```

2. Instale as dependências:
```bash
npm install
```

ou

```bash
yarn install
```

## 🏃 Como Executar

### Desenvolvimento

Para iniciar o servidor de desenvolvimento:

```bash
npm start
```

ou

```bash
yarn start
```

Isso abrirá o Expo DevTools. Você pode então:

- Pressionar `a` para abrir no Android
- Pressionar `i` para abrir no iOS
- Pressionar `w` para abrir no navegador
- Escanear o QR code com o app Expo Go (dispositivo físico)

### Builds

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

#### Web
```bash
npm run web
```

## 📁 Estrutura do Projeto

```
banco-react-native/
├── app/                    # Páginas da aplicação (Expo Router)
│   ├── (tabs)/            # Abas navegáveis
│   │   ├── _layout.tsx    # Layout das abas
│   │   ├── index.tsx      # Tela principal (formulário)
│   │   └── two.tsx        # Segunda aba
│   ├── _layout.tsx        # Layout raiz
│   └── modal.tsx          # Tela modal
├── assets/                # Recursos estáticos
│   ├── fonts/            # Fontes
│   └── images/           # Imagens
├── components/            # Componentes reutilizáveis
│   ├── Themed.tsx        # Componentes com tema
│   └── ...
├── constants/            # Constantes
│   └── Colors.ts        # Paleta de cores
└── package.json         # Dependências e scripts
```

## 🎨 Características da Interface

- **Tema Escuro**: Fundo preto com elementos brancos
- **Campos Arredondados**: Todos os campos de entrada têm bordas arredondadas (borderRadius: 10)
- **Validação Visual**: Alertas de erro quando campos obrigatórios estão vazios
- **Feedback Imediato**: Exibição dos dados cadastrados após submissão bem-sucedida

## 🔐 Validações

O formulário valida os seguintes campos:

- ✅ Nome do titular (obrigatório, não pode estar vazio)
- ✅ Idade (obrigatório, deve ser um número válido maior que 0)
- ✅ Sexo (obrigatório, deve ser selecionado)

## 📱 Compatibilidade

- ✅ iOS
- ✅ Android
- ✅ Web (com limitações)

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um Fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👤 Autor

Desenvolvido com ❤️ usando React Native e Expo

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas, por favor abra uma [issue](https://github.com/seu-usuario/banco-react-native/issues) no repositório.

---

**Nota**: Este é um projeto de demonstração/estudo. Não é um aplicativo bancário real e não processa transações financeiras reais.

