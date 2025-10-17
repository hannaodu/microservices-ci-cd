microservices-ci-cd/
├── infrastructure/
│   ├── pipeline/
│   │   ├── buildspec.yml
│   │   ├── appspec.yml
│   │   └── pipeline-cfn.yaml
│   ├── ecs/
│   │   ├── task-definition.json
│   │   └── service-cfn.yaml
│   ├── lambda/
│   │   ├── cost-optimizer/
│   │   │   ├── index.js
│   │   │   └── package.json
│   │   └── deployment-validator/
│   │       ├── index.js
│   │       └── package.json
│   └── monitoring/
│       ├── budget-alarms.yaml
│       └── dashboard-cfn.yaml
├── microservices/
│   ├── service-a/
│   │   ├── src/
│   │   ├── package.json
│   │   ├── Dockerfile
│   │   └── tests/
│   ├── service-b/
│   │   ├── src/
│   │   ├── package.json
│   │   ├── Dockerfile
│   │   └── tests/
│   └── shared/
│       ├── lib/
│       └── config/
├── scripts/
│   ├── cost-optimization.sh
│   ├── cleanup-old-images.sh
│   └── scale-services.sh
└── docs/
    ├── architecture.md
    └── cost-optimization-guide.md