export type Step1Props = {
  title: string
}

export type StepOneDatePickerProps = {
  title: string,
  type: "start" | "end"
}

export type AddOrSubstractInputProps = {
  handleAdd: (...args: any) => void,
  handleRemove: (...args: any) => void,
  counter: number,
  max: number
} 