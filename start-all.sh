#!/bin/bash

# Script para levantar Frontend + Backend

echo "🚀 Iniciando Licorería E-commerce..."
echo ""

# Verificar si estamos en la carpeta correcta
if [ ! -f "package.json" ]; then
    echo "❌ Error: Ejecuta este script desde la raíz del proyecto"
    echo "   cd /home/fredy/Documentos/projects/React-Ecommerce-Template"
    exit 1
fi

echo "📂 Estructura detectada:"
echo "   ✓ Frontend: $(test -f 'src/App.js' && echo 'OK' || echo 'NO ENCONTRADO')"
echo "   ✓ Backend: $(test -f 'backend/server.js' && echo 'OK' || echo 'NO ENCONTRADO')"
echo ""

# Terminal 1: Backend
echo "🔧 Terminal 1: Iniciando BACKEND..."
cd backend && npm run dev &
BACKEND_PID=$!

# Esperar 3 segundos para que el backend se inicie
sleep 3

# Terminal 2: Frontend
echo "⚛️  Terminal 2: Iniciando FRONTEND..."
cd .. && npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Ambas aplicaciones iniciando..."
echo ""
echo "🌐 Frontend: http://localhost:3000"
echo "📡 Backend:  http://localhost:5000"
echo "📖 Docs:     http://localhost:5000/api/health"
echo ""
echo "Presiona Ctrl+C para detener"
echo ""

# Esperar a que se cierren ambos procesos
wait $BACKEND_PID $FRONTEND_PID
