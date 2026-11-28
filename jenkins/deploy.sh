# deploy.sh
# jcolours
# runs kubectl apply on the files in k8s to the image/container

set -euo pipefail

PROJECT=~/Tools/containers/cod-zombies-website
K8S=$PROJECT/k8s
IMAGE=zombies-site:latest

# build kind cluster
if ! kind get clusters | grep -qx kind; then
    kind create cluster --config "$K8S/kind-config.yaml"
fi

# build image and load it into cluster
docker build -t "$IMAGE" "$PROJECT"
kind load docker-image "$IMAGE"

# apply yaml configs to cluster
kubectl apply -f "$K8S/zombies-site.yaml"
kubectl apply -f "$K8S/zombies-site-service.yaml"

# restart pods for new loaded image
kubectl rollout restart deployment/zombies-site
kubectl rollout status deployment/zombies-site
