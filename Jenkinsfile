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
'''
    }
  }

  stages {
    stage('Install dependencies') {
      steps {
        container('node') {
          sh 'npm ci'
        }
      }
    }

    stage('Build') {
      steps {
        container('node') {
          sh 'npm run build'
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
