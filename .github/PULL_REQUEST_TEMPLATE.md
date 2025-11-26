## Descrição

<!-- Descrever as mudanças de forma detalhada -->

- [ ] adicionei uma descrição das minhas mudanças
- [ ] deixei uma mensagem explicando o "porquê", não só o "o quê"
- [ ] deixei claro se a mudança é crítica ou não
- [ ] adicionei links das documentações usadas
- [ ] adicionei as labels na minha PR

## Lista de Verificação

<!-- Lista de requisitos para este PR -->

- [ ] meu código segue as diretrizes de estilo do projeto
- [ ] meu código compila sem erros ou avisos
- [ ] meu código possui testes que cobrem todas as novas funcionalidades
- [ ] meu código passa na análise estática
- [ ] meu código funciona nos testes manuais que realizei
- [ ] meu código foi revisado por pelo menos um colega

## Como Testar

<!-- Instruções para testar esta mudança -->

- executar `yarn nx test backend-modules`
- executar `yarn nx test:integration api-core`
- executar `yarn nx test:integration backend-modules`
- executar `yarn lint`
- executar `yarn tsc`
- executar `yarn build --exclude='tag:e2e'`
- executar `yarn nx prisma:reset backend-shared-database`

## Capturas de Tela

<!-- Se aplicável, adicione imagens que demonstrem que a mudança funciona -->
<!-- antes e depois -->

<table>
  <thead>
    <tr>
      <th>Antes</th>
      <th>Depois</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <img src="https://images.unsplash.com/photo-1521747116042-5a810fda9664?w=400" alt="Antes" width="400">
      </td>
      <td>
        <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400" alt="Depois" width="400">
      </td>
    </tr>
  </tbody>
</table>

## Informações Adicionais

<!-- Se necessário, adicione informações adicionais sobre a mudança -->
