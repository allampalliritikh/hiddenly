import { SearchProvider } from "./SearchContext";
import { AuthProvider } from "./AuthContext";

const AppProviders = ({ children }) => {
  return (
    <AuthProvider>
      <SearchProvider>
        {children}
      </SearchProvider>
    </AuthProvider>
  );
};

export default AppProviders;