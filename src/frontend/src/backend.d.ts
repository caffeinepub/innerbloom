import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MoodEntry {
    note?: string;
    score: bigint;
    moodLabel: string;
    timestamp: Time;
}
export interface ActivityLog {
    name: string;
    durationSeconds: bigint;
    timestamp: Time;
}
export type Time = bigint;
export interface UserStats {
    totalActivities: bigint;
    currentStreakDays: bigint;
    totalMoodEntries: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getActivityLogs(): Promise<Array<ActivityLog>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMoodEntries(): Promise<Array<MoodEntry>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserStats(): Promise<UserStats>;
    isCallerAdmin(): Promise<boolean>;
    logActivity(name: string, durationSeconds: bigint): Promise<void>;
    logMood(score: bigint, moodLabel: string, note: string | null): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
