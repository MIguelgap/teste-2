services:
  - type: web
    name: so-process-race
    env: node
    plan: free
    buildCommand: npm install
    startCommand: npm start
