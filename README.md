# Secret Request Controller

A secret request [metacontroller](https://metacontroller.github.io/metacontroller/intro.html) hook that handles requests for secrets from within the kubernetes cluster

## Key Systems

### NestJS Structure

```mermaid
classDiagram
  class AppModule
  class MetaModule
  class MetaController
  class MetaService
  class IngestionAdapterModule
  class IngestionAdapterService
  class Kubernetes
  
  AppModule *-- MetaModule    
  AppModule *-- IngestionAdapterModule
  IngestionAdapterModule *-- IngestionAdapterService
  MetaModule *-- MetaController
  MetaModule *-- MetaService
  MetaController ..> MetaService
  MetaService ..> IngestionAdapterService
  Kubernetes ..> MetaController: External
```

### Environment Variables

| Environment Variable   | Description                             |   Type   | Default Value    | Required |
|------------------------|-----------------------------------------|:--------:|------------------|:--------:|
| PORT                   | The port the service will listen on     | `number` | `3000`           |          |

## Installation

To install the [metacontroller](https://metacontroller.github.io/metacontroller/intro.html) on your own environment you first need to install metacontroller using helm

example values file:

```yaml
replicas: 2
commandArgs:
  - --zap-log-level=4
  - --discovery-interval=20s
  - --leader-election=true
  - --workers=10
```

```bash
helm install <name> oci://ghcr.io/metacontroller/metacontroller-helm --version=4.11.12 --values ./values.yaml
```

then install the controller manually

```bash
curl -s https://raw.githubusercontent.com/flowcore-io/service-core-secret-request-controller/main/crd/metacontroller-controller.yaml | kubectl apply -n flowcore -f -
```

or using helm

```bash
helm add repo flowcore https://flowcore-io.github.io/helm-charts
helm install secret-request-controller flowcore/secret-request-controller
```

> Note: see the [helm chart](https://github.com/flowcore-io/flowcore-helm-charts/blob/main/charts/flowcore-secret-request-controller/README.md) for more information

This will install the controller and the crds required to run the controller.

## Usage

To use the controller you need to create a secret request object, they look like this and are cluster scoped:

```yaml
apiVersion: flowcore.io/v1
kind: SecretRequest
metadata:
  name: my-secret-request
spec:
  sourceSecret:
    name: source-secret-name
    namespace: source-secret-namespace
  destinationSecret:
    name: destination-secret-name
    namespace: destination-secret-namespace
```

### Copy only selected keys

By default the controller copies every key of the source secret. Add the optional `keys` list to copy only the named keys:

```yaml
apiVersion: flowcore.io/v1
kind: SecretRequest
metadata:
  name: my-single-key-request
spec:
  sourceSecret:
    name: source-secret-name
    namespace: source-secret-namespace
  destinationSecret:
    name: destination-secret-name
    namespace: destination-secret-namespace
  keys:
    - only-this-key
```

- The destination secret contains only the listed keys. A key keeps its name.
- When `keys` is absent, the behavior does not change: all keys are copied.
- When the source secret lacks a listed key, the controller copies the keys that exist, logs the names of the absent keys, and sets `status.resource` to `NotReady`. It tries again every 10 seconds.
- The destination secret keeps the `type` of the source secret. A typed secret, such as `kubernetes.io/tls`, must keep the keys that its type requires.
- The `keys` field needs the updated CRD. An older CRD removes the field, and the controller then copies every key.

## Development

To start using the project just configure it using:

### Configuration

```bash
yarn install
yarn reconfigure
```

### Testing

local testing requires a local kubernetes cluster to be running, this can be done using kind

```bash
brew install kind
kind create cluster --name local
```

### Run

run with:

```bash
yarn start
```
