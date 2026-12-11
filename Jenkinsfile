
pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    environment {
        DEPLOY_DIR = 'C:\\deploy\\angular-frontend',
        PM2_HOME = 'C:\\ProgramData\\Jenkins\\.pm2',
        PM2_CMD = 'C:\\Users\\MARQUESS\\AppData\\Roaming\\npm\\pm2.cmd'
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/yatishR/Angular22_latest_project.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'npm ci'
            }
        }

        stage('Build Angular') {
            steps {
                bat 'npm run build -- --configuration production'
            }
        }

       stage('Deploy') {
    steps {
        bat '''
            if not exist "%DEPLOY_DIR%" mkdir "%DEPLOY_DIR%"

            xcopy /E /I /Y dist\\* "%DEPLOY_DIR%\\"

            call "%PM2_CMD%" delete angular-ssr

            call "%PM2_CMD%" start "%DEPLOY_DIR%\\angular22-learning\\server\\server.mjs" --name angular-ssr --cwd "%DEPLOY_DIR%\\angular22-learning"

            call "%PM2_CMD%" save
        '''
    }
}
    }

    post {
        success {
            echo 'Angular CI/CD pipeline completed successfully!'
        }
        failure {
            echo 'Angular CI/CD pipeline failed. Check the console output.'
        }
    }
}
