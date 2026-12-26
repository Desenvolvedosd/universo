# Um Universo Chamado Eloysa ✦

Site romântico criado por **Lucas Matheus** para Eloysa. Projeto responsivo, com efeitos 3D, player Spotify, jogos leves e geração de mensagens com IA.

## O que já existe

- Página responsiva para celular e computador.
- Visual noturno cinematográfico, animações, partículas e coração 3D (Three.js).
- Player Spotify incorporado (a visitante controla o play; autoplay pode ser bloqueado pelo navegador/Spotify).
- Geração de mensagens via Gemini em função serverless.
- Galeria com duas fotos de Eloysa fornecidas por Lucas (sem fotos de casal inventadas).\n- Envelope de carta interativo, calendário de datas editáveis, assistente Eloy, segredo revelável.\n- Quiz, jardim de flores e bilhetes aleatórios.
- Carta, memórias editáveis e surpresa final.
- Acessibilidade básica: rótulos, aria-live e respeito a `prefers-reduced-motion`.

## 1. Personalizar

Abra `app.js` e configure `spotifyEmbedUrl` com o link de incorporação da faixa **Portugal — Kawe e Ananda**.

No Spotify:
1. Abra a faixa correta.
2. Toque em **Compartilhar**.
3. Escolha **Incorporar** e copie o endereço `https://open.spotify.com/embed/track/...`.
4. Cole esse endereço em `spotifyEmbedUrl`.

O site usa uma busca incorporada como alternativa até você configurar a faixa exata. O Spotify pode exigir que a pessoa aperte play e/ou esteja conectada. Não é possível garantir reprodução automática.

Edite os textos em `index.html` para substituir os exemplos por lembranças verdadeiras. Evite publicar fotos, conversas ou informações privadas sem consentimento da pessoa.

## 2. IA segura

A geração de mensagens usa uma função serverless em `api/romance.js`. A chave Gemini **não** deve ser colocada em `app.js`, `index.html` ou em qualquer arquivo enviado ao GitHub.

1. Crie uma chave no Google AI Studio.
2. Publique o repositório na Vercel.
3. Em **Project Settings → Environment Variables**, crie `GEMINI_API_KEY` com sua chave.
4. Faça redeploy.
5. A função `/api/romance` estará disponível para o site.

O modelo configurado é `gemini-2.5-flash`. Se a disponibilidade do modelo mudar na sua conta/região, atualize o identificador no endpoint. A API pode ter limites e custos conforme a conta/provedor.

## 3. Publicar com GitHub + Vercel

A opção recomendada é GitHub para guardar o código e Vercel para hospedar o site e executar a função de IA.

1. Extraia o ZIP.
2. Crie um repositório no GitHub.
3. Envie todos os arquivos para a raiz do repositório.
4. Entre na Vercel e importe o repositório GitHub.
5. Configure `GEMINI_API_KEY` nas variáveis de ambiente da Vercel.
6. Publique.

**Importante:** GitHub Pages hospeda arquivos estáticos e não executa a função `api/romance.js`. Se usar somente GitHub Pages, o site visual funcionará, mas a geração de IA precisará de um backend hospedado separadamente.

## 4. Rodar localmente

Para testar a parte visual, use um servidor local (não abra o HTML diretamente pelo gerenciador de arquivos, pois há módulos ES):

```bash
python -m http.server 8000
```

Abra `http://localhost:8000`. O layout, os jogos e os efeitos funcionam. A rota de IA só funciona quando a função serverless estiver hospedada e configurada.

## Estrutura

```text
eloysa-universo/
├── api/
│   └── romance.js
├── assets/\n│   ├── eloysa-carro.jpg\n│   └── eloysa-natureza.jpg
├── app.js
├── index.html
├── styles.css
├── vercel.json
├── .env.example
└── README.md
```

## Segurança e privacidade

- Nunca envie `.env` ou chaves de API ao GitHub.
- Não peça nem armazene senhas, localização, dados financeiros ou informações íntimas.
- Não use rastreamento oculto, pixels invasivos ou coleta de dados sem consentimento.
- O conteúdo da IA é gerado sob demanda e não é salvo pelo projeto.
- O site não tenta iniciar áudio sem ação da visitante.


## Fotos incluídas
As duas imagens da galeria foram recortadas das imagens enviadas por Lucas para remover a interface do aplicativo e a repetição da mesma foto na captura. Não foram adicionadas fotos fictícias dos dois juntos. Substitua ou remova as imagens se Eloysa não tiver autorizado seu uso/publicação.
