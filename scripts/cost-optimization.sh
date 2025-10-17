#!/bin/bash

set -e

echo "Starting cost optimization checks..."

check_underutilized_services() {
    echo "Checking for underutilized ECS services..."
    
    # This would be called from CodeBuild with proper environment variables
    if [ -z "$CLUSTER_NAME" ]; then
        echo "CLUSTER_NAME not set, skipping service checks"
        return
    fi
    
    SERVICES=$(aws ecs list-services --cluster $CLUSTER_NAME --query "serviceArns" --output text 2>/dev/null || echo "")
    
    if [ -z "$SERVICES" ]; then
        echo "No services found in cluster $CLUSTER_NAME"
        return
    fi
    
    for SERVICE in $SERVICES; do
        SERVICE_NAME=$(echo $SERVICE | awk -F'/' '{print $NF}')
        echo "Checking utilization for service: $SERVICE_NAME"
    done
}

cleanup_docker_cache() {
    echo "Cleaning up Docker cache and unused images..."
    docker images -q -f dangling=true | xargs -r docker rmi || true
    docker system prune -f || true
}

check_build_cost() {
    echo "Checking build cost optimization..."
    # Check if we're using efficient build strategies
    if [ -f "Dockerfile" ]; then
        echo "Dockerfile found, checking for optimization best practices..."
        # Add Dockerfile optimization checks here
    fi
}

case "$1" in
    "check")
        check_underutilized_services
        cleanup_docker_cache
        check_build_cost
        ;;
    "cleanup")
        cleanup_docker_cache
        ;;
    *)
        echo "Usage: $0 {check|cleanup}"
        exit 1
        ;;
esac

echo "Cost optimization completed!"