// ⚠️  Firebase deshabilitado temporalmente - Implementar más adelante
// Para habilitar: llenar .env con credenciales reales y descomentar código

console.log("ℹ️  Firebase deshabilitado - Modo desarrollo");

// Mock de Firebase para desarrollo
const mockFirebase = {
  firestore: () => ({
    collection: (name) => ({
      get: async () => ({ docs: [] }),
      add: async (data) => ({ id: Math.random().toString() }),
      doc: (id) => ({
        get: async () => ({ exists: false }),
        update: async (data) => ({}),
        delete: async () => ({})
      }),
      onSnapshot: (callback) => callback({ docs: [] }),
      where: () => ({ get: async () => ({ docs: [] }) })
    }),
    doc: (path) => ({
      get: async () => ({ exists: false, data: () => ({}) }),
      set: async (data) => ({}),
      update: async (data) => ({}),
      delete: async () => ({})
    })
  }),
  auth: () => ({
    onAuthStateChanged: (callback) => callback(null),
    signInWithEmailAndPassword: async () => ({}),
    createUserWithEmailAndPassword: async () => ({}),
    signOut: async () => ({}),
    currentUser: null
  }),
  storage: () => ({
    ref: (path) => ({
      put: async (file) => ({}),
      getDownloadURL: async () => ""
    })
  })
};

// Crear objetos dummy
const db = mockFirebase.firestore();
const auth = mockFirebase.auth();
const storage = mockFirebase.storage();

export { db, auth, storage };
