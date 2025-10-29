import { SelectChangeEvent } from "@mui/material";
import { Room } from "./context";

export type HeaderProps = {
  className?: string;
  opacity: number;
};

export type YellowButtonProps = {
  text?: string;
  handleSubmit: () => void;
  disabled?: boolean;
  width?: string;
  className?: string;
};

export type StepperProps = {
  activeStep: number;
};

export type PriceRowProps = {
  rooms: Array<Room>;
  single_price: number;
  double_price: number;
  additional_price: number;
  room_id: number;
  program_id: number;
  start_date: string;
  end_date: string;
  deletePrice: (
    room_id: number,
    program_id: number,
    start_date: string,
    end_date: string
  ) => void;
  reloadProgramRooms: () => void;
};

export type ProgramDayRowProps = {
  program_id: number;
  day_id: number;
  name: string;
  is_allowed_checkin: boolean;
  is_allowed_checkout: boolean;
};

export type RoomDropdownProps = {
  rooms: Array<Room>;
  handleSelection: (e: SelectChangeEvent<string>) => void;
};

export type CouponRowProps = {
  id: number;
  start_date: string;
  end_date: string;
  code: string;
  discount: number;
  program_name: string;
  getCoupons: () => void;
};

export type SpecialDayRowProps = {
  id: number;
  start_date: string;
  end_date: string;
  description: string;
  handleGetSpecialDays: () => void;
};

export type ProgramAvailabilityRowProps = {
  program_id: number;
  program_name: string;
  start: string;
  end: string;
  id: number;
  handleGetProgramAvailability: () => void;
};

export type ConfirmModalProps = {
  onConfirmClick: (args: unknown) => void;
  onClose: () => void;
  open: boolean;
};
