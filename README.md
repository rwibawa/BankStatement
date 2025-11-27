# BankStatement
a simulation of a Bank Statement

# 1. Setup
```shell
$ npm init -y
$ npm install --save-dev typescript ts-node @types/node
$ npx tsc --init
```

```typescript
class BankStatement {} 
class SavingsAccount extends BankStatement {}

async function main() { 
  const ws: WriteStream = createWriteStream(process.env['OUTPUT_PATH']); 
  const jsonString = inputString( 0 ); 
  const jsonObj = JSON.parse(jsonString); 
  const { numberOfOperations, operations} = jsonObj;
  
  let content = ''; 
  for (let i = 0; i < numberOfOperations; i++) { 
    const op = operations[i]; 
    switch (op.type) { 
      case "createAccount": 
        content += BankStatement.create(op.accountHolder, op.accountNumber, op.balance); 
        break; 
      case "createSavingsAccount": 
        content += SavingAccount.create(op.accountHolder, op.accountNumber, op.balance); 
        break; 
      case "deposit": 
        content += BankStatement.deposit(op.accountNumber, op.amount); 
        break; 
      case "withdraw": 
        content += BankStatement.withdraw(op.accountNumber, op.amount); 
        break; 
      case "getAccountInfo": 
        content += BankStatement.getAccountInfo(op.accountNumber); 
        break; 
      case "transfer": 
        content += await BankStatement.transfer(op.amount, op.from, op.to); 
        break; 
      case "applyInterest": 
        content += SavingsAccount.applyInterest(op.accountNumber, op.rate); 
        break; 
    }

    if (i !== numberOfOperations - 1) content += '\n';
    ws.write(content); ws.end(); 
}
```

create(name, number, balance):
- if balance<0, return "Cannot open account".
- if the number already exists in BankStatement or Savings, return "Cannot open Account".
- in all other cases, return "Account created successfully". Balance is an optional value. Both name and number will be provided.
deposit(number, amount):
- if the amount is greater than zero, return "Deposited successfully"; otherwise Invalid amount"
- if the account does not exist, return "Account not found"
withdraw(number, amount):
- if the amount is greater than zero, return "Withdrawn successfully"; otherwise Invalid amount"
- if the holder's account does not have sufficient funds, return "Insufficient funds available"
- if the account does not exist, return "Account not found"
getAccountInfo(number):
- a JSON string containing the account info with accountNumber, accountName, and balance as the object keys for the given number.
- if the account does not exist, return "Account not found"
transfer(amount, to, from):
- if the account does not exist, return "Account not found"
- if the amount is anything less than equal to zero or an invalid string, return "Invalid amount"
- if the holder's account does not have sufficient funds, return "Insufficient funds available"
- Otherwise, return "Transfer success". This is an async function, so the return should be a promise resolving to the above values
applyInterest(rate, number):
- applies interest rate to balance and returns new balance after 10 years. future balance = b*1+0.01 * r)^n where r is the annual rate, n is the period, and b is the initial balance
- if the interest rate is given a negative value or an invalid string, return "Invalid rate given"
- if the account does not exist, return "Account not found"
- Otherwise, return the balance after 10 years in string format rounded down to the nearest integer value.
Note: all function created should be static
Sample Input { "numberOfOperations": 1, "operations": [ { "type": "createAccount", "accountNumber": "12345", "accountHolder": "Alex", "balance": 1000 } ] }
Sample output Account created successfully


BankStatement: Public properties:
- accountNumber: A unique identifier for the account
- balance: the current balance of the account
Private properties:
- accountHolder: the name of the account holder (should be accessible only within the class).
SavingsAccount: Public properties:
- interestRate: the interest rate for the savings account

```shell
echo "# BankStatement" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin git@github.com:rwibawa/BankStatement.git
git push -u origin main
```