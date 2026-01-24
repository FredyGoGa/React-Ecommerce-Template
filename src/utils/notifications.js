import { toast } from "react-toastify";

/**
 * Configuración por defecto para todos los toasts
 */
const defaultOptions = {
  position: "top-right",
  autoClose: 3000,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
};

/**
 * Notificación de éxito
 * @param {string} message - Mensaje a mostrar
 */
export const notifySuccess = (message) => {
  toast.success(message, {
    ...defaultOptions,
    className: "toast-success",
  });
};

/**
 * Notificación de error
 * @param {string} message - Mensaje a mostrar
 */
export const notifyError = (message) => {
  toast.error(message, {
    ...defaultOptions,
    autoClose: 4000,
  });
};

/**
 * Notificación de información
 * @param {string} message - Mensaje a mostrar
 */
export const notifyInfo = (message) => {
  toast.info(message, {
    ...defaultOptions,
    autoClose: 3000,
  });
};

/**
 * Notificación de advertencia
 * @param {string} message - Mensaje a mostrar
 */
export const notifyWarning = (message) => {
  toast.warning(message, {
    ...defaultOptions,
    autoClose: 4000,
  });
};

/**
 * Notificación de carga
 * @param {string} message - Mensaje a mostrar
 * @returns {string} - ID para cerrar después
 */
export const notifyLoading = (message) => {
  return toast.loading(message, {
    ...defaultOptions,
    autoClose: false,
  });
};

/**
 * Cerrar notificación por ID
 * @param {string} toastId - ID del toast
 */
export const dismissToast = (toastId) => {
  toast.dismiss(toastId);
};

export default {
  notifySuccess,
  notifyError,
  notifyInfo,
  notifyWarning,
  notifyLoading,
  dismissToast,
};
