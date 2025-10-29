import { Program, Room } from "./context";

export type Reservation = {
  id: number;
  name: string;
  phone: string;
  email: string;
  order_id: string;
  session_id: string;
  transaction_id: string;
  status: string;
  adults: number;
  children: number;
  infants: number;
  room_id: number;
  number_of_rooms: number;
  number_of_extra_beds: number;
  program_id: number;
  total_price: number;
  start_date: string;
  end_date: string;
  room_configuration: string;
  comment: string;
  program?: Program;
  room?: Room;
  purchase_date: string;
};
