# Publicação e ativação futura das contribuições

## Estado atual

O projeto é um frontend React/Vite. O envio de contribuições está pausado: não há endereço configurado, endpoint de envio, backend de moderação ou armazenamento de relatos. O site não transmite nem salva o conteúdo do formulário.

O modo de pontos de interesse consulta o serviço público Overpass do OpenStreetMap diretamente do navegador. A resposta é limitada, validada e armazenada localmente por até seis horas. Essa consulta não recebe informações digitadas pelo visitante.

## Hospedagem

O destino definido para esta publicação é a Vercel, conectado ao repositório GitHub. O comando de build é `npm run build`, a pasta publicada é `dist` e os cabeçalhos de segurança estão em `vercel.json`. Consulte [IMPLANTACAO_VERCEL.md](IMPLANTACAO_VERCEL.md) para configuração e conferência após a publicação.

O site é estático e não exige variáveis de ambiente. Disponibilidade, limites e condições do plano gratuito podem mudar; confirme os termos vigentes na conta antes de publicar.

## Como reativar o envio com segurança

Antes de disponibilizar novamente o formulário:

1. Escolha um provedor de e-mail e confirme seus limites e condições de uso.
2. Implemente uma função de servidor, por exemplo `POST /api/contribution`, para validar e encaminhar os relatos.
3. Configure o endereço de destino e as credenciais do provedor como variáveis privadas no ambiente da hospedagem. Nunca as coloque em `VITE_*`, no HTML, no JavaScript do navegador, em exemplos reais ou no GitHub.
4. Valide no servidor o tamanho e os campos permitidos, normalize dados e escape conteúdo da mensagem.
5. Implemente proteção contra abuso no servidor: limite de frequência, limite de tamanho, origem permitida e um mecanismo anti-automação validado no servidor. Um bloqueio no navegador pode ser contornado e não é proteção suficiente.
6. Evite reenvio duplicado com uma chave de idempotência ou estado de processamento. Informe claramente sucesso, falha e resultado incerto.
7. Defina aviso de privacidade, retenção, acesso à caixa de entrada e procedimento de exclusão antes de coletar relatos reais.
8. Teste a função em ambiente de pré-produção com dados sintéticos, sem enviar mensagens para pessoas externas.

O endereço institucional poderá ser adicionado quando o serviço de recebimento e a função de servidor estiverem definidos. Mantê-lo somente no servidor evita expor o destino no bundle e no inspetor do navegador.

## Fontes dos mapas e imagens

Os mapas usam tiles do OpenStreetMap e os pontos dinâmicos usam dados OSM via Overpass. As atribuições permanecem visíveis na interface. Os popups não incorporam fotos; o botão de busca abre uma pesquisa externa no Google Maps.
