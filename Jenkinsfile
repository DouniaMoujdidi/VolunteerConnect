pipeline {
    agent any

    environment {
        POSTGRES_HOST     = 'postgres'
        POSTGRES_DB       = 'volunteerconnect_db'
        POSTGRES_USER     = 'volunteer_user'
        POSTGRES_PASSWORD = 'postgres123'
        JWT_SECRET        = 'ci-only-jwt-secret-Kq7vXz2mPw9LdR4tYb8NcHf3JsA6UeG1'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Backend') {
            steps {
                dir('backend') {
                    sh 'chmod +x mvnw && ./mvnw clean compile'
                }
            }
        }

        stage('Test Backend') {
            steps {
                dir('backend') {
                    sh './mvnw test'
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'backend/target/surefire-reports/*.xml'
                }
            }
        }

        stage('Package Backend') {
            steps {
                dir('backend') {
                    sh './mvnw package -DskipTests'
                }
            }
        }

        stage('Build & Test Frontend') {
            when {
                expression { fileExists('frontend/package.json') }
            }
            steps {
                dir('frontend') {
                    sh 'npm ci && npm test -- --watchAll=false && npm run build'
                }
            }
        }
    }
}