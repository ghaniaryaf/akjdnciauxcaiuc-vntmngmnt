// components/UserProfileSummary.tsx
import { UserProfile } from "@/types/user"

export default function UserProfileSummary({ profile }: { profile: UserProfile }) {
  return (
    <div className="border rounded-md p-4 shadow-sm">
      <p><strong>Name:</strong> {profile.fullName}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Referral Code:</strong> {profile.referralCode}</p>
      {profile.pointsBalance !== undefined && (
        <p><strong>Points:</strong> {profile.pointsBalance.toLocaleString()} pts</p>
      )}
    </div>
  );
}