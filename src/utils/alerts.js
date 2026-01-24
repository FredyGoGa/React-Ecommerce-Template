import Swal from "sweetalert2";

/**
 * Alert de confirmación (Sí/No)
 * @param {string} title - Título del alert
 * @param {string} message - Mensaje
 * @param {string} confirmText - Texto del botón de confirmación
 * @returns {Promise<boolean>}
 */
export const confirmAlert = (title, message, confirmText = "Confirmar") => {
  return Swal.fire({
    title: title,
    html: message,
    icon: "question",
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#21ba45",
    cancelButtonColor: "#db2828",
    backdrop: true,
    allowOutsideClick: false,
  }).then((result) => result.isConfirmed);
};

/**
 * Alert de éxito
 * @param {string} title - Título
 * @param {string} message - Mensaje
 * @param {function} callback - Función a ejecutar después
 */
export const successAlert = (title, message, callback) => {
  return Swal.fire({
    title: title,
    html: message,
    icon: "success",
    confirmButtonText: "OK",
    confirmButtonColor: "#21ba45",
    backdrop: true,
    allowOutsideClick: false,
  }).then(() => {
    if (callback) callback();
  });
};

/**
 * Alert de error
 * @param {string} title - Título
 * @param {string} message - Mensaje
 */
export const errorAlert = (title, message) => {
  return Swal.fire({
    title: title,
    html: message,
    icon: "error",
    confirmButtonText: "OK",
    confirmButtonColor: "#db2828",
    backdrop: true,
    allowOutsideClick: false,
  });
};

/**
 * Alert de información
 * @param {string} title - Título
 * @param {string} message - Mensaje
 */
export const infoAlert = (title, message) => {
  return Swal.fire({
    title: title,
    html: message,
    icon: "info",
    confirmButtonText: "OK",
    confirmButtonColor: "#2185d0",
    backdrop: true,
    allowOutsideClick: false,
  });
};

/**
 * Alert de advertencia
 * @param {string} title - Título
 * @param {string} message - Mensaje
 */
export const warningAlert = (title, message) => {
  return Swal.fire({
    title: title,
    html: message,
    icon: "warning",
    confirmButtonText: "OK",
    confirmButtonColor: "#f2711c",
    backdrop: true,
    allowOutsideClick: false,
  });
};

/**
 * Alert para confirmar eliminación
 * @param {string} itemName - Nombre del elemento a eliminar
 * @returns {Promise<boolean>}
 */
export const deleteConfirmAlert = (itemName) => {
  return Swal.fire({
    title: "¿Eliminar?",
    html: `¿Estás seguro que quieres eliminar: <strong>${itemName}</strong>?<br/><small>Esta acción no se puede deshacer.</small>`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#db2828",
    cancelButtonColor: "#2185d0",
    backdrop: true,
    allowOutsideClick: false,
  }).then((result) => result.isConfirmed);
};

export default {
  confirmAlert,
  successAlert,
  errorAlert,
  infoAlert,
  warningAlert,
  deleteConfirmAlert,
};
