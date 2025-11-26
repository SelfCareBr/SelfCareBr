import { ClsContextProvider, ContextProviderInterface } from '.'

export function makeContextProvider(): ContextProviderInterface {
  const CONTEXT_NAME = 'transaction'
  return new ClsContextProvider(CONTEXT_NAME)
}
