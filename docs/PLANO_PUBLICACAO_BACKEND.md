# Contribuições: estado atual e próximos passos

## Por que pausei o envio

Mantive a seção de contribuições no projeto, mas pausei o envio. Nesta versão, a aplicação não transmite nem salva o conteúdo preenchido. Retirei o endereço de e-mail de destino e não implementei API, armazenamento ou moderação. Fiz essa escolha para manter a entrega simples e não expor um endereço ou deixar um formulário aparentemente funcional sem proteção no servidor.

O modo de pontos de interesse consulta o serviço público Overpass, que usa dados comunitários do OpenStreetMap. A resposta é limitada e validada pelo navegador e fica em cache local por até seis horas. Essa consulta geográfica não recebe o texto digitado no formulário.

## Hospedagem atual

Publiquei o frontend estático na Vercel, conectado ao repositório GitHub. Configurei npm run build como comando e dist como pasta de saída; os cabeçalhos estão em vercel.json. Registrei o processo em [IMPLANTACAO_VERCEL.md](IMPLANTACAO_VERCEL.md).

A versão publicada não exige variáveis de ambiente. Disponibilidade, limites e condições dos planos podem mudar; vou conferi-los na conta antes de qualquer nova implantação.

## O que farei antes de reativar o envio

1. Escolher um provedor de e-mail e conferir seus limites e condições.
2. Criar uma função no servidor, por exemplo POST /api/contribution, para validar e encaminhar os relatos.
3. Guardar o endereço de destino e as credenciais do provedor somente em variáveis privadas da hospedagem. Não colocá-los em VITE_*, HTML, JavaScript do navegador, exemplos reais ou no GitHub.
4. Validar no servidor o tamanho e os campos permitidos, normalizar os dados e escapar o conteúdo da mensagem.
5. Adicionar proteção contra abuso no servidor: limite de frequência e tamanho, validação de origem e um mecanismo anti-automação validado no servidor. Um bloqueio feito apenas no navegador pode ser contornado.
6. Evitar reenvios duplicados com idempotência ou estado de processamento e informar claramente sucesso, falha ou resultado incerto.
7. Definir aviso de privacidade, retenção, acesso à caixa de entrada e procedimento de exclusão antes de receber relatos reais.
8. Testar em pré-produção com dados sintéticos, sem enviar mensagens a pessoas externas.

Quando eu definir o serviço de recebimento e a função de servidor, poderei configurar o endereço institucional como variável privada. Assim, ele não ficará exposto no bundle público nem no inspetor do navegador.

## Mapas e imagens

Usei tiles do OpenStreetMap e dados comunitários via Overpass; mantive as atribuições visíveis na interface. Os popups não incorporam fotos. O botão de busca abre uma pesquisa externa no Google Maps.
