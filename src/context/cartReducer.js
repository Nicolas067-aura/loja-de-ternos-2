export const chaveItem = (id, tamanho) => `${id}-${tamanho}`

export function cartReducer(itens, acao) {
  switch (acao.tipo) {
    case 'adicionar': {
      const { produto, tamanho, quantidade } = acao
      const chave = chaveItem(produto.id, tamanho)
      const existente = itens.find((item) => item.chave === chave)

      if (existente) {
        return itens.map((item) =>
          item.chave === chave
            ? { ...item, quantidade: Math.min(item.quantidade + quantidade, item.estoque) }
            : item,
        )
      }

      return [
        ...itens,
        {
          chave,
          id: produto.id,
          nome: produto.nome,
          imagem: produto.imagem,
          preco: produto.precoPromocional ?? produto.preco,
          estoque: produto.estoque,
          tamanho,
          quantidade: Math.min(quantidade, produto.estoque),
        },
      ]
    }

    case 'alterarQuantidade':
      return itens.map((item) =>
        item.chave === acao.chave
          ? { ...item, quantidade: Math.max(1, Math.min(acao.quantidade, item.estoque)) }
          : item,
      )

    case 'remover':
      return itens.filter((item) => item.chave !== acao.chave)

    case 'limpar':
      return []

    default:
      throw new Error(`Ação desconhecida: ${acao.tipo}`)
  }
}
