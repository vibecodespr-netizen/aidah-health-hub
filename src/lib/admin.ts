import { supabase } from "./supabase";

export type Profile = {
  id: string;
  email: string | null;
  role: "member" | "editor" | "reviewer" | "admin";
};

export async function getSession() {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session ?? null;
}

export async function getMyProfile(): Promise<Profile | null> {
  if (!supabase) return null;
  const session = await getSession();
  if (!session?.user) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("id,email,role")
    .eq("id", session.user.id)
    .maybeSingle();
  if (error || !data)
    return { id: session.user.id, email: session.user.email ?? null, role: "member" };
  return data as Profile;
}

export async function signIn(email: string, password: string) {
  if (!supabase) return { error: "Supabase is not configured." };
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  return { error: error?.message ?? null };
}

export async function signOut() {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export function canManage(profile: Profile | null) {
  return !!profile && ["admin", "editor", "reviewer"].includes(profile.role);
}
