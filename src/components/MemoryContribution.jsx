function MemoryContribution() {
  return (
    <section className="community-section" id="contribuir" aria-labelledby="community-title">
      <div className="community-copy">
        <p className="eyebrow">PARTICIPAÇÃO COMUNITÁRIA</p>
        <h2 id="community-title">Uma lembrança também faz parte do mapa.</h2>
        <p>O envio de contribuições está temporariamente indisponível. A função poderá ser ativada quando o projeto configurar um serviço de recebimento e um endereço de destino.</p>
        <p className="privacy-note">Nenhum relato é enviado ou armazenado por esta página neste momento. Antes de reativar o envio, o destinatário deve ficar apenas na configuração privada do servidor.</p>
      </div>
      <div className="contribution-disabled" role="status">
        <strong>Contribuições pausadas</strong>
        <p>O formulário poderá voltar após a configuração do recebimento seguro por e-mail.</p>
      </div>
    </section>
  )
}

export default MemoryContribution
