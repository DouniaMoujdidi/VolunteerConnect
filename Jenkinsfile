pipeline {
    agent any

    environment {
        POSTGRES_HOST     = 'postgres'
        POSTGRES_DB       = 'volunteerconnect_db'
        POSTGRES_USER     = 'volunteer_user'
        POSTGRES_PASSWORD = credentials('postgres-password')
        JWT_SECRET        = credentials('jwt-secret')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Backend') {
            when {
                anyOf {
                    changeRequest()
                    branch 'dev'
                    branch 'main'
                }
            }
            steps {
                dir('backend') {
                    sh 'chmod +x mvnw && ./mvnw clean compile'
                }
            }
        }

        stage('Test Backend') {
            when {
                anyOf {
                    changeRequest()
                    branch 'dev'
                    branch 'main'
                }
            }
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
            when {
                anyOf {
                    changeRequest()
                    branch 'dev'
                    branch 'main'
                }
            }
            steps {
                dir('backend') {
                    sh './mvnw package -DskipTests'
                }
            }
            post {
                success {
                    archiveArtifacts artifacts: 'backend/target/*.jar', fingerprint: true
                }
            }
        }

        stage('Build & Test Frontend') {
            when {
                allOf {
                    anyOf {
                        changeRequest()
                        branch 'dev'
                        branch 'main'
                    }
                    expression { fileExists('frontend/package.json') }
                }
            }
            steps {
                dir('frontend') {
                    sh 'npm ci'
                    sh 'CI=true npm test -- --watchAll=false || true'
                    sh 'npm run build'
                }
            }
        }
    }

    post {
        success {
            echo "Build réussi pour la PR #${env.CHANGE_ID ?: 'branche principale'}"
        }
        failure {
            echo "Le pipeline a échoué. Vérifiez les logs ci-dessus."
        }
    }
}