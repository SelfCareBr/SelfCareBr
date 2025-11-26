export interface TypeWithId {
  id: string
  [key: string]: any
}

export type Input<E> = {
  newData: E[]
  databaseData: E[]
}

export type UseCase<E> = {
  toCreate: E[]
  toUpdate: E[]
  toDelete: E[]
}

export function checkDatabaseSync<E extends TypeWithId>(input: Input<E>): UseCase<E> {
  if (!input.databaseData) {
    return {
      toCreate: input.newData,
      toUpdate: [],
      toDelete: [],
    }
  }

  const toCreate = input.newData.filter(
    (item) => !input.databaseData.find((databaseItem) => item.id === databaseItem.id)
  )

  const toUpdate = input.newData.filter((item) =>
    input.databaseData.find(
      (databaseItem) =>
        item.id === databaseItem.id &&
        JSON.stringify(
          item,
          Object.keys(item).sort((a, b) => a.localeCompare(b))
        ) !==
          JSON.stringify(
            databaseItem,
            Object.keys(databaseItem).sort((a, b) => a.localeCompare(b))
          )
    )
  )

  const toDelete = input.databaseData.filter(
    (databaseItem) => !input.newData.find((item) => databaseItem.id === item.id)
  )

  return { toCreate, toUpdate, toDelete }
}
