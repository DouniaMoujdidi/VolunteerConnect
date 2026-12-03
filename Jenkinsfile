pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Backend') {
            steps {
                dir('backend') {
                    // Sur Linux/Mac (agent Docker/Linux) :
                    sh 'chmod +x mvnw && ./mvnw clean compile'
                    // Sur un agent Windows, remplacez par : bat 'mvnw.cmd clean compile'
                }
            }
        }

        stage('Run Tests') {
            steps {
                dir('backend') {
                    sh './mvnw test'
                    // Sur Windows : bat 'mvnw.cmd test'
                }
            }
            post {
                always {
                    junit 'backend/target/surefire-reports/*.xml'
                }
            }
        }

        stage('Package JAR') {
            steps {
                dir('backend') {
                    sh './mvnw package -DskipTests'
                    // Sur Windows : bat 'mvnw.cmd package -DskipTests'
                }
            }
        }
    }
}