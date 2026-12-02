pipeline {
    agent any

    // vérifie GitHub toutes les 5 minutes et lance la pipeline s'il y a un nouveau commit
    triggers {
        pollSCM('H/5 * * * *')
    }

    parameters {
        choice(name: 'TAG', choices: ['@smoke', '@regression', 'tous'], description: 'Quels tests lancer ?')
        choice(name: 'BROWSER', choices: ['chrome', 'electron', 'edge'], description: 'Navigateur')
    }

    stages {
        stage('Récupérer le code') {
            steps {
                checkout scm
            }
        }

        stage('Installer les dépendances') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Nettoyer les anciens rapports') {
            steps {
                bat 'npm run clean:reports'
            }
        }

        stage('Lancer les tests Cypress') {
            steps {
                script {
                    if (params.TAG == 'tous') {
                        bat "npx cypress run --browser ${params.BROWSER}"
                    } else {
                        bat "npx cypress run --browser ${params.BROWSER} --env grepTags=${params.TAG}"
                    }
                }
            }
        }
    }

    post {
        always {
            // rapport Mochawesome
            bat 'npm run report:merge'
            bat 'npm run report:html'
            publishHTML(target: [
                reportDir: 'cypress/reports/html',
                reportFiles: 'report.html',
                reportName: 'Rapport Mochawesome',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            // rapport Allure
            allure includeProperties: false, results: [[path: 'allure-results']]
        }
    }
}