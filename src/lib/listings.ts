import { File } from "expo-file-system";
import { Listing, NewListing } from "../types";
import { supabase } from "./supabase";

export const getListings = async (): Promise<Listing[]> => {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
};

export const markAsSold = async (id: number): Promise<void> => {
  const { error } = await supabase
    .from("listings")
    .update({ sold: true })
    .eq("id", id);
  if (error) throw new Error(error.message);
};

export const deleteListing = async (listing: Listing): Promise<void> => {
  if (listing.photo_url !== null) {
    const path = listing.photo_url.split("/").pop() ?? "";
    const { error: storageError } = await supabase.storage
      .from("listing-photos")
      .remove([path]);
    if (storageError) throw new Error(storageError.message);
  }

  const { error } = await supabase
    .from("listings")
    .delete()
    .eq("id", listing.id);
  if (error) throw new Error(error.message);
};

export const createListing = async (listing: NewListing): Promise<void> => {
  const { error } = await supabase.from("listings").insert(listing);
  if (error) throw new Error(error.message);
};

export const uploadPhoto = async (uri: string): Promise<string> => {
  const arrayBuffer = await new File(uri).arrayBuffer();
  const path = `${Date.now()}.jpg`;

  const { error } = await supabase.storage
    .from("listing-photos")
    .upload(path, arrayBuffer, { contentType: "image/jpeg" });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("listing-photos").getPublicUrl(path);
  return data.publicUrl;
};
