import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { SearchProvider } from "./SearchContext";
import { AuthProvider } from "./AuthContext";

// A single shared QueryClient for the whole app. Sensible
// defaults: don't refetch just from window focus (avoids
// surprise reloads while a user is filling out a form in
// another tab), keep data fresh for a short window so
// rapid navigation (e.g. back/forward) doesn't re-fetch
// unnecessarily, and don't retry forever on failure.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const AppProviders = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <SearchProvider>
          {children}
        </SearchProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default AppProviders;