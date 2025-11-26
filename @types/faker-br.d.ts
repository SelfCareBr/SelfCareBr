// faker-br.d.ts
declare module 'faker-br' {
  const fakerBr: {
    br: {
      cpf: () => string
      cnpj: () => string
    }
  }
  export default fakerBr
}
