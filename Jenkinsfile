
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
                    sh './mvnw test jacoco:report'
                }
            }
            post {
                always {
                    junit allowEmptyResults: true,
                          testResults: 'backend/target/surefire-reports/*.xml'
                }
                success {
                    recordCoverage(
                        tools: [[
                            parser: 'JACOCO',
                            pattern: 'backend/target/site/jacoco/jacoco.xml'
                        ]]
                    )
                    archiveArtifacts(
                        artifacts: 'backend/target/site/jacoco/**',
                        allowEmptyArchive: true
                    )
                }
            }
        }

        stage('SonarQube Analysis') {
            when {
                branch 'dev'
            }
            steps {
                dir('backend') {
                    withCredentials([
                        string(
                            credentialsId: 'sonar-token',
                            variable: 'SONAR_TOKEN'
                        )
                    ]) {
                        sh '''
                            ./mvnw org.sonarsource.scanner.maven:sonar-maven-plugin:5.0.0.4389:sonar \
                              -Dsonar.host.url=http://sonarqube:9000 \
                              -Dsonar.token=$SONAR_TOKEN \
                              -Dsonar.qualitygate.wait=true \
                              -Dsonar.qualitygate.timeout=300
                        '''
                    }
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
                    archiveArtifacts(
                        artifacts: 'backend/target/*.jar',
                        fingerprint: true
                    )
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
                    expression {
                        fileExists('frontend/package.json')
                    }
                }
            }
            steps {
                dir('frontend') {
                    sh 'npm ci'
                    sh 'CI=true npm test -- --watchAll=false'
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
