export class AllOptionsObservable {
  private value = [] as string[]
  private observers = [] as ((array: string[]) => void)[]

  subscribe(callback: (array: string[]) => void) {
    this.observers.push(callback)
  }

  unsubscribe(callback: (array: string[]) => void) {
    this.observers = this.observers.filter((subscriber) => subscriber !== callback)
  }

  notify(option: string) {
    if (this.value.includes(option)) return

    this.value.push(option)

    this.observers.forEach((observer) => observer(this.value))
  }

  getValue() {
    return this.value
  }
}
