pipeline {
  agent {
    kubernetes {
      yaml '''
apiVersion: v1
kind: Pod
spec:
  containers:
  - name: node
    image: node:20-bookworm-slim
    command:
    - cat
    tty: true
  - name: docker
    image: docker:27-cli
    command:
    - cat
    tty: true
    env:
    - name: DOCKER_HOST
      value: tcp://localhost:2375
    - name: DOCKER_TLS_CERTDIR
      value: ""
  - name: dind
    image: docker:27-dind
    securityContext:
      privileged: true
    env:
    - name: DOCKER_TLS_CERTDIR
      value: ""
'''
    }
  }

  environment {
    IMAGE_TAG = "build-${BUILD_NUMBER}"
  }

  stages {
    stage('Build React app') {
      steps {
        container('node') {
          sh 'npm ci'
          sh 'PUBLIC_URL=/ npm run build'
        }
      }
    }

    stage('Build and push image') {
      steps {
        container('docker') {
          withCredentials([usernamePassword(
            credentialsId: 'dockerhub-registry',
            usernameVariable: 'DOCKERHUB_USERNAME',
            passwordVariable: 'DOCKERHUB_TOKEN'
          )]) {
            sh '''
              set -eu
              for attempt in $(seq 1 30); do
                if docker info >/dev/null 2>&1; then
                  break
                fi
                sleep 2
              done
              docker info
              printf '%s' "$DOCKERHUB_TOKEN" | docker login --username "$DOCKERHUB_USERNAME" --password-stdin
              docker build --pull --tag "$DOCKERHUB_USERNAME/my-app:$IMAGE_TAG" .
              docker push "$DOCKERHUB_USERNAME/my-app:$IMAGE_TAG"
              docker logout
              echo "Pushed image: $DOCKERHUB_USERNAME/my-app:$IMAGE_TAG"
            '''
          }
        }
      }
    }
  }

  post {
    success {
      archiveArtifacts artifacts: 'build/**', fingerprint: true
    }
  }
}
