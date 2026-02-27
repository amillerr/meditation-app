import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  ReactNode
} from "react";

type SubscriptionContextValue = {
  isSubscribed: boolean;
  subscribe: () => void;
};

const SubscriptionContext = createContext<SubscriptionContextValue | undefined>(
  undefined
);

type SubscriptionProviderProps = {
  children: ReactNode;
};

export function SubscriptionProvider({ children }: SubscriptionProviderProps) {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const subscribe = useCallback(() => {
    setIsSubscribed(true);
  }, []);

  const value = useMemo(
    () => ({
      isSubscribed,
      subscribe
    }),
    [isSubscribed, subscribe]
  );

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription(): SubscriptionContextValue {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error(
      "useSubscription must be used within a SubscriptionProvider"
    );
  }
  return context;
}

