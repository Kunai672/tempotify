"use client";
import React, { ReactNode, createContext, useContext, useState } from "react";
import UserProfile from "../../ts/types/UserProfile";

interface UserContextValue {
  userProfile: UserProfile | null;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
}

const UserContext = createContext<UserContextValue | null>(null);

const useUserContext = () => {
  return useContext(UserContext);
};

export { useUserContext };

export default function UserContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  return (
    <UserContext.Provider value={{ userProfile, setUserProfile }}>
      {children}
    </UserContext.Provider>
  );
}
