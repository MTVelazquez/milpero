import { createContext, useContext, type ReactNode } from "react";

interface PublicViewContextValue {
  isPublicView: boolean;
  ownerUserId: string | null;
}

const PublicViewContext = createContext<PublicViewContextValue>({
  isPublicView: false,
  ownerUserId: null,
});

export function PublicViewProvider({
  ownerUserId,
  children,
}: {
  ownerUserId: string;
  children: ReactNode;
}) {
  return (
    <PublicViewContext.Provider value={{ isPublicView: true, ownerUserId }}>
      {children}
    </PublicViewContext.Provider>
  );
}

export function usePublicView() {
  return useContext(PublicViewContext);
}
