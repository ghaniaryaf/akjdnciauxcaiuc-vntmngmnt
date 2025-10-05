// components/UserDashboardClient.tsx
"use client";

import { useEffect, useState } from "react";
import { getProfile } from "@/api/user";

export default function UserDashboardClient() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (err) {
        console.error("❌ Failed to fetch profile:", err);
      }
    }

    fetchData();
  }, []);

  if (!profile) return <p>Loading...</p>;

  return <div>Welcome</div>;
}