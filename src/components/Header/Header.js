import React from "react";
import { Menu, Icon } from "semantic-ui-react";

import "./Header.css";
import { Link } from "react-router-dom";
import { useStateValue } from "../../StateProvider/StateProvider";

function Header() {
  const [{ basket, user }] = useStateValue();

  const logout = () => {
    if (user) {
      // Limpiar localStorage
      localStorage.removeItem("token");
      localStorage.removeItem("authUser");
      
      // Limpiar state
      window.location.href = "/login";
    }
  };

  const isAdmin = user?.rol === "admin";

  return (
    <div className="header">
      <Menu stackable>
        <Menu.Menu position="left">
          <Menu.Item>
            <Link to="/" className="header__leftItem">
              <img
                className="header__logo"
                src="https://img.icons8.com/ios/100/000000/online-shop-favorite.png"
                alt="licorería logo"
              />
              <p className="header__companyName">🍾 Licorería Premium</p>
            </Link>
          </Menu.Item>
        </Menu.Menu>
        <Menu.Menu position="right">
          {/* Panel Admin - Solo para admins */}
          {isAdmin && (
            <Link to="/admin">
              <Menu.Item title="Panel de administración">
                <Icon name="shield alternate" /> Panel Admin
              </Menu.Item>
            </Link>
          )}

          {/* Agregar Producto - Solo para admins */}
          {isAdmin && (
            <Link to="/uploadImage">
              <Menu.Item title="Solo admin puede agregar productos">
                <Icon name="upload" /> Agregar Producto
              </Menu.Item>
            </Link>
          )}
          
          {/* Mis Pedidos - Solo si está logueado */}
          {user && (
            <Link to="/orders">
              <Menu.Item>
                <Icon name="box" /> Mis Pedidos
              </Menu.Item>
            </Link>
          )}
          
          <Link to="/checkout">
            <Menu.Item>
              <Icon name="shop" /> Carrito ({basket?.length || 0})
            </Menu.Item>
          </Link>
          
          <Link to="/login">
            <Menu.Item>
              {user ? (
                <div onClick={logout}>
                  <Icon name="sign-out" />
                  Logout ({user.email})
                </div>
              ) : (
                <>
                  <Icon name="sign-in" />
                  Iniciar Sesión
                </>
              )}
            </Menu.Item>
          </Link>
        </Menu.Menu>
      </Menu>
    </div>
  );
}

export default Header;
