import { Appointment, NewAppointment } from "../types";
import { supabase } from "./supabase";

export const getAppointments = async (): Promise<Appointment[]> => {
  const { data, error } = await supabase
    .from("appointments")
    .select("*, listing:listings(*)")
    .gte("pickup_at", new Date().toISOString())
    .order("pickup_at");
  if (error) throw new Error(error.message);
  return data;
};

export const createAppointment = async (
  appointment: NewAppointment,
): Promise<void> => {
  const { error: deleteError } = await supabase
    .from("appointments")
    .delete()
    .eq("listing_id", appointment.listing_id)
    .lt("pickup_at", new Date().toISOString());
  if (deleteError) throw new Error(deleteError.message);

  const { error } = await supabase.from("appointments").insert(appointment);
  if (error) {
    if (error.code === "23505") {
      throw new Error("Je hebt al een afspraak voor dit zoekertje.");
    }
    throw new Error(error.message);
  }
};

export const cancelAppointment = async (id: number): Promise<void> => {
  const { error } = await supabase.from("appointments").delete().eq("id", id);
  if (error) throw new Error(error.message);
};
