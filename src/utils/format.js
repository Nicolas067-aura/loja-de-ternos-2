const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatarPreco = (valor) => moeda.format(valor)

export const precoFinal = (produto) => produto.precoPromocional ?? produto.preco

export const percentualDesconto = (produto) =>
  produto.precoPromocional
    ? Math.round((1 - produto.precoPromocional / produto.preco) * 100)
    : 0
