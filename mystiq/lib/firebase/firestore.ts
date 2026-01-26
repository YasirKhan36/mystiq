import {
  addDoc,
  collection,
  getFirestore,
  serverTimestamp,
} from "firebase/firestore";
import { firebaseApp, isFirebaseConfigured } from "../firebase";

export type SubscriberPayload = {
  email: string;
  phone?: string;
  language: "en" | "ar";
  pageUrl?: string;
};

export type ContactSubmissionPayload = {
  category: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  language: "en" | "ar";
  pageUrl?: string;
};

function getDb() {
  if (!firebaseApp || !isFirebaseConfigured) {
    throw new Error("Firebase is not configured.");
  }
  return getFirestore(firebaseApp);
}

export async function addSubscriber(payload: SubscriberPayload) {
  const db = getDb();
  return addDoc(collection(db, "subscribers"), {
    ...payload,
    createdAt: serverTimestamp(),
  });
}

export async function addContactSubmission(payload: ContactSubmissionPayload) {
  const db = getDb();
  return addDoc(collection(db, "contact_submissions"), {
    ...payload,
    createdAt: serverTimestamp(),
  });
}
