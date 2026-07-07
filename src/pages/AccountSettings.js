import React, { useEffect, useState } from "react";
import "./AccountSettings.css";

function AccountSettings() {
  const [user, setUser] = useState({ fullName: "Marry Doe", email: "Marry@Gmail.Com" });

  useEffect(() => {
    const savedUser = localStorage.getItem("popxUser");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser({
        fullName: parsedUser.fullName || "Marry Doe",
        email: parsedUser.email || "Marry@Gmail.Com",
      });
    }
  }, []);

  const getInitials = (name) => {
    const parts = name.trim().split(" ").filter(Boolean);
    if (parts.length === 0) return "MD";
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <div className="account-container">
      <div className="account-header">
        <h1>Account Settings</h1>
      </div>

      <div className="account-body">
        <div className="profile-row">
          <div className="avatar">
            <span>{getInitials(user.fullName)}</span>
            <div className="camera-badge">📷</div>
          </div>
          <div className="profile-info">
            <p className="profile-name">{user.fullName}</p>
            <p className="profile-email">{user.email}</p>
          </div>
        </div>

        <p className="profile-desc">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>

        <div className="dashed-box"></div>
      </div>
    </div>
  );
}

export default AccountSettings;