import { useStateValue } from "../StateProvider/StateProvider";

/**
 * Hook para acceder a la información del usuario autenticado
 * Retorna: { user, isAuthenticated, isAdmin, logout }
 */
export const useAuth = () => {
  const [{ user }, dispatch] = useStateValue();

  const isAuthenticated = !!user;
  const isAdmin = user?.rol === "admin";

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("authUser");
    dispatch({ type: "SET_USER", user: null });
    window.location.href = "/login";
  };

  return {
    user,
    isAuthenticated,
    isAdmin,
    logout,
  };
};

export default useAuth;
