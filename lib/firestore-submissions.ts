import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export type DemoBookingInput = {
  studentName: string;
  parentName: string;
  email: string;
  phoneNumber: string;
  class: string;
  board: string;
  preferredTime: string;
  message: string;
};

export type ContactMessageInput = {
  name: string;
  email: string;
  phoneNumber: string;
  message: string;
};

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export async function submitDemoBooking(data: DemoBookingInput) {
  const email = normalizeEmail(data.email);

  await addDoc(collection(db, "demoBookings"), {
    ...data,
    email,
    createdAt: serverTimestamp(),
  });
}

export async function submitContactMessage(data: ContactMessageInput) {
  const email = normalizeEmail(data.email);

  await addDoc(collection(db, "contactMessages"), {
    ...data,
    email,
    createdAt: serverTimestamp(),
  });
}
