import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  ActivityLog,
  MoodEntry,
  UserProfile,
  UserStats,
} from "../backend";
import { useActor } from "./useActor";

export function useMoodEntries() {
  const { actor, isFetching } = useActor();
  return useQuery<MoodEntry[]>({
    queryKey: ["moodEntries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMoodEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useActivityLogs() {
  const { actor, isFetching } = useActor();
  return useQuery<ActivityLog[]>({
    queryKey: ["activityLogs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActivityLogs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserStats() {
  const { actor, isFetching } = useActor();
  return useQuery<UserStats | null>({
    queryKey: ["userStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getUserStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLogMood() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      score,
      moodLabel,
      note,
    }: { score: bigint; moodLabel: string; note: string | null }) => {
      if (!actor) throw new Error("Not connected");
      return actor.logMood(score, moodLabel, note);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["moodEntries"] });
      qc.invalidateQueries({ queryKey: ["userStats"] });
    },
  });
}

export function useLogActivity() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      durationSeconds,
    }: { name: string; durationSeconds: bigint }) => {
      if (!actor) throw new Error("Not connected");
      return actor.logActivity(name, durationSeconds);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["activityLogs"] });
      qc.invalidateQueries({ queryKey: ["userStats"] });
    },
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}
