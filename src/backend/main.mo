import Time "mo:core/Time";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Runtime "mo:core/Runtime";

actor {
  type MoodEntry = {
    timestamp : Time.Time;
    score : Nat;
    moodLabel : Text;
    note : ?Text;
  };

  module MoodEntry {
    public func compare(m1 : MoodEntry, m2 : MoodEntry) : Order.Order {
      Int.compare(m1.timestamp, m2.timestamp);
    };
  };

  type ActivityLog = {
    timestamp : Time.Time;
    name : Text;
    durationSeconds : Nat;
  };

  module ActivityLog {
    public func compare(a1 : ActivityLog, a2 : ActivityLog) : Order.Order {
      Int.compare(a1.timestamp, a2.timestamp);
    };
  };

  type UserStats = {
    totalMoodEntries : Nat;
    totalActivities : Nat;
    currentStreakDays : Nat;
  };

  public type UserProfile = {
    name : Text;
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let moodEntries = Map.empty<Principal, [MoodEntry]>();
  let activityLogs = Map.empty<Principal, [ActivityLog]>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func logMood(score : Nat, moodLabel : Text, note : ?Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log mood");
    };
    if (score < 1 or score > 5) { Runtime.trap("Score must be between 1 and 5") };

    let entry : MoodEntry = {
      timestamp = Time.now();
      score;
      moodLabel;
      note;
    };

    let existingEntries = switch (moodEntries.get(caller)) {
      case (null) { [] };
      case (?entries) { entries };
    };

    let updatedEntries = [entry].concat(existingEntries);
    moodEntries.add(caller, updatedEntries);
  };

  public shared ({ caller }) func logActivity(name : Text, durationSeconds : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log activities");
    };
    let log : ActivityLog = {
      timestamp = Time.now();
      name;
      durationSeconds;
    };

    let existingLogs = switch (activityLogs.get(caller)) {
      case (null) { [] };
      case (?logs) { logs };
    };

    let updatedLogs = [log].concat(existingLogs);
    activityLogs.add(caller, updatedLogs);
  };

  public query ({ caller }) func getMoodEntries() : async [MoodEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get mood entries");
    };
    switch (moodEntries.get(caller)) {
      case (null) { [] };
      case (?entries) { entries.sort() };
    };
  };

  public query ({ caller }) func getActivityLogs() : async [ActivityLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get activity logs");
    };
    switch (activityLogs.get(caller)) {
      case (null) { [] };
      case (?logs) { logs.sort() };
    };
  };

  public query ({ caller }) func getUserStats() : async UserStats {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get user stats");
    };

    let totalMoodEntries = switch (moodEntries.get(caller)) {
      case (null) { 0 };
      case (?entries) { entries.size() };
    };

    let totalActivities = switch (activityLogs.get(caller)) {
      case (null) { 0 };
      case (?logs) { logs.size() };
    };

    let currentStreakDays = calculateCurrentStreakDays(caller);

    {
      totalMoodEntries;
      totalActivities;
      currentStreakDays;
    };
  };

  func calculateCurrentStreakDays(user : Principal) : Nat {
    let entries = switch (moodEntries.get(user)) {
      case (null) { return 0 };
      case (?entries) { entries };
    };

    let sortedEntries = entries.sort();

    let now = Time.now() / (24 * 3600 * 1000000000); // days
    var streak = 0;
    var currentDay = now;

    for (entry in sortedEntries.values()) {
      let entryDay = entry.timestamp / (24 * 3600 * 1000000000);
      if (entryDay == currentDay) {
        continue;
      } else if (entryDay == currentDay - 1) {
        streak += 1;
        currentDay -= 1;
      } else {
        break;
      };
    };

    if (streak > 0) { streak } else { 0 };
  };
};
