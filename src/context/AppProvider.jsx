import { CartProvider } from "./CartContext";
import { AuthProvider } from "./AuthContext";

const AppProvider = ({ children }) => {
  return (
    <AuthProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </AuthProvider>
  );
};

export default AppProvider;