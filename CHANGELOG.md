# Changelog

## [1.1.2](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.1.1...v1.1.2) (2026-12-01)


### Bug Fixes

* publish the release image to ECR ([#12](https://github.com/flowcore-io/service-core-secret-request-controller/issues/12)) ([06c5850](https://github.com/flowcore-io/service-core-secret-request-controller/commit/06c5850863da0f66f05762b8718fec6f6506a00d))

## [1.1.1](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.1.0...v1.1.1) (2026-12-01)


### Bug Fixes

* stop the resync loop for a request that stays NotReady ([#10](https://github.com/flowcore-io/service-core-secret-request-controller/issues/10)) ([e6639f2](https://github.com/flowcore-io/service-core-secret-request-controller/commit/e6639f25a6192ec769fd2ea1f14ceb17a9cb9c97))

## [1.1.0](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.0.5...v1.1.0) (2026-12-01)


### Features

* add optional keys filter to SecretRequest ([#8](https://github.com/flowcore-io/service-core-secret-request-controller/issues/8)) ([40e6c67](https://github.com/flowcore-io/service-core-secret-request-controller/commit/40e6c67bf1f9d8ee8e528d07e4b0208c2cde90e7))

## [1.0.5](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.0.4...v1.0.5) (2024-05-15)


### Bug Fixes

* changed the package name ([969e985](https://github.com/flowcore-io/service-core-secret-request-controller/commit/969e9852eccf59096fbfaf42026aed9bc6916fdf))

## [1.0.4](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.0.3...v1.0.4) (2024-05-15)


### Bug Fixes

* added timeout to yarn install commands in docker ([eaa6c80](https://github.com/flowcore-io/service-core-secret-request-controller/commit/eaa6c8005f643c49aba9319f9b6c987bbabae48c))

## [1.0.3](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.0.2...v1.0.3) (2024-05-14)


### Bug Fixes

* changed build to push to docker ([11010ac](https://github.com/flowcore-io/service-core-secret-request-controller/commit/11010ac5db19d7094cda42e0f891ada2962afd8f))
* set the latest image version ([9f48201](https://github.com/flowcore-io/service-core-secret-request-controller/commit/9f48201b17cf5aefcaa090370ab3f806a4a61033))
* updated docker image name ([4ff4b7d](https://github.com/flowcore-io/service-core-secret-request-controller/commit/4ff4b7d526898d488f35663e6397ec704262a8b6))
* updated readme installation script ([7e36df1](https://github.com/flowcore-io/service-core-secret-request-controller/commit/7e36df1c6bb0f4f9c988c5bc2ce1f9881a65792d))

## [1.0.2](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.0.1...v1.0.2) (2023-08-28)


### Bug Fixes

* added better handling of related secret not found ([545e4ef](https://github.com/flowcore-io/service-core-secret-request-controller/commit/545e4efef5edbb57c77bae842d9b25fdf7f81e33))
* renamed name for related resource to names and changed it from string to array ([a7b95d9](https://github.com/flowcore-io/service-core-secret-request-controller/commit/a7b95d9b5b7ae6c36d3111ef63075024a8224e39))
* set related info log level to be error ([a779be5](https://github.com/flowcore-io/service-core-secret-request-controller/commit/a779be52ee7e68e07d0a87028d6c380d7413b8ac))

## [1.0.1](https://github.com/flowcore-io/service-core-secret-request-controller/compare/v1.0.0...v1.0.1) (2023-08-21)


### Bug Fixes

* added body parser limit ([dd7554e](https://github.com/flowcore-io/service-core-secret-request-controller/commit/dd7554e6b753098b279c778c60cfac429a821d31))

## 1.0.0 (2023-08-20)


### Features

* ability to request secrets from other namespaces ([2c37c98](https://github.com/flowcore-io/service-core-secret-request-controller/commit/2c37c98096d72e38110d65639806b255e06d3811))


### Bug Fixes

* added debug output to tests ([a7983e7](https://github.com/flowcore-io/service-core-secret-request-controller/commit/a7983e79c2aae2b8e74ba4c73557a51eafc3ae2a))
* added metacontroller tail ([bfc28e3](https://github.com/flowcore-io/service-core-secret-request-controller/commit/bfc28e3d9bec9260edad7478b7fbaca490a65535))
* changed kind provider ([24f72f9](https://github.com/flowcore-io/service-core-secret-request-controller/commit/24f72f91f8cfc19c4eea1415c465957a8aef3a03))
* changed kind provider ([1e15a3e](https://github.com/flowcore-io/service-core-secret-request-controller/commit/1e15a3eb45533aa4c07173e59f161e01da7e24e6))
* fixed check ([89fccfa](https://github.com/flowcore-io/service-core-secret-request-controller/commit/89fccfa424270bd6103f1680d6d9d3c6b2aa437b))
* fixed metacontroller install ([bef4738](https://github.com/flowcore-io/service-core-secret-request-controller/commit/bef4738c79e3fbe229e61eb5f19070f18b210a6a))
* increased test timeout as ci/cd is slower ([2ff2452](https://github.com/flowcore-io/service-core-secret-request-controller/commit/2ff2452d8f2e91150f6e85404644e9a92c83fe60))
