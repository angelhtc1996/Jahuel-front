import { Program, RoomValues } from './context';

export type Step2Props = {
}

export type SuggestionCardProps = {
  program: Program,
  title: string,
  handleSubmit?: (program: Program, startDate: string, endDate: string) => void,
  startDate?: string,
  endDate?: string,
}

export type ProgramCardProps = {
  program: Program,
  title: string,
  handleSubmit?: (program: Program) => void,
}

export type RoomTypeProps = {
  disabled?: boolean,
  room?: string,
  index: number,
  handleRoomConfiguration: (index: number, value: string) => void
}