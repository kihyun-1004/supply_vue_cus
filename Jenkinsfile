pipeline {
    agent any
    
    stages {
        
        stage('build') {
        	steps {
        		sh 'docker build -t supply_vue:latest .'
        	}
        }
        stage('compose') {
        	steps {
        		sh 'docker compose up -d'
        	}
        }
    }

    post {
        always {
            sh 'docker image prune -f'
        }
    }
}
