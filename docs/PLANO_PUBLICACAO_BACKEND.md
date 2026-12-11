# Contribuições: estado atual e próximos passos

## Estado do formulário

A seção de contribuições continua no site, mas o envio está pausado. O conteúdo preenchido não é enviado nem salvo. Não há endereço de e-mail de destino, API, armazenamento ou moderação nesta versão.

Essa configuração evita expor um endereço e impede que o formulário pareça funcional sem um serviço seguro no servidor.

## Hospedagem atual

O frontend está publicado na Vercel e conectado ao repositório GitHub. A configuração usa npm run build como comando e dist como diretório de saída; os cabeçalhos estão em vercel.json. O processo de implantação está em [IMPLANTACAO_VERCEL.md](IMPLANTACAO_VERCEL.md).

A versão atual não precisa de variáveis de ambiente. Disponibilidade e limites dos planos de hospedagem e dos serviços externos podem mudar; confira as condições na conta antes de planejar a integração.

## Antes de reativar o envio

1. Escolher um provedor de e-mail e conferir seus limites e condições.
2. Criar uma função no servidor, por exemplo POST /api/contribution, para validar e encaminhar relatos.
3. Guardar o endereço de destino e as credenciais do provedor somente em variáveis privadas da hospedagem. Não usar variáveis VITE_*, HTML, JavaScript do navegador, exemplos reais ou arquivos versionados para esses dados.
4. Validar no servidor os campos permitidos e o tamanho da mensagem, normalizar os dados e escapar o conteúdo enviado por e-mail.
5. Adicionar proteção contra abuso no servidor: limites de frequência e tamanho, validação de origem e um mecanismo anti-automação validado pelo próprio servidor. Um bloqueio feito apenas no navegador pode ser contornado.
6. Evitar mensagens duplicadas com idempotência ou estado de processamento e informar claramente sucesso, falha ou resultado incerto.
7. Definir aviso de privacidade, prazo de retenção, acesso à caixa de entrada e procedimento de exclusão antes de receber relatos reais.
8. Testar em pré-produção com dados sintéticos, sem enviar mensagens a pessoas externas.

Depois de criar e validar a função no servidor, o endereço institucional poderá ser configurado como variável privada da hospedagem, sem aparecer no bundle público ou nas ferramentas do navegador.

## Mapas e imagens

O mapa usa tiles do OpenStreetMap e consulta dados comunitários pelo Overpass; as atribuições permanecem visíveis na interface. Os popups não incorporam fotos. O botão de busca abre uma pesquisa externa no Google Maps.
