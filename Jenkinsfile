pipeline {
    agent any

    options {
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        timestamps()
    }

    environment {
        COMPOSE_PROJECT_NAME = 'jobtracker-three-tier'
    }

    stages {
        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Validate Configuration') {
            steps {
                withCredentials([file(credentialsId: 'jobtracker-env', variable: 'ENV_FILE')]) {
                    sh '''
                        chmod 755 database
                        chmod 644 database/init.sql
                        docker compose --env-file "$ENV_FILE" config --quiet
                    '''
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                withCredentials([file(credentialsId: 'jobtracker-env', variable: 'ENV_FILE')]) {
                    sh '''
                        docker compose --env-file "$ENV_FILE" build
                    '''
                }
            }
        }

        stage('Deploy Application') {
            steps {
                withCredentials([file(credentialsId: 'jobtracker-env', variable: 'ENV_FILE')]) {
                    sh '''
                        docker compose --env-file "$ENV_FILE" up -d --remove-orphans
                    '''
                }
            }
        }

        stage('Health Check') {
            steps {
                sh '''
                    curl --fail --silent --show-error \
                    --retry 15 --retry-delay 3 --retry-all-errors \
                    http://localhost/api/health
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                withCredentials([file(credentialsId: 'jobtracker-env', variable: 'ENV_FILE')]) {
                    sh '''
                        docker compose --env-file "$ENV_FILE" ps
                        curl --fail --silent --show-error http://localhost/api/applications
                    '''
                }
            }
        }
    }

    post {
        success {
            echo 'JobTracker deployment successful!'
        }

        failure {
            echo 'JobTracker deployment failed. Check console logs.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}
