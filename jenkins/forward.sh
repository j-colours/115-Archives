# forward.sh
# jcolours
# forwards port from service to be seen as it is a website

set -euo pipefail

PROTOCOL=80
PORT=8008

echo "Forwarding port $PORT on protocol $PROTOCOL (http) at http://localhost:8008 OR http://127.0.0.1:8008"

kubectl port-forward services/zombies-site "$PORT:$PROTOCOL"
