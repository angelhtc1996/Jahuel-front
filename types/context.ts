import { Dayjs } from "dayjs";
import React from "react";
import { BookingContextActionEnum } from "../src/enum";
import { RoomAvailability } from "./availabilities";

export type Coupon = {
  id: number;
  code: string;
  start_date: string;
  end_date: string;
  discount: number;
  program_id: number;
};

export type CouponInput = {
  code?: string;
  start_date?: string;
  end_date?: string;
  discount?: number;
  program_id?: number;
};

export type SpecialDay = {
  id: number;
  start_date: string;
  end_date: string;
  description: string;
};

export type SpecialDayInput = {
  start_date?: string;
  end_date?: string;
  description?: string;
};

export type ProgramAvailability = {
  program_id: number;
  start: string;
  end: string;
  id: number;
};

export type ProgramAvailabilityInput = {
  program_id?: number;
  start?: string;
  end?: string;
};

export type Room = {
  id: string;
  type: string;
  name: string;
  description: string;
  min_occupants: number;
  max_occupants: number;
  is_active: boolean;
  can_add_rooms: boolean;
  image: string;
  room_availabilities?: RoomAvailability[];
};

export type RoomValues = {
  id: number;
  guests: number;
  name: string;
  image: string;
  pluralName: string;
  hasExtraBed: boolean;
  price: number;
  additionalBedPrice: number;
  canSelectConfiguration: boolean;
};

export type RoomSelection = {
  [id: number]: Array<RoomValues>;
};

export type Program = {
  id: string;
  name: string;
  image: string;
  description: string;
  details: string;
  not_allowed?: string;
  duration: number;
  is_active: boolean;
  hasAvailability: boolean;
  suggested: boolean;
  rooms: Array<Room>;
  is_special_day?: boolean;
  general_terms?: string;
  cancellation_policies?: string;
  start_date?: string;
  end_date?: string;
  program_days?: Array<ProgramDay>;
};

export type ProgramDay = {
  program_id: number;
  day_id: number;
  is_checkin_allowed: boolean;
  is_checkout_allowed: boolean;
};

export type ProgramInput = {
  name?: string;
  image?: string;
  description?: string;
  details?: string;
  not_allowed?: string;
  duration?: number;
  is_active?: boolean;
  hasAvailability?: boolean;
  suggested?: boolean;
  rooms?: Array<string>;
  program_days?: Array<string>;
  is_special_day?: boolean;
  general_terms?: string;
  cancellation_policies?: string;
};

export type ContextProps = {
  children: React.ReactNode;
};

export type PersonalData = {
  name: string;
  email: string;
  phone: string;
  comment?: string;
};

export type BookingContextState = {
  guests: {
    adults: number;
    children: number;
    infants: number;
  };
  startDate: Dayjs | undefined;
  endDate: Dayjs | undefined;
  selectedProgram?: Program;
  selectedRooms?: Array<RoomValues>;
  programs: Array<Program>;
  rooms: RoomSelection;
  room_configuration: string;
  userData: PersonalData;
  coupon?: Coupon;
};

export type BookingContextAction = {
  type: BookingContextActionEnum;
  payload?: {
    date?: Dayjs;
    selectedProgram?: Program;
    selectedRooms?: Array<RoomValues>;
    programs?: Array<Program>;
    rooms?: RoomSelection;
    room_configuration?: string;
    userData?: PersonalData;
    coupon?: Coupon;
  };
};

export type ProgramContextState = {
  programs: Array<Program>;
};

export type RoomsContextState = {
  rooms: Array<Room>;
};

export type UserContextProps = {
  children: React.ReactNode;
};

export type ProgramRoom = {
  program_id: number;
  room_id: number;
  start_date: String;
  end_date: String;
  additional_price: number;
  single_price: number;
  double_price: number;
};

export type PriceInput = {
  program_id?: number;
  room_id?: number;
  single_price?: number;
  double_price?: number;
  additional_price?: number;
  start_date?: string;
  end_date?: string;
};
