# Diário do projeto — Mapa Cultural ROO

Mantenho este arquivo como um resumo do caminho do projeto, das decisões que tomei e do que ainda falta fazer. Ele também me ajuda a recuperar o contexto entre sessões e a reunir evidências para o relatório de extensão. Os detalhes técnicos e os resultados das verificações ficam nos documentos de docs/.

## Estado em 11/12/2026

Publiquei a aplicação em [mapa-cultural-roo.vercel.app](https://mapa-cultural-roo.vercel.app/) e deixei o repositório público em [Cryso/mapa-cultural-roo](https://github.com/Cryso/mapa-cultural-roo), conectado à Vercel pela branch main.

O envio de contribuições está pausado. Retirei o endereço de destino e não há API, armazenamento ou moderação de relatos. O formulário informa isso a quem visita o site.

## O que construí

- Reuni 11 pontos culturais de Rondonópolis com textos, fontes e informações históricas.
- Criei uma segunda visualização para pontos de interesse, alimentada por dados do OpenStreetMap consultados sob demanda.
- Organizei filtros, busca, lista paginada, marcadores agrupados e popups no mapa.
- Acrescentei memórias locais, conteúdo de interesse turístico, o brasão municipal e ajustes para navegação em telas menores.
- Preparei a implantação na Vercel e documentei as decisões de segurança e os limites do projeto.

## Decisões que quero preservar

- O conteúdo cultural é selecionado e revisado no próprio projeto; os pontos de interesse vêm de dados comunitários do OpenStreetMap e podem variar.
- Não mostro fotos ilustrativas como se fossem imagens reais dos locais. O popup oferece uma busca externa de fotos.
- Mantive o formulário visível, mas pausado, para não expor um endereço de e-mail nem depender de um envio sem proteção no navegador.
- Não implementei backend de moderação nesta entrega. Se eu reativar o envio, farei isso no servidor e manterei o destino em configuração privada.

## Caminho percorrido

- **03–05/12/2026:** configurei React, Vite e Leaflet e montei a base do mapa cultural.
- **05–08/12/2026:** ajustei o mapa e a lista, incluí paginação, filtros e a consulta dinâmica de pontos de interesse.
- **08–10/12/2026:** refinei popups e navegação e avaliei opções para receber contribuições. Depois, pausei o envio para manter o escopo simples e evitar expor o destino.
- **11/12/2026:** revisei o código, fiz as validações documentadas e publiquei o site e a documentação no GitHub e na Vercel.

## O que falta

- Conferir o site em um celular ou em uma tela estreita e registrar o resultado.
- Revisar nomes, endereços e coordenadas com fontes locais antes de tratar o mapa como orientação oficial.
- Levar para o relatório de extensão o endereço publicado, as decisões do projeto e as evidências reunidas em [docs/SEGURANCA_E_VALIDACAO.md](docs/SEGURANCA_E_VALIDACAO.md).
- Se eu decidir reabrir contribuições, criar e testar um endpoint no servidor antes de coletar relatos reais.

Tiles e dados do OpenStreetMap, assim como o serviço Overpass, dependem de provedores externos. Eles podem ter limites, indisponibilidade ou informações incompletas.
