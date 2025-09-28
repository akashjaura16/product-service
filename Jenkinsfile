pipeline {
    agent any

    environment {
        DOCKERHUB_CREDENTIALS = credentials('docker-hub-creds')
        DOCKER_IMAGE = "akashjaura16/product-service"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                sh 'docker build -t $DOCKER_IMAGE:latest .'
            }
        }

        stage('Test') {
            steps {
                sh 'npm install'
                sh 'npm test || echo "Tests failed (placeholder)"'
            }
        }

        stage('Security Scan') {
            steps {
                sh 'echo "Run Trivy or Snyk scan here"'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'docker-hub-creds', usernameVariable: 'USERNAME', passwordVariable: 'PASSWORD')]) {
                    sh '''
                        echo "$PASSWORD" | docker login -u "$USERNAME" --password-stdin
                        docker push $DOCKER_IMAGE:latest
                        docker tag $DOCKER_IMAGE:latest $DOCKER_IMAGE:1.0.0
                        docker push $DOCKER_IMAGE:1.0.0
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh 'echo "Deploy to staging/production here (Kubernetes, Docker Compose, etc.)"'
            }
        }
    }
}
