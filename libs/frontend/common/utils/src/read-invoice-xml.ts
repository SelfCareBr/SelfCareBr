export function extractDetailsFromTheInvoice(xmlString: string) {
  const vTotal = xmlString.match(/<total>(.*?)<\/total>/)

  const vNFMatch = vTotal && vTotal[1].match(/<vNF>(.*?)<\/vNF>/)
  const vDescMatch = vTotal && vTotal[1].match(/<vDesc>(.*?)<\/vDesc>/)
  const invoiceCodeMatch =
    xmlString.match(/<nNF>(.*?)<\/nNF>/) ?? xmlString.match(/<nCTe>(.*?)<\/nCTe>/)
  const invoiceTypeMatch = xmlString.match(/<nfeProc/) ? 'NF' : 'CTE'
  const supplierCnpjOrCpfMatch =
    xmlString.match(/<emit><CNPJ>(.*?)<\/CNPJ>/) ?? xmlString.match(/<emit><CPF>(.*?)<\/CPF>/)
  const issueAtMatch = xmlString.match(/<dhEmi>(.*?)<\/dhEmi>/)
  const subsidiaryCnpjMatch = xmlString.match(/<dest><CNPJ>(.*?)<\/CNPJ>/)

  const invoice =
    vNFMatch &&
    vDescMatch &&
    invoiceCodeMatch &&
    supplierCnpjOrCpfMatch &&
    issueAtMatch &&
    subsidiaryCnpjMatch
      ? {
          totalAmount: parseFloat(vNFMatch[1]) * 100,
          discountAmount: parseFloat(vDescMatch[1]) * 100,
          invoiceCode: invoiceCodeMatch[1],
          invoiceType: invoiceTypeMatch,
          supplierCnpjOrCpf: supplierCnpjOrCpfMatch[1].replace(/\D/g, ''),
          issueAt: new Date(issueAtMatch[1]),
          subsidiaryCnpj: subsidiaryCnpjMatch[1].replace(/\D/g, ''),
        }
      : null

  return invoice
}
