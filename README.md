name: Verify Human Identity

on:
workflow_dispatch:

jobs:
verify:
runs-on: ubuntu-latest

steps:
  - name: Checkout Repo
    uses: actions/checkout@v3

  - name: Setup Node
    uses: actions/setup-node@v3
    with:
      node-version: 20

  - name: Install dependencies
    run: |
      cd scripts
      npm install

  - name: Generate Ethereum Wallet
    run: node scripts/createNewEthereumIdentity.js

  - name: Link Human To Agent
    run: node scripts/linkHumanToAgent.js
